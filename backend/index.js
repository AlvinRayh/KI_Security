const express = require("express");
const cors = require("cors");
const crypto = require("crypto"); // Ini adalah pustaka kriptografi Anda!
const { Pool } = require("pg"); // Ini adalah driver database Anda

const app = express();
const port = process.env.PORT || 3001; // Port untuk backend

// --- Middleware ---
app.use(cors()); // Mengizinkan request dari frontend React Anda
app.use(express.json()); // Mem-parsing body JSON
app.use(express.urlencoded({ extended: true })); // Mem-parsing form data

// --- Koneksi Database ---
const pool = new Pool({
  user: "secure_user", // Ganti dengan user Anda
  host: "localhost",
  database: "secure_file_db", // Ganti dengan database Anda
  password: "password_anda_yang_kuat", // Ganti dengan password Anda
  port: 5432, // Port default Postgres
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
