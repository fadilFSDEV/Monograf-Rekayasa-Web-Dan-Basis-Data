import type { RawPhaseModule } from '../../types';

export const PHASE_F16: RawPhaseModule = {
  "id": 16,
  "blockId": "D",
  "status": "ready",
  "layer": "Blok D · Backend & Database",
  "title": "Full-Stack Pertama: Menyambungkan Semuanya",
  "shortTitle": "Full-Stack Pertama",
  "subtitle": "Struktur client/server, koneksi pg Pool, desain kontrak REST, validasi, arsitektur berlapis, .env, CORS & Vite proxy. Memuat simulator, tantangan, misi, praktik laptop, dan kuis dari Fase 00 lama.",
  "estimatedMinutes": 1440,
  "posMilestone": "Workspace lokal & manajemen produk TokoKarsa full-stack",
  "objectives": [
    "Menyiapkan struktur folder proyek full-stack nyata (`client/` dan `server/`), memahami `package.json`, `node_modules`, dan skrip npm dari terminal.",
    "Menyalakan PostgreSQL 16 di komputer lokal (via Docker Compose atau installer), membaca anatomi `DATABASE_URL`, dan menjalankan file migrasi `.sql` pertama.",
    "Memahami mengapa frontend (`localhost:3000`) dan backend (`localhost:4000`) berbeda Origin, serta cara menghubungkannya dengan CORS whitelist atau Vite Proxy.",
    "Memisahkan aturan keamanan file `.env` backend (rahasia server) vs `VITE_*` frontend (terbuka di browser) beserta perlindungan `.gitignore`.",
    "Menguasai cara kerja DOM Tree & Browser Events dasar (`addEventListener`, `e.preventDefault()`, Event Bubbling, dan penangkapan tombol keyboard scanner kasir).",
    "Menjalankan 3 proses lokal secara serentak dan mendiagnosa error nyata (`ECONNREFUSED`, `CORS blocked`, port bentrok) lewat Terminal & Browser DevTools."
  ],
  "simulatorId": "local-setup",
  "simulatorTitle": "Simulator Dapur Lokal 3-Proses (Port 3000 ↔ 4000 ↔ 5432) & Diagnosa Setup",
  "simulatorSubtitle": "Nyalakan/matikan Vite, Express, dan PostgreSQL lokal, uji efek salah port CORS atau salah password DATABASE_URL, dan amati error persis seperti yang muncul di laptop nyata.",
  "submodules": [
    {
      "id": "f16-m1",
      "code": "16.1",
      "title": "Dari Folder Kosong: Terminal, Node.js, package.json & Struktur Full-Stack",
      "summary": "Apa yang pertama kali diketik seorang engineer ketika memulai proyek web dari direktori kosong di laptop, dan bagaimana memisahkan folder frontend dan backend agar tidak berantakan.",
      "estimatedMinutes": 25,
      "architectureBlueprint": {
        "whatWeBuild": "Satu folder induk repositori Git (`tokokarsa-pos/`) yang terbagi tegas menjadi ruang dapur backend (`server/`) dan ruang tampilan kasir (`client/`).",
        "whyArchitecturally": "Memisahkan `client/` dan `server/` mencegah paket rahasia database (`pg`, `bcrypt`, `.env`) ikut terbundel ke dalam file JavaScript publik yang diunduh browser pengguna.",
        "componentsNeeded": [
          {
            "component": "tokokarsa-pos/ (.git)",
            "purpose": "Folder induk tempat riwayat Git mencatat perkembangan frontend dan backend dalam satu atap."
          },
          {
            "component": "server/package.json",
            "purpose": "Daftar paket backend (express, pg, cors, dotenv, tsx) dan skrip terminal."
          },
          {
            "component": "client/ (Vite + React + TS)",
            "purpose": "Kerangka UI browser cepat (awalnya menyala di port :5173 sebelum diarahkan ke :3000 di vite.config.ts)."
          }
        ]
      },
      "windowsPowerShellNote": "Windows PowerShell 5.1 bawaan menolak operator penggabung \"&&\" (muncul error: The token && is not a valid statement separator). Ketik perintah satu baris demi satu baris dengan Enter! Selain itu, saat server Vite/Express sudah menyala, terminal memang sengaja \"terkunci\" menjaga server—jangan di-terminate, cukup klik tombol \"+\" di IDE untuk membuka tab terminal baru.",
      "paragraphs": [
        "Tantangan terbesar pemula murni (0% pengalaman terminal) setelah membaca teori adalah kebingungan fisik saat berhadapan dengan layar kosong di laptop sendiri: \"Tombol apa yang harus saya klik untuk membuka terminal? Bagaimana cara membuat folder `src/` atau file `.env`? Di mana menaruh kode tampilan dan kode database?\" Pertama, bukalah folder kerja Anda di VS Code (tekan `Ctrl + `` untuk membuka panel Terminal di bawah) atau IntelliJ / WebStorm (tekan `Alt + F12`). Perhatikan tulisan di kiri kursor seperti `PS C:\\Users\\nama\\Downloads>`—itulah alamat folder tempat Anda sedang berdiri. Untuk aplikasi web modern, kita membuat satu folder induk proyek `tokokarsa-pos/`, lalu membaginya tegas menjadi dua ruang kerja terpisah: `client/` (berisi antarmuka React + Vite yang berjalan di browser kasir) dan `server/` (berisi API Node.js + Express yang berbicara dengan database PostgreSQL).",
        "Setiap folder Node.js punya satu file konfigurasi utama bernama `package.json`. Isinya tiga hal: (1) `dependencies` — paket yang ikut jalan saat aplikasi dipakai (misalnya `react` di client, atau `express` dan `pg` di server), (2) `devDependencies` — alat bantu saat ngoding saja (seperti `typescript`, `vite`, `tsx`), dan (3) `scripts` — pintasan perintah terminal seperti `npm run dev` atau `npm run build`.",
        "Waktu kamu menjalankan `npm install`, npm mengunduh semua paket ke folder `node_modules/` dan mengunci versinya di `package-lock.json`. Simpan `package.json` dan `package-lock.json` ke Git supaya versi paketnya selalu sama di komputer lain, tapi jangan masukkan `node_modules/` karena ukurannya besar dan bisa dipasang ulang kapan saja lewat `npm install`.",
        "Agar pemula punya \"tombol undo\" permanen sejak hari pertama, kenali 4 perintah Git dasar yang langsung dipakai di setiap lab: `git status` (cek file apa saja yang berubah dan pastikan `.env` tidak ikut terlacak), `git add .` (menandai perubahan siap simpan), dan `git commit -m \"pesan singkat\"` (mengunci titik simpanan lokal). Strategi branching tim & CI/CD akan didalami nanti di Fase 08, namun kebiasaan `commit` kecil di akhir setiap langkah sudah bisa Anda mulai dari sini."
      ],
      "analogy": "Bayangkan membuka restoran dari ruko kosong. Anda langsung membuat sekat antara Ruang Makan Depan (`client/` tempat pelanggan memilih menu) dan Dapur Belakang (`server/` tempat koki memasak dan memegang kunci gudang bahan). `package.json` adalah daftar resep & peralatan resmi, sedangkan `node_modules/` adalah karung bahan mentah yang tidak perlu dibawa saat pindah gedung—cukup bawa daftar belanjanya.",
      "table": {
        "caption": "Anatomi Folder Proyek Full-Stack TokoKarsa POS dari Nol",
        "headers": [
          "Lokasi Folder / File",
          "Berjalan Di Mana",
          "Port Lokal",
          "Isi Utama"
        ],
        "rows": [
          [
            "tokokarsa-pos/docker-compose.yml",
            "Mesin Docker Lokal",
            "5432",
            "Mesin database PostgreSQL 16 + volume data persisten"
          ],
          [
            "tokokarsa-pos/server/",
            "Node.js Server Lokal",
            "4000",
            "Express API, koneksi pg Pool, migrasi SQL, file .env rahasia"
          ],
          [
            "tokokarsa-pos/client/",
            "Vite Dev -> Browser",
            "3000",
            "Komponen React, Tailwind CSS, pemanggil fetch() ke API"
          ],
          [
            "tokokarsa-pos/.gitignore",
            "Git Lokal",
            "-",
            "Mencegah node_modules/, dist/, dan .env bocor ke GitHub"
          ]
        ]
      },
      "dissectedCode": {
        "title": "Bedah Perintah Terminal Inisialisasi Proyek Full-Stack Pertama di Laptop",
        "language": "bash",
        "caption": "Klik tiap baris perintah (ditulis per baris agar 100% aman di Windows PowerShell maupun Linux/Mac) untuk memahami apa yang terjadi di komputer Anda.",
        "lines": [
          {
            "code": "mkdir tokokarsa-pos\ncd tokokarsa-pos",
            "syntaxFocus": "mkdir & cd (Buat & Masuk Folder Induk)",
            "explanation": "Membuat folder induk baru bernama tokokarsa-pos lalu memindahkan posisi kursor terminal masuk ke dalamnya.",
            "whyUsed": "Ditulis terpisah per baris tanpa \"&&\" agar bebas error sintaks di Windows PowerShell 5.1."
          },
          {
            "code": "git init -b main",
            "syntaxFocus": "git init -b main (Cabang Utama \"main\" Konsisten)",
            "explanation": "Membuat folder tersembunyi .git/ dengan nama cabang utama langsung disetel ke \"main\" (mencegah Git Windows lama memakai nama \"master\").",
            "whyUsed": "Agar perintah git push origin main dan pipeline CI/CD GitHub Actions di Fase 08–09 langsung cocok tanpa bentrok nama cabang!"
          },
          {
            "code": "mkdir server\ncd server\nnpm init -y",
            "syntaxFocus": "Subfolder server/ & npm init -y",
            "explanation": "Membuat ruang kerja backend server/, masuk ke dalamnya, dan membuat file package.json awal otomatis (-y = yes).",
            "whyUsed": "Memisahkan dependensi server (express, pg, bcrypt) agar tidak bercampur dengan pustaka UI browser."
          },
          {
            "code": "npm install express pg cors dotenv",
            "syntaxFocus": "Instalasi Runtime Dependencies Server",
            "explanation": "Memasang framework HTTP (express), kabel driver PostgreSQL (pg), pengatur izin lintas port (cors), dan pembaca .env (dotenv).",
            "whyUsed": "Empat paket ini adalah kebutuhan dasar untuk membuat server Express yang terhubung ke PostgreSQL."
          },
          {
            "code": "npm install -D typescript tsx @types/node @types/express @types/pg @types/cors",
            "syntaxFocus": "Flag -D (devDependencies TypeScript)",
            "explanation": "Memasang kompiler TypeScript, runner live-reload tsx, dan kamus tipe (@types/*) khusus untuk waktu pengembangan.",
            "whyUsed": "tsx watch menjalankan file .ts server secara langsung dan otomatis me-restart server tiap kali Anda menyimpan file."
          },
          {
            "code": "cd ..\nnpm create vite@latest client -- --template react-ts",
            "syntaxFocus": "Naik ke Induk (cd ..) & Rakit Frontend client/",
            "explanation": "Keluar dari server/ kembali ke tokokarsa-pos/, lalu memanggil generator resmi Vite untuk merakit React + TypeScript di folder client/.",
            "whyUsed": "Jika saat instalasi memilih \"Start now: Yes\", Vite otomatis hidup di localhost:5173 dan mengunci tab tersebut—buka tab \"+\" baru untuk lanjut bekerja!"
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Menjalankan perintah npm install di folder yang salah",
          "mistake": "Mengetik npm run dev di folder induk tokokarsa-pos/ padahal package.json adanya di dalam tokokarsa-pos/client/ atau server/, sehingga muncul error ENOENT: Could not read package.json.",
          "industryFix": "Selalu cek posisi terminal Anda dengan perintah pwd (atau lihat path di kiri kursor terminal) sebelum menjalankan perintah npm."
        },
        {
          "title": "Mencampur paket database (pg / bcrypt) ke dalam folder client React",
          "mistake": "Menginstal driver PostgreSQL di dalam kode frontend React dan mencoba konek database langsung dari browser.",
          "industryFix": "Browser tidak bisa dan DILARANG membuka koneksi TCP database langsung! Hanya folder server/ yang memegang driver pg dan password database."
        }
      ]
    },
    {
      "id": "f16-m2",
      "code": "16.2",
      "title": "Menghubungkan Frontend (:3000) ke Backend (:4000): Vite Proxy & Solusi Error CORS",
      "summary": "Mengapa browser memblokir fetch() dari localhost:3000 ke localhost:4000 dengan pesan merah CORS Policy, dan dua cara bersih mengatasinya tanpa trik berbahaya.",
      "estimatedMinutes": 26,
      "architectureBlueprint": {
        "whatWeBuild": "Jembatan komunikasi HTTP resmi antara aplikasi React di browser (Port 3000) dan server API Express (Port 4000) menggunakan CORS Whitelist serta Vite Dev Proxy.",
        "whyArchitecturally": "Browser menerapkan pengaman Same-Origin Policy (SOP): port :3000 (atau :5173 bawaan Vite) dan port :4000 dianggap dua gedung berbeda. Tanpa izin eksplisit dari server, browser wajib memblokir pembacaan respons demi melindungi pengguna dari pencurian data lintas situs.",
        "componentsNeeded": [
          {
            "component": "Middleware cors() di Express",
            "purpose": "Mengirimkan header izin resmi Access-Control-Allow-Origin khusus untuk port frontend kita."
          },
          {
            "component": "server.port & proxy di vite.config.ts",
            "purpose": "Mengunci port Vite ke 3000 (dari default 5173) dan meneruskan panggilan /api langsung ke localhost:4000."
          }
        ]
      },
      "windowsPowerShellNote": "Secara bawaan, Vite pertama kali menyala di http://localhost:5173. Setelah Anda menambahkan pengaturan \"port: 3000\" di client/vite.config.ts, Vite akan berpindah ke http://localhost:3000 agar cocok persis dengan izin CORS di Express.",
      "paragraphs": [
        "Hampir 99% pemula yang pertama kali memisahkan proyek React dan server Express di laptop pasti menabrak tembok yang sama: server Express di `http://localhost:4000/api/products` sudah berhasil dibuka langsung di tab browser, TETAPI begitu dipanggil lewat `fetch()` dari aplikasi React di `http://localhost:3000`, layar kosong dan Console merah berteriak: `Access to fetch at \"http://localhost:4000/api/products\" from origin \"http://localhost:3000\" has been blocked by CORS policy`!",
        "Tenang—itu BUKAN bug pada React Anda, melainkan fitur keamanan inti browser bernama **Same-Origin Policy (SOP)**. Bagi browser, dua alamat hanya dianggap satu \"Origin\" (satu rumah) jika **Skema + Host + Port**-nya kembar identik. Meskipun sama-sama `localhost`, port `:3000` dan port `:4000` dianggap **dua rumah berbeda**! Demi mencegah situs jahat diam-diam membaca data API lokal Anda, browser menahan responsnya kecuali server `:4000` secara eksplisit mengirim surat izin HTTP Header bernama `Access-Control-Allow-Origin: http://localhost:3000`.",
        "Ada dua cara standar industri untuk menyambungkan keduanya secara mulus: **(1) Pasang Middleware `cors` dengan Whitelist Eksak di Express** — atur `app.use(cors({ origin: process.env.CLIENT_ORIGIN, credentials: true }))` di server backend, dan sertakan `credentials: \"include\"` pada `fetch()` jika memakai Cookie sesi; atau **(2) Aktifkan Dev Proxy di `vite.config.ts`** — arahkan setiap request `/api` dari Vite `:3000` agar diteruskan di balik layar ke `http://localhost:4000`, sehingga di mata browser frontend dan backend tampak berada di satu origin yang sama (`localhost:3000/api/...`)!"
      ],
      "analogy": "Bayangkan kurir browser diminta mengambil dokumen dari Gedung A (Port 3000) ke Gedung B (Port 4000). Satpam browser wajib bertanya dulu ke resepsionis Gedung B (request Preflight OPTIONS): \"Apakah penghuni Gedung A memang diizinkan mengambil data dari sini?\" Kalau Gedung B tidak memasang plang izin atas nama Gedung A (header CORS), satpam browser menolak menyerahkan dokumennya.",
      "table": {
        "caption": "Diagnosa Cepat 3 Error Koneksi Frontend <-> Backend di Laptop",
        "headers": [
          "Pesan Error di Console / Network",
          "Penyebab Sebenarnya",
          "Solusi Tepat"
        ],
        "rows": [
          [
            "net::ERR_CONNECTION_REFUSED",
            "Proses server Express di port 4000 BELUM dinyalakan atau salah nomor port",
            "Buka terminal kedua, masuk ke folder server/, jalankan npm run dev"
          ],
          [
            "Blocked by CORS policy: No Access-Control-Allow-Origin",
            "Server hidup, tapi belum memasang middleware cors() atau salah tulis port origin",
            "Pasang cors({ origin: \"http://localhost:3000\", credentials: true }) di Express"
          ],
          [
            "CORS error: wildcard \"*\" when credentials flag is true",
            "Memakai cors({ origin: \"*\" }) padahal frontend mengirim cookie (credentials: \"include\")",
            "Ganti \"*\" dengan origin eksplisit \"http://localhost:3000\" dari variabel .env"
          ]
        ]
      },
      "dissectedCode": {
        "title": "Bedah Konfigurasi Sepasang: CORS Express (:4000) & Vite Dev Proxy (:3000)",
        "language": "ts",
        "caption": "Pahami kedua sisi jembatan penghubung frontend dan backend agar tidak pernah lagi bingung menghadapi error CORS.",
        "lines": [
          {
            "code": "// [SISI SERVER] server/src/index.ts — Izin CORS Eksplisit & Aman",
            "syntaxFocus": "Konfigurasi Sisi Backend Express",
            "explanation": "CORS selalu diatur di SERVER BACKEND (yang menerima request), bukan dengan mematikan keamanan browser!",
            "whyUsed": "Menetapkan secara resmi origin frontend mana saja yang berhak memanggil API."
          },
          {
            "code": "import cors from \"cors\";",
            "syntaxFocus": "Middleware Resmi cors",
            "explanation": "Menangani header Access-Control-Allow-* sekaligus menjawab otomatis request Preflight OPTIONS.",
            "whyUsed": "Menghindari kesalahan penulisan header CORS manual."
          },
          {
            "code": "app.use(cors({ origin: process.env.CLIENT_ORIGIN ?? \"http://localhost:3000\", credentials: true }));",
            "syntaxFocus": "Whitelist Origin Eksak + credentials: true",
            "explanation": "Mengizinkan aplikasi React di port 3000 mengakses API sekaligus mengizinkan pengiriman Cookie sesi HttpOnly.",
            "whyUsed": "Saat naik ke produksi, cukup ubah CLIENT_ORIGIN di .env menjadi https://pos.tokokarsa.id tanpa ubah kode."
          },
          {
            "code": "// [SISI CLIENT] client/vite.config.ts — Alternatif Proxy Lokal Satu Origin",
            "syntaxFocus": "Vite Development Server Proxy",
            "explanation": "Meneruskan setiap panggilan fetch(\"/api/...\") dari port 3000 ke backend port 4000 secara transparan.",
            "whyUsed": "Frontend cukup memanggil fetch(\"/api/products\") tanpa perlu hardcode http://localhost:4000 di setiap komponen!"
          },
          {
            "code": "server: { port: 3000, proxy: { \"/api\": { target: \"http://localhost:4000\", changeOrigin: true } } }",
            "syntaxFocus": "Aturan Proxy \"/api\" -> localhost:4000",
            "explanation": "Di mata browser, request tetap menuju localhost:3000/api sehingga bebas masalah perbedaan origin maupun cookie lintas port.",
            "whyUsed": "Meniru persis arsitektur Reverse Proxy (Nginx/Cloudflare) yang nanti dipakai di server produksi."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Menginstal ekstensi browser \"Allow CORS\" untuk mengakali error CORS",
          "mistake": "Memasang ekstensi mematikan CORS di Chrome sendiri lalu mengira masalah sudah beres—begitu web dibuka orang lain, aplikasinya mati total!",
          "industryFix": "Jangan pernah akali dari browser. Perbaiki konfigurasi middleware cors() di Express atau aturan proxy server secara resmi."
        }
      ]
    },
    {
      "id": "f16-m3",
      "code": "16.3",
      "title": "Desain Kontrak REST API: Resource, Pagination, Idempotensi & Error Schema",
      "summary": "Merancang API yang rapi, mudah diprediksi frontend maupun AI, tahan terhadap klik ganda jaringan (Idempotency-Key), dan memiliki format error yang seragam.",
      "estimatedMinutes": 25,
      "paragraphs": [
        "API adalah perjanjian hukum (kontrak) antara Frontend dan Backend. Di arsitektur REST (Representational State Transfer), URL merepresentasikan KATA BENDA jamak (Resource) seperti /api/products atau /api/orders, sementara KATA KERJA diwakili oleh HTTP Method (GET ambil, POST buat baru, PATCH ubah sebagian, DELETE hapus). Hindari URL gaya RPC yang inkonsisten seperti /api/createNewProduct atau /api/get_order_by_id.",
        "Endpoint daftar seperti GET /api/orders TIDAK BOLEH langsung mengembalikan seluruh isi tabel database tanpa batas! Saat toko baru buka hanya ada 20 struk, tetapi setelah 1 tahun ada 500.000 struk—mengambil semuanya sekaligus akan membuat memori server dan browser langsung crash (OOM). Selalu rancang Pagination & Filtering sejak hari pertama: GET /api/orders?page=1&limit=20&status=PAID, lengkap dengan objek meta { page, limit, totalItems, totalPages }.",
        "Bagaimana melindungi pembayaran jika koneksi Wi-Fi kasir putus persis setelah server menyimpan order, tetapi sebelum jawaban 201 sempat sampai ke browser? Aplikasi kasir akan mengira gagal dan melakukan retry POST /api/orders yang sama. Tanpa perlindungan, pelanggan ditagih dua kali! Solusi standar industri perbankan dan POS adalah Idempotency-Key: klien membuat UUID unik per niat transaksi dan mengirimkannya di header Idempotency-Key. Jika server melihat kunci yang sama masuk lagi, server TIDAK membuat order baru, melainkan langsung mengembalikan hasil order pertama yang sudah tersimpan.",
        "Terakhir, seragamkan format JSON Error di seluruh endpoint. Jangan sampai satu endpoint mengembalikan { msg: \"error\" }, endpoint lain { error: \"gagal\" }, dan endpoint ketiga mengirim teks HTML mentah. Gunakan satu amplop baku: { \"error\": { \"code\": \"INSUFFICIENT_STOCK\", \"message\": \"Stok Kopi sisa 2\", \"details\": [...] } }."
      ],
      "table": {
        "caption": "Kontrak REST API Resmi TokoKarsa POS",
        "headers": [
          "Method & Path",
          "Tujuan Bisnis",
          "Status Sukses",
          "Status Error Umum"
        ],
        "rows": [
          [
            "GET /api/products?q=&page=1&limit=20",
            "Cari & daftar katalog produk terpaginasi",
            "200 OK",
            "400 (limit invalid)"
          ],
          [
            "POST /api/products",
            "Tambah SKU produk baru (khusus Gudang/Owner)",
            "201 Created",
            "400, 403, 409 (SKU duplikat)"
          ],
          [
            "PATCH /api/products/:id/stock",
            "Penyesuaian stok masuk/keluar",
            "200 OK",
            "400, 404, 409"
          ],
          [
            "POST /api/orders",
            "Checkout transaksi kasir + Idempotency-Key",
            "201 Created",
            "400, 401, 409 (Stok kurang)"
          ],
          [
            "GET /api/orders/:id",
            "Ambil detail struk transaksi spesifik",
            "200 OK",
            "401, 403, 404"
          ]
        ]
      },
      "dissectedCode": {
        "title": "Bedah Kontrak Pagination Aman & Idempotency-Key di Endpoint API",
        "language": "ts",
        "caption": "Membatasi limit query agar server tidak jebol dan menangani pengulangan request transaksi secara idempoten.",
        "lines": [
          {
            "code": "export function parsePagination(query: Record<string, unknown>) {",
            "syntaxFocus": "Helper terpusat untuk query string",
            "explanation": "Memisahkan logika parsing parameter halaman agar bisa dipakai ulang di /api/products, /api/orders, dan /api/logs.",
            "whyUsed": "Mencegah duplikasi logika parsing yang sering tidak konsisten antar-endpoint."
          },
          {
            "code": "  const rawPage = Number(query.page ?? 1);",
            "syntaxFocus": "Default nilai halaman = 1",
            "explanation": "Mengonversi query string (yang selalu bertipe string di HTTP) menjadi angka dengan nilai baku 1.",
            "whyUsed": "Klien tidak wajib selalu menulis ?page=1 jika ingin halaman pertama."
          },
          {
            "code": "  const rawLimit = Number(query.limit ?? 20);",
            "syntaxFocus": "Default ukuran halaman = 20",
            "explanation": "Menetapkan jumlah item bawaan per halaman menjadi 20 baris.",
            "whyUsed": "Cukup nyaman dibaca di tabel tanpa membebani jaringan."
          },
          {
            "code": "  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;",
            "syntaxFocus": "Validasi integer positif",
            "explanation": "Menolak angka negatif, desimal, atau NaN (seperti ?page=abc atau ?page=-5) dan menjatuhkannya aman ke 1.",
            "whyUsed": "Mencegah SQL error \"OFFSET must not be negative\" di PostgreSQL."
          },
          {
            "code": "  const limit = Number.isInteger(rawLimit) ? Math.min(Math.max(rawLimit, 1), 100) : 20;",
            "syntaxFocus": "Clamping batas atas maksimal 100",
            "explanation": "Memaksa limit berada di rentang 1 sampai 100 walaupun klien mengirim ?limit=9999999.",
            "whyUsed": "Melindungi RAM server dan database dari eksploitasi pengambilan jutaan baris dalam satu request."
          },
          {
            "code": "  const offset = (page - 1) * limit;",
            "syntaxFocus": "Rumus SQL OFFSET",
            "explanation": "Menghitung berapa baris awal yang dilewati: halaman 1 melewati 0 baris, halaman 2 melewati 20 baris.",
            "whyUsed": "Langsung bisa diteruskan ke klausa LIMIT $1 OFFSET $2 di PostgreSQL."
          },
          {
            "code": "  return { page, limit, offset };",
            "syntaxFocus": "Kembalikan parameter bersih",
            "explanation": "Mengembalikan angka yang 100% terjamin valid untuk query dan metadata respons.",
            "whyUsed": "Menjamin respons selalu menyertakan meta: { page, limit, totalItems }."
          },
          {
            "code": "}",
            "syntaxFocus": "Penutup helper pagination",
            "explanation": "Mengakhiri fungsi utilitas pagination.",
            "whyUsed": "Kini semua daftar resource TokoKarsa aman dari beban berlebih."
          },
          {
            "code": "const idempotencyKey = req.header(\"Idempotency-Key\")?.trim();",
            "syntaxFocus": "Header Idempotency-Key",
            "explanation": "Membaca kunci unik transaksi yang dikirim frontend (berupa UUID v4).",
            "whyUsed": "Membedakan antara retry jaringan dari transaksi yang sama vs transaksi baru yang sah."
          },
          {
            "code": "if (idempotencyKey && existingOrderByKey) return res.status(200).json({ data: existingOrderByKey });",
            "syntaxFocus": "Replay respons tanpa membuat order ganda",
            "explanation": "Jika kunci sudah pernah diproses, langsung kembalikan struk lama tanpa memotong stok lagi.",
            "whyUsed": "Standar wajib sistem pembayaran modern (Stripe, Midtrans, POS produksi)."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Mengembalikan 200 OK padahal terjadi error bisnis",
          "mistake": "Membalas HTTP 200 dengan body { success: false, msg: \"Stok habis\" } membingungkan browser, monitoring, dan membuat res.ok bernilai true.",
          "industryFix": "Gunakan status code semantik: 400 (input salah), 401 (belum login), 403 (tidak punya izin), 404 (tidak ada), 409 (konflik stok/duplikat)."
        }
      ]
    },
    {
      "id": "f16-m4",
      "code": "16.4",
      "title": "Validasi Input Runtime Ketat & Centralized Error Handler",
      "summary": "Mengapa TypeScript lenyap saat runtime sehingga validasi skema (seperti Zod) wajib ada, serta cara membangun kelas AppError dan Error Handler 4-argumen yang tidak membocorkan stack trace.",
      "estimatedMinutes": 25,
      "paragraphs": [
        "Salah satu kesalahpahaman terbesar developer TypeScript pemula adalah mengira tulisan const body = req.body as CreateOrderInput membuat data di runtime aman. SALAH BESAR! TypeScript hanya memeriksa tipe pada saat kompilasi (sebelum program berjalan). Begitu kode dikompilasi menjadi JavaScript dan berjalan di server, seluruh interface TypeScript hilang tak berbekas! Jika seseorang mengirim { \"items\": \"bukan-array\" } atau { \"qty\": -50 }, kode JavaScript Anda akan tetap menerimanya dan bisa mengacaukan stok (membeli qty -50 malah MENAMBAH stok toko!).",
        "Oleh karena itu, di gerbang masuk backend kita WAJIB menjalankan Runtime Schema Validation (secara manual yang disiplin atau memakai library standar industri seperti Zod). Validasi ini memeriksa tipe data, panjang string, batas angka (qty harus integer positif >= 1 dan <= 1000), serta membuang properti liar yang tidak dikenal sebelum data menyentuh lapisan bisnis atau SQL.",
        "Untuk menangani kegagalan secara elegan di seluruh server, kita membuat kelas kustom AppError yang menyimpan statusCode (misalnya 400, 404, 409) dan errorCode mesin (misalnya INSUFFICIENT_STOCK). Di mana pun error bisnis terjadi di dalam Service, kita cukup melakukan throw new AppError(409, \"INSUFFICIENT_STOCK\", \"Stok tidak mencukupi\").",
        "Seluruh error yang dilempar akan ditangkap oleh satu Centralized Error Handler yang dipasang di baris PALING AKHIR server.ts dengan tepat 4 parameter: (err, req, res, next). Express mengenali middleware berparameter 4 sebagai penangkap error khusus. Jika err adalah instance AppError, kirim status dan pesan bisnisnya. Jika err adalah error tak terduga (misalnya koneksi database putus), catat detail stack trace-nya HANYA di log server internal, lalu kirim pesan generik 500 Internal Server Error ke klien agar struktur folder dan query SQL server tidak bocor ke penyerang."
      ],
      "dissectedCode": {
        "title": "Bedah Kelas AppError, Validator Runtime & Error Handler 4-Argumen",
        "language": "ts",
        "caption": "Fondasi ketangguhan backend agar server tidak pernah crash dan tidak pernah membocorkan stack trace ke publik.",
        "lines": [
          {
            "code": "export class AppError extends Error {",
            "syntaxFocus": "Custom Error Class",
            "explanation": "Membuat turunan dari kelas Error bawaan JavaScript untuk menandai error operasional yang disengaja.",
            "whyUsed": "Membedakan antara error bisnis (400/404/409 yang boleh ditampilkan ke user) vs bug sistem (500 yang harus dirahasiakan detailnya)."
          },
          {
            "code": "  constructor(public statusCode: number, public code: string, message: string) {",
            "syntaxFocus": "Parameter Properties TS",
            "explanation": "Menyimpan kode HTTP, kode error mesin, dan pesan manusiawi sekaligus saat instansiasi.",
            "whyUsed": "Ringkas: cukup tulis throw new AppError(409, \"STOCK_LOW\", \"Stok Kopi kurang\")."
          },
          {
            "code": "    super(message);",
            "syntaxFocus": "super(message)",
            "explanation": "Memanggil konstruktor induk Error agar properti err.message dan err.stack terbentuk dengan benar.",
            "whyUsed": "Wajib dilakukan pada subclass Error di ES6+."
          },
          {
            "code": "  }",
            "syntaxFocus": "Penutup konstruktor",
            "explanation": "Menutup inisialisasi kelas AppError.",
            "whyUsed": "Memastikan instanceof AppError bernilai true di error handler."
          },
          {
            "code": "}",
            "syntaxFocus": "Penutup kelas AppError",
            "explanation": "Mengakhiri definisi kelas error operasional.",
            "whyUsed": "Dapat diimpor di seluruh file Controller dan Service."
          },
          {
            "code": "export function validateCreateOrder(body: unknown): Array<{ sku: string; qty: number }> {",
            "syntaxFocus": "Input bertipe unknown (bukan any)",
            "explanation": "Memperlakukan req.body sebagai unknown yang tidak dipercaya sampai lolos seluruh pemeriksaan runtime.",
            "whyUsed": "Memaksa kode memeriksa setiap field secara eksplisit sebelum digunakan."
          },
          {
            "code": "  if (!body || typeof body !== \"object\" || !Array.isArray((body as { items?: unknown }).items)) {",
            "syntaxFocus": "Pemeriksaan tipe objek & Array.isArray",
            "explanation": "Memastikan payload adalah objek yang memiliki properti items berupa array nyata.",
            "whyUsed": "Mencegah crash TypeError: items.map is not a function saat penyerang mengirim string/null."
          },
          {
            "code": "    throw new AppError(400, \"INVALID_PAYLOAD\", \"Field items wajib berupa daftar produk.\");",
            "syntaxFocus": "Tolak segera dengan 400 Bad Request",
            "explanation": "Menghentikan proses di pintu masuk jika format payload tidak sesuai kontrak.",
            "whyUsed": "Menghemat resource database dari request cacat."
          },
          {
            "code": "  }",
            "syntaxFocus": "Akhir cek bentuk array",
            "explanation": "Melanjutkan validasi ke tiap item di dalam array.",
            "whyUsed": "Bentuk terluar sudah aman, sekarang validasi isi dalamnya."
          },
          {
            "code": "  const rawItems = (body as { items: unknown[] }).items;",
            "syntaxFocus": "Ekstrak array untuk validasi elemen",
            "explanation": "Mengambil array items setelah terjamin merupakan array.",
            "whyUsed": "Siap diperiksa panjang minimal dan validitas tiap elemen."
          },
          {
            "code": "  if (rawItems.length === 0) throw new AppError(400, \"EMPTY_CART\", \"Keranjang tidak boleh kosong.\");",
            "syntaxFocus": "Guard keranjang kosong",
            "explanation": "Menolak transaksi yang tidak memiliki barang sama sekali.",
            "whyUsed": "Mencegah pencatatan struk kosong Rp0 di buku besar toko."
          },
          {
            "code": "  return rawItems.map((entry) => {",
            "syntaxFocus": "Whitelisting field yang diizinkan",
            "explanation": "Memetakan dan hanya mengambil properti sku & qty yang valid, membuang field asing lainnya.",
            "whyUsed": "Mencegah serangan Mass Assignment (penyusupan field rahasia seperti discount: 100%)."
          },
          {
            "code": "    const item = entry as { sku?: unknown; qty?: unknown };",
            "syntaxFocus": "Inspeksi field per item",
            "explanation": "Mempersiapkan pengecekan tipe string pada sku dan integer positif pada qty.",
            "whyUsed": "Menjamin tipe data bersih sebelum masuk query SQL."
          },
          {
            "code": "    if (typeof item.sku !== \"string\" || item.sku.trim().length < 2) throw new AppError(400, \"INVALID_SKU\", \"SKU tidak valid.\");",
            "syntaxFocus": "Validasi string SKU",
            "explanation": "Memastikan SKU berupa teks valid dan bukan angka/objek/kosong.",
            "whyUsed": "Melindungi query lookup produk dari input rusak."
          },
          {
            "code": "    if (typeof item.qty !== \"number\" || !Number.isInteger(item.qty) || item.qty <= 0 || item.qty > 999) {",
            "syntaxFocus": "Anti qty negatif, desimal & angka ekstrem",
            "explanation": "Menolak qty = -5 (yang bisa menambah stok!), qty = 1.5, NaN, atau qty = 99999999.",
            "whyUsed": "Celah bisnis paling sering lolos jika hanya mengandalkan pengecekan if (!qty)."
          },
          {
            "code": "      throw new AppError(400, \"INVALID_QTY\", \"Kuantitas wajib bilangan bulat 1-999.\");",
            "syntaxFocus": "Pesan error jelas & terukur",
            "explanation": "Memberi tahu klien aturan bisnis yang dilanggar.",
            "whyUsed": "Memudahkan debugging klien maupun UI kasir."
          },
          {
            "code": "    }",
            "syntaxFocus": "Akhir cek qty",
            "explanation": "Item telah lolos seluruh aturan keamanan input.",
            "whyUsed": "Aman dikembalikan ke pemanggil."
          },
          {
            "code": "    return { sku: item.sku.trim().toUpperCase(), qty: item.qty };",
            "syntaxFocus": "Normalisasi data bersih",
            "explanation": "Menghasilkan objek baru yang bersih dan terstandarisasi huruf kapital untuk SKU.",
            "whyUsed": "Menghindari masalah pencarian \"kopi-01\" vs \"KOPI-01\"."
          },
          {
            "code": "  });",
            "syntaxFocus": "Penutup map validator",
            "explanation": "Mengembalikan array item bersih bertipe ketat.",
            "whyUsed": "Lapisan Service kini 100% yakin menerima data valid."
          },
          {
            "code": "}",
            "syntaxFocus": "Penutup fungsi validator",
            "explanation": "Mengakhiri fungsi validasi runtime.",
            "whyUsed": "Siap dipanggil di awal controller POST /api/orders."
          },
          {
            "code": "export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {",
            "syntaxFocus": "WAJIB 4 Argumen (err, req, res, next)",
            "explanation": "Express hanya mengenali fungsi ini sebagai Error Handler jika jumlah parameternya tepat 4 (walau _next tidak dipanggil).",
            "whyUsed": "Menjadi jaring pengaman terakhir untuk semua rute di seluruh server."
          },
          {
            "code": "  if (err instanceof AppError) {",
            "syntaxFocus": "Deteksi error operasional",
            "explanation": "Mengecek apakah error ini adalah error bisnis yang sengaja kita lempar.",
            "whyUsed": "Aman mengirim statusCode dan pesan detailnya ke browser."
          },
          {
            "code": "    return res.status(err.statusCode).json({ error: { code: err.code, message: err.message } });",
            "syntaxFocus": "Format amplop error standar",
            "explanation": "Mengembalikan JSON error yang seragam untuk seluruh aplikasi.",
            "whyUsed": "Frontend cukup membaca body.error.message di satu tempat."
          },
          {
            "code": "  }",
            "syntaxFocus": "Akhir cabang AppError",
            "explanation": "Jika bukan AppError, artinya terjadi bug internal atau gangguan sistem.",
            "whyUsed": "Harus ditangani berbeda agar tidak membocorkan informasi sensitif."
          },
          {
            "code": "  console.error(\"[UNHANDLED_ERROR]\", err);",
            "syntaxFocus": "Log internal server",
            "explanation": "Mencatat stack trace lengkap ke log server agar insinyur dapat memperbaikinya.",
            "whyUsed": "Visibilitas penuh bagi tim backend tanpa mengekspos ke publik."
          },
          {
            "code": "  return res.status(500).json({ error: { code: \"INTERNAL_ERROR\", message: \"Terjadi gangguan pada server.\" } });",
            "syntaxFocus": "Pesan 500 generik yang aman",
            "explanation": "Mengirim pesan umum tanpa membocorkan nama tabel SQL, versi library, atau path file server.",
            "whyUsed": "Menutup celah Information Disclosure (OWASP)."
          },
          {
            "code": "}",
            "syntaxFocus": "Penutup Centralized Error Handler",
            "explanation": "Didaftarkan PALING TERAKHIR via app.use(errorHandler) setelah seluruh rute.",
            "whyUsed": "Menjamin tidak ada satu pun error yang bocor dalam bentuk halaman HTML mentah."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Menghapus parameter _next pada errorHandler karena dianggap tidak terpakai",
          "mistake": "Begitu hanya ada 3 parameter (err, req, res), Express menganggapnya middleware biasa dan tidak pernah memanggilnya saat next(err) dilempar!",
          "industryFix": "Pertahankan 4 parameter dengan awalan underscore (_req, _next) agar Express mengenalinya dan TypeScript tidak protes."
        }
      ]
    },
    {
      "id": "f16-m5",
      "code": "16.5",
      "title": "Arsitektur Berlapis: Route -> Controller -> Service -> Repository",
      "summary": "Mengapa mencampur SQL, perhitungan pajak, dan res.json() dalam satu fungsi membuat proyek cepat membusuk, serta bagaimana pemisahan 4 lapis memudahkan pengujian dan kendali AI.",
      "estimatedMinutes": 24,
      "paragraphs": [
        "Ketika proyek baru memiliki 3 endpoint, menaruh validasi, perhitungan diskon, query PostgreSQL, dan res.json() langsung di dalam app.post(\"/api/orders\", ...) terasa sangat cepat. Namun begitu TokoKarsa berkembang—ada fitur retur barang, kasir cabang, diskon member, dan ekspor laporan—file rute membengkak menjadi \"Spaghetti Code\" raksasa. Anda tidak bisa menguji perhitungan diskon tanpa menjalankan server HTTP sungguhan, dan mengganti satu tabel SQL membuat 8 file rute ikut rusak.",
        "Standar arsitektur backend profesional memisahkan tanggung jawab menjadi 4 lapisan tipis yang jelas arah ketergantungannya: (1) Route — hanya memetakan URL & HTTP Method ke middleware dan Controller; (2) Controller — penerjemah HTTP: mengambil data dari req.body/params/user, memanggil validasi input, menyerahkan pekerjaan ke Service, lalu mengemas hasil ke res.status().json(); (3) Service — otak aturan bisnis (menghitung subtotal, pajak, validasi stok, koordinasi transaksi) tanpa tahu menahu soal Express/HTTP; (4) Repository — penerjemah Database yang hanya berisi query SQL PostgreSQL.",
        "Keuntungan terbesar pemisahan ini terasa saat Anda bekerja bersama AI. Ketika Anda meminta AI \"Tolong ubah aturan diskon member 5% untuk belanja di atas Rp200.000\", Anda cukup membuka dan mengarahkan AI ke file OrderService.ts tanpa risiko AI merusak rute autentikasi di Route atau merusak query transaksi di Repository!",
        "Ingat prinsip batas sederhana: jangan berlebihan (over-engineering) membuat 20 folder abstraksi pabrik untuk proyek kecil, tetapi memisahkan minimal Route/Controller, Service (bisnis), dan Repository (SQL) sudah memberi 90% manfaat arsitektur bersih."
      ],
      "table": {
        "caption": "Batas Tanggung Jawab 4 Lapisan Backend TokoKarsa",
        "headers": [
          "Lapisan",
          "Boleh Tahu Soal",
          "DILARANG Tahu Soal",
          "Contoh File"
        ],
        "rows": [
          [
            "Route",
            "URL path, HTTP Method, Middleware",
            "SQL, rumus pajak/diskon",
            "routes/orders.route.ts"
          ],
          [
            "Controller",
            "req, res, status HTTP, validasi payload",
            "Query SELECT/INSERT SQL",
            "controllers/orders.controller.ts"
          ],
          [
            "Service",
            "Aturan bisnis, perhitungan uang, AppError",
            "Objek Express req/res",
            "services/orders.service.ts"
          ],
          [
            "Repository",
            "SQL PostgreSQL, Pool/Client, pemetaan baris",
            "Status HTTP 400/201, req/res",
            "repositories/orders.repo.ts"
          ]
        ]
      },
      "dissectedCode": {
        "title": "Bedah Pemisahan Controller vs Service vs Repository pada Checkout",
        "language": "ts",
        "caption": "Perhatikan bagaimana Service bersih dari objek Express (req/res) sehingga bisa diuji dengan Unit Test dalam 2 milidetik.",
        "lines": [
          {
            "code": "// 1. CONTROLLER (Hanya bicara HTTP)",
            "syntaxFocus": "Lapisan Penerjemah HTTP",
            "explanation": "Controller bertugas membongkar amplop HTTP dan membungkus ulang hasilnya menjadi respons HTTP.",
            "whyUsed": "Jika suatu saat aplikasi butuh CLI atau Webhook selain REST, Service di bawahnya tetap bisa dipakai ulang 100%."
          },
          {
            "code": "export async function createOrderController(req: Request, res: Response, next: NextFunction) {",
            "syntaxFocus": "Controller tipis",
            "explanation": "Menerima objek Express, menjalankan validator, lalu menyerahkan data bersih ke Service.",
            "whyUsed": "Panjang controller ideal biasanya hanya 10–20 baris."
          },
          {
            "code": "  try {",
            "syntaxFocus": "Penangkap error menuju Error Handler",
            "explanation": "Meneruskan seluruh AppError atau DB error dari Service ke middleware error terpusat.",
            "whyUsed": "Controller tidak perlu memformat pesan error secara manual berulang-ulang."
          },
          {
            "code": "    const items = validateCreateOrder(req.body);",
            "syntaxFocus": "Gerbang validasi input",
            "explanation": "Memastikan data masukan sudah bersih sebelum melangkah ke logika bisnis.",
            "whyUsed": "Memisahkan validasi struktur input dari aturan bisnis."
          },
          {
            "code": "    const receipt = await checkoutOrderService({ cashierId: req.user!.id, items });",
            "syntaxFocus": "Panggilan ke Service (tanpa req/res)",
            "explanation": "Mengirim objek JavaScript murni ke Service, BUKAN mengirim objek req milik Express.",
            "whyUsed": "Menjaga Service tetap terisolasi dan mudah diuji."
          },
          {
            "code": "    return res.status(201).json({ data: receipt });",
            "syntaxFocus": "Status 201 Created",
            "explanation": "Mengembalikan struk baru dengan kode HTTP tepat untuk pembuatan resource baru.",
            "whyUsed": "Klien langsung tahu transaksi berhasil diciptakan di database."
          },
          {
            "code": "  } catch (err) { return next(err); }",
            "syntaxFocus": "Delegasi error ke next(err)",
            "explanation": "Menyerahkan error ke errorHandler terpusat.",
            "whyUsed": "Konsistensi format respons error di seluruh server."
          },
          {
            "code": "}",
            "syntaxFocus": "Penutup Controller",
            "explanation": "Mengakhiri lapisan HTTP untuk endpoint checkout.",
            "whyUsed": "Bersih, pendek, dan tidak ada satu pun sintaks SQL di sini."
          },
          {
            "code": "// 2. SERVICE (Otak Aturan Bisnis — Bebas Express)",
            "syntaxFocus": "Lapisan Bisnis Murni",
            "explanation": "Berisi seluruh aturan toko: cek stok, ambil harga resmi, hitung pajak PPN, dan panggil Repository.",
            "whyUsed": "Titik terpenting untuk dites lewat automated test dan dikontrol ketat saat code review."
          },
          {
            "code": "export async function checkoutOrderService(input: { cashierId: number; items: OrderItemInput[] }) {",
            "syntaxFocus": "Tanda tangan input murni",
            "explanation": "Menerima parameter bisnis yang jelas dan bertipe kuat.",
            "whyUsed": "Siapa pun yang membaca fungsi ini langsung paham persis syarat bisnis sebuah checkout."
          },
          {
            "code": "  const products = await productRepo.findBySkus(input.items.map((i) => i.sku));",
            "syntaxFocus": "Batch query (Anti N+1 Query)",
            "explanation": "Mengambil seluruh produk dalam keranjang dengan 1 query ke Repository, bukan looping query satu per satu.",
            "whyUsed": "Menghemat waktu akses database hingga 10x lipat untuk keranjang berisi banyak barang."
          },
          {
            "code": "  const computed = calculateOrderTotals(input.items, products);",
            "syntaxFocus": "Fungsi domain murni",
            "explanation": "Menghitung harga tiap baris, verifikasi stok, dan total akhir secara deterministik.",
            "whyUsed": "Fungsi murni tanpa database ini bisa dites ratusan skenario dalam hitungan milidetik."
          },
          {
            "code": "  return orderRepo.saveOrderTransaction(input.cashierId, computed);",
            "syntaxFocus": "Delegasi persistensi ke Repository",
            "explanation": "Menyimpan struk dan memotong stok secara atomik (ACID) melalui lapisan Repository PostgreSQL.",
            "whyUsed": "Detail sintaks SQL terisolasi rapi di dalam folder repositories."
          },
          {
            "code": "}",
            "syntaxFocus": "Penutup Service",
            "explanation": "Mengakhiri fungsi layanan checkout.",
            "whyUsed": "Arsitektur 4 lapis selesai dan siap berkembang ke puluhan fitur."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Mengirim objek req atau res ke dalam Service",
          "mistake": "Service jadi terikat erat ke Express sehingga tidak bisa dites tanpa mock HTTP palsu dan sulit dipakai ulang.",
          "industryFix": "Ekstrak data primitif di Controller, lalu kirim objek domain murni ke Service."
        }
      ]
    },
    {
      "id": "f16-m6",
      "code": "16.6",
      "title": "Environment Variables (.env), CORS Produksi & Structured Logging",
      "summary": "Mengamankan rahasia konfigurasi agar tidak pernah bocor ke Git, memahami mekanisme keamanan CORS browser, dan membuat log JSON yang bisa dicari saat insiden produksi.",
      "estimatedMinutes": 24,
      "paragraphs": [
        "Aturan wajib 12-Factor App untuk konfigurasi: JANGAN PERNAH menulis password database, JWT_SECRET, atau API Key langsung di dalam kode sumber (hardcoded). Simpan seluruh rahasia dan perbedaan antar-lingkungan (laptop lokal vs server staging vs produksi) di dalam Environment Variables (.env) dan pastikan file .env selalu masuk ke .gitignore! Yang boleh di-commit ke Git hanyalah file .env.example berisi nama kunci tanpa nilai rahasianya.",
        "Lakukan Fail-Fast Startup Validation: saat server Node.js baru dinyalakan, segera periksa apakah seluruh variabel wajib (DATABASE_URL, JWT_SECRET, ALLOWED_ORIGIN) tersedia. Lebih baik server langsung menolak menyala di detik ke-0 dengan pesan error jelas daripada menyala lalu meledak misterius saat kasir pertama melakukan pembayaran!",
        "CORS (Cross-Origin Resource Sharing) adalah mekanisme keamanan BROWSER (bukan proteksi hacker curl) yang memblokir halaman dari satu origin (misalnya https://kasir.tokokarsa.id) untuk membaca respons API dari origin lain (misalnya https://api.tokokarsa.id) kecuali server secara eksplisit mengizinkannya lewat header Access-Control-Allow-Origin. Di produksi, JANGAN gunakan wildcard origin: \"*\" jika aplikasi memakai Cookie atau kredensial (credentials: true)—browser bahkan akan menolaknya. Selalu tentukan whitelist domain frontend secara eksplisit dari env.",
        "Untuk pencatatan aktivitas produksi, tinggalkan console.log(\"error disini\") yang tidak punya waktu dan konteks. Terapkan Structured Logging (format JSON berisi timestamp ISO, level, requestId, userId, path, status, durationMs) dan pastikan Anda TIDAK PERNAH mencetak password, token sesi, atau nomor kartu ke dalam log!"
      ],
      "dissectedCode": {
        "title": "Bedah Validasi .env Fail-Fast, CORS Whitelist & Structured Logger",
        "language": "ts",
        "caption": "Konfigurasi fondasi server yang membedakan proyek hobi dari layanan produksi yang andal.",
        "lines": [
          {
            "code": "function requireEnv(name: string): string {",
            "syntaxFocus": "Fail-Fast Env Helper",
            "explanation": "Fungsi kecil yang memaksa aplikasi memeriksa keberadaan variabel lingkungan saat startup.",
            "whyUsed": "Menghilangkan bug diam-diam akibat process.env.JWT_SECRET bernilai undefined."
          },
          {
            "code": "  const value = process.env[name];",
            "syntaxFocus": "Membaca process.env",
            "explanation": "Mengambil konfigurasi dari lingkungan sistem operasi server.",
            "whyUsed": "Kode yang sama bisa dijalankan di laptop, staging, dan produksi cukup dengan mengganti variabel lingkungan."
          },
          {
            "code": "  if (!value || value.trim() === \"\") {",
            "syntaxFocus": "Deteksi env kosong",
            "explanation": "Mengecek baik variabel yang belum disetel maupun yang diisi string kosong.",
            "whyUsed": "Mencegah server berjalan dengan secret kosong \"\" yang bisa ditebak siapa saja."
          },
          {
            "code": "    throw new Error(`[BOOT_FATAL] Environment variable ${name} wajib diisi.`);",
            "syntaxFocus": "Hentikan boot secara eksplisit",
            "explanation": "Langsung menggagalkan proses startup dengan pesan yang langsung menunjuk nama variabel yang kurang.",
            "whyUsed": "Menghemat jam debugging saat deploy pertama kali ke cloud."
          },
          {
            "code": "  }",
            "syntaxFocus": "Akhir cek kosong",
            "explanation": "Jika lolos, nilai terjamin berupa string tak kosong.",
            "whyUsed": "Tipe kembalian fungsi menjadi string murni (bukan string | undefined)."
          },
          {
            "code": "  return value;",
            "syntaxFocus": "Return konfigurasi aman",
            "explanation": "Mengembalikan nilai variabel untuk dipakai modul konfigurasi aplikasi.",
            "whyUsed": "Seluruh kode lain cukup mengimpor objek env yang sudah tervalidasi."
          },
          {
            "code": "}",
            "syntaxFocus": "Penutup requireEnv",
            "explanation": "Mengakhiri helper validasi startup.",
            "whyUsed": "Dipakai untuk membentuk objek konfigurasi tunggal config/env.ts."
          },
          {
            "code": "export const env = {",
            "syntaxFocus": "Objek konfigurasi terpusat",
            "explanation": "Menyatukan seluruh variabel lingkungan di satu file agar tidak tersebar memakai process.env di 30 file.",
            "whyUsed": "Satu pandangan langsung terlihat rahasia apa saja yang dibutuhkan aplikasi."
          },
          {
            "code": "  PORT: Number(process.env.PORT ?? 3000),",
            "syntaxFocus": "Port dinamis dari platform cloud",
            "explanation": "Menggunakan PORT yang diberikan penyedia cloud, dengan cadangan 3000 untuk pengembangan lokal.",
            "whyUsed": "Platform hosting cloud sering menyuntikkan port acak lewat env."
          },
          {
            "code": "  DATABASE_URL: requireEnv(\"DATABASE_URL\"),",
            "syntaxFocus": "Kredensial PostgreSQL wajib",
            "explanation": "Memastikan string koneksi database tidak pernah kosong saat server menyala.",
            "whyUsed": "Mencegah koneksi gagal mendadak di tengah jam operasional toko."
          },
          {
            "code": "  ALLOWED_ORIGIN: requireEnv(\"ALLOWED_ORIGIN\"),",
            "syntaxFocus": "Whitelist CORS Produksi",
            "explanation": "Menentukan secara persis domain frontend yang boleh mengakses API dengan kredensial.",
            "whyUsed": "Menggantikan konfigurasi malas origin: \"*\" yang tidak aman untuk cookie sesi."
          },
          {
            "code": "};",
            "syntaxFocus": "Penutup objek env",
            "explanation": "Objek siap digunakan oleh Express, CORS, dan PostgreSQL Pool.",
            "whyUsed": "Type-safe dan terverifikasi sejak detik pertama startup."
          },
          {
            "code": "export function logInfo(event: string, meta: Record<string, unknown>) {",
            "syntaxFocus": "Structured JSON Logger",
            "explanation": "Mencetak log dalam satu baris JSON agar mudah dicari dan difilter di dashboard log cloud.",
            "whyUsed": "Memudahkan pencarian insiden berdasarkan orderId atau requestId."
          },
          {
            "code": "  console.log(JSON.stringify({ ts: new Date().toISOString(), level: \"INFO\", event, ...meta }));",
            "syntaxFocus": "Timestamp ISO + metadata terstruktur",
            "explanation": "Menyatukan waktu UTC standar, level keparahan, nama peristiwa, dan data pendukung (tanpa password/token!).",
            "whyUsed": "Menjadi sumber bukti forensik paling berharga saat menelusuri bug transaksi."
          },
          {
            "code": "}",
            "syntaxFocus": "Penutup logger",
            "explanation": "Mengakhiri fungsi utilitas logging terstruktur.",
            "whyUsed": "Fondasi observabilitas backend yang bersih."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Tidak sengaja meng-commit file .env ke repositori Git",
          "mistake": "Password database dan JWT secret langsung terpublikasi permanen di riwayat commit Git (bot penyerang memindai GitHub dalam hitungan detik).",
          "industryFix": "Tambahkan .env ke .gitignore sejak inisialisasi proyek dan hanya commit .env.example tanpa nilai asli."
        }
      ],
      "includeSimulator": true
    }
  ],
  "challenge": {
    "title": "Lengkapi Konfigurasi Koneksi Lokal: CORS, Pool DB & Penangkap Form Barcode",
    "fileName": "local-bootstrap.ts",
    "language": "ts",
    "context": "Lengkapi 5 bagian kosong pada potongan kode penghubung proyek lokal TokoKarsa ini agar variabel .env termuat, CORS mengizinkan cookie dari port 3000, pool PostgreSQL terhubung, dan form barcode tidak me-reload halaman.",
    "lines": [
      {
        "lineNumber": 1,
        "parts": [
          {
            "type": "text",
            "value": "import \""
          },
          {
            "type": "blank",
            "blankId": "b1"
          },
          {
            "type": "text",
            "value": "\";"
          }
        ]
      },
      {
        "lineNumber": 2,
        "parts": [
          {
            "type": "text",
            "value": "app.use(cors({ origin: \"http://localhost:"
          },
          {
            "type": "blank",
            "blankId": "b2"
          },
          {
            "type": "text",
            "value": "\", "
          },
          {
            "type": "blank",
            "blankId": "b3"
          },
          {
            "type": "text",
            "value": ": true }));"
          }
        ]
      },
      {
        "lineNumber": 3,
        "parts": [
          {
            "type": "text",
            "value": "const pool = new Pool({ connectionString: process.env."
          },
          {
            "type": "blank",
            "blankId": "b4"
          },
          {
            "type": "text",
            "value": " });"
          }
        ]
      },
      {
        "lineNumber": 4,
        "parts": [
          {
            "type": "text",
            "value": "scanForm.addEventListener(\"submit\", (e) => { e."
          },
          {
            "type": "blank",
            "blankId": "b5"
          },
          {
            "type": "text",
            "value": "(); });"
          }
        ]
      }
    ],
    "blanks": {
      "b1": {
        "id": "b1",
        "placeholder": "modul env",
        "acceptedAnswers": [
          "dotenv/config"
        ],
        "hint": "Impor satu baris dari paket dotenv yang langsung memuat file .env otomatis.",
        "widthCh": 15
      },
      "b2": {
        "id": "b2",
        "placeholder": "port",
        "acceptedAnswers": [
          "3000"
        ],
        "hint": "Nomor port tempat frontend Vite TokoKarsa berjalan di laptop.",
        "widthCh": 7
      },
      "b3": {
        "id": "b3",
        "placeholder": "opsi cookie",
        "acceptedAnswers": [
          "credentials"
        ],
        "hint": "Properti konfigurasi CORS agar Cookie sesi HttpOnly diizinkan lewat lintas port.",
        "widthCh": 13
      },
      "b4": {
        "id": "b4",
        "placeholder": "NAMA_ENV",
        "acceptedAnswers": [
          "DATABASE_URL"
        ],
        "hint": "Nama variabel lingkungan standar untuk connection string PostgreSQL.",
        "widthCh": 14
      },
      "b5": {
        "id": "b5",
        "placeholder": "cegah reload",
        "acceptedAnswers": [
          "preventDefault"
        ],
        "hint": "Metode objek Event untuk menghentikan refresh halaman bawaan form HTML.",
        "widthCh": 16
      }
    },
    "expectedOutput": [
      "✓ server/.env berhasil dimuat ke process.env sebelum inisialisasi Pool",
      "✓ CORS mengizinkan origin http://localhost:3000 beserta pengiriman credentials",
      "✓ PostgreSQL Pool terhubung ke localhost:5432/tokokarsa_dev",
      "✓ Submit form barcode diproses mulus oleh JavaScript tanpa reload halaman!"
    ]
  },
  "scratchMission": {
    "title": "Rakit Titik Masuk Server Lokal Express + Cek Koneksi PostgreSQL dari Nol",
    "milestoneName": "Milestone Fase 00 · Jembatan Server Lokal & Ping Database",
    "scenario": "Sebelum membangun fitur kasir, buatlah file server pertama Anda (server/src/index.ts) yang memuat .env, memeriksa keberadaan DATABASE_URL secara fail-fast, memasang middleware cors() untuk http://localhost:3000 dan express.json(), serta menyediakan endpoint GET /api/health yang mengetes SELECT 1 ke PostgreSQL lokal.",
    "fileName": "server/src/index.ts",
    "requirements": [
      "Memuat dotenv/config dan melempar Error bila process.env.DATABASE_URL kosong",
      "Menginisialisasi Express dengan express.json() dan cors({ origin: \"http://localhost:3000\", credentials: true })",
      "Membuat pg Pool memakai process.env.DATABASE_URL",
      "Menyediakan rute GET /api/health yang memanggil await pool.query(\"SELECT 1\") dan membalas JSON 200 / 503"
    ],
    "guidedSteps": [
      {
        "stepNumber": 1,
        "title": "Muat .env & Pasang Guard Fail-Fast DATABASE_URL",
        "instruction": "Impor \"dotenv/config\", express, cors, dan Pool dari \"pg\". Tambahkan pengecekan if (!process.env.DATABASE_URL) yang melempar new Error(...) agar salah konfigurasi langsung ketahuan.",
        "whyItMatters": "Mencegah server menyala dalam kondisi pincang tanpa alamat database yang valid.",
        "syntaxTip": "import \"dotenv/config\";\nimport express from \"express\";\nimport cors from \"cors\";\nimport { Pool } from \"pg\";\n\nif (!process.env.DATABASE_URL) {\n  throw new Error(\"DATABASE_URL wajib diisi di server/.env\");\n}",
        "ruleIds": [
          "r1",
          "r2"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Siapkan Pool PostgreSQL, Middleware CORS & JSON Parser",
        "instruction": "Buat instance Pool dengan connectionString: process.env.DATABASE_URL, buat app = express(), lalu pasang cors({ origin: \"http://localhost:3000\", credentials: true }) dan express.json().",
        "whyItMatters": "Membuka jembatan resmi antara React di port 3000, Express di port 4000, dan PostgreSQL di port 5432.",
        "syntaxTip": "const pool = new Pool({ connectionString: process.env.DATABASE_URL });\nconst app = express();\napp.use(cors({ origin: \"http://localhost:3000\", credentials: true }));\napp.use(express.json());",
        "ruleIds": [
          "r3",
          "r4"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Buat Endpoint GET /api/health & Nyalakan Port 4000",
        "instruction": "Tambahkan app.get(\"/api/health\", async (_req, res) => { ... }) yang menjalankan await pool.query(\"SELECT 1\") di dalam try/catch (balas 200 jika sukses, 503 jika gagal), lalu jalankan app.listen(4000).",
        "whyItMatters": "Endpoint ini menjadi alat tes instan di browser untuk membuktikan ketiga komponen lokal sudah tersambung utuh.",
        "syntaxTip": "app.get(\"/api/health\", async (_req, res) => {\n  try {\n    await pool.query(\"SELECT 1\");\n    return res.status(200).json({ status: \"ok\", db: \"connected\" });\n  } catch {\n    return res.status(503).json({ status: \"error\", db: \"disconnected\" });\n  }\n});\n\napp.listen(4000, () => console.log(\"Server siap di http://localhost:4000\"));",
        "ruleIds": [
          "r5"
        ]
      }
    ],
    "starterCode": "// Rakit server pertama TokoKarsa POS di laptop Anda (server/src/index.ts)\nimport \"dotenv/config\";\n\n// Lengkapi inisialisasi Pool, CORS port 3000, dan GET /api/health di bawah ini:\n",
    "solutionCode": "import \"dotenv/config\";\nimport express from \"express\";\nimport cors from \"cors\";\nimport { Pool } from \"pg\";\n\nif (!process.env.DATABASE_URL) {\n  throw new Error(\"DATABASE_URL wajib diisi di server/.env\");\n}\n\nconst pool = new Pool({ connectionString: process.env.DATABASE_URL });\nconst app = express();\n\napp.use(cors({ origin: \"http://localhost:3000\", credentials: true }));\napp.use(express.json());\n\napp.get(\"/api/health\", async (_req, res) => {\n  try {\n    await pool.query(\"SELECT 1\");\n    return res.status(200).json({ status: \"ok\", db: \"connected\" });\n  } catch {\n    return res.status(503).json({ status: \"error\", db: \"disconnected\" });\n  }\n});\n\napp.listen(4000, () => {\n  console.log(\"Server TokoKarsa berjalan di http://localhost:4000\");\n});",
    "rules": [
      {
        "id": "r1",
        "label": "Memuat konfigurasi .env dengan dotenv/config",
        "anyPatterns": [
          "dotenv/config",
          "dotenv.config"
        ]
      },
      {
        "id": "r2",
        "label": "Memeriksa keberadaan process.env.DATABASE_URL (Fail-Fast)",
        "anyPatterns": [
          "process.env.database_url"
        ]
      },
      {
        "id": "r3",
        "label": "Mengonfigurasi middleware cors() untuk localhost:3000 & credentials",
        "anyPatterns": [
          "localhost:3000",
          "credentials: true"
        ]
      },
      {
        "id": "r4",
        "label": "Membuat koneksi Pool PostgreSQL & parser express.json()",
        "anyPatterns": [
          "new pool(",
          "express.json("
        ]
      },
      {
        "id": "r5",
        "label": "Menyediakan rute /api/health dengan ping SELECT 1 & status 200/503",
        "anyPatterns": [
          "/api/health",
          "select 1"
        ]
      }
    ],
    "expectedOutput": [
      "✓ Server Express menyala bersih di http://localhost:4000",
      "✓ Ping SELECT 1 ke PostgreSQL localhost:5432 berhasil (200 OK)",
      "✓ Frontend React di http://localhost:3000 diizinkan memanggil API tanpa error CORS!"
    ]
  },
  "quiz": [
    {
      "id": "f16-q1",
      "question": "Mengapa folder node_modules/ dan file .env TIDAK BOLEH dimasukkan ke dalam repositori Git?",
      "options": [
        "Karena Git tidak mendukung file teks dan folder bersarang",
        "node_modules/ sangat besar & selalu bisa diinstal ulang dari package-lock.json, sedangkan .env menyimpan kredensial rahasia lokal/server yang berbahaya jika bocor",
        "Karena keberadaan node_modules/ membuat TypeScript berhenti bekerja",
        "Agar aplikasi tidak membutuhkan package.json lagi di server produksi"
      ],
      "correctIndex": 1,
      "explanation": "package.json + package-lock.json sudah cukup untuk merekonstruksi node_modules secara identik lewat npm install/npm ci, sementara .env berisi rahasia (password DB, kunci API) yang wajib dijaga keluar dari riwayat Git menggunakan .gitignore."
    },
    {
      "id": "f16-q2",
      "question": "Saat menjalankan server Express lokal, terminal mencetak error: \"connect ECONNREFUSED 127.0.0.1:5432\". Apa arti paling akurat dari pesan tersebut?",
      "options": [
        "Kode React di browser salah memanggil alamat port Vite",
        "Query SQL memiliki kesalahan penulisan kata kunci SELECT",
        "Mesin PostgreSQL di laptop belum menyala (atau tidak mendengarkan di port 5432) sehingga koneksi TCP ditolak",
        "Browser memblokir request karena kebijakan CORS"
      ],
      "correctIndex": 2,
      "explanation": "127.0.0.1:5432 adalah alamat localhost dan port default PostgreSQL. ECONNREFUSED berarti tidak ada layanan database aktif yang menerima koneksi di port tersebut (misal kontainer Docker belum dinyalakan)."
    },
    {
      "id": "f16-q3",
      "question": "Aplikasi React berjalan di http://localhost:3000 dan memanggil fetch(\"http://localhost:4000/api/products\", { credentials: \"include\" }). Konfigurasi CORS Express mana yang BENAR?",
      "options": [
        "app.use(cors({ origin: \"*\", credentials: true }))",
        "app.use(cors({ origin: \"http://localhost:3000\", credentials: true }))",
        "Memasang ekstensi Chrome Disable-CORS di laptop kasir",
        "Menghapus protokol http:// pada pemanggilan fetch"
      ],
      "correctIndex": 1,
      "explanation": "Standar keamanan browser melarang keras penggunaan wildcard \"*\" ketika credentials: true aktif. Server wajib menyebutkan origin eksplisit yang dipercaya (\"http://localhost:3000\")."
    },
    {
      "id": "f16-q4",
      "question": "Apa bahaya fatal jika seseorang menulis VITE_DATABASE_URL=\"postgresql://admin:rahasia123@db.toko.id:5432/prod\" di file .env proyek frontend Vite?",
      "options": [
        "Vite otomatis mengenkripsi variabel tersebut sehingga aman dipakai di browser",
        "Semua variabel berawalan VITE_ disisipkan mentah ke dalam file JavaScript publik yang diunduh browser, sehingga siapa pun dapat mencuri password database produksi",
        "PostgreSQL akan otomatis mengganti password setiap 5 menit",
        "Tidak ada bahaya selama website menggunakan protokol HTTPS"
      ],
      "correctIndex": 1,
      "explanation": "Awalan VITE_ berarti \"ekspos variabel ini ke bundel publik browser\". Rahasia database, API secret, dan kunci JWT hanya boleh hidup di .env milik server backend."
    },
    {
      "id": "f16-q5",
      "question": "Di dalam docker-compose.yml PostgreSQL lokal, mengapa bagian volumes (pgdata:/var/lib/postgresql/data) wajib dipasang?",
      "options": [
        "Agar port 5432 bisa berubah otomatis setiap kali laptop direstart",
        "Agar seluruh tabel dan data uji transaksi tetap tersimpan aman di disk meskipun kontainer dimatikan atau dibuat ulang",
        "Untuk mempercepat kompilasi Tailwind CSS di browser",
        "Karena Docker menolak menyala tanpa minimal 3 volume"
      ],
      "correctIndex": 1,
      "explanation": "Tanpa volume persisten, penyimpanan internal kontainer bersifat sementara dan akan lenyap saat kontainer dihapus (docker compose down)."
    },
    {
      "id": "f16-q6",
      "question": "Ketika kasir memindai barang dengan Barcode Scanner USB di dalam elemen <form>, halaman web tiba-tiba me-refresh sendiri dan keranjang kembali kosong. Apa penyebabnya?",
      "options": [
        "Barcode scanner merusak memori RAM browser",
        "Barcode scanner mengirimkan tombol Enter yang memicu submit form HTML bawaan karena handler lupa memanggil event.preventDefault()",
        "CSS Flexbox tidak kompatibel dengan elemen <form>",
        "Port 3000 bentrok dengan port USB scanner"
      ],
      "correctIndex": 1,
      "explanation": "Scanner barcode beraksi seperti keyboard yang diakhiri tombol Enter. Di dalam <form>, tombol Enter memicu event submit yang secara default me-reload halaman kecuali dicegah dengan event.preventDefault()."
    },
    {
      "id": "f16-q7",
      "question": "Anda mengklik tombol \"Simpan Produk\" di React, lalu di tab Network DevTools terlihat baris merah \"POST /api/products\" dengan status 500 Internal Server Error. Ke mana Anda harus melihat langkah berikutnya?",
      "options": [
        "Mengganti warna tombol di file index.css",
        "Melihat jendela terminal tempat proses server Express berjalan untuk membaca stack trace error backend/PostgreSQL yang sebenarnya",
        "Menghapus folder node_modules di folder client setiap kali ada error 500",
        "Mengganti browser dari Chrome ke Firefox"
      ],
      "correctIndex": 1,
      "explanation": "Status 5xx berarti kegagalan terjadi di sisi server backend. Demi keamanan, detail stack trace tidak dikirim penuh ke browser melainkan dicetak di log terminal server."
    },
    {
      "id": "f16-q8",
      "question": "Apa keuntungan mengaktifkan konfigurasi server.proxy untuk \"/api\" -> \"http://localhost:4000\" di dalam client/vite.config.ts?",
      "options": [
        "Membuat kode React bisa menjalankan query SQL tanpa server Express",
        "Kode frontend cukup memanggil path relatif fetch(\"/api/products\") dalam satu origin yang sama dengan halaman web, meniru arsitektur Reverse Proxy produksi",
        "Menghapus kebutuhan menjalankan server Express di port 4000",
        "Mengubah database PostgreSQL menjadi localStorage otomatis"
      ],
      "correctIndex": 1,
      "explanation": "Dengan Vite proxy, browser berbicara ke localhost:3000/api dan Vite meneruskannya ke localhost:4000/api di belakang layar, menghilangkan kerumitan hardcode URL localhost di komponen UI."
    }
  ]
};
