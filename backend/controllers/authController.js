const db = require('../models');
const User = db.User; // Mengambil model User
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// --- Pendaftaran Pengguna (Registration) ---
exports.register = async (req, res) => {
    // Diasumsikan req.body berisi: Username, Password, Full_Name, Group_ID
    const { Username, Password, Full_Name, Group_ID } = req.body;

    // 1. Validasi Dasar
    if (!Username || !Password || !Full_Name || !Group_ID) {
        return res.status(400).json({ message: 'Semua field wajib diisi (Username, Password, Full_Name, Group_ID).' });
    }

    try {
        const newUser = await User.create({
            Username,
            Password, 
            Full_Name,
            Group_ID, 
            isAdmin: false
        });

        const userResponse = newUser.toJSON();
        delete userResponse.Password; 

        return res.status(201).json({ 
            message: 'Registrasi berhasil. Silakan login.',
            user: userResponse
        });

    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ message: 'Username sudah terdaftar.' });
        }
        console.error('Error saat registrasi:', error);
        return res.status(500).json({ message: 'Server error.' });
    }
};

exports.login = async (req, res) => {
    const { Username, Password } = req.body;

    try {
        // 1. Cari pengguna berdasarkan Username
        const user = await User.findOne({ where: { Username } });
        if (!user) {
            return res.status(401).json({ message: 'Kredensial tidak valid.' });
        }

        // 2. Bandingkan kata sandi (menggunakan bcrypt)
        const isMatch = await bcrypt.compare(Password, user.Password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Kredensial tidak valid.' });
        }

        // 3. Buat Payload JWT
        const payload = { 
            User_ID: user.User_ID, 
            Username: user.Username, 
            isAdmin: user.isAdmin,
            Group_ID: user.Group_ID // Digunakan untuk pemeriksaan akses RBAC
        };

        // 4. Generate Token (menggunakan kunci rahasia yang kuat dari .env)
        const token = jwt.sign(
            payload, 
            process.env.JWT_SECRET, // Membaca Kunci Rahasia dari environment
            { expiresIn: '1h' } 
        );

        // 5. Kirim Token ke klien
        return res.status(200).json({ 
            message: 'Login berhasil.',
            token,
            user: {
                User_ID: user.User_ID,
                Username: user.Username,
                isAdmin: user.isAdmin,
                Group_ID: user.Group_ID
            }
        });

} catch (error) {
        // --- TAMBAHKAN BARIS INI ---
        console.error('SEVERE LOGIN ERROR:', error); 
        // -------------------------
        return res.status(500).json({ message: 'Server error.' });
    }
};