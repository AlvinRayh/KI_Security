const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    // Cek jika header tidak ada atau tidak dimulai dengan "Bearer "
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ 
            message: 'Akses ditolak. Token otentikasi tidak ditemukan atau format tidak valid.' 
        });
    }

    // Ekstrak token (ambil string setelah "Bearer ")
    const token = authHeader.split(' ')[1]; 

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // 3. Lampirkan Payload Pengguna ke Objek Request
        // Payload ini (User_ID, isAdmin, Group_ID) akan digunakan di Controller
        // untuk pemeriksaan Otorisasi (RBAC).
        req.user = decoded; 
        
        // 4. Lanjutkan ke Controller atau Middleware berikutnya
        next();
        
    } catch (error) {
        // Tangani jika token tidak valid (misalnya: masa berlaku habis, kunci rahasia salah, diutak-atik)
        console.error("JWT Verification Error:", error.message);
        return res.status(401).json({ 
            message: 'Token tidak valid atau kedaluwarsa. Silakan login kembali.' 
        });
    }
};

module.exports = authMiddleware;
