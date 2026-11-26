# Como conectar múltiplos dispositivos Bluetooth (Versão sem fio)

O Tergo Sofle Wireless permite controlar até **5 dispositivos Bluetooth** além do computador onde o receptor USB está conectado (por exemplo: alternar rapidamente do seu PC para um notebook, tablet ou celular).

Todas as conexões são gerenciadas pelo receptor usando atalhos na **camada de ajustes**:

![Camada de ajustes com atalhos Bluetooth](/img/keymaps/ajustes-wireless.svg)

---

## 1. Como parear um novo dispositivo

1. **Escolha um perfil Bluetooth (1 a 5):** segure a tecla da camada de ajustes e pressione o número desejado (ex.: `1` para o perfil `BT1`).
2. **Limpe o perfil se já foi usado antes:** ainda na camada de ajustes, pressione `K` (`Clear Profile`).
3. **No celular, tablet ou computador:** abra as configurações de Bluetooth e, se o `Tergo Sofle` já apareceu lá antes, clique em **"Esquecer dispositivo"** ou **"Desemparelhar"**.
4. **Conecte:** busque por dispositivos disponíveis e clique em **`Tergo Sofle`**. *(Se ele recusar ou desconectar imediatamente, desconecte e reconecte o receptor USB no PC e tente de novo.)*
5. **PIN de confirmação (apenas firmwares antigos):** se aparecer um código numérico na tela do dispositivo, digite esse número **no próprio Tergo Sofle** e pressione `Enter`.

:::tip Quem não precisa digitar PIN?
Teclados com firmware a partir da versão `v1.3.0` (ou enviados a partir de 31/03/2026) conectam direto, sem pedir PIN. Se o seu ainda pede e quiser eliminar essa etapa, basta [atualizar o firmware](./COMO_ATUALIZAR_FIRMWARE.mdx). Se errar o PIN, desconecte e reconecte o receptor para reiniciar a tentativa.
:::

---

## 2. Como alternar entre dispositivos

Com seus dispositivos já pareados, use os atalhos na **camada de ajustes**:

| Tecla (segurando Ajustes) | O que faz |
|---|---|
| `D` (`PC<->BT`) | Alterna entre o PC (receptor USB) e o dispositivo Bluetooth selecionado |
| `1` a `5` (`BT1`–`BT5`) | Seleciona qual perfil Bluetooth fica ativo |
| `K` (`Clear Profile`) | Limpa o pareamento apenas do perfil Bluetooth selecionado |
| `I` (`Clear All`) | Limpa todos os perfis Bluetooth (será preciso parear todos novamente) |

*Dica extra: o receptor pode ser ligado em **qualquer fonte USB 5V** (como um carregador de celular). Como é ele quem gerencia as conexões, você pode usar o teclado em qualquer dispositivo Bluetooth mesmo sem o receptor plugado em um computador.*

---

## 3. Como ler os ícones na tela do receptor

No canto superior esquerdo da tela do receptor:
- **Primeiro ícone (receptor USB):** `✓` indica comunicação ativa com o PC; `X` indica sem comunicação.
- **Segundo ícone (Bluetooth + número 1 a 5):** mostra o perfil selecionado, com `✓` se houver dispositivo pareado ou uma bolinha se o perfil estiver vazio.
- **Traço horizontal acima do ícone:** indica qual saída está selecionada no momento (receptor USB ou Bluetooth).

**Exemplo 1:** receptor conectado (`✓`) e **selecionado** (traço em cima); Bluetooth no perfil `2` sem dispositivo pareado (bolinha).

![Exemplo 1 de ícones Bluetooth na tela do receptor](/img/ex_1_bluetooth.jpg)

**Exemplo 2:** receptor sem comunicação (`X`); **Bluetooth selecionado** (traço em cima), no perfil `1`, com dispositivo pareado (`✓` acima do número 1).

![Exemplo 2 de ícones Bluetooth na tela do receptor](/img/ex_2_bluetooth.jpg)

---

## Problemas para parear? Faça o reset limpo

<details>
<summary>Passo a passo para destravar uma conexão Bluetooth que falhou (clique para abrir)</summary>

1. Na camada de ajustes, pressione `I` (`Clear All`) para limpar os perfis Bluetooth do teclado.
2. Desligue as duas metades do teclado e desconecte o receptor USB.
3. No seu celular/computador, esqueça/desemparelhe o `Tergo Sofle`, desligue o Bluetooth e ligue-o novamente.
4. Reconecte o receptor, ligue as metades e repita o passo a passo de pareamento acima.

*Observação: celulares e tablets costumam parear com mais facilidade do que alguns notebooks/PCs com drivers Bluetooth antigos. Para detalhes técnicos avançados, veja a [documentação oficial de Bluetooth do ZMK](https://zmk.dev/docs/keymaps/behaviors/bluetooth#bluetooth-pairing-and-profiles).*

</details>
