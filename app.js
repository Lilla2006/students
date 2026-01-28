import express from "express";
import db from "./data/db.js";

const PORT = 3030;
const app = express();
app.use(express.json());

app.get("/students/", (req, res) => {
    const clss = req.query.class
    const students = db.prepare('SELECT * FROM students WHERE classes = ?').all(clss)
    res.status(200).json(students)
})

app.listen(PORT, () => {
  console.log("Fut a szerver");
});
