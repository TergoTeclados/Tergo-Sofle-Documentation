import YouTubeVideo from '@site/src/components/YouTubeVideo';

# Atualizar Firmware (Versão com fio)

Atualizar o _firmware_ do Tergo Sofle (com fio) é rápido e seguro. Você pode precisar fazer isso para instalar melhorias lançadas pela Tergo, trocar entre os layouts **ABNT2** e **ANSI**, ou gravar sua própria versão customizada.

Você pode acompanhar o processo pelo **vídeo demonstrativo** abaixo e/ou seguir o **passo a passo escrito** desta página.

*Dica: se o seu teclado tem telas OLED, você pode conferir a versão atual do firmware entrando na **camada de ajustes** e olhando o topo da tela direita.*

## Vídeo demonstrativo

<YouTubeVideo
  videoId="lHE9XToSuKM"
  title="Tutorial de Atualização de Firmware - Versão com fio"
  embed={true}
/>

---

## 1. Salve suas customizações do Vial (opcional)

Atualizar o _firmware_ restaura o teclado para o padrão de fábrica. Se você já personalizou teclas no Vial e não quer perder tudo:

1. Abra o [aplicativo desktop do Vial](https://get.vial.today/download/).
2. Clique em **File > Save current layout** (ou pressione `Ctrl + S`) e salve o arquivo no seu computador.
3. Depois da atualização, basta reimportar clicando em **File > Load saved layout**.

## 2. Baixe o arquivo do firmware

1. Acesse a [página da versão mais recente do Firmware (Com fio)](https://github.com/TergoTeclados/vial-qmk-firmware/releases/latest).
2. Baixe o arquivo `.uf2` mais recente escolhendo o layout desejado (**ABNT2** ou **Internacional / ANSI**).

*(Se quiser mudar para ABNT2, confira também o guia [Como usar layout Português Brasil ABNT2](./COMO_USAR_LAYOUT_PORTUGUES_BRASIL_ABNT.md).)*

## 3. Grave o firmware em cada metade

Cada metade do teclado possui sua própria placa controladora, acessada pelo conector **USB superior** de cada lado.

:::danger Atenção às entradas USB
Use sempre a entrada **USB superior** de cada metade para conectar ao computador. As entradas **laterais** servem apenas para comunicação entre as duas metades e nunca devem ser ligadas ao PC.
:::

### Gravar a metade esquerda

1. Desconecte o cabo USB superior que liga o teclado ao computador.
2. **Segure a tecla superior mais à esquerda** (por padrão, `ESC`) e reconecte o cabo ao computador.
3. Solte a tecla: uma pasta do sistema deve abrir automaticamente, indicando que o teclado entrou em modo de gravação (_boot_).
4. Copie ou arraste o arquivo `.uf2` baixado para dentro dessa pasta.

![Pasta de modo boot aberta no computador](/img/exemplo_modo_boot.png)

A pasta vai fechar sozinha em poucos segundos, indicando que a gravação terminou e a metade esquerda reiniciou.

### Gravar a metade direita

1. Desconecte o cabo do lado esquerdo e conecte o mesmo cabo USB do computador na entrada **USB superior da metade direita**.
2. Repita exatamente os mesmos passos, agora **segurando a tecla superior mais à direita** ao conectar o cabo.
3. Copie o mesmo arquivo `.uf2` para a pasta que abrir e aguarde ela fechar automaticamente.

Depois disso, reconecte os cabos normalmente (lado esquerdo no computador) e, se salvou um backup no passo 1, carregue-o novamente pelo Vial.

---

<details>
<summary>O modo de gravação não abriu ou o teclado parou de responder após atualizar? (Método alternativo)</summary>

Se o atalho pelas teclas não abrir a pasta de gravação (ou se o teclado deixou de responder após gravar um firmware), você pode ativar o modo de gravação diretamente na placa física da metade afetada.

Você pode acompanhar pelo vídeo abaixo e/ou seguir o passo a passo escrito:

<YouTubeVideo
  videoId="xxRU52uYtNk"
  title="Método alternativo para gravar o firmware - Versão com fio"
  embed={true}
/>

### Passo a passo pelo botão físico na placa

1. Abra a tampa superior da metade desejada usando a chave Philips do kit de manutenção.
2. Com a metade conectada ao computador pela entrada USB superior, localize o **botão de reset** entre as colunas dos parafusos.
3. Pressione o botão **2 vezes rapidamente** (a parte plástica traseira da chave facilita bastante).
4. Quando a pasta abrir, copie o arquivo `.uf2` oficial para dentro dela e aguarde fechar automaticamente.

#### Versões anteriores à 1.2.2 (sem botão físico de reset)

Procure pelos **2 furos marcados com a letra `R`** logo acima do conector USB lateral:
1. Segure um clipe metálico comum (de papel).
2. Com o teclado conectado pela entrada USB superior, encoste a ponta do clipe **2 vezes rapidamente no furo de cima** para entrar em modo de gravação.

</details>
