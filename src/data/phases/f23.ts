import type { RawPhaseModule } from '../../types';
import {
  createDraftChallenge,
  createDraftHandsOnLab,
  createDraftQuiz,
  createDraftScratchMission,
} from './draftPlaceholder';

const TITLE = "Capstone TokoKarsa POS & Langkah Karier";

export const PHASE_F23: RawPhaseModule = {
  id: 23,
  blockId: "F",
  status: 'partial',
  layer: "Blok F · Capstone & Karier",
  title: TITLE,
  shortTitle: "Capstone & Karier",
  subtitle: "Dokumen kontrak mini (PRD/ERD/REST), strategi vertical slice, checklist peluncuran, portofolio & langkah karier. Saat ini berisi materi awal hasil pemindahan dari kurikulum lama.",
  estimatedMinutes: 2160,
  posMilestone: "Capstone utuh TokoKarsa POS siap dipamerkan di portofolio",
  objectives: [
    "Materi awal hasil pemindahan sudah tersedia. Sub-modul baru, latihan kode, praktik laptop, dan kuis lengkap akan dilengkapi pada sesi S24.",
  ],
  submodules: [
  {
    "id": "f23-m1",
    "code": "23.1",
    "title": "Menulis Dokumen Kontrak Mini: PRD + ERD SQL + Kontrak REST API",
    "summary": "Sebelum menyentuh editor kode, susun satu dokumen 1–2 halaman yang menjadi \"Konstitusi Proyek\" bagi Anda dan setiap sesi AI.",
    "estimatedMinutes": 25,
    "paragraphs": [
      "Kesalahan terbesar saat membangun proyek dari nol adalah langsung membuka editor kode dan mengetik file pertama tanpa menyepakati desain data dan kontrak antar-lapisan. Akibatnya, di hari ke-3 Anda sadar kolom `price` ternyata butuh snapshot historis, nama field frontend `unitPrice` tidak cocok dengan backend `unit_price`, dan peran staf gudang belum dipikirkan. Merombak pondasi di tengah jalan memakan waktu 5x lebih lama daripada merancangnya 30 menit di awal.",
      "Tidak perlu dokumen panjang 80 halaman. Cukup tulis satu file `docs/ARCHITECTURE_SPEC.md` (1–2 halaman) berisi 4 bagian: (1) PRD singkat — siapa penggunanya (Kasir, Gudang, Owner) dan alur utama versi awal; (2) Skema ERD PostgreSQL (`CREATE TABLE` lengkap dengan PK, FK, `CHECK`, dan Index); (3) Daftar endpoint API (Method, Path, Request/Response JSON, dan status error); serta (4) aturan akses dan batasan bisnis (misalnya stok tidak boleh minus dan harga struk lama tidak ikut berubah).",
      "Keajaiban file `docs/ARCHITECTURE_SPEC.md` ini luar biasa: setiap kali Anda memulai sesi chat AI baru atau pindah alat AI lain, Anda cukup melampirkan dokumen spesifikasi singkat tersebut. Seketika AI langsung memahami seluruh arsitektur proyek Anda secara seragam tanpa pernah mencampuradukkan konvensi nama kolom atau status HTTP!"
    ],
    "dissectedCode": {
      "title": "Bedah Struktur Konstitusi Proyek (ARCHITECTURE_SPEC.md) TokoKarsa POS",
      "language": "markdown",
      "caption": "Dokumen ringkas 1 halaman yang menjaga keselarasan Frontend, Backend, PostgreSQL, dan AI di sepanjang proyek.",
      "lines": [
        {
          "code": "# Spesifikasi Arsitektur TokoKarsa POS (MVP v1)",
          "syntaxFocus": "Single Source of Truth Proyek",
          "explanation": "Judul dokumen yang menetapkan cakupan v1 agar fitur tidak melebar tak terkendali (anti scope creep).",
          "whyUsed": "Fokus menyelesaikan alur kasir + stok end-to-end terlebih dahulu sebelum fitur tambahan."
        },
        {
          "code": "## 1. Peran & Hak Akses (RBAC)",
          "syntaxFocus": "Definisi Aktor & Batas Izin",
          "explanation": "Menetapkan secara tegas 3 peran (CASHIER, INVENTORY, OWNER) beserta batasan akses tiap endpoint.",
          "whyUsed": "Menjadi rujukan langsung saat menulis middleware requireRole dan pengujian otorisasi."
        },
        {
          "code": "- CASHIER: baca katalog, buat checkout, lihat struk sendiri (Anti-IDOR).",
          "syntaxFocus": "Aturan Least Privilege Kasir",
          "explanation": "Kasir tidak boleh mengubah harga master barang atau menghapus struk.",
          "whyUsed": "Mencegah kecurangan operasional maupun kesalahan klik di meja kasir."
        },
        {
          "code": "- INVENTORY: kelola master produk & penyesuaian stok (tercatat di stock_movements).",
          "syntaxFocus": "Pemisahan Tugas Gudang",
          "explanation": "Setiap perubahan stok wajib meninggalkan jejak audit reason (RESTOCK / OPNAME / DAMAGE).",
          "whyUsed": "Memudahkan rekonsiliasi selisih gudang bulanan."
        },
        {
          "code": "## 2. Invarian Bisnis Tak Boleh Dilanggar",
          "syntaxFocus": "Hukum Fisika Aplikasi",
          "explanation": "Daftar kebenaran mutlak yang harus dijaga di semua lapisan (Validator, Service, dan SQL Constraint).",
          "whyUsed": "Setiap kali mengaudit kode AI, Anda mencocokkannya langsung terhadap daftar invarian ini."
        },
        {
          "code": "1) Semua angka Rupiah bertipe INTEGER (haram FLOAT).",
          "syntaxFocus": "Invarian Finansial",
          "explanation": "Menghilangkan perdebatan tipe data di seluruh tabel SQL dan respons API.",
          "whyUsed": "Akurasi pembukuan 100%."
        },
        {
          "code": "2) Stok tidak boleh negatif (CHECK stock >= 0 + FOR UPDATE).",
          "syntaxFocus": "Invarian Konkurensi",
          "explanation": "Menjamin tidak pernah terjadi penjualan barang fiktif oleh dua kasir serentak.",
          "whyUsed": "Melindungi reputasi dan akurasi gudang."
        },
        {
          "code": "3) Harga pada order_items bersifat snapshot abadi (unit_price).",
          "syntaxFocus": "Invarian Histori",
          "explanation": "Kenaikan harga produk masa depan tidak boleh mengubah nilai struk masa lalu.",
          "whyUsed": "Kewajiban standar sistem POS & akuntansi."
        },
        {
          "code": "## 3. Kontrak Endpoint & Amplop Respons",
          "syntaxFocus": "Kesepakatan Frontend <-> Backend",
          "explanation": "Sukses: { \"data\": ..., \"meta\"?: ... } | Error: { \"error\": { \"code\": \"...\", \"message\": \"...\" } }.",
          "whyUsed": "Frontend hanya perlu menulis 1 helper fetch client untuk seluruh 20+ endpoint."
        }
      ]
    },
    "pitfalls": [
      {
        "title": "Tidak mendokumentasikan format amplop JSON dan konvensi nama field",
        "mistake": "Endpoint pertama memakai camelCase { totalAmount }, endpoint kedua snake_case { total_amount }, membuat frontend penuh logika tambal sulam.",
        "industryFix": "Tetapkan di spesifikasi: snake_case di PostgreSQL, camelCase konsisten di kontrak JSON API + TypeScript."
      }
    ]
  },
  {
    "id": "f23-m2",
    "code": "23.2",
    "title": "Strategi Vertical Slice: Membangun Fitur Tipis Ujung-ke-Ujung",
    "summary": "Mengapa membangun \"seluruh halaman frontend dulu selama 2 minggu baru backend\" sering gagal integrasi, dan bagaimana Vertical Slice memberi aplikasi bekerja nyata di setiap hari.",
    "estimatedMinutes": 24,
    "paragraphs": [
      "Cara tradisional yang sering menjebak pemula disebut Horizontal Layering: minggu pertama membuat 10 halaman UI React penuh data palsu (mock), minggu kedua membuat seluruh tabel database, lalu minggu ketiga baru mencoba menyambungkannya—dan ternyata bentuk datanya tidak cocok semua sehingga 40% UI harus ditulis ulang!",
      "Insinyur modern membangun aplikasi menggunakan strategi Vertical Slice (Irisan Vertikal). Alih-alih menyelesaikan 100% tampilan dulu, Anda membangun SATU alur bisnis lengkap dari bawah ke atas (PostgreSQL -> Repository -> Service -> API -> React UI -> Tes -> Commit) sampai benar-benar bekerja nyata di browser sebelum lanjut ke irisan berikutnya!",
      "Lihat urutan 5 Vertical Slice paling efektif untuk membangun TokoKarsa POS dari nol sampai selesai: Slice 1 (Fondasi & Katalog Read-Only: tabel products + GET /api/products + layar daftar produk + /api/health); Slice 2 (Autentikasi & RBAC: tabel users/sessions + login HttpOnly Cookie + middleware requireRole); Slice 3 (Jantung Bisnis — Checkout ACID: tabel orders/order_items + POST /api/orders dengan FOR UPDATE + keranjang kasir React anti double-submit); Slice 4 (Manajemen Inventaris & Buku Besar Stok: PATCH stok + stock_movements + layar gudang); Slice 5 (Dashboard Laporan Owner & Deploy Produksi: CTE omzet harian + backup & deploy).",
      "Keuntungan Vertical Slice di era AI sangat luar biasa: di akhir setiap irisan (1–2 jam kerja), Anda memiliki aplikasi nyata yang bisa dijalankan, diuji dari klik tombol sampai baris PostgreSQL, dan di-commit bersih ke Git. Risiko proyek mangkrak di tengah jalan turun mendekati nol!"
    ],
    "table": {
      "caption": "Rencana Eksekusi 5 Vertical Slice TokoKarsa POS",
      "headers": [
        "Slice",
        "Lapisan DB + Backend",
        "Lapisan Frontend + Tes",
        "Bukti Selesai (Commit)"
      ],
      "rows": [
        [
          "Slice 1: Katalog",
          "Tabel products + GET /api/products?q= + /api/health",
          "Layar pencarian katalog (4 kondisi UI)",
          "Ketik \"kopi\" muncul data nyata dari PG"
        ],
        [
          "Slice 2: Auth & RBAC",
          "Tabel users/sessions + bcrypt + Cookie + requireRole",
          "Halaman Login & proteksi rute",
          "Kasir ditolak 403 saat akses rute Owner"
        ],
        [
          "Slice 3: Checkout ACID",
          "Tabel orders/order_items + BEGIN/FOR UPDATE",
          "Keranjang kasir + tombol anti double-submit",
          "Bayar -> struk tersimpan & stok berkurang"
        ],
        [
          "Slice 4: Gudang",
          "Tabel stock_movements + PATCH stok (INVENTORY)",
          "Form restok/opname & riwayat mutasi",
          "Setiap ubah stok tercatat di buku besar"
        ],
        [
          "Slice 5: Laporan & Live",
          "Query CTE omzet harian + Composite Index",
          "Halaman laporan Owner + deploy HTTPS",
          "Live di domain produksi & /api/health 200"
        ]
      ]
    },
    "dissectedCode": {
      "title": "Bedah Urutan Implementasi 1 Vertical Slice (Slice 3: Checkout) dalam 6 Langkah",
      "language": "bash",
      "caption": "Pola ritme kerja berulang yang menjaga kode tetap bersih, teruji, dan terkendali.",
      "lines": [
        {
          "code": "# 1. Buat branch khusus untuk Slice 3",
          "syntaxFocus": "Isolasi per Vertical Slice",
          "explanation": "Satu irisan fitur = satu branch terfokus sehingga mudah direview dan digabungkan ke main.",
          "whyUsed": "Menghindari branch panjang berumur berminggu-minggu yang penuh konflik merge."
        },
        {
          "code": "git checkout -b feat/slice-3-checkout-acid",
          "syntaxFocus": "Branch Slice Checkout",
          "explanation": "Memulai pekerjaan bersih di atas Slice 1 & 2 yang sudah stabil.",
          "whyUsed": "Jika ada kesalahan besar, Slice 1 & 2 tetap utuh tak tersentuh."
        },
        {
          "code": "# 2. Terapkan migrasi SQL (orders + order_items) -> 3. Tulis Repository & Service + Unit Test",
          "syntaxFocus": "Bottom-Up Data -> Bisnis",
          "explanation": "Memastikan struktur database dan logika transaksi ACID benar dulu sebelum menyentuh layar React.",
          "whyUsed": "Kontrak data menjadi pasti 100%, tidak ada lagi bongkar pasang UI karena salah bentuk JSON."
        },
        {
          "code": "npm test -- tests/checkout.test.ts",
          "syntaxFocus": "Verifikasi Logika Bisnis Sebelum UI",
          "explanation": "Membuktikan kalkulasi harga, batas stok, dan penolakan qty negatif lulus tes otomatis.",
          "whyUsed": "Jika ada bug, jauh lebih cepat menangkapnya di unit test daripada di browser."
        },
        {
          "code": "# 4. Pasang Controller POST /api/orders -> 5. Sambungkan React Keranjang (4 Kondisi UI)",
          "syntaxFocus": "Integrasi Nyata Ujung-ke-Ujung",
          "explanation": "Menghubungkan tombol Bayar React langsung ke endpoint backend + PostgreSQL sungguhan (tanpa mock!).",
          "whyUsed": "Semua masalah CORS, Cookie, dan format error langsung ketahuan hari itu juga."
        },
        {
          "code": "# 6. Audit 7-Titik, cek git diff, build & commit atomik",
          "syntaxFocus": "Gerbang Kualitas Penutup Slice",
          "explanation": "Menjalankan audit keamanan, tes, dan npm run build sebelum merge ke main.",
          "whyUsed": "Setiap selesai 1 Slice, aplikasi TokoKarsa berada dalam kondisi layak rilis!"
        }
      ]
    },
    "pitfalls": [
      {
        "title": "Membangun 10 halaman UI dengan data dummy selama berminggu-minggu sebelum menyambung database",
        "mistake": "Begitu database disambungkan, format relasi, pagination, dan autentikasi tidak cocok sehingga setengah proyek harus ditulis ulang.",
        "industryFix": "Bangun satu Vertical Slice nyata dari DB -> API -> UI sejak hari pertama."
      }
    ]
  },
  {
    "id": "f23-m3",
    "code": "23.3",
    "title": "Cetak Biru Capstone Utuh TokoKarsa POS & Checklist Peluncuran Produksi",
    "summary": "Menyatukan seluruh 8 fase menjadi satu peta produksi lengkap TokoKarsa POS — dari struktur folder, alur data end-to-end, hingga daftar cek pra-peluncuran (Go-Live Checklist).",
    "estimatedMinutes": 37,
    "paragraphs": [
      "Selamat! Anda telah mencapai puncak perjalanan dari nol hingga arsitektur full-stack produksi. Mari kita lihat gambaran utuh bagaimana seluruh 48 sub-modul yang telah Anda pelajari saling mengunci di dalam satu proyek nyata: TokoKarsa POS. Setiap lapisan kini bukan lagi kotak hitam misterius bagi Anda—Anda mengerti mengapa setiap file ada, apa yang mengalir di kabel jaringan, bagaimana memori React bekerja, dan bagaimana PostgreSQL melindungi uang toko.",
      "Struktur folder standar industri untuk proyek Full-Stack TypeScript TokoKarsa POS sangat bersih dan mudah dinavigasi: `src/` (Frontend React + Vite: `pages/`, `components/`, `hooks/`, `lib/apiClient.ts`, `types/`), `server/` (Backend Express: `config/env.ts`, `db/pool.ts`, `middleware/` untuk auth/rbac/errorHandler/rateLimit, `routes/`, `controllers/`, `services/`, `repositories/`), `migrations/` (file SQL bernomor urut `001_init.sql`, `002_indexes.sql`), `tests/` (Unit & Integration test Vitest), dan `docs/ARCHITECTURE_SPEC.md` (Konstitusi Proyek).",
      "Sebelum meluncurkan aplikasi sungguhan ke pengguna pertama di internet (Go-Live), jalankan Ritual Checklist Pra-Peluncuran 10 Poin: (1) Semua variabel `.env` terisi di platform cloud & `.env` tidak pernah masuk Git; (2) HTTPS aktif + CORS dikunci ke domain produksi; (3) Cookie sesi memakai `HttpOnly`, `Secure`, `SameSite`; (4) Seluruh rute sensitif dilindungi `requireAuth`, `requireRole`, & Anti-IDOR; (5) Seluruh query SQL 100% parameterized `$1`; (6) Skema PostgreSQL punya constraint `CHECK`, `UNIQUE`, FK, Index FK, dan transaksi checkout pakai `BEGIN + FOR UPDATE`; (7) Rate Limiter login aktif & Error Handler 500 tidak bocor stack trace; (8) `npm test` & `npm run build` lulus 100%; (9) Endpoint `/api/health` menjawab 200 & `SIGTERM` graceful shutdown aktif; (10) Backup harian Managed PostgreSQL aktif dan pernah diuji restore.",
      "Mulai hari ini, setiap kali Anda ingin membangun aplikasi web apa pun—entah toko online, aplikasi booking, sistem keuangan, atau SaaS bersama AI—Anda tidak lagi meraba-raba dalam gelap. Anda memiliki peta mental utuh seorang Software Engineer sejati."
    ],
    "table": {
      "caption": "Peta Keterhubungan 8 Fase dalam 1 Klik \"Proses Pembayaran\" di TokoKarsa POS",
      "headers": [
        "Urutan Alur",
        "Fase Kurikulum",
        "Apa yang Terjadi di Balik Layar"
      ],
      "rows": [
        [
          "1. Kasir klik Bayar",
          "Fase 1 & 3 (Web & React)",
          "Tombol terkunci disabled={isSubmitting}; fetch POST + Idempotency-Key"
        ],
        [
          "2. Jaringan & Tipe Data",
          "Fase 1 & 2 (HTTP & TS)",
          "HTTPS TLS mengirim JSON { items: [{ sku, qty }] } dengan HttpOnly Cookie"
        ],
        [
          "3. Gerbang Keamanan",
          "Fase 4 & 6 (Express & Auth)",
          "CORS -> Rate Limit -> requireAuth -> requireRole(\"CASHIER\") -> Validator"
        ],
        [
          "4. Inti Transaksi DB",
          "Fase 5 (PostgreSQL ACID)",
          "pool.connect() -> BEGIN -> SELECT FOR UPDATE -> INSERT snapshot -> COMMIT"
        ],
        [
          "5. Pulih, Tes & Monitor",
          "Fase 7 & 8 (Deploy & Audit)",
          "Structured Log JSON + client.release() + UI finally reset + lulus 7-Point Audit"
        ]
      ]
    },
    "dissectedCode": {
      "title": "Bedah Kerangka Capstone Utuh: Integrasi End-to-End Checkout TokoKarsa",
      "language": "ts",
      "caption": "Sintesis seluruh prinsip Fase 1–8 dalam satu layanan produksi yang lengkap dan bebas kompromi.",
      "lines": [
        {
          "code": "export async function processPosCheckout(params: { pool: Pool; cashierId: number; idempotencyKey: string; rawItems: unknown }) {",
          "syntaxFocus": "Gerbang Layanan Capstone End-to-End",
          "explanation": "Menyatukan pool DB, identitas kasir dari sesi server, kunci anti duplikasi, dan payload mentah untuk divalidasi.",
          "whyUsed": "Satu pintu masuk yang menjaga semua invarian bisnis TokoKarsa."
        },
        {
          "code": "  const items = validateOrderItems(params.rawItems);",
          "syntaxFocus": "Fase 4: Validasi Runtime Ketat",
          "explanation": "Menolak payload cacat, keranjang kosong, atau qty <= 0 dengan 400 sebelum menyentuh database.",
          "whyUsed": "Gagal cepat di pintu masuk tanpa membuang koneksi database."
        },
        {
          "code": "  const sorted = [...items].sort((a, b) => a.sku.localeCompare(b.sku));",
          "syntaxFocus": "Fase 5: Pengurutan Anti-Deadlock",
          "explanation": "Mengurutkan SKU agar semua transaksi mengunci baris produk dengan urutan konsisten.",
          "whyUsed": "Menghilangkan kemungkinan deadlock di jam ramai toko."
        },
        {
          "code": "  const client = await params.pool.connect();",
          "syntaxFocus": "Fase 5 & 8: Koneksi Khusus Transaksi",
          "explanation": "Meminjam 1 koneksi eksklusif dari Connection Pool untuk seluruh rangkaian BEGIN..COMMIT.",
          "whyUsed": "Menjamin integritas atomik seluruh perintah SQL dalam transaksi ini."
        },
        {
          "code": "  try {",
          "syntaxFocus": "Fase 2 & 5: Blok Transaksi Aman",
          "explanation": "Setiap error bisnis maupun sistem otomatis memicu ROLLBACK di blok catch.",
          "whyUsed": "Zero partial write: tidak ada struk tanpa potong stok atau sebaliknya."
        },
        {
          "code": "    await client.query(\"BEGIN\");",
          "syntaxFocus": "Mulai Transaksi ACID",
          "explanation": "Memulai unit kerja atomik di PostgreSQL.",
          "whyUsed": "Standar mutlak transaksi finansial dan inventaris."
        },
        {
          "code": "    const existing = await client.query(\"SELECT id, invoice_number, total_amount FROM orders WHERE idempotency_key = $1\", [params.idempotencyKey]);",
          "syntaxFocus": "Fase 4 & 6: Cek Idempotency-Key Parameterized ($1)",
          "explanation": "Mengecek apakah niat transaksi ini sudah pernah sukses sebelumnya (misal akibat retry jaringan putus).",
          "whyUsed": "Mencegah pelanggan ditagih dan stok dipotong dua kali."
        },
        {
          "code": "    if (existing.rows[0]) { await client.query(\"COMMIT\"); return existing.rows[0]; }",
          "syntaxFocus": "Replay Aman Tanpa Duplikasi",
          "explanation": "Mengembalikan hasil struk asli dari transaksi pertama secara idempoten.",
          "whyUsed": "Menjadikan sistem kasir tangguh terhadap koneksi Wi-Fi tidak stabil."
        },
        {
          "code": "    const locked = await client.query(\"SELECT id, sku, price, stock FROM products WHERE sku = ANY($1::text[]) AND is_active = TRUE ORDER BY sku ASC FOR UPDATE\", [sorted.map((i) => i.sku)]);",
          "syntaxFocus": "Fase 5 & 6: Batch Lock FOR UPDATE + Anti N+1 + Anti SQLi",
          "explanation": "Mengambil harga resmi server dan mengunci baris produk secara eksklusif dalam satu query.",
          "whyUsed": "Menegakkan Trust Boundary harga sekaligus menutup race condition dua kasir."
        },
        {
          "code": "    const receipt = await persistOrderAndDeductStock(client, params.cashierId, params.idempotencyKey, sorted, locked.rows);",
          "syntaxFocus": "Fase 5: Snapshot unit_price + Ledger stock_movements",
          "explanation": "Menyimpan header struk, rincian item dengan snapshot harga, memotong stok, dan mencatat buku besar stok.",
          "whyUsed": "Pembukuan keuangan dan audit gudang akurat 100%."
        },
        {
          "code": "    await client.query(\"COMMIT\");",
          "syntaxFocus": "Sahkan Permanen (Durability)",
          "explanation": "Menulis permanen seluruh perubahan dan melepas kunci baris untuk kasir berikutnya.",
          "whyUsed": "Setelah baris ini selesai, data selamat walau listrik padam 1 detik kemudian."
        },
        {
          "code": "    logInfo(\"ORDER_COMPLETED\", { orderId: receipt.id, cashierId: params.cashierId, total: receipt.totalAmount });",
          "syntaxFocus": "Fase 4 & 7: Structured Logging Bebas Rahasia",
          "explanation": "Mencatat jejak operasional JSON tanpa pernah mencetak token atau password.",
          "whyUsed": "Memudahkan monitoring dan investigasi insiden produksi."
        },
        {
          "code": "    return receipt;",
          "syntaxFocus": "Kembalikan Struk Resmi ke Controller (201)",
          "explanation": "Controller akan membungkus objek ini menjadi 201 Created { data: receipt }.",
          "whyUsed": "Frontend kasir menerima konfirmasi sah dan mengosongkan keranjang."
        },
        {
          "code": "  } catch (err) {",
          "syntaxFocus": "Tangani Kegagalan dengan Rollback Penuh",
          "explanation": "Jika stok kurang, SKU hilang, atau DB error, seluruh langkah sebelumnya dibatalkan utuh.",
          "whyUsed": "Menjaga konsistensi data tanpa celah."
        },
        {
          "code": "    await client.query(\"ROLLBACK\");",
          "syntaxFocus": "ROLLBACK ACID",
          "explanation": "Membatalkan perubahan dan melepaskan lock baris seketika.",
          "whyUsed": "Kasir lain tidak tertahan dan data tetap bersih."
        },
        {
          "code": "    throw err;",
          "syntaxFocus": "Teruskan ke Centralized Error Handler",
          "explanation": "Error bisnis menjadi 400/404/409, error sistem menjadi 500 generik aman.",
          "whyUsed": "Tidak pernah menyembunyikan bug maupun membocorkan stack trace."
        },
        {
          "code": "  } finally {",
          "syntaxFocus": "Fase 7 & 8: Pembersihan Sumber Daya",
          "explanation": "Selalu dieksekusi di jalur sukses maupun error.",
          "whyUsed": "Menjaga kestabilan jangka panjang server produksi."
        },
        {
          "code": "    client.release();",
          "syntaxFocus": "Anti Connection Pool Exhaustion",
          "explanation": "Mengembalikan koneksi ke pg.Pool agar siap dipakai transaksi berikutnya.",
          "whyUsed": "Menutup satu-satunya celah kebocoran koneksi paling mematikan di Node.js + PostgreSQL."
        },
        {
          "code": "  }",
          "syntaxFocus": "Penutup blok transaksi",
          "explanation": "Seluruh 8 fase rekayasa web & basis data telah menyatu sempurna.",
          "whyUsed": "Inilah standar kualitas produksi yang kini Anda kuasai sepenuhnya."
        },
        {
          "code": "}",
          "syntaxFocus": "Penutup Capstone TokoKarsa POS",
          "explanation": "Selesai — siap menghadapi ujian akhir dan misi membangun layanan capstone dari nol!",
          "whyUsed": "Fondasi kokoh untuk proyek nyata Anda selanjutnya."
        }
      ]
    },
    "pitfalls": [
      {
        "title": "Deploy ke produksi tanpa menguji alur gagal (stok habis, jaringan putus, peran ditolak)",
        "mistake": "Aplikasi tampak lancar di demo tetapi langsung rusak di hari pertama operasional toko.",
        "industryFix": "Selalu selesaikan Go-Live Checklist 10 poin dan uji minimal 1 kali pemulihan backup sebelum hari peluncuran."
      }
    ]
  }
],
  challenge: createDraftChallenge(23, TITLE),
  scratchMission: createDraftScratchMission(23, TITLE),
  handsOnLab: createDraftHandsOnLab(23, TITLE),
  quiz: createDraftQuiz(23, TITLE),
};
