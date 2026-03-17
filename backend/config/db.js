const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Nous@12345",
  database: "risk_profiling_assistant"
});

db.connect(err => {
  if (err) {
    console.error("DB connection failed", err);
  } else {
    console.log("MySQL connected");
  }
});

module.exports = db;