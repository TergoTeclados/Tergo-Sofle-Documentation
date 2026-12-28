---
sidebar_label: 'Modificar Firmware'
sidebar_position: 1
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Modificar Firmware (Versão com fio)

Este guia é voltado para quem quer editar diretamente o código-fonte do [firmware QMK](https://docs.qmk.fm/#/) (via nosso fork do Vial-QMK) para desbloquear recursos que vão além da interface visual do Vial.

Existem **dois caminhos** para compilar o firmware:
- **Na nuvem (mais simples):** usando apenas um fork do `vial-qmk-firmware` no GitHub, sem instalar compiladores nem baixar o repositório inteiro no computador. Recomendado para quase todas as customizações.
- **Localmente no computador (avançado):** compilando direto no Windows, Linux ou macOS com o QMK. Recomendado para testes muito frequentes ou modificações maiores no código.

## Requisitos e visão geral

- **Conhecimento recomendado:** noções de programação (experiência com linguagem **C** e **Git** facilita bastante).
- **Como funciona:** o Tergo Sofle **Com fio** usa o **Vial**, um fork do firmware open-source **QMK** (em C) que adiciona a interface de edição em tempo real. O código-fonte com as adaptações da Tergo está no [nosso fork do Vial-QMK](https://github.com/TergoTeclados/vial-qmk-firmware).

:::tip Dica: use uma IA no computador para facilitar
Você não precisa fazer todas as alterações e comandos na mão. Ferramentas de IA que rodam direto no computador e acessam a pasta do projeto (como editores com agente integrado ou assistentes de terminal) facilitam muito na hora de preparar o ambiente, navegar pela pasta `keyboards/tergo_sofle`, editar código em C e corrigir eventuais erros de compilação. Basta abrir a pasta clonada na ferramenta e explicar em português o que você deseja alterar.
:::

---

## Opção 1: compilar na nuvem (GitHub Actions)

Você não precisa instalar o QMK no seu computador para gerar um firmware customizado: o próprio **GitHub Actions** compila os arquivos `.uf2` automaticamente na nuvem (gratuitamente em repositórios públicos) a cada `push` no seu fork.

### 1. Preparar seu fork no GitHub

1. Faça um **fork** do [repositório Vial-QMK da Tergo](https://github.com/TergoTeclados/vial-qmk-firmware) para a sua conta no GitHub.
2. No seu fork, abra a aba **Actions** e clique para habilitar os workflows (caso o GitHub peça confirmação).

### 2. Editar, compilar e baixar o firmware

1. Edite os arquivos em `keyboards/tergo_sofle/` (pode ser **direto pelo navegador** no GitHub ou clonando o fork no seu computador com [GitHub Desktop](https://desktop.github.com/) ou Git).
2. Salve as alterações fazendo **commit** (e **push**, se estiver editando no computador).
3. Abra a aba **Actions** no seu fork: o workflow **Build Tergo Sofle Firmware** começará a compilar automaticamente (costuma levar de 1 a 2 minutos).
4. Quando concluir com sucesso, abra a execução, role até a seção **Artifacts** no final da página e baixe o arquivo `.zip` gerado (`tergo-sofle-firmware-...`).
5. Extraia o `.zip` e escolha o arquivo correspondente ao seu layout:
   - **`_internacional.uf2`**: padrão **ANSI** (Internacional).
   - **`_abnt2.uf2`**: padrão brasileiro **ABNT2**.

*(Você também pode disparar uma compilação manual pela aba **Actions** > **Build Tergo Sofle Firmware** > **Run workflow**, escolhendo um nome de versão opcional e se quer compilar os dois padrões ou apenas um deles.)*

---

## Principais arquivos do Tergo Sofle

Na maioria das personalizações, você só precisa mexer dentro da pasta `keyboards/tergo_sofle/`:

| Pasta / arquivo | Para que serve |
| --- | --- |
| `keyboards/tergo_sofle/keymaps/default/keymap.c` | Camadas padrão (ANSI e ABNT2), macros, RGB por camada e lógica de teclas customizadas |
| `keyboards/tergo_sofle/keymaps/default/config.h` | Limite de brilho RGB, tempos de desligamento (OLED/RGB), velocidade do mouse e opções gerais |
| `keyboards/tergo_sofle/keymaps/default/rules.mk` | Ativa ou desativa recursos do firmware (OLED, RGB, Caps Word, NKRO, Mouse Keys, encoders) |
| `keyboards/tergo_sofle/keymaps/default/oled.c` | Conteúdo exibido nas telas OLED e controle da animação |
| `keyboards/tergo_sofle/keymaps/default/art/moon_tergo.c` | Frames da arte exibida na tela OLED (veja o guia [Customizar arte na tela OLED](./CUSTOMIZAR_IMAGEM_OLED.md)) |
| `keyboards/tergo_sofle/keymaps/default/vial.json` | Definição da interface exibida no aplicativo Vial |
| `keyboards/tergo_sofle/rev1/info.json` | Definição de hardware, matriz de pinos e layout físico do Tergo Sofle |

*Nota: mesmo que o seu teclado não tenha RGB ou telas OLED, você não precisa desabilitar esses recursos no código; o firmware funciona normalmente.*

---

## Opção 2: compilar localmente no computador (avançado)

Se você pretende fazer muitos testes seguidos ou prefere compilar offline:

### 1. Preparar o ambiente

1. Siga até o tópico 3 do guia oficial [Setting Up Your QMK Environment](https://docs.qmk.fm/#/newbs_getting_started) e não esqueça de rodar `qmk setup`.
2. Faça um fork ou clone o [repositório Vial-QMK da Tergo](https://github.com/TergoTeclados/vial-qmk-firmware). *(Se preferir usar interface visual para o Git, recomendamos o [GitHub Desktop](https://desktop.github.com/).)*
3. Dentro da pasta do repositório clonado, baixe os submódulos executando:
   ```bash
   qmk git-submodule
   ```
   *(Se suspeitar que algum submódulo faltou, rode também `git submodule update --init --recursive`.)*

### 2. Otimizar a velocidade do Git (recomendado)

Por ser um fork completo do QMK, o repositório traz mais de 2.000 outros teclados e vários submódulos, o que pode deixar `git status`, `git commit`, `git fetch` e `git push` bem lentos no computador.

Após clonar, execute na raiz do repositório o script de otimização do seu sistema:

<Tabs groupId="operating-system">
  <TabItem value="windows" label="Windows (PowerShell)" default>

```powershell
.\setup-git-optimizations.ps1
```

  </TabItem>
  <TabItem value="unix" label="Linux / macOS (Bash)">

```bash
./setup-git-optimizations.sh
```

  </TabItem>
</Tabs>

Esse script aplica configurações locais de performance do Git (`fsmonitor`, cache de arquivos, desativação de varredura desnecessária de submódulos e manutenção em segundo plano) e ativa o `sparse-checkout` para ocultar localmente os outros teclados em `keyboards/`, mantendo o núcleo do QMK e `keyboards/tergo_sofle/` sem alterar o histórico do Git.

<details>
<summary>Opções extras do script de otimização (consultar outro teclado ou restaurar tudo)</summary>

- **Consultar outro teclado temporariamente:** `git sparse-checkout add keyboards/<nome>`
- **Restaurar todos os teclados em `keyboards/`:** `.\setup-git-optimizations.ps1 -RestoreAll` (Windows) ou `./setup-git-optimizations.sh --restore-all` (Linux/macOS)
- **Aplicar apenas as otimizações do Git sem `sparse-checkout`:** `.\setup-git-optimizations.ps1 -NoSparse` (Windows) ou `./setup-git-optimizations.sh --no-sparse` (Linux/macOS)

</details>

### 3. Compilar o firmware localmente

1. Abra o **QMK MSYS** (ou terminal com QMK) na raiz do repositório.
2. Execute `./compile_tergo.sh`.
3. O script gera os arquivos `.uf2` (versões ANSI e ABNT2) na pasta `.build_tergo` (ou `.build`, caso você compile manualmente com comandos QMK, gerando arquivos como `tergo_sofle_rev1_default_rp2040_ce.uf2`).

---

## Gravar no teclado

Pegue o arquivo `.uf2` gerado (seja baixado dos **Artifacts** no GitHub Actions ou compilado localmente) e grave nas duas metades seguindo o [guia de atualização de firmware](../COMO_ATUALIZAR_FIRMWARE.md).

---

## Limitações conhecidas do fork Vial

Como o Vial é um fork do QMK, algumas opções da documentação oficial do QMK podem ser sobrescritas pela camada do Vial:

- **Não funcionam no Vial:** `TAPPING_TERM_PER_KEY` e variações semelhantes (como `PERMISSIVE_HOLD_PER_KEY`).
- **Funciona nos testes:** `QUICK_TAP_TERM`.

*(Se você descobrir outras incompatibilidades, fique à vontade para nos avisar e enriquecer esta lista!)*

## Recursos, comunidade e contribuição

- **Documentação oficial do QMK:** [site oficial](https://docs.qmk.fm/#/) ou [repositório no GitHub](https://github.com/qmk/qmk_firmware) (ótimo para pesquisar issues e exemplos) e [lista geral de recursos](https://github.com/samhocevar-forks/qmk-firmware/blob/master/docs/features.md) *(referência histórica para ter noção do que existe)*.
- **Comunidades:** [Discord da Tergo](https://discord.gg/uJwf5hnurs), [Discord do QMK](https://discord.com/invite/qmk) e os subreddits [r/olkb](https://www.reddit.com/r/olkb/) e [r/ErgoMechKeyboards](https://www.reddit.com/r/ErgoMechKeyboards/).
- **Contribua:** nossa equipe é pequena e super dedicada! Pull requests, melhorias e compartilhamento de funcionalidades no [repositório do firmware](https://github.com/TergoTeclados/vial-qmk-firmware) são sempre bem-vindos.

## Perguntas frequentes (FAQ)

**Quando vale usar o QMK puro em vez do fork Vial-QMK da Tergo?**
Apenas se você não fizer questão da interface do Vial e quiser recursos que o Vial limita, como [tap-hold por tecla](https://github.com/qmk/qmk_firmware/blob/master/docs/tap_hold.md) ou novidades muito recentes do QMK. *(O QMK padrão conta com a interface [VIA](https://www.caniusevia.com/), que é mais limitada que o Vial.)*

**E se os forks da Tergo estiverem desatualizados?**
É só nos avisar que sincronizamos com os repositórios originais.
