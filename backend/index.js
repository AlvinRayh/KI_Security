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

const db = require('./models');
db.sequelize.authenticate()
    .then(() => {
        console.log("PostgreSQL connected successfully using Sequelize.");
    })
    .catch(err => {
        // Jika Anda menjalankan server (npm start), apakah Anda melihat error di console?
        console.error("Gagal terhubung ke PostgreSQL. Periksa kredensial Anda:", err);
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
