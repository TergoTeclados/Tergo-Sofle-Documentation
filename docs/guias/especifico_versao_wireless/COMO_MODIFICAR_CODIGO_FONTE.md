import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Modificar Firmware (Versão sem fio / Wireless)

Este guia é para quem deseja editar o código-fonte do [firmware ZMK](https://zmk.dev/) do Tergo Sofle **Sem fio (Wireless)** para fazer customizações além da interface visual do ZMK Studio, como ajustar o tempo de descanso, criar macros e combos, personalizar a tela do receptor ou alterar comportamentos internos do firmware.

Existem **dois caminhos** para compilar o firmware:
- **Na nuvem (mais simples):** usando apenas um fork do `zmk-config-tergo-sofle` no GitHub, sem instalar compiladores no computador. Recomendado para quase todas as customizações.
- **Localmente no computador (avançado):** compilando direto no Windows, Linux ou macOS. Recomendado para testes muito frequentes, depuração com logs USB ou modificações no núcleo do firmware ZMK.

## Requisitos

- Conhecimento básico de edição de arquivos de código e Git.
- Se não tiver costume com Git no terminal, o [GitHub Desktop](https://desktop.github.com/) e o [VS Code](https://code.visualstudio.com/) deixam o processo visual e simples.

:::tip Dica: use uma IA no computador para facilitar
Você não precisa fazer todas as alterações e comandos na mão. Ferramentas de IA que rodam direto no computador e acessam a pasta do projeto (como editores com agente integrado ou assistentes de terminal) ajudam bastante a localizar os arquivos certos, editar o `sofle.keymap` e o `sofle.conf`, preparar o ambiente local e resolver erros de compilação. Basta abrir a pasta clonada na ferramenta e descrever em português o que você quer mudar.
:::

---

## Opção 1: compilar na nuvem (somente com o `zmk-config-tergo-sofle`)

A grande vantagem do ZMK é que **você não precisa instalar nada no seu computador** para compilar alterações de keymap, configurações ou behaviors do repositório: o próprio GitHub Actions gera todos os arquivos `.uf2` automaticamente a cada `push`.

### 1. Preparar seu fork no GitHub

1. Faça um **fork** do [repositório do Tergo Sofle Wireless](https://github.com/TergoTeclados/zmk-config-tergo-sofle).
2. No seu fork, abra a aba **Actions** e ative os workflows (você também pode disparar uma compilação manual por lá para testar).
3. Clone o seu fork para o computador e abra a pasta no editor de texto.

### 2. Editar, compilar e baixar o firmware

1. Faça suas alterações nos arquivos de configuração (veja a estrutura na seção abaixo).
2. Salve, faça **commit** e **push** para o seu fork no GitHub.
3. Abra a aba **Actions** no GitHub: um workflow com o nome do seu commit começará a compilar automaticamente.
4. Quando concluir com sucesso, role até a seção **Artifacts** no final da página e baixe o arquivo compactado `firmware`. *(Se não aparecer logo após terminar, atualize a página. Se der erro, clique no job para ler o log.)*
5. Extraia o `.zip` e grave os arquivos `.uf2` no teclado seguindo o [guia de atualização de firmware](./COMO_ATUALIZAR_FIRMWARE.mdx).

---

## Entendendo a estrutura do repositório

Na maioria das personalizações, você edita apenas os arquivos dentro do `zmk-config-tergo-sofle`:

| Pasta / arquivo | Para que serve |
|---|---|
| `config/sofle.keymap` | Layout das teclas, camadas, macros, combos, rotação padrão dos knobs e passo do scroll |
| `config/sofle.conf` | Configurações gerais, como o tempo para o teclado entrar em modo de descanso |
| `config/west.yml` | Define qual repositório e versão do núcleo ZMK será baixado na compilação (atualmente aponta para o fork `TergoTeclados/zmk`, na branch `tergo-v0.3`) |
| `src/behaviors/` e `dts/bindings/` | Behaviors customizados da Tergo (giro dos knobs no ZMK Studio e scroll de mouse por passo) |
| `boards/shields/dongle_display` | Configuração da tela OLED do receptor |
| `VERSION` | Versão do firmware exibida na tela do receptor quando a camada de ajustes está ativa (junto com a versão do display, `DispV1` ou `DispV2`) |
| `boards/shields/sofle` | Definição de hardware e layout físico do receptor (`sofle_dongle.overlay`) |
| `local-build/` | Scripts e guias técnicos para quem prefere compilar localmente |
| `build.yaml` e `.github/` | Definem os 7 arquivos `.uf2` que o GitHub Actions compila automaticamente |

:::tip O receptor (dongle) é o cérebro do teclado
As metades esquerda e direita enviam apenas os sinais das teclas e dos encoders para o receptor, que processa o `config/sofle.keymap` e se comunica com o ZMK Studio. Por isso, na maioria das alterações feitas apenas no `sofle.keymap`, você só precisa regravar o **receptor**, sem precisar mexer nas metades.
:::

---

## Customizações mais pedidas no código-fonte

### Alterar o tempo até o teclado dormir

Edite `CONFIG_ZMK_IDLE_SLEEP_TIMEOUT` em `config/sofle.conf` informando o valor em **milissegundos**:

- Exemplo para 15 minutos (padrão): `15 * 60 * 1000 = 900000`
- Exemplo para 30 minutos: `30 * 60 * 1000 = 1800000`

*(Como o descanso também roda nas metades, depois dessa alteração grave o firmware no receptor e nas duas metades.)*

### Knobs e scroll do mouse no código-fonte

A partir do **firmware `v1.4.0`**, você já pode alterar o comportamento dos knobs e configurar `Scroll Up`, `Scroll Dn`, `Scroll Lt` e `Scroll Rt` diretamente pela interface visual do **ZMK Studio** (veja o passo a passo na seção [Knobs / botões giratórios](../../ergonomia/MODIFICACOES_E_FUNCIONALIDADES_QUE_CONTRIBUEM_PARA_ERGONOMIA.md#4-knobs--botões-giratórios-opcional)).

Se quiser alterar os valores **padrão de fábrica** ou ajustar a **velocidade do scroll** no código-fonte:

1. Abra `config/sofle.keymap`.
2. Os 4 últimos bindings de cada camada representam o giro dos knobs nesta ordem: **knob esquerdo horário**, **knob esquerdo anti-horário**, **knob direito horário** e **knob direito anti-horário**. Nas camadas superiores, `&trans` faz a camada herdar automaticamente o que estiver na `base_layer`.
3. Para deixar o scroll mais rápido (por exemplo, 2 ou 3 passos por clique do knob), altere `scroll-y` e `scroll-x` nos nós `scrl_up`, `scrl_dn`, `scrl_lt` e `scrl_rt` no início do `config/sofle.keymap`.

*(Em versões anteriores à `v1.4.0`, o giro dos knobs era definido apenas via `sensor-bindings = <&inc_dec_kp ...>;` em cada camada.)*

---

## Opção 2: compilar localmente no computador (avançado)

Compilar localmente vale a pena quando você quer:
- testar várias mudanças seguidas sem esperar a fila do GitHub Actions (recompilações incrementais levam poucos segundos);
- usar logs de depuração pela porta USB (`zmk-usb-logging`);
- modificar o código-fonte do **núcleo do ZMK** (por exemplo, protocolo BLE split, gerenciamento de energia ou drivers internos), usando uma cópia local do fork `TergoTeclados/zmk`.

### Como funciona a organização local (e por que existem duas pastas)

O repositório `zmk-config-tergo-sofle` possui um arquivo `zephyr/module.yml` que registra os shields e behaviors da Tergo como um módulo Zephyr. Por causa disso, **não rode `west init` dentro do `zmk-config-tergo-sofle`**, pois o Zephyr criaria uma pasta `zephyr/` que colidiria com o arquivo do repositório.

Os scripts prontos em `local-build/` organizam tudo automaticamente em pastas irmãs, sem precisar de Docker, WSL ou permissões de administrador (consome cerca de 5,5 GB em disco):

```text
sua-pasta-de-projetos/
├── zmk-config-tergo-sofle/   # Suas configurações, shields, behaviors e build-artifacts/
├── zmk/                      # Cópia local do fork TergoTeclados/zmk (branch tergo-v0.3) + workspace West
└── zmk-workspace/            # Toolchain isolada (Python 3.12, Zephyr SDK ARM e protoc)
```

### 1. Pré-requisitos

Tenha instalados no `PATH` do sistema:
- `git`
- [`uv`](https://docs.astral.sh/uv/) (gerenciador rápido de Python que cria o ambiente Python 3.12 isolado automaticamente)
- `tar` (já vem nativo no Windows 10/11, Linux e macOS)
- No Linux e macOS, também `curl` (geralmente já instalado)

### 2. Preparar o ambiente (apenas uma vez)

A partir da raiz do repositório `zmk-config-tergo-sofle`, rode o script correspondente ao seu sistema operacional:

<Tabs groupId="operating-system">
  <TabItem value="windows" label="Windows (PowerShell)" default>

```powershell
.\local-build\setup-env.ps1
```

  </TabItem>
  <TabItem value="unix" label="Linux / macOS (Bash)">

```bash
./local-build/setup-env.sh
```

  </TabItem>
</Tabs>

Esse script cria o ambiente virtual Python 3.12 em `../zmk-workspace`, baixa apenas a parte ARM do Zephyr SDK 0.16.8 e o `protoc` (necessário para o ZMK Studio), clona o fork `TergoTeclados/zmk` (branch `tergo-v0.3`) em `../zmk` e executa `west init` e `west update`.

### 3. Compilar os arquivos `.uf2`

Depois que o ambiente estiver pronto, use o script de build na raiz do `zmk-config-tergo-sofle`:

<Tabs groupId="operating-system">
  <TabItem value="windows" label="Windows (PowerShell)" default>

```powershell
# Listar todos os 7 alvos definidos no build.yaml
.\local-build\build-local.ps1 -List

# Compilar apenas o receptor ABNT2 (display V2 / SSD1306)
.\local-build\build-local.ps1 -Target sofle_receptor_ABNT2_displayV2

# Forçar recompilação limpa após editar .keymap, .overlay ou .conf
.\local-build\build-local.ps1 -Target sofle_receptor_ABNT2_displayV2 -Pristine

# Compilar todos os 7 alvos
.\local-build\build-local.ps1 -All -Pristine
```

  </TabItem>
  <TabItem value="unix" label="Linux / macOS (Bash)">

```bash
# Listar todos os 7 alvos definidos no build.yaml
./local-build/build-local.sh --list

# Compilar apenas o receptor ABNT2 (display V2 / SSD1306)
./local-build/build-local.sh --target sofle_receptor_ABNT2_displayV2

# Forçar recompilação limpa após editar .keymap, .overlay ou .conf
./local-build/build-local.sh --target sofle_receptor_ABNT2_displayV2 --pristine

# Compilar todos os 7 alvos
./local-build/build-local.sh --all --pristine
```

  </TabItem>
</Tabs>

Os arquivos `.uf2` gerados são copiados automaticamente para a pasta `build-artifacts/` dentro do `zmk-config-tergo-sofle` (ignorada pelo Git).

### Dicas importantes para quem compila localmente

<details>
<summary>Quando usar build incremental vs pristine, logs USB, avisos normais e edição do núcleo ZMK (clique para abrir)</summary>

- **Quando usar `-Pristine` / `--pristine`:**
  - Alterou apenas código `.c` / `.h` (no `zmk/app/src/` ou em `src/behaviors/` / `dongle_display/`): **não precisa** de pristine; o build incremental leva de 3 a 10 segundos.
  - Alterou `sofle.keymap`, `.overlay`, `sofle.conf`, `Kconfig` ou `CMakeLists.txt`: **use `-Pristine` / `--pristine`** para garantir que Devicetree e Kconfig sejam regenerados corretamente.
- **Editando o núcleo do firmware (`../zmk`):**
  - A branch principal do firmware da Tergo no fork `TergoTeclados/zmk` é a **`tergo-v0.3`** (não use a branch `main`, que acompanha o ZMK upstream). Se você clonar ou fizer fork manualmente desse repositório, confira se está na branch `tergo-v0.3`.
  - Se você precisar alterar arquivos em `../zmk/app/src/` e quiser que o **GitHub Actions** do seu fork do `zmk-config-tergo-sofle` também compile com essas mudanças, crie um fork de `TergoTeclados/zmk`, envie suas alterações a partir da branch `tergo-v0.3` para uma branch ou tag sua e atualize o `remote` e `revision` em `config/west.yml`.
- **Depurando com logs USB:**
  - Passe `-UsbLogging` (Windows) ou `--usb-logging` (Linux/macOS) no script de build para gerar um arquivo `*_logging.uf2` com o snippet `zmk-usb-logging`, e acompanhe os logs via monitor serial (como `python -m serial.tools.miniterm <porta> 115200`).
- **Inspecionando o resultado da compilação:**
  - Dentro de `../zmk/build/<alvo>/zephyr/`, o arquivo `zephyr.dts` mostra o Devicetree final já mesclado (ótimo para conferir macros de layout e pinos) e o `.config` mostra todas as opções `CONFIG_*` efetivamente ativas.
- **Avisos normais durante o build:**
  - Mensagens como `Could NOT find Dtc (missing: DTC)`, `warning: EC11 ... was assigned the value 'y' but got the value 'n'` (nos alvos do receptor) e `Deprecated symbol NRF_STORE_REBOOT_TYPE_GPREGRET` são esperadas no Zephyr 3.5 e não indicam erro.
- **Montando o ambiente manualmente (sem scripts):**
  - Para o ZMK v0.3 (Zephyr 3.5) com ZMK Studio (`nanopb`), mantenha estas versões no ambiente Python: `Python 3.12`, `cmake<4`, `setuptools<81`, `protobuf>=4.25,<6`, `grpcio-tools<1.72` e o binário `protoc` 28.3. O passo a passo completo e os detalhes técnicos estão na pasta `local-build/` do próprio repositório `zmk-config-tergo-sofle`.

</details>

---

## Recursos e comunidade

- **Documentação oficial:** [ZMK Docs](https://zmk.dev/docs) e [recursos suportados pelo ZMK Studio](https://zmk.dev/docs/features/studio).
- **Comunidades:** [Discord oficial do ZMK](https://discord.com/invite/sycytVQ) *(lembre-se de pesquisar antes e usar com moderação)* e os subreddits [r/olkb](https://www.reddit.com/r/olkb/) e [r/ErgoMechKeyboards](https://www.reddit.com/r/ErgoMechKeyboards/).
- **Contribua:** sugestões, melhorias e pull requests no [nosso repositório ZMK](https://github.com/TergoTeclados/zmk-config-tergo-sofle) são muito bem-vindos!
