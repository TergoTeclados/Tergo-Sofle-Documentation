---
name: keymap-diagrams
description: >-
  Workflow para editar e regenerar os diagramas SVG das camadas do Tergo Sofle
  usando keymap-drawer localmente. Use sempre que precisar atualizar teclas,
  adicionar novas camadas ou exemplos de atalhos, ou alterar o visual dos mapas
  de teclado na documentação.
---

# Diagramas de Layout do Tergo Sofle (keymap-drawer)

Este repositório gera todos os diagramas SVG de layout de teclado localmente a partir de um único YAML, produzindo **1 SVG por camada** com tema escuro forçado e sem rodapé.

**Nunca** edite os arquivos em `static/img/keymaps/*.svg` na mão e **nunca** peça ao usuário para exportar imagens manualmente pela interface web (`keymap-drawer.streamlit.app`).

## Caminhos principais

- **Fonte das camadas (editar aqui):** `static/img/misc/keymap_draw.yaml`
- **Configuração visual (`dark_mode`, `footer_text`, CSS extra):** `static/img/misc/keymap_draw_config.yaml`
- **Layout físico local (offline, Sofle v2):** `static/img/misc/sofle_info.json`
- **Script gerador:** `scripts/generate_keymaps.py`
- **Saída dos SVGs:** `static/img/keymaps/<slug>.svg`
- **Guia de manutenção para humanos:** `static/img/misc/DESENVOLVIMENTO_DA_DOCUMENTACAO.md`

## Como atualizar uma camada existente

1. Edite a camada correspondente em `static/img/misc/keymap_draw.yaml`.
   - Cada camada do Sofle tem exatamente **60 posições** (índices `0` a `59`).
   - Teclas destacadas em vermelho usam `{t: 'Texto', type: held}` ou `{type: held}`.
   - Teclas transparentes usam `{t: ▽, type: trans}`.
   - Teclas com duplo comportamento (Tap-Hold) usam `{h: 'HOLD', t: 'TAP'}`.
2. Rode o gerador na raiz de `Tergo-Sofle-Documentation`:
   ```bash
   npm run keymaps
   ```
   Ou, para regenerar apenas slugs específicos:
   ```bash
   uv run scripts/generate_keymaps.py --only base-abnt2 ajustes-wireless
   ```
3. Valide o build do Docusaurus quando alterar referências em páginas `.md`/`.mdx`:
   ```bash
   npm run build
   ```

## Como adicionar uma nova camada ou diagrama tutorial

1. Adicione a nova entrada sob `layers:` em `static/img/misc/keymap_draw.yaml` com 60 teclas.
2. Adicione o mapeamento explícito `"Nome da Camada": "slug-desejado"` em `LAYER_SLUGS` no arquivo `scripts/generate_keymaps.py` (recomendado para manter nomes de arquivo curtos e estáveis).
3. Execute `npm run keymaps` e confirme o arquivo gerado em `static/img/keymaps/<slug>.svg`.
4. Referencie na documentação como `![Descrição](/img/keymaps/<slug>.svg)`.

## Convenção de uso na documentação (Docusaurus)

- Prefira **1 SVG por camada** combinado com `<Tabs>` nativo do Docusaurus em vez de imagens gigantes contendo múltiplas camadas juntas.
- Sempre que uma camada variar entre **ABNT2** e **ANSI**, use `<Tabs groupId="keyboard-layout">` com `value="abnt2"` (`default`) e `value="ansi"` para sincronizar com o seletor do topo do manual.
- Em componentes MDX que escolhem imagens via expressão JavaScript (`{condicao ? <img .../> : ...}`), use `useBaseUrl('/img/keymaps/...')` de `@docusaurus/useBaseUrl` para respeitar o `baseUrl` do site (`/Tergo-Sofle-Documentation/`).
- Respeite sempre as regras de escrita de `GEMINI.md` (sem travessão `—`, termos **Com fio**, **Sem fio (Wireless)**, **ANSI** e **ABNT2**).

## Mapa atual de slugs (`uv run scripts/generate_keymaps.py --list`)

- `base-abnt2.svg` - Base (Padrão ABNT2)
- `base-ansi.svg` - Base (Padrão Internacional)
- `base-modo-adepto.svg` - Base (Modo Adepto)
- `simbolos-abnt2.svg` - Símbolos e Navegação (Padrão ABNT2)
- `simbolos-ansi.svg` - Símbolos e Navegação (Padrão Internacional)
- `midia.svg` - Mídia
- `numerico.svg` - Teclado Numérico
- `ajustes-com-fio.svg` - Ajustes (Com fio)
- `ajustes-wireless.svg` - Ajustes (Sem fio / Wireless)
- `mouse-modo-adepto.svg` - Simulador de Mouse (modo Adepto)
- `teclas-camada-destacadas.svg` - Camada base com botões de camada destacados
- `alternar-modos.svg` - Alternar entre modos (camadas base)
- `ativar-bootloader-receptor.svg` - Receptor - Ativar modo de gravação
- `desbloquear-zmk-studio-forma-1.svg` - Desbloquear ZMK Studio (Forma 1)
- `desbloquear-zmk-studio-forma-2.svg` - Desbloquear ZMK Studio (Forma 2)
- `exemplo-home-row-mod.svg` - Exemplo Home Row Mod
