---
sidebar_label: 'Instalar módulo Trackpad / Touchpad'
sidebar_position: 7
description: 'Passo a passo para instalar o módulo trackpad (touchpad) integrado na metade direita do Tergo Sofle (Com fio e Sem fio / Wireless), sem necessidade de solda.'
---

# Instalar módulo Trackpad / Touchpad integrado

<!-- TODO antes do lançamento:
  1. Adicionar fotos reais de cada etapa: remoção da tampa direita/OLED, orientação dos pinos no soquete interno (J3), aperto dos 2 parafusos M2 na base e encaixe final da tampa superior (overlay).
  2. Validar detalhes específicos da versão Sem fio (Wireless) após finalizar o firmware ZMK.
-->

Este guia mostra como instalar o **módulo trackpad (touchpad) integrado** na metade direita do seu Tergo Sofle. O módulo enviado pela Tergo já chega com os **pinos (header) prontos**, então você **não precisa fazer nenhuma solda**: o processo consiste em remover a tampa antiga, encaixar os pinos, parafusar a estrutura e atualizar o firmware.

*Prefere não abrir o teclado? Você pode optar por enviar seu Tergo Sofle para a nossa equipe fazer a instalação, atualização de firmware e testes completos na bancada pelo [Formulário de Assistência Técnica](https://tecladoergonomico.com.br/suporte/assistencia).*

:::warning Atenção antes de começar
Faça a instalação com calma, em uma mesa limpa e bem iluminada. Na versão **Sem fio (Wireless)**, lembre-se de desligar a chave lateral da metade direita antes de abrir qualquer peça.
:::

---

## O que você vai precisar

- **Kit do módulo trackpad (touchpad):** base estrutural 3D, placa do sensor capacitivo já com pinos (header) e tampa superior (overlay).
- **Chave Philips pequena:** a mesma mini chave que acompanha o kit de cuidados do Tergo Sofle.
- **2 parafusos M2:** você pode reutilizar os 2 parafusos originais da tampa superior direita (ou os parafusos enviados junto com o módulo).

---

## Desligue o teclado

1. **Versão Com fio:** desconecte o cabo USB do computador e também o cabo USB-C que liga uma metade à outra.
2. **Versão Sem fio (Wireless):** coloque a chave lateral da metade direita na posição **desligado**.

---

## Remova a tampa direita (e a tela OLED direita, se houver)

1. Na **metade direita** do teclado, solte os **2 parafusos M2** que prendem a tampa superior (*cover*) aos pilares metálicos.
2. Retire a tampa superior com cuidado e guarde os parafusos em um local seguro.
3. **Se o seu teclado (Com fio) tiver tela OLED na metade direita:** puxe o módulo da tela OLED suavemente para cima, aos poucos, até soltar os **4 pinos** do soquete interno (conforme detalhado em [remoção da tela OLED](./TROCAR_PLACA_CONTROLADORA.mdx#remoção-da-tela-oled)).
   - *Guarde a tampa e a tela OLED antigas: o processo é reversível caso um dia queira voltar ao formato original.*

---

## Encaixe os pinos e parafuse a base nos pilares M2

:::tip Ordem importante
Os 2 parafusos M2 ficam **por baixo** da superfície do trackpad. Por isso, encaixe os pinos e aperte os 2 parafusos da base **antes** de assentar a placa do sensor e a tampa superior.
:::

1. Passe o conector de pinos (header) pela **janela central no piso da base 3D** do módulo trackpad.
2. **Encaixe os pinos no soquete interno de 4 pinos** (o mesmo local onde a tela OLED direita vai encaixada):
   - Confira visualmente o alinhamento dos 4 pinos e a **marcação de orientação** enviada no conector antes de empurrar.
   - Pressione suavemente e por igual até o conector encaixar firme no soquete, sem entortar os pinos.
3. Apoie a base 3D sobre os **2 pilares metálicos M2** da metade direita:
   - A **extensão traseira plana** da base deve ficar virada para cima (cobrindo a placa controladora, alinhada com a tampa do lado esquerdo).
   - A moldura do trackpad fica acima da última tecla / botão giratório (knob) direito, sem encostar nas teclas vizinhas.
4. Insira os **2 parafusos M2** nos furos rebaixados do piso da base e aperte com a chave Philips até ficar firme e estável (sem apertar com força excessiva para não espanar os pilares nem marcar o plástico).

---

## Acomode os fios e encaixe o topo do módulo

1. Acomode os fios com folga dentro do vão interno abaixo do sensor, verificando se nenhum fio ficou prensado sob a borda do apoio.
2. Assente o conjunto do **sensor capacitivo com a tampa superior (overlay)** no rebaixo da moldura até ficar perfeitamente nivelado com as bordas externas.
   - *Dica:* há um pequeno entalhe discreto na lateral externa esquerda da moldura caso um dia você precise levantar o topo com uma espátula plástica para acessar novamente os 2 parafusos M2.

---

## Atualize o firmware do teclado

Com o hardware montado, falta apenas gravar o firmware com suporte ao trackpad (touchpad) integrado. O processo leva cerca de 5 a 10 minutos e não exige programação:

- **Versão Com fio:** siga o passo a passo em [Como atualizar o firmware (Com fio)](../../guias/especifico_versao_padrao/COMO_ATUALIZAR_FIRMWARE.md) e escolha o arquivo de firmware indicado para **Trackpad / Touchpad**.
  - *Nota:* se o seu teclado possui tela OLED no lado esquerdo, ela continua funcionando normalmente exibindo a camada ativa e os indicadores principais.
- **Versão Sem fio (Wireless):** siga o passo a passo em [Como atualizar o firmware (Wireless)](../../guias/especifico_versao_wireless/COMO_ATUALIZAR_FIRMWARE.mdx) com o firmware compatível com **Trackpad / Touchpad**.

---

## Teste rápido

Reconecte os cabos (ou ligue a chave lateral no Wireless) e faça um teste rápido na área de trabalho:

1. **Deslize 1 dedo:** confirme se o cursor acompanha suavemente a direção do movimento.
2. **1 toque rápido (tap):** confirme o clique esquerdo.
3. **2 dedos toque rápido:** confirme o clique direito.
4. **2 dedos deslizando:** confirme a rolagem (scroll).
5. **Segurar 1 dedo (~0,2 s) e arrastar:** confirme o arraste de janelas ou seleção de texto.

Para ver todas as dicas de uso, ajustes de sensibilidade no Windows/macOS/Linux e cuidados de limpeza, consulte a seção de **Trackpad / Touchpad integrado** no [Manual (Com fio)](../../MANUAL_TERGO_SOFLE.mdx#trackpad-touchpad) ou no [Manual (Sem fio / Wireless)](../../MANUAL_TERGO_SOFLE_WIRELESS.mdx#trackpad-touchpad).

---

## Precisou de ajuda?

Se o cursor não responder após atualizar o firmware:
1. Desligue o teclado, levante com cuidado o topo do módulo e confira se os **4 pinos** estão totalmente encaixados no soquete interno na orientação correta.
2. Confirme se o arquivo de firmware gravado é o da variante com suporte a trackpad/touchpad.
3. Se continuar com dúvida, fale diretamente com a nossa equipe pela [página de suporte](https://tecladoergonomico.com.br/suporte).
