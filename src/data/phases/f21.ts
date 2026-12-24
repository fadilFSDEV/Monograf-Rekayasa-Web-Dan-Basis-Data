import type { RawPhaseModule } from '../../types';

export const PHASE_F21: RawPhaseModule = {
  "id": 21,
  "blockId": "E",
  "status": "ready",
  "layer": "Blok E · Produksi",
  "title": "Deploy & Operasional Produksi",
  "shortTitle": "Deploy & Operasional",
  "subtitle": "Build produksi, caching, Docker multi-stage, CI/CD GitHub Actions, migrasi zero-downtime, backup & observabilitas. Memuat simulator, tantangan, misi, praktik laptop, dan kuis dari Fase 08 lama.",
  "estimatedMinutes": 1200,
  "posMilestone": "Pipeline CI/CD, image Docker produksi & rencana migrasi aman",
  "objectives": [
    "Menguasai alur kerja Git harian (branch, diff, commit atomik, stash, revert) sebagai sabuk pengaman saat memakai AI.",
    "Menjalankan debugging end-to-end secara ilmiah (Network -> Console -> Structured Logs -> SQL) tanpa menebak-nebak.",
    "Menulis Unit Test logika domain dan Integration Test endpoint API untuk mencegah regresi diam-diam.",
    "Memahami proses build produksi, asset hashing/caching HTTP, dan topologi deploy modern (CDN + Node + Managed PostgreSQL).",
    "Merancang migrasi skema database zero-downtime (Expand-Migrate-Contract), backup otomatis, serta endpoint health check."
  ],
  "simulatorId": "debug-deploy",
  "simulatorTitle": "Simulator Investigasi Bug End-to-End & Deploy Pipeline",
  "simulatorSubtitle": "Lacak insiden nyata \"Kasir gagal checkout 500\" dari DevTools Network -> Log Server -> Error PostgreSQL hingga lulus verifikasi tes dan health check.",
  "submodules": [
    {
      "id": "f21-m1",
      "code": "21.1",
      "title": "Build Produksi, Bundling, Caching HTTP & Optimasi Aset",
      "summary": "Apa yang sebenarnya dilakukan perintah npm run build (TypeScript stripping, Tree-Shaking, Minification, Content Hashing), serta cara mengatur Cache-Control tanpa membuat user terjebak versi lama.",
      "estimatedMinutes": 22,
      "paragraphs": [
        "Di mode pengembangan (`npm run dev`), Vite menyajikan puluhan file TypeScript secara mentah agar perubahan terlihat cepat. Namun di server produksi, browser TIDAK mengerti TypeScript/JSX dan sangat lambat jika harus mengunduh 150 file kecil terpisah. Di sinilah perintah `npm run build` bekerja: ia menjalankan 4 transformasi krusial — (1) Transpiling mengubah TS/JSX ke JavaScript standar, (2) Bundling menggabungkan modul-modul menjadi beberapa paket efisien, (3) Tree-Shaking membuang fungsi dari library yang tidak pernah Anda impor, dan (4) Minification memperkecil ukuran file hingga 70%+ dengan menghapus spasi serta menyingkat nama variabel lokal.",
        "Perhatikan nama file di folder `dist/assets/` setelah build: `index-8f3a9c21.js` dan `index-4b1d7e09.css`. Kode acak 8 karakter tersebut adalah Content Hash (sidik jari isi file). Selama isi kode tidak berubah, hash-nya tetap sama; begitu Anda mengubah 1 huruf saja, hash berubah menjadi nama file baru. Mekanisme jenius ini memungkinkan strategi Caching HTTP terbaik di dunia web!",
        "Aturan Caching Produksi: Untuk file aset ber-hash di `/assets/*`, pasang header `Cache-Control: public, max-age=31536000, immutable` (simpan di cache browser selama 1 tahun penuh sehingga kunjungan kedua memuat seketika 0ms!). SEBALIKNYA, untuk file `index.html`, WAJIB pasang `Cache-Control: no-cache` agar setiap kali Anda merilis versi baru TokoKarsa, browser selalu mengambil `index.html` segar yang menunjuk ke nama file JS hash terbaru—pengguna tidak akan pernah terjebak versi lama!",
        "Selain itu, aktifkan kompresi Gzip/Brotli di Reverse Proxy atau CDN serta lakukan Code Splitting (lazy loading halaman berat seperti halaman Grafik Laporan dengan `React.lazy`) agar layar Kasir utama memuat super cepat pada komputer kasir berspesifikasi rendah."
      ],
      "dissectedCode": {
        "title": "Bedah Penyajian Build Produksi & Header Cache-Control yang Tepat di Express",
        "language": "ts",
        "caption": "Menyajikan SPA React + API Express dalam satu server produksi dengan strategi caching tanpa bug versi basi.",
        "lines": [
          {
            "code": "import path from \"node:path\";",
            "syntaxFocus": "Modul path lintas-OS",
            "explanation": "Menggabungkan jalur direktori secara aman di Linux (/) maupun Windows (\\).",
            "whyUsed": "Menghindari bug jalur file gagal ditemukan saat pindah dari laptop Windows ke server cloud Linux."
          },
          {
            "code": "const distDir = path.resolve(process.cwd(), \"dist\");",
            "syntaxFocus": "Direktori hasil npm run build",
            "explanation": "Menunjuk secara absolut ke folder keluaran Vite berisi index.html dan folder assets/.",
            "whyUsed": "Memastikan server tetap menemukan aset statis dari direktori kerja mana pun ia dijalankan."
          },
          {
            "code": "app.use(\"/assets\", express.static(path.join(distDir, \"assets\"), {",
            "syntaxFocus": "Penyajian aset statis ber-hash",
            "explanation": "Melayani file JS/CSS hasil build yang namanya sudah mengandung content hash unik.",
            "whyUsed": "Aset statis tidak perlu masuk ke logika rute API atau database."
          },
          {
            "code": "  maxAge: \"1y\", immutable: true,",
            "syntaxFocus": "Cache Agresif 1 Tahun (Immutable)",
            "explanation": "Mengirim header Cache-Control: public, max-age=31536000, immutable agar browser menyimpan aset permanen.",
            "whyUsed": "Kunjungan ulang kasir nyaris instan tanpa mengunduh ulang bundle React."
          },
          {
            "code": "}));",
            "syntaxFocus": "Penutup static assets",
            "explanation": "Mengakhiri konfigurasi folder /assets.",
            "whyUsed": "Selanjutnya kita tangani index.html dengan kebijakan cache berlawanan."
          },
          {
            "code": "app.get(\"*\", (req, res, next) => {",
            "syntaxFocus": "SPA Fallback Route",
            "explanation": "Menangkap seluruh navigasi halaman frontend (seperti /pos, /inventory) agar tidak 404 saat di-refresh browser.",
            "whyUsed": "Client-side router React membutuhkan index.html pada semua URL non-API."
          },
          {
            "code": "  if (req.path.startsWith(\"/api/\")) return next();",
            "syntaxFocus": "Jangan tangkap rute /api/*",
            "explanation": "Membiarkan endpoint API yang salah ketik tetap jatuh ke handler 404 JSON, BUKAN mengembalikan halaman HTML!",
            "whyUsed": "Mencegah bug membingungkan di mana fetch(\"/api/typo\") mendapat HTML 200 lalu crash saat res.json()."
          },
          {
            "code": "  res.setHeader(\"Cache-Control\", \"no-cache\");",
            "syntaxFocus": "Cache-Control: no-cache untuk index.html",
            "explanation": "Memaksa browser selalu memvalidasi versi terbaru index.html ke server sebelum merender.",
            "whyUsed": "Begitu deploy versi baru selesai, semua kasir otomatis langsung mendapat versi terbaru!"
          },
          {
            "code": "  return res.sendFile(path.join(distDir, \"index.html\"));",
            "syntaxFocus": "Kirim entry point SPA",
            "explanation": "Mengirimkan file HTML utama yang memuat skrip JS dengan hash rilis terkini.",
            "whyUsed": "Menyempurnakan integrasi full-stack produksi."
          },
          {
            "code": "});",
            "syntaxFocus": "Penutup SPA fallback",
            "explanation": "Dipasang setelah semua rute /api/* dan sebelum error handler.",
            "whyUsed": "Arsitektur serving produksi standar industri."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Memberi Cache-Control 1 tahun pada index.html",
          "mistake": "Setelah Anda merilis perbaikan bug penting, browser kasir tetap menampilkan versi rusak dari minggu lalu sampai mereka menekan Hard Refresh!",
          "industryFix": "Cache 1 tahun HANYA untuk file ber-hash di /assets/*; selalu setel no-cache pada index.html."
        }
      ]
    },
    {
      "id": "f21-m5",
      "code": "21.5",
      "title": "Docker Multi-Stage, CI/CD GitHub Actions, Topologi Deploy & Health Check",
      "summary": "Membungkus aplikasi dengan Dockerfile multi-stage yang ringan, mengotomasi pemeriksaan kode lewat GitHub Actions CI/CD, serta menyiapkan /api/health dan Graceful Shutdown di produksi.",
      "estimatedMinutes": 30,
      "paragraphs": [
        "Agar aplikasi tidak pernah mengalami sindrom \"di laptop saya jalan, tapi di server gagal\", industri membungkus aplikasi menggunakan Docker. Dengan Multi-Stage Dockerfile, tahap pertama (builder) memasang seluruh devDependencies untuk mengompilasi TypeScript dan Vite, sedangkan tahap kedua (runner) hanya menyalin hasil kompilasi bersih (`dist/`) dan menjalankan proses sebagai user non-root (`USER node`) sehingga ukuran image ramping dan permukaan serangan keamanan sangat kecil.",
        "Sebelum image Docker di-deploy, setiap git push atau Pull Request wajib melewati gerbang penjaga otomatis bernama CI/CD (Continuous Integration / Continuous Deployment) seperti GitHub Actions (.github/workflows/ci.yml). Pipeline CI menyalakan kontainer PostgreSQL uji sementara, menjalankan `npm ci` (instalasi deterministik sesuai package-lock.json), `npm run typecheck`, `npm test`, dan `npm run build`. Jika satu saja tes gagal, tombol Merge/Deploy otomatis terkunci sehingga kode rusak tidak pernah bocor ke server kasir!",
        "Ketika aplikasi hidup di domain produksi (`https://kasir.tokokarsa.id`), empat komponen bekerja sama: DNS -> Reverse Proxy HTTPS (Cloudflare/Nginx/Load Balancer) -> Kontainer Node.js -> Managed PostgreSQL terpisah. Pastikan layanan menyediakan endpoint Health Check (`GET /api/health` yang menjalankan `SELECT 1`) serta menangani sinyal `SIGTERM` (Graceful Shutdown) agar saat terjadi rolling deploy, server menunggu transaksi kasir aktif selesai dulu sebelum menutup `pool.end()`."
      ],
      "table": {
        "caption": "Pipa Rilis & Topologi Produksi TokoKarsa POS",
        "headers": [
          "Komponen",
          "Peran di Produksi",
          "Catatan Kritis"
        ],
        "rows": [
          [
            "GitHub Actions CI",
            "Otomatis jalankan npm ci, typecheck, test, build di tiap PR",
            "Gunakan npm ci (bukan npm install) agar versi lockfile eksak"
          ],
          [
            "Multi-Stage Dockerfile",
            "Memisahkan tahap build TS/Vite dari image runtime ramping",
            "Jalankan dengan USER node (jangan root) & sertakan .dockerignore"
          ],
          [
            "DNS + Reverse Proxy (HTTPS)",
            "Menerima trafik port 443, TLS otomatis, meneruskan ke kontainer",
            "Aktifkan app.set(\"trust proxy\", 1) di Express"
          ],
          [
            "GET /api/health + SIGTERM",
            "Readiness check Load Balancer & penutupan koneksi halus",
            "SELECT 1 -> 200/503; server.close() + pool.end() saat redeploy"
          ]
        ]
      },
      "dissectedCode": {
        "title": "Bedah Endpoint /api/health & Graceful Shutdown (SIGTERM) Produksi",
        "language": "ts",
        "caption": "Dua mekanisme krusial agar proses redeploy tidak pernah memutus transaksi kasir yang sedang berlangsung.",
        "lines": [
          {
            "code": "app.get(\"/api/health\", async (_req, res) => {",
            "syntaxFocus": "Endpoint Health Check (Readiness)",
            "explanation": "Dipanggil secara berkala oleh load balancer / orchestrator untuk memantau kesehatan layanan.",
            "whyUsed": "Jika versi deploy baru salah DATABASE_URL, load balancer menahan trafik agar tetap di versi lama yang sehat."
          },
          {
            "code": "  try {",
            "syntaxFocus": "Uji koneksi database nyata",
            "explanation": "Memastikan bukan hanya proses Node.js yang hidup, tetapi saluran ke PostgreSQL juga aktif.",
            "whyUsed": "Mendeteksi gangguan database seketika dalam hitungan detik."
          },
          {
            "code": "    await pool.query(\"SELECT 1\");",
            "syntaxFocus": "Query ping teringan PostgreSQL",
            "explanation": "Menjalankan ekspresi konstan tanpa menyentuh tabel mana pun (< 1ms).",
            "whyUsed": "Tidak membebani CPU database walaupun dipanggil setiap 10 detik."
          },
          {
            "code": "    return res.status(200).json({ status: \"ok\", db: \"connected\", uptimeSec: Math.round(process.uptime()) });",
            "syntaxFocus": "200 OK — Siap Menerima Trafik",
            "explanation": "Memberi sinyal hijau bagi load balancer dan tim operasional.",
            "whyUsed": "Jangan bocorkan versi OS atau kredensial pada respons publik /api/health."
          },
          {
            "code": "  } catch {",
            "syntaxFocus": "Tangkap kegagalan koneksi DB",
            "explanation": "Jika PostgreSQL tak terjangkau, jangan biarkan endpoint ini menjawab 200 OK.",
            "whyUsed": "Memberi tahu platform cloud untuk memicu alarm atau restart otomatis."
          },
          {
            "code": "    return res.status(503).json({ status: \"degraded\", db: \"disconnected\" });",
            "syntaxFocus": "HTTP 503 Service Unavailable",
            "explanation": "Kode status resmi bahwa layanan sedang tidak siap melayani permintaan.",
            "whyUsed": "Load balancer otomatis berhenti mengirim request baru ke instance yang bermasalah."
          },
          {
            "code": "  }",
            "syntaxFocus": "Akhir blok health check",
            "explanation": "Menutup try-catch pemeriksaan kesehatan.",
            "whyUsed": "Sekarang perhatikan pola penutupan tertib server di bawah ini."
          },
          {
            "code": "});",
            "syntaxFocus": "Penutup rute /api/health",
            "explanation": "Endpoint monitoring siap dipakai.",
            "whyUsed": "Wajib ada di setiap layanan web profesional."
          },
          {
            "code": "function shutdown(signal: string) {",
            "syntaxFocus": "Graceful Shutdown Handler",
            "explanation": "Menutup server HTTP dan pool database secara halus saat menerima sinyal berhenti dari sistem operasi.",
            "whyUsed": "Mencegah transaksi kasir terpotong di tengah jalan saat proses deploy update baru."
          },
          {
            "code": "  console.log(JSON.stringify({ event: \"SHUTDOWN_START\", signal }));",
            "syntaxFocus": "Log terstruktur penutupan",
            "explanation": "Mencatat alasan penutupan server (SIGTERM dari deploy vs SIGINT dari Ctrl+C).",
            "whyUsed": "Membedakan restart normal karena deploy vs crash tak terduga."
          },
          {
            "code": "  server.close(async () => { await pool.end(); process.exit(0); });",
            "syntaxFocus": "server.close() + pool.end()",
            "explanation": "Menunggu seluruh request HTTP yang sedang berjalan selesai dulu, baru menutup koneksi PostgreSQL lalu keluar.",
            "whyUsed": "Menjamin tidak ada koneksi database menggantung (connection leak) saat rolling deployment."
          },
          {
            "code": "}",
            "syntaxFocus": "Penutup shutdown",
            "explanation": "Didaftarkan pada process.on(\"SIGTERM\", ...) dan process.on(\"SIGINT\", ...).",
            "whyUsed": "Standar emas aplikasi Node.js di Cloud Run, Kubernetes, Railway, maupun VPS."
          },
          {
            "code": "process.on(\"SIGTERM\", () => shutdown(\"SIGTERM\"));",
            "syntaxFocus": "Listener Sinyal SIGTERM Cloud",
            "explanation": "Menangkap sinyal penghentian lembut yang dikirim oleh Docker/Cloud sebelum mematikan kontainer.",
            "whyUsed": "Memberikan waktu bagi transaksi aktif untuk menyelesaikan COMMIT dengan aman."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Menyimpan gambar struk/upload di folder lokal disk kontainer",
          "mistake": "Pada platform cloud/PaaS modern, filesystem kontainer bersifat sementara (ephemeral): setiap kali redeploy, semua file yang disimpan di disk lokal terhapus bersih!",
          "industryFix": "Simpan data terstruktur di Managed PostgreSQL dan file/gambar biner di Object Storage (S3 / Cloud Storage / R2)."
        }
      ]
    },
    {
      "id": "f21-m7",
      "code": "21.7",
      "title": "Migrasi Database Zero-Downtime, Backup Otomatis & Observabilitas",
      "summary": "Cara mengubah struktur tabel PostgreSQL yang sudah berisi data pelanggan tanpa mematikan toko (pola Expand-Migrate-Contract), serta aturan emas backup yang wajib diuji pulih.",
      "estimatedMinutes": 28,
      "paragraphs": [
        "Mengubah struktur tabel saat aplikasi masih kosong di laptop sangat mudah: tinggal `DROP TABLE` lalu buat ulang. Namun di produksi saat TokoKarsa sudah menyimpan 200.000 struk penjualan, satu perintah migrasi yang ceroboh (seperti langsung `ALTER TABLE products RENAME COLUMN price TO sell_price` atau `DROP COLUMN`) akan seketika membuat aplikasi yang sedang berjalan meledak 500 di depan kasir!",
        "Semua perubahan skema database WAJIB tercatat sebagai file migrasi bernomor urut di Git (`001_init.sql`, `002_add_barcode.sql`, `003_add_indexes.sql`) yang dijalankan otomatis oleh migration tool—JANGAN mengklik ubah kolom manual di GUI produksi tanpa catatan migrasi!",
        "Untuk perubahan besar tanpa menghentikan toko (Zero-Downtime), gunakan pola industri Expand – Migrate – Contract dalam 3 rilis terpisah: (1) EXPAND: tambahkan kolom baru yang nullable terlebih dahulu (`ADD COLUMN sell_price INTEGER`), lalu deploy kode aplikasi yang menulis ke kolom lama DAN baru; (2) MIGRATE (Backfill): salin data lama ke kolom baru secara bertahap per batch kecil (misal 1.000 baris per batch agar tidak mengunci tabel), lalu deploy aplikasi yang membaca dari kolom baru; (3) CONTRACT: setelah yakin stabil dan tidak ada kode lama yang memakai kolom lama, barulah hapus kolom lama di rilis berikutnya. Selain itu, saat menambah index pada tabel produksi besar di PostgreSQL, gunakan `CREATE INDEX CONCURRENTLY` agar tidak memblokir kasir yang sedang melakukan INSERT/UPDATE!",
        "Terakhir, ingat pepatah pahit rekayasa infrastruktur: \"Backup yang belum pernah diuji restore sama saja dengan TIDAK PUNYA BACKUP.\" Aktifkan backup harian otomatis + Point-in-Time Recovery (PITR) pada Managed PostgreSQL, dan jadwalkan uji pemulihan berkala ke database staging. Lengkapi dengan Observabilitas dasar: alert otomatis saat rasio error 5xx melonjak atau waktu respons p95 melambat."
      ],
      "dissectedCode": {
        "title": "Bedah Migrasi Zero-Downtime (Expand-Migrate-Contract & CONCURRENTLY)",
        "language": "sql",
        "caption": "Cara profesional memodifikasi tabel produksi yang sedang aktif melayani ratusan transaksi per menit.",
        "lines": [
          {
            "code": "-- FASE 1 (EXPAND): Tambah kolom baru secara aman tanpa memutus versi aplikasi lama",
            "syntaxFocus": "Backward-Compatible DDL",
            "explanation": "Menambahkan kolom baru dengan DEFAULT atau NULL agar aplikasi versi lama yang belum tahu kolom ini tetap berjalan normal.",
            "whyUsed": "Pada PostgreSQL 11+, ADD COLUMN ... DEFAULT konstanta berjalan instan (metadata-only) tanpa menulis ulang seluruh tabel!"
          },
          {
            "code": "ALTER TABLE products ADD COLUMN IF NOT EXISTS min_stock_alert INTEGER NOT NULL DEFAULT 5 CHECK (min_stock_alert >= 0);",
            "syntaxFocus": "ADD COLUMN IF NOT EXISTS + DEFAULT",
            "explanation": "Idempoten (aman dijalankan ulang) dan langsung memberi batas peringatan stok menipis default 5 untuk seluruh produk.",
            "whyUsed": "Tidak menyebabkan downtime ataupun error pada query INSERT lama."
          },
          {
            "code": "-- Menambah Index di produksi tanpa mengunci transaksi kasir:",
            "syntaxFocus": "CREATE INDEX CONCURRENTLY",
            "explanation": "Membangun B-Tree Index di latar belakang sementara kasir tetap bebas melakukan INSERT/UPDATE pada tabel orders.",
            "whyUsed": "CREATE INDEX biasa menahan table write lock yang bisa membekukan seluruh kasir selama beberapa menit pada tabel jutaan baris!"
          },
          {
            "code": "CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_orders_invoice_number ON orders (invoice_number);",
            "syntaxFocus": "CONCURRENTLY IF NOT EXISTS",
            "explanation": "Membuat index pencarian nomor struk secara aman di jam operasional toko (catatan: harus dijalankan di luar blok BEGIN).",
            "whyUsed": "Menghindari insiden downtime tak terduga saat optimasi performa di produksi."
          },
          {
            "code": "-- FASE 2 (MIGRATE): Backfill data historis secara bertahap (hindari UPDATE 1 juta baris sekaligus!)",
            "syntaxFocus": "Batched Backfill Anti-Lock",
            "explanation": "Memperbarui baris lama dalam potongan kecil (misalnya 1.000 baris per eksekusi) agar tidak memicu table bloat & lock panjang.",
            "whyUsed": "Menjaga performa database tetap stabil untuk pelanggan aktif selama migrasi."
          },
          {
            "code": "UPDATE products SET min_stock_alert = 10 WHERE id IN (SELECT id FROM products WHERE min_stock_alert = 5 AND category_id = 1 LIMIT 1000);",
            "syntaxFocus": "LIMIT 1000 per batch",
            "explanation": "Membatasi jumlah baris yang dikunci pada setiap iterasi migrasi data.",
            "whyUsed": "Pola standar migrasi data berskala besar di PostgreSQL."
          },
          {
            "code": "-- FASE 3 (CONTRACT): Hapus kolom lama HANYA SETELAH seluruh server sudah memakai kolom baru",
            "syntaxFocus": "Penghapusan Terakhir yang Aman",
            "explanation": "Memastikan tidak ada satu pun query aktif yang masih merujuk kolom lama sebelum dihapus permanen.",
            "whyUsed": "Menjamin nol error 500 selama masa transisi rolling deployment."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Menjalankan ALTER TABLE ... RENAME COLUMN langsung pada produksi aktif",
          "mistake": "Begitu kolom berganti nama, semua instance server yang masih menjalankan kode versi lama langsung gagal query 500 seketika!",
          "industryFix": "Gunakan pola 3 tahap Expand -> Migrate -> Contract dan simpan setiap langkah sebagai file migrasi bernomor di Git."
        }
      ],
      "includeSimulator": true
    }
  ],
  "challenge": {
    "title": "Lengkapi Unit Test Checkout & Endpoint /api/health Produksi TokoKarsa",
    "fileName": "checkout.test.ts",
    "language": "ts",
    "context": "Lengkapi 5 bagian kosong pada rangkaian pengujian Vitest dan konfigurasi health check produksi berikut agar seluruh regresi bisnis dan kesiapan server terverifikasi otomatis.",
    "lines": [
      {
        "lineNumber": 1,
        "parts": [
          {
            "type": "text",
            "value": "it(\"menolak qty negatif atau nol\", () => {"
          }
        ]
      },
      {
        "lineNumber": 2,
        "parts": [
          {
            "type": "text",
            "value": "  "
          },
          {
            "type": "blank",
            "blankId": "b1"
          },
          {
            "type": "text",
            "value": "(() => validateQty(-2))."
          },
          {
            "type": "blank",
            "blankId": "b2"
          },
          {
            "type": "text",
            "value": "();"
          }
        ]
      },
      {
        "lineNumber": 3,
        "parts": [
          {
            "type": "text",
            "value": "});"
          }
        ]
      },
      {
        "lineNumber": 4,
        "parts": [
          {
            "type": "text",
            "value": "// Health check produksi memverifikasi PostgreSQL:"
          }
        ]
      },
      {
        "lineNumber": 5,
        "parts": [
          {
            "type": "text",
            "value": "app.get(\"/api/"
          },
          {
            "type": "blank",
            "blankId": "b3"
          },
          {
            "type": "text",
            "value": "\", async (_req, res) => {"
          }
        ]
      },
      {
        "lineNumber": 6,
        "parts": [
          {
            "type": "text",
            "value": "  try { await pool.query(\"SELECT 1\"); return res.status(200).json({ status: \"ok\" }); }"
          }
        ]
      },
      {
        "lineNumber": 7,
        "parts": [
          {
            "type": "text",
            "value": "  catch { return res.status("
          },
          {
            "type": "blank",
            "blankId": "b4"
          },
          {
            "type": "text",
            "value": ").json({ status: \"degraded\" }); }"
          }
        ]
      },
      {
        "lineNumber": 8,
        "parts": [
          {
            "type": "text",
            "value": "});"
          }
        ]
      },
      {
        "lineNumber": 9,
        "parts": [
          {
            "type": "text",
            "value": "// Index produksi tanpa memblokir transaksi kasir:"
          }
        ]
      },
      {
        "lineNumber": 10,
        "parts": [
          {
            "type": "text",
            "value": "CREATE INDEX "
          },
          {
            "type": "blank",
            "blankId": "b5"
          },
          {
            "type": "text",
            "value": " idx_orders_created ON orders (created_at DESC);"
          }
        ]
      }
    ],
    "blanks": {
      "b1": {
        "id": "b1",
        "placeholder": "fungsi uji",
        "acceptedAnswers": [
          "expect"
        ],
        "hint": "Fungsi asersi utama pada Vitest/Jest untuk memeriksa nilai atau error.",
        "widthCh": 9
      },
      "b2": {
        "id": "b2",
        "placeholder": "matcher error",
        "acceptedAnswers": [
          "tothrow",
          "toThrow"
        ],
        "hint": "Matcher Vitest/Jest untuk memastikan fungsi melempar pengecualian (exception).",
        "widthCh": 11
      },
      "b3": {
        "id": "b3",
        "placeholder": "path",
        "acceptedAnswers": [
          "health"
        ],
        "hint": "Nama standar endpoint pemeriksaan kesiapan layanan untuk Load Balancer.",
        "widthCh": 9
      },
      "b4": {
        "id": "b4",
        "placeholder": "kode",
        "acceptedAnswers": [
          "503"
        ],
        "hint": "Kode status HTTP saat database terputus / layanan tidak siap (Service Unavailable).",
        "widthCh": 6
      },
      "b5": {
        "id": "b5",
        "placeholder": "opsi PG",
        "acceptedAnswers": [
          "concurrently"
        ],
        "hint": "Kata kunci PostgreSQL agar pembuatan index tidak mengunci transaksi INSERT/UPDATE aktif.",
        "widthCh": 15
      }
    },
    "expectedOutput": [
      "[OK] Pengujian asersi expect(() => ...).toThrow() lulus memverifikasi penolakan qty negatif.",
      "[OK] Endpoint /api/health memeriksa SELECT 1 dan membalas 503 saat DB terputus.",
      "[OK] Pembuatan index memakai CONCURRENTLY agar aman di jam sibuk toko."
    ]
  },
  "scratchMission": {
    "title": "Bangun Suite Tes Otomatis & Health Check Produksi TokoKarsa dari Nol",
    "milestoneName": "Milestone 07 · Pengujian Otomatis & Kesiapan Deploy",
    "scenario": "Tulis file tests/posProduction.test.ts yang mencakup: (1) blok describe & minimal 2 kasus uji it() (Happy Path perhitungan subtotal + Sad Path penolakan stok kurang/qty negatif memakai expect & toThrow), serta (2) implementasi ringkas handler /api/health yang mengecek SELECT 1 dan membalas 200 / 503 beserta penanganan sinyal SIGTERM.",
    "fileName": "tests/posProduction.test.ts",
    "requirements": [
      "Gunakan struktur describe dan minimal dua blok it() mengikuti pola Arrange-Act-Assert.",
      "Uji skenario Happy Path perhitungan total belanja memakai expect(...).toBe(...) atau toEqual(...).",
      "Uji skenario Sad Path (stok tidak cukup atau qty <= 0) memakai expect(() => ...).toThrow().",
      "Sertakan fungsi cek kesiapan /api/health yang menjalankan SELECT 1 dan mengembalikan status 200 atau 503.",
      "Sertakan mekanisme penutupan lembut (SIGTERM + pool.end())."
    ],
    "guidedSteps": [
      {
        "stepNumber": 1,
        "title": "Siapkan Blok describe & Kasus Happy Path (AAA)",
        "instruction": "Impor describe, it, expect dari \"vitest\", buat blok describe(\"Checkout TokoKarsa\", ...) lalu tulis kasus it() pertama untuk memverifikasi perhitungan total belanja normal dengan expect(...).toBe(...).",
        "whyItMatters": "Menjamin rumus perhitungan uang kasir tidak diam-diam rusak ketika kode di-refactor di masa depan.",
        "syntaxTip": "describe(\"Checkout TokoKarsa\", () => {\n  it(\"menghitung total belanja normal\", () => {\n    expect(calcTotal([{ price: 20000, qty: 2 }])).toBe(40000);\n  });\n});",
        "ruleIds": [
          "r1",
          "r2"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Tambahkan Kasus Sad Path (Penolakan Stok Kurang / Qty Negatif)",
        "instruction": "Tambahkan blok it() kedua yang memastikan input qty <= 0 atau melebihi stok melempar error menggunakan expect(() => ...).toThrow().",
        "whyItMatters": "Edge case & sad path adalah tempat bug finansial paling sering bersembunyi.",
        "syntaxTip": "it(\"menolak qty negatif\", () => {\n  expect(() => calcTotal([{ price: 20000, qty: -1 }])).toThrow();\n});",
        "ruleIds": [
          "r3"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Tulis Handler Health Check Produksi (SELECT 1 -> 200 / 503)",
        "instruction": "Buat fungsi async checkHealth(pool) atau rute /api/health yang menjalankan await pool.query(\"SELECT 1\"), mengembalikan status 200 jika sehat dan 503 jika gagal.",
        "whyItMatters": "Memungkinkan platform cloud dan load balancer mendeteksi gangguan database secara otomatis sebelum mengarahkan kasir ke server rusak.",
        "syntaxTip": "try { await pool.query(\"SELECT 1\"); return { status: 200 }; } catch { return { status: 503 }; }",
        "ruleIds": [
          "r4"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Tambahkan Graceful Shutdown (SIGTERM + pool.end)",
        "instruction": "Daftarkan penanganan sinyal SIGTERM yang menutup server dan memanggil await pool.end() sebelum proses berakhir.",
        "whyItMatters": "Mencegah transaksi kasir terpotong di tengah jalan saat server di-redeploy.",
        "syntaxTip": "process.on(\"SIGTERM\", async () => { await pool.end(); process.exit(0); });",
        "ruleIds": [
          "r5"
        ]
      }
    ],
    "starterCode": "import { describe, expect, it } from 'vitest';\n\nfunction calcTotal(items: Array<{ price: number; qty: number; stock: number }>): number {\n  let total = 0;\n  for (const item of items) {\n    if (!Number.isInteger(item.qty) || item.qty <= 0) throw new Error('Qty tidak valid');\n    if (item.qty > item.stock) throw new Error('Stok tidak cukup');\n    total += item.price * item.qty;\n  }\n  return total;\n}\n\n// Langkah 1 & 2: Tulis describe + it() Happy Path & Sad Path (expect / toThrow)\n\n// Langkah 3: Fungsi health check (/api/health dengan SELECT 1 -> 200 / 503)\n\n// Langkah 4: Graceful shutdown SIGTERM + pool.end()\n",
    "solutionCode": "import { describe, expect, it } from 'vitest';\n\nfunction calcTotal(items: Array<{ price: number; qty: number; stock: number }>): number {\n  let total = 0;\n  for (const item of items) {\n    if (!Number.isInteger(item.qty) || item.qty <= 0) throw new Error('Qty tidak valid');\n    if (item.qty > item.stock) throw new Error('Stok tidak cukup');\n    total += item.price * item.qty;\n  }\n  return total;\n}\n\ndescribe('Checkout TokoKarsa — Verifikasi Bisnis', () => {\n  it('menghitung total belanja normal secara presisi', () => {\n    const total = calcTotal([\n      { price: 28000, qty: 2, stock: 10 },\n      { price: 15000, qty: 1, stock: 5 },\n    ]);\n    expect(total).toBe(71000);\n  });\n\n  it('menolak transaksi saat kuantitas melebihi stok atau negatif', () => {\n    expect(() => calcTotal([{ price: 28000, qty: 5, stock: 2 }])).toThrow(/stok/i);\n    expect(() => calcTotal([{ price: 28000, qty: -1, stock: 10 }])).toThrow(/qty/i);\n  });\n});\n\nexport async function handleHealthCheck(pool: { query: (sql: string) => Promise<unknown> }) {\n  try {\n    await pool.query('SELECT 1');\n    return { statusCode: 200, body: { status: 'ok', db: 'connected' } };\n  } catch {\n    return { statusCode: 503, body: { status: 'degraded', db: 'disconnected' } };\n  }\n}\n\nexport function registerGracefulShutdown(pool: { end: () => Promise<void> }) {\n  process.on('SIGTERM', async () => {\n    await pool.end();\n    process.exit(0);\n  });\n}\n",
    "rules": [
      {
        "id": "r1",
        "label": "Menggunakan blok describe() dan it() untuk pengelompokan tes",
        "anyPatterns": [
          "describe(",
          "it("
        ]
      },
      {
        "id": "r2",
        "label": "Menguji skenario Happy Path dengan expect(...).toBe/toEqual",
        "anyPatterns": [
          ".tobe(",
          ".toequal("
        ]
      },
      {
        "id": "r3",
        "label": "Menguji skenario Sad Path / penolakan error dengan .toThrow",
        "anyPatterns": [
          ".tothrow("
        ]
      },
      {
        "id": "r4",
        "label": "Health check memverifikasi SELECT 1 dan menangani status 200 / 503",
        "anyPatterns": [
          "select 1",
          "503"
        ]
      },
      {
        "id": "r5",
        "label": "Menerapkan Graceful Shutdown menangkap SIGTERM dan memanggil pool.end()",
        "anyPatterns": [
          "sigterm",
          "pool.end("
        ]
      }
    ],
    "expectedOutput": [
      "[PASS] Suite Vitest menguji jalur sukses sekaligus jalur penolakan stok/qty.",
      "[PASS] Health check aktif memvalidasi koneksi PostgreSQL (200 / 503).",
      "[PASS] Graceful shutdown SIGTERM melindungi transaksi aktif saat redeploy."
    ]
  },
  "quiz": [
    {
      "id": "f21-q1",
      "question": "Mengapa bekerja di branch Git terpisah dan rutin menjalankan git diff sangat penting ketika menggunakan bantuan AI coding?",
      "options": [
        "Karena AI tidak bisa berjalan tanpa koneksi GitHub",
        "Agar branch main tetap stabil dan Anda dapat memeriksa baris demi baris serta membatalkan perubahan dengan aman jika AI merusak fitur lain",
        "Agar ukuran bundel JavaScript otomatis mengecil",
        "Karena Git otomatis menulis seluruh kode backend"
      ],
      "correctIndex": 1,
      "explanation": "Branch fitur + git diff + commit atomik memberi kendali penuh dan jaring pengaman instan terhadap perubahan AI yang tak diinginkan."
    },
    {
      "id": "f21-q2",
      "question": "Kasir melapor tombol Bayar gagal. Di DevTools Network Anda melihat POST /api/orders mengembalikan 500, sementara di log server muncul kode PostgreSQL 23514. Apa langkah diagnosa yang paling tepat?",
      "options": [
        "Mengubah warna tombol CSS di React",
        "Memeriksa pelanggaran CHECK constraint PostgreSQL (misal stock >= 0 atau qty > 0) pada query checkout",
        "Menghapus seluruh tabel orders di produksi",
        "Meminta kasir mengganti browser ke Firefox"
      ],
      "correctIndex": 1,
      "explanation": "Kode SQLSTATE 23514 menandakan check_violation pada database — investigasi langsung terfokus ke validasi & operasi stok."
    },
    {
      "id": "f21-q3",
      "question": "Apa perbedaan aman antara `git revert` dan `git reset --hard` ketika ingin membatalkan rilis bug yang sudah ter-push ke branch main?",
      "options": [
        "Keduanya identik 100%",
        "git revert membuat commit baru berisi kebalikan perubahan tanpa menulis ulang sejarah publik, sehingga aman untuk branch main bersama",
        "git reset --hard lebih disarankan untuk branch produksi bersama",
        "git revert menghapus seluruh repositori secara permanen"
      ],
      "correctIndex": 1,
      "explanation": "git revert menjaga integritas sejarah commit publik dan dapat diaudit, sedangkan reset --hard pada branch bersama berisiko menghancurkan pekerjaan tim."
    },
    {
      "id": "f21-q4",
      "question": "Mengapa file `index.html` hasil build SPA harus diberi header `Cache-Control: no-cache`, sementara file `/assets/index-8f3a9c.js` diberi `max-age=31536000, immutable`?",
      "options": [
        "Karena browser tidak bisa men-cache file .js",
        "Agar aset ber-hash dimuat instan dari cache lokal, namun browser selalu mengecek index.html terbaru setiap kali ada rilis baru",
        "Agar server menghabiskan bandwidth lebih banyak",
        "Karena index.html ukurannya lebih besar dari file JS"
      ],
      "correctIndex": 1,
      "explanation": "Content hashing + no-cache pada index.html menggabungkan kecepatan cache 1 tahun dengan pembaruan rilis instan bebas versi basi."
    },
    {
      "id": "f21-q5",
      "question": "Apa tujuan utama endpoint `GET /api/health` yang menjalankan `SELECT 1` ke PostgreSQL?",
      "options": [
        "Untuk menampilkan jumlah penjualan bulanan ke publik",
        "Memberi sinyal kesiapan real-time (200 OK / 503) ke Load Balancer agar trafik hanya diarahkan ke server yang sehat dan terhubung DB",
        "Untuk menghapus sesi kasir yang sudah kadaluarsa",
        "Untuk mengompresi file CSS secara otomatis"
      ],
      "correctIndex": 1,
      "explanation": "Health check yang memeriksa dependensi inti (DB) mencegah load balancer mengirim pelanggan ke instance rusak saat deploy."
    },
    {
      "id": "f21-q6",
      "question": "Mengapa perintah `CREATE INDEX CONCURRENTLY` wajib dipilih saat menambahkan index baru pada tabel `orders` produksi yang sedang sibuk?",
      "options": [
        "Karena sintaksnya lebih pendek",
        "Karena membangun index di latar belakang tanpa mengunci transaksi INSERT/UPDATE kasir yang sedang berjalan",
        "Karena tidak memakan ruang disk sama sekali",
        "Karena otomatis menghapus duplikat data di tabel"
      ],
      "correctIndex": 1,
      "explanation": "CREATE INDEX biasa memasang write lock yang bisa menghentikan seluruh kasir selama proses indeksing berlangsung."
    },
    {
      "id": "f21-q7",
      "question": "Bagaimana pola migrasi database Zero-Downtime `Expand – Migrate – Contract` mengganti nama/struktur kolom secara aman?",
      "options": [
        "Langsung RENAME COLUMN di jam sibuk lalu restart server",
        "Tambah kolom baru dulu (Expand), salin & tulis ganda data bertahap (Migrate), lalu hapus kolom lama setelah semua server pindah (Contract)",
        "Matikan toko selama 3 hari dan ketik ulang semua struk",
        "Hapus seluruh database dan mulai dari 0"
      ],
      "correctIndex": 1,
      "explanation": "Memecah perubahan skema menjadi 3 langkah backward-compatible menjamin nol error 500 selama rolling deployment."
    },
    {
      "id": "f21-q8",
      "question": "Mengapa menangkap sinyal `SIGTERM` (Graceful Shutdown) penting bagi server Node.js di produksi?",
      "options": [
        "Untuk memaksa server restart setiap 5 menit",
        "Agar saat redeploy server menunggu transaksi HTTP aktif selesai dan menutup pool PostgreSQL dengan rapi sebelum mati",
        "Untuk memblokir semua akses dari jaringan lokal",
        "Untuk menggantikan kebutuhan unit testing"
      ],
      "correctIndex": 1,
      "explanation": "Graceful shutdown mencegah transaksi kasir terputus mendadak di tengah proses COMMIT saat platform cloud mengganti kontainer."
    }
  ]
};
