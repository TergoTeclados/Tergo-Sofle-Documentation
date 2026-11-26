---
sidebar_label: 'Recursos Avançados e Ergonomia'
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Recursos Avançados e Ergonomia

Depois que você já se adaptou ao básico do Tergo Sofle, chega a parte mais legal: **moldar o teclado ao seu jeito de trabalhar**. Aqui reunimos ideias e recursos do firmware que reduzem movimentos repetitivos e aumentam seu conforto.

:::tip Não precisa aplicar tudo de uma vez
Este guia vai das ideias mais simples até conceitos avançados. Escolha **apenas 1 ou 2 sugestões** que façam sentido para a sua rotina, teste por alguns dias e só avance para a próxima quando estiver confortável.
:::

## Os 3 princípios de um bom layout

Toda personalização ergonômica parte de três objetivos simples:
1. **Aproximar o que você mais usa da Home Row** (a fileira central onde seus dedos já descansam).
2. **Reduzir o número de cliques** para ações que você repete o tempo todo.
3. **Distribuir melhor o esforço entre os dedos**, tirando sobrecarga dos dedos mínimos e aproveitando os polegares.

### O que já dá para configurar direto pelo software?

| Recurso | Com fio (Vial) | Sem fio / Wireless (ZMK Studio) |
|---|---|---|
| Rearranjar teclas e camadas | ✅ Interface visual | ✅ Interface visual |
| Duplo comportamento (Tap-Hold / Home Row Mods) | ✅ Interface visual | ✅ Interface visual |
| Tecla + modificador em 1 clique | ✅ Interface visual | ✅ Interface visual |
| Macros | ✅ Interface visual | 🛠️ Via [código-fonte](../guias/especifico_versao_wireless/COMO_MODIFICAR_CODIGO_FONTE.md) *(previsto no futuro)* |
| Combos | ✅ Interface visual | 🛠️ Via [código-fonte](../guias/especifico_versao_wireless/COMO_MODIFICAR_CODIGO_FONTE.md) *(previsto no futuro)* |
| Knobs (encoders) | ✅ Interface visual | ✅ Interface visual *(firmware v1.4.0+)* |

