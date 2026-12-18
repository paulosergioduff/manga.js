"use strict";

/* ============================================================
 * INTERFACE — renderização e eventos
 * ------------------------------------------------------------
 * Responsabilidades:
 *   • ler a entrada do usuário;
 *   • renderizar resultados e detalhes técnicos no DOM;
 *   • ligar os eventos da página.
 *
 * Depende de: MangaModel (predição e dados para exibição).
 * ============================================================ */

const MangaUI = (() => {
  const $ = id => document.getElementById(id);

  function formatVector(vector) {
    return "[" + vector.map(v => v.toFixed(3)).join(", ") + "]";
  }

  function render(result) {
    const fruit = result.probabilities[0] * 100;
    const sleeve = result.probabilities[1] * 100;

    $("fruit-value").textContent = fruit.toFixed(1) + "%";
    $("sleeve-value").textContent = sleeve.toFixed(1) + "%";

    $("fruit-bar").style.width = fruit + "%";
    $("sleeve-bar").style.width = sleeve + "%";

    $("tokens").replaceChildren(
      ...result.tokens.map(token => {
        const span = document.createElement("span");
        span.className = "token";
        span.textContent = token;
        return span;
      })
    );

    $("embeddings").textContent = result.tokens
      .map((token, i) =>
        token + ": " + formatVector(result.embeddings[i])
      ).join("\n");

    $("positions").textContent = result.tokens
      .map((token, i) =>
        token + ": " +
        formatVector(MangaModel.positionalEncoding(i))
      ).join("\n");

    const attention = result.attention;

    $("attention").textContent =
      "QUERY (Q):\n" +
      attention.Q.map(formatVector).join("\n") +
      "\n\nKEY (K):\n" +
      attention.K.map(formatVector).join("\n") +
      "\n\nVALUE (V):\n" +
      attention.V.map(formatVector).join("\n") +
      "\n\nATTENTION WEIGHTS:\n" +
      attention.attentionMatrix
        .map((row, i) =>
          result.tokens[i] + ": " + formatVector(row)
        ).join("\n");

    $("feedforward").textContent =
      result.ff.map((vector, i) =>
        result.tokens[i] + ": " + formatVector(vector)
      ).join("\n");

    $("classification").textContent =
      "Representação final:\n" +
      formatVector(result.pooled) +
      "\n\nPesos da classificação:\n" +
      MangaModel.classifier.map(formatVector).join("\n") +
      "\n\nClasse escolhida: " +
      (result.prediction === "fruit"
        ? "FRUTA"
        : "PARTE DA CAMISA");
  }

  function processInput() {
    const text = $("sentence").value.trim();

    $("feedback").textContent = "";

    if (!text) {
      return;
    }

    const tokens = MangaModel.tokenize(text);

    if (!tokens.includes("manga")) {
      $("feedback").textContent =
        'Inclua a palavra "manga" na frase.';
      return;
    }

    render(MangaModel.predict(text));
  }

  function bindEvents() {
    const sentence = $("sentence");

    sentence.addEventListener("input", processInput);

    document.querySelectorAll("[data-answer]").forEach(button => {
      button.addEventListener("click", () => {
        if (!sentence.value.trim()) {
          $("feedback").textContent =
            "Digite uma frase antes de responder.";
          return;
        }

        const result = MangaModel.predict(sentence.value);
        const correct = button.dataset.answer === result.prediction;

        $("feedback").textContent = correct
          ? "✓ Associação correta segundo o modelo."
          : "✗ O modelo escolheu a outra associação.";

        $("feedback").style.color = correct
          ? "#77d9a1"
          : "#ff9b9b";
      });
    });
  }

  function start() {
    bindEvents();

    // Primeira demonstração.
    $("sentence").value = "A manga da camisa está rasgada.";
    processInput();
  }

  // API pública da interface.
  return {
    render,
    start
  };
})();
