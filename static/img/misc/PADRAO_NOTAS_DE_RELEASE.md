# Padrão de Notas de Release (Firmware Tergo Sofle)

Este guia interno define o formato, o tom e as regras para escrever notas de release oficiais do firmware do Tergo Sofle (tanto **Com fio** quanto **Sem fio (Wireless)**). Ele serve de referência para humanos e para IAs ao preparar novos lançamentos no GitHub.

---

## Princípios de escrita e tom

- Siga sempre as diretrizes gerais de `GEMINI.md` (português brasileiro natural, direto e acolhedor, **sem travessão `—`**).
- **Foque no benefício prático para quem usa o teclado**, e não em nomes internos de arquivos, funções ou commits.
- **Comunique correções de forma serena e construtiva:** evite linguagem alarmante ou pessimista (não diga "corrigido bug grave que travava..." nem "havia uma falha..."). Prefira formulações tranquilas e precisas:
  - Bom: *"Resolvido comportamento incomum em que eventualmente o RGB de uma metade não desligava sozinho ao entrar em descanso."*
  - Bom: *"Mais estabilidade na reconexão sem fio entre as metades e o receptor após o modo de descanso."*
  - Evitar: *"Corrigido bug antigo onde o RGB travava aceso sem parar."*
- **Ordene do mais visível para o mais técnico:**
  1. Novidades e recursos que o usuário percebe no dia a dia.
  2. Ajustes de conforto, visual ou estabilidade (incluindo correções sutis).
  3. Itens técnicos ou avançados (suporte a novos componentes de fornecedores, scripts de compilação local, etc.).
- **Use os termos padronizados:** **Com fio**, **Sem fio (Wireless)**, **ANSI**, **ABNT2**, **Vial**, **ZMK Studio**.

---

## Compatibilidade com o Hub de Firmware da documentação

A página [Firmware e Atualizações](https://tergoteclados.github.io/Tergo-Sofle-Documentation/docs/FIRMWARE) puxa automaticamente o texto da última release do GitHub (`src/components/FirmwareReleases/index.tsx`). Para que as notas fiquem bonitas tanto no **GitHub Releases** quanto no **site da documentação**:

- **Use:** títulos (`##`, `###`), parágrafos, listas com `-`, `**negrito**`, `` `código` `` e `[links](https://...)`.
- **Evite:** blocos de alerta do GitHub (`> [!TIP]`, `> [!IMPORTANT]`, `> [!NOTE]`), tabelas Markdown e `*itálico*` com asterisco simples. O renderizador da página de firmware não interpreta `> [!TIP]` nem itálico, exibindo esses símbolos literalmente. Prefira parágrafos começando com `**Dica:**` ou `**Importante:**`.

---

## Convenção de tags e arquivos

### Versão Com fio (`TergoTeclados/vial-qmk-firmware`)
- **Branch principal:** `vial`
- **Tag:** `tergo-sofle-vX.YZ` (ex.: `tergo-sofle-v1.09`)
- **Título da release:** `Tergo Sofle v1.09 (Com fio)`
- **Arquivos `.uf2`:**
  - `firmware_tergo_sofle_v109_abnt2.uf2`
  - `firmware_tergo_sofle_v109_internacional.uf2`
- **Link do guia de atualização:** `https://tergoteclados.github.io/Tergo-Sofle-Documentation/docs/guias/especifico_versao_padrao/COMO_ATUALIZAR_FIRMWARE`

### Versão Sem fio / Wireless (`TergoTeclados/zmk-config-tergo-sofle`)
- **Tag:** `vX.Y.Z` (ex.: `v1.4.0`)
- **Título da release:** `Tergo Sofle Wireless v1.4.0`
- **Link do guia de atualização:** `https://tergoteclados.github.io/Tergo-Sofle-Documentation/docs/guias/especifico_versao_wireless/COMO_ATUALIZAR_FIRMWARE`

---

## Modelo padrão: Com fio (Vial-QMK)

```markdown
Firmware oficial do [teclado Tergo Sofle](https://tecladoergonomico.com.br/) na versão **Com fio**.

Consulte o [Guia de Atualização do Firmware (Com fio)](https://tergoteclados.github.io/Tergo-Sofle-Documentation/docs/guias/especifico_versao_padrao/COMO_ATUALIZAR_FIRMWARE) para atualizar o seu teclado passo a passo.

**Qual arquivo baixar?** Escolha a versão **ABNT2** (padrão brasileiro, com `Ç`) ou **Internacional** (padrão ANSI), conforme o layout que você utiliza.

## Novidades desta versão (`vX.YZ`)

- **Recurso principal:** explicação clara e direta do benefício, com link para a [seção correspondente da documentação](https://tergoteclados.github.io/Tergo-Sofle-Documentation/docs/MANUAL_TERGO_SOFLE) quando útil.
- **Outro destaque ou melhoria:** descrição objetiva, sem jargão desnecessário.
- **Mais estabilidade (opcional):** descrição serena de ajustes internos ou comportamentos incomuns resolvidos.

## Antes de atualizar

- **Salve seu layout no Vial:** se você personalizou teclas ou macros, faça backup pelo aplicativo desktop do Vial (`File > Save current layout`) antes de gravar o novo firmware.
- **Atualize as duas metades:** grave o arquivo `.uf2` tanto na metade esquerda quanto na metade direita, sempre pela entrada USB **superior** de cada lado.
```

---

## Modelo padrão: Sem fio / Wireless (ZMK)

```markdown
Firmware oficial do [teclado Tergo Sofle](https://tecladoergonomico.com.br/) na versão **Sem fio (Wireless)**.

Consulte o [Guia de Atualização do Firmware (Wireless)](https://tergoteclados.github.io/Tergo-Sofle-Documentation/docs/guias/especifico_versao_wireless/COMO_ATUALIZAR_FIRMWARE) para atualizar o seu teclado passo a passo.

**Não sabe quais arquivos baixar?** O guia acima explica como escolher entre **ABNT2 / ANSI** e **displayV1 / displayV2**.

## Novidades desta versão (`vX.Y.Z`)

- **Recurso principal:** explicação clara e direta do benefício, com link para a documentação quando útil.
- **Mais estabilidade (opcional):** descrição serena de melhorias de conexão, bateria ou descanso.

## Quais partes atualizar

Informe aqui de forma direta se esta versão exige atualizar apenas o **receptor** ou **o receptor e as metades esquerda e direita**.
```
