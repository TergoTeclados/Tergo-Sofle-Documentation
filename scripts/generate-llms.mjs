import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITE_URL = 'https://docs.tecladoergonomico.com.br';
const DOCS_ROUTE_PREFIX = '/docs';

function toPosix(filePath) {
  return filePath.split(path.sep).join('/');
}

function parseFrontmatter(raw) {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) {
    return { data: {}, body: normalized };
  }

  const data = {};
  for (const line of match[1].split('\n')) {
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!kv) continue;
    const key = kv[1].trim();
    let value = kv[2].trim();
    if (
      (value.startsWith("'") && value.endsWith("'")) ||
      (value.startsWith('"') && value.endsWith('"'))
    ) {
      value = value.slice(1, -1);
    } else if (/^-?\d+(\.\d+)?$/.test(value)) {
      value = Number(value);
    }
    data[key] = value;
  }

  return { data, body: normalized.slice(match[0].length) };
}

function readCategoryMeta(dirPath) {
  const catPath = path.join(dirPath, '_category_.json');
  if (!fs.existsSync(catPath)) {
    return { label: path.basename(dirPath), position: 999 };
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(catPath, 'utf8'));
    return {
      label: typeof parsed.label === 'string' ? parsed.label : path.basename(dirPath),
      position: typeof parsed.position === 'number' ? parsed.position : 999,
    };
  } catch {
    return { label: path.basename(dirPath), position: 999 };
  }
}

function resolvePartialImports(body, currentFilePath, seen = new Set()) {
  const imports = new Map();
  const lines = body.split('\n');
  const remainingLines = [];

  for (const line of lines) {
    const importMatch = line.match(
      /^\s*import\s+([A-Za-z0-9_$]+)\s+from\s+['"]([^'"]+\.mdx?)['"]\s*;?\s*$/,
    );
    if (importMatch) {
      const [, componentName, relTarget] = importMatch;
      const targetAbs = path.resolve(path.dirname(currentFilePath), relTarget);
      imports.set(componentName, targetAbs);
      continue;
    }
    remainingLines.push(line);
  }

  let output = remainingLines.join('\n');

  for (const [componentName, targetAbs] of imports.entries()) {
    if (!fs.existsSync(targetAbs) || seen.has(targetAbs)) continue;
    const tagRegex = new RegExp(`<${componentName}(?:\\s+([^/>]*?))?\\s*/>`, 'g');
    output = output.replace(tagRegex, (_fullMatch, rawAttrs = '') => {
      const attrs = {};
      for (const attrMatch of rawAttrs.matchAll(/([A-Za-z0-9_-]+)\s*=\s*["']([^"']*)["']/g)) {
        attrs[attrMatch[1]] = attrMatch[2];
      }

      const nextSeen = new Set(seen);
      nextSeen.add(targetAbs);
      const rawPartial = fs.readFileSync(targetAbs, 'utf8');
      const { body: partialBody } = parseFrontmatter(rawPartial);
      let expanded = resolvePartialImports(partialBody, targetAbs, nextSeen);

      if (attrs.version) {
        expanded = resolveVersionConditional(expanded, attrs.version);
      }

      return expanded.trim();
    });
  }

  return output;
}

function resolveVersionConditional(text, version) {
  return text.replace(
    /\{props\.version === 'com-fio' \? \(\s*<img[\s\S]*?alt="([^"]+)"[\s\S]*?\/>\s*\) : props\.version === 'wireless' \? \(\s*<img[\s\S]*?alt="([^"]+)"[\s\S]*?\/>\s*\) : \([\s\S]*?\)\}/g,
    (_m, wiredAlt, wirelessAlt) => {
      if (version === 'com-fio') {
        return `![${wiredAlt}](${SITE_URL}/img/keymaps/ajustes-com-fio.svg)`;
      }
      if (version === 'wireless') {
        return `![${wirelessAlt}](${SITE_URL}/img/keymaps/ajustes-wireless.svg)`;
      }
      return '';
    },
  );
}

