const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const initializeDatabase = require("./db");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

let db;


initializeDatabase()
  .then(pool => {
    db = pool;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error("Failed to start server:", err);
    process.exit(1);
  });



app.post("/students", async (req, res) => {
  const { name, email, age } = req.body;

  if (!name || !email || !age) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    await db.query(
      "INSERT INTO students (name, email, age) VALUES (?, ?, ?)",
      [name, email, Number(age)]
    );
    res.status(201).json({ message: "Student added successfully" });
  } catch (err) {
    console.error("Insert Error:", err);
    res.status(500).json({ error: err.message });
  }
});



app.get("/students", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM students ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    console.error("Fetch Error:", err);
    res.status(500).json({ error: err.message });
  }
});



app.put("/students/:id", async (req, res) => {
  const { name, email, age } = req.body;
  const id = req.params.id;

  try {
    await db.query(
      "UPDATE students SET name=?, email=?, age=? WHERE id=?",
      [name, email, Number(age), id]
    );
    res.json({ message: "Student updated successfully" });
  } catch (err) {
    console.error("Update Error:", err);
    res.status(500).json({ error: err.message });
  }
});



app.delete("/students/:id", async (req, res) => {
  const id = req.params.id;

  try {
    await db.query("DELETE FROM students WHERE id=?", [id]);
    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    console.error("Delete Error:", err);
    res.status(500).json({ error: err.message });
  }
});