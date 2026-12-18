# Plugins didáticos de Transformer

Os arquivos `*.plugin.js` são **plugins**: extensões opcionais, separadas do
código principal. Eles não alteram `js/model.js`, `js/training.js`, `js/ui.js`,
`js/main.js` nem `index.html`.

## Transformer Components Plugin

`transformer-components.plugin.js` acrescenta atenção multi-head, máscara
causal, dropout com semente reproduzível e blocos encoder/decoder. As
implementações usam a API pública de `MangaModel`, sem substituir seus métodos
ou modificar seus pesos.

Para experimentar no navegador local, carregue o plugin depois de
`js/model.js` (por exemplo, acrescente temporariamente uma tag `<script>` após
a tag de `model.js` no HTML). Depois use o console:

```js
const tokens = MangaModel.tokenize("a manga da camisa está rasgada");
const positioned = MangaModel.addPosition(MangaModel.embed(tokens));

const resultado = MangaTransformerPlugins.multiHeadAttention(positioned, {
  heads: 2,
  causal: false
});

console.log(resultado.attentionWeights, resultado.output);
```

Para treinar com dropout, passe `training: true`, `dropoutRate` e, se desejar,
`seed`. A semente torna a sequência de amostras repetível. Em avaliação,
`training` deve ficar falso ou omitido. `decoderBlock` sempre aplica a máscara
causal; `encoderBlock` por padrão permite atenção em toda a sequência.

Este plugin mantém o formato vetorial e as projeções do modelo didático atual.
Com `DIM = 8`, o número de cabeças precisa dividir 8. `causalMask(n)` também
está disponível para inspecionar quais posições cada token pode consultar.
