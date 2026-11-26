# Como usar layout Português Brasil ABNT2 (Versão sem fio)

Este guia mostra como configurar seu Tergo Sofle Wireless no padrão brasileiro **ABNT2**, com a tecla `Ç` e acentos diretamente na camada principal.

As teclas destacadas em vermelho abaixo são as que mudam em relação ao padrão internacional (ANSI):

![Mapa da camada base ABNT2](/img/keymaps/base-abnt2.svg)

## Passo a passo

A troca envolve apenas dois pontos: gravar o _firmware_ ABNT2 no **receptor** e garantir que o sistema operacional esteja em ABNT2.

### 1. Grave o firmware ABNT2 no receptor

1. Baixe o arquivo `.uf2` do receptor com **ABNT2** na [página de lançamentos do firmware Wireless](https://github.com/TergoTeclados/zmk-config-tergo-sofle/releases/) (atente-se também se sua tela é `displayV1` ou `displayV2`, conforme explicado no [guia de atualização de firmware](./COMO_ATUALIZAR_FIRMWARE.mdx)).
2. Coloque o receptor em modo de gravação (`NICENANO`) e cole o arquivo baixado dentro da pasta. *(Se precisar do passo a passo detalhado, veja [Como atualizar o firmware](./COMO_ATUALIZAR_FIRMWARE.mdx).)*

### 2. Confira o layout no seu computador

1. Garanta que o layout de teclado do sistema operacional seja **Português (Brasil ABNT2)**.
2. Teste apertar a tecla à direita da letra `L`: ela deve digitar `Ç`.
3. Se precisar adicionar o layout ABNT2 no Windows, [este tutorial rápido](https://tecnoblog.net/responde/como-configurar-o-teclado-de-um-notebook-windows-abnt-e-abnt2/) mostra como fazer. Quando há mais de um idioma instalado, você pode alternar pela barra de tarefas:

![Indicador de layouts de teclado no Windows](/img/teclados_no_windows.png)

:::note Sobre o visual no ZMK Studio
O ZMK Studio ainda exibe o mapa visual no padrão internacional (ANSI), então onde o teclado digita `Ç` o software mostra `;`. Confira a tabela de equivalência no [Manual (Sem fio / Wireless)](../../MANUAL_TERGO_SOFLE_WIRELESS.mdx#usa-abnt2-leia-antes-de-customizar-no-zmk-studio) sempre que for customizar teclas especiais.
:::
