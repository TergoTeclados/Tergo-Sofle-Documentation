# Substituir uma sequência de teclas por outra tecla

*Este guia foi criado pela comunidade.*
*Autor: EGmux99. Obrigado pela contribuição!*

Uma limitação comum ao usar camadas é não conseguir reaproveitar a mesma tecla como modificador. Por exemplo: se uma camada fosse ativada segurando `Ctrl`, atalhos comuns como `Ctrl + C` ou `Ctrl + V` deixariam de funcionar sem recorrer a *Combos*, *Tap-Dance* ou códigos *Any* no Vial.

Para iniciantes, consultar [códigos de teclas avançados](https://docs.qmk.fm/features/command) pode atrapalhar a adaptação, o *Tap-Dance* depende muito do ritmo de digitação e *Combos* exigem acertar o timing exato ([como nos jogos de luta](https://www.youtube.com/shorts/MjQF17hFAzg)).

Uma excelente solução para esses casos no **Vial** é usar **[Key Overrides](https://docs.qmk.fm/features/key_overrides)**:

![Tela de Key Overrides no Vial](/img/funcionalidade_override.png)

## Entendendo *Trigger*, *Suppressed* e *Negative mods*

Imagine que você quer transformar `Ctrl + H / J / K / L` em setas de navegação (muito útil em aplicativos cujos atalhos padrão não são configuráveis):

- `Ctrl + H` → seta para a esquerda (`⬅️`)
- `Ctrl + L` → seta para a direita (`➡️`)
- `Ctrl + K` → seta para cima (`⬆️`)
- `Ctrl + J` → seta para baixo (`⬇️`)

### 1. Configurar o *Trigger* (gatilho)

No menu **Key Overrides** do Vial, configure o primeiro atalho (`Ctrl + H` → `⬅️`):

1. Marque a caixa **Enable**.
2. Em **Trigger**, selecione a tecla `H`.
3. Na linha **Trigger mods**, clique em `LCtrl`.
4. Em **Replacement**, selecione a tecla **seta para a esquerda**.

### 2. Usar *Suppressed mods* para evitar que o `Ctrl` "vaze"

Se você testar agora segurando `Ctrl + H`, notará que o computador recebe `Ctrl + ⬅️` em vez de apenas `⬅️`, pois o `Ctrl` continua sendo enviado!

Para resolver isso, basta marcar **`LCtrl`** também na linha **Suppressed mods**. Assim, o teclado ignora o `Ctrl` e envia apenas a seta limpa.

Repita os passos para `J`, `K` e `L`. Agora sua navegação funciona até combinada com outros modificadores (como `Alt + ➡️` ou `Shift + ⬆️`).

### 3. Evitar conflitos com *Negative mods*

**Atenção:** com a regra acima, os atalhos originais `Ctrl + H`, `Ctrl + J`, `Ctrl + K` e `Ctrl + L` ficam substituídos pelas setas.

Se quiser impedir que o remapeamento seja acionado quando outro modificador também estiver pressionado, basta marcar esse modificador na linha **Negative mods** (qualquer um diferente de `LCtrl`).
