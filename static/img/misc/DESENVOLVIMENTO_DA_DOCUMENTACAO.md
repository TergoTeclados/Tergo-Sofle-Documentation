# Desenvolvimento da Documentação

Este guia reúne as instruções internas para manter e atualizar a documentação do Tergo Sofle.

---

## Gerar e atualizar os diagramas de layout (SVGs das camadas)

Os mapas visuais de teclas da documentação são gerados localmente com o [keymap-drawer](https://github.com/caksoylar/keymap-drawer), sem precisar abrir a interface web.

### Arquivos envolvidos

| Arquivo | Função |
|---|---|
| `static/img/misc/keymap_draw.yaml` | Fonte única da verdade com todas as camadas e teclas |
| `static/img/misc/keymap_draw_config.yaml` | Configurações visuais (`dark_mode: true`, `footer_text: ""`, etc.) |
| `static/img/misc/sofle_info.json` | Cópia local do layout físico do Sofle (`splitkb/aurora/sofle_v2/rev1`), para geração offline |
| `scripts/generate_keymaps.py` | Script Python que gera 1 SVG por camada em `static/img/keymaps/` |
| `static/img/keymaps/*.svg` | SVGs individuais gerados automaticamente (não edite manualmente) |

### Pré-requisito

Ter o [uv](https://docs.astral.sh/uv/) instalado na máquina (ele baixa e isola o `keymap-drawer` automaticamente na execução).

### Como atualizar os diagramas

1. Edite as teclas ou camadas desejadas em `static/img/misc/keymap_draw.yaml`.
2. Na raiz do repositório, execute:

```bash
npm run keymaps
```

*(Equivalente a `uv run scripts/generate_keymaps.py`.)*

3. Todos os SVGs serão regenerados de forma padronizada em `static/img/keymaps/`.

### Comandos úteis

- **Listar todas as camadas e seus nomes de arquivo:**
  ```bash
  uv run scripts/generate_keymaps.py --list
  ```
- **Regenerar apenas uma ou algumas camadas específicas:**
  ```bash
  uv run scripts/generate_keymaps.py --only base-abnt2 ajustes-wireless
  ```

### Como adicionar uma nova camada ou diagrama tutorial

1. Adicione a nova camada na seção `layers:` de `static/img/misc/keymap_draw.yaml`.
2. *(Opcional, mas recomendado)* Registre o nome amigável do arquivo no dicionário `LAYER_SLUGS` em `scripts/generate_keymaps.py` (se não registrar, o script gera um nome automático em kebab-case).
3. Rode `npm run keymaps`.
4. Referencie a imagem nos manuais usando `/img/keymaps/<slug>.svg`.

### Como montar camadas dinamicamente nas páginas

Em vez de agrupar várias camadas em uma única imagem gigante, use os SVGs individuais com `<Tabs>` nativo do Docusaurus:
- Use `groupId="keyboard-layout"` com os valores `abnt2` e `ansi` para manter sincronizada a escolha de layout do leitor ao longo da página.
- Veja o exemplo completo em `docs/_shared/camadas_teclas.mdx`.

---

## Padrão de notas de release de firmware

As diretrizes de tom, estrutura e modelos para publicar novas versões no GitHub (compatíveis com a página `Firmware e Atualizações`) ficam documentadas em `static/img/misc/PADRAO_NOTAS_DE_RELEASE.md`.

---

## Hook para formatação

No Windows:

```bash
pip install pre-commit
python -m pre_commit install
python -m pre_commit run --all-files
```
