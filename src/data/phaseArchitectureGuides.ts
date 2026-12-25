import type { LabArchitectureOverview, PhaseId } from '../types';

export const PHASE_ARCHITECTURE_GUIDES: Partial<Record<PhaseId, LabArchitectureOverview>> = {
  0: {
    whatWeBuild:
      'Lingkungan kerja lokal pertama (VS Code + 3 ekstensi wajib + Node.js LTS terverifikasi node -v) serta proyek mini struktur folder belajar-web/ yang disusun sepenuhnya lewat terminal.',
    whyItMatters:
      'Tanpa memahami folder, ekstensi, relatif path, editor, Node.js, dan terminal dasar, pemula akan sering terhenti pada error di lingkungan direktori (file tidak ditemukan atau perintah tidak dikenal) sebelum sempat belajar HTML maupun JavaScript.',
    flowSummary:
      'Kenali File & Path ──▶ Pasang VS Code & Node.js LTS (node -v) ──▶ Navigasi Terminal (mkdir/cd/dir) ──▶ Folder belajar-web/ Siap Dipakai',
    components: [
      {
        component: 'Sistem File & Path Relatif',
        purpose: 'Memahami ekstensi (termasuk di Windows), file tersembunyi, dan alamat ./ maupun ../ antar folder.',
      },
      {
        component: 'VS Code + Ekstensi Wajib',
        purpose: 'Meja kerja kode dengan Prettier, Live Server, ESLint, dan Format on Save aktif.',
      },
      {
        component: 'Runtime Node.js LTS',
        purpose: 'Mesin penjalan JavaScript stabil di laptop yang wajib siap sebelum masuk proyek mini Fase 05 (Kasir Console).',
      },
      {
        component: 'Terminal PowerShell Dasar',
        purpose: 'Menavigasi folder dan membaca pesan error satu perintah per baris.',
      },
    ],
  },
  1: {
    whatWeBuild:
      'Pemahaman utuh cara kerja internet dan browser serta laporan investigasi 1 situs nyata di DevTools (mencatat minimal 5 request beserta status code-nya di belajar-web/catatan/investigasi-devtools.txt).',
    whyItMatters:
      'Sebelum menulis HTML, CSS, atau JavaScript, kamu perlu tahu bahwa halaman web bekerja lewat pola Request-Response antara browser dan server, dan DevTools dipakai untuk melihatnya langsung.',
    flowSummary:
      'Ketik URL ──▶ DNS & Koneksi Aman (TCP/TLS) ──▶ Request–Response HTTP (GET/POST) ──▶ Inspeksi Nyata di DevTools (Elements, Console, Network)',
    components: [
      {
        component: 'Pola Client–Server',
        purpose: 'Memahami siapa yang meminta data (browser) dan siapa yang melayani jawaban (server).',
      },
      {
        component: 'Anatomi URL & DNS',
        purpose: 'Membedah protokol, domain, path, query, serta fragment # dan peran DNS menerjemahkan domain ke alamat IP.',
      },
      {
        component: 'HTTP Versi Ringan & HTTPS',
        purpose: 'Membedakan GET vs POST, arti status 200/404/500, dan fungsi enkripsi HTTPS di jaringan publik.',
      },
      {
        component: 'Browser DevTools',
        purpose: 'Menginspeksi struktur (Elements), log/error (Console), dan lalu lintas request nyata (Network) dengan aman.',
      },
    ],
  },
  2: {
    whatWeBuild:
      'Halaman statis HTML5 semantik "Toko Karsa" di dalam folder belajar-web/toko-karsa/: profil toko, gambar lokal lewat path relatif, tabel katalog produk (thead/tbody/tfoot + colspan), tautan ke halaman tentang.html, dan form kontak aksesibel.',
    whyItMatters:
      'Struktur HTML yang bersih adalah pondasi seluruh halaman web. Sebelum memberi warna di Fase 03 atau logika interaktif di Fase 05–07, setiap dokumen wajib bermakna jelas bagi browser, keyboard, pembaca layar, dan mesin pencari.',
    flowSummary:
      'Kerangka HTML5 (<head> + <body>) ──▶ Struktur Semantik (<header>, <nav>, <main>, <footer>) ──▶ Teks, Link, Gambar & Tabel Katalog ──▶ Form Kontak Aksesibel',
    components: [
      {
        component: 'Metadata & Aksesibilitas Dasar',
        purpose: 'Menjamin bahasa (lang="id"), charset UTF-8, meta viewport, title unik, urutan heading, dan teks alt terpasang rapi.',
      },
      {
        component: 'Landmark Semantik & Navigasi',
        purpose: 'Membagi halaman ke peran nyata (<header>, <nav>, <main>, <section>, <aside>, <footer>) lengkap dengan tautan relatif.',
      },
      {
        component: 'Tabel Katalog Produk',
        purpose: 'Menyajikan daftar harga dan stok memakai <caption>, <thead>, <tbody>, <tfoot>, <th scope>, dan colspan yang seimbang.',
      },
      {
        component: 'Form Kontak Aksesibel',
        purpose: 'Mengikat <label for> ke setiap kontrol, memakai tipe input tepat + required, dan menetapkan atribut type pada <button>.',
      },
    ],
  },
  3: {
    whatWeBuild:
      'Stylesheet eksternal styles.css untuk menghias halaman HTML statis Toko Karsa dari Fase 02 (belajar-web/toko-karsa/): token warna :root, tipografi nyaman dibaca, reset border-box, header sticky, badge promo relative/absolute, tabel katalog & form rapi, serta tombol bertransisi dan ramah keyboard.',
    whyItMatters:
      'Memisahkan struktur (HTML) dan tampilan (CSS) membuat desain mudah dirawat lintas halaman, mencegah tata letak meluber akibat salah hitung Box Model, serta melatih cara melacak konflik aturan lewat DevTools sebelum mempelajari tata letak lanjutan.',
    flowSummary:
      'Link CSS Eksternal (<link>) ──▶ Token :root & Reset border-box ──▶ Tipografi, Box Model & Display/Position ──▶ Interaksi (:hover/:focus-visible) & Audit DevTools',
    components: [
      {
        component: 'CSS Eksternal & Variabel :root',
        purpose: 'Satu file styles.css untuk index.html dan tentang.html dengan token warna terpusat via var(--...).',
      },
      {
        component: 'Tipografi & Sistem Unit',
        purpose: 'Memadukan font stack fallback, line-height tanpa satuan, rem untuk teks/ruang, px untuk border, dan % untuk gambar.',
      },
      {
        component: 'Box Model, Display & Position',
        purpose: 'Reset box-sizing: border-box, wadah max-width terpusat, tautan inline-block, header sticky, serta badge relative/absolute.',
      },
      {
        component: 'Interaksi Visual & Audit DevTools',
        purpose: 'Transition terarah, indikator :focus-visible untuk keyboard Tab, serta pembacaan panel Styles & Computed di DevTools.',
      },
    ],
  },
  5: {
    whatWeBuild:
      'Skrip Kasir Console (kasir-console.js) menggunakan dasar logika JavaScript murni: variabel, operator, pengolahan teks & angka Rupiah bulat, percabangan diskon, perulangan item, serta debugging dasar.',
    whyItMatters:
      'Sebelum menyentuh array, object, DOM browser, atau React, seorang programmer wajib nyaman berpikir langkah demi langkah: menyimpan data dengan benar, memutuskan cabang logika, mengulang proses dengan aman, dan melacak bug tanpa menebak.',
    flowSummary:
      'Data Input (const/let) ──▶ Hitungan & Validasi Ketat (===, &&, Number, Math.round) ──▶ Cabang Diskon (if/else) & Loop (for/while) ──▶ Output Struk Console',
    components: [
      {
        component: 'Variabel & Tipe Data Dasar',
        purpose: 'Menyimpan nama produk, harga Rupiah bulat, stok, status member, dan membedakan null vs undefined.',
      },
      {
        component: 'Operator & Format Teks/Angka',
        purpose: 'Menghitung subtotal, sisa bagi (%), perbandingan ketat (===), merapikan teks, dan membulatkan PPN 11%.',
      },
      {
        component: 'Percabangan Diskon & Cek Tunai',
        purpose: 'Menentukan diskon bertingkat, label metode bayar (switch), status stok (ternary), dan kembalian.',
      },
      {
        component: 'Perulangan & Debugging Console',
        purpose: 'Mengotomatiskan penjumlahan/antrean secara aman serta melacak bug memakai console.log berlabel dan breakpoint.',
      },
    ],
  },
  6: {
    whatWeBuild:
      'Modul Data Toko (modul-toko.js) berbasis JavaScript murni: struktur katalog array of objects serta 4 fungsi yang bisa dipakai ulang untuk cari produk, total stok, produk terlaris tanpa mutasi, dan total keranjang.',
    whyItMatters:
      'Hampir seluruh logika bisnis aplikasi web modern — mulai dari pencarian barang, perhitungan stok, laporan penjualan, hingga isi keranjang — bertumpu pada fungsi kecil, array of objects, dan method array yang aman dari bug.',
    flowSummary:
      'Katalog (Array of Objects) ──▶ Cari/Saring (find / filter) ──▶ Ringkas & Urut Aman (reduce / slice().sort) ──▶ Hitung Total Keranjang',
    components: [
      {
        component: 'Fungsi, Scope & Arrow Function',
        purpose: 'Membungkus setiap tugas bisnis ke mesin kecil dengan return eksplisit dan variabel lokal yang tidak saling menabrak.',
      },
      {
        component: 'Array, Object & Array of Objects',
        purpose: 'Memodelkan daftar barang toko secara seragam (sku, nama, harga, stok, terjual) dan isi keranjang pembeli.',
      },
      {
        component: 'Method Array I (forEach, map, filter, find)',
        purpose: 'Menggantikan loop panjang dengan perintah ringkas yang langsung menyatakan tujuannya.',
      },
      {
        component: 'Method Array II (reduce, slice().sort, some, every)',
        purpose: 'Menjamin nilai awal 0 pada reduce, mencegah mutasi urutan katalog asli, dan memvalidasi data sebelum dihitung.',
      },
    ],
  },
  7: {
    whatWeBuild:
      'Aplikasi mini keranjang belanja Vanilla JS "Toko Karsa" (kasir.html + kasir.js) di dalam folder belajar-web/toko-karsa/: katalog dinamis, tambah/ubah jumlah/hapus item via Event Delegation, form scan SKU tervalidasi, shortcut keyboard F2, serta persistensi keranjang di localStorage memakai JSON.',
    whyItMatters:
      'Menghubungkan HTML, CSS, dan JavaScript murni secara langsung di browser membuatmu benar-benar paham cara kerja DOM, Event Bubbling, dan penyimpanan lokal sebelum melangkah ke Git di Fase 08 maupun React di Fase 11.',
    flowSummary:
      '<script defer> + Data Katalog ──▶ Render DOM Aman (createElement + textContent) ──▶ Event Delegation & Validasi Form ──▶ Simpan JSON ke localStorage',
    components: [
      {
        component: 'Koneksi DOM & Render Dinamis',
        purpose: 'Memuat kasir.js dengan defer, memilih elemen via querySelector, dan merender ulang katalog/keranjang tanpa duplikasi.',
      },
      {
        component: 'Event Delegation & Shortcut F2',
        purpose: 'Satu listener pada wadah daftar (event.target.closest("button") + dataset) untuk semua tombol aksi, plus fokus cepat tombol F2.',
      },
      {
        component: 'Validasi Form Scan SKU',
        purpose: 'Menahan reload bawaan dengan event.preventDefault(), merapikan input trim/toUpperCase, dan menampilkan pesan error di DOM.',
      },
      {
        component: 'Persistensi JSON + localStorage',
        purpose: 'Menyimpan dan memuat ulang array keranjang (guard null & Array.isArray) agar belanjaan tidak hilang saat tab di-refresh.',
      },
    ],
  },
  8: {
    whatWeBuild:
      'Repositori Git lengkap untuk folder belajar-web/toko-karsa/ (landing page F04 + kasir interaktif F07), tersinkron ke GitHub dengan README.md, dan tayang online publik lewat GitHub Pages.',
    whyItMatters:
      'Git menjadi sabuk pengaman utama agar kamu bebas bereksperimen (sendiri maupun bersama AI) tanpa takut merusak proyek, sedangkan deploy statis pertama memberimu URL publik nyata sebagai penutup Blok B.',
    flowSummary:
      'Konfigurasi Git ──▶ init + .gitignore + commit ──▶ Branch/Merge ──▶ Push ke GitHub (origin) ──▶ GitHub Pages Live URL',
    components: [
      {
        component: 'Konfigurasi & Siklus Git',
        purpose: 'Identitas global, 3 zona Git, staging selektif, pesan commit atomik, serta audit perubahan dengan status/diff/log.',
      },
      {
        component: 'Branch, Merge & .gitignore',
        purpose: 'Isolasi eksperimen di branch fitur, penyaringan file lokal via .gitignore, pembatalan aman (restore/revert/stash), dan resolusi conflict.',
      },
      {
        component: 'GitHub Remote & README.md',
        purpose: 'Cadangan cloud online melalui remote origin (push/pull/clone) dan halaman sampul proyek berbahasa Markdown.',
      },
      {
        component: 'Deploy Statis & Sabuk Pengaman AI',
        purpose: 'Publikasi HTTPS gratis lewat GitHub Pages (path relatif ./ & huruf kecil semua) serta disiplin audit git diff --stat saat bekerja bersama AI.',
      },
    ],
  },
  16: {
    whatWeBuild:
      'Aplikasi web full-stack pertama TokoKarsa (`belajar-web/tokokarsa-fullstack/`): Frontend React + TypeScript + Tailwind v4 (`client/` di `:5173`), Backend Express 4 berlapis (`server/` di `:4000`) dengan `/api/v1/products` & Swagger UI `/api/docs`, serta PostgreSQL 16 (`:5432` / `tokokarsa_dev`).',
    whyItMatters:
      'Inilah titik puncak Blok D di mana UI, API, dan database permanen menyatu aman: rahasia tetap di `server/.env`, query berparameter & whitelist `ORDER BY` melindungi PostgreSQL, `AbortController` mencegah race condition, dan OpenAPI 3.1 menjaga kontrak tetap jelas.',
    flowSummary:
      'React + useSearchParams + AbortController (:5173) ──[Vite Proxy /api · CORS Produksi]──▶ Express 4 Lapis + /api/v1 + /api/docs (:4000) ──[pg.Pool $1 / Number()]──▶ PostgreSQL 16 (:5432)',
    components: [
      {
        component: 'client/ (Vite :5173 + React + Tailwind v4)',
        purpose: 'UI manajemen produk 4 kondisi (loading/error/empty/ready), CRUD anti double-submit, `useSearchParams`, `AbortController`, dan Vite proxy `/api`.',
      },
      {
        component: 'server/ (Express 4 :4000 · 4 Lapis)',
        purpose: 'Validasi `.env` fail-fast, CORS whitelist, Route → Controller → Service → Repository, validator manual bertipe, dan Error Handler 4-argumen.',
      },
      {
        component: 'OpenAPI 3.1 + Swagger UI (/api/docs) & /api/v1',
        purpose: 'Kontrak API hidup yang bisa langsung dicoba dari browser (`/api/docs` & `/api/openapi.json`) dengan versioning URL `/api/v1`.',
      },
      {
        component: 'PostgreSQL 16 (:5432 / tokokarsa_dev)',
        purpose: 'Penyimpanan permanen tabel `categories` & `products` (`BIGINT` -> `Number(...)`, `deleted_at IS NULL`, `ILIKE`, `LIMIT/OFFSET`).',
      },
    ],
  },
  4: {
    whatWeBuild:
      'Landing page Toko Karsa yang responsif (HP, tablet, dan laptop) serta pratinjau halaman kasir 2 kolom statis di dalam folder belajar-web/toko-karsa/ menggunakan HTML5 dan CSS murni (Flexbox, CSS Grid, dan Mobile-First @media query).',
    whyItMatters:
      'Halaman web nyata diakses dari layar kecil hingga monitor lebar. Menguasai Flexbox, CSS Grid, dan Mobile-First sejak dini mencegah tata letak berantakan, horizontal scrollbar, serta gambar gepeng sebelum kamu menambahkan logika JavaScript.',
    flowSummary:
      'Navbar Flexbox (flex-wrap + gap) ──▶ Grid Produk auto-fit + Foto Responsif ──▶ Peta grid-template-areas ──▶ Layar Kasir 2 Kolom Mobile-First',
    components: [
      {
        component: 'Flexbox I & II (1 Dimensi)',
        purpose: 'Menata navbar responsif, baris item struk, serta susunan vertikal isi kartu agar tombol bawah rata sejajar.',
      },
      {
        component: 'CSS Grid I & II (2 Dimensi)',
        purpose: 'Menyusun kisi kartu adaptif repeat(auto-fit, minmax(220px, 1fr)), peta grid-template-areas, dan jalur aman minmax(0, 1fr).',
      },
      {
        component: 'Mobile-First & Gambar Responsif',
        purpose: 'Mulai dari 1 kolom ponsel lalu melebar di @media (min-width: 768px / 1024px) beserta aspect-ratio dan object-fit: cover.',
      },
      {
        component: 'Inspeksi Device Toolbar DevTools',
        purpose: 'Menguji lebar 390px, 768px, dan 1280px serta memeriksa garis bantu flex dan grid langsung di browser.',
      },
    ],
  },
  9: {
    whatWeBuild:
      'Proyek mini katalog produk asinkron TokoKarsa (belajar-web/katalog-api-tokokarsa/) berbasis ES Modules & npm yang mengambil data dari API publik dengan 4 kondisi UI (loading, error, empty, ready), Custom Error, dan AbortController.',
    whyItMatters:
      'Sebelum memakai TypeScript dan framework UI modern, kamu perlu menguasai cara JavaScript mengelola memori referensi, sintaks ES6+, imutabilitas data, pemisahan file modul, penanganan error, Event Loop, dan komunikasi jaringan async/await yang aman.',
    flowSummary:
      'ES Modules (import/export + package.json) ──▶ Transformasi Imutabel & ES6+ ──▶ Promise & Event Loop ──▶ fetch() + Guard res.ok + 4 Kondisi UI',
    components: [
      {
        component: 'ES Modules & npm (package.json)',
        purpose: 'Memecah kode ke src/format.js, src/api.js, dan src/app.js dengan "type": "module" serta menjaga node_modules/ di .gitignore.',
      },
      {
        component: 'Transformasi Imutabel & ES6+',
        purpose: 'Destructuring, spread/rest, ?., ??, dan method array (map/filter/reduce/sort aman) tanpa mutasi data asli.',
      },
      {
        component: 'Error Handling & Custom Error',
        purpose: 'Class ApiHttpError extends Error, try/catch/finally untuk selalu mematikan loading, serta penanganan AbortError.',
      },
      {
        component: 'async/await, fetch() & 4 Kondisi UI',
        purpose: 'Guard wajib if (!res.ok), status loading/error/empty/ready, dan pembatalan request memakai AbortController.',
      },
    ],
  },
  10: {
    whatWeBuild:
      'Mesin keranjang TokoKarsa berbasis TypeScript ketat (belajar-web/keranjang-ts-tokokarsa/, Zero any) hasil migrasi bertahap dari JavaScript: kontrak interface, literal union, generics ApiResult<T>, utility types, dan parser JSON aman dari unknown.',
    whyItMatters:
      'TypeScript menangkap typo nama properti, salah tipe angka/teks, dan mutasi array langsung saat kode masih ditulis — menghemat waktu debugging dan menjaga kualitas kode saat proyek membesar.',
    flowSummary:
      'tsconfig.json (strict + noEmit) ──▶ Kontrak Tipe (src/types/pos.ts) ──▶ Mesin Keranjang Imutabel (cartEngine.ts) ──▶ Audit npm run typecheck (0 Error)',
    components: [
      {
        component: 'tsconfig.json & tsc --noEmit',
        purpose: 'Menjalankan pemeriksaan tipe ketat saat compile-time tanpa mengotori folder dengan output JS sementara.',
      },
      {
        component: 'src/types/pos.ts',
        purpose: 'Satu sumber kebenaran tipe domain: PaymentMethod literal union, Product, CartItem, CartSummary, dan ApiResult<T>.',
      },
      {
        component: 'src/domain/cartEngine.ts',
        purpose: 'Logika keranjang imutabel (readonly CartItem[]), Math.round() Rupiah bulat, dan parseSavedCart() dari unknown.',
      },
      {
        component: 'Migrasi JS → TS (Zero any)',
        purpose: 'Menghilangkan implicit any, menjaga null/undefined, serta memvalidasi data luar saat runtime.',
      },
    ],
  },
  11: {
    whatWeBuild:
      'Layar kasir React + TypeScript + Tailwind CSS v4 berbahan data dummy lokal (`KPI-01`, `TEH-01`, `ROT-01`, `SUS-01`) dengan komposisi komponen (`PanelBox`, `CatalogPanel`, `CartPanel`), Controlled Form, Lifting State Up, dan Derived State.',
    whyItMatters:
      'Menyimpan subtotal atau daftar tersaring di `useState` terpisah sering memicu angka tidak sinkron. Satu sumber kebenaran (`cart` di `App.tsx`) menjamin sisa stok katalog dan total struk selalu cocok di setiap siklus render.',
    flowSummary:
      'Event Klik / Ketik Input ──▶ Setter Immutabel di App.tsx ──▶ Hitung Derived State (filter, subtotal, PPN 11%, kembalian) ──▶ Render Ulang Katalog & Struk',
    components: [
      {
        component: 'App.tsx (Lifting State Up)',
        purpose: 'Menyimpan satu sumber kebenaran (`searchQuery`, `cart`, `cashText`) dan membagikannya turun lewat Props read-only.',
      },
      {
        component: 'PanelBox, CatalogPanel & CartPanel',
        purpose: 'Komponen presentasi modular memakai `children`, callback props, `key={item.sku}`, dan Controlled Input.',
      },
      {
        component: 'Tailwind CSS v4 (min-w-0 & tabular-nums)',
        purpose: 'Layout kasir responsif 1 kolom (HP) → 2 kolom (laptop) dengan peta kelas status utuh dan kolom angka Rupiah sejajar.',
      },
    ],
  },
  12: {
    whatWeBuild:
      'Aplikasi kasir multi-halaman TokoKarsa POS (`belajar-web/kasir-react-lanjut/`) yang terhubung ke API tiruan `json-server@0.17.4` (`:4000`), lengkap dengan Custom Hook `AbortController`, `useReducer` + Context, React Router + 404, 4 kondisi UI, anti double-submit, form `react-hook-form`, serta Error Boundary & `React.lazy`/`Suspense`.',
    whyItMatters:
      'Sebelum membangun API server sungguhan di Blok D, siswa perlu menguasai pola ketahanan antarmuka nyata: jaringan lambat, klik ganda, navigasi lintas halaman tanpa kehilangan keranjang, serta pemisahan logika dari tampilan.',
    flowSummary:
      'React Router (/ , /produk/:id, /tambah-produk, /riwayat, *) ──▶ Custom Hook (useEffect + AbortController) ──▶ API Tiruan json-server (:4000) ──▶ CartContext (useReducer) & UI 4 Kondisi',
    components: [
      {
        component: 'useProductSearch & CartContext (useReducer)',
        purpose: 'Menyinkronkan katalog dengan debounce + pembatalan AbortController serta memusatkan seluruh aturan perubahan keranjang.',
      },
      {
        component: 'React Router, 4 Kondisi UI & react-hook-form',
        purpose: 'Memisahkan halaman transaksi, detail produk, form tambah barang, riwayat, serta fallback 404 tanpa reload halaman penuh.',
      },
      {
        component: 'PosErrorBoundary & React.lazy/Suspense',
        purpose: 'Menangkap error render agar tidak muncul layar putih dan memecah bundle halaman riwayat agar muat awal lebih cepat.',
      },
    ],
  },
  13: {
    whatWeBuild:
      'Server CRUD API produk TokoKarsa berbasis Node.js + Express dengan array in-memory (`KPI-01`, `TEH-01`, `ROT-01`, `SUS-01`), diawali server murni `node:http` lalu pipa middleware `requestLogger`, `express.json()`, `validateProduct`, `productsRouter`, dan `errorHandler` 4-argumen.',
    whyItMatters:
      'Memahami anatomi HTTP, stream body `node:http`, alur `next()`, dan prinsip "Never Trust the Client" menjadi fondasi wajib sebelum menghubungkan server ke penyimpanan data permanen pada fase berikutnya.',
    flowSummary:
      'Alat Uji (Thunder Client / .http / curl.exe / Invoke-RestMethod) ──▶ requestLogger ──▶ express.json() ──▶ productsRouter (Array RAM) ──▶ 404 Fallback / errorHandler (4 Argumen)',
    components: [
      {
        component: 'Server Murni node:http (src/rawServer.ts)',
        purpose: 'Memahami request/response, parsing URL, dan pengumpulan chunk stream body tanpa bantuan framework.',
      },
      {
        component: 'Middleware Express (Logger, JSON Parser, Validator)',
        purpose: 'Mengatur alur pipa `(req, res, next)` secara berurutan agar data cacat ditolak 400 sebelum masuk handler.',
      },
      {
        component: 'Router CRUD In-Memory & Preview Harga Server',
        purpose: 'Menyediakan GET/POST/PATCH/DELETE (200/201/204/404/409) sekaligus menghitung total dari harga katalog server.',
      },
      {
        component: 'Paket Uji Happy Path & Sad Path',
        purpose: 'Memverifikasi seluruh status code dan jebakan alias `curl` PowerShell 5.1 lewat `requests/products.http`, `curl.exe`, dan `Invoke-RestMethod`.',
      },
    ],
  },
  14: {
    whatWeBuild:
      'Skema relasional PostgreSQL 16 TokoKarsa yang bersih (`schema.sql`), data contoh konsisten 4 SKU inti + uji arsip/belum laku (`seed.sql`), serta 20 query laporan penjualan dan stok (`reports.sql`).',
    whyItMatters:
      'Data yang rapi di 5 tabel ternormalisasi 3NF mencegah salah ketik kategori/pemasok, sementara snapshot harga `unit_price` dan tipe angka eksak (`BIGINT`/`NUMERIC`) melindungi akurasi pembukuan selamanya.',
    flowSummary:
      'categories & suppliers ──(1:N)──▶ products ◀──(M:N lewat transaction_items ber-snapshot unit_price)──▶ transactions ──▶ 20 Query Laporan (JOIN / GROUP BY / HAVING)',
    components: [
      {
        component: 'schema.sql (5 Tabel + Constraints)',
        purpose: 'Mendefinisikan `categories`, `suppliers`, `products`, `transactions`, dan `transaction_items` lengkap dengan `BIGINT`, `TIMESTAMPTZ`, `CHECK`, `UNIQUE`, dan `FOREIGN KEY ON DELETE`.',
      },
      {
        component: 'seed.sql (Data Uji Lengkap)',
        purpose: 'Mengisi 4 SKU inti (`KPI-01`, `TEH-01`, `ROT-01`, `SUS-01`), produk belum laku (`GUL-01`), produk arsip (`deleted_at`), dan 4 transaksi `INV-2026-001`..`004`.',
      },
      {
        component: 'reports.sql (20 Query Laporan)',
        purpose: 'Melatih seluruh kebutuhan laporan harian TokoKarsa mulai dari `SELECT`/`ILIKE`, agregasi `GROUP BY`/`HAVING`, `INNER JOIN` 3 tabel, `LEFT JOIN` + `COALESCE`, hingga audit snapshot `unit_price`.',
      },
    ],
  },
  15: {
    whatWeBuild:
      'Alur database produksi PostgreSQL 16 TokoKarsa: migrasi SQL bernomor urut (`schema_migrations`), analitik CTE & Window Function, `VIEW` produk aktif, `UPSERT` restock, `TRIGGER` audit (`stock_audit_logs`), pencarian `pg_trgm`/Full-Text Search ber-index `GIN`, optimasi B-Tree & `EXPLAIN ANALYZE`, transaksi ACID `FOR UPDATE` anti-deadlock, serta backup/restore aman (`pg_dump -f` / `pg_restore`).',
    whyItMatters:
      'Memisahkan perubahan skema lewat migrasi menjaga data transaksi tetap utuh; trigger & transaksi ACID menjamin saldo stok tidak pernah minus atau hilang jejak; sedangkan backup teruji lewat `-f` melindungi toko dari bencana data.',
    flowSummary:
      'migrations/001..003.sql + seed/ ──▶ CTE/Window & VIEW/UPSERT/TRIGGER ──▶ pg_trgm/FTS (GIN) & EXPLAIN ──▶ BEGIN/FOR UPDATE/COMMIT ──▶ pg_dump -f & pg_restore',
    components: [
      {
        component: 'Migrasi Berurutan & Audit Otomatis',
        purpose: 'Tabel `schema_migrations` mencatat perubahan DDL bertahap sementara `stock_audit_logs` + `TRIGGER` merekam setiap perubahan stok.',
      },
      {
        component: 'Analitik & Pencarian Cepat',
        purpose: 'CTE (`WITH`), `ROW_NUMBER`/`RANK`, index `B-Tree` Partial, serta index `GIN` untuk `pg_trgm` dan `tsvector`/`tsquery`.',
      },
      {
        component: 'Integritas ACID & Backup Aman',
        purpose: 'Blok `BEGIN ... ORDER BY sku ASC FOR UPDATE ... COMMIT/ROLLBACK` serta pencadangan `pg_dump -f` / `-Fc` dan uji `pg_restore` ke `tokokarsa_restore`.',
      },
    ],
  },
  17: {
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
  19: {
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
  21: {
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
  22: {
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
