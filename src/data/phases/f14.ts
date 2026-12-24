import type { RawPhaseModule } from '../../types';
import {
  createDraftChallenge,
  createDraftHandsOnLab,
  createDraftQuiz,
  createDraftScratchMission,
} from './draftPlaceholder';

const TITLE = "SQL & PostgreSQL dari Nol";

export const PHASE_F14: RawPhaseModule = {
  id: 14,
  blockId: "D",
  status: 'partial',
  layer: "Blok D · Backend & Database",
  title: TITLE,
  shortTitle: "SQL & PostgreSQL",
  subtitle: "Basis data relasional, ERD, DDL, CRUD SQL, agregasi, JOIN, constraints, dan normalisasi. Saat ini berisi materi awal hasil pemindahan dari kurikulum lama.",
  estimatedMinutes: 1320,
  posMilestone: "Skema database TokoKarsa + 20 query laporan penjualan",
  objectives: [
    "Materi awal hasil pemindahan sudah tersedia. Sub-modul baru, latihan kode, praktik laptop, dan kuis lengkap akan dilengkapi pada sesi S18.",
  ],
  submodules: [
  {
    "id": "f14-m1",
    "code": "14.1",
    "title": "Relasional SQL vs NoSQL & Pemodelan ERD TokoKarsa (1:N & M:N)",
    "summary": "Mengapa sistem kasir, inventaris, dan keuangan wajib memakai PostgreSQL, serta cara menerjemahkan realitas toko ke entitas dan relasi tanpa kesalahan desain.",
    "estimatedMinutes": 25,
    "paragraphs": [
      "Salah satu keputusan arsitektur paling mahal yang sulit diubah di tengah jalan adalah pemilihan dan pemodelan database. Database NoSQL dokumen (seperti MongoDB/Firestore) sangat fleksibel untuk prototipe cepat, katalog konten tak terstruktur, atau feed aktivitas sosial. Namun, begitu aplikasi Anda menyentuh data yang saling terkait ketat dan menuntut akurasi mutlak—seperti transaksi kasir, saldo stok gudang, akuntansi, reservasi tiket, atau ERP—database relasional seperti PostgreSQL adalah standar emas industri.",
      "Mengapa PostgreSQL unggul untuk TokoKarsa POS? Karena PostgreSQL menegakkan integritas data langsung di tingkat mesin database (bukan hanya mengandalkan disiplin kode aplikasi): tipe kolom ketat, relasi Foreign Key (tidak mungkin ada detail struk yang menunjuk ke produk fiktif), aturan CHECK (stok mustahil turun di bawah nol bahkan jika kode backend sedang bug!), serta transaksi ACID multi-tabel yang tangguh menghadapi ratusan kasir serentak.",
      "Dalam pemodelan ERD (Entity-Relationship Diagram), pahami 3 jenis kardinalitas relasi: (1) One-to-One (1:1) — misal satu karyawan punya satu profil pajak; (2) One-to-Many (1:N) — satu kasir (users) memproses banyak transaksi (orders), di mana Foreign Key cashier_id selalu diletakkan di sisi \"Banyak\" (orders); (3) Many-to-Many (M:N) — satu transaksi (orders) berisi banyak produk (products), DAN satu produk muncul di banyak transaksi. Di SQL, relasi M:N WAJIB dipecah memakai Tabel Perantara (Junction Table) bernama order_items!",
      "Tabel perantara order_items bukan sekadar jembatan ID; ia menyimpan atribut penting milik pertemuan antara struk dan produk tersebut: berapa jumlah yang dibeli (qty) dan berapa harga satuan pada saat transaksi terjadi (unit_price)."
    ],
    "analogy": "Bayangkan database relasional seperti lemari arsip bank dengan nomor referensi silang resmi dan brankas terkunci. Anda tidak boleh menulis nama barang sembarangan di kertas struk—kode barang harus cocok dengan buku induk gudang, dan setiap perubahan stok wajib tercatat sepasang dengan bukti struknya.",
    "table": {
      "caption": "Peta Entitas & Relasi ERD Inti TokoKarsa POS",
      "headers": [
        "Tabel",
        "Peran Bisnis",
        "Relasi Utama",
        "Kolom Kunci"
      ],
      "rows": [
        [
          "users",
          "Akun kasir, staf gudang & owner",
          "1:N ke orders",
          "id (PK), email (UNIQUE), role"
        ],
        [
          "products",
          "Master katalog & saldo stok saat ini",
          "1:N ke order_items & stock_movements",
          "id (PK), sku (UNIQUE), price, stock"
        ],
        [
          "orders",
          "Header struk transaksi per pembayaran",
          "N:1 ke users, 1:N ke order_items",
          "id (PK), invoice_number, cashier_user_id (FK), total_amount"
        ],
        [
          "order_items",
          "Junction table rincian barang per struk",
          "N:1 ke orders, N:1 ke products",
          "id (PK), order_id (FK), product_id (FK), qty, unit_price"
        ],
        [
          "stock_movements",
          "Buku besar audit setiap naik/turun stok",
          "N:1 ke products & users",
          "id (PK), product_id (FK), delta_qty, reason, created_at"
        ]
      ]
    },
    "dissectedCode": {
      "title": "Bedah Relasi One-to-Many & Junction Table Many-to-Many",
      "language": "sql",
      "caption": "Perhatikan bagaimana relasi M:N antara orders dan products dipecah menjadi tabel order_items yang membawa qty dan snapshot harga.",
      "lines": [
        {
          "code": "-- Relasi 1:N — Satu user (kasir) dapat melayani banyak transaksi (orders)",
          "syntaxFocus": "Komentar dokumentasi ERD",
          "explanation": "Dalam relasi 1:N, kolom Foreign Key selalu ditempatkan di tabel sisi \"Many\" (orders).",
          "whyUsed": "Satu baris di orders cukup menyimpan satu cashier_id, menghindari penyimpanan daftar ID dalam array."
        },
        {
          "code": "CREATE TABLE orders (",
          "syntaxFocus": "Entitas Header Transaksi",
          "explanation": "Membuat tabel induk yang menyimpan ringkasan setiap struk transaksi toko.",
          "whyUsed": "Memisahkan metadata struk (tanggal, kasir, total) dari daftar rincian barangnya."
        },
        {
          "code": "  id SERIAL PRIMARY KEY,",
          "syntaxFocus": "SERIAL PRIMARY KEY",
          "explanation": "Penghitung otomatis 32-bit yang selaras dengan driver pg Node.js (dikembalikan langsung sebagai number JavaScript).",
          "whyUsed": "Di Lab TokoKarsa kita memakai SERIAL (hingga 2,14 miliar baris) agar pg tidak mengembalikannya sebagai string; untuk skala miliaran+ baris gunakan BIGSERIAL."
        },
        {
          "code": "  cashier_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE RESTRICT,",
          "syntaxFocus": "REFERENCES users(id) ON DELETE RESTRICT",
          "explanation": "Menghubungkan transaksi ke kasir dan MELARANG penghapusan akun kasir jika sudah punya riwayat struk.",
          "whyUsed": "Menjaga integritas audit keuangan: riwayat transaksi tidak boleh kehilangan jejak siapa kasirnya."
        },
        {
          "code": "  total_amount INTEGER NOT NULL CHECK (total_amount >= 0),",
          "syntaxFocus": "INTEGER untuk Rupiah + CHECK",
          "explanation": "Menyimpan total belanja sebagai bilangan bulat rupiah (BUKAN FLOAT!) dan melarang angka negatif.",
          "whyUsed": "Menghindari bug pembulatan floating-point (0.1 + 0.2 = 0.30000000000000004) pada uang."
        },
        {
          "code": "  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()",
          "syntaxFocus": "TIMESTAMPTZ DEFAULT NOW()",
          "explanation": "Menyimpan stempel waktu lengkap beserta zona waktu (disimpan dalam UTC secara internal).",
          "whyUsed": "Menghindari kekacauan laporan penjualan lintas zona waktu WIB/WITA/WIT atau server cloud UTC."
        },
        {
          "code": ");",
          "syntaxFocus": "Penutup tabel orders",
          "explanation": "Menyelesaikan definisi header transaksi.",
          "whyUsed": "Siap direferensikan oleh tabel anak order_items."
        },
        {
          "code": "-- Junction Table M:N — Memecah hubungan orders <-> products",
          "syntaxFocus": "Tabel Perantara (Junction Table)",
          "explanation": "Menghubungkan satu struk dengan banyak produk sekaligus menyimpan kuantitas dan harga saat beli.",
          "whyUsed": "Mustahil menyimpan banyak produk dalam satu kolom orders secara bersih tanpa melanggar 1NF."
        },
        {
          "code": "CREATE TABLE order_items (",
          "syntaxFocus": "Entitas Rincian Struk",
          "explanation": "Setiap baris di tabel ini merepresentasikan satu baris item pada struk belanja.",
          "whyUsed": "Memudahkan analitik produk terlaris dengan query GROUP BY product_id."
        },
        {
          "code": "  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,",
          "syntaxFocus": "ON DELETE CASCADE",
          "explanation": "Mengaitkan baris item ke header struk; jika header struk draft dihapus, baris itemnya otomatis ikut bersih.",
          "whyUsed": "Mencegah terjadinya baris yatim (orphan rows) di tabel order_items."
        },
        {
          "code": "  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE RESTRICT,",
          "syntaxFocus": "ON DELETE RESTRICT pada produk",
          "explanation": "Melarang penghapusan keras (hard delete) produk yang sudah pernah terjual; gunakan soft delete is_active = false.",
          "whyUsed": "Melindungi histori laporan omzet tahun lalu agar tidak rusak saat produk berhenti dijual."
        },
        {
          "code": "  qty INTEGER NOT NULL CHECK (qty > 0),",
          "syntaxFocus": "CHECK (qty > 0)",
          "explanation": "Benteng pertahanan terakhir di level database untuk menolak kuantitas 0 atau negatif.",
          "whyUsed": "Sekalipun ada bug di backend Node.js, PostgreSQL tetap menolak menyimpan qty = -5."
        },
        {
          "code": "  unit_price INTEGER NOT NULL CHECK (unit_price >= 0),",
          "syntaxFocus": "Snapshot Harga Saat Transaksi",
          "explanation": "Merekam salinan harga produk persis pada detik penjualan terjadi.",
          "whyUsed": "Jika bulan depan harga Kopi naik dari Rp28.000 menjadi Rp32.000, laporan omzet bulan lalu tidak ikut berubah!"
        },
        {
          "code": "  PRIMARY KEY (order_id, product_id)",
          "syntaxFocus": "Composite Primary Key",
          "explanation": "Menggabungkan order_id + product_id sebagai kunci primer agar satu SKU tidak tercatat dobel di struk yang sama.",
          "whyUsed": "Otomatis membuat Index gabungan dan menjaga kebersihan baris struk."
        },
        {
          "code": ");",
          "syntaxFocus": "Penutup tabel order_items",
          "explanation": "Menyelesaikan struktur relasional inti kasir TokoKarsa.",
          "whyUsed": "Struktur ini siap melayani jutaan transaksi secara akurat."
        }
      ]
    },
    "pitfalls": [
      {
        "title": "Menyimpan daftar barang belanjaan sebagai teks koma atau JSON mentah di tabel orders",
        "mistake": "Menulis kolom items_text = \"KOPI:2,GULA:1\" membuat Anda tidak bisa memasang Foreign Key, tidak bisa melarang hapus produk terpakai, dan sangat lambat saat menghitung produk terlaris.",
        "industryFix": "Pecah relasi M:N menjadi tabel relasional order_items dengan Foreign Key eksplisit."
      }
    ]
  },
  {
    "id": "f14-m2",
    "code": "14.2",
    "title": "Menyalakan PostgreSQL Lokal (Windows Native / Docker) & Arsitektur DATABASE_URL",
    "summary": "Memahami mengapa npm install pg saja belum memasang mesin database, dua cara menghidupkan PostgreSQL 16 di laptop (Installer Windows hemat RAM vs Docker), prinsip user khusus Least Privilege, dan anatomi DATABASE_URL.",
    "estimatedMinutes": 26,
    "architectureBlueprint": {
      "whatWeBuild": "Mesin server PostgreSQL 16 aktif di port TCP `5432`, lengkap dengan user khusus aplikasi (`tokokarsa`) dan ruang database terisolasi (`tokokarsa_dev`).",
      "whyArchitecturally": "Paket `pg` di Node.js hanyalah \"kabel telepon\" (driver), bukan mesin gudang datanya! Selain itu, standar keamanan industri (Least Privilege) melarang aplikasi memakai akun admin utama `postgres` secara langsung—kita wajib membuat user khusus `tokokarsa` yang hanya menguasai database `tokokarsa_dev`.",
      "componentsNeeded": [
        {
          "component": "Servis PostgreSQL 16 (:5432)",
          "purpose": "Mesin database latar belakang (bisa diinstal ringan via winget Windows atau kontainer Docker)."
        },
        {
          "component": "User Khusus: tokokarsa",
          "purpose": "Akun terbatas khusus backend Express agar proyek lain di laptop/server tetap aman."
        },
        {
          "component": "Database: tokokarsa_dev",
          "purpose": "Ruang katalog terpisah untuk menyimpan tabel products, orders, dan users proyek ini."
        },
        {
          "component": "Kalimat Kunci DATABASE_URL",
          "purpose": "Alamat standar postgresql://tokokarsa:rahasia_lokal@localhost:5432/tokokarsa_dev untuk server/.env."
        }
      ]
    },
    "windowsPowerShellNote": "Belum punya Docker Desktop di Windows? Tidak perlu pasang Docker yang berat di RAM! Cukup jalankan \"winget install -e --id PostgreSQL.PostgreSQL.16\", cek servis dengan \"Get-Service *postgres*\" & \"Test-NetConnection -ComputerName localhost -Port 5432\", lalu masuk via \"& 'C:\\Program Files\\PostgreSQL\\16\\bin\\psql.exe' -U postgres -h localhost -p 5432\" untuk menjalankan CREATE USER tokokarsa dan CREATE DATABASE tokokarsa_dev OWNER tokokarsa. (Saat mengetik password di psql, huruf memang sengaja tidak tampil di layar—tetap ketik lalu tekan Enter!).",
    "paragraphs": [
      "Kesalahpahaman paling umum saat pertama kali belajar backend adalah mengira perintah `npm install pg` sudah menginstal database. Padahal paket `pg` hanyalah **kabel penghubung (driver)** di sisi Node.js, sementara **mesin server PostgreSQL 16** adalah program terpisah yang harus hidup sendiri di laptop Anda pada **Port `5432`**. Ada dua jalur resmi yang bisa Anda pilih cukup salah satu: **(1) Jalur Windows Native (Hemat RAM, Tanpa Docker)** lewat `winget install -e --id PostgreSQL.PostgreSQL.16` yang langsung menjalankan servis Windows `postgresql-x64-16` + aplikasi visual pgAdmin 4; atau **(2) Jalur Docker Compose** lewat satu file `docker-compose.yml` bagi yang sudah memakai Docker Desktop.",
      "Secara arsitektur keamanan (*Least Privilege*), aplikasi web tidak boleh masuk memakai akun superuser bawaan `postgres`. Jika Anda menggunakan jalur Windows Native, masuklah sekali sebagai admin `postgres` lewat `psql.exe`, lalu jalankan perintah SQL: `CREATE USER tokokarsa WITH PASSWORD 'rahasia_lokal';` diikuti `CREATE DATABASE tokokarsa_dev OWNER tokokarsa;`. (Pada jalur Docker Compose, ketiga variabel `POSTGRES_USER`, `POSTGRES_PASSWORD`, dan `POSTGRES_DB` otomatis membuatkan user dan database tersebut saat pertama kali menyala).",
      "Setelah mesin menyala di `localhost:5432`, server Express membutuhkan satu baris alamat kunci bernama **Connection String (`DATABASE_URL`)**: `postgresql://tokokarsa:rahasia_lokal@localhost:5432/tokokarsa_dev`. Pahami 4 potongannya: `postgresql://` (protokol), `tokokarsa:rahasia_lokal` (user & password), `@localhost:5432` (mesin lokal & port TCP), serta `/tokokarsa_dev` (nama database). Sebelum menulis satu baris pun kode Node.js, selalu uji kunci tersebut langsung dari terminal (`psql \"postgresql://tokokarsa:rahasia_lokal@localhost:5432/tokokarsa_dev\"`) atau klik **Test Connection** di panel Database IntelliJ / DBeaver / pgAdmin sampai centang hijau!",
      "**Catatan Tahap Awal:** Pada Fase 00, Anda belum perlu memahami seluruh rincian `docker-compose.yml` atau sintaks `CREATE USER`. Target utamanya adalah memastikan layanan PostgreSQL aktif pada port `5432`. Perancangan tabel, relasi, dan kueri SQL akan dibahas secara bertahap pada Fase 05."
    ],
    "table": {
      "caption": "Bedah Anatomi Connection String DATABASE_URL",
      "headers": [
        "Potongan URL",
        "Contoh Nilai Lokal",
        "Arti Teknis",
        "Error Jika Salah"
      ],
      "rows": [
        [
          "Protokol",
          "postgresql://",
          "Menentukan skema driver PostgreSQL",
          "Invalid connection string"
        ],
        [
          "User : Password",
          "tokokarsa:rahasia_lokal",
          "Kredensial autentikasi database",
          "error: password authentication failed"
        ],
        [
          "Host : Port",
          "@localhost:5432",
          "Alamat IP mesin lokal & port TCP Postgres",
          "connect ECONNREFUSED 127.0.0.1:5432"
        ],
        [
          "Nama Database",
          "/tokokarsa_dev",
          "Ruang katalog tabel spesifik proyek ini",
          "error: database \"tokokarsa_dev\" does not exist"
        ]
      ]
    },
    "dissectedCode": {
      "title": "Bedah File docker-compose.yml PostgreSQL 16 Lokal Anti-Hilang Data",
      "language": "yaml",
      "caption": "Simpan file ini di akar folder tokokarsa-pos/, lalu cukup jalankan \"docker compose up -d\" untuk menyalakan database.",
      "lines": [
        {
          "code": "services:",
          "syntaxFocus": "Blok Layanan Docker Compose",
          "explanation": "Mendefinisikan daftar kontainer pendukung yang dibutuhkan proyek saat pengembangan lokal.",
          "whyUsed": "Satu perintah menghidupkan seluruh infrastruktur lokal secara konsisten di laptop siapa pun."
        },
        {
          "code": "  postgres:",
          "syntaxFocus": "Nama Layanan Database",
          "explanation": "Mendeklarasikan layanan mesin database relasional untuk TokoKarsa POS.",
          "whyUsed": "Memudahkan pemantauan log database lewat perintah docker compose logs -f postgres."
        },
        {
          "code": "    image: postgres:16-alpine",
          "syntaxFocus": "Official Image PostgreSQL 16 Alpine",
          "explanation": "Menggunakan rilis resmi PostgreSQL versi 16 berbasis Linux Alpine yang ringan (~80MB).",
          "whyUsed": "Mengunci versi mayor (16) agar perilaku SQL lokal sama persis dengan Managed PostgreSQL di cloud."
        },
        {
          "code": "    container_name: tokokarsa-db",
          "syntaxFocus": "Identitas Kontainer Tetap",
          "explanation": "Memberi nama kontainer yang mudah diingat saat ingin masuk ke shell psql.",
          "whyUsed": "Memudahkan perintah docker exec -it tokokarsa-db psql -U tokokarsa -d tokokarsa_dev."
        },
        {
          "code": "    ports:\n      - \"5432:5432\"",
          "syntaxFocus": "Port Forwarding (Host:Container)",
          "explanation": "Meneruskan port 5432 di laptop Anda ke port 5432 di dalam kontainer PostgreSQL.",
          "whyUsed": "Agar server Express di laptop dan aplikasi DBeaver/DataGrip bisa terhubung ke localhost:5432."
        },
        {
          "code": "    environment:\n      POSTGRES_USER: tokokarsa\n      POSTGRES_PASSWORD: rahasia_lokal\n      POSTGRES_DB: tokokarsa_dev",
          "syntaxFocus": "Inisialisasi User, Password & Database Otomatis",
          "explanation": "Saat pertama kali menyala, image Postgres otomatis membuat akun user dan database kosong sesuai variabel ini.",
          "whyUsed": "Cocok 100% dengan DATABASE_URL=postgresql://tokokarsa:rahasia_lokal@localhost:5432/tokokarsa_dev."
        },
        {
          "code": "    volumes:\n      - pgdata:/var/lib/postgresql/data\nvolumes:\n  pgdata:",
          "syntaxFocus": "Named Volume Persisten",
          "explanation": "Menyimpan data tabel di volume khusus di luar siklus hidup kontainer sementara.",
          "whyUsed": "Walaupun laptop direstart atau kontainer dimatikan (docker compose stop), seluruh data produk & transaksi TIDAK HILANG!"
        }
      ]
    },
    "pitfalls": [
      {
        "title": "Port 5432 bentrok karena sudah ada PostgreSQL lain yang jalan di Windows",
        "mistake": "Menjalankan docker compose up -d padahal service PostgreSQL bawaan Windows sudah memakai port 5432, memicu error bind: address already in use.",
        "industryFix": "Gunakan salah satu saja (hentikan service lokal Windows), atau ubah pemetaan port Docker menjadi \"5433:5432\" lalu sesuaikan DATABASE_URL ke localhost:5433."
      }
    ]
  },
  {
    "id": "f14-m3",
    "code": "14.3",
    "title": "DDL PostgreSQL: Tipe Data Tepat, Constraints & Soft Delete",
    "summary": "Mengapa uang haram memakai FLOAT, perbedaan TIMESTAMP vs TIMESTAMPTZ, kekuatan CHECK/UNIQUE/NOT NULL sebagai benteng terakhir data, dan pola Soft Delete.",
    "estimatedMinutes": 25,
    "paragraphs": [
      "Memilih tipe data SQL yang tepat bukan soal estetika, melainkan soal keakuratan dan kecepatan. Aturan emas untuk uang di PostgreSQL: JANGAN PERNAH memakai FLOAT, REAL, atau DOUBLE PRECISION! Tipe floating-point biner tidak dapat merepresentasikan pecahan desimal secara eksak (0.1 + 0.2 !== 0.3), yang akan menyebabkan selisih receh pada laporan kas toko. Untuk Rupiah (tanpa sen), gunakan INTEGER atau BIGINT. Untuk mata uang berdesimal (USD/EUR), gunakan NUMERIC(12, 2) atau simpan dalam satuan terkecil (sen) sebagai BIGINT.",
      "Untuk waktu, pakai `TIMESTAMPTZ` (`timestamp with time zone`), bukan `TIMESTAMP` biasa. `TIMESTAMPTZ` menyimpan waktu dalam UTC lalu menampilkannya sesuai zona waktu lokal — penting kalau server ada di Singapura (UTC+0) sedangkan toko buka di Jakarta (WIB/UTC+7). Untuk teks, di PostgreSQL `TEXT` tidak lebih lambat dari `VARCHAR(255)`; kalau mau membatasi panjang, cukup tambah `CHECK (char_length(name) <= 150)`.",
      "Database Constraints (NOT NULL, UNIQUE, CHECK, FOREIGN KEY) adalah sabuk pengaman terakhir yang TIDAK BISA ditembus oleh bug backend, skrip migrasi manual, maupun kode buatan AI yang ceroboh. Memasang CHECK (stock >= 0) di tabel products berarti mustahil secara matematis saldo stok di database menjadi -1!",
      "Di aplikasi bisnis nyata, kita jarang menghapus data master (produk, pelanggan, kasir) memakai DELETE FROM products karena akan memutus referensi riwayat struk masa lalu. Standar industri adalah Soft Delete: tambahkan kolom is_active BOOLEAN NOT NULL DEFAULT TRUE (atau deleted_at TIMESTAMPTZ NULL) sehingga produk nonaktif hilang dari layar kasir baru, tetapi tetap utuh terbaca di laporan akuntansi tahun lalu."
    ],
    "table": {
      "caption": "Panduan Pemilihan Tipe Data PostgreSQL Standar Produksi",
      "headers": [
        "Jenis Data",
        "Tipe Salah (Hindari)",
        "Tipe Benar (PostgreSQL)",
        "Alasan Teknis"
      ],
      "rows": [
        [
          "Harga Rupiah / Saldo",
          "FLOAT / DOUBLE",
          "INTEGER / BIGINT / NUMERIC(12,2)",
          "Presisi eksak, bebas error pembulatan biner"
        ],
        [
          "Waktu Transaksi",
          "VARCHAR / TIMESTAMP",
          "TIMESTAMPTZ",
          "Aman lintas zona waktu server UTC vs toko lokal"
        ],
        [
          "ID Auto-Increment",
          "SERIAL (32-bit)",
          "BIGSERIAL / GENERATED ALWAYS AS IDENTITY",
          "Tidak mudah mentok batas 2,1 miliar baris"
        ],
        [
          "Status Terbatas",
          "Bebas tanpa batas",
          "TEXT + CHECK (status IN (...))",
          "Lebih fleksibel dimigrasi daripada Postgres ENUM"
        ],
        [
          "Kode Unik SKU",
          "TEXT tanpa constraint",
          "TEXT NOT NULL UNIQUE",
          "Mencegah SKU kembar & otomatis menciptakan B-Tree Index"
        ]
      ]
    },
    "dissectedCode": {
      "title": "Bedah Tabel Master products dengan Constraint Lengkap",
      "language": "sql",
      "caption": "Setiap constraint pada kolom ini melindungi toko dari data korup bahkan sebelum baris disimpan ke disk.",
      "lines": [
        {
          "code": "CREATE TABLE products (",
          "syntaxFocus": "DDL CREATE TABLE",
          "explanation": "Mendefinisikan skema fisik tabel katalog dan inventaris barang TokoKarsa.",
          "whyUsed": "Menjadi sumber kebenaran harga dan ketersediaan stok seluruh sistem."
        },
        {
          "code": "  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,",
          "syntaxFocus": "GENERATED ALWAYS AS IDENTITY",
          "explanation": "Sintaks standar SQL modern di PostgreSQL 10+ (pengganti BIGSERIAL) yang mencegah penyisipan ID manual sembarangan.",
          "whyUsed": "Lebih sesuai standar ANSI SQL dan mencegah konflik urutan sequence."
        },
        {
          "code": "  sku TEXT NOT NULL UNIQUE CHECK (char_length(trim(sku)) >= 3),",
          "syntaxFocus": "NOT NULL + UNIQUE + CHECK",
          "explanation": "Memastikan SKU selalu ada, tidak boleh kembar antar-produk, dan minimal 3 karakter non-spasi.",
          "whyUsed": "UNIQUE juga otomatis membuatkan B-Tree Index sehingga pencarian berdasarkan barcode/SKU sangat cepat."
        },
        {
          "code": "  name TEXT NOT NULL CHECK (char_length(trim(name)) BETWEEN 2 AND 120),",
          "syntaxFocus": "CHECK panjang string",
          "explanation": "Menolak nama produk kosong (\"   \") atau teks raksasa 50.000 karakter.",
          "whyUsed": "Menjaga kebersihan tampilan struk thermal dan layar kasir."
        },
        {
          "code": "  price INTEGER NOT NULL CHECK (price >= 0),",
          "syntaxFocus": "Harga integer non-negatif",
          "explanation": "Menyimpan harga jual dalam rupiah utuh dan melarang harga minus.",
          "whyUsed": "Mencegah bug total belanja berkurang gara-gara salah input harga negatif."
        },
        {
          "code": "  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),",
          "syntaxFocus": "Constraint CHECK (stock >= 0)",
          "explanation": "Kunci anti overselling paling kuat: PostgreSQL langsung membatalkan UPDATE jika hasilnya membuat stok < 0.",
          "whyUsed": "Jaminan keras level database walaupun dua request bersaing di waktu bersamaan."
        },
        {
          "code": "  is_active BOOLEAN NOT NULL DEFAULT TRUE,",
          "syntaxFocus": "Kolom Soft Delete",
          "explanation": "Menandai apakah produk masih dijual aktif di layar kasir tanpa menghapus barisnya dari histori.",
          "whyUsed": "Mempertahankan keutuhan Foreign Key pada tabel order_items historis."
        },
        {
          "code": "  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()",
          "syntaxFocus": "Audit timestamp UTC",
          "explanation": "Mencatat kapan terakhir kali data harga atau stok produk diperbarui.",
          "whyUsed": "Membantu investigasi ketika ada perubahan harga mendadak."
        },
        {
          "code": ");",
          "syntaxFocus": "Penutup definisi tabel",
          "explanation": "Menciptakan tabel products beserta seluruh aturan integritasnya di PostgreSQL.",
          "whyUsed": "Tabel siap diisi data awal dan diindeks."
        }
      ]
    },
    "pitfalls": [
      {
        "title": "Menyimpan harga memakai tipe FLOAT atau REAL",
        "mistake": "Akumulasi ribuan transaksi menghasilkan selisih pembulatan aneh seperti 149999.99999999997.",
        "industryFix": "Gunakan INTEGER/BIGINT untuk Rupiah atau NUMERIC(p, s) untuk mata uang berdesimal."
      }
    ]
  },
  {
    "id": "f14-m8",
    "code": "14.8",
    "title": "Query Analitik: INNER/LEFT JOIN, GROUP BY, HAVING & CTE (WITH)",
    "summary": "Menguasai urutan eksekusi SQL yang sesungguhnya, membedakan INNER vs LEFT JOIN, meringkas omzet harian dengan GROUP BY/HAVING, dan memecah query rumit dengan CTE.",
    "estimatedMinutes": 28,
    "paragraphs": [
      "Salah satu rahasia agar Anda langsung jago menulis SQL adalah memahami bahwa urutan EKSEKUSI mesin PostgreSQL berbeda dari urutan PENULISAN! Kita menulis: SELECT ... FROM ... JOIN ... WHERE ... GROUP BY ... HAVING ... ORDER BY ... LIMIT. Namun mesin database mengeksekusinya dalam urutan: (1) FROM & JOIN, (2) WHERE (menyaring baris mentah SEBELUM dikelompokkan), (3) GROUP BY (mengelompokkan baris), (4) HAVING (menyaring hasil kelompok SETELAH fungsi agregat seperti SUM/COUNT dihitung), (5) SELECT, (6) ORDER BY, (7) LIMIT.",
      "Itulah sebabnya Anda TIDAK BISA menulis WHERE SUM(qty) > 10 — karena pada tahap WHERE, pengelompokan dan penjumlahan SUM belum terjadi! Penyaringan terhadap hasil agregat wajib ditulis di klausa HAVING SUM(qty) > 10.",
      "Pahami perbedaan tajam antara INNER JOIN dan LEFT JOIN: INNER JOIN hanya mengembalikan baris yang punya pasangan di KEDUA tabel (contoh: jika ingin melihat daftar produk yang pernah terjual). Sebaliknya, LEFT JOIN mempertahankan SEMUA baris dari tabel kiri meskipun tidak punya pasangan di tabel kanan (nilainya menjadi NULL). Jika pemilik toko bertanya \"Produk mana saja yang BELUM LAKU SAMA SEKALI bulan ini?\", Anda WAJIB memakai LEFT JOIN products -> order_items lalu memfilter WHERE oi.order_id IS NULL!",
      "Ketika laporan keuangan mulai rumit (misalnya menghitung omzet bersih per kategori lalu mengurutkan 5 besar), jangan menumpuk subquery bertingkat di dalam kurung yang membuat mata pusing. Gunakan CTE (Common Table Expression) dengan kata kunci WITH nama_cte AS (...). CTE bekerja seperti variabel tabel sementara yang dibaca dari atas ke bawah seperti paragraf cerita yang jernih."
    ],
    "table": {
      "caption": "Ringkasan Jenis JOIN untuk Laporan TokoKarsa",
      "headers": [
        "Jenis JOIN",
        "Hasil yang Dikembalikan",
        "Contoh Kasus POS"
      ],
      "rows": [
        [
          "INNER JOIN",
          "Hanya baris yang cocok di tabel kiri & kanan",
          "Mencetak rincian barang dari struk yang sudah terjadi"
        ],
        [
          "LEFT JOIN",
          "Semua baris tabel kiri + kecocokan kanan (NULL jika tak ada)",
          "Mencari produk stok menumpuk yang 0 penjualan bulan ini"
        ],
        [
          "COALESCE(val, 0)",
          "Mengubah NULL hasil LEFT JOIN menjadi angka 0",
          "Menampilkan total terjual = 0 (bukan NULL) pada laporan semua produk"
        ]
      ]
    },
    "dissectedCode": {
      "title": "Bedah Laporan Produk Terlaris & Produk Belum Laku dengan CTE + LEFT JOIN",
      "language": "sql",
      "caption": "Query analitik siap pakai untuk dashboard pemilik toko TokoKarsa dalam 1 kali eksekusi bersih.",
      "lines": [
        {
          "code": "WITH monthly_sales AS (",
          "syntaxFocus": "WITH ... AS (CTE)",
          "explanation": "Membuat tabel sementara bernama monthly_sales untuk memisahkan tahap agregasi penjualan 30 hari terakhir.",
          "whyUsed": "Membuat query panjang jauh lebih modular, terbaca dari atas ke bawah, dan mudah didebug."
        },
        {
          "code": "  SELECT oi.product_id, SUM(oi.qty) AS total_qty, SUM(oi.qty * oi.unit_price) AS gross_revenue",
          "syntaxFocus": "Fungsi Agregat SUM() & Alias AS",
          "explanation": "Menjumlahkan total unit terjual dan total omzet menggunakan harga snapshot (bukan harga master saat ini!).",
          "whyUsed": "Menjamin angka omzet 100% akurat sesuai uang kasir yang benar-benar diterima."
        },
        {
          "code": "  FROM order_items oi",
          "syntaxFocus": "Alias tabel (oi)",
          "explanation": "Memberi nama pendek oi untuk order_items agar referensi kolom ringkas dan tidak ambigu.",
          "whyUsed": "Saat men-JOIN banyak tabel, kolom id atau created_at sering punya nama sama; alias mencegah error \"column reference is ambiguous\"."
        },
        {
          "code": "  INNER JOIN orders o ON o.id = oi.order_id",
          "syntaxFocus": "INNER JOIN ke header orders",
          "explanation": "Menggabungkan rincian item dengan header struk untuk membaca tanggal transaksi dan status pembayaran.",
          "whyUsed": "Setiap item pasti punya header order, jadi INNER JOIN paling tepat."
        },
        {
          "code": "  WHERE o.created_at >= NOW() - INTERVAL '30 days'",
          "syntaxFocus": "Filter rentang waktu dengan INTERVAL",
          "explanation": "Menyaring transaksi mentah 30 hari terakhir SEBELUM dikelompokkan (tahap WHERE).",
          "whyUsed": "Memangkas drastis jumlah baris yang harus dihitung oleh GROUP BY."
        },
        {
          "code": "  GROUP BY oi.product_id",
          "syntaxFocus": "GROUP BY oi.product_id",
          "explanation": "Menggabungkan seluruh baris item milik produk yang sama menjadi satu baris ringkasan per produk.",
          "whyUsed": "Wajib mencantumkan semua kolom non-agregat yang ada di SELECT."
        },
        {
          "code": ")",
          "syntaxFocus": "Penutup definisi CTE",
          "explanation": "Hasil sementara monthly_sales kini siap digabungkan dengan daftar seluruh produk aktif.",
          "whyUsed": "Langkah berikutnya bisa fokus pada penggabungan ke katalog master."
        },
        {
          "code": "SELECT p.sku, p.name, COALESCE(ms.total_qty, 0) AS qty_30d, COALESCE(ms.gross_revenue, 0) AS revenue_30d",
          "syntaxFocus": "COALESCE(nilai, 0)",
          "explanation": "Mengganti hasil NULL (untuk produk yang belum laku sama sekali) menjadi angka 0 yang rapi.",
          "whyUsed": "Tanpa COALESCE, operasi matematika dengan NULL menghasilkan NULL dan UI bisa menampilkan kosong."
        },
        {
          "code": "FROM products p",
          "syntaxFocus": "Tabel utama di sisi kiri",
          "explanation": "Memulai dari seluruh produk aktif agar produk yang belum laku tetap muncul di laporan.",
          "whyUsed": "Pemilik toko justru paling butuh tahu barang mana yang tidak bergerak (dead stock)."
        },
        {
          "code": "LEFT JOIN monthly_sales ms ON ms.product_id = p.id",
          "syntaxFocus": "LEFT JOIN ke CTE",
          "explanation": "Mempertahankan semua baris products walaupun tidak ditemukan pasangan penjualan di monthly_sales.",
          "whyUsed": "Jika memakai INNER JOIN, produk dengan 0 penjualan akan hilang dari laporan!"
        },
        {
          "code": "WHERE p.is_active = TRUE",
          "syntaxFocus": "Filter produk aktif",
          "explanation": "Hanya menampilkan produk yang saat ini sedang dijual di toko.",
          "whyUsed": "Menghindari produk lama yang sudah diarsipkan memenuhi tabel laporan."
        },
        {
          "code": "ORDER BY revenue_30d DESC, p.name ASC",
          "syntaxFocus": "Pengurutan multi-kolom",
          "explanation": "Mengurutkan dari omzet tertinggi ke terendah; jika omzet seri (sama-sama 0), urutkan abjad A–Z.",
          "whyUsed": "Memberikan urutan deterministik yang stabil untuk pagination."
        },
        {
          "code": "LIMIT 50;",
          "syntaxFocus": "Batas baris keluar",
          "explanation": "Membatasi hasil maksimal 50 baris untuk mencegah transfer data raksasa.",
          "whyUsed": "Praktik wajib di setiap query endpoint laporan."
        }
      ]
    },
    "pitfalls": [
      {
        "title": "Menaruh filter tabel kanan LEFT JOIN di dalam klausa WHERE",
        "mistake": "Menulis LEFT JOIN orders o ON ... WHERE o.status = \"PAID\" secara diam-diam mengubah LEFT JOIN menjadi INNER JOIN karena baris NULL ikut terbuang!",
        "industryFix": "Taruh syarat filter tabel kanan di dalam klausa ON atau saring terlebih dahulu di dalam CTE."
      }
    ]
  },
  {
    "id": "f14-m9",
    "code": "14.9",
    "title": "Normalisasi 1NF–3NF vs Denormalisasi Terkendali (Snapshot Historis)",
    "summary": "Menghilangkan anomali update/insert/delete lewat 3 aturan normalisasi, dan memahami kapan justru WAJIB melanggar normalisasi secara sadar demi akurasi riwayat keuangan.",
    "estimatedMinutes": 24,
    "paragraphs": [
      "Normalisasi adalah teknik menata tabel agar tidak terjadi duplikasi data yang memicu anomali (ketidakonsistenan). Bayangkan Anda menaruh kolom category_name dan supplier_phone langsung di setiap baris tabel products. Jika nomor telepon supplier berganti, Anda harus memperbarui 400 baris produk—dan jika ada 1 baris terlewat, database Anda kini memiliki 2 nomor telepon yang saling bertentangan untuk supplier yang sama! Itulah Update Anomaly.",
      "Tiga bentuk normal dasar yang umum diterapkan pada sistem bisnis: (1) 1NF (First Normal Form), yakni setiap kolom hanya menyimpan satu nilai atomik dan setiap baris memiliki Primary Key unik; (2) 2NF (Second Normal Form), yakni seluruh kolom non-kunci bergantung penuh pada keseluruhan Primary Key (pada kunci gabungan seperti `order_id + product_id`, nama produk bergantung pada `product_id` sehingga ditempatkan di tabel `products`); dan (3) 3NF (Third Normal Form), yakni tidak ada kolom non-kunci yang bergantung pada kolom non-kunci lain (misalnya alamat pemasok bergantung pada `supplier_id`, sehingga dipisahkan ke tabel `suppliers`).",
      "Namun, insinyur senior tahu bahwa normalisasi bukanlah dogma buta! Ada kasus kritis di mana kita WAJIB melakukan Denormalisasi Terkendali (Controlled Denormalization): Data Snapshot Historis dan Kolom Ringkasan Kinerja. Pada tabel order_items, kita SENGAJA menyalin unit_price (dan kadang product_name_snapshot) padahal kolom price sudah ada di tabel products.",
      "Mengapa? Karena jika tabel order_items tidak menyimpan snapshot harga dan hanya melakukan JOIN ke products.price, maka setiap kali pemilik toko menaikkan harga Kopi hari ini, seluruh laporan pendapatan 12 bulan ke belakang akan ikut berubah secara retroaktif dan laporan pajak menjadi palsu! Begitu juga orders.total_amount disimpan sebagai ringkasan agar dashboard omzet tidak perlu men-JOIN jutaan baris order_items setiap kali dibuka."
    ],
    "table": {
      "caption": "Normalisasi vs Denormalisasi Terkendali di TokoKarsa",
      "headers": [
        "Kolom / Data",
        "Keputusan Desain",
        "Alasan Bisnis"
      ],
      "rows": [
        [
          "Nama & alamat supplier",
          "NORMALISASI (Tabel suppliers terpisah)",
          "Jika alamat supplier berubah, cukup ubah di 1 baris"
        ],
        [
          "Nama kategori produk",
          "NORMALISASI (Tabel categories + FK)",
          "Mencegah salah ketik \"Minuman\" vs \"minuman\""
        ],
        [
          "order_items.unit_price",
          "DENORMALISASI (Snapshot wajib)",
          "Harga masa lalu tidak boleh ikut berubah saat harga master naik"
        ],
        [
          "orders.total_amount",
          "DENORMALISASI (Kolom agregat terkendali)",
          "Mempercepat baca daftar riwayat transaksi & laporan harian"
        ]
      ]
    },
    "dissectedCode": {
      "title": "Bedah Pemisahan Tabel 3NF + Penyimpanan Snapshot Harga Saat Checkout",
      "language": "sql",
      "caption": "Menyatukan kebersihan 3NF untuk data master dengan ketepatan snapshot historis untuk transaksi.",
      "lines": [
        {
          "code": "CREATE TABLE categories (",
          "syntaxFocus": "Tabel Master 3NF",
          "explanation": "Memisahkan entitas kategori agar nama kategori tidak ditulis berulang-ulang di ratusan baris produk.",
          "whyUsed": "Mengubah nama kategori \"Kopi\" menjadi \"Kopi & Minuman\" cukup 1 UPDATE tanpa menyentuh tabel products."
        },
        {
          "code": "  id SERIAL PRIMARY KEY, name TEXT NOT NULL UNIQUE",
          "syntaxFocus": "PK + UNIQUE kategori",
          "explanation": "Menjamin tidak ada kategori ganda dengan nama identik.",
          "whyUsed": "Menjaga konsistensi filter laporan per kategori."
        },
        {
          "code": ");",
          "syntaxFocus": "Penutup tabel categories",
          "explanation": "Selesai membuat tabel referensi kategori.",
          "whyUsed": "Siap dirujuk lewat category_id di tabel products."
        },
        {
          "code": "ALTER TABLE products ADD COLUMN category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL;",
          "syntaxFocus": "ON DELETE SET NULL",
          "explanation": "Menghubungkan produk ke kategori; jika kategori dihapus, produk tidak ikut terhapus melainkan category_id menjadi NULL.",
          "whyUsed": "Memilih perilaku penghapusan FK yang paling masuk akal secara bisnis."
        },
        {
          "code": "-- Saat transaksi terjadi: salin harga resmi DARI tabel products ke order_items",
          "syntaxFocus": "Snapshot INSERT ... SELECT",
          "explanation": "Alih-alih menerima harga dari frontend, SQL langsung menyalin p.price saat ini ke kolom unit_price.",
          "whyUsed": "Menjamin harga pada struk 100% cocok dengan harga resmi detik itu dan terkunci permanen di masa depan."
        },
        {
          "code": "INSERT INTO order_items (order_id, product_id, qty, unit_price)",
          "syntaxFocus": "Target tabel snapshot",
          "explanation": "Menentukan 4 kolom yang akan diisi pada rincian struk.",
          "whyUsed": "Struktur eksplisit tahan terhadap penambahan kolom baru di masa depan."
        },
        {
          "code": "SELECT $1, p.id, $2, p.price",
          "syntaxFocus": "Mengambil p.price langsung di DB",
          "explanation": "Parameter $1 adalah order_id, $2 adalah qty, sedangkan p.price diambil langsung dari master products.",
          "whyUsed": "Menutup peluang manipulasi harga sekaligus mengunci snapshot historis dalam satu perintah."
        },
        {
          "code": "FROM products p WHERE p.sku = $3 AND p.is_active = TRUE;",
          "syntaxFocus": "Filter SKU aktif",
          "explanation": "Memastikan hanya produk yang masih aktif dijual yang dapat masuk ke transaksi baru.",
          "whyUsed": "Produk yang sudah di-soft-delete tidak bisa dipesan lagi."
        }
      ]
    },
    "pitfalls": [
      {
        "title": "Tidak menyimpan snapshot harga di order_items",
        "mistake": "Mengambil harga dari products.price saat mencetak ulang struk lama membuat total struk berubah saat harga barang naik.",
        "industryFix": "Selalu simpan unit_price pada tabel order_items di detik transaksi dibuat."
      }
    ]
  }
],
  challenge: createDraftChallenge(14, TITLE),
  scratchMission: createDraftScratchMission(14, TITLE),
  handsOnLab: createDraftHandsOnLab(14, TITLE),
  quiz: createDraftQuiz(14, TITLE),
};
