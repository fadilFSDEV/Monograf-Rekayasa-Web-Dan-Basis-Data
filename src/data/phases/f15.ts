import type { RawPhaseModule } from '../../types';

export const PHASE_F15: RawPhaseModule = {
  "id": 15,
  "blockId": "D",
  "status": "ready",
  "layer": "Blok D · Backend & Database",
  "title": "Database Lanjutan (Migrasi, Index & Transaksi ACID)",
  "shortTitle": "DB Lanjutan & ACID",
  "subtitle": "Migrasi & seed SQL, B-Tree INDEX, EXPLAIN ANALYZE, N+1 query, transaksi ACID, SELECT FOR UPDATE & anti deadlock. Memuat simulator, tantangan, misi, praktik laptop, dan kuis dari Fase 05 lama.",
  "estimatedMinutes": 960,
  "posMilestone": "Transaksi checkout ACID TokoKarsa anti stok minus",
  "objectives": [
    "Membedakan kapan wajib memakai Relasional SQL (PostgreSQL) dibanding NoSQL serta memodelkan ERD 1:N dan M:N.",
    "Menulis DDL PostgreSQL selaras proyek Lab: SERIAL, INTEGER rupiah, TIMESTAMPTZ, Foreign Key, CHECK, dan UNIQUE.",
    "Menerapkan Normalisasi 1NF–3NF dan Denormalisasi terkendali (snapshot unit_price pada histori struk).",
    "Menyusun query pelaporan bisnis dengan INNER/LEFT JOIN, GROUP BY, HAVING, dan CTE (WITH).",
    "Membaca EXPLAIN ANALYZE untuk membedakan Seq Scan vs Index Scan, mengatasi N+1 Query, serta memahami Connection Pool.",
    "Mengamankan integritas finansial dan stok lewat BEGIN/COMMIT/ROLLBACK, Isolation Levels, dan SELECT ... FOR UPDATE."
  ],
  "simulatorId": "postgres-acid",
  "simulatorTitle": "Simulator Transaksi ACID & Konflik Stok Kasir",
  "simulatorSubtitle": "Simulasikan 2 kasir memindai 1 barang terakhir secara bersamaan — lihat bagaimana SELECT ... FOR UPDATE dan ROLLBACK mencegah stok menjadi minus.",
  "submodules": [
    {
      "id": "f15-m1",
      "code": "15.1",
      "title": "Aturan File .env (Backend vs VITE_ Frontend) & Skrip Migrasi SQL Pertama",
      "summary": "Membedakan rahasia server vs konfigurasi publik frontend agar password database tidak bocor ke browser, serta cara membuat tabel SQL pertama otomatis lewat skrip.",
      "estimatedMinutes": 24,
      "architectureBlueprint": {
        "whatWeBuild": "Pemisahan konfigurasi rahasia `server/.env` (pembaca `dotenv/config` + `pg.Pool`) serta skrip otomatisasi migrasi SQL pertama (`migrate.ts`).",
        "whyArchitecturally": "Kredensial tidak boleh ditanam permanen (hardcoded) di kode sumber agar kode aman diunggah ke GitHub dan bisa berganti database antara laptop lokal dengan server Cloud cukup dengan mengganti isi .env.",
        "componentsNeeded": [
          {
            "component": "server/.env & .gitignore",
            "purpose": "Menyimpan DATABASE_URL secara lokal di laptop dan menahannya agar tidak pernah ter-push ke GitHub."
          },
          {
            "component": "pg.Pool (Connection Pool)",
            "purpose": "Mengelola kumpulan jalur koneksi database siap pakai agar server tidak lambat membuka-tutup TCP berulang."
          },
          {
            "component": "db/migrations/001_init.sql",
            "purpose": "Cetak biru pembuatan tabel SQL tercatat sehingga struktur database rekan setim selalu identik."
          }
        ]
      },
      "windowsPowerShellNote": "Waspada jebakan Windows Explorer! Jangan membuat file .env lewat Klik Kanan -> New Text Document di File Explorer karena Windows sering menyembunyikan ekstensi dan diam-diam menamainya \".env.txt\" sehingga gagal dibaca dotenv. Selalu klik kanan folder \"server\" langsung di panel kiri VS Code / IntelliJ -> pilih New File -> ketik persis \".env\" (diawali titik).",
      "paragraphs": [
        "Aplikasi profesional tidak pernah menanam password database atau alamat server secara permanen (*hardcoded*) di dalam kode TypeScript, melainkan membacanya dari **Environment Variables** melalui file `.env`. Namun hati-hati! Aturan `.env` di **Backend (`server/.env`)** dan di **Frontend (`client/.env`)** punya sifat keamanan yang bertolak belakang 180 derajat!",
        "Di `server/.env`, kode berjalan tertutup di mesin server—di sinilah tempat yang benar untuk menaruh `DATABASE_URL`, `SESSION_SECRET`, dan `MIDTRANS_SERVER_KEY` lalu membacanya lewat `process.env.DATABASE_URL`. Sebaliknya, di `client/.env` (Vite), semua variabel yang diawali `VITE_` (seperti `VITE_API_BASE_URL`) akan **ditempel mentah ke dalam bundel JavaScript publik yang diunduh ke browser semua pengunjung**! Karena itu, Vite sengaja mengabaikan variabel tanpa awalan `VITE_` demi mencegah Anda tak sengaja membocorkan password database ke seluruh internet.",
        "Agar rekan tim (atau diri Anda sendiri 3 bulan lagi) tahu variabel apa saja yang wajib diisi tanpa membocorkan kunci asli, buatlah file contoh bernama `.env.example` berisi nama kunci dengan nilai kosong/dummy, lalu masukkan `.env` asli ke dalam `.gitignore`. Setelah `server/.env` siap, tulis satu file `server/db/migrations/001_init.sql` dan jalankan lewat skrip Node.js kecil menggunakan `pg` Pool agar tabel pertama Anda benar-benar tercipta di PostgreSQL lokal!"
      ],
      "table": {
        "caption": "Batas Rahasia: server/.env vs client/.env",
        "headers": [
          "Contoh Variabel",
          "Lokasi File Wajib",
          "Cara Baca di Kode",
          "Boleh Dilihat Publik?"
        ],
        "rows": [
          [
            "DATABASE_URL",
            "server/.env",
            "process.env.DATABASE_URL",
            "TIDAK BOLEH (Rahasia Mutlak)"
          ],
          [
            "JWT_SECRET / SESSION_SECRET",
            "server/.env",
            "process.env.SESSION_SECRET",
            "TIDAK BOLEH (Rahasia Mutlak)"
          ],
          [
            "PORT=4000",
            "server/.env",
            "Number(process.env.PORT ?? 4000)",
            "Konfigurasi internal server"
          ],
          [
            "VITE_APP_NAME=\"TokoKarsa\"",
            "client/.env",
            "import.meta.env.VITE_APP_NAME",
            "BOLEH (Publik di bundel JS)"
          ]
        ]
      },
      "dissectedCode": {
        "title": "Bedah Koneksi Pool PostgreSQL & Skrip Eksekutor Migrasi Pertama di Laptop",
        "language": "ts",
        "caption": "File nyata server/src/db.ts dan server/src/migrate.ts yang menghubungkan Node.js ke PostgreSQL lokal Anda.",
        "lines": [
          {
            "code": "import \"dotenv/config\";",
            "syntaxFocus": "Muat Variabel server/.env Paling Awal",
            "explanation": "Membaca isi file .env di folder server/ dan memasukkannya ke dalam objek process.env sebelum kode lain berjalan.",
            "whyUsed": "Tanpa baris ini di titik masuk server, process.env.DATABASE_URL akan bernilai undefined di laptop lokal!"
          },
          {
            "code": "import { Pool } from \"pg\";\nimport fs from \"node:fs\";\nimport path from \"node:path\";",
            "syntaxFocus": "pg.Pool & Modul File System Node.js",
            "explanation": "Pool mengelola sekumpulan koneksi PostgreSQL yang siap pakai ulang; fs membaca file .sql migrasi dari disk.",
            "whyUsed": "Jauh lebih efisien daripada membuka-tutup Client tunggal di setiap request kasir."
          },
          {
            "code": "if (!process.env.DATABASE_URL) throw new Error(\"DATABASE_URL belum diatur di server/.env!\");",
            "syntaxFocus": "Fail-Fast Guard Konfigurasi",
            "explanation": "Menghentikan server seketika dengan pesan bahasa manusia yang jelas bila developer lupa membuat file .env.",
            "whyUsed": "Menghemat waktu berjam-jam dibandingkan membiarkan error misterius muncul jauh di tengah transaksi."
          },
          {
            "code": "export const pool = new Pool({ connectionString: process.env.DATABASE_URL });",
            "syntaxFocus": "Inisialisasi Connection Pool",
            "explanation": "Menyiapkan kolam koneksi PostgreSQL memakai alamat DATABASE_URL dari server/.env.",
            "whyUsed": "Objek pool inilah yang diimpor oleh seluruh repository backend untuk menjalankan query SQL."
          },
          {
            "code": "const sql = fs.readFileSync(path.resolve(\"db/migrations/001_init.sql\"), \"utf8\");\nawait pool.query(sql);\nconsole.log(\"Migrasi 001_init.sql sukses dijalankan!\");\nawait pool.end();",
            "syntaxFocus": "Eksekusi File SQL Migrasi & Tutup Pool",
            "explanation": "Membaca isi file DDL SQL, mengeksekusinya ke PostgreSQL lokal, mencetak konfirmasi sukses, lalu menutup koneksi skrip.",
            "whyUsed": "Didaftarkan ke skrip \"db:migrate\": \"tsx src/migrate.ts\" sehingga tabel langsung siap lewat satu perintah npm run db:migrate."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Menamai password rahasia dengan awalan VITE_ di proyek frontend",
          "mistake": "Menulis VITE_DB_PASSWORD atau VITE_GEMINI_SECRET_KEY di file .env frontend sehingga siapa pun bisa mencurinya lewat View Source browser.",
          "industryFix": "Jangan pernah menaruh kunci rahasia apa pun di folder frontend. Semua komunikasi yang butuh kunci rahasia wajib lewat endpoint backend."
        }
      ]
    },
    {
      "id": "f15-m5",
      "code": "15.5",
      "title": "Performa DB: B-Tree INDEX, EXPLAIN ANALYZE, N+1 Query & Connection Pool",
      "summary": "Mengapa aplikasi terasa kilat di laptop (10 baris) lalu lumpuh 15 detik di produksi (500.000 baris), cara membaca rencana eksekusi SQL, dan cara mengelola koneksi database.",
      "estimatedMinutes": 30,
      "paragraphs": [
        "Bayangkan mencari kata \"Transaksi\" di dalam kamus setebal 2.000 halaman tanpa daftar indeks abjad: Anda harus membalik halaman 1 sampai halaman 2.000 satu per satu. Di PostgreSQL, itu disebut Sequential Scan (Seq Scan). Saat tabel orders baru berisi 20 baris di laptop Anda, Seq Scan hanya memakan 0,2 milidetik. Tetapi setelah 1 tahun operasional berisi 1 juta transaksi, setiap query pencarian struk tanpa Index akan memaksa database memindai seluruh 1 juta baris dari disk!",
        "Membuat B-Tree Index (CREATE INDEX idx_orders_created_at ON orders(created_at DESC)) menyusun struktur pohon terurut khusus sehingga PostgreSQL cukup melompat 3–4 langkah (Index Scan) untuk menemukan baris dalam < 1 milidetik! Namun ingat: Index bukan sihir gratis. Setiap Index memakan ruang disk tambahan dan sedikit memperlambat operasi INSERT/UPDATE karena pohon index harus ikut diperbarui. Buat Index secara terukur hanya pada kolom yang sering muncul di WHERE, JOIN (kolom Foreign Key!), dan ORDER BY. (Catatan penting: PostgreSQL otomatis mengindeks Primary Key dan UNIQUE, tetapi TIDAK otomatis mengindeks kolom Foreign Key!).",
        "Jangan menebak performa query dengan perasaan—ukur secara ilmiah dengan menjalankan EXPLAIN (ANALYZE, BUFFERS) SELECT ... di PostgreSQL! Ia akan menunjukkan rencana eksekusi aktual: apakah memakai Index Scan atau Seq Scan, berapa estimasi vs baris nyata, serta waktu eksekusi dalam milidetik. Perhatikan juga jebakan fungsi pada kolom terindeks: menulis WHERE LOWER(sku) = $1 membuat B-Tree Index biasa pada sku GAGAL dipakai kecuali Anda membuat Expression Index.",
        "Dua pembunuh performa backend lainnya adalah N+1 Query dan kegagalan Connection Pool. N+1 Query terjadi saat Anda mengambil 50 order (1 query), lalu melakukan for-loop memanggil SELECT * FROM order_items WHERE order_id = $1 sebanyak 50 kali (total 51 bolak-balik jaringan!). Solusinya: ambil semua sekaligus dengan JOIN atau WHERE order_id = ANY($1). Sementara Connection Pool (pg.Pool) menjaga sekelompok koneksi PostgreSQL tetap hangat dan siap pakai ulang (misal max: 15) daripada membuka-tutup koneksi TCP baru di setiap request yang sangat lambat."
      ],
      "table": {
        "caption": "Checklist Diagnosa Performa PostgreSQL",
        "headers": [
          "Gejala Lambat",
          "Akar Penyebab Umum",
          "Solusi Standar Industri"
        ],
        "rows": [
          [
            "Query laporan makin lambat seiring bulan",
            "Seq Scan pada tabel besar tanpa Index",
            "Cek EXPLAIN ANALYZE -> pasang B-Tree / Composite Index"
          ],
          [
            "1 request API memicu puluhan query SQL",
            "Masalah N+1 Query di dalam loop JS",
            "Ganti loop query dengan JOIN atau WHERE id = ANY($1)"
          ],
          [
            "Error \"too many clients already\"",
            "Membuat new Client() per request tanpa menutup / pool terlalu besar",
            "Gunakan 1 instance singleton pg.Pool dengan max terukur (10–20)"
          ],
          [
            "Index ada tetapi tidak terpakai",
            "Kolom dibungkus fungsi (WHERE EXTRACT(YEAR FROM created_at)=2026)",
            "Tulis filter range SARGable: created_at >= ... AND created_at < ..."
          ]
        ]
      },
      "dissectedCode": {
        "title": "Bedah Pembuatan Composite Index, EXPLAIN ANALYZE & Anti N+1 Query",
        "language": "sql",
        "caption": "Cara profesional mengindeks Foreign Key dan menulis query rentang tanggal yang ramah Index (SARGable).",
        "lines": [
          {
            "code": "-- 1. Index Foreign Key (PostgreSQL TIDAK membuatnya otomatis!)",
            "syntaxFocus": "Aturan Wajib Index Foreign Key",
            "explanation": "Setiap kolom FK yang sering dipakai JOIN atau filter per kasir sebaiknya memiliki Index eksplisit.",
            "whyUsed": "Mempercepat JOIN orders <-> order_items dan mencegah penguncian tabel saat DELETE/UPDATE induk."
          },
          {
            "code": "CREATE INDEX idx_orders_cashier_created ON orders (cashier_id, created_at DESC);",
            "syntaxFocus": "Composite Index (urutan kolom sangat penting!)",
            "explanation": "Mengindeks gabungan cashier_id (kolom kesetaraan =) dulu, baru created_at DESC (kolom rentang/urutan).",
            "whyUsed": "Hukum Leftmost Prefix: satu index ini sekaligus mempercepat filter per kasir DAN pengurutan struk terbaru kasir tersebut."
          },
          {
            "code": "CREATE INDEX idx_products_active_name ON products (name) WHERE is_active = TRUE;",
            "syntaxFocus": "Partial Index (WHERE is_active = TRUE)",
            "explanation": "Hanya mengindeks produk yang masih aktif dijual, mengecualikan ribuan produk lama yang sudah diarsipkan.",
            "whyUsed": "Ukuran index jauh lebih kecil, lebih cepat dimuat di RAM, dan tidak memperlambat data arsip."
          },
          {
            "code": "-- 2. Mengukur performa aktual dengan EXPLAIN ANALYZE",
            "syntaxFocus": "EXPLAIN (ANALYZE, BUFFERS)",
            "explanation": "Menjalankan query sungguhan dan mencetak berapa milidetik & berapa blok memori yang terpakai.",
            "whyUsed": "Satu-satunya cara objektif membuktikan apakah Index Anda benar-benar digunakan oleh Planner PostgreSQL."
          },
          {
            "code": "EXPLAIN (ANALYZE, BUFFERS)",
            "syntaxFocus": "Opsi ANALYZE & BUFFERS",
            "explanation": "ANALYZE mengukur waktu nyata, BUFFERS menunjukkan berapa halaman data dibaca dari cache RAM vs disk fisik.",
            "whyUsed": "Peringatan: jangan jalankan EXPLAIN ANALYZE pada DELETE/UPDATE di produksi tanpa membungkusnya dengan BEGIN; ... ROLLBACK;!"
          },
          {
            "code": "SELECT id, invoice_number, total_amount FROM orders",
            "syntaxFocus": "Pilih hanya kolom yang dibutuhkan (bukan SELECT *)",
            "explanation": "Menghindari membaca kolom catatan panjang yang tidak dipakai di tabel daftar.",
            "whyUsed": "Memungkinkan Index-Only Scan dan menghemat bandwidth jaringan."
          },
          {
            "code": "WHERE cashier_id = $1 AND created_at >= $2 AND created_at < $3",
            "syntaxFocus": "Filter SARGable (tanpa fungsi membungkus kolom)",
            "explanation": "Membandingkan kolom created_at langsung dengan batas awal & akhir (bukan DATE(created_at) = ...).",
            "whyUsed": "Jika kolom dibungkus fungsi DATE(created_at), PostgreSQL tidak bisa memakai B-Tree Index!"
          },
          {
            "code": "ORDER BY created_at DESC LIMIT 20;",
            "syntaxFocus": "Urutan cocok dengan arah Index DESC",
            "explanation": "Memanfaatkan urutan terindeks langsung tanpa tahap Sort tambahan di memori.",
            "whyUsed": "Menghasilkan respon sub-milidetik bahkan pada tabel jutaan baris."
          },
          {
            "code": "-- 3. Anti N+1 Query: Ambil banyak item sekaligus dalam 1 query",
            "syntaxFocus": "WHERE order_id = ANY($1::int[])",
            "explanation": "Mengirim array ID struk [101, 102, 103] sebagai satu parameter array PostgreSQL.",
            "whyUsed": "Menggantikan 20 query berulang dalam loop menjadi 1 query tunggal yang super efisien."
          },
          {
            "code": "SELECT order_id, product_id, qty, unit_price FROM order_items WHERE order_id = ANY($1::int[]);",
            "syntaxFocus": "Parameter Array = ANY($1::int[])",
            "explanation": "Sintaks idiomatis PostgreSQL untuk melakukan batch lookup secara aman dan parameterized.",
            "whyUsed": "Mengurangi latency jaringan backend <-> database secara drastis."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Menulis WHERE DATE(created_at) = '2026-12-18'",
          "mistake": "Membungkus kolom dengan fungsi DATE() melumpuhkan B-Tree Index pada created_at sehingga memicu Seq Scan penuh.",
          "industryFix": "Gunakan rentang batas bawah dan atas: created_at >= '2026-12-18 00:00:00+07' AND created_at < '2026-12-19 00:00:00+07'."
        }
      ]
    },
    {
      "id": "f15-m6",
      "code": "15.6",
      "title": "Transaksi ACID, Isolation Levels, SELECT FOR UPDATE & Anti Deadlock",
      "summary": "Materi penentu kelas insinyur backend: menjaga uang dan stok tetap konsisten 100% saat terjadi mati listrik, error tengah jalan, atau dua kasir memindai barang terakhir di milidetik yang sama.",
      "estimatedMinutes": 38,
      "includeSimulator": true,
      "paragraphs": [
        "Checkout di TokoKarsa bukan satu perintah SQL, melainkan serangkaian 4 langkah tak terpisahkan: (1) mengunci & memeriksa stok di products, (2) membuat header struk di orders, (3) menyimpan rincian barang di order_items, dan (4) memotong saldo stok di products + mencatat buku besar di stock_movements. Bayangkan langkah 2 dan 3 sukses, lalu tepat sebelum langkah 4 server mati lampu! Tanpa Transaksi, uang masuk tercatat tetapi stok tidak pernah berkurang!",
        "Transaksi ACID menjamin 4 sifat sakral: Atomicity (semua langkah sukses bersama via COMMIT, atau semua dibatalkan utuh tanpa bekas via ROLLBACK), Consistency (seluruh aturan CHECK dan FK tetap terjaga sebelum & sesudah transaksi), Isolation (transaksi yang berjalan berbarengan tidak saling mengintip data setengah jadi), dan Durability (begitu COMMIT menjawab sukses, data terjamin tersimpan permanen di disk/WAL walau server crash sedetik kemudian).",
        "Pada kondisi konkurensi nyata, misalnya sisa stok \"Kopi Arabika\" tinggal satu unit sementara dua kasir menekan tombol bayar pada waktu hampir bersamaan, tingkat isolasi default PostgreSQL (`READ COMMITTED`) dapat menyebabkan *Lost Update* (*Race Condition*) bila keduanya membaca stok yang sama sebelum pemotongan dilakukan. Solusi yang umum digunakan adalah penguncian baris pesimistis (*Pessimistic Row-Level Lock*) melalui `SELECT id, price, stock FROM products WHERE sku = $1 FOR UPDATE`.",
        "Klausa `FOR UPDATE` mengunci baris produk hingga Transaksi A memanggil `COMMIT` atau `ROLLBACK`. Transaksi B menunggu sejenak hingga kunci dilepas; begitu Transaksi A selesai, Transaksi B membaca nilai stok terbaru (`0`) dan dapat menolak transaksi dengan status `409 Conflict`. Untuk menghindari *deadlock* (ketika dua transaksi saling menunggu kunci dalam urutan terbalik), urutkan daftar SKU atau ID secara konsisten (`ORDER BY id ASC`) sebelum menjalankan `FOR UPDATE`."
      ],
      "table": {
        "caption": "Skenario Konkurensi & Mekanisme Perlindungan PostgreSQL",
        "headers": [
          "Masalah Nyata",
          "Penyebab",
          "Solusi PostgreSQL"
        ],
        "rows": [
          [
            "Struk tercipta tapi stok gagal dipotong",
            "Query berjalan terpisah (auto-commit) tanpa BEGIN",
            "Bungkus seluruh langkah checkout dalam BEGIN ... COMMIT / ROLLBACK"
          ],
          [
            "2 kasir menjual 1 barang terakhir serentak",
            "SELECT biasa tidak mengunci baris yang dibaca",
            "Gunakan SELECT ... FOR UPDATE (atau UPDATE ... WHERE stock >= $qty RETURNING *)"
          ],
          [
            "Deadlock antar 2 kasir",
            "Transaksi A kunci Kopi->Gula; B kunci Gula->Kopi",
            "Selalu urutkan array SKU/ID (ORDER BY sku ASC) sebelum mengunci FOR UPDATE"
          ],
          [
            "Koneksi pool habis saat error transaksi",
            "Lupa melepas client.release() saat ROLLBACK",
            "Selalu panggil client.release() di dalam blok finally Node.js"
          ]
        ]
      },
      "dissectedCode": {
        "title": "Bedah Transaksi Checkout ACID Lengkap dengan FOR UPDATE & ROLLBACK",
        "language": "sql",
        "caption": "Pola transaksi standar perbankan dan inventaris yang anti stok minus, anti data setengah jadi, dan anti deadlock.",
        "lines": [
          {
            "code": "BEGIN;",
            "syntaxFocus": "BEGIN (Mulai blok transaksi ACID)",
            "explanation": "Membuka transaksi eksplisit; seluruh perubahan di bawahnya bersifat sementara sampai COMMIT dipanggil.",
            "whyUsed": "Menjamin Atomicity: semua 4 langkah checkout dianggap 1 satuan kerja tak terpisahkan."
          },
          {
            "code": "-- Langkah 1: Kunci baris produk secara berurutan (ORDER BY sku ASC mencegah Deadlock!)",
            "syntaxFocus": "Pengurutan Kunci Anti-Deadlock",
            "explanation": "Jika keranjang berisi beberapa barang, mengunci dalam urutan alfabetis SKU memastikan tidak ada 2 transaksi yang saling tunggu melingkar.",
            "whyUsed": "Praktik wajib sistem konkurensi tinggi agar database tidak perlu mematikan salah satu transaksi akibat deadlock."
          },
          {
            "code": "SELECT id, sku, price, stock FROM products WHERE sku = ANY($1::text[]) ORDER BY sku ASC FOR UPDATE;",
            "syntaxFocus": "SELECT ... FOR UPDATE (Row-Level Lock)",
            "explanation": "Mengunci baris produk yang terlibat secara eksklusif hingga transaksi ini selesai, tanpa mengunci produk lain di toko.",
            "whyUsed": "Kasir lain yang menjual Teh tetap lancar; kasir lain yang menjual Kopi yang sama mengantre rapi beberapa milidetik."
          },
          {
            "code": "-- Langkah 2: Potong stok secara atomik dengan syarat stok cukup",
            "syntaxFocus": "Atomic Conditional UPDATE",
            "explanation": "Mengurangi stok langsung dengan kondisi AND stock >= $qty di dalam perintah UPDATE.",
            "whyUsed": "Memberi perlindungan berlapis bersama FOR UPDATE dan CHECK (stock >= 0)."
          },
          {
            "code": "UPDATE products SET stock = stock - $2, updated_at = NOW() WHERE id = $1 AND stock >= $2 RETURNING stock;",
            "syntaxFocus": "RETURNING stock",
            "explanation": "Langsung mengembalikan sisa stok terbaru dalam 1 perjalanan query; jika 0 baris kembali berarti stok kurang -> picu ROLLBACK!",
            "whyUsed": "Menghindari query SELECT tambahan dan langsung memverifikasi keberhasilan pengurangan stok."
          },
          {
            "code": "-- Langkah 3: Buat header struk dan ambil ID-nya dalam satu langkah",
            "syntaxFocus": "INSERT ... RETURNING id",
            "explanation": "Menyimpan header transaksi di tabel orders dan langsung mengembalikan primary key baru.",
            "whyUsed": "Diperlukan untuk mengisi Foreign Key order_id pada tabel order_items di baris berikutnya."
          },
          {
            "code": "INSERT INTO orders (invoice_number, cashier_user_id, total_amount) VALUES ($1, $2, $3) RETURNING id;",
            "syntaxFocus": "Parameterized VALUES ($1, $2, $3)",
            "explanation": "Menggunakan placeholder bernomor milik PostgreSQL untuk menutup 100% celah SQL Injection.",
            "whyUsed": "Data pengguna dipisahkan secara fisik dari struktur perintah SQL."
          },
          {
            "code": "-- Langkah 4: Catat rincian struk (dengan snapshot harga) & buku besar mutasi stok",
            "syntaxFocus": "Audit Trail Inventaris",
            "explanation": "Menyimpan baris item ke order_items dan mencatat perubahan negatif (-qty) ke stock_movements.",
            "whyUsed": "Jika suatu saat stok fisik gudang selisih, pemilik toko punya jejak audit setiap barang keluar/masuk."
          },
          {
            "code": "INSERT INTO order_items (order_id, product_id, qty, unit_price) VALUES ($1, $2, $3, $4);",
            "syntaxFocus": "Persistensi rincian + snapshot harga",
            "explanation": "Mencatat hubungan M:N antara struk dan produk beserta harga sah saat detik transaksi.",
            "whyUsed": "Laporan histori keuangan menjadi kebal terhadap kenaikan harga produk di masa mendatang."
          },
          {
            "code": "INSERT INTO stock_movements (product_id, delta_qty, reason) VALUES ($1, -$2, 'SALE');",
            "syntaxFocus": "Ledger delta_qty bertanda negatif",
            "explanation": "Menambahkan entri buku besar stok keluar sebesar -qty dengan alasan SALE.",
            "whyUsed": "Memungkinkan rekonsiliasi stok opname secara penuh layaknya buku kas akuntansi."
          },
          {
            "code": "COMMIT;",
            "syntaxFocus": "COMMIT (Sahkan permanen & lepas kunci)",
            "explanation": "Menyimpan seluruh perubahan ke disk (Durability) dan langsung melepas kunci FOR UPDATE untuk kasir berikutnya.",
            "whyUsed": "Jika ada 1 error saja sebelum baris ini, kode backend memanggil ROLLBACK; sehingga semua langkah di atas dibatalkan utuh."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Menahan transaksi BEGIN terlalu lama sambil memanggil API eksternal",
          "mistake": "Memanggil payment gateway HTTP (butuh 3 detik) di tengah blok BEGIN ... FOR UPDATE mengunci baris produk bagi seluruh kasir lain dan menghabiskan Connection Pool!",
          "industryFix": "Jaga transaksi database sesingkat mungkin (hitungan milidetik); lakukan panggilan jaringan eksternal di luar transaksi DB."
        }
      ]
    }
  ],
  "challenge": {
    "title": "Amankan Skema & Transaksi Checkout PostgreSQL TokoKarsa",
    "fileName": "checkout_transaction.sql",
    "language": "sql",
    "context": "Skrip SQL berikut bertugas membuat benteng stok non-negatif dan menjalankan checkout ACID anti race-condition untuk 2 kasir bersamaan. Lengkapi 5 kata kunci PostgreSQL yang hilang.",
    "lines": [
      {
        "lineNumber": 1,
        "parts": [
          {
            "type": "text",
            "value": "ALTER TABLE products ADD CONSTRAINT chk_stock_nonneg "
          },
          {
            "type": "blank",
            "blankId": "b1"
          },
          {
            "type": "text",
            "value": " (stock >= 0);"
          }
        ]
      },
      {
        "lineNumber": 2,
        "parts": [
          {
            "type": "blank",
            "blankId": "b2"
          },
          {
            "type": "text",
            "value": ";"
          }
        ]
      },
      {
        "lineNumber": 3,
        "parts": [
          {
            "type": "text",
            "value": "SELECT id, price, stock FROM products WHERE sku = $1 "
          },
          {
            "type": "blank",
            "blankId": "b3"
          },
          {
            "type": "text",
            "value": ";"
          }
        ]
      },
      {
        "lineNumber": 4,
        "parts": [
          {
            "type": "text",
            "value": "UPDATE products SET stock = stock - $2 WHERE id = $1 AND stock >= $2 "
          },
          {
            "type": "blank",
            "blankId": "b4"
          },
          {
            "type": "text",
            "value": " stock;"
          }
        ]
      },
      {
        "lineNumber": 5,
        "parts": [
          {
            "type": "text",
            "value": "-- Jika semua langkah valid, sahkan transaksi (atau panggil "
          },
          {
            "type": "blank",
            "blankId": "b5"
          },
          {
            "type": "text",
            "value": " jika stok kurang):"
          }
        ]
      },
      {
        "lineNumber": 6,
        "parts": [
          {
            "type": "text",
            "value": "COMMIT;"
          }
        ]
      }
    ],
    "blanks": {
      "b1": {
        "id": "b1",
        "placeholder": "constraint",
        "acceptedAnswers": [
          "check"
        ],
        "hint": "Kata kunci constraint SQL untuk menegakkan syarat ekspresi (stock >= 0).",
        "widthCh": 9
      },
      "b2": {
        "id": "b2",
        "placeholder": "mulai tx",
        "acceptedAnswers": [
          "begin",
          "start transaction"
        ],
        "hint": "Perintah untuk memulai blok transaksi ACID di PostgreSQL.",
        "widthCh": 10
      },
      "b3": {
        "id": "b3",
        "placeholder": "kunci baris",
        "acceptedAnswers": [
          "for update"
        ],
        "hint": "Klausa penguncian baris eksklusif (Row-Level Lock) agar kasir kedua mengantre.",
        "widthCh": 13
      },
      "b4": {
        "id": "b4",
        "placeholder": "kembalian",
        "acceptedAnswers": [
          "returning"
        ],
        "hint": "Klausa khas PostgreSQL agar UPDATE/INSERT langsung mengembalikan kolom hasil tanpa SELECT ulang.",
        "widthCh": 12
      },
      "b5": {
        "id": "b5",
        "placeholder": "batal tx",
        "acceptedAnswers": [
          "rollback"
        ],
        "hint": "Perintah untuk membatalkan seluruh perubahan transaksi bila terjadi error atau stok tidak cukup.",
        "widthCh": 11
      }
    },
    "expectedOutput": [
      "[OK] Benteng CHECK (stock >= 0) terpasang di level mesin PostgreSQL.",
      "[OK] Blok BEGIN ... SELECT ... FOR UPDATE mencegah 2 kasir menjual barang terakhir bersamaan.",
      "[OK] UPDATE ... RETURNING & mekanisme ROLLBACK menjamin transaksi 100% ACID."
    ]
  },
  "scratchMission": {
    "title": "Tulis Skrip Migrasi Skema PostgreSQL Lengkap TokoKarsa dari Nol",
    "milestoneName": "Milestone 15 · Skema PostgreSQL & Transaksi ACID",
    "scenario": "Tulis file migrasi SQL migrations/001_init_tokokarsa.sql yang menciptakan tabel products, orders, dan order_items dengan tipe data tepat (SERIAL, INTEGER rupiah, TIMESTAMPTZ), constraint anti-bocor (UNIQUE, CHECK stock >= 0, Foreign Key REFERENCES), snapshot unit_price, minimal 1 CREATE INDEX pada kolom Foreign Key/tanggal, serta contoh blok transaksi BEGIN ... FOR UPDATE ... COMMIT.",
    "fileName": "migrations/001_init_tokokarsa.sql",
    "requirements": [
      "Buat tabel products dengan SKU UNIQUE, price INTEGER (>= 0), dan stock INTEGER CHECK (stock >= 0).",
      "Buat tabel orders dengan total_amount INTEGER dan created_at TIMESTAMPTZ.",
      "Buat junction table order_items dengan Foreign Key REFERENCES ke orders dan products, qty CHECK (qty > 0), serta snapshot unit_price.",
      "Buat minimal satu CREATE INDEX untuk mempercepat query Foreign Key atau laporan rentang tanggal.",
      "Tuliskan blok transaksi checkout ACID memakai BEGIN, SELECT ... FOR UPDATE, dan COMMIT."
    ],
    "guidedSteps": [
      {
        "stepNumber": 1,
        "title": "Buat Tabel Master products dengan Constraint Lengkap",
        "instruction": "Tulis CREATE TABLE products yang memiliki id SERIAL PRIMARY KEY, sku TEXT NOT NULL UNIQUE, name TEXT NOT NULL, price INTEGER NOT NULL CHECK (price >= 0), dan stock INTEGER NOT NULL CHECK (stock >= 0).",
        "whyItMatters": "Memasang CHECK (stock >= 0) dan INTEGER rupiah langsung di database mencegah stok minus dan bug pembulatan float selamanya.",
        "syntaxTip": "CREATE TABLE products (\n  id SERIAL PRIMARY KEY,\n  sku TEXT NOT NULL UNIQUE,\n  price INTEGER NOT NULL CHECK (price >= 0),\n  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0)\n);",
        "ruleIds": [
          "r1",
          "r2"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Buat Tabel Header Transaksi orders dengan TIMESTAMPTZ",
        "instruction": "Tulis CREATE TABLE orders berisi id SERIAL PRIMARY KEY, invoice_number TEXT NOT NULL UNIQUE, total_amount INTEGER NOT NULL CHECK (total_amount >= 0), dan created_at TIMESTAMPTZ NOT NULL DEFAULT NOW().",
        "whyItMatters": "TIMESTAMPTZ menyimpan momen waktu mutlak bebas bentrok zona waktu server UTC vs toko lokal.",
        "syntaxTip": "CREATE TABLE orders (\n  id SERIAL PRIMARY KEY,\n  invoice_number TEXT NOT NULL UNIQUE,\n  total_amount INTEGER NOT NULL CHECK (total_amount >= 0),\n  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()\n);",
        "ruleIds": [
          "r3"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Buat Junction Table order_items (Relasi M:N + Snapshot Harga)",
        "instruction": "Tulis CREATE TABLE order_items dengan order_id REFERENCES orders(id) ON DELETE CASCADE, product_id REFERENCES products(id) ON DELETE RESTRICT, qty INTEGER CHECK (qty > 0), dan unit_price INTEGER NOT NULL.",
        "whyItMatters": "Memecah relasi Many-to-Many dengan Foreign Key ketat sekaligus mengunci snapshot harga masa lalu agar kebal kenaikan harga.",
        "syntaxTip": "CREATE TABLE order_items (\n  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,\n  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE RESTRICT,\n  qty INTEGER NOT NULL CHECK (qty > 0),\n  unit_price INTEGER NOT NULL CHECK (unit_price >= 0)\n);",
        "ruleIds": [
          "r4",
          "r5"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Pasang B-Tree Index pada Foreign Key & Tanggal Laporan",
        "instruction": "Tambahkan perintah CREATE INDEX pada orders(created_at DESC) dan/atau order_items(product_id) agar laporan bulanan tidak terkena Seq Scan.",
        "whyItMatters": "PostgreSQL tidak otomatis membuat index untuk kolom Foreign Key; index ini menjaga query tetap sub-milidetik saat data tumbuh ratusan ribu baris.",
        "syntaxTip": "CREATE INDEX idx_orders_created_at ON orders (created_at DESC);\nCREATE INDEX idx_order_items_product ON order_items (product_id);",
        "ruleIds": [
          "r6"
        ]
      },
      {
        "stepNumber": 5,
        "title": "Tulis Blok Transaksi Checkout ACID (BEGIN -> FOR UPDATE -> COMMIT)",
        "instruction": "Tuliskan blok transaksi BEGIN; yang mengunci produk lewat SELECT ... FOR UPDATE, mengurangi stok lewat UPDATE, lalu mengesahkan dengan COMMIT;.",
        "whyItMatters": "Melindungi toko dari konflik 2 kasir yang menjual 1 barang terakhir secara bersamaan.",
        "syntaxTip": "BEGIN;\nSELECT id, price, stock FROM products WHERE sku = $1 FOR UPDATE;\nUPDATE products SET stock = stock - $2 WHERE id = $1 AND stock >= $2;\nCOMMIT;",
        "ruleIds": [
          "r7"
        ]
      }
    ],
    "starterCode": "-- Migrasi 001: Skema Inti PostgreSQL TokoKarsa POS\n\n-- Langkah 1: Tabel products (UNIQUE sku, INTEGER price, CHECK stock >= 0)\n\n-- Langkah 2: Tabel orders (TIMESTAMPTZ created_at)\n\n-- Langkah 3: Junction table order_items (REFERENCES & unit_price)\n\n-- Langkah 4: CREATE INDEX performa laporan & Foreign Key\n\n-- Langkah 5: Blok transaksi ACID (BEGIN ... FOR UPDATE ... COMMIT)\n",
    "solutionCode": "-- Migrasi 001: Skema Inti PostgreSQL TokoKarsa POS\n\nCREATE TABLE products (\n  id SERIAL PRIMARY KEY,\n  sku TEXT NOT NULL UNIQUE,\n  name TEXT NOT NULL,\n  price INTEGER NOT NULL CHECK (price >= 0),\n  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),\n  is_active BOOLEAN NOT NULL DEFAULT TRUE,\n  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()\n);\n\nCREATE TABLE orders (\n  id SERIAL PRIMARY KEY,\n  invoice_number TEXT NOT NULL UNIQUE,\n  total_amount INTEGER NOT NULL CHECK (total_amount >= 0),\n  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()\n);\n\nCREATE TABLE order_items (\n  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,\n  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE RESTRICT,\n  qty INTEGER NOT NULL CHECK (qty > 0),\n  unit_price INTEGER NOT NULL CHECK (unit_price >= 0),\n  PRIMARY KEY (order_id, product_id)\n);\n\nCREATE INDEX idx_orders_created_at ON orders (created_at DESC);\nCREATE INDEX idx_order_items_product_id ON order_items (product_id);\n\n-- Pola Transaksi Checkout ACID Anti Race-Condition\nBEGIN;\n  SELECT id, price, stock FROM products WHERE sku = $1 FOR UPDATE;\n  UPDATE products SET stock = stock - $2, updated_at = NOW() WHERE id = $1 AND stock >= $2 RETURNING stock;\nCOMMIT;\n",
    "rules": [
      {
        "id": "r1",
        "label": "Menciptakan tabel products dengan SKU UNIQUE dan harga INTEGER",
        "anyPatterns": [
          "create table products",
          "unique"
        ]
      },
      {
        "id": "r2",
        "label": "Memasang constraint CHECK (stock >= 0)",
        "anyPatterns": [
          "check (stock >= 0)",
          "check(stock >= 0)"
        ]
      },
      {
        "id": "r3",
        "label": "Menciptakan tabel orders dengan stempel waktu TIMESTAMPTZ",
        "anyPatterns": [
          "create table orders",
          "timestamptz"
        ]
      },
      {
        "id": "r4",
        "label": "Menciptakan junction table order_items dengan Foreign Key REFERENCES",
        "anyPatterns": [
          "create table order_items",
          "references"
        ]
      },
      {
        "id": "r5",
        "label": "Menyimpan snapshot harga historis (unit_price)",
        "anyPatterns": [
          "unit_price"
        ]
      },
      {
        "id": "r6",
        "label": "Membuat minimal satu CREATE INDEX untuk optimasi query",
        "anyPatterns": [
          "create index"
        ]
      },
      {
        "id": "r7",
        "label": "Menulis blok transaksi ACID dengan BEGIN, FOR UPDATE, dan COMMIT",
        "anyPatterns": [
          "for update",
          "commit"
        ]
      }
    ],
    "expectedOutput": [
      "[PASS] Skema relasional 3NF + snapshot historis TokoKarsa valid untuk PostgreSQL.",
      "[PASS] Constraint CHECK (stock >= 0), UNIQUE, dan Foreign Key terpasang kokoh.",
      "[PASS] B-Tree Index dan transaksi ACID SELECT ... FOR UPDATE terverifikasi."
    ]
  },
  "quiz": [
    {
      "id": "f15-q1",
      "question": "Kenapa tipe data FLOAT/DOUBLE sebaiknya tidak dipakai untuk menyimpan harga barang dan uang di PostgreSQL?",
      "options": [
        "Karena PostgreSQL tidak mendukung tipe data FLOAT",
        "Karena representasi biner floating-point menimbulkan galat pembulatan desimal sehingga saldo kas bisa selisih",
        "Karena FLOAT membutuhkan ruang disk 100 kali lebih besar dari TEXT",
        "Karena FLOAT tidak bisa diurutkan dengan ORDER BY"
      ],
      "correctIndex": 1,
      "explanation": "Gunakan INTEGER/BIGINT (untuk Rupiah utuh atau satuan sen) atau NUMERIC(p, s) agar perhitungan finansial presisi 100% eksak."
    },
    {
      "id": "f15-q2",
      "question": "Mengapa tabel order_items WAJIB memiliki kolom unit_price padahal tabel products sudah memiliki kolom price?",
      "options": [
        "Agar ukuran tabel order_items lebih besar",
        "Sebagai snapshot historis sehingga kenaikan harga produk hari ini tidak merusak akurasi laporan omzet bulan lalu",
        "Karena SQL tidak mendukung JOIN antara order_items dan products",
        "Agar kasir bebas mengetik harga sembarangan saat checkout"
      ],
      "correctIndex": 1,
      "explanation": "Denormalisasi terkendali berupa snapshot harga menjaga integritas laporan akuntansi historis."
    },
    {
      "id": "f15-q3",
      "question": "Pemilik toko ingin melihat SEMUA produk aktif termasuk produk yang belum pernah laku terjual sama sekali bulan ini. Jenis JOIN dan fungsi apa yang paling tepat?",
      "options": [
        "INNER JOIN products ke order_items",
        "LEFT JOIN products ke agregasi order_items + COALESCE(total_qty, 0)",
        "CROSS JOIN tanpa klausa ON",
        "RIGHT JOIN tanpa WHERE"
      ],
      "correctIndex": 1,
      "explanation": "LEFT JOIN mempertahankan seluruh produk dari tabel kiri, dan COALESCE mengubah hasil NULL menjadi 0."
    },
    {
      "id": "f15-q4",
      "question": "Mengapa query `SELECT product_id, SUM(qty) FROM order_items WHERE SUM(qty) > 50 GROUP BY product_id` ditolak oleh PostgreSQL?",
      "options": [
        "Karena SUM tidak boleh dipakai pada kolom INTEGER",
        "Karena WHERE dieksekusi SEBELUM GROUP BY; filter terhadap hasil agregat wajib menggunakan klausa HAVING",
        "Karena kurang klausa LIMIT 10",
        "Karena nama kolom harus ditulis dengan huruf kapital semua"
      ],
      "correctIndex": 1,
      "explanation": "Urutan eksekusi SQL: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT."
    },
    {
      "id": "f15-q5",
      "question": "Dua kasir menjual 1 bungkus kopi terakhir di milidetik yang sama persis. Mekanisme PostgreSQL mana yang mencegah kedua transaksi sama-sama meloloskan pembelian?",
      "options": [
        "Menambahkan ORDER BY id DESC pada SELECT",
        "Membungkus checkout dalam transaksi BEGIN dan mengunci baris produk dengan SELECT ... FOR UPDATE (ditambah benteng CHECK stock >= 0)",
        "Mengubah kolom stock menjadi tipe TEXT",
        "Menjalankan dua perintah SELECT berturut-turut di JavaScript"
      ],
      "correctIndex": 1,
      "explanation": "Row-Level Lock (FOR UPDATE) memaksa transaksi kedua mengantre sampai transaksi pertama COMMIT/ROLLBACK sehingga membaca stok segar 0."
    },
    {
      "id": "f15-q6",
      "question": "Mengapa PostgreSQL tetap membutuhkan pembuatan Index manual pada kolom Foreign Key seperti order_items(product_id)?",
      "options": [
        "Karena PostgreSQL otomatis membuat index untuk Primary Key dan UNIQUE, tetapi TIDAK otomatis membuat index untuk kolom Foreign Key",
        "Karena tanpa index, perintah JOIN akan menimbulkan syntax error",
        "Karena Foreign Key hanya bekerja pada tipe data VARCHAR",
        "Karena index wajib dibuat ulang setiap pagi"
      ],
      "correctIndex": 0,
      "explanation": "Mengindeks kolom Foreign Key secara eksplisit mencegah Seq Scan saat melakukan JOIN atau memeriksa referensi relasi."
    },
    {
      "id": "f15-q7",
      "question": "Apa yang dimaksud dengan masalah N+1 Query di aplikasi backend?",
      "options": [
        "Database memiliki lebih dari 1 tabel",
        "Mengambil N baris induk dalam 1 query, lalu menjalankan N query tambahan di dalam loop untuk mengambil data anak masing-masing",
        "Menggunakan parameter $1 sampai $N dalam satu query",
        "Menambahkan 1 kolom baru ke tabel lama"
      ],
      "correctIndex": 1,
      "explanation": "N+1 Query membebani jaringan dan latency secara eksponensial; selesaikan dengan JOIN atau batch lookup WHERE order_id = ANY($1)."
    },
    {
      "id": "f15-q8",
      "question": "Bagaimana cara paling efektif mencegah Deadlock ketika 2 transaksi kasir sama-sama mengunci beberapa baris produk menggunakan FOR UPDATE?",
      "options": [
        "Menghapus seluruh constraint Foreign Key di database",
        "Selalu mengunci baris dalam urutan yang konsisten di semua transaksi (misalnya ORDER BY sku ASC sebelum FOR UPDATE)",
        "Mematikan fitur ACID di PostgreSQL",
        "Menjalankan seluruh transaksi tanpa BEGIN"
      ],
      "correctIndex": 1,
      "explanation": "Deadlock terjadi akibat siklus tunggu melingkar (A kunci 1 tunggu 2, B kunci 2 tunggu 1). Pengurutan kunci yang konsisten menghilangkan siklus tersebut."
    }
  ]
};
