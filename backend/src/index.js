import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

import residentsRoutes from "./routes/residents.js";
import authRoutes from "./routes/auth.js";

dotenv.config();

const app = express(); // <-- declare app first
app.use(cors());
app.use(express.json());

// Serve uploaded files
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// Routes
app.use("/api/auth", authRoutes); // ✅ now app exists
app.use("/api/residents", residentsRoutes);

// Root route
app.get("/", (req, res) => res.send("API is running"));

// 404 handler
app.use((req, res) => res.status(404).json({ message: "Route not found" }));

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
