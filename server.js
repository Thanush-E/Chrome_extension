const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "browser_history",
  password: "thanush#2007#",
  port: 5432
});

pool.query("SELECT NOW()")
  .then(() => console.log("PostgreSQL connected"))
  .catch(err => console.error(err));

app.post("/visited", async (req, res) => {
  try {
    const {
      title,
      hostname,
      url,
      visitTime,
      durationSeconds = 0
    } = req.body;

    await pool.query(
      `INSERT INTO visited_pages
       (title, hostname, url, visit_time, visit_count)
       VALUES ($1,$2,$3,$4,$5)`,
      [
        title,
        hostname,
        url,
        visit_time,
        visit_count
      ]
    );

    res.status(200).json({
      success: true
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

app.get("/history", async (req, res) => {
  try {

    const result = await pool.query(
      `SELECT *
       FROM visited_pages
       ORDER BY visit_time DESC`
    );

    res.json(result.rows);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      error: err.message
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});