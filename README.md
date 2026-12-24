# Monograf Rekayasa Web & Basis Data — TokoKarsa POS

Platform belajar mandiri rekayasa web full-stack dan PostgreSQL berbasis studi kasus aplikasi kasir & inventaris (**TokoKarsa POS**). Proyek ini sedang berada dalam tahap transisi menuju kurikulum baru **dari nol sampai produksi**.

## Peta Kurikulum Baru (6 Blok, 24 Fase)

Target akhir kurikulum disusun dalam **6 blok (Blok A–F) / 24 fase (`F00`–`F23`, ±150 sub-modul, ±425 jam belajar)** untuk pemula total. Saat ini aplikasi menyajikan **24 fase (69 sub-modul aktif)**: Fase 05 sudah ditulis penuh sesuai kurikulum baru, 10 fase memuat materi pindahan dari kurikulum lama, 11 fase berstatus materi awal/sebagian, dan 2 fase masih berupa placeholder *"Segera hadir"* (`F00` dan `F06`) menunggu penulisan bertahap.

| Blok | Nama Blok | Target Fase | Fokus Utama |
|---|---|---|---|
| **A** | Fondasi | `F00–F01` | Orientasi, komputer, VS Code, terminal, cara kerja internet & browser |
| **B** | Frontend Dasar | `F02–F08` | HTML, CSS, layout responsif, logika JavaScript dari nol, DOM, Git & deploy pertama |
| **C** | Frontend Modern | `F09–F12` | JavaScript modern & async, TypeScript, React dasar hingga lanjutan |
| **D** | Backend & Database | `F13–F17` | HTTP mendalam, Node.js/Express, SQL & PostgreSQL, full-stack pertama, autentikasi & keamanan |
| **E** | Produksi | `F18–F21` | Tooling industri (Zod, TanStack Query, ORM, S3), fitur bisnis toko, testing & operasional produksi |
| **F** | Capstone & Karier | `F22–F23` | Bekerja bersama AI secara terkendali, capstone TokoKarsa POS, portofolio & langkah karier |

Rincian peta materi, tabel pemetaan materi lama → baru, daftar tugas teknis, dan log pengerjaan tersedia di dokumen induk [`docs/ROADMAP-KURIKULUM-DARI-NOL.md`](./docs/ROADMAP-KURIKULUM-DARI-NOL.md).

## Fitur Utama

- **Beranda & Transkrip per Blok (A–F):** Daftar fase dan rekap nilai dikelompokkan ke dalam 6 blok lengkap dengan ringkasan progres, kartu navigasi cepat antar blok, dan skor rata-rata per blok.
- **Lazy Loading per Fase & Simulator Opsional:** Setiap modul fase dan simulator dimuat secara dinamis (`import()`) saat dibuka agar aplikasi tetap ringan.
- **Latihan JavaScript per Sub-Modul:** Dukungan daftar latihan bertingkat (`PracticeExercise`) dengan sandbox Web Worker (`codeSandbox.ts`), pemeriksaan output `console.log`, petunjuk bertahap, serta kunci solusi sampai beberapa kali mencoba.
- **Lab Praktik di Laptop:** Panduan langkah demi langkah merakit proyek nyata `tokokarsa-pos/` dari folder kosong di komputer sendiri, lengkap dengan pohon direktori, perintah terminal & kode siap salin, cara verifikasi, serta solusi error lokal.
- **Simulator Interaktif & Evaluasi:** Simulasi visual per fase, tantangan melengkapi kode, misi menyusun kode dari nol, dan kuis diagnostik.
- **Penyimpanan Lokal & Migrasi Progres:** Progres belajar, latihan, dan catatan pribadi tersimpan otomatis di `localStorage` dengan migrasi versi otomatis (`legacyIdMap.ts`) serta fitur ekspor/impor cadangan JSON.

## Struktur Proyek

```text
docs/
└── ROADMAP-KURIKULUM-DARI-NOL.md   # Dokumen induk roadmap 24 fase & log sesi
src/
├── components/                     # Ruang belajar, praktik laptop, latihan, kuis & simulator
│   ├── SubmoduleExercises.tsx      # Panel latihan JS per sub-modul
│   └── simulators/                 # Simulator visual interaktif opsional per fase
├── data/
│   ├── curriculum.ts               # Metadata blok/fase ringan & loader dinamis (lazy load)
│   ├── legacyIdMap.ts              # Peta migrasi ID materi lama (10 fase) ke baru (24 fase)
│   ├── phases/                     # File materi aktif 24 fase (f00.ts … f23.ts & draftPlaceholder.ts)
│   ├── phase0.ts … phase9.ts       # Arsip referensi materi lama (dipertahankan sampai review selesai)
│   └── handsOnLabs.ts              # Panduan praktik di laptop (dimuat lazy)
├── types/                          # Definisi tipe data TypeScript
├── utils/
│   ├── codeSandbox.ts              # Runner JS Web Worker & pembanding output latihan
│   ├── curriculumIds.ts            # Helper format & validasi ID kurikulum lama/baru
│   ├── storage.ts                  # Kalkulasi skor, progres blok, migrasi & localStorage
│   └── theme.ts                    # Preferensi tema tampilan
├── views/                          # Beranda, Ruang Modul, dan Transkrip (Progres)
├── App.tsx                         # Komponen akar dan navigasi halaman
├── index.css                       # Konfigurasi tema dan tipografi Tailwind CSS
└── main.tsx                        # Titik masuk aplikasi React
tests/
└── curriculum-and-storage.test.ts  # Tes otomatis kurikulum, keunikan ID, migrasi & runner latihan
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
- `npm test` — Menjalankan tes otomatis kurikulum, ID, migrasi progres, blok, dan latihan.
- `npm run build` — Memvalidasi tipe dan membangun bundel produksi ke folder `dist/`.
- `npm run preview` — Menjalankan pratinjau hasil build produksi.
