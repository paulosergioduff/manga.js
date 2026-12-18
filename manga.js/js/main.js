"use strict";

/* ============================================================
 * INICIALIZAÇÃO — conecta treinamento, modelo e interface
 * ------------------------------------------------------------
 * Ordem de execução:
 *   1. treina a cabeça de classificação (training.js);
 *   2. inicia a interface e a primeira demonstração (ui.js).
 *
 * Depende de: MangaModel, MangaTraining e MangaUI.
 * ============================================================ */

(function start() {
  const training = MangaTraining.train();

  MangaUI.start();

  console.log("manga.js: Transformer inicializado.");
  console.log("Dimensão dos embeddings:", MangaModel.DIM);
  console.log("Exemplos de treinamento:", training.examples);
  console.log(
    "Treinamento:",
    training.epochs,
    "épocas, taxa de aprendizado",
    training.learningRate
  );
  console.log(
    "Matrizes Q, K e V:",
    MangaModel.projections.WQ,
    MangaModel.projections.WK,
    MangaModel.projections.WV
  );
})();
