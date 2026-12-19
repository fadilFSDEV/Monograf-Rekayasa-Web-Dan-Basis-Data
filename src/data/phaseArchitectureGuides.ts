import type { LabArchitectureOverview, PhaseId } from '../types';

export const PHASE_ARCHITECTURE_GUIDES: Record<PhaseId, LabArchitectureOverview> = {
  0: {
    whatWeBuild:
      'Pondasi workspace lokal 3-lapis dari folder kosong: Frontend React (`client/` di Port 3000/5173), Backend Express (`server/` di Port 4000), dan mesin Database PostgreSQL 16 asli (`localhost:5432`).',
    whyItMatters:
      'Aplikasi produksi memisahkan tampilan browser dari server rahasia agar password database tidak pernah bocor ke pengunjung, serta memberi akun database khusus (`tokokarsa`) dengan prinsip Least Privilege.',
    flowSummary:
      'Browser Kasir (Vite :3000) ──[HTTP JSON / Proxy]──▶ Backend Express (:4000) ──[TCP DATABASE_URL]──▶ PostgreSQL 16 (:5432 / tokokarsa_dev)',
    components: [
      {
        component: 'Folder client/ (React + Vite)',
        purpose: 'Menampilkan UI kasir di browser; tidak boleh memegang driver atau password database.',
      },
      {
        component: 'Folder server/ (Node.js + Express)',
        purpose: 'Jembatan logika bisnis yang membaca server/.env dan berbicara ke PostgreSQL.',
      },
      {
        component: 'PostgreSQL 16 (:5432) + User tokokarsa',
        purpose: 'Gudang tabel relasional permanen di disk dengan user khusus aplikasi (bukan akun admin postgres).',
      },
      {
        component: 'CORS Whitelist / Vite Proxy + .gitignore',
        purpose: 'Mengizinkan komunikasi resmi lintas port lokal sekaligus mencegah .env dan node_modules bocor ke Git.',
      },
    ],
  },
  1: {
    whatWeBuild:
      'Kerangka layar kasir HTML5 semantik (`<header>`, `<main>`, `<section>`, `<aside>`, `<form>`) dengan tata letak CSS Grid 12-kolom responsif menggunakan Tailwind CSS v4.',
    whyItMatters:
      'Struktur HTML semantik membuat form dapat dioperasikan cepat memakai keyboard/scanner barcode, ramah aksesibilitas, dan tidak bergeser berantakan di berbagai ukuran monitor kasir.',
    flowSummary:
      'Request URL Browser ──▶ Dokumen HTML5 Semantik ──▶ CSS Box Model & Grid 12-Kolom (7 Kolom Katalog + 5 Kolom Struk)',
    components: [
      {
        component: 'Landmark HTML5 (<main>, <form>, <label>)',
        purpose: 'Memberi makna struktur dokumen yang jelas bagi browser, keyboard Enter, dan pembaca layar.',
      },
      {
        component: 'CSS Grid 12-Kolom & Flexbox',
        purpose: 'Membagi layar lebar menjadi area katalog (7 kolom) dan struk (5 kolom), serta menumpuk rapi di ponsel.',
      },
      {
        component: 'Protokol HTTP (Method, Status, Header)',
        purpose: 'Bahasa komunikasi standar antara elemen UI browser dengan endpoint server.',
      },
    ],
  },
  2: {
    whatWeBuild:
      'Kontrak tipe domain TypeScript ketat (`Product`, `CartItem`, `OrderSummary` tanpa `any`), fungsi hitung keranjang imutabel (PPN 11% bulat), dan pembungkus `apiRequest<T>` asinkron.',
    whyItMatters:
      'Kesalahan tipe data dan pecahan desimal uang bisa merusak laporan keuangan toko, sedangkan `fetch()` bawaan browser tidak otomatis melempar error saat server membalas status 400/500.',
    flowSummary:
      'Data Produk (Typed Interface) ──▶ Pure Function Imutabel (map/filter/reduce + Math.round) ──▶ apiRequest<T> (Guard response.ok)',
    components: [
      {
        component: 'types/pos.ts (Interface & Union Type)',
        purpose: 'Mengunci bentuk objek produk dan metode bayar sejak kode ditulis (Compile-Time Safety).',
      },
      {
        component: 'utils/cartMath.ts (Imutabilitas)',
        purpose: 'Menghasilkan array keranjang baru tanpa memutasi data lama agar React selalu mendeteksi perubahan.',
      },
      {
        component: 'api/http.ts (Async/Await + Guard res.ok)',
        purpose: 'Memastikan setiap status HTTP 4xx/5xx dari server diubah menjadi pesan Error yang jelas.',
      },
    ],
  },
  3: {
    whatWeBuild:
      'Layar kasir React interaktif yang menghubungkan katalog, keranjang belanja, Derived State total rupiah, shortcut keyboard `F2`, dan pengunci tombol anti *double-submit*.',
    whyItMatters:
      'Menyimpan subtotal di `useState` terpisah sering memicu angka tidak sinkron, sementara tombol bayar yang tidak dikunci saat jaringan lambat membuat kasir tak sengaja menagih pelanggan dua kali.',
    flowSummary:
      'Event Klik / Tombol F2 ──▶ Update State Cart ──▶ Hitung Derived Summary Otomatis ──▶ Submit Terkunci (isSubmitting + try/finally)',
    components: [
      {
        component: 'useState & Derived State',
        purpose: 'Menyimpan satu sumber kebenaran (`cart`), lalu menghitung subtotal & pajak otomatis di setiap render.',
      },
      {
        component: 'useEffect + AbortController & Cleanup',
        purpose: 'Memuat katalog saat komponen tampil dan membersihkan listener keyboard F2 tanpa kebocoran memori.',
      },
      {
        component: '4 Kondisi UI (Loading, Error, Empty, Ready)',
        purpose: 'Memberi umpan balik jujur kepada kasir di setiap keadaan jaringan.',
      },
    ],
  },
  4: {
    whatWeBuild:
      'Arsitektur Backend Express berlapis (`Route → Controller → Service`) untuk `GET /api/products` dan `POST /api/orders` dengan perhitungan harga wajib di sisi server dan `errorHandler` terpusat.',
    whyItMatters:
      'Prinsip "Never Trust the Client": penyerang dapat memalsukan `unitPrice: 1` lewat cURL/DevTools, sehingga server wajib memvalidasi kuantitas dan menghitung total resmi dari katalog server sendiri.',
    flowSummary:
      'Request JSON Klien ──▶ express.json() ──▶ Validasi Input & Hitung Harga Server ──▶ Respons 201 Created / AppError Terpusat',
    components: [
      {
        component: 'AppError & errorHandler (4 Argumen)',
        purpose: 'Menyeragamkan semua format error JSON (400/404/409/500) tanpa membocorkan stack trace internal.',
      },
      {
        component: 'Pipa Middleware Express (cors, json, router)',
        purpose: 'Memproses izin origin dan mengurai body JSON secara berurutan sebelum masuk ke logika bisnis.',
      },
      {
        component: 'Kalkulasi Harga Server-Side',
        purpose: 'Menjamin total tagihan selalu bersumber dari harga resmi di server, bukan kiriman browser.',
      },
    ],
  },
  5: {
    whatWeBuild:
      'Skema relasional PostgreSQL (`products`, `orders`, `order_items`), indeks `B-Tree`, serta layanan checkout bertransaksi `ACID` (`BEGIN` → `SELECT ... FOR UPDATE` → `COMMIT / ROLLBACK`).',
    whyItMatters:
      'Tanpa transaksi ACID dan penguncian baris `FOR UPDATE`, dua kasir yang menjual barang terakhir di detik yang sama akan membuat stok minus (Race Condition) atau meninggalkan struk gantung.',
    flowSummary:
      'pool.connect() ──▶ BEGIN ──▶ Kunci Baris (ORDER BY sku FOR UPDATE) ──▶ Simpan Order & Potong Stok ──▶ COMMIT / ROLLBACK ──▶ client.release()',
    components: [
      {
        component: 'Migrasi DDL SQL + Constraints (CHECK >= 0)',
        purpose: 'Validasi akhir di tingkat basis data yang mencegah harga desimal float maupun stok bernilai negatif.',
      },
      {
        component: 'Snapshot unit_price di order_items',
        purpose: 'Menjaga histori harga pada struk lama tetap akurat walaupun harga master produk naik besok.',
      },
      {
        component: 'Transaksi ACID & Row Locking (FOR UPDATE)',
        purpose: 'Memastikan pembacaan stok, pembuatan order, dan pengurangan stok terjadi utuh atau batal seluruhnya.',
      },
    ],
  },
  6: {
    whatWeBuild:
      'Sistem autentikasi staf dengan hash password adaptif (`bcrypt` cost 12), sesi server-side berbasis `HttpOnly Cookie`, serta middleware otorisasi peran `requireRole("CASHIER" | "OWNER")`.',
    whyItMatters:
      'Menyimpan password polos atau menaruh token sensitif di `localStorage` sangat berbahaya terhadap kebocoran database maupun serangan XSS; `HttpOnly Cookie` menyembunyikan tiket sesi dari JavaScript.',
    flowSummary:
      'POST /login ──▶ Verifikasi bcrypt ──▶ Simpan Hash Sesi di DB & Set Cookie HttpOnly ──▶ Middleware requireAuth + requireRole (401 vs 403)',
    components: [
      {
        component: 'bcryptjs (Adaptive Hashing Cost 12)',
        purpose: 'Mengacak password satu arah dengan salt unik sehingga tidak bisa dibalik meski tabel bocor.',
      },
      {
        component: 'Tabel sessions + Cookie HttpOnly & SameSite',
        purpose: 'Mengelola sesi login yang aman dari pencurian skrip XSS dan bisa dicabut seketika oleh pemilik toko.',
      },
      {
        component: 'Middleware requireAuth & requireRole (RBAC)',
        purpose: 'Memisahkan penolakan 401 (belum login) dan 403 (kasir mencoba membuka menu khusus Owner).',
      },
    ],
  },
  7: {
    whatWeBuild:
      'Validasi skema otomatis `Zod` di backend, sinkronisasi cache katalog menggunakan `TanStack Query` di React, serta endpoint penerima `Webhook` pembayaran QRIS bertanda tangan `HMAC-SHA256`.',
    whyItMatters:
      'Payment Gateway mengirim notifikasi bayar dari server luar; tanpa verifikasi tanda tangan kriptografi HMAC dan sifat idempoten, siapa pun bisa menembak sinyal "LUNAS" palsu ke API toko Anda.',
    flowSummary:
      'UI TanStack Query (invalidateQueries) ◀──▶ API Tervalidasi Zod ◀──[POST + Header X-Signature HMAC]── Server Payment Gateway QRIS',
    components: [
      {
        component: 'Skema Zod (safeParse + z.infer)',
        purpose: 'Memvalidasi payload runtime sekaligus menghasilkan tipe TypeScript otomatis dari satu definisi.',
      },
      {
        component: 'TanStack Query (useQuery & useMutation)',
        purpose: 'Menyegarkan stok produk di layar otomatis begitu transaksi sukses tanpa reload halaman.',
      },
      {
        component: 'Verifikasi HMAC-SHA256 atas Raw Body',
        purpose: 'Membuktikan secara matematis bahwa kabar pembayaran QRIS asli berasal dari mitra pembayaran resmi.',
      },
    ],
  },
  8: {
    whatWeBuild:
      'Pengujian unit otomatis dengan `Vitest`, pembungkusan aplikasi ke dalam `Multi-Stage Dockerfile` ramping (diuji langsung dengan `docker build` + `docker run` lokal), dan pipa pemeriksaan otomatis `GitHub Actions CI` yang aktif saat `git push`.',
    whyItMatters:
      'Mengandalkan klik manual setiap kali habis mengubah kode pasti menyisakan regresi; CI dan kontainer memastikan kode yang lolos tes di laptop berjalan identik saat nanti dikirim ke server cloud produksi.',
    flowSummary:
      'git push ──▶ GitHub Actions CI (typecheck + test + build) ──▶ Multi-Stage Docker Image (uji lokal :4000) ──▶ Siap Deploy Cloud',
    components: [
      {
        component: 'Vitest Unit Test Suite',
        purpose: 'Mengunci rumus uang, pajak, dan batas stok agar tidak pernah rusak diam-diam saat kode diubah.',
      },
      {
        component: 'Multi-Stage Dockerfile + USER node',
        purpose: 'Menggabungkan hasil build React dan server Express ke dalam satu image produksi kecil yang aman.',
      },
      {
        component: '.github/workflows/ci.yml & Healthcheck',
        purpose: 'Penjaga gawang otomatis di GitHub serta pemantau kesehatan koneksi database di produksi.',
      },
    ],
  },
  9: {
    whatWeBuild:
      'Dokumen konstitusi proyek `ARCHITECTURE_SPEC.md`, alur pengembangan *Vertical Slice* di atas branch Git terisolasi, serta penerapan **7-Point Production Audit** pada fitur baru laporan omzet Owner.',
    whyItMatters:
      'AI sangat cepat menulis kode tetapi sering melupakan penguncian transaksi, RBAC, atau performa indeks SQL; arsitek manusia wajib memegang spesifikasi dan mengaudit setiap `git diff` sebelum rilis.',
    flowSummary:
      'ARCHITECTURE_SPEC.md ──▶ Branch Git Terisolasi ──▶ Implementasi Fitur (Co-Pilot AI) ──▶ Audit 7-Titik & Vitest ──▶ Merge ke main',
    components: [
      {
        component: 'ARCHITECTURE_SPEC.md',
        purpose: 'Aturan baku tertulis (tipe uang integer, parameterized SQL, RBAC) yang wajib dipatuhi tim maupun AI.',
      },
      {
        component: 'Isolasi Branch Git & git diff',
        purpose: 'Sabuk pengaman untuk memeriksa setiap baris perubahan sebelum digabungkan ke jalur utama.',
      },
      {
        component: '7-Point Production Audit Checklist',
        purpose: 'Daftar periksa keamanan, transaksi ACID, performa indeks, dan penanganan error sebelum fitur dinyatakan siap.',
      },
    ],
  },
};
