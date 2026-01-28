import express from "express";
import db from "./data/db.js";

const PORT = 3030;
const app = express();
app.use(express.json());

app.get("/students/", (req, res) => {
  const clss = req.query.class;
  const students = db
    .prepare("SELECT * FROM students WHERE classes = ?")
    .all(clss);
  res.status(200).json(students);
});

app.get("/students/:id", (req, res) => {
  const id = req.params.id;
  if (!id) {
    res.status(404).json({ message: "Student not found" });
  }
  const studentId = db.prepare("SELECT * FROM students WHERE id = ?").get(id);
  res.status(200).json(studentId);
});

app.get("/subjects", (req, res) => {
  const subjects = db.prepare("SELECT * FROM subjetcs").all();
  res.status(200).json(subjects);
});

app.post("/courses", (req, res) => {
  const { firstname, lastname, clss, subject } = req.body;
  if (!firstname || !lastname || !clss || !subject) {
    res.status(400).json({ message: "Missing data" });
  }
  const courses = db.prepare("INSERT INTO classmembers ");
});

app.listen(PORT, () => {
  console.log("Fut a szerver");
});
