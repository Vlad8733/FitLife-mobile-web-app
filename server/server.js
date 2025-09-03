const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "fitlife"
});

db.connect(err => {
  if (err) {
    console.log("Database connection error:", err);
  } else {
    console.log("MySQL connected...");
  }
});

app.post("/register", (req, res) => {
  const { username, password } = req.body;

  const hashedPassword = bcrypt.hashSync(password, 8);

  db.query(
    "INSERT INTO users (username, password) VALUES (?, ?)",
    [username, hashedPassword],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).send("Error registering user");
      }
      res.send("User registered successfully");
    }
  );
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
