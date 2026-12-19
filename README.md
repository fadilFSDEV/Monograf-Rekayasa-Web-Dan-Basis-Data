# Monograf Rekayasa Web & Basis Data — TokoKarsa POS

Platform belajar mandiri rekayasa web full-stack dan PostgreSQL berbasis studi kasus aplikasi kasir & inventaris (**TokoKarsa POS**). Materi disusun dalam **10 fase (60 sub-modul, Fase 00–09)** mulai dari merakit folder kosong di laptop, menyalakan PostgreSQL lokal, CORS & DOM Events, jaringan HTTP, JavaScript/TypeScript, React, REST API Express, transaksi ACID PostgreSQL, keamanan aplikasi (Auth, RBAC, OWASP), ekosistem modern (Zod, TanStack Query, ORM, Upload S3/R2, Webhook QRIS, Queue), Docker & CI/CD GitHub Actions, hingga arsitektur produksi.

## Fitur Utama

- **60 Sub-Modul Terstruktur (Fase 00–09):** Pembahasan konsep, analogi, tabel teknis, bedah sintaks baris demi baris, serta daftar jebakan umum (*pitfalls*).
- **10 Lab Praktik di Laptop:** Panduan langkah demi langkah merakit proyek nyata `tokokarsa-pos/` dari folder kosong di komputer sendiri, lengkap dengan pohon direktori, perintah terminal & kode siap salin, cara verifikasi, serta solusi error lokal.
- **10 Simulator Interaktif:** Simulasi visual per fase (koneksi 3-proses lokal & DOM, HTTP & layout, Event Loop & TypeScript, siklus render React, middleware REST API, transaksi ACID PostgreSQL, keamanan SQLi/XSS/RBAC, webhook QRIS HMAC & upload S3, investigasi bug, dan audit kode produksi).
- **Latihan & Evaluasi:** Tantangan melengkapi kode, panduan menyusun kode bertahap, serta 80 soal kuis diagnostik.
- **Penyimpanan Lokal:** Progres belajar dan catatan pribadi tersimpan otomatis di `localStorage` browser dengan fitur ekspor/impor cadangan JSON.

## Struktur Proyek

```text
src/
├── components/       # Komponen ruang belajar, praktik laptop, bedah kode, latihan, kuis & simulator
│   └── simulators/   # Simulator visual interaktif Fase 00–09
├── data/             # Data kurikulum Fase 00–09 dan panduan praktik laptop
├── types/            # Definisi tipe data TypeScript
├── utils/            # Kalkulasi skor dan persistensi localStorage
├── views/            # Halaman utama (Beranda, Ruang Modul, Transkrip)
├── App.tsx           # Komponen akar dan navigasi halaman
├── index.css         # Konfigurasi tema dan tipografi Tailwind CSS
└── main.tsx          # Titik masuk aplikasi React
```

## Menjalankan Proyek

Pastikan **Node.js** (v20+) sudah terpasang, lalu jalankan:

```bash
npm install
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`.

## Skrip Tersedia

- `npm run dev` — Menjalankan server pengembangan Vite.
- `npm run typecheck` — Memeriksa tipe TypeScript secara menyeluruh.
- `npm run build` — Memvalidasi tipe dan membangun bundel produksi ke folder `dist/`.
- `npm run preview` — Menjalankan pratinjau hasil build produksi.
