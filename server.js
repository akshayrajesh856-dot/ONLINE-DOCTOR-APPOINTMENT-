const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// ===============================
// MySQL Connection
// ===============================
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // add password if you have one
  database: "appointmentDB"
});

db.connect(err => {
  if (err) {
    console.log("❌ MySQL connection error:", err);
    return;
  }
  console.log("✅ MySQL Connected");
});

// ===============================
// ADD APPOINTMENT
// ===============================
app.post("/book", (req, res) => {
  const { patientName, doctorName, date, time } = req.body;

  const sql =
    "INSERT INTO appointments (patientName, doctorName, date, time) VALUES (?, ?, ?, ?)";

  db.query(sql, [patientName, doctorName, date, time], (err) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "DB Error" });
    }
    res.json({ message: "Appointment added successfully" });
  });
});

// ===============================
// VIEW APPOINTMENTS
// ===============================
app.get("/appointments", (req, res) => {
  db.query("SELECT * FROM appointments ORDER BY date, time", (err, result) => {
    if (err) {
      return res.status(500).json([]);
    }
    res.json(result);
  });
});

// ===============================
// DELETE APPOINTMENT
// ===============================
app.delete("/appointments/:id", (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM appointments WHERE id = ?", [id], (err) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Delete failed" });
    }
    res.json({ message: "Appointment deleted successfully" });
  });
});

// ===============================
// START SERVER
// ===============================
app.listen(3000, () => {
  console.log("🚀 Server running at http://localhost:3000");
});
