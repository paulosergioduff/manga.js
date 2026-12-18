
#!/usr/bin/env bash
set -euo pipefail

echo "=== STEP 1: Criar estrutura ==="
mkdir -p manga.js
cd manga.js

echo "=== STEP 2: Criar HTML ==="
cat > index.html <<'EOF'
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>manga.js — Laboratório Transformer</title>
  <link rel="stylesheet" href="style.css">
  <script src="app.js" defer></script>
</head>
<body>
  <main class="container">
    <header>
      <span class="eyebrow">LABORATÓRIO DE INTELIGÊNCIA ARTIFICIAL</span>
      <h1>manga<span>.js</span></h1>
      <p>Como um Transformer interpreta uma palavra ambígua?</p>
    </header>

    <section class="experiment">
      <label for="sentence">Digite uma frase contendo a palavra manga</label>
      <input
        id="sentence"
        type="text"
        placeholder="Ex.: A manga da camisa está rasgada."
        autocomplete="off"
      >

      <p class="hint">Qual é o significado de manga nesta frase?</p>

      <div class="suggestions">
        <button data-answer="fruit">Fruta</button>
        <button data-answer="sleeve">Parte da camisa</button>
      </div>

      <div id="feedback" aria-live="polite"></div>

      <div class="results">
        <h2>Resultado do Transformer</h2>

        <div class="result-item">
          <div class="result-label">
            <span>Fruta</span>
            <strong id="fruit-value">0%</strong>
          </div>
          <div class="progress">
            <div id="fruit-bar" class="bar fruit"></div>
          </div>
        </div>

        <div class="result-item">
          <div class="result-label">
            <span>Parte da camisa</span>
            <strong id="sleeve-value">0%</strong>
          </div>
          <div class="progress">
            <div id="sleeve-bar" class="bar sleeve"></div>
          </div>
        </div>
      </div>
    </section>

    <section class="laboratory">
      <h2>Dentro do Transformer</h2>
      <p class="section-description">
        Acompanhe os cálculos realizados pelo JavaScript.
      </p>

      <div class="stage">
        <h3>01. Tokenização</h3>
        <p>Palavras identificadas na entrada:</p>
        <div id="tokens" class="token-list">Aguardando entrada...</div>
      </div>

      <div class="stage">
        <h3>02. Embeddings</h3>
        <p>Vetores associados aos tokens reconhecidos.</p>
        <div id="embeddings" class="technical-output"></div>
      </div>

      <div class="stage">
        <h3>03. Positional Encoding</h3>
        <p>Informação da posição de cada token na sequência.</p>
        <div id="positions" class="technical-output"></div>
      </div>

      <div class="stage">
        <h3>04. Self-Attention</h3>
        <p>
          Matrizes Query, Key e Value e cálculo dos pesos
          de atenção entre as palavras.
        </p>
        <div id="attention" class="technical-output"></div>
      </div>

      <div class="stage">
        <h3>05. Feed Forward</h3>
        <p>Transformação não linear das representações.</p>
        <div id="feedforward" class="technical-output"></div>
      </div>

      <div class="stage">
        <h3>06. Classificação</h3>
        <p>Representação contextual e probabilidades finais.</p>
        <div id="classification" class="technical-output"></div>
      </div>
    </section>

    <footer>
      manga.js · Transformer didático executado localmente
    </footer>
  </main>
</body>
</html>
EOF

echo "=== STEP 3: Criar CSS ==="
cat > style.css <<'EOF'
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #10131b;
  color: #e8eaf0;
  font-family: system-ui, sans-serif;
  line-height: 1.6;
}

.container {
  width: min(850px, 92%);
  margin: 50px auto;
}

header {
  margin-bottom: 35px;
}

.eyebrow {
  color: #8b9cff;
  font-size: 11px;
  letter-spacing: 2px;
}

h1 {
  margin: 8px 0;
  font-size: 48px;
  letter-spacing: -2px;
}

h1 span {
  color: #8797ff;
}

header p,
.section-description {
  color: #9299ab;
}

.experiment,
.laboratory {
  background: #191e29;
  border: 1px solid #2a3242;
  border-radius: 12px;
  padding: 25px;
  margin-bottom: 25px;
}

label {
  display: block;
  margin-bottom: 10px;
  font-weight: 600;
}

input {
  width: 100%;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #414b61;
  background: #101521;
  color: white;
  font-size: 16px;
  outline: none;
}

input:focus {
  border-color: #8797ff;
}

.hint {
  color: #9299ab;
  font-size: 13px;
  margin-top: 20px;
}

.suggestions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

button {
  background: #29334b;
  border: 1px solid #485675;
  color: white;
  border-radius: 7px;
  padding: 11px 20px;
  cursor: pointer;
  font-size: 14px;
}

