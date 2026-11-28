# Como usar layout Português Brasil ABNT2 (Versão sem fio)

Este guia mostra como configurar seu Tergo Sofle Wireless no padrão brasileiro **ABNT2**, com a tecla `Ç` e acentos diretamente na camada principal.

As teclas destacadas em vermelho abaixo são as que mudam em relação ao padrão internacional (ANSI):

![Mapa da camada base ABNT2](/img/keymaps/base-abnt2.svg)

## Passo a passo

A troca envolve dois pontos: atualizar o _firmware_ do teclado escolhendo a versão **ABNT2** para o receptor e garantir que o sistema operacional esteja em ABNT2.

### 1. Grave o firmware com a versão ABNT2

1. Baixe os 3 arquivos `.uf2` na [página de lançamentos do firmware Wireless](https://github.com/TergoTeclados/zmk-config-tergo-sofle/releases/): o arquivo do receptor com **ABNT2** (atentando-se se sua tela é `displayV1` ou `displayV2`), a metade esquerda e a metade direita.
2. Siga o passo a passo completo em [Como atualizar o firmware](./COMO_ATUALIZAR_FIRMWARE.mdx) para gravar todas as partes (sem precisar usar o `reset-firmware`).

### 2. Confira o layout no seu computador

1. Garanta que o layout de teclado do sistema operacional seja **Português (Brasil ABNT2)**.
2. Teste apertar a tecla à direita da letra `L`: ela deve digitar `Ç`.
3. Se precisar adicionar o layout ABNT2 no Windows, [este tutorial rápido](https://tecnoblog.net/responde/como-configurar-o-teclado-de-um-notebook-windows-abnt-e-abnt2/) mostra como fazer. Quando há mais de um idioma instalado, você pode alternar pela barra de tarefas:

![Indicador de layouts de teclado no Windows](/img/teclados_no_windows.png)

:::note Sobre o visual no ZMK Studio
O ZMK Studio ainda exibe o mapa visual no padrão internacional (ANSI), então onde o teclado digita `Ç` o software mostra `;`. Confira a tabela de equivalência no [Manual (Sem fio / Wireless)](../../MANUAL_TERGO_SOFLE_WIRELESS.mdx#usa-abnt2-leia-antes-de-customizar-no-zmk-studio) sempre que for customizar teclas especiais.
:::
