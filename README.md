# Aplikasi Data Siswa (Fullstack)

Aplikasi manajemen data siswa menggunakan:
- **Frontend**: React + Vite
- **Backend**: Node.js + Express.js
- **Database**: MySQL (`db_siswa`, tabel `siswa`)

## Struktur Proyek
- `backend/` — Server Express.js, koneksi MySQL (`src/config/db.js`), routes, dan controller CRUD.
- `frontend/` — Aplikasi React dengan komponen terpisah (`SiswaForm`, `SiswaTable`) dan API client (`siswaApi.js`).

## Cara Menjalankan

### 1. Jalankan Backend
Pastikan MySQL sudah aktif dan kredensial di `backend/.env` sesuai, lalu jalankan:
```powershell
cd backend
npm run dev
```
Backend berjalan di `http://localhost:5000`.

### 2. Jalankan Frontend
Buka terminal baru:
```powershell
cd frontend
npm run dev
```
Frontend berjalan di `http://localhost:5173`.
