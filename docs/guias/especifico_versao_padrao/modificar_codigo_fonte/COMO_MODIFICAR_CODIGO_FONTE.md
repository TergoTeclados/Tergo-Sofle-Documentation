---
sidebar_label: 'Modificar Firmware'
sidebar_position: 1
---

# Modificar Firmware (Versão com fio)

Este guia é voltado para quem quer editar diretamente o código-fonte do [firmware QMK](https://docs.qmk.fm/#/) (via nosso fork do Vial-QMK) para desbloquear recursos que vão além da interface visual do Vial.

## Requisitos e visão geral

- **Conhecimento recomendado:** noções de programação (experiência com linguagem **C** e **Git** facilita bastante).
- **Como funciona:** o Tergo Sofle com fio usa o **Vial**, um fork do firmware open-source **QMK** (em C) que adiciona a interface de edição em tempo real. O código-fonte com as adaptações da Tergo está no [nosso fork do Vial-QMK](https://github.com/TergoTeclados/vial-qmk-firmware).

:::tip Dica: use uma IA no computador para facilitar
Você não precisa fazer todas as alterações e comandos na mão. Ferramentas de IA que rodam direto no computador e acessam a pasta do projeto (como editores com agente integrado ou assistentes de terminal) facilitam muito na hora de preparar o ambiente, navegar pela pasta `keyboards/tergo_sofle`, editar código em C e corrigir eventuais erros de compilação. Basta abrir a pasta clonada na ferramenta e explicar em português o que você deseja alterar.
:::

## 1. Preparar o ambiente

1. Siga até o tópico 3 do guia oficial [Setting Up Your QMK Environment](https://docs.qmk.fm/#/newbs_getting_started) e não esqueça de rodar `qmk setup`.
2. Faça um fork ou clone o [repositório Vial-QMK da Tergo](https://github.com/TergoTeclados/vial-qmk-firmware). *(Se preferir usar interface visual para o Git, recomendamos o [GitHub Desktop](https://desktop.github.com/).)*
3. Dentro da pasta do repositório clonado, baixe os submódulos executando:
   ```bash
   qmk git-submodule
   ```
   *(Se suspeitar que algum submódulo faltou, rode também `git submodule update --init --recursive`.)*

:::tip Otimização recomendada do Git
Como o repositório tem muitos arquivos e submódulos, as operações de Git podem ficar lentas. Após clonar, execute o script de otimização correspondente ao seu sistema:

- **Windows (PowerShell):** `.\setup-git-optimizations.ps1`
- **Linux / macOS:** `./setup-git-optimizations.sh`
:::

## 2. Editar e compilar o firmware

As configurações específicas do teclado ficam em `keyboards/tergo_sofle`. Faça suas alterações lá e, para compilar:

1. Abra o **QMK MSYS** (ou terminal com QMK) na raiz do repositório.
2. Execute `./compile_tergo.sh`.
3. O script gera os arquivos `.uf2` (versões ANSI e ABNT2) na pasta `.build_tergo` (ou `.build`, caso você compile manualmente com comandos QMK, gerando arquivos como `tergo_sofle_rev1_default_rp2040_ce.uf2`).

*Nota: mesmo que o seu teclado não tenha RGB ou telas OLED, você não precisa desabilitar esses recursos no código; o firmware funciona normalmente.*

## 3. Gravar no teclado

Pegue o arquivo `.uf2` gerado e grave nas duas metades seguindo o [guia de atualização de firmware](../COMO_ATUALIZAR_FIRMWARE.md).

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
