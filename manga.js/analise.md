# Análise dos recursos alternativos

## Conclusão

Os recursos alternativos são convenientes para o objetivo atual do projeto —
praticar operações de Transformers localmente — desde que cada página seja
usada para um propósito diferente e suas simplificações fiquem visíveis.

`alternative.html` é mais conveniente para **inspecionar operações** como
atenção multi-head, máscara causal e dropout. `alternative2.html` é mais
conveniente como **experimento principal de treinamento**, porque implementa um
pequeno modelo causal cujos parâmetros são atualizados a partir da previsão do
próximo caractere. Nenhuma das duas páginas deve ser apresentada como modelo de
linguagem geral ou implementação de produção.

## Avaliação por recurso

| Recurso | Conveniência agora | Motivo e limite |
| --- | --- | --- |
| Atenção causal | Alta | É central para entender como um decoder impede que uma posição consulte tokens futuros. Está demonstrada visualmente em `alternative.html` e faz parte do forward pass treinável em `alternative2.html`. |
| Atenção multi-head visual do plugin | Média/alta | Ajuda a inspecionar pesos por cabeça sem alterar o modelo base. No plugin, as cabeças dividem as dimensões das mesmas projeções fixas; não são conjuntos independentes de projeções treinadas. Serve para visualizar o mecanismo, não para afirmar que as cabeças aprenderam especializações. |
| Dropout demonstrativo do plugin | Média | É útil para mostrar uma técnica de regularização e sua aleatoriedade controlada por semente. Na página alternativa, afeta os pesos de atenção exibidos pelo plugin, mas não participa do treino do classificador original. Deve continuar identificado como demonstração. |
| Blocos encoder/decoder do plugin | Baixa/média | São exemplos curtos de composição das operações. O `encoderBlock` reutiliza o feed forward fixo do modelo original; o `decoderBlock` acrescenta self-attention causal, mas não tem atenção cruzada. Os nomes precisam ser entendidos como blocos simplificados, não como uma pilha encoder-decoder completa. |
| Mini decoder treinável de caracteres | Alta | `alternative2.html` oferece uma experiência concreta de treino local: embeddings, posições, projeções Q/K/V/O, atenção causal, residual, layer norm, feed forward e saída softmax têm parâmetros atualizados para prever o próximo caractere. É a alternativa mais alinhada a praticar treinamento de um Transformer. |
| Autodiferenciação e Adam em JavaScript | Média/alta | Permitem estudar como a loss produz gradientes e como os parâmetros mudam sem uma biblioteca externa. A implementação escalar é didática, mas menos eficiente e mais difícil de manter que uma biblioteca numérica estabelecida. |
| Geração de texto após o treino | Média | Torna o objetivo de previsão observável e permite experimentar temperatura e contexto. O corpus é minúsculo, o contexto é curto e a qualidade esperada é baixa; a geração ilustra o processo, não conhecimento linguístico geral. |
| Visualização dos pesos de atenção | Alta | É uma ponte direta entre cálculo e comportamento do modelo. Os valores não devem ser interpretados automaticamente como explicações semânticas do texto. |

## Como usar as duas páginas

1. Use `alternative.html` para comparar atenção sem máscara e com máscara,
   variar o número de cabeças e observar o efeito visual do dropout. É uma
   página de exploração das operações do plugin junto ao classificador
   original.
2. Use `alternative2.html` para acompanhar a loss, treinar os parâmetros do
   mini decoder e gerar continuações. É a melhor opção atual para estudar o
   ciclo de previsão e atualização de parâmetros.
3. Mantenha `index.html` como ponto de partida para compreender a demonstração
   original de classificação da ambiguidade de “manga”.

## O que vale priorizar

- **Manter e documentar:** previsão causal, atenção mascarada, pesos treináveis
  no mini decoder e inspeção da loss. São recursos diretamente ligados ao
  objetivo do projeto e cabem em uma execução local pequena.
- **Manter como material complementar:** cabeças e dropout do plugin. São
  úteis para visualizar ideias, desde que a interface explique que não treinam
  as projeções do modelo original.
- **Adiar:** atenção cruzada, pilhas maiores, corpus amplo e aceleração por
  GPU/WebGPU. As páginas atuais não têm uma tarefa seq2seq nem um volume de
  treino que justifique esses custos; os motivos e critérios estão descritos
  em `todo.md`.

## Melhorias de clareza recomendadas

- Informar junto aos controles do plugin que suas projeções são fixas e
  compartilhadas entre as cabeças divididas.
- Manter os termos “encoder” e “decoder” acompanhados de “simplificado” na
  página do plugin, para não sugerir atenção cruzada ou uma pilha completa.
- Mostrar no mini decoder que os dados são caracteres de um corpus pequeno e
  que cada recarga reinicializa os pesos.
- Tratar loss e amostras geradas como observações do experimento; uma avaliação
  de generalização exigiria dados de validação separados.
