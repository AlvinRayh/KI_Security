# Secure File Exchange System

Proyek ini adalah implementasi sistem pertukaran file aman berbasis web untuk tugas mata kuliah Keamanan Informasi. Sistem ini menggunakan Node.js (Express) untuk backend, React untuk frontend, dan PostgreSQL untuk database.

Fungsionalitas inti mencakup upload/download file terenkripsi menggunakan algoritma simetris (AES, DES, RC4) dan manajemen pengguna yang aman dengan *password hashing*.

## Teknologi yang Digunakan

* **Frontend:** React
* **Backend:** Node.js, Express.js
* **Database:** PostgreSQL
* **Kriptografi:** Modul `crypto` bawaan Node.js
* **Password Hashing:** `bcrypt`
* **File Handling:** `multer`

## 📋 Prasyarat

Pastikan perangkat Anda telah terinstal perangkat lunak berikut:

* [Node.js](https://nodejs.org/) (v18.x atau lebih baru disarankan)
* [npm](https://www.npmjs.com/) (biasanya terinstal bersama Node.js)
* [PostgreSQL](https://www.postgresql.org/download/) (server database yang sedang berjalan)

## ⚙️ Panduan Instalasi dan Setup

Ikuti langkah-langkah ini untuk menjalankan proyek secara lokal.

# Backend
* cd backend
* npm install
* Buat .env

# Konfigurasi Database PostgreSQL
* DB_USER=secure_user
* DB_HOST=localhost
* DB_DATABASE=secure_file_db
* DB_PASSWORD=password_anda_yang_kuat
* DB_PORT=5432

# Port untuk server backend
PORT=3001

# Frontend
* npx create-react-app frontend
* cd frontend
* npm install axios

### 1. Clone Repositori

```bash
git clone [URL_GITHUB_ANDA_DI_SINI]
cd secure-file-exchange