*(Você pode acompanhar o que o ZMK Studio suporta oficialmente na [lista oficial de recursos](https://zmk.dev/docs/features/studio); além disso, o firmware da Tergo a partir da `v1.4.0` adiciona suporte visual aos knobs e ao scroll do mouse no Studio.)*

---

## 1. Comece pelo simples: rearranjar teclas e camadas

### Aproximar símbolos frequentes da Home Row {#reposicionar-teclas-de-forma-que-as-teclas-mais-frequentes-fiquem-próximas-da-home-row}

Um ótimo primeiro ajuste é abrir a camada de **Símbolos e Navegação** no software do teclado e mover os símbolos que você mais digita (como `( )`, `{ }`, `[ ]`, `=`, `-` ou `/`) para posições logo sob os dedos na fileira central. Assim, seus dedos quase não precisam viajar quando você entra na camada.

### Liberar teclas do dedão e criar camadas dedicadas

Os polegares são dedos fortes e muito confortáveis de usar. Se você preferir deixar `Backspace` ou `Enter` na coluna da direita (para o mindinho ou anelar), ganha teclas livres no dedão para ativar novas camadas úteis.

No exemplo abaixo, as teclas destacadas em vermelho mostram uma reorganização da camada base:

![Exemplo de camada base reorganizada](/img/exemplo_camada_base_diferente.svg)

Com uma tecla livre no dedão, você pode, por exemplo, deixar a **camada numérica** bem fácil de alcançar e liberar toda a fileira superior de números para outros atalhos.

---

## 2. Teclas com duplo comportamento (Tap-Hold)

Este é um dos recursos mais poderosos do Tergo Sofle: **uma mesma tecla faz duas coisas diferentes**:
- **Toque rápido (Tap):** envia uma tecla comum (ex.: `Espaço` ou `CapsLock`).
- **Segurar (Hold):** ativa outra função enquanto estiver pressionada (ex.: muda de camada ou funciona como `Shift` / `Ctrl`).

Veja três aplicações muito populares, da mais simples à mais avançada:

### Exemplo A: aproveitar as duas teclas abaixo das telas

Por padrão, as duas teclas logo abaixo das telas servem apenas para mudar de camada ao segurar (Mídia e Ajustes):

![Teclas abaixo das telas na configuração padrão](/img/teclas-embaixo-da-tela.png)

Com duplo comportamento, você pode dar uma função útil para o **toque rápido** nelas (por exemplo, `CapsLock` de um lado e `Print Screen` do outro), mantendo a troca de camada quando você **segura**:

![Teclas abaixo das telas com duplo comportamento](/img/teclas-embaixo-da-tela-depois.png)

### Exemplo B: trocar de camada segurando as teclas do dedão

Você também pode adicionar troca de camada ao segurar teclas muito usadas do dedão, como `Espaço` e `Backspace`:

![Exemplo de Tap-Hold nas teclas do dedão](/img/exemplo_tap_hold_layer.svg)

*Dica: o **Modo Adepto** (camada 1) já traz dois exemplos disso prontos nas teclas do dedão esquerdo para você olhar no software e usar como referência.*

### Exemplo C: Home Row Mods (modificadores na fileira central)

Muito popular em teclados ergonômicos, o **Home Row Mod** coloca `Shift`, `Ctrl`, `Alt` e `Win/Cmd` no comportamento de **segurar** das teclas da fileira central (`A, S, D, F` e `J, K, L, ;`), enquanto o **toque rápido** continua digitando as letras normalmente:

![Exemplo de Home Row Mods](/img/keymaps/exemplo-home-row-mod.svg)

Isso elimina a necessidade de esticar o dedo mínimo até as bordas do teclado para usar modificadores.

**Quer testar agora sem configurar nada?** Ative o **Modo Adepto** (segure a tecla da camada de ajustes e pressione `C`). Em seguida, experimente segurar a tecla `F` (que age como `Shift`) e apertar `U`: sairá um `U` maiúsculo!

### Como configurar duplo comportamento

<Tabs groupId="keyboard-version">
  <TabItem value="vial" label="Com fio (Vial)" default>

No **Vial**, abra o submenu **Layers** e selecione o bloco `LT` seguido do número da camada que deseja ativar ao segurar (por exemplo, `LT 2`). Depois, clique no espaço interno do bloco para escolher qual tecla será enviada no toque rápido.

  </TabItem>
  <TabItem value="zmk" label="Sem fio (ZMK Studio)">

O **ZMK Studio** já suporta duplo comportamento direto na interface visual. Para entender cada variação, consulte a documentação oficial do ZMK sobre [Mod-Tap](https://zmk.dev/docs/keymaps/behaviors/mod-tap), [Layer-Tap](https://zmk.dev/docs/keymaps/behaviors/layers#layer-tap) e [Hold-Tap](https://zmk.dev/docs/keymaps/behaviors/hold-tap).

  </TabItem>
</Tabs>

---

## 3. Menos cliques por ação: atalhos, macros e combos

### Tecla + modificador em um único clique

Se você usa toda hora um atalho como `Ctrl + ←` ou `Ctrl + →` (para pular palavras rapidamente), pode colocar essa combinação inteira em uma única tecla.

Na camada de **Símbolos e Navegação** do seu teclado já existe um exemplo pronto logo abaixo das setas esquerda e direita:

![Exemplo de tecla com Ctrl + seta configurada](/img/exemplo_tecla_control_seta.png)

<Tabs groupId="keyboard-version">
  <TabItem value="vial" label="Com fio (Vial)" default>

No **Vial**, essas combinações ficam no submenu **Quantum**. Para ver o que cada código significa, consulte a [documentação oficial de modificadores do QMK](https://github.com/qmk/qmk_firmware/blob/master/docs/keycodes.md#modifiers-modifiers).

  </TabItem>
  <TabItem value="zmk" label="Sem fio (ZMK Studio)">

Já é suportado diretamente na interface do **ZMK Studio**: ao editar uma tecla, basta adicionar o modificador desejado junto à tecla principal.

  </TabItem>
</Tabs>

### Macros

Macros disparam **sequências inteiras de teclas** com um único clique (simultâneas ou em ordem). Um exemplo prático é abrir o Gerenciador de Tarefas do Windows (`Ctrl + Shift + Esc`) apertando apenas uma tecla:

![Exemplo de macro configurada](/img/exemplo_macro.png)

<Tabs groupId="keyboard-version">
  <TabItem value="vial" label="Com fio (Vial)" default>

No **Vial**, crie suas macros no submenu **Macros** e depois atribua a macro criada (ex.: `M0`, `M1`) a qualquer tecla. Veja ideias na [documentação de macros do Vial](https://get.vial.today/manual/macros.html#examples).

  </TabItem>
  <TabItem value="zmk" label="Sem fio (ZMK Studio)">

Ainda não está disponível na interface do ZMK Studio (está previsto para futuras atualizações). Por enquanto, pode ser configurado editando o código-fonte pelo [guia de modificação do firmware Wireless](../guias/especifico_versao_wireless/COMO_MODIFICAR_CODIGO_FONTE.md).

  </TabItem>
</Tabs>

### Combos {#ideias-de-combos}

Um **combo** aciona uma ação diferente quando você pressiona **duas ou mais teclas ao mesmo tempo**. Como você usa teclas que já estão debaixo dos dedos, quase não há deslocamento das mãos.

**Ideias para testar:**
- `R + U` juntos → ativar `CapsLock` (veja o exemplo abaixo)
- `W + E + R` juntos → `Espaço`
- `U + I + O` juntos → `Backspace`

![Exemplo de combo R + U para CapsLock](/img/exemplo_combo.png)

<Tabs groupId="keyboard-version">
  <TabItem value="vial" label="Com fio (Vial)" default>

No **Vial**, configure no submenu **Combos**. Saiba mais na [documentação de combos do Vial](https://get.vial.today/manual/combos.html).

  </TabItem>
  <TabItem value="zmk" label="Sem fio (ZMK Studio)">

Ainda não está disponível na interface do ZMK Studio. Para criar combos na versão sem fio, siga o [guia de modificação do código-fonte Wireless](../guias/especifico_versao_wireless/COMO_MODIFICAR_CODIGO_FONTE.md).

  </TabItem>
</Tabs>

---

## 4. Knobs / botões giratórios (opcional)

Se o seu Tergo Sofle possui **knobs** (também chamados de encoders ou botões giratórios), você pode atribuir qualquer tecla ou atalho ao giro no sentido horário e anti-horário.

Por padrão, eles vêm configurados para controlar **volume** ou **rolar a página** (`PageUp` / `PageDown`), mas você pode personalizar para:
- **Zoom:** `Ctrl + +` e `Ctrl + -`
- **Rolagem suave:** `PageUp` / `PageDown`, `MouseScrollUp` / `MouseScrollDown` (Vial) ou `Scroll Up` / `Scroll Dn` (ZMK Studio)
- **Alternar abas no navegador:** `Ctrl + Tab` e `Ctrl + Shift + Tab`
- **Brilho do RGB** (na versão com fio)
- **Avançar / voltar** faixas de mídia, histórico ou linha do tempo em editores

<Tabs groupId="keyboard-version">
  <TabItem value="vial" label="Com fio (Vial)" default>

No **Vial**, basta clicar nas setas de giro do knob diretamente na tela principal do layout.

  </TabItem>
  <TabItem value="zmk" label="Sem fio (ZMK Studio)">

A partir do **firmware `v1.4.0`**, você pode alterar o giro dos dois knobs diretamente pela interface visual do **ZMK Studio** (se o seu teclado estiver em uma versão anterior, basta atualizar seguindo o [guia de atualização de firmware Wireless](../guias/especifico_versao_wireless/COMO_ATUALIZAR_FIRMWARE.mdx)).

No mapa de teclas do ZMK Studio, o giro dos knobs aparece como **4 botões extras no centro**, logo acima dos dois botões de clique dos knobs:

- **Par da esquerda (knob esquerdo):** o botão de cima é o giro no sentido **horário** (padrão: `Vol+`) e o de baixo é o sentido **anti-horário** (padrão: `Vol-`).
- **Par da direita (knob direito):** o botão de cima é o giro no sentido **horário** (padrão: `PageUp`) e o de baixo é o sentido **anti-horário** (padrão: `PageDown`).

**Como atribuir scroll do mouse ao knob no ZMK Studio:**
1. Clique em um dos botões de giro do knob na camada desejada (por padrão, as camadas superiores usam `Transparent` e herdam o que estiver na camada `Base`, mas você pode configurar ações diferentes em cada camada).
2. No campo **Behavior**, escolha uma das opções de scroll por passo: **`Scroll Up`** (rolar para cima), **`Scroll Dn`** (para baixo), **`Scroll Lt`** (esquerda) ou **`Scroll Rt`** (direita).
3. Teste girar o knob em uma página ou documento e clique em **Salvar** no canto superior direito do ZMK Studio.

*Observação:* como cada giro do knob envia um pulso rápido (equivalente a um toque curto), comportamentos que dependem de segurar a tecla (como `Momentary Layer` ou `Mod-Tap`) não funcionam bem ao girar. Prefira teclas comuns, atalhos com modificador, controles de mídia ou as opções de `Scroll`.

Se o seu teclado estiver em uma versão anterior à `v1.4.0`, ou se você quiser ajustar detalhes como a velocidade do scroll, veja o [guia de modificação do código-fonte Wireless](../guias/especifico_versao_wireless/COMO_MODIFICAR_CODIGO_FONTE.md).

  </TabItem>
</Tabs>

---

## 5. Para ir além: layouts alternativos e Miryoku

Esta seção é totalmente opcional, mas muito interessante para quem gosta de explorar o universo dos teclados ergonômicos.

### Layouts de letras além do QWERTY

O layout **QWERTY** foi herdado das máquinas de escrever antigas e não foi desenhado pensando no conforto moderno das mãos. Por isso surgiram layouts alternativos que concentram as letras mais usadas na Home Row:

<Tabs>
  <TabItem value="qwerty" label="QWERTY (tradicional)" default>

![Mapa de teclas QWERTY](/img/layout_qwert.png)

Layout padrão herdado das máquinas de escrever (uma das teorias conhecidas é que foi organizado para evitar que teclas adjacentes emperrassem quando digitadas rápido demais).

  </TabItem>
  <TabItem value="dvorak" label="Dvorak">

![Mapa de teclas Dvorak](/img/layout_dvorak.png)

Criado em 1930 para reduzir movimentos desconfortáveis e alternar melhor o uso entre as duas mãos.

  </TabItem>
  <TabItem value="colemak" label="Colemak">

![Mapa de teclas Colemak](/img/layout_colemak.png)

Criado em 2006, combina ideias do Dvorak mantendo vários atalhos populares do QWERTY (`Ctrl + Z/X/C/V`) nos mesmos lugares, o que facilita a transição.

  </TabItem>
</Tabs>

*Quer se aprofundar na comparação? Veja [este comparativo detalhado entre Dvorak e Colemak](https://typingdonewell.com/blog/dvorak-vs-colemak-in-depth-comparison-with-my-own-tests/).*

### Inspiração minimalista: Miryoku

O **[Miryoku](https://github.com/manna-harbour/miryoku/tree/master/docs/reference#layers)** é um layout famoso na comunidade por usar pouquíssimas teclas físicas, combinando camadas bem pensadas, teclas nos polegares e Home Row Mods.

Para ler a imagem abaixo, observe o texto colorido na parte inferior de cada **tecla do dedão**: ele indica qual camada é ativada ao segurar aquela tecla (por exemplo, segurando **Nav** em azul claro, as teclas assumem as funções marcadas em azul claro). Você também pode ver cada camada separadamente [clicando aqui](https://github.com/manna-harbour/miryoku/tree/master/docs/reference#layers).

![Visão geral do layout Miryoku](/img/miryoku.png)

---

## 6. Próximos passos e guias da comunidade

Quando já estiver confortável com a digitação no dia a dia, experimente ativar o **Modo Adepto** do seu teclado para sentir na prática o Home Row Mod e as camadas nos polegares, e vá refinando cada detalhe aos poucos.

### Guias criados pela comunidade

Também mantemos um espaço aberto para aprendizados compartilhados por usuários do Tergo Sofle:

- [Substituir uma sequência de teclas por outra tecla](../guias/guias_da_comunidade/SUBSTITUIR_SEQUENCIA_DE_TECLAS_POR_OUTRA.md), por EGmux.
