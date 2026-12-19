import type { RawPhaseModule } from '../types';

export const PHASE_9: RawPhaseModule = {
  id: 9,
  layer: 'Kendali AI & Capstone Full-Stack · Arsitektur Produksi',
  title: 'Mengendalikan AI Coding & Cetak Biru Capstone TokoKarsa POS',
  shortTitle: 'Kendali AI & Capstone',
  subtitle:
    'Menggabungkan seluruh ilmu Fase 0–8 menjadi keunggulan kompetitif Anda di era AI: menulis spesifikasi kontrak sebelum prompting, membangun lewat irisan vertikal kecil, mengaudit 7 titik rawan kode AI, me-refactor kode legacy tanpa panik, dan meluncurkan TokoKarsa POS utuh.',
  estimatedMinutes: 165,
  posMilestone:
    'Capstone Utuh TokoKarsa POS (Kontrak Spesifikasi, Audit 7 Titik Keamanan & Layanan Checkout Produksi End-to-End)',
  objectives: [
    'Mengubah cara kerja dengan AI dari "vibe coding acak" menjadi Spec-First Engineering yang terukur.',
    'Menulis Dokumen Kontrak Mini (PRD, ERD PostgreSQL, Kontrak REST API, dan Matriks RBAC) sebagai pengarah AI.',
    'Menerapkan strategi Vertical Slice & Commit Kecil agar proyek besar tidak pernah berubah menjadi spaghetti code.',
    'Menjalankan 7-Point Production AI Code Audit Checklist untuk menangkap celah keamanan, ACID, dan validasi yang sering luput dari AI.',
    'Membaca, memahami, dan me-refactor kode asing buatan AI atau developer lain secara sistematis dan aman.'
  ],
  simulatorTitle: 'Simulator Audit Kode AI 7-Titik (TokoKarsa Production Review)',
  simulatorSubtitle:
    'Periksa kode checkout mentah hasil generator AI, temukan seluruh 7 cacat produksi tersembunyi, dan ubah menjadi implementasi siap rilis.',
  submodules: [
    {
      id: 'p9-m1',
      code: '9.1',
      title: 'Spec-First Prompting: Mengubah AI dari Generator Acak Menjadi Eksekutor',
      summary:
        'Mengapa prompt samar menghasilkan aplikasi rapuh yang "terlihat jadi tapi hancur di produksi", dan rumus 5 elemen prompt arsitektural untuk mengendalikan AI secara presisi.',
      estimatedMinutes: 24,
      paragraphs: [
        'Kini Anda telah menguasai fondasi penuh dari jaringan HTTP, JavaScript/TypeScript, React, Express, PostgreSQL ACID, keamanan OWASP, hingga deployment. Di sinilah semua ilmu tersebut membuahkan hasil terbesarnya: Anda tidak lagi sekadar menjadi "pengetik prompt pasrah" yang berdoa semoga kode AI jalan—Anda kini adalah Arsitek Sistem yang memberi instruksi presisi dan mengaudit setiap baris hasil AI!',
        'Mengapa orang tanpa fondasi selalu mentok ketika memakai AI untuk membangun aplikasi bisnis nyata? Karena mereka menulis prompt samar seperti: "Buatkan aplikasi kasir dan stok lengkap dengan database." Tanpa batasan arsitektur, AI akan menebak-nebak: menaruh harga dari req.body, lupa transaksi BEGIN/FOR UPDATE, menaruh JWT di localStorage, memakai tipe FLOAT untuk uang, dan mencampur 900 baris kode di satu file! Semakin lama fitur ditambah, AI makin sering merusak fitur lama karena tidak ada kontrak yang jelas.',
        'Teknik profesional untuk mengendalikan AI disebut Spec-First Engineering (Spesifikasi Dulu, Kode Belakangan). Sebelum meminta AI menulis satu baris kode pun, Anda menyusun kontrak tegas berisi 5 elemen: (1) Konteks & Stack Eksak (misal: TypeScript ketat, Express berlapis, PostgreSQL driver pg parameterized), (2) Skema Data & Batasan Invarian (misal: stock INTEGER >= 0, snapshot unit_price), (3) Kontrak Input/Output & Status HTTP (201/400/403/409), (4) Syarat Non-Fungsional & Keamanan (RBAC, FOR UPDATE, Idempotency-Key), dan (5) Batasan Lingkup File (hanya ubah file yang diminta, sertakan unit test).',
        'Saat AI diberi batasan arsitektur sejelas ini, kualitas keluarannya melonjak drastis—bukan karena model AI-nya berubah, melainkan karena Anda membuang 90% ruang tebakan liar AI menggunakan pengetahuan fondasi Anda dari Fase 0–8!'
      ],
      table: {
        caption: 'Perbandingan Prompt Amatir (Vibe Coding) vs Spec-First Prompt Arsitektural',
        headers: ['Dimensi', 'Prompt Amatir (Berbahaya)', 'Spec-First Prompt (Kendali Penuh)'],
        rows: [
          ['Harga & Total', '"Hitung total dari keranjang"', '"Klien hanya kirim {sku, qty}; harga wajib diambil dari tabel products"'],
          ['Database', '"Kurangi stok saat bayar"', '"Bungkus dalam BEGIN; SELECT ... FOR UPDATE ORDER BY sku ASC; ... COMMIT"'],
          ['Keamanan', '"Tambahkan login admin"', '"Session HttpOnly/Secure/SameSite + middleware requireRole + anti-IDOR"'],
          ['Lingkup Perubahan', '"Perbaiki semuanya"', '"Hanya ubah server/services/checkout.ts & tambah 3 tes di Vitest"']
        ]
      },
      dissectedCode: {
        title: 'Bedah Template Spec-First Prompt untuk Fitur Checkout TokoKarsa',
        language: 'markdown',
        caption: 'Klik setiap baris untuk melihat bagaimana setiap kalimat instruksi langsung menutup 1 kelas bug produksi.',
        lines: [
          {
            code: 'TUGAS: Implementasikan endpoint POST /api/orders di server/services/checkout.ts',
            syntaxFocus: 'Lingkup File & Endpoint Spesifik',
            explanation: 'Membatasi AI agar hanya bekerja pada satu irisan fitur dan file terarah, bukan merombak seluruh proyek.',
            whyUsed: 'Menjaga git diff tetap kecil dan mudah direview dalam 2 menit.'
          },
          {
            code: 'KONTRAK INPUT: { items: Array<{ sku: string; qty: number }> } + Header Idempotency-Key',
            syntaxFocus: 'Kontrak Payload Ketat',
            explanation: 'Secara eksplisit melarang input harga/total dari klien dan mewajibkan header anti duplikasi.',
            whyUsed: 'Langsung menegakkan prinsip Never Trust the Client sejak awal.'
          },
          {
            code: 'VALIDASI RUNTIME: Tolak 400 jika items kosong, qty bukan integer, atau qty <= 0 / > 999.',
            syntaxFocus: 'Syarat Validasi Batas',
            explanation: 'Memastikan AI menulis validasi runtime nyata, bukan hanya mengandalkan interface TypeScript.',
            whyUsed: 'Menutup bug qty negatif yang bisa menambah stok secara ilegal.'
          },
          {
            code: 'OTORISASI: Wajib middleware requireAuth + requireRole("CASHIER", "OWNER"); ambil cashierId dari req.user.id.',
            syntaxFocus: 'Gerbang RBAC & Anti-IDOR',
            explanation: 'Mencegah AI menaruh req.body.cashierId yang bisa dipalsukan.',
            whyUsed: 'Menjamin jejak audit kasir selalu sah dari sesi server.'
          },
          {
            code: 'DATABASE ACID: Gunakan BEGIN, SELECT ... FOR UPDATE ORDER BY sku ASC, snapshot unit_price, ROLLBACK on error, client.release() di finally.',
            syntaxFocus: 'Spesifikasi Integritas PostgreSQL',
            explanation: 'Menuntut penguncian baris anti race-condition, pengurutan anti-deadlock, snapshot harga, dan pelepasan koneksi pool.',
            whyUsed: 'Menutup 4 bug database paling mahal sekaligus dalam 1 kalimat spesifikasi!'
          },
          {
            code: 'ERROR & STATUS: 201 Created saat sukses, 409 Conflict jika stok kurang, 404 jika SKU tidak ditemukan.',
            syntaxFocus: 'Kontrak Status HTTP Semantik',
            explanation: 'Menyelaraskan respons backend dengan kode penanganan error di frontend React.',
            whyUsed: 'Menghilangkan format error acak yang tidak seragam.'
          },
          {
            code: 'VERIFIKASI: Sertakan 3 unit test Vitest (sukses, stok kurang 409, qty negatif 400). Jangan ubah skema SQL.',
            syntaxFocus: 'Definisi Selesai (Definition of Done)',
            explanation: 'Memaksa AI membuktikan pekerjaannya lewat pengujian otomatis dan melarang perubahan liar di luar lingkup.',
            whyUsed: 'Mengubah klaim "sudah selesai" menjadi bukti objektif yang bisa dijalankan.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Meminta AI membangun seluruh aplikasi 15 fitur dalam 1 prompt raksasa',
          mistake: 'Konteks AI meluap, banyak logika diganti komentar "// TODO", validasi hilang, dan mustahil diaudit.',
          industryFix: 'Tulis kontrak sistem ringkas dulu, lalu eksekusi satu per satu lewat irisan vertikal kecil.'
        }
      ]
    },
    {
      id: 'p9-m2',
      code: '9.2',
      title: 'Menulis Dokumen Kontrak Mini: PRD + ERD SQL + Kontrak REST API',
      summary:
        'Sebelum menyentuh editor kode, susun satu dokumen 1–2 halaman yang menjadi "Konstitusi Proyek" bagi Anda dan setiap sesi AI.',
      estimatedMinutes: 25,
      paragraphs: [
        'Kesalahan terbesar saat membangun proyek dari nol adalah langsung membuka editor kode dan mengetik file pertama tanpa menyepakati desain data dan kontrak antar-lapisan. Akibatnya, di hari ke-3 Anda sadar kolom `price` ternyata butuh snapshot historis, nama field frontend `unitPrice` tidak cocok dengan backend `unit_price`, dan peran staf gudang belum dipikirkan. Merombak pondasi di tengah jalan memakan waktu 5x lebih lama daripada merancangnya 30 menit di awal.',
        'Anda tidak membutuhkan dokumen birokratis 80 halaman. Cukup tulis satu file `docs/ARCHITECTURE_SPEC.md` (1–2 halaman padat) berisi 4 bagian inti: (1) PRD Ringkas — siapa penggunanya (Kasir, Gudang, Owner), alur inti apa saja yang wajib ada di MVP (dan apa yang sengaja ditunda agar tidak melebar); (2) Skema ERD PostgreSQL (`CREATE TABLE` lengkap dengan PK, FK, `CHECK`, dan Index) — ini adalah tulang punggung seluruh sistem; (3) Daftar Kontrak Endpoint API (Method, Path, Request JSON, Response JSON, dan Status Error); serta (4) Matriks RBAC & Aturan Bisnis Invarian (misalnya "Stok tidak boleh < 0", "Harga struk lama tidak boleh berubah").',
        'Keajaiban file `docs/ARCHITECTURE_SPEC.md` ini luar biasa: setiap kali Anda memulai sesi chat AI baru atau pindah alat AI lain, Anda cukup melampirkan dokumen spesifikasi singkat tersebut. Seketika AI langsung memahami seluruh arsitektur proyek Anda secara seragam tanpa pernah mencampuradukkan konvensi nama kolom atau status HTTP!'
      ],
      dissectedCode: {
        title: 'Bedah Struktur Konstitusi Proyek (ARCHITECTURE_SPEC.md) TokoKarsa POS',
        language: 'markdown',
        caption: 'Dokumen ringkas 1 halaman yang menjaga keselarasan Frontend, Backend, PostgreSQL, dan AI di sepanjang proyek.',
        lines: [
          {
            code: '# Spesifikasi Arsitektur TokoKarsa POS (MVP v1)',
            syntaxFocus: 'Single Source of Truth Proyek',
            explanation: 'Judul dokumen yang menetapkan cakupan v1 agar fitur tidak melebar tak terkendali (anti scope creep).',
            whyUsed: 'Fokus menyelesaikan alur kasir + stok end-to-end terlebih dahulu sebelum fitur tambahan.'
          },
          {
            code: '## 1. Peran & Hak Akses (RBAC)',
            syntaxFocus: 'Definisi Aktor & Batas Izin',
            explanation: 'Menetapkan secara tegas 3 peran (CASHIER, INVENTORY, OWNER) beserta batasan akses tiap endpoint.',
            whyUsed: 'Menjadi rujukan langsung saat menulis middleware requireRole dan pengujian otorisasi.'
          },
          {
            code: '- CASHIER: baca katalog, buat checkout, lihat struk sendiri (Anti-IDOR).',
            syntaxFocus: 'Aturan Least Privilege Kasir',
            explanation: 'Kasir tidak boleh mengubah harga master barang atau menghapus struk.',
            whyUsed: 'Mencegah kecurangan operasional maupun kesalahan klik di meja kasir.'
          },
          {
            code: '- INVENTORY: kelola master produk & penyesuaian stok (tercatat di stock_movements).',
            syntaxFocus: 'Pemisahan Tugas Gudang',
            explanation: 'Setiap perubahan stok wajib meninggalkan jejak audit reason (RESTOCK / OPNAME / DAMAGE).',
            whyUsed: 'Memudahkan rekonsiliasi selisih gudang bulanan.'
          },
          {
            code: '## 2. Invarian Bisnis Tak Boleh Dilanggar',
            syntaxFocus: 'Hukum Fisika Aplikasi',
            explanation: 'Daftar kebenaran mutlak yang harus dijaga di semua lapisan (Validator, Service, dan SQL Constraint).',
            whyUsed: 'Setiap kali mengaudit kode AI, Anda mencocokkannya langsung terhadap daftar invarian ini.'
          },
          {
            code: '1) Semua angka Rupiah bertipe INTEGER (haram FLOAT).',
            syntaxFocus: 'Invarian Finansial',
            explanation: 'Menghilangkan perdebatan tipe data di seluruh tabel SQL dan respons API.',
            whyUsed: 'Akurasi pembukuan 100%.'
          },
          {
            code: '2) Stok tidak boleh negatif (CHECK stock >= 0 + FOR UPDATE).',
            syntaxFocus: 'Invarian Konkurensi',
            explanation: 'Menjamin tidak pernah terjadi penjualan barang fiktif oleh dua kasir serentak.',
            whyUsed: 'Melindungi reputasi dan akurasi gudang.'
          },
          {
            code: '3) Harga pada order_items bersifat snapshot abadi (unit_price).',
            syntaxFocus: 'Invarian Histori',
            explanation: 'Kenaikan harga produk masa depan tidak boleh mengubah nilai struk masa lalu.',
            whyUsed: 'Kewajiban standar sistem POS & akuntansi.'
          },
          {
            code: '## 3. Kontrak Endpoint & Amplop Respons',
            syntaxFocus: 'Kesepakatan Frontend <-> Backend',
            explanation: 'Sukses: { "data": ..., "meta"?: ... } | Error: { "error": { "code": "...", "message": "..." } }.',
            whyUsed: 'Frontend hanya perlu menulis 1 helper fetch client untuk seluruh 20+ endpoint.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Tidak mendokumentasikan format amplop JSON dan konvensi nama field',
          mistake: 'Endpoint pertama memakai camelCase { totalAmount }, endpoint kedua snake_case { total_amount }, membuat frontend penuh logika tambal sulam.',
          industryFix: 'Tetapkan di spesifikasi: snake_case di PostgreSQL, camelCase konsisten di kontrak JSON API + TypeScript.'
        }
      ]
    },
    {
      id: 'p9-m3',
      code: '9.3',
      title: 'Strategi Vertical Slice: Membangun Fitur Tipis Ujung-ke-Ujung',
      summary:
        'Mengapa membangun "seluruh halaman frontend dulu selama 2 minggu baru backend" sering gagal integrasi, dan bagaimana Vertical Slice memberi aplikasi bekerja nyata di setiap hari.',
      estimatedMinutes: 24,
      paragraphs: [
        'Cara tradisional yang sering menjebak pemula disebut Horizontal Layering: minggu pertama membuat 10 halaman UI React penuh data palsu (mock), minggu kedua membuat seluruh tabel database, lalu minggu ketiga baru mencoba menyambungkannya—dan ternyata bentuk datanya tidak cocok semua sehingga 40% UI harus ditulis ulang!',
        'Insinyur modern membangun aplikasi menggunakan strategi Vertical Slice (Irisan Vertikal). Alih-alih menyelesaikan 100% tampilan dulu, Anda membangun SATU alur bisnis lengkap dari bawah ke atas (PostgreSQL -> Repository -> Service -> API -> React UI -> Tes -> Commit) sampai benar-benar bekerja nyata di browser sebelum lanjut ke irisan berikutnya!',
        'Lihat urutan 5 Vertical Slice paling efektif untuk membangun TokoKarsa POS dari nol sampai selesai: Slice 1 (Fondasi & Katalog Read-Only: tabel products + GET /api/products + layar daftar produk + /api/health); Slice 2 (Autentikasi & RBAC: tabel users/sessions + login HttpOnly Cookie + middleware requireRole); Slice 3 (Jantung Bisnis — Checkout ACID: tabel orders/order_items + POST /api/orders dengan FOR UPDATE + keranjang kasir React anti double-submit); Slice 4 (Manajemen Inventaris & Buku Besar Stok: PATCH stok + stock_movements + layar gudang); Slice 5 (Dashboard Laporan Owner & Deploy Produksi: CTE omzet harian + backup & deploy).',
        'Keuntungan Vertical Slice di era AI sangat luar biasa: di akhir setiap irisan (1–2 jam kerja), Anda memiliki aplikasi nyata yang bisa dijalankan, diuji dari klik tombol sampai baris PostgreSQL, dan di-commit bersih ke Git. Risiko proyek mangkrak di tengah jalan turun mendekati nol!'
      ],
      table: {
        caption: 'Rencana Eksekusi 5 Vertical Slice TokoKarsa POS',
        headers: ['Slice', 'Lapisan DB + Backend', 'Lapisan Frontend + Tes', 'Bukti Selesai (Commit)'],
        rows: [
          ['Slice 1: Katalog', 'Tabel products + GET /api/products?q= + /api/health', 'Layar pencarian katalog (4 kondisi UI)', 'Ketik "kopi" muncul data nyata dari PG'],
          ['Slice 2: Auth & RBAC', 'Tabel users/sessions + bcrypt + Cookie + requireRole', 'Halaman Login & proteksi rute', 'Kasir ditolak 403 saat akses rute Owner'],
          ['Slice 3: Checkout ACID', 'Tabel orders/order_items + BEGIN/FOR UPDATE', 'Keranjang kasir + tombol anti double-submit', 'Bayar -> struk tersimpan & stok berkurang'],
          ['Slice 4: Gudang', 'Tabel stock_movements + PATCH stok (INVENTORY)', 'Form restok/opname & riwayat mutasi', 'Setiap ubah stok tercatat di buku besar'],
          ['Slice 5: Laporan & Live', 'Query CTE omzet harian + Composite Index', 'Halaman laporan Owner + deploy HTTPS', 'Live di domain produksi & /api/health 200']
        ]
      },
      dissectedCode: {
        title: 'Bedah Urutan Implementasi 1 Vertical Slice (Slice 3: Checkout) dalam 6 Langkah',
        language: 'bash',
        caption: 'Pola ritme kerja berulang yang menjaga kode tetap bersih, teruji, dan terkendali.',
        lines: [
          {
            code: '# 1. Buat branch khusus untuk Slice 3',
            syntaxFocus: 'Isolasi per Vertical Slice',
            explanation: 'Satu irisan fitur = satu branch terfokus sehingga mudah direview dan digabungkan ke main.',
            whyUsed: 'Menghindari branch panjang berumur berminggu-minggu yang penuh konflik merge.'
          },
          {
            code: 'git checkout -b feat/slice-3-checkout-acid',
            syntaxFocus: 'Branch Slice Checkout',
            explanation: 'Memulai pekerjaan bersih di atas Slice 1 & 2 yang sudah stabil.',
            whyUsed: 'Jika ada kesalahan besar, Slice 1 & 2 tetap utuh tak tersentuh.'
          },
          {
            code: '# 2. Terapkan migrasi SQL (orders + order_items) -> 3. Tulis Repository & Service + Unit Test',
            syntaxFocus: 'Bottom-Up Data -> Bisnis',
            explanation: 'Memastikan struktur database dan logika transaksi ACID benar dulu sebelum menyentuh layar React.',
            whyUsed: 'Kontrak data menjadi pasti 100%, tidak ada lagi bongkar pasang UI karena salah bentuk JSON.'
          },
          {
            code: 'npm test -- tests/checkout.test.ts',
            syntaxFocus: 'Verifikasi Logika Bisnis Sebelum UI',
            explanation: 'Membuktikan kalkulasi harga, batas stok, dan penolakan qty negatif lulus tes otomatis.',
            whyUsed: 'Jika ada bug, jauh lebih cepat menangkapnya di unit test daripada di browser.'
          },
          {
            code: '# 4. Pasang Controller POST /api/orders -> 5. Sambungkan React Keranjang (4 Kondisi UI)',
            syntaxFocus: 'Integrasi Nyata Ujung-ke-Ujung',
            explanation: 'Menghubungkan tombol Bayar React langsung ke endpoint backend + PostgreSQL sungguhan (tanpa mock!).',
            whyUsed: 'Semua masalah CORS, Cookie, dan format error langsung ketahuan hari itu juga.'
          },
          {
            code: '# 6. Audit 7-Titik, cek git diff, build & commit atomik',
            syntaxFocus: 'Gerbang Kualitas Penutup Slice',
            explanation: 'Menjalankan audit keamanan, tes, dan npm run build sebelum merge ke main.',
            whyUsed: 'Setiap selesai 1 Slice, aplikasi TokoKarsa berada dalam kondisi layak rilis!'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Membangun 10 halaman UI dengan data dummy selama berminggu-minggu sebelum menyambung database',
          mistake: 'Begitu database disambungkan, format relasi, pagination, dan autentikasi tidak cocok sehingga setengah proyek harus ditulis ulang.',
          industryFix: 'Bangun satu Vertical Slice nyata dari DB -> API -> UI sejak hari pertama.'
        }
      ]
    },
    {
      id: 'p9-m4',
      code: '9.4',
      title: '7-Point Production AI Code Audit Checklist',
      summary:
        'Daftar periksa wajib sebelum Anda menyetujui kode buatan AI mana pun: 7 titik kelemahan paling konsisten yang sering luput dari generator kode otomatis.',
      estimatedMinutes: 30,
      includeSimulator: true,
      paragraphs: [
        'AI sangat pandai menulis kode yang terlihat rapi, penuh komentar sopan, dan langsung jalan pada kasus ideal (Happy Path). Namun dari ribuan audit kode hasil AI di industri, ada 7 titik rawan yang PALING SERING bocor diam-diam—dan semuanya persis materi yang telah Anda kuasai dari Fase 1 sampai Fase 7!',
        'Checklist 7 Titik Audit Wajib (terapkan pada setiap PR/diff kode AI): (1) Trust Boundary & Input Validation — Apakah server menghitung ulang harga/total dari DB dan memvalidasi qty/input saat runtime (bukan cuma interface TS)?; (2) Auth, RBAC & Anti-IDOR — Apakah setiap endpoint sensitif punya middleware requireAuth + requireRole, dan apakah identitas user diambil dari req.user.id (bukan req.body.userId)?; (3) Integritas DB & Transaksi ACID — Apakah operasi multi-tabel (bayar + potong stok) dibungkus BEGIN/COMMIT/ROLLBACK dengan SELECT ... FOR UPDATE dan client.release() di finally?; (4) Keamanan Query & XSS — Apakah 100% query memakai Parameterized Query ($1), bebas dangerouslySetInnerHTML, dan tidak ada rahasia hardcoded?',
        'Lanjutkan dengan 3 titik berikutnya: (5) Penanganan Error & 4 Kondisi UI — Apakah fetch frontend mengecek res.ok, menampilkan Loading/Error/Empty/Success, melepas isSubmitting di finally, dan backend tidak membocorkan stack trace?; (6) Skala & Performa — Apakah daftar punya pagination + batas limit maksimal, bebas N+1 Query dalam loop, dan memakai Index pada kolom filter/FK?; (7) Kebersihan Scope & Tes — Apakah AI tidak diam-diam menghapus kode lama, menambah library tak perlu, dan apakah perubahan sudah dibuktikan oleh tes?',
        'Begitu Anda membiasakan audit 7 titik ini dalam 5 menit pada setiap fitur, Anda secara efektif telah naik kelas menjadi Tech Lead bagi asisten AI Anda sendiri!'
      ],
      table: {
        caption: 'Ringkasan 7-Point Production AI Code Audit Checklist',
        headers: ['#', 'Titik Audit', 'Tanda Bahaya Khas Kode AI Mentah', 'Standar Lolos Produksi'],
        rows: [
          ['01', 'Trust Boundary & Validasi', 'Pakai req.body.total / hanya type assertion `as Body`', 'Validasi runtime ketat + hitung ulang harga dari DB'],
          ['02', 'Auth, RBAC & Anti-IDOR', 'Hanya sembunyikan tombol UI / ambil req.body.userId', 'Middleware server 401/403 + cek kepemilikan req.user.id'],
          ['03', 'ACID & Konkurensi DB', 'UPDATE stok & INSERT order terpisah tanpa BEGIN', 'BEGIN + FOR UPDATE ORDER BY + ROLLBACK + finally release'],
          ['04', 'Anti SQLi, XSS & Secrets', 'Template string SQL / token di localStorage / key hardcoded', 'Parameterized $1 + HttpOnly Cookie + process.env'],
          ['05', 'Error Handling & 4 UI States', 'catch {} kosong / lupa res.ok / tombol macet saat error', 'Centralized errorHandler + try-finally + Retry UI'],
          ['06', 'Skala, Pagination & N+1', 'SELECT * tanpa LIMIT / query DB di dalam for-loop', 'Pagination terikat (max 100) + JOIN/ANY($1) + Index'],
          ['07', 'Scope Diff & Tes Otomatis', 'File asing ikut berubah / hanya tes happy path', 'git diff bersih + Unit/Integration Test termasuk Sad Path']
        ]
      },
      dissectedCode: {
        title: 'Bedah "Before vs After" Audit 7-Titik pada Kode Checkout Buatan AI',
        language: 'ts',
        caption: 'Lihat bagaimana setiap baris kode produksi di bawah ini menutup celah fatal yang biasanya terlewat di prototipe AI.',
        lines: [
          {
            code: "export async function executePosCheckout(items: Array<{ sku: string; qty: number }>, paymentMethod: 'CASH' | 'QRIS', cashierUserId: number) {",
            syntaxFocus: 'Audit #1 & #2: cashierUserId dari sesi server, tanpa harga klien',
            explanation: 'Tanda tangan fungsi (selaras dengan checkoutService.ts di Lab) secara struktural menutup manipulasi harga dan pemalsuan kasir.',
            whyUsed: 'Pemanggil tidak punya cara untuk menyelundupkan total palsu atau cashierUserId palsu.'
          },
          {
            code: '  const sortedItems = [...items].sort((a, b) => a.sku.localeCompare(b.sku));',
            syntaxFocus: 'Audit #3: Urutkan SKU (Anti-Deadlock)',
            explanation: 'Menyalin array lalu mengurutkan SKU alfabetis sebelum mengunci baris di PostgreSQL.',
            whyUsed: 'Mencegah deadlock antar dua kasir yang membeli kombinasi barang sama dengan urutan pindai berbeda.'
          },
          {
            code: '  const client = await pool.connect();',
            syntaxFocus: 'Audit #3: Ambil 1 koneksi khusus untuk Transaksi',
            explanation: 'Di driver pg Node.js, BEGIN/COMMIT WAJIB berjalan di 1 client yang sama, BUKAN memakai pool.query() langsung!',
            whyUsed: 'Kesalahan sangat umum kode AI: memanggil pool.query("BEGIN") yang bisa terpencar ke koneksi pool berbeda!'
          },
          {
            code: '  try {',
            syntaxFocus: 'Audit #5: Try-Catch-Finally transaksi',
            explanation: 'Menjamin setiap kegagalan di langkah mana pun langsung memicu ROLLBACK.',
            whyUsed: 'Tidak pernah ada data setengah tersimpan di database.'
          },
          {
            code: '    await client.query("BEGIN");',
            syntaxFocus: 'Mulai transaksi ACID',
            explanation: 'Membuka transaksi atomik pada client khusus ini.',
            whyUsed: 'Menyatukan seluruh langkah checkout sebagai satu kesatuan.'
          },
          {
            code: '    const skus = sortedItems.map((i) => i.sku);',
            syntaxFocus: 'Audit #6: Persiapan Batch Query Anti N+1',
            explanation: 'Mengumpulkan seluruh SKU untuk diambil dan dikunci sekaligus dalam 1 perintah SQL.',
            whyUsed: 'Menghindari N query terpisah di dalam loop.'
          },
          {
            code: '    const locked = await client.query("SELECT id, sku, price, stock FROM products WHERE sku = ANY($1::text[]) AND is_active = TRUE ORDER BY sku ASC FOR UPDATE", [skus]);',
            syntaxFocus: 'Audit #3, #4, #6: Parameterized + Batch + FOR UPDATE',
            explanation: 'Sekaligus bebas SQLi ($1), bebas N+1 (ANY), bebas deadlock (ORDER BY sku), dan bebas race condition (FOR UPDATE)!',
            whyUsed: 'Puncak penguasaan PostgreSQL di aplikasi backend nyata.'
          },
          {
            code: '    // Verifikasi stok & hitung total resmi dari baris terkunci (locked.rows)...',
            syntaxFocus: 'Audit #1: Kalkulasi Total Server-Side',
            explanation: 'Jika satu saja SKU tidak ditemukan (404) atau stock < qty (409), lempar AppError agar masuk catch -> ROLLBACK.',
            whyUsed: 'Semua barang dalam keranjang lolos validasi atau seluruh transaksi batal bersih.'
          },
          {
            code: '    await client.query("COMMIT");',
            syntaxFocus: 'Sahkan Permanen & Lepas Kunci',
            explanation: 'Menyimpan order, order_items (snapshot harga), stock_movements, dan sisa stok secara atomik.',
            whyUsed: 'Durability terjamin begitu COMMIT kembali sukses.'
          },
          {
            code: '  } catch (err) {',
            syntaxFocus: 'Jalur Pemulihan Error',
            explanation: 'Menangkap AppError (stok kurang) maupun error sistem lalu membatalkan semua perubahan sementara.',
            whyUsed: 'Menjaga konsistensi database 100%.'
          },
          {
            code: '    await client.query("ROLLBACK");',
            syntaxFocus: 'Pembatalan Utuh Tanpa Bekas',
            explanation: 'Mengembalikan seluruh baris yang sempat diubah dan melepas kunci FOR UPDATE.',
            whyUsed: 'Tidak ada struk yatim atau stok terpotong tanpa transaksi.'
          },
          {
            code: '    throw err;',
            syntaxFocus: 'Lempar ulang ke Centralized Error Handler',
            explanation: 'Tidak menelan error; membiarkan errorHandler membalas 404/409/500 sesuai jenis error.',
            whyUsed: 'Pelaporan status jujur ke frontend kasir.'
          },
          {
            code: '  } finally {',
            syntaxFocus: 'Audit #3 & #6: WAJIB client.release() di finally!',
            explanation: 'Mengembalikan koneksi ke pg.Pool baik transaksi sukses maupun gagal.',
            whyUsed: 'Jika baris ini lupa ditulis, setelah 15 transaksi gagal seluruh server TokoKarsa akan membeku mati kehabisan koneksi!'
          },
          {
            code: '    client.release();',
            syntaxFocus: 'Bebaskan Koneksi Pool',
            explanation: 'Menghindari Connection Pool Exhaustion di produksi.',
            whyUsed: 'Salah satu bug paling sering lolos dari kode transaksi buatan AI.'
          },
          {
            code: '  }',
            syntaxFocus: 'Penutup finally',
            explanation: 'Siklus hidup transaksi dan koneksi 100% bersih.',
            whyUsed: 'Standar produksi kelas industri.'
          },
          {
            code: '}',
            syntaxFocus: 'Penutup executePosCheckout',
            explanation: 'Layanan checkout siap melayani ratusan kasir serentak.',
            whyUsed: 'Lolos seluruh 7 poin audit produksi.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Memanggil pool.query("BEGIN") alih-alih mengambil satu client = await pool.connect()',
          mistake: 'Setiap panggilan pool.query() dapat meminjam koneksi TCP berbeda dari pool sehingga BEGIN, UPDATE, dan COMMIT tidak berada pada transaksi yang sama!',
          industryFix: 'Untuk transaksi multi-query di node-postgres (pg), selalu ambil 1 client = await pool.connect() dan panggil client.release() di blok finally.'
        }
      ]
    },
    {
      id: 'p9-m5',
      code: '9.5',
      title: 'Membaca, Memahami & Me-refactor Kode Asing/Legacy Buatan AI Tanpa Panik',
      summary:
        'Keterampilan hidup paling dicari di dunia kerja nyata: masuk ke proyek besar berantakan (atau kode lama buatan AI), memetakan alur datanya dalam 15 menit, dan merapikannya tanpa merusak fitur.',
      estimatedMinutes: 25,
      paragraphs: [
        'Di dunia nyata, 80% waktu seorang insinyur perangkat lunak bukan menulis file kosong dari nol, melainkan membaca, memahami, memperbaiki, dan mengembangkan kode yang sudah ada—baik buatan tim sebelumnya maupun hasil iterasi cepat dengan AI. Pemula sering langsung kewalahan saat melihat 40 file di repositori. Padahal ada teknik navigasi cepat yang membuat kode asing langsung terbaca terang dalam 15 menit.',
        'Teknik 4 Langkah Membedah Proyek Asing: (1) Mulai dari Peta Kontrak, Bukan Detail — baca `package.json` (stack & skrip), `.env.example` (ketergantungan eksternal), dan file skema database/migrasi (entitas utama sistem); (2) Ikuti Satu Alur Request dari Pintu Masuk — pilih satu fitur utama (misal tombol Bayar), cari endpoint-nya di file rute (`server.ts` / `routes/`), lalu telusuri satu garis lurus ke Controller -> Service -> SQL; (3) Jangan Coba Hafal Semua File Sekaligus — abaikan dulu folder utilitas/styling sampai Anda paham aliran data inti; (4) Gunakan `grep` / Global Search untuk melacak simbol atau pesan error spesifik.',
        'Ketika Anda harus merapikan (Refactor) kode berantakan ("God File" 800 baris di satu endpoint), terapkan Aturan Emas Refactoring Aman (Characterization Test First): JANGAN langsung membongkar semuanya sekaligus! (1) Pastikan Git bersih & buat branch refactor; (2) Tulis 2–3 tes yang merekam perilaku yang sekarang sudah berjalan; (3) Lakukan ekstraksi kecil satu langkah demi satu langkah (misal: ekstrak dulu fungsi validasi input -> jalankan tes -> commit; lalu ekstrak kalkulasi uang -> jalankan tes -> commit; lalu ekstrak query SQL ke Repository -> jalankan tes -> commit).',
        'Dengan cara ini, Anda bahkan bisa memanfaatkan AI untuk membantu merapikan kode kotor dengan aman: "Ekstrak logika perhitungan subtotal dari orders.route.ts baris 45–80 ke fungsi murni calculateTotals di services/orderMath.ts TANPA mengubah perilaku eksternal apa pun, lalu pastikan semua tes tetap hijau."'
      ],
      dissectedCode: {
        title: 'Bedah Strategi Ekstraksi Bertahap (Strangler / Safe Refactoring)',
        language: 'ts',
        caption: 'Bagaimana memecah satu fungsi raksasa yang mencampur HTTP, validasi, matematika, dan SQL menjadi modul bersih tanpa memecah perilaku lama.',
        lines: [
          {
            code: '// SEBELUM: 1 fungsi rute mencampur HTTP + validasi + matematika + SQL (sulit dites & rawan bug)',
            syntaxFocus: 'Code Smell: God Function',
            explanation: 'Fungsi panjang dengan 4 tanggung jawab berbeda membuat setiap perubahan kecil berisiko merusak bagian lain.',
            whyUsed: 'Mengenali gejala (code smell) adalah langkah pertama sebelum merapikan kode.'
          },
          {
            code: '// LANGKAH REFACTOR 1: Ekstrak fungsi murni (Pure Function) paling aman dulu',
            syntaxFocus: 'Extract Pure Function',
            explanation: 'Memindahkan rumus matematika (subtotal, diskon, pajak) keluar ke fungsi tanpa efek samping.',
            whyUsed: 'Paling rendah risikonya dan langsung bisa dipasangi unit test cepat.'
          },
          {
            code: 'export function computeOrderSummary(lines: Array<{ unitPrice: number; qty: number }>, taxRate = 0.11) {',
            syntaxFocus: 'Input eksplisit & parameter default',
            explanation: 'Tidak membaca variabel global, tidak menyentuh req/res, tidak menyentuh database.',
            whyUsed: 'Deterministik 100%: input sama selalu menghasilkan output sama.'
          },
          {
            code: '  const subtotal = lines.reduce((sum, l) => sum + l.unitPrice * l.qty, 0);',
            syntaxFocus: 'Akumulasi integer rupiah',
            explanation: 'Menghitung total dasar seluruh baris barang.',
            whyUsed: 'Bersih dan dapat dipakai ulang di preview maupun checkout resmi.'
          },
          {
            code: '  const taxAmount = Math.round(subtotal * taxRate);',
            syntaxFocus: 'Pembulatan integer Rupiah',
            explanation: 'Memastikan angka pajak dibulatkan ke rupiah utuh agar tidak menyisakan pecahan desimal di DB INTEGER.',
            whyUsed: 'Mencegah error PostgreSQL invalid input syntax for type integer: "4400.5".'
          },
          {
            code: '  return { subtotal, taxAmount, grandTotal: subtotal + taxAmount };',
            syntaxFocus: 'Keluaran terstruktur & konsisten',
            explanation: 'Mengembalikan seluruh komponen struk yang dibutuhkan untuk dicetak dan disimpan.',
            whyUsed: 'Memudahkan pengujian dengan expect(...).toEqual(...).'
          },
          {
            code: '}',
            syntaxFocus: 'Penutup fungsi murni',
            explanation: 'Setelah ekstraksi ini, jalankan tes & commit sebelum melangkah ke ekstraksi Repository SQL.',
            whyUsed: 'Prinsip Refactoring Kecil: jangan pernah menggabungkan refactor struktur dengan penambahan fitur baru dalam 1 commit!'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Mencampur Refactoring besar dengan penambahan fitur baru sekaligus dalam satu sesi',
          mistake: 'Begitu muncul bug, Anda tidak tahu apakah bug berasal dari refactor struktur atau dari logika fitur baru.',
          industryFix: 'Pisahkan: commit 1 khusus refactor (perilaku sama persis, tes hijau), baru commit 2 menambah fitur baru.'
        }
      ]
    },
    {
      id: 'p9-m6',
      code: '9.6',
      title: 'Cetak Biru Capstone Utuh TokoKarsa POS & Checklist Peluncuran Produksi',
      summary:
        'Menyatukan seluruh 8 fase menjadi satu peta produksi lengkap TokoKarsa POS — dari struktur folder, alur data end-to-end, hingga daftar cek pra-peluncuran (Go-Live Checklist).',
      estimatedMinutes: 37,
      paragraphs: [
        'Selamat! Anda telah mencapai puncak perjalanan dari nol hingga arsitektur full-stack produksi. Mari kita lihat gambaran utuh bagaimana seluruh 48 sub-modul yang telah Anda pelajari saling mengunci di dalam satu proyek nyata: TokoKarsa POS. Setiap lapisan kini bukan lagi kotak hitam misterius bagi Anda—Anda mengerti mengapa setiap file ada, apa yang mengalir di kabel jaringan, bagaimana memori React bekerja, dan bagaimana PostgreSQL melindungi uang toko.',
        'Struktur folder standar industri untuk proyek Full-Stack TypeScript TokoKarsa POS sangat bersih dan mudah dinavigasi: `src/` (Frontend React + Vite: `pages/`, `components/`, `hooks/`, `lib/apiClient.ts`, `types/`), `server/` (Backend Express: `config/env.ts`, `db/pool.ts`, `middleware/` untuk auth/rbac/errorHandler/rateLimit, `routes/`, `controllers/`, `services/`, `repositories/`), `migrations/` (file SQL bernomor urut `001_init.sql`, `002_indexes.sql`), `tests/` (Unit & Integration test Vitest), dan `docs/ARCHITECTURE_SPEC.md` (Konstitusi Proyek).',
        'Sebelum meluncurkan aplikasi sungguhan ke pengguna pertama di internet (Go-Live), jalankan Ritual Checklist Pra-Peluncuran 10 Poin: (1) Semua variabel `.env` terisi di platform cloud & `.env` tidak pernah masuk Git; (2) HTTPS aktif + CORS dikunci ke domain produksi; (3) Cookie sesi memakai `HttpOnly`, `Secure`, `SameSite`; (4) Seluruh rute sensitif dilindungi `requireAuth`, `requireRole`, & Anti-IDOR; (5) Seluruh query SQL 100% parameterized `$1`; (6) Skema PostgreSQL punya constraint `CHECK`, `UNIQUE`, FK, Index FK, dan transaksi checkout pakai `BEGIN + FOR UPDATE`; (7) Rate Limiter login aktif & Error Handler 500 tidak bocor stack trace; (8) `npm test` & `npm run build` lulus 100%; (9) Endpoint `/api/health` menjawab 200 & `SIGTERM` graceful shutdown aktif; (10) Backup harian Managed PostgreSQL aktif dan pernah diuji restore.',
        'Mulai hari ini, setiap kali Anda ingin membangun aplikasi web apa pun—entah toko online, aplikasi booking, sistem keuangan, atau SaaS bersama AI—Anda tidak lagi meraba-raba dalam gelap. Anda memiliki peta mental utuh seorang Software Engineer sejati.'
      ],
      table: {
        caption: 'Peta Keterhubungan 8 Fase dalam 1 Klik "Proses Pembayaran" di TokoKarsa POS',
        headers: ['Urutan Alur', 'Fase Kurikulum', 'Apa yang Terjadi di Balik Layar'],
        rows: [
          ['1. Kasir klik Bayar', 'Fase 1 & 3 (Web & React)', 'Tombol terkunci disabled={isSubmitting}; fetch POST + Idempotency-Key'],
          ['2. Jaringan & Tipe Data', 'Fase 1 & 2 (HTTP & TS)', 'HTTPS TLS mengirim JSON { items: [{ sku, qty }] } dengan HttpOnly Cookie'],
          ['3. Gerbang Keamanan', 'Fase 4 & 6 (Express & Auth)', 'CORS -> Rate Limit -> requireAuth -> requireRole("CASHIER") -> Validator'],
          ['4. Inti Transaksi DB', 'Fase 5 (PostgreSQL ACID)', 'pool.connect() -> BEGIN -> SELECT FOR UPDATE -> INSERT snapshot -> COMMIT'],
          ['5. Pulih, Tes & Monitor', 'Fase 7 & 8 (Deploy & Audit)', 'Structured Log JSON + client.release() + UI finally reset + lulus 7-Point Audit']
        ]
      },
      dissectedCode: {
        title: 'Bedah Kerangka Capstone Utuh: Integrasi End-to-End Checkout TokoKarsa',
        language: 'ts',
        caption: 'Sintesis seluruh prinsip Fase 1–8 dalam satu layanan produksi yang lengkap dan bebas kompromi.',
        lines: [
          {
            code: 'export async function processPosCheckout(params: { pool: Pool; cashierId: number; idempotencyKey: string; rawItems: unknown }) {',
            syntaxFocus: 'Gerbang Layanan Capstone End-to-End',
            explanation: 'Menyatukan pool DB, identitas kasir dari sesi server, kunci anti duplikasi, dan payload mentah untuk divalidasi.',
            whyUsed: 'Satu pintu masuk yang menjaga semua invarian bisnis TokoKarsa.'
          },
          {
            code: '  const items = validateOrderItems(params.rawItems);',
            syntaxFocus: 'Fase 4: Validasi Runtime Ketat',
            explanation: 'Menolak payload cacat, keranjang kosong, atau qty <= 0 dengan 400 sebelum menyentuh database.',
            whyUsed: 'Gagal cepat di pintu masuk tanpa membuang koneksi database.'
          },
          {
            code: '  const sorted = [...items].sort((a, b) => a.sku.localeCompare(b.sku));',
            syntaxFocus: 'Fase 5: Pengurutan Anti-Deadlock',
            explanation: 'Mengurutkan SKU agar semua transaksi mengunci baris produk dengan urutan konsisten.',
            whyUsed: 'Menghilangkan kemungkinan deadlock di jam ramai toko.'
          },
          {
            code: '  const client = await params.pool.connect();',
            syntaxFocus: 'Fase 5 & 8: Koneksi Khusus Transaksi',
            explanation: 'Meminjam 1 koneksi eksklusif dari Connection Pool untuk seluruh rangkaian BEGIN..COMMIT.',
            whyUsed: 'Menjamin integritas atomik seluruh perintah SQL dalam transaksi ini.'
          },
          {
            code: '  try {',
            syntaxFocus: 'Fase 2 & 5: Blok Transaksi Aman',
            explanation: 'Setiap error bisnis maupun sistem otomatis memicu ROLLBACK di blok catch.',
            whyUsed: 'Zero partial write: tidak ada struk tanpa potong stok atau sebaliknya.'
          },
          {
            code: '    await client.query("BEGIN");',
            syntaxFocus: 'Mulai Transaksi ACID',
            explanation: 'Memulai unit kerja atomik di PostgreSQL.',
            whyUsed: 'Standar mutlak transaksi finansial dan inventaris.'
          },
          {
            code: '    const existing = await client.query("SELECT id, invoice_number, total_amount FROM orders WHERE idempotency_key = $1", [params.idempotencyKey]);',
            syntaxFocus: 'Fase 4 & 6: Cek Idempotency-Key Parameterized ($1)',
            explanation: 'Mengecek apakah niat transaksi ini sudah pernah sukses sebelumnya (misal akibat retry jaringan putus).',
            whyUsed: 'Mencegah pelanggan ditagih dan stok dipotong dua kali.'
          },
          {
            code: '    if (existing.rows[0]) { await client.query("COMMIT"); return existing.rows[0]; }',
            syntaxFocus: 'Replay Aman Tanpa Duplikasi',
            explanation: 'Mengembalikan hasil struk asli dari transaksi pertama secara idempoten.',
            whyUsed: 'Menjadikan sistem kasir tangguh terhadap koneksi Wi-Fi tidak stabil.'
          },
          {
            code: '    const locked = await client.query("SELECT id, sku, price, stock FROM products WHERE sku = ANY($1::text[]) AND is_active = TRUE ORDER BY sku ASC FOR UPDATE", [sorted.map((i) => i.sku)]);',
            syntaxFocus: 'Fase 5 & 6: Batch Lock FOR UPDATE + Anti N+1 + Anti SQLi',
            explanation: 'Mengambil harga resmi server dan mengunci baris produk secara eksklusif dalam satu query.',
            whyUsed: 'Menegakkan Trust Boundary harga sekaligus menutup race condition dua kasir.'
          },
          {
            code: '    const receipt = await persistOrderAndDeductStock(client, params.cashierId, params.idempotencyKey, sorted, locked.rows);',
            syntaxFocus: 'Fase 5: Snapshot unit_price + Ledger stock_movements',
            explanation: 'Menyimpan header struk, rincian item dengan snapshot harga, memotong stok, dan mencatat buku besar stok.',
            whyUsed: 'Pembukuan keuangan dan audit gudang akurat 100%.'
          },
          {
            code: '    await client.query("COMMIT");',
            syntaxFocus: 'Sahkan Permanen (Durability)',
            explanation: 'Menulis permanen seluruh perubahan dan melepas kunci baris untuk kasir berikutnya.',
            whyUsed: 'Setelah baris ini selesai, data selamat walau listrik padam 1 detik kemudian.'
          },
          {
            code: '    logInfo("ORDER_COMPLETED", { orderId: receipt.id, cashierId: params.cashierId, total: receipt.totalAmount });',
            syntaxFocus: 'Fase 4 & 7: Structured Logging Bebas Rahasia',
            explanation: 'Mencatat jejak operasional JSON tanpa pernah mencetak token atau password.',
            whyUsed: 'Memudahkan monitoring dan investigasi insiden produksi.'
          },
          {
            code: '    return receipt;',
            syntaxFocus: 'Kembalikan Struk Resmi ke Controller (201)',
            explanation: 'Controller akan membungkus objek ini menjadi 201 Created { data: receipt }.',
            whyUsed: 'Frontend kasir menerima konfirmasi sah dan mengosongkan keranjang.'
          },
          {
            code: '  } catch (err) {',
            syntaxFocus: 'Tangani Kegagalan dengan Rollback Penuh',
            explanation: 'Jika stok kurang, SKU hilang, atau DB error, seluruh langkah sebelumnya dibatalkan utuh.',
            whyUsed: 'Menjaga konsistensi data tanpa celah.'
          },
          {
            code: '    await client.query("ROLLBACK");',
            syntaxFocus: 'ROLLBACK ACID',
            explanation: 'Membatalkan perubahan dan melepaskan lock baris seketika.',
            whyUsed: 'Kasir lain tidak tertahan dan data tetap bersih.'
          },
          {
            code: '    throw err;',
            syntaxFocus: 'Teruskan ke Centralized Error Handler',
            explanation: 'Error bisnis menjadi 400/404/409, error sistem menjadi 500 generik aman.',
            whyUsed: 'Tidak pernah menyembunyikan bug maupun membocorkan stack trace.'
          },
          {
            code: '  } finally {',
            syntaxFocus: 'Fase 7 & 8: Pembersihan Sumber Daya',
            explanation: 'Selalu dieksekusi di jalur sukses maupun error.',
            whyUsed: 'Menjaga kestabilan jangka panjang server produksi.'
          },
          {
            code: '    client.release();',
            syntaxFocus: 'Anti Connection Pool Exhaustion',
            explanation: 'Mengembalikan koneksi ke pg.Pool agar siap dipakai transaksi berikutnya.',
            whyUsed: 'Menutup satu-satunya celah kebocoran koneksi paling mematikan di Node.js + PostgreSQL.'
          },
          {
            code: '  }',
            syntaxFocus: 'Penutup blok transaksi',
            explanation: 'Seluruh 8 fase rekayasa web & basis data telah menyatu sempurna.',
            whyUsed: 'Inilah standar kualitas produksi yang kini Anda kuasai sepenuhnya.'
          },
          {
            code: '}',
            syntaxFocus: 'Penutup Capstone TokoKarsa POS',
            explanation: 'Selesai — siap menghadapi ujian akhir dan misi membangun layanan capstone dari nol!',
            whyUsed: 'Fondasi kokoh untuk proyek nyata Anda selanjutnya.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Deploy ke produksi tanpa menguji alur gagal (stok habis, jaringan putus, peran ditolak)',
          mistake: 'Aplikasi tampak lancar di demo tetapi langsung rusak di hari pertama operasional toko.',
          industryFix: 'Selalu selesaikan Go-Live Checklist 10 poin dan uji minimal 1 kali pemulihan backup sebelum hari peluncuran.'
        }
      ]
    }
  ],
  challenge: {
    title: 'Audit & Perbaiki 5 Cacat Produksi pada Kode Checkout Hasil AI',
    fileName: 'checkoutProduction.ts',
    language: 'ts',
    context:
      'Kode checkout buatan AI berikut memiliki 5 cacat audit serius: lupa mengambil 1 koneksi khusus dari pool, lupa mengurutkan SKU anti-deadlock, lupa mengunci baris FOR UPDATE, lupa ROLLBACK di catch, dan lupa melepas koneksi di finally. Tambal 5 bagian kosongnya!',
    lines: [
      {
        lineNumber: 1,
        parts: [
          { type: 'text', value: 'const sorted = [...items].' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: '((a, b) => a.sku.localeCompare(b.sku));' }
        ]
      },
      {
        lineNumber: 2,
        parts: [
          { type: 'text', value: 'const client = await pool.' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: '();' }
        ]
      },
      {
        lineNumber: 3,
        parts: [
          { type: 'text', value: 'try { await client.query("BEGIN");' }
        ]
      },
      {
        lineNumber: 4,
        parts: [
          { type: 'text', value: '  await client.query("SELECT id, price, stock FROM products WHERE sku = ANY($1) ORDER BY sku ASC ' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: '", [skus]);' }
        ]
      },
      {
        lineNumber: 5,
        parts: [
          { type: 'text', value: '  await client.query("COMMIT");' }
        ]
      },
      {
        lineNumber: 6,
        parts: [
          { type: 'text', value: '} catch (err) { await client.query("' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: '"); throw err; }' }
        ]
      },
      {
        lineNumber: 7,
        parts: [
          { type: 'text', value: 'finally { client.' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: '(); }' }
        ]
      }
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'urutkan',
        acceptedAnswers: ['sort'],
        hint: 'Metode array untuk mengurutkan SKU secara konsisten agar mencegah deadlock.',
        widthCh: 8
      },
      b2: {
        id: 'b2',
        placeholder: 'pinjam klien',
        acceptedAnswers: ['connect'],
        hint: 'Metode pada pg.Pool untuk meminjam 1 koneksi khusus demi transaksi BEGIN..COMMIT.',
        widthCh: 10
      },
      b3: {
        id: 'b3',
        placeholder: 'kunci baris',
        acceptedAnswers: ['for update'],
        hint: 'Klausa PostgreSQL untuk mengunci baris produk secara eksklusif selama transaksi.',
        widthCh: 13
      },
      b4: {
        id: 'b4',
        placeholder: 'batalkan tx',
        acceptedAnswers: ['rollback'],
        hint: 'Perintah SQL untuk membatalkan utuh seluruh perubahan transaksi saat terjadi error.',
        widthCh: 11
      },
      b5: {
        id: 'b5',
        placeholder: 'lepas pool',
        acceptedAnswers: ['release'],
        hint: 'Metode untuk mengembalikan koneksi ke pg.Pool di blok finally agar tidak bocor.',
        widthCh: 10
      }
    },
    expectedOutput: [
      '[OK] Pengurutan SKU (.sort) mencegah deadlock konkurensi.',
      '[OK] Koneksi eksklusif pool.connect() + FOR UPDATE + ROLLBACK terverifikasi.',
      '[OK] client.release() di blok finally mencegah kebocoran Connection Pool.'
    ]
  },
  scratchMission: {
    title: 'Capstone Akhir: Bangun Layanan Checkout Produksi Utuh TokoKarsa dari Nol',
    milestoneName: 'Milestone 08 · Capstone Produksi Full-Stack TokoKarsa',
    scenario:
      'Satukan seluruh ilmu Fase 1–8 ke dalam satu layanan produksi server/services/checkoutCapstone.ts yang lolos seluruh 7-Point AI Code Audit: validasi runtime qty > 0 & keranjang tak kosong, pengecekan Idempotency-Key parameterized ($1), pengurutan SKU anti-deadlock, transaksi pool.connect() + BEGIN + SELECT ... FOR UPDATE + UPDATE stok + COMMIT, ROLLBACK di catch, dan client.release() di finally.',
    fileName: 'server/services/checkoutCapstone.ts',
    requirements: [
      'Validasi runtime input: tolak keranjang kosong dan qty bukan integer positif (> 0).',
      'Urutkan daftar item berdasarkan SKU (.sort) sebelum mengunci baris di PostgreSQL.',
      'Ambil 1 koneksi khusus lewat pool.connect() dan mulai transaksi dengan BEGIN.',
      'Gunakan Parameterized Query ($1) untuk cek Idempotency-Key dan SELECT ... FOR UPDATE pada products.',
      'Sahkan dengan COMMIT, batalkan penuh dengan ROLLBACK di catch, dan WAJIB panggil client.release() di finally.'
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Validasi Input Runtime & Urutkan SKU Anti-Deadlock',
        instruction:
          'Di awal fungsi checkoutCapstone, periksa items tidak kosong dan setiap item.qty adalah bilangan bulat positif (Number.isInteger(item.qty) && item.qty > 0). Lalu buat salinan terurut berdasarkan SKU dengan [...items].sort(...).',
        whyItMatters:
          'Menegakkan Trust Boundary di pintu masuk dan mencegah deadlock saat 2 kasir memindai kombinasi barang sama.',
        syntaxTip: 'if (!items.length) throw new Error("Keranjang kosong");\nfor (const i of items) { if (!Number.isInteger(i.qty) || i.qty <= 0) throw new Error("Qty invalid"); }\nconst sorted = [...items].sort((a, b) => a.sku.localeCompare(b.sku));',
        ruleIds: ['r1', 'r2']
      },
      {
        stepNumber: 2,
        title: 'Pinjam Koneksi pool.connect() & Mulai Transaksi BEGIN',
        instruction:
          'Panggil const client = await pool.connect(); lalu buka blok try { await client.query("BEGIN"); ... }.',
        whyItMatters:
          'Seluruh perintah dalam 1 transaksi ACID PostgreSQL wajib berjalan pada 1 objek client yang sama.',
        syntaxTip: 'const client = await pool.connect();\ntry {\n  await client.query("BEGIN");',
        ruleIds: ['r3']
      },
      {
        stepNumber: 3,
        title: 'Cek Idempotency-Key ($1) & Kunci Produk dengan SELECT ... FOR UPDATE',
        instruction:
          'Periksa tabel orders dengan WHERE idempotency_key = $1 (kembalikan order lama jika sudah ada), lalu kunci produk memakai SELECT id, sku, price, stock FROM products WHERE sku = ANY($1::text[]) ORDER BY sku ASC FOR UPDATE.',
        whyItMatters:
          'Melindungi dari retry jaringan ganda, SQL Injection, N+1 Query, dan race condition stok bersamaan sekaligus.',
        syntaxTip: 'const prev = await client.query("SELECT id, total_amount FROM orders WHERE idempotency_key = $1", [idempotencyKey]);\nif (prev.rows[0]) { await client.query("COMMIT"); return prev.rows[0]; }\nconst locked = await client.query("SELECT id, sku, price, stock FROM products WHERE sku = ANY($1::text[]) ORDER BY sku ASC FOR UPDATE", [skus]);',
        ruleIds: ['r4', 'r5']
      },
      {
        stepNumber: 4,
        title: 'Hitung Total Server-Side, Potong Stok & COMMIT',
        instruction:
          'Hitung totalAmount dari harga resmi locked.rows, verifikasi stok cukup, jalankan UPDATE products SET stock = stock - $2 WHERE id = $1 AND stock >= $2, simpan struk, lalu sahkan dengan await client.query("COMMIT").',
        whyItMatters:
          'Menjamin total rupiah sah 100% dari harga server dan seluruh langkah tersimpan permanen bersama-sama.',
        syntaxTip: 'await client.query("UPDATE products SET stock = stock - $2 WHERE id = $1 AND stock >= $2", [row.id, item.qty]);\nawait client.query("COMMIT");',
        ruleIds: ['r6']
      },
      {
        stepNumber: 5,
        title: 'Lengkapi ROLLBACK di catch & client.release() di finally',
        instruction:
          'Di blok catch (err), jalankan await client.query("ROLLBACK") lalu throw err;. Di blok finally, WAJIB panggil client.release().',
        whyItMatters:
          'Menutup kebocoran koneksi pool dan memastikan nol data korup saat terjadi kegagalan apa pun.',
        syntaxTip: '} catch (err) {\n  await client.query("ROLLBACK");\n  throw err;\n} finally {\n  client.release();\n}',
        ruleIds: ['r7']
      }
    ],
    starterCode: `interface OrderItemInput {
  sku: string;
  qty: number;
}

interface DbClient {
  query: (sql: string, params?: unknown[]) => Promise<{ rows: Array<Record<string, unknown>> }>;
  release: () => void;
}

interface DbPool {
  connect: () => Promise<DbClient>;
}

export async function checkoutCapstone(
  pool: DbPool,
  cashierId: number,
  idempotencyKey: string,
  items: OrderItemInput[]
) {
  // Langkah 1: Validasi runtime (items tidak kosong, qty integer > 0) & urutkan SKU (.sort)

  // Langkah 2: Ambil koneksi khusus pool.connect() & BEGIN

  // Langkah 3: Cek Idempotency-Key ($1) & kunci produk (SELECT ... FOR UPDATE)

  // Langkah 4: Validasi stok, hitung total server, UPDATE stok & COMMIT

  // Langkah 5: ROLLBACK di catch & client.release() di finally
}
`,
    solutionCode: `interface OrderItemInput {
  sku: string;
  qty: number;
}

interface DbClient {
  query: (sql: string, params?: unknown[]) => Promise<{ rows: Array<Record<string, unknown>> }>;
  release: () => void;
}

interface DbPool {
  connect: () => Promise<DbClient>;
}

export async function checkoutCapstone(
  pool: DbPool,
  cashierId: number,
  idempotencyKey: string,
  items: OrderItemInput[]
) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Keranjang belanja tidak boleh kosong.');
  }
  for (const item of items) {
    if (!item.sku || !Number.isInteger(item.qty) || item.qty <= 0) {
      throw new Error('SKU wajib diisi dan qty harus bilangan bulat positif.');
    }
  }

  const sorted = [...items].sort((a, b) => a.sku.localeCompare(b.sku));
  const skus = sorted.map((i) => i.sku);
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const existing = await client.query(
      'SELECT id, total_amount FROM orders WHERE idempotency_key = $1',
      [idempotencyKey]
    );
    if (existing.rows[0]) {
      await client.query('COMMIT');
      return existing.rows[0];
    }

    const locked = await client.query(
      'SELECT id, sku, price, stock FROM products WHERE sku = ANY($1::text[]) AND is_active = TRUE ORDER BY sku ASC FOR UPDATE',
      [skus]
    );

    const bySku = new Map(locked.rows.map((r) => [String(r.sku), r]));
    let totalAmount = 0;

    for (const item of sorted) {
      const product = bySku.get(item.sku);
      if (!product) throw new Error(\`SKU \${item.sku} tidak ditemukan.\`);
      if (Number(product.stock) < item.qty) {
        throw new Error(\`Stok \${item.sku} tidak mencukupi.\`);
      }
      totalAmount += Number(product.price) * item.qty;
      await client.query(
        'UPDATE products SET stock = stock - $2 WHERE id = $1 AND stock >= $2',
        [product.id, item.qty]
      );
    }

    const created = await client.query(
      'INSERT INTO orders (cashier_id, idempotency_key, total_amount) VALUES ($1, $2, $3) RETURNING id, total_amount',
      [cashierId, idempotencyKey, totalAmount]
    );

    await client.query('COMMIT');
    return created.rows[0];
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}
`,
    rules: [
      { id: 'r1', label: 'Validasi runtime: menolak keranjang kosong & qty bukan integer positif', anyPatterns: ['number.isinteger', 'qty <= 0'] },
      { id: 'r2', label: 'Mengurutkan SKU (.sort) sebelum mengunci baris (Anti-Deadlock)', anyPatterns: ['.sort('] },
      { id: 'r3', label: 'Meminjam koneksi eksklusif pool.connect() & membuka transaksi BEGIN', anyPatterns: ['pool.connect(', 'begin'] },
      { id: 'r4', label: 'Memeriksa Idempotency-Key dengan Parameterized Query ($1)', anyPatterns: ['idempotency_key', '$1'] },
      { id: 'r5', label: 'Mengunci baris produk dengan SELECT ... FOR UPDATE (Anti Race-Condition)', anyPatterns: ['for update'] },
      { id: 'r6', label: 'Mengurangi stok dengan harga server & mengesahkan transaksi COMMIT', anyPatterns: ['update products', 'commit'] },
      { id: 'r7', label: 'Membatalkan dengan ROLLBACK di catch & melepas koneksi client.release() di finally', anyPatterns: ['rollback', 'client.release('] }
    ],
    expectedOutput: [
      '[PASS] CAPSTONE LOLOS AUDIT 7-TITIK PRODUKSI TOKOKARSA POS!',
      '[PASS] Trust Boundary, Idempotency-Key, Anti-Deadlock, dan Transaksi ACID terverifikasi.',
      '[PASS] Kebocoran Connection Pool tertutup rapat lewat client.release() di blok finally.'
    ]
  },
  quiz: [
    {
      id: 'p9-q1',
      question: 'Apa perbedaan utama antara Spec-First Engineering dengan "vibe coding" saat bekerja bersama AI?',
      options: [
        'Spec-First melarang penggunaan TypeScript',
        'Spec-First menyusun kontrak data, invarian bisnis, aturan keamanan, dan ruang lingkup file sebelum meminta AI menulis kode',
        'Vibe coding selalu lebih cepat untuk sistem finansial besar',
        'Spec-First berarti menulis seluruh kode tanpa AI sama sekali'
      ],
      correctIndex: 1,
      explanation: 'Menyusun spesifikasi kontrak terlebih dahulu memangkas ruang tebakan liar AI sehingga hasil kodenya konsisten, aman, dan mudah diaudit.'
    },
    {
      id: 'p9-q2',
      question: 'Mengapa strategi Vertical Slice jauh lebih direkomendasikan daripada membangun seluruh halaman UI dummy dulu sebelum menyentuh backend & database?',
      options: [
        'Karena React tidak mendukung data dummy',
        'Karena setiap irisan langsung menguji integrasi nyata dari PostgreSQL -> API -> UI sehingga ketidakcocokan kontrak langsung ketahuan sejak awal',
        'Karena mengurangi kebutuhan memiliki database',
        'Karena tidak memerlukan Git branch'
      ],
      correctIndex: 1,
      explanation: 'Vertical Slice memastikan aplikasi bekerja ujung-ke-ujung pada setiap milestone dan menghilangkan risiko rombak ulang besar-besaran.'
    },
    {
      id: 'p9-q3',
      question: 'Saat mengaudit kode transaksi PostgreSQL buatan AI di Node.js (driver pg), Anda melihat AI menulis `await pool.query("BEGIN"); ... await pool.query("COMMIT");`. Mengapa ini adalah bug serius?',
      options: [
        'Karena perintah BEGIN harus ditulis huruf kecil',
        'Karena setiap panggilan pool.query() bisa memakai koneksi berbeda dari pool sehingga transaksi tidak berjalan atomik pada 1 koneksi yang sama',
        'Karena pg.Pool tidak mendukung perintah COMMIT',
        'Tidak ada bug, keduanya sama persis'
      ],
      correctIndex: 1,
      explanation: 'Transaksi multi-query di node-postgres wajib meminjam 1 koneksi khusus lewat `const client = await pool.connect()` dan melepasnya via `client.release()` di `finally`.'
    },
    {
      id: 'p9-q4',
      question: 'Apa yang terjadi di server produksi setelah 15 transaksi gagal jika kode transaksi lupa memanggil `client.release()` di dalam blok `finally`?',
      options: [
        'PostgreSQL otomatis menghapus seluruh tabel',
        'Seluruh slot Connection Pool habis bocor (exhausted) sehingga seluruh request kasir berikutnya menggantung mati',
        'Kecepatan server meningkat dua kali lipat',
        'Node.js otomatis memanggil ROLLBACK dan release secara instan'
      ],
      correctIndex: 1,
      explanation: 'Kebocoran koneksi pool adalah salah satu bug produksi paling mematikan; selalu tempatkan `client.release()` di dalam blok `finally`.'
    },
    {
      id: 'p9-q5',
      question: 'Anda masuk ke repositori proyek lama buatan AI berisi 50 file dan diminta memperbaiki bug checkout. Langkah pertama apa yang paling efektif?',
      options: [
        'Menghapus semua file lalu menulis ulang dari nol',
        'Membaca package.json, skema DB/migrasi, lalu menelusuri 1 garis lurus rute POST /api/orders -> Controller -> Service -> SQL',
        'Membaca setiap file CSS satu per satu dari abjad A sampai Z',
        'Langsung mengubah 15 file sekaligus tanpa membuat branch Git'
      ],
      correctIndex: 1,
      explanation: 'Memetakan kontrak sistem (package.json + skema DB) lalu menelusuri 1 vertikal alur request membuat kode asing langsung dipahami dalam hitungan menit.'
    },
    {
      id: 'p9-q6',
      question: 'Mengapa saat melakukan Refactoring kode berantakan kita TIDAK boleh menggabungkannya dengan penambahan fitur baru dalam 1 commit?',
      options: [
        'Karena Git menolak commit yang mengubah lebih dari 2 file',
        'Karena jika muncul bug, mustahil membedakan apakah kesalahan berasal dari perombakan struktur atau dari logika fitur baru',
        'Karena TypeScript tidak mendukung refactoring',
        'Karena unit test tidak bisa dijalankan saat refactor'
      ],
      correctIndex: 1,
      explanation: 'Pisahkan commit refactor murni (perilaku sama persis, semua tes tetap hijau) dari commit fitur baru agar investigasi bug selalu jernih.'
    },
    {
      id: 'p9-q7',
      question: 'Dalam 7-Point AI Code Audit Checklist, Anda menemukan kode AI menulis `req.body.totalAmount` langsung ke `INSERT INTO orders` dan `req.body.userId` sebagai `cashier_id`. Dua prinsip fundamental apa yang dilanggar?',
      options: [
        'CSS Grid dan Flexbox',
        'Trust Boundary (Never Trust the Client) dan Identitas Sesi Anti-IDOR',
        'Tree-Shaking dan Minification',
        'React Hydration dan Lazy Loading'
      ],
      correctIndex: 1,
      explanation: 'Total rupiah wajib dihitung ulang di server dari tabel products, dan cashier_id wajib diambil dari req.user.id hasil autentikasi server.'
    },
    {
      id: 'p9-q8',
      question: 'Manakah pernyataan yang paling tepat mengenai backup database PostgreSQL sebelum Go-Live produksi?',
      options: [
        'Cukup ekspor file CSV sekali saat pertama kali meluncurkan toko',
        'Aktifkan backup otomatis + Point-in-Time Recovery (PITR) DAN uji prosedur pemulihan (restore test) secara berkala ke staging',
        'Backup tidak diperlukan karena PostgreSQL sudah memiliki ACID',
        'Simpan file backup di dalam folder public/ agar mudah diunduh'
      ],
      correctIndex: 1,
      explanation: 'ACID melindungi dari crash sistem/konkurensi, bukan dari kesalahan manusia (seperti salah DELETE) atau bencana disk — backup otomatis yang teruji restore adalah kewajiban produksi.'
    }
  ]
};