button:hover {
  background: #414f75;
}

button:focus-visible {
  outline: 2px solid #a2b0ff;
  outline-offset: 3px;
}

#feedback {
  min-height: 30px;
  margin-top: 12px;
  font-size: 14px;
}

.results {
  margin-top: 25px;
  border-top: 1px solid #30394b;
  padding-top: 15px;
}

h2 {
  font-size: 19px;
}

.result-item {
  margin: 18px 0;
}

.result-label {
  display: flex;
  justify-content: space-between;
  margin-bottom: 7px;
  font-size: 14px;
}

.progress {
  height: 9px;
  background: #30394b;
  border-radius: 20px;
  overflow: hidden;
}

.bar {
  height: 100%;
  width: 0%;
  transition: width 0.3s;
}

.fruit {
  background: #e5a84e;
}

.sleeve {
  background: #8295ff;
}

.stage {
  background: #121722;
  border: 1px solid #30394b;
  border-radius: 8px;
  padding: 16px;
  margin-top: 15px;
  overflow: hidden;
}

.stage h3 {
  font-size: 14px;
  color: #a7b3ff;
  margin: 0;
}

.stage p {
  font-size: 12px;
  color: #9299ab;
}

.token-list {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.token {
  background: #303b58;
  border-radius: 5px;
  padding: 5px 9px;
  font-size: 12px;
}

.technical-output {
  overflow-x: auto;
  font-family: monospace;
  font-size: 12px;
  color: #b8c5d9;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

footer {
  text-align: center;
  font-size: 12px;
  color: #70798b;
  padding: 20px;
}
EOF

echo "=== STEP 4: Criar Transformer JavaScript ==="
cat > app.js <<'EOF'
"use strict";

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

const EMBEDDINGS = {
  manga:    [0.35, 0.35, 0.25, 0.25, 0.30, 0.30, 0.20, 0.20],

  fruta:    [1, 0, 1, 0, 0.5, 0, 0.5, 0],
  comer:    [0.5, 0, 1, 0, 0, 0, 0, 0],
  doce:     [0.7, 0, 0.8, 0, 0.1, 0, 0, 0],
  suco:     [0.8, 0, 0.9, 0, 0.3, 0, 0, 0],
  madura:   [0.9, 0, 0.5, 0, 0.7, 0, 0.5, 0],
  pomar:    [0.8, 0, 0.2, 0, 1, 0, 1, 0],
  árvore:   [0.6, 0, 0, 0, 1, 0, 1, 0],
  sabor:    [0.5, 0, 0.8, 0, 0, 0, 0, 0],
  colher:   [0.2, 0, 0.6, 0, 0, 0, 0, 0],
  comeram:  [0.5, 0, 0.9, 0, 0, 0, 0, 0],

  camisa:   [0, 1, 0, 0.8, 0, 0.5, 0, 1],
  roupa:    [0, 1, 0, 0.7, 0, 0.5, 0, 0.5],
  tecido:   [0, 0.4, 0, 1, 0, 0.1, 0, 0.5],
  costura:  [0, 0.5, 0, 0.8, 0, 0.2, 0, 1],
  vestir:   [0, 1, 0, 0.3, 0, 1, 0, 0],
  rasgada:  [0, 0.6, 0, 0.5, 0, 0.4, 0, 0.8],
  braço:    [0, 0.5, 0, 0, 0, 1, 0, 0],
  punho:    [0, 0.8, 0, 0.4, 0, 1, 0, 0.5],
  vestir:   [0, 1, 0, 0.3, 0, 1, 0, 0],
  botão:    [0, 0.7, 0, 0.3, 0, 0.5, 0, 0.5],
  uniforme: [0, 1, 0, 0.6, 0, 0.6, 0, 0.5],

  // Palavras auxiliares
  a: [0,0,0,0,0,0,0,0],
  o: [0,0,0,0,0,0,0,0],
  da: [0,0,0,0,0,0,0,0],
  de: [0,0,0,0,0,0,0,0],
  do: [0,0,0,0,0,0,0,0],
  está: [0,0,0,0,0,0,0,0],
  e: [0,0,0,0,0,0,0,0],
  uma: [0,0,0,0,0,0,0,0],
  um: [0,0,0,0,0,0,0,0],
  no: [0,0,0,0,0,0,0,0],
  na: [0,0,0,0,0,0,0,0],
  muito: [0,0,0,0,0,0,0,0],
  estava: [0,0,0,0,0,0,0,0],
  comprei: [0,0,0,0,0,0,0,0],
  encontrei: [0,0,0,0,0,0,0,0],
  saborosa: [0.8,0,0.7,0,0.3,0,0,0]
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

function transformer(text) {
  const tokens = tokenize(text);
  const embeddings = embed(tokens);
  const positioned = addPosition(embeddings);

  const attention = selfAttention(positioned);
  const ff = feedForward(attention.output);

  // Mean pooling: agregação das representações
  // de todos os tokens em um vetor da frase.

  const pooled = Array(DIM).fill(0);

  ff.forEach(vector => {
    vector.forEach((value, i) => {
      pooled[i] += value / Math.max(1, ff.length);
    });
  });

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
// 10. CLASSIFICADOR TREINÁVEL
// ============================================================

// O Transformer fornece a representação contextual.
// A camada final aprende a associação entre contexto
// e significado através de exemplos supervisionados.

const trainingData = [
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

  ["A manga é uma fruta deliciosa", 0],
  ["A manga está madura", 0],
  ["O suco de manga é doce", 0],
  ["Comi uma manga no almoço", 0],
  ["A manga caiu da árvore", 0],
  ["Encontrei uma manga no pomar", 0],
  ["A fruta manga tem sabor doce", 0],
  ["Comprei uma manga saborosa", 0],
  ["A manga estava muito madura", 0],
  ["A manga é uma fruta tropical", 0]
];

// Pesos do classificador: duas classes + bias.
const classifier = Array.from({length: 2}, () =>
  Array(DIM + 1).fill(0)
);

function trainClassifier() {
  const examples = trainingData.map(([text, label]) => ({
    features: transformer(text).pooled,
    label
  }));

  const learningRate = 0.08;
  const epochs = 500;

  for (let epoch = 0; epoch < epochs; epoch++) {
    for (const example of examples) {
      const input = [...example.features, 1];

      const logits = classifier.map(weights =>
        dot(weights, input)
      );

      const probabilities = softmax(logits);

      for (let c = 0; c < 2; c++) {
        const target = c === example.label ? 1 : 0;
        const error = probabilities[c] - target;

        for (let j = 0; j < input.length; j++) {
          classifier[c][j] -=
            learningRate * error * input[j];
        }
      }
    }
  }
}

trainClassifier();

// ============================================================
// 11. PREDIÇÃO
// ============================================================

function predict(text) {
  const result = transformer(text);

  const input = [...result.pooled, 1];

  const logits = classifier.map(weights =>
    dot(weights, input)
  );

  const probabilities = softmax(logits);

  return {
    ...result,
    probabilities,
    prediction: probabilities[0] >= probabilities[1]
      ? "fruit"
      : "sleeve"
  };
}

// ============================================================
// 12. INTERFACE
// ============================================================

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
      token + ": " + formatVector(positionalEncoding(i))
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
    classifier.map(formatVector).join("\n") +
    "\n\nClasse escolhida: " +
    (result.prediction === "fruit"
      ? "FRUTA"
      : "PARTE DA CAMISA");
}

// ============================================================
// 13. EVENTOS
// ============================================================

const sentence = $("sentence");

function processInput() {
  const text = sentence.value.trim();

  $("feedback").textContent = "";

  if (!text) {
    return;
  }

  const tokens = tokenize(text);

  if (!tokens.includes("manga")) {
    $("feedback").textContent =
      'Inclua a palavra "manga" na frase.';
    return;
  }

  const result = predict(text);
  render(result);
}

sentence.addEventListener("input", processInput);

document.querySelectorAll("[data-answer]").forEach(button => {
  button.addEventListener("click", () => {
    if (!sentence.value.trim()) {
      $("feedback").textContent =
        "Digite uma frase antes de responder.";
      return;
    }

    const result = predict(sentence.value);
    const correct = button.dataset.answer === result.prediction;

    $("feedback").textContent = correct
      ? "✓ Associação correta segundo o modelo."
      : "✗ O modelo escolheu a outra associação.";

    $("feedback").style.color = correct
      ? "#77d9a1"
      : "#ff9b9b";
  });
});

// Primeira demonstração.
sentence.value = "A manga da camisa está rasgada.";
processInput();

console.log("manga.js: Transformer inicializado.");
console.log("Dimensão dos embeddings:", DIM);
console.log("Exemplos de treinamento:", trainingData.length);
console.log("Matrizes Q, K e V:", WQ, WK, WV);
EOF

echo "=== STEP 5: Verificar arquivos ==="
test -s index.html
test -s style.css
test -s app.js

echo "=== STEP 6: Verificar JavaScript ==="
if command -v node >/dev/null 2>&1; then
    node --check app.js
else
    echo "Node.js não encontrado. Verificação sintática ignorada."
fi

echo ""
echo "=== CONCLUÍDO ==="
echo "Projeto: $(pwd)"
echo "Abra index.html no navegador."

