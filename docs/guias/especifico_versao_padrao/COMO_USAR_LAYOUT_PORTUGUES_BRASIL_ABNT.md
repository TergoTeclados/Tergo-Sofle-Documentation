# Como usar layout Português Brasil ABNT2 (Versão com fio)

Este guia mostra como configurar seu Tergo Sofle (com fio) no padrão brasileiro **ABNT2**, com a tecla `Ç` e acentos na camada principal.

As teclas destacadas em vermelho abaixo são as que mudam em relação ao padrão internacional (ANSI):

![Mapa da camada base ABNT2](/img/keymaps/base-abnt2.svg)

## Passo a passo

A troca envolve apenas dois pontos: gravar o _firmware_ ABNT2 no teclado e conferir se o sistema operacional e o Vial também estão em ABNT2.

1. **Baixe o firmware ABNT2** na [página de lançamentos do firmware](https://github.com/TergoTeclados/vial-qmk-firmware/releases/) (o arquivo tem nome semelhante a `firmware_tergo_sofle_vxxx_abnt2.uf2`).
2. **Grave o firmware nas duas metades** seguindo o [guia de atualização de firmware](./COMO_ATUALIZAR_FIRMWARE.md).
3. **Ajuste o idioma no Vial:** abra o Vial com o teclado conectado, acesse o menu `Keyboard layout` no canto superior esquerdo e selecione **Brazilian (QWERTY)** para visualizar o `Ç` corretamente.
4. **Confira o layout do seu sistema operacional:** garanta que o computador esteja usando **Português (Brasil ABNT2)**. Se o seu teclado anterior já era ABNT2, normalmente não será preciso alterar nada.

No Windows, quando há mais de um idioma de teclado instalado, você pode alternar clicando no indicador no canto inferior direito da barra de tarefas:

![Indicador de layouts de teclado no Windows](/img/teclados_no_windows.png)

Pronto! Teste digitar `Ç` e acentos e use o Vial sempre que quiser consultar a posição de qualquer tecla.
