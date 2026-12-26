---
sidebar_label: 'Trackpad / Touchpad'
sidebar_position: 1
description: 'Guia de uso, gestos, ajustes e cuidados do módulo trackpad (touchpad) integrado do Tergo Sofle (Com fio e Sem fio / Wireless).'
---

# Trackpad / Touchpad integrado

<!-- TODO antes do lançamento:
  1. Adicionar foto real do módulo trackpad/touchpad montado na metade direita do Tergo Sofle.
  2. Adicionar foto real da tela OLED esquerda no modo animação (lua com estrela cadente) com o nome da camada no rodapé.
  3. Validar e confirmar os gestos e parâmetros finais na implementação da versão Sem fio (Wireless / ZMK).
-->

Se o seu Tergo Sofle conta com o módulo **trackpad (touchpad) integrado**, ele fica posicionado na parte superior da **metade direita**, no lugar da tampa superior, mantendo todas as 60 teclas e os botões giratórios (knobs) livres.

A proposta é permitir que você mova o cursor, clique, role páginas e faça pequenos ajustes sem precisar tirar a mão da posição de digitação. Ele já chega pronto para uso, sem necessidade de instalar drivers no computador.

*Comprou o módulo avulso para instalar em um Tergo Sofle que você já tem? Veja o passo a passo completo em [Instalar módulo Trackpad / Touchpad integrado](../CUIDADOS_E_RESOLUCAO/manutencao/INSTALAR_MODULO_TRACKPAD.md).*

---

## Gestos padrão (prontos para usar)

O módulo usa um sensor capacitivo de `43 × 40 mm` que reconhece gestos com um ou dois dedos diretamente no hardware:

| Ação | Como fazer no trackpad / touchpad |
| --- | --- |
| **Mover o cursor** | Deslize **1 dedo** pela superfície. |
| **Clique esquerdo** | Dê **1 toque rápido (tap)** com **1 dedo**. |
| **Clique direito** | Dê **1 toque rápido (tap)** com **2 dedos** ao mesmo tempo. |
| **Rolagem (scroll)** | Deslize **2 dedos** juntos na vertical (cima/baixo) ou na horizontal (esquerda/direita). |
| **Clicar e arrastar** | **Segure 1 dedo** parado por uma fração de segundo (~0,2 s) até ativar o clique e então arraste o dedo para mover janelas, arquivos ou selecionar textos. Solte o dedo para liberar. |

:::tip Dica para arrastar textos ou fazer cliques frequentes
Além dos gestos direto na superfície, você pode combinar o touchpad com os botões de clique da **camada Mouse** do Tergo Sofle (por exemplo, segurar o clique esquerdo ou clique do meio com a mão esquerda enquanto desliza o cursor com a mão direita). Você também pode remapear cliques de mouse para qualquer tecla pelo **Vial** (Com fio) ou **ZMK Studio** (Sem fio / Wireless).
:::

---

## Como funciona em cada versão

### Versão Com fio
- O módulo trackpad ocupa o espaço da **tampa direita** (onde normalmente ficaria a segunda tela OLED com arte animada).
- Se o seu teclado possui tela OLED, ela fica instalada na **metade esquerda**, concentrando as informações principais (camada ativa, status e indicadores como `CapsLock`, além da versão do firmware e ajustes de RGB ao segurar a camada de ajustes).
- **Prefere ver a lua da Tergo, com a estrela cadente, na tela esquerda?** Se você já se acostumou com as camadas, basta segurar a camada de ajustes e pressionar `U` (`OLED Anim. ON/OFF`). A escolha fica salva no teclado: nas camadas base a tela exibe a animação com `Tergo` na última linha e, sempre que você ativar outra camada, essa última linha muda automaticamente para mostrar o nome (ou número) da camada ativa.
- Ao tocar ou mover o dedo no touchpad, a tela OLED esquerda acorda automaticamente junto com o teclado.

### Versão Sem fio (Wireless)
- O trackpad funciona sem cabos normalmente, enviando movimentos, cliques e rolagem através do receptor USB junto com a digitação.
- Como o sensor capacitivo fica ativo na metade direita enquanto você usa o cursor, o uso intenso do touchpad pode reduzir um pouco a autonomia estimada da bateria desse lado em relação ao uso apenas de digitação. A recarga continua igual: cerca de 1 hora pelo cabo USB-C.

