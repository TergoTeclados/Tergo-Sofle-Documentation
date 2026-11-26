# Modificar Firmware (Versão sem fio / Wireless)

Este guia é para quem deseja editar o código-fonte do [firmware ZMK](https://zmk.dev/) do Tergo Sofle Wireless para desbloquear customizações que o ZMK Studio ainda não oferece (como tempo de descanso, knobs, macros e combos).

A grande vantagem do ZMK é que **você não precisa instalar compiladores no seu computador**: o próprio GitHub Actions compila o firmware automaticamente a cada `push`!

## Requisitos

- Conhecimento básico de edição de arquivos de código e Git.
- Se não tiver costume com Git no terminal, o [GitHub Desktop](https://desktop.github.com/) e o [VS Code](https://code.visualstudio.com/) deixam todo o processo visual e simples.

---

## 1. Preparar seu fork no GitHub

1. Faça um **fork** do [repositório do Tergo Sofle Wireless](https://github.com/TergoTeclados/zmk-config-tergo-sofle).
2. No seu fork, abra a aba **Actions** e ative os workflows (você também pode disparar uma compilação manual por lá para testar).
3. Clone o seu fork para o computador e abra a pasta no editor de texto.

## 2. Editar, compilar e baixar o firmware

1. Faça suas alterações nos arquivos de configuração (veja a estrutura abaixo).
2. Salve, faça **commit** e **push** para o seu fork no GitHub.
3. Abra a aba **Actions** no GitHub: um workflow com o nome do seu commit começará a compilar automaticamente.
4. Quando concluir com sucesso, role até a seção **Artifacts** no final da página e baixe o arquivo compactado `firmware`. *(Se não aparecer logo após terminar, atualize a página. Se der erro, clique no job para ler o log.)*
5. Extraia o `.zip` e grave os arquivos `.uf2` no teclado seguindo o [guia de atualização de firmware](./COMO_ATUALIZAR_FIRMWARE.mdx).

---

## 3. Entendendo a estrutura do repositório

No ZMK, você não edita o núcleo do firmware, apenas arquivos de configuração:

| Pasta / arquivo | Para que serve |
|---|---|
| `config/sofle.keymap` | Layout das teclas, camadas, macros, combos e comportamento dos knobs (bem comentado) |
| `config/sofle.conf` | Configurações gerais, como o tempo para o teclado entrar em modo de descanso |
| `boards/shields/dongle_display` | Configuração da tela do receptor |
| `boards/shields/sofle` | Definição de hardware das metades do teclado |
| `build.yaml` e `.github/` | Definem o que o GitHub Actions compila automaticamente a cada `push` |

:::tip O receptor (dongle) é o cérebro do teclado
As metades enviam apenas os sinais das teclas para o receptor, que processa o `config/sofle.keymap`. Por isso, na maioria das alterações feitas apenas no `sofle.keymap`, você só precisa regravar o **receptor**, sem precisar mexer nas metades.
:::

---

## 4. Customizações mais pedidas no código-fonte

### Alterar o tempo até o teclado dormir

Edite `CONFIG_ZMK_IDLE_SLEEP_TIMEOUT` em `config/sofle.conf` informando o valor em **milissegundos**:

- Exemplo para 15 minutos: `15 * 60 * 1000 = 900000`

### Alterar o comportamento dos knobs

1. Abra `config/sofle.keymap` e localize as camadas dentro de `keymap`.
2. Em cada camada existe uma linha `sensor-bindings`, por exemplo:
   ```c
   sensor-bindings = <&inc_dec_kp C_VOL_UP C_VOL_DN &inc_dec_kp PG_UP PG_DN>;
   ```
3. Troque os keycodes por qualquer opção da [lista oficial de keycodes do ZMK](https://zmk.dev/docs/keymaps/list-of-keycodes).

:::warning Limitação com scroll de mouse nos knobs
Substituir `PG_UP` / `PG_DN` diretamente por keycodes de scroll de mouse (vertical ou horizontal) ainda não funciona dessa forma simples. Estamos acompanhando a melhor forma de habilitar esse recurso.
:::

---

## Recursos e comunidade

- **Documentação oficial:** [ZMK Docs](https://zmk.dev/docs) e [recursos suportados pelo ZMK Studio](https://zmk.dev/docs/features/studio).
- **Comunidades:** [Discord oficial do ZMK](https://discord.com/invite/sycytVQ) *(lembre-se de pesquisar antes e usar com moderação)* e os subreddits [r/olkb](https://www.reddit.com/r/olkb/) e [r/ErgoMechKeyboards](https://www.reddit.com/r/ErgoMechKeyboards/).
- **Contribua:** sugestões, melhorias e pull requests no [nosso repositório ZMK](https://github.com/TergoTeclados/zmk-config-tergo-sofle) são muito bem-vindos!