function cleanMdxToMarkdown(rawBody, currentFilePath) {
  let text = resolvePartialImports(rawBody, currentFilePath);

  // Remove remaining ESM imports and JSX comments
  text = text.replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"]\s*;?\s*$/gm, '');
  text = text.replace(/\{\/\*[\s\S]*?\*\/\}/g, '');

  // Strip purely decorative inline gesture icons
  text = text.replace(/<TrackpadGestureIcon\b[^>]*\/>\s*/g, '');

  // Convert <YouTubeVideo ... /> components to plain links
  text = text.replace(/<YouTubeVideo\b([\s\S]*?)\/>/g, (_match, attrs) => {
    const idMatch = attrs.match(/videoId\s*=\s*["']([^"']+)["']/);
    const titleMatch = attrs.match(/title\s*=\s*["']([^"']+)["']/);
    if (!idMatch) return '';
    const url = `https://www.youtube.com/watch?v=${idMatch[1]}`;
    const label = titleMatch ? titleMatch[1] : 'Assistir vídeo no YouTube';
    return `- Vídeo (${label}): ${url}`;
  });

  // Convert <EditableTemplate defaultText={`...`} /> to a plain fenced block
  text = text.replace(
    /<EditableTemplate\b[\s\S]*?defaultText=\{`([\s\S]*?)`\}[\s\S]*?\/>/g,
    (_match, templateContent) => `\`\`\`text\n${templateContent.trim()}\n\`\`\``,
  );

  // Convert <FirmwareCards /> to an informative pointer
  text = text.replace(
    /<FirmwareCards\s*\/>/g,
    [
      '> Para baixar a versão mais recente dos firmwares e ler as notas de release completas:',
      `> - Página interativa: ${SITE_URL}/docs/FIRMWARE`,
      '> - Releases Com fio (Vial/QMK): https://github.com/TergoTeclados/vial-qmk-firmware/releases',
      '> - Releases Sem fio / Wireless (ZMK): https://github.com/TergoTeclados/zmk-config-tergo-sofle/releases',
    ].join('\n'),
  );

  // Convert Docusaurus Tabs / TabItem into readable Markdown blocks
  text = text.replace(/<Tabs\b[^>]*>/g, '');
  text = text.replace(/<\/Tabs>/g, '');
  text = text.replace(/<TabItem\b([^>]*)>/g, (_match, attrs) => {
    const labelMatch = attrs.match(/label\s*=\s*["']([^"']+)["']/);
    const valueMatch = attrs.match(/value\s*=\s*["']([^"']+)["']/);
    const label = labelMatch ? labelMatch[1] : valueMatch ? valueMatch[1] : 'Opção';
    return `\n**Aba: ${label}**\n`;
  });
  text = text.replace(/<\/TabItem>/g, '\n');

  // Remove Docusaurus search hint bar or decorative HTML wrappers while keeping text
  text = text.replace(/<div className="search-hint-bar">[\s\S]*?<\/div>/g, '');
  text = text.replace(/<details>\s*<summary>([\s\S]*?)<\/summary>/g, '\n**$1**\n');
  text = text.replace(/<\/details>/g, '\n');

  // Convert Docusaurus admonitions (:::tip Title ... :::) to clean Markdown notes
  text = text.replace(/^:::(tip|note|info|warning|caution|danger)(?:[ \t]+(.+))?$/gm, (_m, type, title) => {
    const labels = {
      tip: 'Dica',
      note: 'Nota',
      info: 'Informação',
      warning: 'Atenção',
      caution: 'Cuidado',
      danger: 'Importante',
    };
    const prefix = labels[type] || 'Nota';
    return title ? `\n> **${prefix} (${title.trim()}):**` : `\n> **${prefix}:**`;
  });
  text = text.replace(/^:::$/gm, '');

  // Expand root-relative image/file links to full public URLs
  text = text.replace(/\]\(\/img\//g, `](${SITE_URL}/img/`);

  // Clean excessive whitespace
  text = text.replace(/[ \t]+\n/g, '\n');
  text = text.replace(/\n{3,}/g, '\n\n');

  return text.trim();
}

function extractTitle(frontmatter, cleanedMarkdown, relPath) {
  const headingMatch = cleanedMarkdown.match(/^#\s+(.+)$/m);
  if (headingMatch) {
    return headingMatch[1].replace(/\s*\{#[^}]+\}\s*$/, '').trim();
  }
  if (typeof frontmatter.title === 'string' && frontmatter.title.trim()) {
    return frontmatter.title.trim();
  }
  if (typeof frontmatter.sidebar_label === 'string' && frontmatter.sidebar_label.trim()) {
    return frontmatter.sidebar_label.trim();
  }
  return path.basename(relPath, path.extname(relPath));
}

function extractDescription(frontmatter, cleanedMarkdown) {
  if (typeof frontmatter.description === 'string' && frontmatter.description.trim()) {
    return frontmatter.description.trim();
  }

  const lines = cleanedMarkdown.split('\n');
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    if (line.startsWith('#')) continue;
    if (line.startsWith('>')) continue;
    if (line.startsWith('![')) continue;
    if (line.startsWith('|') || line.startsWith('---') || line.startsWith('```')) continue;
    if (line.startsWith('<')) continue;
    if (line.startsWith('*') && line.endsWith('*') && line.length < 120) continue;

    const plain = line
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[*_`]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (plain.length >= 20) {
      return plain.length > 170 ? `${plain.slice(0, 167).trimEnd()}...` : plain;
    }
  }

  return 'Documentação oficial do Tergo Sofle.';
}

function computeWebRoute(frontmatter, relPosixNoExt) {
  if (typeof frontmatter.slug === 'string' && frontmatter.slug.trim()) {
    const slug = frontmatter.slug.trim();
    if (slug === '/') return DOCS_ROUTE_PREFIX;
    return `${DOCS_ROUTE_PREFIX}${slug.startsWith('/') ? slug : `/${slug}`}`;
  }

  if (relPosixNoExt === 'README' || relPosixNoExt === 'index') {
    return DOCS_ROUTE_PREFIX;
  }

  const stripped = relPosixNoExt.replace(/\/(README|index)$/i, '');
  return `${DOCS_ROUTE_PREFIX}/${stripped}`;
}

function collectDocs(docsRoot) {
  const collected = [];

  function walk(currentDir, sectionChain) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    const subdirs = [];
    const files = [];

    for (const entry of entries) {
      if (entry.name.startsWith('_') || entry.name.startsWith('.')) continue;
      if (entry.isDirectory()) {
        subdirs.push(entry.name);
      } else if (entry.isFile() && /\.(md|mdx)$/i.test(entry.name)) {
        files.push(entry.name);
      }
    }

    const fileItems = files.map((fileName) => {
      const absPath = path.join(currentDir, fileName);
      const relPosix = toPosix(path.relative(docsRoot, absPath));
      const relPosixNoExt = relPosix.replace(/\.(md|mdx)$/i, '');
      const raw = fs.readFileSync(absPath, 'utf8');
      const { data: frontmatter, body } = parseFrontmatter(raw);
      const markdown = cleanMdxToMarkdown(body, absPath);
      const title = extractTitle(frontmatter, markdown, relPosix);
      const description = extractDescription(frontmatter, markdown);
      const position =
        typeof frontmatter.sidebar_position === 'number'
          ? frontmatter.sidebar_position
          : /^(README|index)\.(md|mdx)$/i.test(fileName)
            ? 0
            : 999;

      const webRoute = computeWebRoute(frontmatter, relPosixNoExt);
      const llmsRelPath = `llms/${relPosixNoExt}.md`;

      return {
        absPath,
        relPosix,
        llmsRelPath,
        llmsUrl: `${SITE_URL}/${llmsRelPath}`,
        webUrl: `${SITE_URL}${webRoute}`,
        title,
        description,
        position,
        section: sectionChain.length > 0 ? sectionChain[0].label : 'Principal',
        sectionPosition: sectionChain.length > 0 ? sectionChain[0].position : 0,
        subsection: sectionChain.length > 1 ? sectionChain.slice(1).map((s) => s.label).join(' / ') : '',
        markdown,
      };
    });

    fileItems.sort((a, b) => a.position - b.position || a.title.localeCompare(b.title, 'pt-BR'));
    collected.push(...fileItems);

    const dirItems = subdirs.map((dirName) => {
      const absDir = path.join(currentDir, dirName);
      const meta = readCategoryMeta(absDir);
      return { absDir, ...meta };
    });

    dirItems.sort((a, b) => a.position - b.position || a.label.localeCompare(b.label, 'pt-BR'));

    for (const dirItem of dirItems) {
      walk(dirItem.absDir, [...sectionChain, { label: dirItem.label, position: dirItem.position }]);
    }
  }

  walk(docsRoot, []);
  return collected;
}

export function generateLlms({ repoRoot, outDir } = {}) {
  const resolvedRoot = repoRoot ? path.resolve(repoRoot) : path.resolve(__dirname, '..');
  const docsRoot = path.join(resolvedRoot, 'docs');
  const targetOutDir = outDir ? path.resolve(outDir) : path.join(resolvedRoot, 'build');

  if (!fs.existsSync(docsRoot)) {
    throw new Error(`Pasta docs não encontrada em: ${docsRoot}`);
  }

  fs.mkdirSync(targetOutDir, { recursive: true });
  const docs = collectDocs(docsRoot);

  // 1. Write individual cleaned Markdown mirrors under outDir/llms/...
  for (const doc of docs) {
    const mirrorPath = path.join(targetOutDir, doc.llmsRelPath);
    fs.mkdirSync(path.dirname(mirrorPath), { recursive: true });
    const mirrorContent = [
      `# ${doc.title}`,
      '',
      `> Fonte oficial: ${doc.webUrl}`,
      '',
      doc.markdown.replace(/^#\s+.+\n+/, ''),
      '',
    ].join('\n');
    fs.writeFileSync(mirrorPath, mirrorContent, 'utf8');
  }

  // 2. Group docs by top-level section for llms.txt
  const sectionMap = new Map();
  for (const doc of docs) {
    if (!sectionMap.has(doc.section)) {
      sectionMap.set(doc.section, {
        label: doc.section,
        position: doc.sectionPosition,
        items: [],
      });
    }
    sectionMap.get(doc.section).items.push(doc);
  }

  const orderedSections = Array.from(sectionMap.values()).sort(
    (a, b) => a.position - b.position || a.label.localeCompare(b.label, 'pt-BR'),
  );

  const indexLines = [
    '# Tergo Wiki - Documentação Oficial do Tergo Sofle',
    '',
    '> Documentação oficial do teclado ergonômico dividido (split) Tergo Sofle nas versões Com fio (Vial/QMK) e Sem fio / Wireless (ZMK Studio), nos padrões ABNT2 e ANSI.',
    '',
    'Como usar este índice:',
    `- Para economizar contexto, escolha neste índice apenas os 1 ou 2 links \`.md\` relevantes para a pergunta e leia-os diretamente.`,
    `- Para consultar toda a documentação de uma vez (ou importar em ferramentas como NotebookLM), use: ${SITE_URL}/llms-full.txt`,
    `- Site oficial da documentação: ${SITE_URL}`,
    '',
  ];

  for (const section of orderedSections) {
    indexLines.push(`## ${section.label}`);
    indexLines.push('');
    for (const item of section.items) {
      const prefix = item.subsection ? `[${item.subsection}] ` : '';
      indexLines.push(
        `- [${prefix}${item.title}](${item.llmsUrl}): ${item.description} (Página: ${item.webUrl})`,
      );
    }
    indexLines.push('');
  }

  const llmsTxt = `${indexLines.join('\n').trim()}\n`;
  fs.writeFileSync(path.join(targetOutDir, 'llms.txt'), llmsTxt, 'utf8');

  // 3. Build llms-full.txt
  const fullParts = [
    '# Tergo Wiki - Documentação Oficial Completa do Tergo Sofle',
    '',
    `> Versão consolidada de toda a documentação oficial publicada em ${SITE_URL}.`,
    `> Total de documentos: ${docs.length}.`,
    '',
  ];

  for (const doc of docs) {
    fullParts.push('---');
    fullParts.push('');
    fullParts.push(`## ${doc.title}`);
    fullParts.push(`- Seção: ${doc.section}${doc.subsection ? ` / ${doc.subsection}` : ''}`);
    fullParts.push(`- Página web: ${doc.webUrl}`);
    fullParts.push(`- Markdown individual: ${doc.llmsUrl}`);
    fullParts.push('');
    fullParts.push(doc.markdown.replace(/^#\s+.+\n+/, ''));
    fullParts.push('');
  }

  const llmsFullTxt = `${fullParts.join('\n').trim()}\n`;
  fs.writeFileSync(path.join(targetOutDir, 'llms-full.txt'), llmsFullTxt, 'utf8');

  return {
    count: docs.length,
    llmsTxtPath: path.join(targetOutDir, 'llms.txt'),
    llmsFullTxtPath: path.join(targetOutDir, 'llms-full.txt'),
    llmsTxtBytes: Buffer.byteLength(llmsTxt, 'utf8'),
    llmsFullTxtBytes: Buffer.byteLength(llmsFullTxt, 'utf8'),
  };
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);

if (isDirectRun) {
  const outFlagIndex = process.argv.indexOf('--out');
  const customOutDir =
    outFlagIndex !== -1 && process.argv[outFlagIndex + 1]
      ? process.argv[outFlagIndex + 1]
      : undefined;

  const result = generateLlms({ outDir: customOutDir });
  console.log(
    `[llms] Gerados ${result.count} documentos:\n` +
      `  - ${result.llmsTxtPath} (${(result.llmsTxtBytes / 1024).toFixed(1)} KB)\n` +
      `  - ${result.llmsFullTxtPath} (${(result.llmsFullTxtBytes / 1024).toFixed(1)} KB)`,
  );
}
