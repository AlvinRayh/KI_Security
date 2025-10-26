// backend/index.js

const express = require("express");
const cors = require("cors");

require("dotenv").config();

const db = require('./models');

const authRoutes = require('./routes/authRoutes');
const authMiddleware = require('./middleware/authMiddleware');

const app = express();
const port = process.env.PORT || 3001; 

app.use(cors()); 
app.use(express.json()); // Untuk parsing body JSON (penting untuk login/register)
app.use(express.urlencoded({ extended: true })); 

// --- Pengecekan Koneksi Database dengan Sequelize ---
db.sequelize.authenticate()
    .then(() => {
        console.log("PostgreSQL connected successfully using Sequelize.");
        // Opsi: Jalankan migrasi jika belum ada tabel. Namun, sebaiknya jalankan CLI terpisah.
        // db.sequelize.sync({ alter: true }); // TIDAK disarankan untuk fase ini
    })
    .catch(err => {
        console.error("Gagal terhubung ke PostgreSQL. Periksa kredensial Anda:", err);
    });

// --- Rute API Utama ---

// Rute untuk Otentikasi (Register dan Login)
app.use('/api/auth', authRoutes);

// Rute Default
app.get("/api", (req, res) => {
    res.json({ message: "Selamat datang di Secure File Exchange API!" });
});

// Rute yang DILINDUNGI (Protected Route)
// Middleware authMiddleware akan berjalan di sini untuk memverifikasi JWT
app.get('/api/protected/status', authMiddleware, (req, res) => {
    res.json({ 
        message: 'Akses ke sumber daya dilindungi terverifikasi.',
        data: {
            Username: req.user.Username,
            User_ID: req.user.User_ID,
            isAdmin: req.user.isAdmin
        }
    });
});


// --- Menjalankan Server ---
app.listen(port, () => {
    console.log(`Backend server running on http://localhost:${port}`);
});
