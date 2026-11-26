---
sidebar_label: 'Detalhes técnicos (Wireless)'
sidebar_position: 90
---

# Detalhes técnicos (Versão sem fio / Wireless)

Esta página reúne explicações técnicas sobre o funcionamento interno do Tergo Sofle **Sem fio (Wireless)** para quem tem curiosidade de entender como o hardware e o firmware funcionam por baixo dos panos. Você não precisa ler este guia para usar o teclado no dia a dia.

---

## Indicador de bateria {#indicador-de-bateria}

### Por que o receptor mostra blocos aproximados em vez de porcentagem exata?

Baterias de lítio (LiPo) não descarregam de forma linear:
- Logo após sair do carregador (`4,20 V`), a tensão cai relativamente rápido para perto de `4,05 V` mesmo com cerca de 90% de carga restante.
- Na maior parte do uso diário, a tensão permanece em um platô suave entre `3,85 V` e `3,70 V`.
- Perto do fim da carga (abaixo de `3,65 V`), a tensão cai rapidamente até o desligamento.

Como a placa controladora (`nice!nano v2`) estima a carga lendo apenas a tensão da bateria (sem um chip dedicado de contagem de corrente como em celulares), qualquer valor numérico tem uma margem natural de aproximação e pequenas variações de leitura.

Por isso, o firmware do receptor (a partir da versão `v1.4.0`) aplica uma curva calibrada para LiPo de baixa corrente e exibe **4 níveis visuais** (com uma pequena histerese entre níveis para evitar que os blocos fiquem alternando na fronteira):

| Indicação na tela | Carga aproximada |
|---|---|
| 4 blocos cheios | Acima de ~75% |
| 3 blocos | ~50% a ~75% |
| 2 blocos | ~25% a ~50% |
| 1 bloco | ~12% a ~25% |
| Ícone vazio com `!` | Abaixo de ~12% (hora de recarregar) |

Se quiser ver a estimativa numérica, basta segurar a tecla da **camada de ajustes**: o topo direito exibe `L ~XX%` e `R ~XX%` (com o símbolo `~` reforçando que é aproximado) e o canto inferior direito exibe a versão do firmware instalada no receptor.

### Por que a tela mostra bateria cheia durante a recarga?

Quando o cabo USB-C é conectado a uma das metades, a tensão lida pela placa sobe imediatamente para `4,2 V` ou mais, fazendo o firmware reportar 100% (4 blocos cheios). Além disso, o sinal que controla o **LED azul** de recarga no chip carregador não é conectado ao processador da placa, então o firmware não consegue detectar o instante exato em que a carga chega a 100%.

Por isso, durante a recarga, guie-se sempre pelo **LED azul** próximo à entrada USB: ele fica aceso enquanto carrega e apaga quando a carga completa.

---

## Arquitetura do teclado dividido (receptor e metades)

O Tergo Sofle Wireless utiliza três placas controladoras (`nice!nano v2` com chip nRF52840):

- **Metade esquerda e metade direita (periféricos BLE):** têm um firmware enxuto responsável apenas por ler as teclas e os knobs (encoders) e enviar esses eventos via Bluetooth de baixa energia para o receptor. Como não processam o layout completo nem mantêm conexão direta com o computador, consomem muito pouca bateria.
- **Receptor / dongle (central):** recebe os eventos das duas metades, processa todas as camadas, atalhos, combos e behaviors, controla a tela OLED, gerencia a conexão USB e os perfis Bluetooth, e faz a comunicação com o ZMK Studio.

Após **15 minutos** de inatividade, as metades entram em sono profundo (*deep sleep*) e acordam assim que qualquer tecla é pressionada.

---

## Knobs e scroll do mouse no ZMK Studio

No ZMK padrão, o ZMK Studio ainda não oferece edição nativa para o giro de encoders. Para liberar essa personalização sem depender de um software separado, o firmware da Tergo (a partir da `v1.4.0`) mapeia os dois sentidos de giro de cada knob para 4 posições virtuais no layout do ZMK Studio (exibidas no centro, acima dos cliques dos knobs) e inclui behaviors dedicados de rolagem por passo (`Scroll Up`, `Scroll Dn`, `Scroll Lt` e `Scroll Rt`).

Para saber mais sobre como o código-fonte é organizado ou como compilar suas próprias modificações, consulte [Modificar Firmware (Wireless)](./COMO_MODIFICAR_CODIGO_FONTE.md).
