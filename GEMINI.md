# Regras de Escrita e Estilo da Documentação (Tergo Sofle)

Estas diretrizes se aplicam a toda a documentação e páginas deste repositório.

## Pontuação e naturalidade do texto
- **Nunca use o caractere travessão (`—`, em-dash).** Ele deixa o texto com cara artificial. Use vírgulas, dois-pontos, parênteses, ponto final ou hífen simples (`-`) conforme o contexto.
- Escreva em português brasileiro natural, direto e humano, como alguém explicando com calma para quem acabou de abrir a caixa do teclado.

## Clareza e tom para iniciantes
- O Tergo Sofle introduz vários conceitos novos (formato dividido, camadas, layout ANSI/ABNT2, softwares de remapeamento). Sempre priorize uma progressão do mais simples para o mais avançado, evitando sobrecarregar quem está no primeiro dia.
- Evite jargão técnico desnecessário nas páginas iniciais (por exemplo, prefira "documentação" em vez de "repositório").
- Em páginas de entrada, menus e cards de acesso rápido, descreva seções de manutenção e resolução de problemas de forma genérica e tranquila (ex.: "Cuidados, manutenção e suporte", "conservação, limpeza e orientações quando precisar"). Não liste falhas alarmantes na vitrine da documentação.

## Padronização de termos
- Refira-se às duas versões do teclado de forma consistente: **Com fio** e **Sem fio (Wireless)** (ou **Wireless**).
- Escreva corretamente os padrões de teclado: **ANSI** e **ABNT2**.

## Formatação em Docusaurus / MDX
- Mantenha os manuais em Markdown simples de editar, recorrendo apenas a recursos nativos do Docusaurus quando trouxerem ganho claro (como `<Tabs>`, tabelas e `<details>`).
- Evite empilhar várias caixas coloridas (`:::tip`, `:::note`, `:::warning`, `:::danger`) em sequência. Reserve alertas visuais fortes para avisos realmente críticos (como risco de dano ao hardware ou bloqueios no primeiro uso).

## Diagramas de layout de teclado (keymap-drawer)
- Nunca edite manualmente os SVGs de layout nem peça ao usuário para exportá-los pela interface web do `keymap-drawer`.
- A fonte única da verdade dos layouts é `static/img/misc/keymap_draw.yaml`, com configuração visual em `static/img/misc/keymap_draw_config.yaml` (`dark_mode: true`, `footer_text: ""`).
- Para regenerar todos os SVGs individuais (1 por camada em `static/img/keymaps/`), execute `npm run keymaps` (ou `uv run scripts/generate_keymaps.py`).
- Para detalhes completos sobre nomenclatura, novas camadas e uso de `<Tabs>` sincronizados, consulte a skill `.agents/skills/keymap-diagrams/SKILL.md` e `static/img/misc/DESENVOLVIMENTO_DA_DOCUMENTACAO.md`.

## Notas de release de firmware
- Sempre que redigir ou revisar notas de release para os firmwares **Com fio** (`vial-qmk-firmware`) ou **Sem fio (Wireless)** (`zmk-config-tergo-sofle`), consulte `static/img/misc/PADRAO_NOTAS_DE_RELEASE.md`.
- Descreva correções de forma serena e construtiva (evite linguagem alarmante sobre bugs) e mantenha o Markdown compatível com o renderizador da página `docs/FIRMWARE.mdx` (evite `> [!TIP]`/`> [!IMPORTANT]` e `*itálico*`).

## Índice para IA (`llms.txt` e `llms-full.txt`)
- Todo `npm run build` / `yarn build` (incluindo o deploy do GitHub Pages) gera automaticamente `llms.txt`, `llms-full.txt` e espelhos limpos em `llms/*.md` a partir de `docs/` via `scripts/generate-llms.mjs` (plugado no `docusaurus.config.ts`).
- Não commite arquivos gerados manualmente em `static/`; para testar localmente, execute `npm run llms` (saída em `build/`).

