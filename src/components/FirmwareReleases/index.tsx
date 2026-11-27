import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import clsx from 'clsx';
import {
  formatReleaseDate,
  formatShortTag,
  useLatestRelease,
} from './useLatestRelease';
import styles from './styles.module.css';

export const FIRMWARE_REPOS = {
  wired: 'TergoTeclados/vial-qmk-firmware',
  wireless: 'TergoTeclados/zmk-config-tergo-sofle',
} as const;

interface FirmwareOption {
  id: 'wired' | 'wireless';
  badge: string;
  title: string;
  description: string;
  repo: string;
  iconPath: string;
  iconAlt: string;
  guideTo: string;
}

const FIRMWARE_OPTIONS: FirmwareOption[] = [
  {
    id: 'wired',
    badge: 'Versão com fio',
    title: 'Firmware Vial-QMK',
    description:
      'Arquivos .uf2 oficiais (ABNT2 e ANSI) para o Tergo Sofle com fio.',
    repo: FIRMWARE_REPOS.wired,
    iconPath: '/img/vial-icon.png',
    iconAlt: 'Logo do Firmware Vial-QMK',
    guideTo: '/docs/guias/especifico_versao_padrao/COMO_ATUALIZAR_FIRMWARE',
  },
  {
    id: 'wireless',
    badge: 'Versão sem fio (Wireless)',
    title: 'Firmware ZMK',
    description:
      'Arquivos .uf2 oficiais do receptor (displayV1/V2), metades e reset para o Tergo Sofle Wireless.',
    repo: FIRMWARE_REPOS.wireless,
    iconPath: '/img/zmk-icon.png',
    iconAlt: 'Logo do Firmware ZMK',
    guideTo: '/docs/guias/especifico_versao_wireless/COMO_ATUALIZAR_FIRMWARE',
  },
];

function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function renderInlineMarkdown(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const tokenRegex =
    /(\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|`([^`]+)`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    if (match[2] && match[3]) {
      const linkText = match[2];
      const href = match[3];
      if (isSafeHttpUrl(href)) {
        nodes.push(
          <a
            key={key++}
            href={href}
            target="_blank"
            rel="noopener noreferrer">
            {linkText}
          </a>,
        );
      } else {
        nodes.push(linkText);
      }
    } else if (match[4]) {
      nodes.push(<strong key={key++}>{match[4]}</strong>);
    } else if (match[5]) {
      nodes.push(<code key={key++}>{match[5]}</code>);
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function ReleaseNotesBody({body}: {body: string}): ReactNode {
  const lines = body.replace(/\r\n/g, '\n').split('\n');
  const blocks: ReactNode[] = [];
  let listItems: ReactNode[] = [];
  let key = 0;

  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push(
        <ul key={`ul-${key++}`} className={styles.notesList}>
          {listItems}
        </ul>,
      );
      listItems = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushList();
      continue;
    }

    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      flushList();
      blocks.push(
        <p key={`h-${key++}`} className={styles.notesHeading}>
          {renderInlineMarkdown(headingMatch[2])}
        </p>,
      );
      continue;
    }

    const bulletMatch = line.match(/^[-*+]\s+(.+)$/);
    if (bulletMatch) {
      listItems.push(
        <li key={`li-${key++}`}>{renderInlineMarkdown(bulletMatch[1])}</li>,
      );
      continue;
    }

    flushList();
    blocks.push(
      <p key={`p-${key++}`} className={styles.notesParagraph}>
        {renderInlineMarkdown(line)}
      </p>,
    );
  }

  flushList();
  return <>{blocks}</>;
}

function FirmwareCard({option}: {option: FirmwareOption}): ReactNode {
  const {release, loading} = useLatestRelease(option.repo);
  const iconUrl = useBaseUrl(option.iconPath);

  const latestReleaseUrl =
    release?.htmlUrl || `https://github.com/${option.repo}/releases/latest`;
  const allReleasesUrl = `https://github.com/${option.repo}/releases`;
  const formattedDate = formatReleaseDate(release?.publishedAt ?? null);

  return (
    <div className={clsx('software-card', styles.firmwareCard)}>
      <span className="software-card-badge">{option.badge}</span>

      <div className="software-card-icon">
        <a href={latestReleaseUrl} target="_blank" rel="noopener noreferrer">
          <img src={iconUrl} alt={option.iconAlt} />
        </a>
      </div>

      <h2 className="software-card-title">{option.title}</h2>

      <div className={styles.versionMeta}>
        {loading ? (
          <span className={styles.versionStatus}>
            Consultando última versão...
          </span>
        ) : release ? (
          <>
            <span className={styles.versionPill} title={release.tagName}>
              Última versão: {formatShortTag(release.tagName)}
            </span>
            {formattedDate && (
              <span className={styles.versionDate}>
                Publicada em {formattedDate}
              </span>
            )}
          </>
        ) : (
          <span className={styles.versionStatus}>
            Versão mais recente disponível no GitHub
          </span>
        )}
      </div>

      <p className="software-card-desc">{option.description}</p>

      <a
        className="software-card-primary-btn"
        href={latestReleaseUrl}
        target="_blank"
        rel="noopener noreferrer">
        Baixar última versão ↗
      </a>

      <div className="software-card-links">
        <Link to={option.guideTo}>Como atualizar passo a passo</Link>
        <span aria-hidden="true">·</span>
        <a href={allReleasesUrl} target="_blank" rel="noopener noreferrer">
          Todas as versões ↗
        </a>
      </div>

      {release?.body && (
        <details className={styles.notesDetails}>
          <summary className={styles.notesSummary}>
            Ver novidades desta versão
          </summary>
          <div className={styles.notesContent}>
            <ReleaseNotesBody body={release.body} />
            <a
              href={latestReleaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.notesExternalLink}>
              Abrir notas completas no GitHub ↗
            </a>
          </div>
        </details>
      )}
    </div>
  );
}

export default function FirmwareCards(): ReactNode {
  return (
    <div className="software-grid">
      {FIRMWARE_OPTIONS.map((option) => (
        <FirmwareCard key={option.id} option={option} />
      ))}
    </div>
  );
}

export function FirmwareVersionsInline(): ReactNode {
  const wired = useLatestRelease(FIRMWARE_REPOS.wired);
  const wireless = useLatestRelease(FIRMWARE_REPOS.wireless);

  if ((wired.loading && wireless.loading) || (!wired.release && !wireless.release)) {
    return null;
  }

  return (
    <div className={styles.inlineBadges}>
      {wired.release && (
        <span className={styles.inlineBadge}>
          Com fio: {formatShortTag(wired.release.tagName)}
        </span>
      )}
      {wireless.release && (
        <span className={styles.inlineBadge}>
          Wireless: {formatShortTag(wireless.release.tagName)}
        </span>
      )}
    </div>
  );
}
