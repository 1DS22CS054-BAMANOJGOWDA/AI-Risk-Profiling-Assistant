require("dotenv").config();

const express = require("express");
const cors = require("cors");

const { loadDatasetToVectorDB } = require("./services/datasetService");

const authRoutes = require("./routes/authRoutes");
const riskRoutes = require("./routes/riskRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/risk", riskRoutes);
app.use("/api/analytics", analyticsRoutes);

// Load dataset into vector DB
loadDatasetToVectorDB();

app.listen(5000, () => {
  console.log("Server running on port 5000");
});