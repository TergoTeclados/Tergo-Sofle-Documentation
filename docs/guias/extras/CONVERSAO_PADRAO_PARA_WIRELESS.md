# Conversão da versão Com fio para Sem fio (Wireless)

Este guia explica as diferenças entre as versões e os cuidados ao converter um Tergo Sofle **com fio** para **sem fio (Wireless)** usando o kit de conversão da Tergo.

## Como funciona a conversão

O processo consiste em substituir as placas controladoras das duas metades pelas novas placas da versão Wireless. Você pode fazer de duas maneiras:
- **Em casa**, adquirindo o kit de conversão.
- **Enviando o teclado para a Tergo** fazer a instalação para você.

Veja mais detalhes na [página do kit de conversão na loja](https://tecladoergonomico.com.br/loja/conversao-tergo-sofle-com-fio-para-sem-fio/).

## Principais diferenças entre Com fio e Sem fio

As mudanças vão além de remover os cabos:

| Característica | Com fio | Sem fio (Wireless) |
|---|---|---|
| **Iluminação RGB** | Suportada | Não suportada |
| **Telas OLED nas metades** | Suportadas | Não suportadas (a tela passa a ficar no receptor) |
| **Receptor USB** | Não usa | Necessário para comunicação |
| **Firmware / Software** | QMK / **Vial** (mais recursos na interface visual) | ZMK / **ZMK Studio** (recursos avançados como macros/combos via código-fonte) |

*(Você pode conferir o que o ZMK Studio suporta hoje na [documentação oficial](https://zmk.dev/docs/features/studio#capabilities) e na tabela do [guia de Recursos Avançados](../../ergonomia/MODIFICACOES_E_FUNCIONALIDADES_QUE_CONTRIBUEM_PARA_ERGONOMIA.md).)*

## Como fazer a conversão por conta própria

Siga com calma o guia de [como trocar as placas controladoras](../../CUIDADOS_E_RESOLUCAO/manutencao/TROCAR_PLACA_CONTROLADORA.mdx) para substituir as placas antigas pelas placas Wireless. Depois de finalizar, consulte o [Manual (Sem fio / Wireless)](../../MANUAL_TERGO_SOFLE_WIRELESS.mdx) para conhecer os recursos do dia a dia.

## Cuidados importantes na conversão

:::danger Nunca conecte o cabo USB entre as metades após converter
No teclado convertido para Wireless, as entradas USB laterais **não devem ser conectadas**. Ligá-las pode causar danos inesperados. Encaixe o par de tampas emborrachadas pretas enviado junto ao kit para proteger essas portas.
:::

- **Cuidado com a bateria e os fios:** ao encaixar a nova controladora, nunca amasse a bateria nem puxe os fios dela.
- **Confira o lado de cada placa:** observe os indicadores visuais (como o adesivo de lado esquerdo/direito) antes de encaixar. Depois da montagem, o adesivo pode ser removido.
- **Posição da chave liga/desliga:** em teclados convertidos, a chave fica na **parte da frente**, próxima ao USB superior (nos teclados que já nascem Wireless, ela fica na lateral).
- **Placas-base anteriores à versão 1.2.2:** essas placas não têm botão físico de reset, mas isso não impede o uso. O kit já chega com firmware gravado e você pode entrar em modo de gravação pelos atalhos de teclas (e, se algum dia precisar de ativação física, é possível usar um clipe metálico no pino de reset).
