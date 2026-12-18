"use strict";

/* ============================================================
 * MODELO — arquitetura do Transformer
 * ------------------------------------------------------------
 * Responsabilidades:
 *   • configuração (dimensão, classes e embeddings);
 *   • operações matemáticas;
 *   • tokenização, embeddings e positional encoding;
 *   • self-attention e feed forward;
 *   • cabeça de classificação (pesos treináveis) e predição.
 *
 * Este arquivo não acessa o DOM e não treina o modelo:
 * ele apenas executa o forward pass com os pesos atuais.
 * ============================================================ */

const MangaModel = (() => {
  // ============================================================
  // 1. CONFIGURAÇÃO DO MODELO
  // ============================================================

  const DIM = 8;
  const CLASSES = ["fruit", "sleeve"];

  // Embeddings didáticos.
  // Dimensões:
  // 0 = fruta
  // 1 = vestuário
  // 2 = alimento
  // 3 = tecido
  // 4 = natureza
  // 5 = corpo/uso
  // 6 = cultivo
  // 7 = costura
  //
  // A palavra "manga" é propositalmente ambígua.
  //
  // As chaves são gravadas sem acento porque tokenize() remove
  // os acentos antes de consultar o vocabulário.

  const EMBEDDINGS = {
    manga:     [0.35, 0.35, 0.25, 0.25, 0.30, 0.30, 0.20, 0.20],

    // --- Fruta ---
    fruta:     [1, 0, 1, 0, 0.5, 0, 0.5, 0],
    comer:     [0.5, 0, 1, 0, 0, 0, 0, 0],
    doce:      [0.7, 0, 0.8, 0, 0.1, 0, 0, 0],
    suco:      [0.8, 0, 0.9, 0, 0.3, 0, 0, 0],
    madura:    [0.9, 0, 0.5, 0, 0.7, 0, 0.5, 0],
    pomar:     [0.8, 0, 0.2, 0, 1, 0, 1, 0],
    arvore:    [0.6, 0, 0, 0, 1, 0, 1, 0],
    sabor:     [0.5, 0, 0.8, 0, 0, 0, 0, 0],
    colher:    [0.2, 0, 0.6, 0, 0, 0, 0, 0],
    comeram:   [0.5, 0, 0.9, 0, 0, 0, 0, 0],
    saborosa:  [0.8, 0, 0.7, 0, 0.3, 0, 0, 0],
    deliciosa: [0.8, 0, 0.8, 0, 0.1, 0, 0.1, 0],
    delicioso: [0.8, 0, 0.8, 0, 0.1, 0, 0.1, 0],
    amarela:   [0.8, 0, 0.7, 0, 0.3, 0, 0.4, 0],
    pe:        [0.5, 0, 0, 0, 0.8, 0, 0.8, 0],
    polpa:     [0.9, 0, 0.9, 0, 0.2, 0, 0.2, 0],
    descasquei:[0.8, 0, 0.9, 0, 0.2, 0.2, 0.1, 0],
    sorvete:   [0.6, 0, 0.8, 0, 0, 0, 0, 0],
    nasce:     [0.6, 0, 0, 0, 0.8, 0, 0.8, 0],
    mangueira: [0.8, 0, 0.1, 0, 1, 0, 1, 0],
    corteI:    [0.4, 0, 0.6, 0, 0, 0.2, 0, 0],
    fatias:    [0.7, 0, 0.7, 0, 0, 0, 0, 0],
    fresca:    [0.8, 0, 0.8, 0, 0.3, 0, 0.4, 0],
    feira:     [0.5, 0, 0.4, 0, 0.2, 0, 0.5, 0],
    estacao:   [0.4, 0, 0.3, 0, 0.4, 0, 0.5, 0],

    // --- Vestuário ---
    camisa:    [0, 1, 0, 0.8, 0, 0.5, 0, 1],
    roupa:     [0, 1, 0, 0.7, 0, 0.5, 0, 0.5],
    tecido:    [0, 0.4, 0, 1, 0, 0.1, 0, 0.5],
    costura:   [0, 0.5, 0, 0.8, 0, 0.2, 0, 1],
    vestir:    [0, 1, 0, 0.3, 0, 1, 0, 0],
    rasgada:   [0, 0.6, 0, 0.5, 0, 0.4, 0, 0.8],
    braco:     [0, 0.5, 0, 0, 0, 1, 0, 0],
    punho:     [0, 0.8, 0, 0.4, 0, 1, 0, 0.5],
    botao:     [0, 0.7, 0, 0.3, 0, 0.5, 0, 0.5],
    uniforme:  [0, 1, 0, 0.6, 0, 0.6, 0, 0.5],
    suja:      [0, 0.5, 0, 0.5, 0, 0.2, 0, 0.2],
    azul:      [0, 0.5, 0, 0.9, 0, 0, 0, 0.1],
    soltou:    [0, 0.5, 0, 0.6, 0, 0.2, 0, 0.9],
    dentro:    [0, 0.1, 0, 0, 0, 0.6, 0, 0],
    rasgou:    [0, 0.7, 0, 0.6, 0, 0.4, 0, 0.8],
    largo:     [0, 0.5, 0, 0.4, 0, 0.5, 0, 0.4],
    costurada: [0, 0.5, 0, 0.7, 0, 0.2, 0, 1],
    comprida:  [0, 0.5, 0, 0.2, 0, 0.5, 0, 0.2],
    curta:     [0, 0.5, 0, 0.2, 0, 0.5, 0, 0.2],
    longa:     [0, 0.5, 0, 0.2, 0, 0.5, 0, 0.2],
    caiu:      [0, 0.2, 0, 0, 0.2, 0.1, 0, 0],
    ajustou:   [0, 0.5, 0, 0.6, 0, 0.3, 0, 0.9],
    ajustei:   [0, 0.5, 0, 0.6, 0, 0.3, 0, 0.9],
    costurei:  [0, 0.5, 0, 0.7, 0, 0.2, 0, 1],
    costureira:[0, 0.5, 0, 0.6, 0, 0.2, 0, 1],
    fino:      [0, 0.3, 0, 0.8, 0, 0, 0, 0.1],
    presa:     [0, 0.4, 0, 0.3, 0, 0.2, 0, 0.2],
    vesti:     [0, 0.9, 0, 0.3, 0, 0.9, 0, 0],
    blusa:     [0, 1, 0, 0.8, 0, 0.5, 0, 0.7],
    paleto:    [0, 1, 0, 0.8, 0, 0.4, 0, 0.8],
    la:        [0, 0.5, 0, 1, 0, 0.1, 0, 0.4],
    porta:     [0, 0.1, 0, 0, 0, 0.1, 0, 0],

    // --- Palavras auxiliares (embedding zero) ---
    a: [0,0,0,0,0,0,0,0],
    o: [0,0,0,0,0,0,0,0],
    da: [0,0,0,0,0,0,0,0],
    de: [0,0,0,0,0,0,0,0],
    do: [0,0,0,0,0,0,0,0],
    esta: [0,0,0,0,0,0,0,0],
    e: [0,0,0,0,0,0,0,0],
    uma: [0,0,0,0,0,0,0,0],
    um: [0,0,0,0,0,0,0,0],
    no: [0,0,0,0,0,0,0,0],
    na: [0,0,0,0,0,0,0,0],
    em: [0,0,0,0,0,0,0,0],
    muito: [0,0,0,0,0,0,0,0],
    estava: [0,0,0,0,0,0,0,0],
    comprei: [0,0,0,0,0,0,0,0],
    encontrei: [0,0,0,0,0,0,0,0],
    tem: [0,0,0,0,0,0,0,0],
    essa: [0,0,0,0,0,0,0,0],
    ficou: [0,0,0,0,0,0,0,0],
    para: [0,0,0,0,0,0,0,0],
    adoro: [0,0,0,0,0,0,0,0]
  };

  // ============================================================
  // 2. OPERAÇÕES MATEMÁTICAS
  // ============================================================

  const dot = (a, b) =>
    a.reduce((sum, value, i) => sum + value * b[i], 0);

  const softmax = values => {
    const max = Math.max(...values);
    const exp = values.map(v => Math.exp(v - max));
    const sum = exp.reduce((a, b) => a + b, 0);
    return exp.map(v => v / sum);
  };

  const normalize = vector => {
    const mean = vector.reduce((a, b) => a + b, 0) / vector.length;
    const variance = vector.reduce(
      (a, b) => a + (b - mean) ** 2, 0
    ) / vector.length;

    return vector.map(v =>
      (v - mean) / Math.sqrt(variance + 0.00001)
    );
  };

  const multiplyMatrixVector = (matrix, vector) =>
    matrix.map(row => dot(row, vector));

  // ============================================================
  // 3. TOKENIZAÇÃO
  // ============================================================

  function tokenize(text) {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .match(/[\p{L}\p{N}]+/gu) || [];
  }

  // ============================================================
  // 4. EMBEDDINGS
  // ============================================================

  function embed(tokens) {
    return tokens.map(token =>
      EMBEDDINGS[token] || Array(DIM).fill(0)
    );
  }

  // ============================================================
  // 5. POSITIONAL ENCODING
  // ============================================================

  function positionalEncoding(index) {
    return Array.from({ length: DIM }, (_, i) => {
      const angle = index /
        Math.pow(10000, (2 * Math.floor(i / 2)) / DIM);

      return i % 2 === 0
        ? Math.sin(angle)
        : Math.cos(angle);
    });
  }

  function addPosition(embeddings) {
    return embeddings.map((vector, index) => {
      const position = positionalEncoding(index);

      return vector.map((value, i) =>
        value + position[i]
      );
    });
  }

  // ============================================================
  // 6. MATRIZES Q, K, V
  // ============================================================

  // Matrizes de projeção didáticas.
  // São fixas para permitir estudar o fluxo sem
  // introduzir uma etapa adicional de treinamento.

  const WQ = Array.from({length: DIM}, (_, i) =>
    Array.from({length: DIM}, (_, j) =>
      i === j ? 1 : 0
    )
  );

  const WK = WQ.map(row => [...row]);
  const WV = WQ.map(row => [...row]);
  const WO = WQ.map(row => [...row]);

  // ============================================================
  // 7. SELF-ATTENTION
  // ============================================================

  function selfAttention(input) {
    const Q = input.map(v => multiplyMatrixVector(WQ, v));
    const K = input.map(v => multiplyMatrixVector(WK, v));
    const V = input.map(v => multiplyMatrixVector(WV, v));

    const attentionMatrix = [];

    const output = Q.map((query, i) => {
      const scores = K.map(key =>
        dot(query, key) / Math.sqrt(DIM)
      );

      const weights = softmax(scores);
      attentionMatrix.push(weights);

      const context = Array(DIM).fill(0);

      weights.forEach((weight, j) => {
        for (let k = 0; k < DIM; k++) {
          context[k] += weight * V[j][k];
        }
      });

      return multiplyMatrixVector(WO, context);
    });

    // Residual connection + Layer Normalization
    const normalized = output.map((vector, i) =>
      normalize(vector.map((v, j) => v + input[i][j]))
    );

    return {
      Q, K, V,
      attentionMatrix,
      output: normalized
    };
  }

  // ============================================================
  // 8. FEED FORWARD
  // ============================================================

  // Rede neural de duas transformações lineares,
  // com ativação ReLU entre elas.

  const W1 = Array.from({length: DIM}, (_, i) =>
    Array.from({length: DIM}, (_, j) =>
      i === j ? 0.35 : 0
    )
  );

  const W2 = Array.from({length: DIM}, (_, i) =>
    Array.from({length: DIM}, (_, j) =>
      i === j ? 0.5 : 0
    )
  );

  function feedForward(input) {
    return input.map(vector => {
      const hidden = multiplyMatrixVector(W1, vector)
        .map(v => Math.max(0, v));

      const output = multiplyMatrixVector(W2, hidden);

      return normalize(
        output.map((v, i) => v + vector[i])
      );
    });
  }

  // ============================================================
  // 9. REPRESENTAÇÃO DA FRASE
  // ============================================================

  // Um token é "de conteúdo" quando possui embedding semântico.
  // Artigos, preposições e palavras desconhecidas têm embedding
  // zero e não devem diluir a média da frase.
  function isContentToken(token) {
    const embedding = EMBEDDINGS[token];

    return embedding !== undefined &&
      embedding.some(value => value !== 0);
  }

  // Mean pooling: agregação das representações dos tokens de
  // conteúdo em um vetor da frase. Ignorar palavras funcionais
  // reduz a sensibilidade ao tamanho da frase e à posição.
  function meanPool(tokens, vectors) {
    const indices = tokens
      .map((token, i) => isContentToken(token) ? i : -1)
      .filter(i => i >= 0);

    // Sem tokens de conteúdo, usa todos (evita média vazia).
    const used = indices.length
      ? indices
      : vectors.map((_, i) => i);

    const pooled = Array(DIM).fill(0);

    used.forEach(i => {
      vectors[i].forEach((value, d) => {
        pooled[d] += value / used.length;
      });
    });

    return pooled;
  }

  function transformer(text) {
    const tokens = tokenize(text);
    const embeddings = embed(tokens);
    const positioned = addPosition(embeddings);

    const attention = selfAttention(positioned);
    const ff = feedForward(attention.output);

    const pooled = meanPool(tokens, ff);

    return {
      tokens,
      embeddings,
      positioned,
      attention,
      ff,
      pooled
    };
  }

  // ============================================================
  // 10. CABEÇA DE CLASSIFICAÇÃO
  // ============================================================

  // Pesos do classificador: duas classes + bias.
  // Começam em zero e são ajustados por training.js.

  const classifier = Array.from({ length: CLASSES.length }, () =>
    Array(DIM + 1).fill(0)
  );

  function classify(pooled) {
    const input = [...pooled, 1];

    const logits = classifier.map(weights =>
      dot(weights, input)
    );

    const probabilities = softmax(logits);

    return {
      logits,
      probabilities,
      prediction: probabilities[0] >= probabilities[1]
        ? "fruit"
        : "sleeve"
    };
  }

  // ============================================================
  // 11. PREDIÇÃO
  // ============================================================

  function predict(text) {
    const result = transformer(text);
    return { ...result, ...classify(result.pooled) };
  }

  // API pública do modelo.
  return {
    DIM,
    CLASSES,
    EMBEDDINGS,
    classifier,
    projections: { WQ, WK, WV, WO },
    feedForwardWeights: { W1, W2 },
    dot,
    softmax,
    normalize,
    multiplyMatrixVector,
    tokenize,
    embed,
    positionalEncoding,
    addPosition,
    selfAttention,
    feedForward,
    transformer,
    classify,
    predict
  };
})();
