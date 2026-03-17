const fs = require("fs");
const csv = require("csv-parser");

const { generateEmbedding } = require("./embeddingService");
const { storeVector } = require("./vectorService");

function loadDatasetToVectorDB() {

  const dataset = [];

  fs.createReadStream("./data/insurance.csv")
    .pipe(csv())

    .on("data", (row) => {

      const record = {
        age: Number(row.age),
        bmi: Number(row.bmi),
        smoker: row.smoker === "yes",
        charges: Number(row.charges)
      };

      // generate embedding
      const vector = generateEmbedding(record);

      // store in vector DB
      storeVector(vector, record);

      dataset.push(record);

    })

    .on("end", () => {

      console.log("Insurance dataset loaded into Vector DB");
      console.log("Total records:", dataset.length);

    });

}

module.exports = { loadDatasetToVectorDB };