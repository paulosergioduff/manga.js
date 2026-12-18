"use strict";

/* ============================================================
 * TREINAMENTO — dados e ajuste dos pesos
 * ------------------------------------------------------------
 * Responsabilidades:
 *   • conjunto de exemplos supervisionados;
 *   • hiperparâmetros do treinamento;
 *   • laço de treinamento da cabeça de classificação.
 *
 * Depende de: MangaModel (forward pass do Transformer).
 * ============================================================ */

const MangaTraining = (() => {
  // ============================================================
  // 1. DADOS DE TREINAMENTO
  // ============================================================

  // Rótulos: 0 = fruta (fruit), 1 = parte da camisa (sleeve).

  const DATA = [
    // ----- Fruta (rótulo 0) -----
    ["A manga é uma fruta deliciosa", 0],
    ["A manga está madura", 0],
    ["O suco de manga é doce", 0],
    ["Comi uma manga no almoço", 0],
    ["A manga caiu da árvore", 0],
    ["Encontrei uma manga no pomar", 0],
    ["A fruta manga tem sabor doce", 0],
    ["Comprei uma manga saborosa", 0],
    ["A manga estava muito madura", 0],
    ["A manga é uma fruta tropical", 0],

    // Frases curtas e com "manga" em outras posições.
    ["Manga madura", 0],
    ["Manga doce", 0],
    ["Comi manga", 0],
    ["Comprei manga", 0],
    ["A fruta manga", 0],
    ["Adoro manga", 0],
    ["A manga é doce", 0],
    ["A manga amarela está no pé", 0],
    ["A polpa da manga é amarela", 0],
    ["Descasquei a manga para o suco", 0],
    ["O sorvete de manga é delicioso", 0],
    ["A manga nasce na mangueira", 0],
    ["Cortei a manga em fatias", 0],
    ["A manga fresca está na feira", 0],
    ["Essa manga é fruta da estação", 0],
    ["A manga está doce", 0],
    ["A manga é amarela", 0],
    ["A manga está fresca", 0],
    ["A manga doce", 0],

    // ----- Parte da camisa (rótulo 1) -----
    ["A manga da camisa está rasgada", 1],
    ["A manga da roupa está suja", 1],
    ["O tecido da manga é azul", 1],
    ["A costura da manga soltou", 1],
    ["O braço está dentro da manga", 1],
    ["A manga do uniforme rasgou", 1],
    ["O punho da manga está largo", 1],
    ["A manga da camisa tem um botão", 1],
    ["A roupa tem manga comprida", 1],
    ["A manga está costurada", 1],

    // Frases curtas e com "manga" em outras posições.
    ["Manga comprida", 1],
    ["Manga rasgada", 1],
    ["A camisa tem manga", 1],
    ["Costurei a manga", 1],
    ["Ajustei a manga", 1],
    ["A manga é de tecido", 1],
    ["A manga da blusa é curta", 1],
    ["O botão da manga caiu", 1],
    ["A manga do paletó é de lã", 1],
    ["A costureira ajustou a manga", 1],
    ["Camisa de manga longa", 1],
    ["A manga azul da camisa", 1],
    ["A manga ficou presa na porta", 1],
    ["Vesti a camisa de manga curta", 1],
    ["O tecido da manga é fino", 1],
    ["A manga está comprida", 1],
    ["A manga é comprida", 1],
    ["A manga está curta", 1],
    ["A manga é azul", 1],
    ["A manga azul", 1]
  ];

  // ============================================================
  // 2. HIPERPARÂMETROS
  // ============================================================

  const HYPERPARAMETERS = {
    learningRate: 0.08,
    epochs: 500
  };

  // ============================================================
  // 3. TREINAMENTO
  // ============================================================

  // O Transformer fornece a representação contextual.
  // A camada final aprende a associação entre contexto
  // e significado através de exemplos supervisionados.
  //
  // A representação de cada frase é calculada uma única vez.
  // O laço ajusta apenas os pesos do classificador
  // (regressão logística com softmax).

  function train() {
    const { learningRate, epochs } = HYPERPARAMETERS;

    const examples = DATA.map(([text, label]) => ({
      features: MangaModel.transformer(text).pooled,
      label
    }));

    for (let epoch = 0; epoch < epochs; epoch++) {
      for (const example of examples) {
        const input = [...example.features, 1];

        const logits = MangaModel.classifier.map(weights =>
          MangaModel.dot(weights, input)
        );

        const probabilities = MangaModel.softmax(logits);

        for (let c = 0; c < MangaModel.CLASSES.length; c++) {
          const target = c === example.label ? 1 : 0;
          const error = probabilities[c] - target;

          for (let j = 0; j < input.length; j++) {
            MangaModel.classifier[c][j] -=
              learningRate * error * input[j];
          }
        }
      }
    }

    return {
      examples: examples.length,
      epochs,
      learningRate
    };
  }

  // API pública do treinamento.
  return {
    DATA,
    HYPERPARAMETERS,
    train
  };
})();
