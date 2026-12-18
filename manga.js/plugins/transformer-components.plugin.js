/*
 * PLUGIN: componentes adicionais de Transformer para manga.js
 *
 * Carregue este arquivo como script depois de js/model.js. Ele não modifica
 * MangaModel: publica operações independentes em MangaTransformerPlugins.
 */
(function (root) {
  "use strict";

  const model = root.MangaModel;
  if (!model) {
    throw new Error(
      "Transformer Components Plugin requer MangaModel. Carregue js/model.js antes."
    );
  }

  function makeRandom(seed) {
    let state = seed >>> 0;
    return function random() {
      state = (state * 1664525 + 1013904223) >>> 0;
      return state / 4294967296;
    };
  }

  function dropout(values, rate, random) {
    if (rate < 0 || rate >= 1) {
      throw new RangeError("dropout rate deve estar entre 0 (inclusive) e 1 (exclusive).");
    }
    if (rate === 0) return values.slice();
    return values.map(value => random() < rate ? 0 : value / (1 - rate));
  }

  function causalMask(length) {
    return Array.from({ length }, (_, query) =>
      Array.from({ length }, (_, key) => key <= query)
    );
  }

  function multiHeadAttention(input, options) {
    options = options || {};
    const heads = options.heads === undefined ? 2 : options.heads;
    const causal = options.causal === true;
    const dropoutRate = options.dropoutRate || 0;
    const training = options.training === true;
    const dimension = model.DIM;

    if (!Number.isInteger(heads) || heads < 1 || dimension % heads !== 0) {
      throw new RangeError("heads deve ser inteiro positivo e dividir MangaModel.DIM.");
    }
    if (!Array.isArray(input) || input.some(row => !Array.isArray(row) || row.length !== dimension)) {
      throw new TypeError("input deve ser uma sequência de vetores com MangaModel.DIM valores.");
    }

    const headDimension = dimension / heads;
    const random = makeRandom(options.seed === undefined ? 1 : options.seed);
    const projection = model.projections;
    const Q = input.map(row => model.multiplyMatrixVector(projection.WQ, row));
    const K = input.map(row => model.multiplyMatrixVector(projection.WK, row));
    const V = input.map(row => model.multiplyMatrixVector(projection.WV, row));
    const headOutputs = [];
    const attentionWeights = [];

    for (let head = 0; head < heads; head++) {
      const start = head * headDimension;
      const end = start + headDimension;
      const headWeights = [];
      const contexts = input.map((_, queryIndex) => {
        const scores = K.map((key, keyIndex) => {
          if (causal && keyIndex > queryIndex) return -Infinity;
          let score = 0;
          for (let d = start; d < end; d++) score += Q[queryIndex][d] * key[d];
          return score / Math.sqrt(headDimension);
        });
        let weights = model.softmax(scores);
        if (training) weights = dropout(weights, dropoutRate, random);
        headWeights.push(weights);

        const context = Array(headDimension).fill(0);
        weights.forEach((weight, keyIndex) => {
          for (let d = 0; d < headDimension; d++) {
            context[d] += weight * V[keyIndex][start + d];
          }
        });
        return context;
      });
      headOutputs.push(contexts);
      attentionWeights.push(headWeights);
    }

    const concatenated = input.map((_, tokenIndex) => {
      const row = [];
      for (let head = 0; head < heads; head++) {
        row.push(...headOutputs[head][tokenIndex]);
      }
      return row;
    });
    const projected = concatenated.map(row =>
      model.multiplyMatrixVector(projection.WO, row)
    );
    const output = projected.map((row, i) =>
      model.normalize(row.map((value, d) => value + input[i][d]))
    );

    return { Q, K, V, headOutputs, attentionWeights, concatenated, output };
  }

  function encoderBlock(input, options) {
    const attention = multiHeadAttention(input, options);
    const output = model.feedForward(attention.output);
    return { ...attention, output };
  }

  function decoderBlock(input, options) {
    return encoderBlock(input, { ...(options || {}), causal: true });
  }

  root.MangaTransformerPlugins = Object.freeze({
    name: "Transformer Components Plugin",
    version: "1.0.0",
    causalMask,
    dropout,
    multiHeadAttention,
    encoderBlock,
    decoderBlock
  });
})(globalThis);
