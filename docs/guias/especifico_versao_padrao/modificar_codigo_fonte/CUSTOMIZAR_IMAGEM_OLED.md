import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Customizar arte na tela OLED (Versão com fio)

Neste guia você aprende a trocar a imagem ou animação exibida na tela OLED do Tergo Sofle (com fio).

*Pré-requisito: já ter o ambiente configurado pelo guia [Modificar Firmware](./COMO_MODIFICAR_CODIGO_FONTE.md).*

## Como a animação original funciona

A função `render_logo` controla o desenho na tela OLED. A cada intervalo definido em `TIME_BETWEEN_LOOPING_ANIMATION`, o firmware percorre e renderiza os frames cadastrados, um por vez.

## 1. Crie sua imagem ou animação

Use um editor de pixel art como o [Pixilart](https://www.pixilart.com/draw) (gratuito no navegador) ou o [Aseprite](https://www.aseprite.org/) (ótimo para animações).

- **Resolução recomendada:** `32 x 128` pixels.
- **Contraste:** prefira **fundo preto e traços brancos**, que ficam mais nítidos na tela OLED. *(Se a imagem tiver outra resolução, você ainda pode ajustá-la na etapa de conversão abaixo.)*

## 2. Converta a imagem para código

Acesse o [image2cpp](https://javl.github.io/image2cpp/) e siga estes passos:

1. Envie sua imagem na seção 1.
2. Na seção 2, selecione **Black** em *Background color* e ajuste o enquadramento conferindo a prévia na seção 3.
3. Na seção 4, escolha **Plain bytes** em *Code output format* e **Vertical** em *Draw mode*.
4. Clique em **Generate code** e copie os bytes gerados.

## 3. Insira no código-fonte

Escolha abaixo se você quer colocar uma **imagem estática** ou uma **animação**:

<Tabs>
  <TabItem value="estatica" label="Imagem estática" default>

1. No arquivo `oled.c`, comente ou apague a linha `#define TERGO_ENABLE_ANIMATION`.
2. No arquivo `moon_tergo.c`, cole o código convertido no primeiro item do array `moon_tergo` (onde está o comentário `// 'Stars1', 32x128px`).
3. Salve, compile e grave o firmware.

  </TabItem>
  <TabItem value="animacao" label="Animação (vários frames)">

1. No arquivo `moon_tergo.h`, atualize `TERGO_ANIMATION_NUM_OF_FRAMES` com a quantidade total de frames da sua animação.
2. No arquivo `moon_tergo.c`, ajuste o array `moon_tergo` para ter exatamente esse número de posições e cole o código convertido de cada frame em ordem.
3. Ajuste `TIME_BETWEEN_LOOPING_ANIMATION` para definir o intervalo entre cada repetição da animação. *(O primeiro frame permanece parado na tela enquanto aguarda o próximo loop.)*
4. Salve, compile e grave o firmware.

  </TabItem>
</Tabs>

## Referência em vídeo

- [Este vídeo no YouTube](https://youtu.be/OJSOEStpPIo?t=183) mostra um processo bem semelhante na prática.
