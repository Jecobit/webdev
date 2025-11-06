import express from "express";
import db from "../config/db.js"; // Make sure this path is correct

const router = express.Router();

// ✅ Get all residents
router.get("/", (req, res) => {
  db.query("SELECT * FROM residents", (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ success: false, message: "Database error", error: err });
    }
    res.json({ success: true, data: results });
  });
});

// ✅ Add a new resident
router.post("/", (req, res) => {
  const { name, age, address } = req.body;

  // Simple validation
  if (!name || !age || !address) {
    return res.status(400).json({ success: false, message: "All fields are required" });
  }

  db.query(
    "INSERT INTO residents (name, age, address) VALUES (?, ?, ?)",
    [name, age, address],
    (err, result) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({ success: false, message: "Database error", error: err });
      }
      res.json({ success: true, message: "Resident added successfully", id: result.insertId });
    }
  );
});

export default router;
 