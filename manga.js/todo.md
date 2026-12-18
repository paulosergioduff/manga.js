# TODO — evolução do laboratório Transformer

## Decisão atual

Manter o projeto como laboratório pequeno, local e fácil de inspecionar. A
página `alternative2.html` implementa um decoder-only de caracteres treinável
para ilustrar previsão do próximo caractere. Os recursos abaixo ficam adiados
porque acrescentariam custo e conceitos sem melhorar, neste momento, o objetivo
principal: permitir que pessoas e agentes estudem as operações essenciais de
um Transformer no navegador.

Adiar não significa que esses recursos sejam impossíveis ou desnecessários em
todo Transformer. Eles devem entrar quando houver uma tarefa didática concreta
que os exija e uma forma clara de validar o resultado.

## Recursos adiados

### Atenção cruzada e arquitetura encoder-decoder

- **Por que não implementar agora:** o experimento atual prevê o próximo
  caractere usando apenas o contexto anterior. Essa tarefa é atendida por um
  decoder-only; atenção cruzada não é necessária para ela. Encoder-decoder
  acrescentaria uma segunda pilha, estados do encoder, máscaras distintas e
  fluxo de dados entre as pilhas, aumentando bastante a quantidade de código e
  etapas a explicar.
- **Quando reconsiderar:** quando o laboratório incluir uma tarefa
  entrada-saída, como traduzir uma sequência curta ou resumir uma entrada.
- **Antes de implementar:** definir um conjunto pequeno de pares de entrada e
  saída, uma métrica de avaliação e uma demonstração que deixe visível de quais
  posições do encoder cada token do decoder consulta.

### Tokenização em subpalavras

- **Por que não implementar agora:** o modelo usa caracteres para manter o
  vocabulário explícito e evitar dependências. BPE ou outro método de
  subpalavras exigiria treinar ou fornecer um vocabulário e explicar o processo
  de codificação e reconstrução do texto.
- **Quando reconsiderar:** quando a eficiência de sequência ou palavras fora
  do vocabulário se tornar parte do objetivo didático.
- **Antes de implementar:** comparar comprimento das sequências, tamanho do
  vocabulário e cobertura de palavras com o tokenizador atual.

### Corpus maior e treinamento de linguagem mais representativo

- **Por que não implementar agora:** ampliar o corpus sem critérios de origem,
  licença, divisão e avaliação pode aumentar o tempo de treino sem produzir uma
  demonstração confiável. O corpus atual é pequeno de propósito e serve para
  mostrar o mecanismo, não para ensinar conhecimento geral de português.
- **Quando reconsiderar:** quando for necessário estudar generalização,
  validação ou comportamento fora dos exemplos usados no treino.
- **Antes de implementar:** documentar a origem e licença dos dados, separar
  treino e validação e escolher uma medida, como loss ou perplexidade.

### Otimizações para GPU, WebGPU e sequências longas

- **Por que não implementar agora:** o modelo atual é pequeno e foi mantido em
  JavaScript simples para deixar as operações legíveis. Kernels, memória de
  GPU e atenção eficiente criariam uma camada de infraestrutura que desviaria
  o foco das operações matemáticas básicas.
- **Quando reconsiderar:** se o treino local ficar lento para uma experiência
  didática específica ou se o curso passar a estudar desempenho.
- **Antes de implementar:** medir o tempo atual em dispositivos definidos,
  estabelecer um tamanho de sequência-alvo e comparar a implementação otimizada
  com uma referência simples.

### Mais blocos, cabeças e parâmetros

- **Por que não implementar agora:** aumentar profundidade e largura eleva o
  custo computacional e torna mais difícil entender a contribuição de cada
  componente. O modelo pequeno já permite observar embeddings, atenção causal,
  residual, normalização e feed forward.
- **Quando reconsiderar:** quando houver um roteiro de experimentos que varie
  um fator por vez e compare seus efeitos.
- **Antes de implementar:** adicionar métricas e controles para registrar loss,
  tempo de treino e qualidade das amostras para cada configuração.

### Recursos de treinamento adicionais

- **Em espera:** minibatches, agenda de taxa de aprendizado, clipping global,
  checkpoints, retomada de treino e testes numéricos de gradientes.
- **Por que não implementar agora:** no tamanho atual, o fluxo simples já
  permite acompanhar atualização dos parâmetros. Cada recurso adicional
  introduz estados e escolhas de configuração; adicioná-los sem uma necessidade
  observada deixaria a página mais difícil de explicar.
- **Quando reconsiderar:** se o treino ficar instável, demorado, difícil de
  reproduzir ou se o foco didático passar a ser otimização.

## Critérios para retirar um item desta lista

Antes de começar qualquer recurso adiado:

1. Identificar a pergunta didática que o recurso ajuda a responder.
2. Definir um exemplo pequeno que demonstre o comportamento esperado.
3. Escolher uma forma de validar a implementação e comparar com a versão
   anterior.
4. Estimar o efeito sobre tempo de treino, legibilidade e execução local.
5. Implementar o recurso como extensão isolada sempre que isso mantiver intacto
   o caminho básico do laboratório.

## Próximos passos de baixo custo

- Documentar em cada página quais parâmetros são treináveis e quais limitações
  a implementação possui.
- Adicionar exemplos pequenos para inspecionar máscaras, atenção e evolução da
  loss sem aumentar o tamanho da arquitetura.
- Manter o modelo de caracteres como referência simples para comparar futuras
  extensões.
