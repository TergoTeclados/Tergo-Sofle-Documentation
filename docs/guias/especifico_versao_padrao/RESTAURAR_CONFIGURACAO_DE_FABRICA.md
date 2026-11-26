# Restaurar Configuração de Fábrica (Versão com fio)

Este guia mostra como limpar todas as customizações feitas pelo Vial e devolver seu Tergo Sofle (com fio) ao layout padrão de fábrica.

## 1. Salve um backup antes (opcional)

Se quiser guardar seu layout atual antes de resetar:
1. Abra o [aplicativo desktop do Vial](https://get.vial.today/download/).
2. Clique em **File > Save current layout** (ou `Ctrl + S`) e salve o arquivo no seu computador.

## 2. Restaure a metade esquerda

Todas as customizações do Vial ficam salvas na placa controladora da **metade esquerda**, então você só precisa fazer o processo nela.

:::danger Atenção à entrada USB
Use sempre a entrada **USB superior** da metade esquerda. As entradas laterais servem apenas para conectar uma metade à outra.
:::

1. Desconecte o cabo USB superior que liga o teclado ao computador.
2. **Segure a tecla superior mais à esquerda** (por padrão, `ESC`) e reconecte o cabo ao computador ([veja este vídeo curto](https://www.youtube.com/watch?v=cs2bDVUJNUQ)).
3. Solte a tecla. Uma pasta do sistema vai abrir, indicando que o teclado entrou em modo de _boot_.
4. **Pronto: nesse instante o teclado já foi restaurado para as configurações de fábrica.** Você não precisa copiar nenhum arquivo para a pasta.
5. Desconecte o cabo do computador e conecte novamente para usar o teclado normalmente.

![Pasta de modo boot aberta no computador](/img/exemplo_modo_boot.png)

*Nota: você não precisa repetir o processo na metade direita.*

## 3. Confirme se voltou ao padrão

1. Reconecte o teclado ao computador normalmente.
2. Abra o Vial e confira se as teclas voltaram ao layout de fábrica.

Se o comportamento inesperado continuar mesmo após a restauração, você pode regravar o _firmware_ completo seguindo o [guia de atualização de firmware](./COMO_ATUALIZAR_FIRMWARE.md).
