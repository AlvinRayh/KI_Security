const express = require("express");
const cors = require("cors");
const crypto = require("crypto"); // Ini adalah pustaka kriptografi Anda!
const { Pool } = require("pg"); // Ini adalah driver database Anda

require("dotenv").config();

const app = express();
const port = process.env.PORT || 3001; // Port untuk backend

// --- Middleware ---
app.use(cors()); // Mengizinkan request dari frontend React Anda
app.use(express.json()); // Mem-parsing body JSON
app.use(express.urlencoded({ extended: true })); // Mem-parsing form data

// --- Koneksi Database ---
const pool = new Pool({
  user: process.env.DB_USER, // Membaca dari .env
  host: process.env.DB_HOST, // Membaca dari .env
  database: process.env.DB_DATABASE, // Membaca dari .env
  password: process.env.DB_PASSWORD, // Membaca dari .env
  port: process.env.DB_PORT, // Membaca dari .env
});

pool.connect((err, client, release) => {
  if (err) {
    return console.error("Error acquiring client", err.stack);
  }
  console.log("Successfully connected to PostgreSQL database!");
  release();
});

// --- Routes/Endpoint Awal ---
app.get("/api", (req, res) => {
  res.json({ message: "Selamat datang di Secure File Exchange API!" });
});

// TODO: Tambahkan endpoint untuk register, login, upload, download, dll. di sini

// --- Menjalankan Server ---
app.listen(port, () => {
  console.log(`Backend server running on http://localhost:${port}`);
});
