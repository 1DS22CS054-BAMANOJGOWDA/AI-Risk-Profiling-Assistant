const vectorStore = require("../vectorStore");

function cosineSimilarity(a, b) {

  if (!a || !b) return 0;

  let dotProduct = 0;
  let magA = 0;
  let magB = 0;

  for (let i = 0; i < a.length; i++) {

    const valA = a[i] || 0;
    const valB = b[i] || 0;

    dotProduct += valA * valB;
    magA += valA * valA;
    magB += valB * valB;

  }

  magA = Math.sqrt(magA);
  magB = Math.sqrt(magB);

  if (magA === 0 || magB === 0) return 0;

  return dotProduct / (magA * magB);

}

function storeVector(vector, metadata) {

  vectorStore.vectors.push(vector);
  vectorStore.metadata.push(metadata);

}

function searchSimilar(vector, topK = 3) {

  const results = vectorStore.vectors.map((v, index) => ({

    similarity: cosineSimilarity(vector, v),
    data: vectorStore.metadata[index]

  }));

  results.sort((a, b) => b.similarity - a.similarity);

  return results.slice(0, topK);

}

module.exports = {
  storeVector,
  searchSimilar
};