---

## Ajustando velocidade, sensibilidade e direção da rolagem

O módulo já vai calibrado de fábrica para oferecer um equilíbrio confortável entre precisão e alcance na superfície de `43 × 40 mm`. Ainda assim, você pode ajustar o comportamento ao seu gosto:

### Pelo sistema operacional (jeito mais rápido)
Como o teclado se apresenta ao computador como um dispositivo apontador padrão (HID), os ajustes de velocidade do ponteiro e direção de rolagem do seu sistema funcionam normalmente:
- **Windows:** *Configurações* -> *Bluetooth e dispositivos* -> *Mouse* (velocidade do ponteiro e linhas por rolagem).
- **macOS:** *Ajustes do Sistema* -> *Mouse* (velocidade de rastreamento e rolagem natural).
- **Linux:** *Configurações* -> *Mouse e Touchpad* (velocidade do ponteiro e direção da rolagem).

### Ajustes avançados no firmware (opcional)
Alguns gestos extras do sensor (como *swipe* rápido para voltar/avançar e *pinch-to-zoom* com dois dedos) vêm desativados de fábrica para evitar acionamentos acidentais em uma área compacta. Quem quiser ajustar tempos de toque (`tap`), tempo de segurar para arrastar (`press-and-hold`), rotação ou ativar gestos adicionais pode editar diretamente no código-fonte do firmware:
- **Versão Com fio (QMK / Vial):** [Como modificar o código-fonte](./especifico_versao_padrao/modificar_codigo_fonte/COMO_MODIFICAR_CODIGO_FONTE.md)
- **Versão Sem fio / Wireless (ZMK):** [Como modificar o código-fonte (Wireless)](./especifico_versao_wireless/COMO_MODIFICAR_CODIGO_FONTE.md)

---

## Cuidados e limpeza

- **Limpeza:** use um pano de microfibra seco ou levemente umedecido com água para tirar poeira ou marcas de dedo da superfície. Evite álcool em excesso, solventes ou produtos abrasivos.
- **Dedos secos:** assim como em notebooks e celulares, sensores capacitivos respondem melhor com as mãos limpas e secas.
- **Não force a tampa superior:** a camada de toque fica acoplada diretamente ao sensor interno para manter a sensibilidade uniforme. Evite tentar levantar ou descolar a superfície por conta própria.

---

## Dúvidas comuns

<details>
<summary><strong>Ele substitui completamente um mouse tradicional?</strong></summary>

Para navegar, alternar janelas, clicar em links, rolar documentos e fazer tarefas de escritório ou programação sem tirar as mãos do teclado, ele atende muito bem. Para rotinas longas de edição gráfica, modelagem 3D ou jogos que exigem precisão contínua, um mouse dedicado continua sendo um ótimo complemento na mesa.

</details>

<details>
<summary><strong>Preciso instalar algum driver no Windows, macOS ou Linux?</strong></summary>

Não. O trackpad funciona via padrão nativo de mouse USB/HID, reconhecido automaticamente no Windows, Linux, macOS e até em tablets/celulares compatíveis.

</details>

<details>
<summary><strong>O botão giratório (knob) do lado direito continua funcionando normalmente?</strong></summary>

Sim. O módulo fica montado acima da área das teclas e do botão giratório direito, preservando as 60 posições do teclado e os dois knobs livres.

</details>

<details>
<summary><strong>Posso instalar o trackpad depois, se meu Tergo Sofle veio sem?</strong></summary>

Sim. O módulo trackpad (touchpad) avulso já vai com os pinos (header) prontos para encaixar sem solda: você pode optar por receber em casa e seguir o [guia passo a passo de instalação](../CUIDADOS_E_RESOLUCAO/manutencao/INSTALAR_MODULO_TRACKPAD.md) (incluindo atualização de firmware), ou enviar seu teclado para a nossa equipe fazer a instalação pelo [Formulário de Assistência Técnica](https://tecladoergonomico.com.br/suporte/assistencia).

</details>
