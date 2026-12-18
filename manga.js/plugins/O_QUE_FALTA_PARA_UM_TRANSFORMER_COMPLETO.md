# O que falta para um Transformer completo

## Resposta curta

Não. O manga.js é um modelo didático local que ilustra partes do fluxo de um
Transformer e classifica o sentido da palavra “manga” em frases curtas. O plugin
acrescenta demonstrações de atenção com várias cabeças, máscara causal e
blocos simplificados. Isso não equivale a uma arquitetura Transformer completa
treinada para uma tarefa de linguagem.

“Transformer completo” depende da tarefa. Um classificador encoder-only pode
ser um Transformer válido sem decoder; um modelo gerador normalmente precisa
de um decoder autoregressivo. A lista abaixo descreve o que falta para evoluir
este projeto para essas versões, sem tratar todos os itens como obrigatórios
para qualquer Transformer possível.

## O que o projeto já demonstra

- Embeddings definidos manualmente e codificação posicional sinusoidal.
- Self-attention com consultas, chaves e valores.
- Conexões residuais, normalização simplificada e uma rede feed forward.
- Pooling da sequência e uma cabeça de classificação treinada com exemplos.
- No plugin: divisão das dimensões em cabeças, máscara causal e dropout
  demonstrativo com semente reproduzível.

## Principais lacunas

1. **Representação e vocabulário de escala real.** O tokenizador separa palavras
   e o vocabulário semântico é pequeno e escrito à mão. Um modelo de linguagem
   costuma usar um vocabulário treinado, frequentemente com subpalavras, e uma
   matriz de embeddings aprendida a partir de dados.

2. **Projeções de atenção aprendidas e independentes por cabeça.** As matrizes
   Q, K, V e O atuais são fixas (identidade). O plugin divide as dimensões
   dessas projeções existentes entre cabeças; não cria nem treina parâmetros
   independentes para cada cabeça. Portanto, várias cabeças são uma
   demonstração da operação, não cabeças aprendidas.

3. **Treinamento ponta a ponta.** O treinamento existente ajusta somente os
   pesos da cabeça de classificação. Embeddings, atenção e feed forward não
   recebem gradientes nem são atualizados por backpropagation. Um modelo
   treinável precisa calcular gradientes para todos os parâmetros relevantes e
   aplicar um otimizador.

4. **Blocos com dimensões e parâmetros usuais.** A rede feed forward atual
   mantém a mesma dimensão de entrada e usa matrizes diagonais fixas. Em
   implementações comuns, ela expande a dimensão interna, aplica uma ativação e
   projeta de volta. A normalização também é uma simplificação: não possui
   parâmetros treináveis de escala e deslocamento.

5. **Decoder Transformer completo.** O bloco chamado `decoderBlock` aplica
   self-attention causal e feed forward. Ele não implementa atenção cruzada
   sobre as saídas de um encoder, nem uma pilha encoder-decoder. Para um modelo
   decoder-only de geração, a atenção cruzada não é necessária, mas ainda
   faltam treinamento de linguagem e geração autoregressiva de tokens.

6. **Objetivo e dados de treinamento de linguagem.** Os exemplos atuais são
   frases rotuladas para classificação. Não há pré-treinamento para prever o
   próximo token, mascaramento de tokens, conjunto de dados amplo, divisão de
   validação nem avaliação de qualidade de geração.

7. **Treinamento em lotes e estabilidade.** Não há minibatches, acumulação de
   gradientes, clipping, agenda de taxa de aprendizado, checkpoint ou
   monitoramento de validação. Esses recursos não definem a arquitetura, mas
   tornam o treinamento de um modelo maior mais viável e verificável.

8. **Escala e desempenho.** As operações são JavaScript didático executado na
   CPU e foram feitas para sequências pequenas. Não há kernel otimizado,
   execução em GPU/WebGPU, atenção eficiente para sequências longas ou gestão
   de memória de um modelo de produção.

## Caminho didático sugerido

Uma sequência de extensões razoável seria: adicionar um pequeno vocabulário de
subpalavras; implementar matrizes e gradientes com testes numéricos; tornar
treináveis as projeções e a rede feed forward; treinar um decoder pequeno para
prever o próximo token; então implementar geração token a token e comparar
perplexidade e exemplos gerados em dados separados. Para estudar a arquitetura
encoder-decoder, acrescentar depois a atenção cruzada e um objetivo de
seq2seq.

O estado atual é útil para visualizar componentes e experimentar localmente,
mas não deve ser descrito como um modelo de linguagem completo ou como uma
implementação pronta para produção.
