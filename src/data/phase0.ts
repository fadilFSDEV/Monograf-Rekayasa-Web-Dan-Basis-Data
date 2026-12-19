import type { RawPhaseModule } from '../types';

export const PHASE_0: RawPhaseModule = {
  id: 0,
  layer: 'Lapisan 00 · Persiapan Dapur Lokal & Fondasi Browser',
  title: 'Merakit Proyek dari Folder Kosong: Terminal, Postgres Lokal, CORS & DOM',
  shortTitle: 'Setup Nol, Postgres & DOM',
  subtitle:
    'Panduan praktis merakit aplikasi web utuh di laptop Anda sendiri mulai dari folder kosong: menata struktur folder client/server, menyalakan PostgreSQL lokal, mengatur file .env, menghubungkan port frontend ke backend tanpa terjebak error CORS, hingga memahami DOM & Browser Events sebelum masuk ke React.',
  estimatedMinutes: 150,
  posMilestone:
    'Workspace Lokal TokoKarsa POS Hidup di Laptop (Vite :3000 ↔ Express :4000 ↔ PostgreSQL :5432 + Handler Barcode Keyboard)',
  objectives: [
    'Menyiapkan struktur folder proyek full-stack nyata (`client/` dan `server/`), memahami `package.json`, `node_modules`, dan skrip npm dari terminal.',
    'Menyalakan PostgreSQL 16 di komputer lokal (via Docker Compose atau installer), membaca anatomi `DATABASE_URL`, dan menjalankan file migrasi `.sql` pertama.',
    'Memahami mengapa frontend (`localhost:3000`) dan backend (`localhost:4000`) berbeda Origin, serta cara menghubungkannya dengan CORS whitelist atau Vite Proxy.',
    'Memisahkan aturan keamanan file `.env` backend (rahasia server) vs `VITE_*` frontend (terbuka di browser) beserta perlindungan `.gitignore`.',
    'Menguasai cara kerja DOM Tree & Browser Events dasar (`addEventListener`, `e.preventDefault()`, Event Bubbling, dan penangkapan tombol keyboard scanner kasir).',
    'Menjalankan 3 proses lokal secara serentak dan mendiagnosa error nyata (`ECONNREFUSED`, `CORS blocked`, port bentrok) lewat Terminal & Browser DevTools.'
  ],
  simulatorTitle: 'Simulator Dapur Lokal 3-Proses (Port 3000 ↔ 4000 ↔ 5432) & Diagnosa Setup',
  simulatorSubtitle:
    'Nyalakan/matikan Vite, Express, dan PostgreSQL lokal, uji efek salah port CORS atau salah password DATABASE_URL, dan amati error persis seperti yang muncul di laptop nyata.',
  submodules: [
    {
      id: 'p0-m1',
      code: '0.1',
      title: 'Dari Folder Kosong: Terminal, Node.js, package.json & Struktur Full-Stack',
      summary:
        'Apa yang pertama kali diketik seorang engineer ketika memulai proyek web dari direktori kosong di laptop, dan bagaimana memisahkan folder frontend dan backend agar tidak berantakan.',
      estimatedMinutes: 25,
      architectureBlueprint: {
        whatWeBuild:
          'Satu folder induk repositori Git (`tokokarsa-pos/`) yang terbagi tegas menjadi ruang dapur backend (`server/`) dan ruang tampilan kasir (`client/`).',
        whyArchitecturally:
          'Memisahkan `client/` dan `server/` mencegah paket rahasia database (`pg`, `bcrypt`, `.env`) ikut terbundel ke dalam file JavaScript publik yang diunduh browser pengguna.',
        componentsNeeded: [
          {
            component: 'tokokarsa-pos/ (.git)',
            purpose: 'Folder induk tempat riwayat Git mencatat perkembangan frontend dan backend dalam satu atap.',
          },
          {
            component: 'server/package.json',
            purpose: 'KTP proyek backend yang memegang express, pg (driver Postgres), cors, dotenv, dan tsx.',
          },
          {
            component: 'client/ (Vite + React + TS)',
            purpose: 'Kerangka UI browser cepat (awalnya menyala di port :5173 sebelum diarahkan ke :3000 di vite.config.ts).',
          },
        ],
      },
      windowsPowerShellNote:
        'Windows PowerShell 5.1 bawaan menolak operator penggabung "&&" (muncul error: The token && is not a valid statement separator). Ketik perintah satu baris demi satu baris dengan Enter! Selain itu, saat server Vite/Express sudah menyala, terminal memang sengaja "terkunci" menjaga server—jangan di-terminate, cukup klik tombol "+" di IDE untuk membuka tab terminal baru.',
      paragraphs: [
        'Tantangan terbesar pemula murni (0% pengalaman terminal) setelah membaca teori adalah kebingungan fisik saat berhadapan dengan layar kosong di laptop sendiri: "Tombol apa yang harus saya klik untuk membuka terminal? Bagaimana cara membuat folder `src/` atau file `.env`? Di mana menaruh kode tampilan dan kode database?" Pertama, bukalah folder kerja Anda di VS Code (tekan `Ctrl + \`` untuk membuka panel Terminal di bawah) atau IntelliJ / WebStorm (tekan `Alt + F12`). Perhatikan tulisan di kiri kursor seperti `PS C:\\Users\\nama\\Downloads>`—itulah alamat folder tempat Anda sedang berdiri. Untuk aplikasi web modern, kita membuat satu folder induk proyek `tokokarsa-pos/`, lalu membaginya tegas menjadi dua ruang kerja terpisah: `client/` (berisi antarmuka React + Vite yang berjalan di browser kasir) dan `server/` (berisi API Node.js + Express yang berbicara dengan database PostgreSQL).',
        'Setiap ruang kerja Node.js dikendalikan oleh satu file KTP proyek bernama `package.json`. File ini mencatat 3 hal krusial: (1) `dependencies` — pustaka yang wajib ikut berjalan saat aplikasi dipakai pengguna (seperti `react` di client, atau `express` dan `pg` di server), (2) `devDependencies` — alat bantu khusus saat ngoding/kompilasi di laptop (seperti `typescript`, `vite`, `tsx`), dan (3) `scripts` — tombol pintas perintah terminal seperti `npm run dev` atau `npm run build`.',
        'Saat Anda menjalankan `npm install`, npm mengunduh ratusan kode pustaka ke folder `node_modules/` dan mengunci nomor versi eksaknya di `package-lock.json`. Aturan suci nomor satu: `package.json` dan `package-lock.json` WAJIB disimpan ke Git agar rekan setim mendapat versi paket yang identik, sedangkan folder `node_modules/` DILARANG KERAS dimasukkan ke Git karena ukurannya ratusan megabyte dan selalu bisa dibangun ulang kapan saja lewat perintah `npm install`!',
        'Agar pemula punya "tombol undo" permanen sejak hari pertama, kenali 4 perintah Git dasar yang langsung dipakai di setiap lab: `git status` (cek file apa saja yang berubah dan pastikan `.env` tidak ikut terlacak), `git add .` (menandai perubahan siap simpan), dan `git commit -m "pesan singkat"` (mengunci titik simpanan lokal). Strategi branching tim & CI/CD akan didalami nanti di Fase 08, namun kebiasaan `commit` kecil di akhir setiap langkah sudah bisa Anda mulai dari sini.'
      ],
      analogy:
        'Bayangkan membuka restoran dari ruko kosong. Anda langsung membuat sekat antara Ruang Makan Depan (`client/` tempat pelanggan memilih menu) dan Dapur Belakang (`server/` tempat koki memasak dan memegang kunci gudang bahan). `package.json` adalah daftar resep & peralatan resmi, sedangkan `node_modules/` adalah karung bahan mentah yang tidak perlu dibawa saat pindah gedung—cukup bawa daftar belanjanya.',
      table: {
        caption: 'Anatomi Folder Proyek Full-Stack TokoKarsa POS dari Nol',
        headers: ['Lokasi Folder / File', 'Berjalan Di Mana', 'Port Lokal', 'Isi Utama'],
        rows: [
          ['tokokarsa-pos/docker-compose.yml', 'Mesin Docker Lokal', '5432', 'Mesin database PostgreSQL 16 + volume data persisten'],
          ['tokokarsa-pos/server/', 'Node.js Server Lokal', '4000', 'Express API, koneksi pg Pool, migrasi SQL, file .env rahasia'],
          ['tokokarsa-pos/client/', 'Vite Dev -> Browser', '3000', 'Komponen React, Tailwind CSS, pemanggil fetch() ke API'],
          ['tokokarsa-pos/.gitignore', 'Git Lokal', '-', 'Mencegah node_modules/, dist/, dan .env bocor ke GitHub']
        ]
      },
      dissectedCode: {
        title: 'Bedah Perintah Terminal Inisialisasi Proyek Full-Stack Pertama di Laptop',
        language: 'bash',
        caption: 'Klik tiap baris perintah (ditulis per baris agar 100% aman di Windows PowerShell maupun Linux/Mac) untuk memahami apa yang terjadi di komputer Anda.',
        lines: [
          {
            code: 'mkdir tokokarsa-pos\ncd tokokarsa-pos',
            syntaxFocus: 'mkdir & cd (Buat & Masuk Folder Induk)',
            explanation: 'Membuat folder induk baru bernama tokokarsa-pos lalu memindahkan posisi kursor terminal masuk ke dalamnya.',
            whyUsed: 'Ditulis terpisah per baris tanpa "&&" agar bebas error sintaks di Windows PowerShell 5.1.'
          },
          {
            code: 'git init -b main',
            syntaxFocus: 'git init -b main (Cabang Utama "main" Konsisten)',
            explanation: 'Membuat folder tersembunyi .git/ dengan nama cabang utama langsung disetel ke "main" (mencegah Git Windows lama memakai nama "master").',
            whyUsed: 'Agar perintah git push origin main dan pipeline CI/CD GitHub Actions di Fase 08–09 langsung cocok tanpa bentrok nama cabang!'
          },
          {
            code: 'mkdir server\ncd server\nnpm init -y',
            syntaxFocus: 'Subfolder server/ & npm init -y',
            explanation: 'Membuat ruang kerja backend server/, masuk ke dalamnya, dan membuat file package.json awal otomatis (-y = yes).',
            whyUsed: 'Memisahkan dependensi server (express, pg, bcrypt) agar tidak bercampur dengan pustaka UI browser.'
          },
          {
            code: 'npm install express pg cors dotenv',
            syntaxFocus: 'Instalasi Runtime Dependencies Server',
            explanation: 'Memasang framework HTTP (express), kabel driver PostgreSQL (pg), pengatur izin lintas port (cors), dan pembaca .env (dotenv).',
            whyUsed: 'Keempat paket inti ini adalah tulang punggung server backend Node.js produksi.'
          },
          {
            code: 'npm install -D typescript tsx @types/node @types/express @types/pg @types/cors',
            syntaxFocus: 'Flag -D (devDependencies TypeScript)',
            explanation: 'Memasang kompiler TypeScript, runner live-reload tsx, dan kamus tipe (@types/*) khusus untuk waktu pengembangan.',
            whyUsed: 'tsx watch menjalankan file .ts server secara langsung dan otomatis me-restart server tiap kali Anda menyimpan file.'
          },
          {
            code: 'cd ..\nnpm create vite@latest client -- --template react-ts',
            syntaxFocus: 'Naik ke Induk (cd ..) & Rakit Frontend client/',
            explanation: 'Keluar dari server/ kembali ke tokokarsa-pos/, lalu memanggil generator resmi Vite untuk merakit React + TypeScript di folder client/.',
            whyUsed: 'Jika saat instalasi memilih "Start now: Yes", Vite otomatis hidup di localhost:5173 dan mengunci tab tersebut—buka tab "+" baru untuk lanjut bekerja!'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Menjalankan perintah npm install di folder yang salah',
          mistake: 'Mengetik npm run dev di folder induk tokokarsa-pos/ padahal package.json adanya di dalam tokokarsa-pos/client/ atau server/, sehingga muncul error ENOENT: Could not read package.json.',
          industryFix: 'Selalu cek posisi terminal Anda dengan perintah pwd (atau lihat path di kiri kursor terminal) sebelum menjalankan perintah npm.'
        },
        {
          title: 'Mencampur paket database (pg / bcrypt) ke dalam folder client React',
          mistake: 'Menginstal driver PostgreSQL di dalam kode frontend React dan mencoba konek database langsung dari browser.',
          industryFix: 'Browser tidak bisa dan DILARANG membuka koneksi TCP database langsung! Hanya folder server/ yang memegang driver pg dan password database.'
        }
      ]
    },
    {
      id: 'p0-m2',
      code: '0.2',
      title: 'Menyalakan PostgreSQL Lokal (Windows Native / Docker) & Arsitektur DATABASE_URL',
      summary:
        'Memahami mengapa npm install pg saja belum memasang mesin database, dua cara menghidupkan PostgreSQL 16 di laptop (Installer Windows hemat RAM vs Docker), prinsip user khusus Least Privilege, dan anatomi DATABASE_URL.',
      estimatedMinutes: 26,
      architectureBlueprint: {
        whatWeBuild:
          'Mesin server PostgreSQL 16 aktif di port TCP `5432`, lengkap dengan user khusus aplikasi (`tokokarsa`) dan ruang database terisolasi (`tokokarsa_dev`).',
        whyArchitecturally:
          'Paket `pg` di Node.js hanyalah "kabel telepon" (driver), bukan mesin gudang datanya! Selain itu, standar keamanan industri (Least Privilege) melarang aplikasi memakai akun admin utama `postgres` secara langsung—kita wajib membuat user khusus `tokokarsa` yang hanya menguasai database `tokokarsa_dev`.',
        componentsNeeded: [
          {
            component: 'Servis PostgreSQL 16 (:5432)',
            purpose: 'Mesin database latar belakang (bisa diinstal ringan via winget Windows atau kontainer Docker).',
          },
          {
            component: 'User Khusus: tokokarsa',
            purpose: 'Akun terbatas khusus backend Express agar proyek lain di laptop/server tetap aman.',
          },
          {
            component: 'Database: tokokarsa_dev',
            purpose: 'Ruang katalog terpisah untuk menyimpan tabel products, orders, dan users proyek ini.',
          },
          {
            component: 'Kalimat Kunci DATABASE_URL',
            purpose: 'Alamat standar postgresql://tokokarsa:rahasia_lokal@localhost:5432/tokokarsa_dev untuk server/.env.',
          },
        ],
      },
      windowsPowerShellNote:
        'Belum punya Docker Desktop di Windows? Tidak perlu pasang Docker yang berat di RAM! Cukup jalankan "winget install -e --id PostgreSQL.PostgreSQL.16", cek servis dengan "Get-Service *postgres*" & "Test-NetConnection -ComputerName localhost -Port 5432", lalu masuk via "& \'C:\\Program Files\\PostgreSQL\\16\\bin\\psql.exe\' -U postgres -h localhost -p 5432" untuk menjalankan CREATE USER tokokarsa dan CREATE DATABASE tokokarsa_dev OWNER tokokarsa. (Saat mengetik password di psql, huruf memang sengaja tidak tampil di layar—tetap ketik lalu tekan Enter!).',
      paragraphs: [
        'Kesalahpahaman paling umum saat pertama kali belajar backend adalah mengira perintah `npm install pg` sudah menginstal database. Padahal paket `pg` hanyalah **kabel penghubung (driver)** di sisi Node.js, sementara **mesin server PostgreSQL 16** adalah program terpisah yang harus hidup sendiri di laptop Anda pada **Port `5432`**. Ada dua jalur resmi yang bisa Anda pilih cukup salah satu: **(1) Jalur Windows Native (Hemat RAM, Tanpa Docker)** lewat `winget install -e --id PostgreSQL.PostgreSQL.16` yang langsung menjalankan servis Windows `postgresql-x64-16` + aplikasi visual pgAdmin 4; atau **(2) Jalur Docker Compose** lewat satu file `docker-compose.yml` bagi yang sudah memakai Docker Desktop.',
        'Secara arsitektur keamanan (*Least Privilege*), aplikasi web tidak boleh masuk memakai akun superuser bawaan `postgres`. Jika Anda menggunakan jalur Windows Native, masuklah sekali sebagai admin `postgres` lewat `psql.exe`, lalu jalankan perintah SQL: `CREATE USER tokokarsa WITH PASSWORD \'rahasia_lokal\';` diikuti `CREATE DATABASE tokokarsa_dev OWNER tokokarsa;`. (Pada jalur Docker Compose, ketiga variabel `POSTGRES_USER`, `POSTGRES_PASSWORD`, dan `POSTGRES_DB` otomatis membuatkan user dan database tersebut saat pertama kali menyala).',
        'Setelah mesin menyala di `localhost:5432`, server Express membutuhkan satu baris alamat kunci bernama **Connection String (`DATABASE_URL`)**: `postgresql://tokokarsa:rahasia_lokal@localhost:5432/tokokarsa_dev`. Pahami 4 potongannya: `postgresql://` (protokol), `tokokarsa:rahasia_lokal` (user & password), `@localhost:5432` (mesin lokal & port TCP), serta `/tokokarsa_dev` (nama database). Sebelum menulis satu baris pun kode Node.js, selalu uji kunci tersebut langsung dari terminal (`psql "postgresql://tokokarsa:rahasia_lokal@localhost:5432/tokokarsa_dev"`) atau klik **Test Connection** di panel Database IntelliJ / DBeaver / pgAdmin sampai centang hijau!',
        '**Checkpoint Pemula (Jangan Panik!):** Jika di Fase 00 Anda baru bisa menyalakan PostgreSQL tanpa hafal isi `docker-compose.yml` atau perintah `CREATE USER`, itu sangat normal. Di tahap ini target Anda cukup satu: mesin Postgres hidup di port `5432`. Desain tabel, relasi, dan query SQL akan Anda pelajari pelan-pelan dari nol di Fase 05.'
      ],
      table: {
        caption: 'Bedah Anatomi Connection String DATABASE_URL',
        headers: ['Potongan URL', 'Contoh Nilai Lokal', 'Arti Teknis', 'Error Jika Salah'],
        rows: [
          ['Protokol', 'postgresql://', 'Menentukan skema driver PostgreSQL', 'Invalid connection string'],
          ['User : Password', 'tokokarsa:rahasia_lokal', 'Kredensial autentikasi database', 'error: password authentication failed'],
          ['Host : Port', '@localhost:5432', 'Alamat IP mesin lokal & port TCP Postgres', 'connect ECONNREFUSED 127.0.0.1:5432'],
          ['Nama Database', '/tokokarsa_dev', 'Ruang katalog tabel spesifik proyek ini', 'error: database "tokokarsa_dev" does not exist']
        ]
      },
      dissectedCode: {
        title: 'Bedah File docker-compose.yml PostgreSQL 16 Lokal Anti-Hilang Data',
        language: 'yaml',
        caption: 'Simpan file ini di akar folder tokokarsa-pos/, lalu cukup jalankan "docker compose up -d" untuk menyalakan database.',
        lines: [
          {
            code: 'services:',
            syntaxFocus: 'Blok Layanan Docker Compose',
            explanation: 'Mendefinisikan daftar kontainer pendukung yang dibutuhkan proyek saat pengembangan lokal.',
            whyUsed: 'Satu perintah menghidupkan seluruh infrastruktur lokal secara konsisten di laptop siapa pun.'
          },
          {
            code: '  postgres:',
            syntaxFocus: 'Nama Layanan Database',
            explanation: 'Mendeklarasikan layanan mesin database relasional untuk TokoKarsa POS.',
            whyUsed: 'Memudahkan pemantauan log database lewat perintah docker compose logs -f postgres.'
          },
          {
            code: '    image: postgres:16-alpine',
            syntaxFocus: 'Official Image PostgreSQL 16 Alpine',
            explanation: 'Menggunakan rilis resmi PostgreSQL versi 16 berbasis Linux Alpine yang ringan (~80MB).',
            whyUsed: 'Mengunci versi mayor (16) agar perilaku SQL lokal sama persis dengan Managed PostgreSQL di cloud.'
          },
          {
            code: '    container_name: tokokarsa-db',
            syntaxFocus: 'Identitas Kontainer Tetap',
            explanation: 'Memberi nama kontainer yang mudah diingat saat ingin masuk ke shell psql.',
            whyUsed: 'Memudahkan perintah docker exec -it tokokarsa-db psql -U tokokarsa -d tokokarsa_dev.'
          },
          {
            code: '    ports:\n      - "5432:5432"',
            syntaxFocus: 'Port Forwarding (Host:Container)',
            explanation: 'Meneruskan port 5432 di laptop Anda ke port 5432 di dalam kontainer PostgreSQL.',
            whyUsed: 'Agar server Express di laptop dan aplikasi DBeaver/DataGrip bisa terhubung ke localhost:5432.'
          },
          {
            code: '    environment:\n      POSTGRES_USER: tokokarsa\n      POSTGRES_PASSWORD: rahasia_lokal\n      POSTGRES_DB: tokokarsa_dev',
            syntaxFocus: 'Inisialisasi User, Password & Database Otomatis',
            explanation: 'Saat pertama kali menyala, image Postgres otomatis membuat akun user dan database kosong sesuai variabel ini.',
            whyUsed: 'Cocok 100% dengan DATABASE_URL=postgresql://tokokarsa:rahasia_lokal@localhost:5432/tokokarsa_dev.'
          },
          {
            code: '    volumes:\n      - pgdata:/var/lib/postgresql/data\nvolumes:\n  pgdata:',
            syntaxFocus: 'Named Volume Persisten',
            explanation: 'Menyimpan data tabel di volume khusus di luar siklus hidup kontainer sementara.',
            whyUsed: 'Walaupun laptop direstart atau kontainer dimatikan (docker compose stop), seluruh data produk & transaksi TIDAK HILANG!'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Port 5432 bentrok karena sudah ada PostgreSQL lain yang jalan di Windows',
          mistake: 'Menjalankan docker compose up -d padahal service PostgreSQL bawaan Windows sudah memakai port 5432, memicu error bind: address already in use.',
          industryFix: 'Gunakan salah satu saja (hentikan service lokal Windows), atau ubah pemetaan port Docker menjadi "5433:5432" lalu sesuaikan DATABASE_URL ke localhost:5433.'
        }
      ]
    },
    {
      id: 'p0-m3',
      code: '0.3',
      title: 'Menghubungkan Frontend (:3000) ke Backend (:4000): Vite Proxy & Solusi Error CORS',
      summary:
        'Mengapa browser memblokir fetch() dari localhost:3000 ke localhost:4000 dengan pesan merah CORS Policy, dan dua cara bersih mengatasinya tanpa trik berbahaya.',
      estimatedMinutes: 26,
      architectureBlueprint: {
        whatWeBuild:
          'Jembatan komunikasi HTTP resmi antara aplikasi React di browser (Port 3000) dan server API Express (Port 4000) menggunakan CORS Whitelist serta Vite Dev Proxy.',
        whyArchitecturally:
          'Browser menerapkan pengaman Same-Origin Policy (SOP): port :3000 (atau :5173 bawaan Vite) dan port :4000 dianggap dua gedung berbeda. Tanpa izin eksplisit dari server, browser wajib memblokir pembacaan respons demi melindungi pengguna dari pencurian data lintas situs.',
        componentsNeeded: [
          {
            component: 'Middleware cors() di Express',
            purpose: 'Mengirimkan header izin resmi Access-Control-Allow-Origin khusus untuk port frontend kita.',
          },
          {
            component: 'server.port & proxy di vite.config.ts',
            purpose: 'Mengunci port Vite ke 3000 (dari default 5173) dan meneruskan panggilan /api langsung ke localhost:4000.',
          },
        ],
      },
      windowsPowerShellNote:
        'Secara bawaan, Vite pertama kali menyala di http://localhost:5173. Setelah Anda menambahkan pengaturan "port: 3000" di client/vite.config.ts, Vite akan berpindah ke http://localhost:3000 agar cocok persis dengan izin CORS di Express.',
      paragraphs: [
        'Hampir 99% pemula yang pertama kali memisahkan proyek React dan server Express di laptop pasti menabrak tembok yang sama: server Express di `http://localhost:4000/api/products` sudah berhasil dibuka langsung di tab browser, TETAPI begitu dipanggil lewat `fetch()` dari aplikasi React di `http://localhost:3000`, layar kosong dan Console merah berteriak: `Access to fetch at "http://localhost:4000/api/products" from origin "http://localhost:3000" has been blocked by CORS policy`!',
        'Tenang—itu BUKAN bug pada React Anda, melainkan fitur keamanan inti browser bernama **Same-Origin Policy (SOP)**. Bagi browser, dua alamat hanya dianggap satu "Origin" (satu rumah) jika **Skema + Host + Port**-nya kembar identik. Meskipun sama-sama `localhost`, port `:3000` dan port `:4000` dianggap **dua rumah berbeda**! Demi mencegah situs jahat diam-diam membaca data API lokal Anda, browser menahan responsnya kecuali server `:4000` secara eksplisit mengirim surat izin HTTP Header bernama `Access-Control-Allow-Origin: http://localhost:3000`.',
        'Ada dua cara standar industri untuk menyambungkan keduanya secara mulus: **(1) Pasang Middleware `cors` dengan Whitelist Eksak di Express** — atur `app.use(cors({ origin: process.env.CLIENT_ORIGIN, credentials: true }))` di server backend, dan sertakan `credentials: "include"` pada `fetch()` jika memakai Cookie sesi; atau **(2) Aktifkan Dev Proxy di `vite.config.ts`** — arahkan setiap request `/api` dari Vite `:3000` agar diteruskan di balik layar ke `http://localhost:4000`, sehingga di mata browser frontend dan backend tampak berada di satu origin yang sama (`localhost:3000/api/...`)!'
      ],
      analogy:
        'Bayangkan kurir browser diminta mengambil dokumen dari Gedung A (Port 3000) ke Gedung B (Port 4000). Satpam browser wajib bertanya dulu ke resepsionis Gedung B (request Preflight OPTIONS): "Apakah penghuni Gedung A memang diizinkan mengambil data dari sini?" Kalau Gedung B tidak memasang plang izin atas nama Gedung A (header CORS), satpam browser menolak menyerahkan dokumennya.',
      table: {
        caption: 'Diagnosa Cepat 3 Error Koneksi Frontend <-> Backend di Laptop',
        headers: ['Pesan Error di Console / Network', 'Penyebab Sebenarnya', 'Solusi Tepat'],
        rows: [
          ['net::ERR_CONNECTION_REFUSED', 'Proses server Express di port 4000 BELUM dinyalakan atau salah nomor port', 'Buka terminal kedua, masuk ke folder server/, jalankan npm run dev'],
          ['Blocked by CORS policy: No Access-Control-Allow-Origin', 'Server hidup, tapi belum memasang middleware cors() atau salah tulis port origin', 'Pasang cors({ origin: "http://localhost:3000", credentials: true }) di Express'],
          ['CORS error: wildcard "*" when credentials flag is true', 'Memakai cors({ origin: "*" }) padahal frontend mengirim cookie (credentials: "include")', 'Ganti "*" dengan origin eksplisit "http://localhost:3000" dari variabel .env']
        ]
      },
      dissectedCode: {
        title: 'Bedah Konfigurasi Sepasang: CORS Express (:4000) & Vite Dev Proxy (:3000)',
        language: 'ts',
        caption: 'Pahami kedua sisi jembatan penghubung frontend dan backend agar tidak pernah lagi bingung menghadapi error CORS.',
        lines: [
          {
            code: '// [SISI SERVER] server/src/index.ts — Izin CORS Eksplisit & Aman',
            syntaxFocus: 'Konfigurasi Sisi Backend Express',
            explanation: 'CORS selalu diatur di SERVER BACKEND (yang menerima request), bukan dengan mematikan keamanan browser!',
            whyUsed: 'Menetapkan secara resmi origin frontend mana saja yang berhak memanggil API.'
          },
          {
            code: 'import cors from "cors";',
            syntaxFocus: 'Middleware Resmi cors',
            explanation: 'Menangani header Access-Control-Allow-* sekaligus menjawab otomatis request Preflight OPTIONS.',
            whyUsed: 'Menghindari kesalahan penulisan header CORS manual.'
          },
          {
            code: 'app.use(cors({ origin: process.env.CLIENT_ORIGIN ?? "http://localhost:3000", credentials: true }));',
            syntaxFocus: 'Whitelist Origin Eksak + credentials: true',
            explanation: 'Mengizinkan aplikasi React di port 3000 mengakses API sekaligus mengizinkan pengiriman Cookie sesi HttpOnly.',
            whyUsed: 'Saat naik ke produksi, cukup ubah CLIENT_ORIGIN di .env menjadi https://pos.tokokarsa.id tanpa ubah kode.'
          },
          {
            code: '// [SISI CLIENT] client/vite.config.ts — Alternatif Proxy Lokal Satu Origin',
            syntaxFocus: 'Vite Development Server Proxy',
            explanation: 'Meneruskan setiap panggilan fetch("/api/...") dari port 3000 ke backend port 4000 secara transparan.',
            whyUsed: 'Frontend cukup memanggil fetch("/api/products") tanpa perlu hardcode http://localhost:4000 di setiap komponen!'
          },
          {
            code: 'server: { port: 3000, proxy: { "/api": { target: "http://localhost:4000", changeOrigin: true } } }',
            syntaxFocus: 'Aturan Proxy "/api" -> localhost:4000',
            explanation: 'Di mata browser, request tetap menuju localhost:3000/api sehingga bebas masalah perbedaan origin maupun cookie lintas port.',
            whyUsed: 'Meniru persis arsitektur Reverse Proxy (Nginx/Cloudflare) yang nanti dipakai di server produksi.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Menginstal ekstensi browser "Allow CORS" untuk mengakali error CORS',
          mistake: 'Memasang ekstensi mematikan CORS di Chrome sendiri lalu mengira masalah sudah beres—begitu web dibuka orang lain, aplikasinya mati total!',
          industryFix: 'Jangan pernah akali dari browser. Perbaiki konfigurasi middleware cors() di Express atau aturan proxy server secara resmi.'
        }
      ]
    },
    {
      id: 'p0-m4',
      code: '0.4',
      title: 'Aturan File .env (Backend vs VITE_ Frontend) & Skrip Migrasi SQL Pertama',
      summary:
        'Membedakan rahasia server vs konfigurasi publik frontend agar password database tidak bocor ke browser, serta cara membuat tabel SQL pertama otomatis lewat skrip.',
      estimatedMinutes: 24,
      architectureBlueprint: {
        whatWeBuild:
          'Pemisahan konfigurasi rahasia `server/.env` (pembaca `dotenv/config` + `pg.Pool`) serta skrip otomatisasi migrasi SQL pertama (`migrate.ts`).',
        whyArchitecturally:
          'Kredensial tidak boleh ditanam permanen (hardcoded) di kode sumber agar kode aman diunggah ke GitHub dan bisa berganti database antara laptop lokal dengan server Cloud cukup dengan mengganti isi .env.',
        componentsNeeded: [
          {
            component: 'server/.env & .gitignore',
            purpose: 'Menyimpan DATABASE_URL secara lokal di laptop dan menahannya agar tidak pernah ter-push ke GitHub.',
          },
          {
            component: 'pg.Pool (Connection Pool)',
            purpose: 'Mengelola kumpulan jalur koneksi database siap pakai agar server tidak lambat membuka-tutup TCP berulang.',
          },
          {
            component: 'db/migrations/001_init.sql',
            purpose: 'Cetak biru pembuatan tabel SQL tercatat sehingga struktur database rekan setim selalu identik.',
          },
        ],
      },
      windowsPowerShellNote:
        'Waspada jebakan Windows Explorer! Jangan membuat file .env lewat Klik Kanan -> New Text Document di File Explorer karena Windows sering menyembunyikan ekstensi dan diam-diam menamainya ".env.txt" sehingga gagal dibaca dotenv. Selalu klik kanan folder "server" langsung di panel kiri VS Code / IntelliJ -> pilih New File -> ketik persis ".env" (diawali titik).',
      paragraphs: [
        'Aplikasi profesional tidak pernah menanam password database atau alamat server secara permanen (*hardcoded*) di dalam kode TypeScript, melainkan membacanya dari **Environment Variables** melalui file `.env`. Namun hati-hati! Aturan `.env` di **Backend (`server/.env`)** dan di **Frontend (`client/.env`)** punya sifat keamanan yang bertolak belakang 180 derajat!',
        'Di `server/.env`, kode berjalan tertutup di mesin server—di sinilah tempat yang benar untuk menaruh `DATABASE_URL`, `SESSION_SECRET`, dan `MIDTRANS_SERVER_KEY` lalu membacanya lewat `process.env.DATABASE_URL`. Sebaliknya, di `client/.env` (Vite), semua variabel yang diawali `VITE_` (seperti `VITE_API_BASE_URL`) akan **ditempel mentah ke dalam bundel JavaScript publik yang diunduh ke browser semua pengunjung**! Karena itu, Vite sengaja mengabaikan variabel tanpa awalan `VITE_` demi mencegah Anda tak sengaja membocorkan password database ke seluruh internet.',
        'Agar rekan tim (atau diri Anda sendiri 3 bulan lagi) tahu variabel apa saja yang wajib diisi tanpa membocorkan kunci asli, buatlah file contoh bernama `.env.example` berisi nama kunci dengan nilai kosong/dummy, lalu masukkan `.env` asli ke dalam `.gitignore`. Setelah `server/.env` siap, tulis satu file `server/db/migrations/001_init.sql` dan jalankan lewat skrip Node.js kecil menggunakan `pg` Pool agar tabel pertama Anda benar-benar tercipta di PostgreSQL lokal!'
      ],
      table: {
        caption: 'Batas Rahasia: server/.env vs client/.env',
        headers: ['Contoh Variabel', 'Lokasi File Wajib', 'Cara Baca di Kode', 'Boleh Dilihat Publik?'],
        rows: [
          ['DATABASE_URL', 'server/.env', 'process.env.DATABASE_URL', 'TIDAK BOLEH (Rahasia Mutlak)'],
          ['JWT_SECRET / SESSION_SECRET', 'server/.env', 'process.env.SESSION_SECRET', 'TIDAK BOLEH (Rahasia Mutlak)'],
          ['PORT=4000', 'server/.env', 'Number(process.env.PORT ?? 4000)', 'Konfigurasi internal server'],
          ['VITE_APP_NAME="TokoKarsa"', 'client/.env', 'import.meta.env.VITE_APP_NAME', 'BOLEH (Publik di bundel JS)']
        ]
      },
      dissectedCode: {
        title: 'Bedah Koneksi Pool PostgreSQL & Skrip Eksekutor Migrasi Pertama di Laptop',
        language: 'ts',
        caption: 'File nyata server/src/db.ts dan server/src/migrate.ts yang menghubungkan Node.js ke PostgreSQL lokal Anda.',
        lines: [
          {
            code: 'import "dotenv/config";',
            syntaxFocus: 'Muat Variabel server/.env Paling Awal',
            explanation: 'Membaca isi file .env di folder server/ dan memasukkannya ke dalam objek process.env sebelum kode lain berjalan.',
            whyUsed: 'Tanpa baris ini di titik masuk server, process.env.DATABASE_URL akan bernilai undefined di laptop lokal!'
          },
          {
            code: 'import { Pool } from "pg";\nimport fs from "node:fs";\nimport path from "node:path";',
            syntaxFocus: 'pg.Pool & Modul File System Node.js',
            explanation: 'Pool mengelola sekumpulan koneksi PostgreSQL yang siap pakai ulang; fs membaca file .sql migrasi dari disk.',
            whyUsed: 'Jauh lebih efisien daripada membuka-tutup Client tunggal di setiap request kasir.'
          },
          {
            code: 'if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL belum diatur di server/.env!");',
            syntaxFocus: 'Fail-Fast Guard Konfigurasi',
            explanation: 'Menghentikan server seketika dengan pesan bahasa manusia yang jelas bila developer lupa membuat file .env.',
            whyUsed: 'Menghemat waktu berjam-jam dibandingkan membiarkan error misterius muncul jauh di tengah transaksi.'
          },
          {
            code: 'export const pool = new Pool({ connectionString: process.env.DATABASE_URL });',
            syntaxFocus: 'Inisialisasi Connection Pool',
            explanation: 'Menyiapkan kolam koneksi PostgreSQL memakai alamat DATABASE_URL dari server/.env.',
            whyUsed: 'Objek pool inilah yang diimpor oleh seluruh repository backend untuk menjalankan query SQL.'
          },
          {
            code: 'const sql = fs.readFileSync(path.resolve("db/migrations/001_init.sql"), "utf8");\nawait pool.query(sql);\nconsole.log("Migrasi 001_init.sql sukses dijalankan!");\nawait pool.end();',
            syntaxFocus: 'Eksekusi File SQL Migrasi & Tutup Pool',
            explanation: 'Membaca isi file DDL SQL, mengeksekusinya ke PostgreSQL lokal, mencetak konfirmasi sukses, lalu menutup koneksi skrip.',
            whyUsed: 'Didaftarkan ke skrip "db:migrate": "tsx src/migrate.ts" sehingga tabel langsung siap lewat satu perintah npm run db:migrate.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Menamai password rahasia dengan awalan VITE_ di proyek frontend',
          mistake: 'Menulis VITE_DB_PASSWORD atau VITE_GEMINI_SECRET_KEY di file .env frontend sehingga siapa pun bisa mencurinya lewat View Source browser.',
          industryFix: 'Jangan pernah menaruh kunci rahasia apa pun di folder frontend. Semua komunikasi yang butuh kunci rahasia wajib lewat endpoint backend.'
        }
      ]
    },
    {
      id: 'p0-m5',
      code: '0.5',
      title: 'DOM Tree & Browser Events Dasar (Jembatan Penting Sebelum Masuk React)',
      summary:
        'Memahami bagaimana browser memodelkan halaman HTML sebagai pohon objek JavaScript, cara kerja Event Bubbling, e.preventDefault(), serta menangkap input keyboard & scanner kasir.',
      estimatedMinutes: 25,
      architectureBlueprint: {
        whatWeBuild:
          'Penangkap interaksi form scan barcode (`submit` + `event.preventDefault()`) dan pintasan keyboard kasir global (`F2`) di atas pohon DOM browser.',
        whyArchitecturally:
          'React berjalan di atas DOM asli browser. Tanpa memahami mengapa form HTML secara bawaan me-reload halaman dan bagaimana event merambat naik (Bubbling), developer sering kehilangan state keranjang atau memicu aksi ganda.',
        componentsNeeded: [
          {
            component: 'event.preventDefault() pada <form>',
            purpose: 'Mencegah browser me-refresh halaman ketika scanner barcode mengirim tombol Enter.',
          },
          {
            component: 'window keydown Listener (Tombol F2)',
            purpose: 'Memungkinkan kasir langsung memindahkan kursor ke kolom scan tanpa menyentuh mouse.',
          },
        ],
      },
      windowsPowerShellNote:
        'Pada sebagian besar laptop Windows, tombol F1–F12 dikunci ke fungsi kecerahan/volume layar secara bawaan. Jika menekan F2 belum memindahkan kursor ke kotak barcode, tekan kombinasi Fn + F2.',
      paragraphs: [
        'Sebelum melompat ke React di Fase 03, seorang engineer web wajib mengerti apa yang sebenarnya hidup di dalam browser: **DOM (Document Object Model)**. Ketika browser membaca file HTML, ia mengubah setiap tag (`<form>`, `<input>`, `<button>`) menjadi pohon objek JavaScript hidup di memori. Di JavaScript murni, kita mencari elemen dengan `document.querySelector("#barcode-input")`, membaca nilainya lewat `.value`, dan mendengarkan interaksi pengguna menggunakan `.addEventListener("keydown", handler)`.',
        'Dua perilaku bawaan browser yang paling sering mengejutkan pemula adalah **Default Browser Action** dan **Event Bubbling**. Pertama: saat tombol `<button type="submit">` di dalam `<form>` ditekan (atau user menekan `Enter`), perilaku bawaan browser kuno adalah **me-reload seluruh halaman web** dan mengosongkan semua data di layar! Itulah sebabnya baik di Vanilla JS maupun di React nanti, kita wajib memanggil **`event.preventDefault()`** di awal handler submit form. Kedua: saat Anda mengklik tombol "Hapus" yang berada di dalam kartu produk, event klik tersebut **merambat naik ke atas (Bubbling)** memicu klik pada kartu induknya kecuali dihentikan dengan `event.stopPropagation()` atau ditangani lewat pola *Event Delegation*.',
        'Di aplikasi kasir nyata seperti TokoKarsa POS, pemahaman Browser Events sangat vital: alat **Barcode Scanner USB** sebenarnya bekerja persis seperti keyboard super cepat yang mengetik kode angka SKU lalu mengakhirinya dengan tombol `Enter`! Selain itu, kasir profesional mengandalkan pintasan keyboard tingkat `window` (misalnya tombol `F2` untuk langsung fokus ke kolom cari barang, atau `Escape` untuk menutup modal pembayaran) yang dipasang lewat `window.addEventListener("keydown", ...)`.'
      ],
      analogy:
        'Bayangkan Event Bubbling seperti melempar batu ke dasar kolam: riaknya merambat naik dari elemen terdalam (`<button>`) ke pembungkusnya (`<div>`), lalu ke `<section>`, hingga mencapai permukaan (`document` dan `window`). Memahami arah rambatan ini membuat Anda tahu kapan harus menahan riaknya dan kapan justru memanfaatkannya.',
      table: {
        caption: '4 Event Browser Paling Penting dalam Aplikasi Kasir Web',
        headers: ['Nama Event', 'Kapan Terpicu', 'Properti Penting pada Objek Event', 'Kegunaan di TokoKarsa POS'],
        rows: [
          ['submit (pada <form>)', 'Klik tombol submit atau tekan Enter di input form', 'e.preventDefault()', 'Memproses tambah item/bayar via JS tanpa me-reload halaman'],
          ['keydown (pada window/input)', 'Tombol fisik keyboard atau scanner ditekan', 'e.key ("Enter", "Escape", "F2"), e.ctrlKey', 'Menangkap akhiran scan barcode & shortcut cepat kasir'],
          ['input / change', 'Isi teks pada <input> atau pilihan <select> berubah', 'e.target.value', 'Memfilter daftar produk secara instan saat kasir mengetik'],
          ['click', 'Klik mouse atau ketukan layar sentuh (touch)', 'e.target, e.currentTarget, e.stopPropagation()', 'Menambah kuantitas produk atau menghapus baris keranjang']
        ]
      },
      dissectedCode: {
        title: 'Bedah Penangkap Barcode Scanner & Shortcut Keyboard Kasir di Browser',
        language: 'ts',
        caption: 'Ilmu DOM murni ini tetap dipakai langsung di dalam useEffect React untuk mendukung perangkat keras kasir.',
        lines: [
          {
            code: 'const form = document.querySelector<HTMLFormElement>("#scan-form");\nconst input = document.querySelector<HTMLInputElement>("#sku-input");',
            syntaxFocus: 'document.querySelector<T> dengan Tipe DOM',
            explanation: 'Mengambil referensi objek elemen form dan kotak input dari pohon DOM menggunakan selektor ID CSS.',
            whyUsed: 'Generics <HTMLInputElement> memberi tahu TypeScript bahwa elemen tersebut memiliki properti .value dan metode .focus().'
          },
          {
            code: 'form?.addEventListener("submit", (event: SubmitEvent) => {',
            syntaxFocus: 'addEventListener("submit", ...)',
            explanation: 'Mendaftarkan fungsi pendengar yang otomatis jalan saat kasir menekan Enter setelah scan barcode.',
            whyUsed: 'Menangani klik tombol sekaligus tombol Enter keyboard dalam satu pintu standar.'
          },
          {
            code: '  event.preventDefault();',
            syntaxFocus: 'event.preventDefault() — Cegah Reload Halaman',
            explanation: 'Membatalkan aksi tradisional HTML yang me-refresh penuh tab browser saat form dikirim.',
            whyUsed: 'Tanpa baris ini, seluruh isi keranjang belanja di memori JavaScript langsung hilang ter-reset!'
          },
          {
            code: '  const sku = input?.value.trim().toUpperCase() ?? "";\n  if (sku) { addProductBySku(sku); input!.value = ""; }',
            syntaxFocus: 'Baca .value, Proses & Kosongkan Input',
            explanation: 'Mengambil kode SKU yang baru dipindai, memasukkannya ke keranjang, lalu langsung mengosongkan kotak untuk scan barang berikutnya.',
            whyUsed: 'Kasir bisa memindai 20 barang berturut-turut tanpa perlu menyentuh mouse sama sekali.'
          },
          {
            code: '});',
            syntaxFocus: 'Penutup Listener Form',
            explanation: 'Menyelesaikan pendaftaran event submit.',
            whyUsed: 'Selanjutnya tambahkan shortcut global F2 di tingkat window.'
          },
          {
            code: 'window.addEventListener("keydown", (event: KeyboardEvent) => {\n  if (event.key === "F2") { event.preventDefault(); input?.focus(); }\n});',
            syntaxFocus: 'Global Keyboard Shortcut (window keydown)',
            explanation: 'Mendengarkan tombol F2 di mana pun posisi kursor saat itu, lalu langsung memindahkan fokus kursor ke kotak input barcode.',
            whyUsed: 'Pola UX wajib aplikasi kasir & dashboard operasional cepat.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Lupa event.preventDefault() pada handler onSubmit form',
          mistake: 'Menulis fungsi submit async ke API tetapi lupa memanggil event.preventDefault(), sehingga browser keburu me-reload halaman dan membatalkan request fetch() di tengah jalan!',
          industryFix: 'Jadikan event.preventDefault() baris pertama di setiap fungsi handler submit form, baik di Vanilla JS maupun React.'
        }
      ]
    },
    {
      id: 'p0-m6',
      code: '0.6',
      title: 'Menjalankan 3 Proses Lokal Serentak & Membaca Error DevTools / Terminal',
      summary:
        'Cara mengelola tiga komponen aplikasi yang hidup bersamaan di laptop (Postgres, Express, Vite) dan keterampilan membaca log error seperti detektif.',
      estimatedMinutes: 24,
      includeSimulator: true,
      architectureBlueprint: {
        whatWeBuild:
          'Orkestrasi 3 mesin lokal yang berjalan serentak (PostgreSQL `:5432`, Express `:4000`, Vite `:3000`) beserta kebiasaan diagnosa 3 Jendela Bukti (Console, Network, Terminal Server).',
        whyArchitecturally:
          'Aplikasi full-stack terdiri dari tiga proses independen. Mengetahui proses mana yang sedang mengunci tab terminal dan ke jendela mana harus melihat saat terjadi error 500 vs CORS vs Blank Screen memangkas waktu debugging dari berjam-jam menjadi hitungan detik.',
        componentsNeeded: [
          {
            component: '3 Tab Terminal / Skrip concurrently',
            purpose: 'Menjaga server backend dan frontend tetap menyala berdampingan sambil menyisakan 1 tab bebas untuk perintah Git.',
          },
          {
            component: 'DevTools Console & Network + Log Server',
            purpose: 'Tiga sumber bukti akurat untuk melacak bug UI, kegagalan request HTTP, maupun error query SQL.',
          },
        ],
      },
      windowsPowerShellNote:
        'Jangan mengetik "npm run dev" dua kali untuk folder client/ yang sama di dua tab terminal berbeda—Vite 8 akan menolaknya dengan pesan "Plugin: vite:command-lock (Found another Vite dev process)". Cukup biarkan 1 tab menjaga Vite, 1 tab menjaga Express, dan 1 tab bebas untuk mengetik git commit.',
      paragraphs: [
        'Saat merakit aplikasi web full-stack di laptop, ingatlah bahwa Anda sedang menjalankan **3 mesin terpisah yang harus sama-sama hidup**: (1) Mesin Database **PostgreSQL di port `5432`** (hidup di latar belakang lewat servis Windows atau Docker), (2) Tab Terminal 1 menjalankan **Backend Express di port `4000`** (masuk dulu dengan `cd server`, Enter, lalu `npm run dev`), dan (3) Tab Terminal 2 menjalankan **Frontend Vite di port `3000`** (masuk dengan `cd client`, Enter, lalu `npm run dev`). Jika salah satu dari ketiganya mati, aplikasi tidak akan berfungsi utuh!',
        'Agar tidak pusing membuka banyak tab terminal manual, Anda juga bisa membuat `package.json` kecil di akar folder `tokokarsa-pos/` menggunakan paket dev `concurrently` sehingga satu perintah `npm run dev` otomatis menyalakan server `:4000` dan client `:3000` berdampingan dengan label warna berbeda (`[SERVER]` biru, `[CLIENT]` hijau).',
        'Terakhir, jangan pernah takut melihat teks error merah! Teks error adalah sahabat terbaik yang menunjukkan lokasi masalah secara gratis. Gunakan aturan **3 Jendela Bukti**: jika layar putih/UI aneh, buka **Browser DevTools -> Console** (`F12`); jika klik tombol gagal menyimpan data, buka **DevTools -> Network** (klik baris merahnya, baca Status Code `400/401/404/500` dan tab *Response*); jika statusnya `500` atau `ERR_CONNECTION_REFUSED`, langsung lihat **Terminal Backend** karena stack trace baris file yang rusak tercetak jelas di sana!'
      ],
      table: {
        caption: 'Peta 3 Jendela Bukti Saat Aplikasi Lokal Tidak Jalan',
        headers: ['Gejala di Laptop', 'Jendela yang Harus Dibuka', 'Apa yang Dicari'],
        rows: [
          ['Layar browser putih polos (blank)', 'DevTools -> Console (F12)', 'Uncaught TypeError / ReferenceError beserta nama file .tsx & nomor baris'],
          ['Tombol diklik tapi data tidak tersimpan', 'DevTools -> Network (Filter: Fetch/XHR)', 'Apakah request terkirim? Apa warna & angka Status Code-nya? Apa isi JSON Response-nya?'],
          ['Network menampilkan Status 500', 'Terminal tempat server Express berjalan', 'Stack trace error Node.js / pesan error kode SQL dari PostgreSQL']
        ]
      },
      dissectedCode: {
        title: 'Bedah Skrip Root package.json Pengendali Full-Stack Sekali Ketik',
        language: 'json',
        caption: 'Simpan di tokokarsa-pos/package.json agar seluruh ekosistem lokal menyala rapi lewat perintah tunggal.',
        lines: [
          {
            code: '{\n  "name": "tokokarsa-pos-workspace",\n  "private": true,',
            syntaxFocus: 'Root Orchestrator package.json',
            explanation: 'File pengatur di akar proyek untuk menjalankan skrip lintas folder client/ dan server/.',
            whyUsed: 'Membuat pengalaman kerja di laptop sangat ringkas tanpa bolak-balik cd ke banyak folder.'
          },
          {
            code: '  "scripts": {\n    "db:up": "docker compose up -d",',
            syntaxFocus: 'Skrip penghidup PostgreSQL lokal',
            explanation: 'Menyalakan kontainer PostgreSQL 16 di latar belakang (-d / detached).',
            whyUsed: 'Cukup dijalankan sekali saat laptop baru menyala.'
          },
          {
            code: '    "db:migrate": "npm --prefix server run db:migrate",',
            syntaxFocus: 'Flag --prefix server',
            explanation: 'Menyuruh npm menjalankan skrip migrasi database yang berada di dalam subfolder server/.',
            whyUsed: 'Menjalankan pembaruan tabel SQL langsung dari akar proyek.'
          },
          {
            code: '    "dev": "concurrently -n SERVER,CLIENT -c cyan,green \\"npm --prefix server run dev\\" \\"npm --prefix client run dev\\""\n  }',
            syntaxFocus: 'concurrently Menjalankan Backend + Frontend Serentak',
            explanation: 'Menghidupkan Express (:4000) dan Vite (:3000) bersamaan dalam satu jendela terminal dengan awalan log [SERVER] dan [CLIENT].',
            whyUsed: 'Anda langsung melihat log request masuk di server detik itu juga saat mengklik tombol di browser!'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Mengubah kode lalu bingung kenapa tampilan tidak berubah padahal server mati di terminal',
          mistake: 'Tidak menyadari terminal Vite atau Express berhenti karena syntax error atau port bentrok (`EADDRINUSE`), sehingga browser masih menampilkan sisa halaman lama.',
          industryFix: 'Biasakan melirik terminal setiap kali selesai menyimpan perubahan besar untuk memastikan proses watch tetap hijau dan bebas error kompilasi.'
        }
      ]
    }
  ],
  challenge: {
    title: 'Lengkapi Konfigurasi Koneksi Lokal: CORS, Pool DB & Penangkap Form Barcode',
    fileName: 'local-bootstrap.ts',
    language: 'ts',
    context:
      'Lengkapi 5 bagian kosong pada potongan kode penghubung proyek lokal TokoKarsa ini agar variabel .env termuat, CORS mengizinkan cookie dari port 3000, pool PostgreSQL terhubung, dan form barcode tidak me-reload halaman.',
    lines: [
      {
        lineNumber: 1,
        parts: [
          { type: 'text', value: 'import "' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: '";' }
        ]
      },
      {
        lineNumber: 2,
        parts: [
          { type: 'text', value: 'app.use(cors({ origin: "http://localhost:' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: '", ' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: ': true }));' }
        ]
      },
      {
        lineNumber: 3,
        parts: [
          { type: 'text', value: 'const pool = new Pool({ connectionString: process.env.' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: ' });' }
        ]
      },
      {
        lineNumber: 4,
        parts: [
          { type: 'text', value: 'scanForm.addEventListener("submit", (e) => { e.' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: '(); });' }
        ]
      }
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'modul env',
        acceptedAnswers: ['dotenv/config'],
        hint: 'Impor satu baris dari paket dotenv yang langsung memuat file .env otomatis.',
        widthCh: 15
      },
      b2: {
        id: 'b2',
        placeholder: 'port',
        acceptedAnswers: ['3000'],
        hint: 'Nomor port tempat frontend Vite TokoKarsa berjalan di laptop.',
        widthCh: 7
      },
      b3: {
        id: 'b3',
        placeholder: 'opsi cookie',
        acceptedAnswers: ['credentials'],
        hint: 'Properti konfigurasi CORS agar Cookie sesi HttpOnly diizinkan lewat lintas port.',
        widthCh: 13
      },
      b4: {
        id: 'b4',
        placeholder: 'NAMA_ENV',
        acceptedAnswers: ['DATABASE_URL'],
        hint: 'Nama variabel lingkungan standar untuk connection string PostgreSQL.',
        widthCh: 14
      },
      b5: {
        id: 'b5',
        placeholder: 'cegah reload',
        acceptedAnswers: ['preventDefault'],
        hint: 'Metode objek Event untuk menghentikan refresh halaman bawaan form HTML.',
        widthCh: 16
      }
    },
    expectedOutput: [
      '✓ server/.env berhasil dimuat ke process.env sebelum inisialisasi Pool',
      '✓ CORS mengizinkan origin http://localhost:3000 beserta pengiriman credentials',
      '✓ PostgreSQL Pool terhubung ke localhost:5432/tokokarsa_dev',
      '✓ Submit form barcode diproses mulus oleh JavaScript tanpa reload halaman!'
    ]
  },
  scratchMission: {
    title: 'Rakit Titik Masuk Server Lokal Express + Cek Koneksi PostgreSQL dari Nol',
    milestoneName: 'Milestone Fase 00 · Jembatan Server Lokal & Ping Database',
    scenario:
      'Sebelum membangun fitur kasir, buatlah file server pertama Anda (server/src/index.ts) yang memuat .env, memeriksa keberadaan DATABASE_URL secara fail-fast, memasang middleware cors() untuk http://localhost:3000 dan express.json(), serta menyediakan endpoint GET /api/health yang mengetes SELECT 1 ke PostgreSQL lokal.',
    fileName: 'server/src/index.ts',
    requirements: [
      'Memuat dotenv/config dan melempar Error bila process.env.DATABASE_URL kosong',
      'Menginisialisasi Express dengan express.json() dan cors({ origin: "http://localhost:3000", credentials: true })',
      'Membuat pg Pool memakai process.env.DATABASE_URL',
      'Menyediakan rute GET /api/health yang memanggil await pool.query("SELECT 1") dan membalas JSON 200 / 503'
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Muat .env & Pasang Guard Fail-Fast DATABASE_URL',
        instruction:
          'Impor "dotenv/config", express, cors, dan Pool dari "pg". Tambahkan pengecekan if (!process.env.DATABASE_URL) yang melempar new Error(...) agar salah konfigurasi langsung ketahuan.',
        whyItMatters:
          'Mencegah server menyala dalam kondisi pincang tanpa alamat database yang valid.',
        syntaxTip: `import "dotenv/config";\nimport express from "express";\nimport cors from "cors";\nimport { Pool } from "pg";\n\nif (!process.env.DATABASE_URL) {\n  throw new Error("DATABASE_URL wajib diisi di server/.env");\n}`,
        ruleIds: ['r1', 'r2']
      },
      {
        stepNumber: 2,
        title: 'Siapkan Pool PostgreSQL, Middleware CORS & JSON Parser',
        instruction:
          'Buat instance Pool dengan connectionString: process.env.DATABASE_URL, buat app = express(), lalu pasang cors({ origin: "http://localhost:3000", credentials: true }) dan express.json().',
        whyItMatters:
          'Membuka jembatan resmi antara React di port 3000, Express di port 4000, dan PostgreSQL di port 5432.',
        syntaxTip: `const pool = new Pool({ connectionString: process.env.DATABASE_URL });\nconst app = express();\napp.use(cors({ origin: "http://localhost:3000", credentials: true }));\napp.use(express.json());`,
        ruleIds: ['r3', 'r4']
      },
      {
        stepNumber: 3,
        title: 'Buat Endpoint GET /api/health & Nyalakan Port 4000',
        instruction:
          'Tambahkan app.get("/api/health", async (_req, res) => { ... }) yang menjalankan await pool.query("SELECT 1") di dalam try/catch (balas 200 jika sukses, 503 jika gagal), lalu jalankan app.listen(4000).',
        whyItMatters:
          'Endpoint ini menjadi alat tes instan di browser untuk membuktikan ketiga komponen lokal sudah tersambung utuh.',
        syntaxTip: `app.get("/api/health", async (_req, res) => {\n  try {\n    await pool.query("SELECT 1");\n    return res.status(200).json({ status: "ok", db: "connected" });\n  } catch {\n    return res.status(503).json({ status: "error", db: "disconnected" });\n  }\n});\n\napp.listen(4000, () => console.log("Server siap di http://localhost:4000"));`,
        ruleIds: ['r5']
      }
    ],
    starterCode: `// Rakit server pertama TokoKarsa POS di laptop Anda (server/src/index.ts)\nimport "dotenv/config";\n\n// Lengkapi inisialisasi Pool, CORS port 3000, dan GET /api/health di bawah ini:\n`,
    solutionCode: `import "dotenv/config";
import express from "express";
import cors from "cors";
import { Pool } from "pg";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL wajib diisi di server/.env");
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const app = express();

app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());

app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    return res.status(200).json({ status: "ok", db: "connected" });
  } catch {
    return res.status(503).json({ status: "error", db: "disconnected" });
  }
});

app.listen(4000, () => {
  console.log("Server TokoKarsa berjalan di http://localhost:4000");
});`,
    rules: [
      { id: 'r1', label: 'Memuat konfigurasi .env dengan dotenv/config', anyPatterns: ['dotenv/config', 'dotenv.config'] },
      { id: 'r2', label: 'Memeriksa keberadaan process.env.DATABASE_URL (Fail-Fast)', anyPatterns: ['process.env.database_url'] },
      { id: 'r3', label: 'Mengonfigurasi middleware cors() untuk localhost:3000 & credentials', anyPatterns: ['localhost:3000', 'credentials: true'] },
      { id: 'r4', label: 'Membuat koneksi Pool PostgreSQL & parser express.json()', anyPatterns: ['new pool(', 'express.json('] },
      { id: 'r5', label: 'Menyediakan rute /api/health dengan ping SELECT 1 & status 200/503', anyPatterns: ['/api/health', 'select 1'] }
    ],
    expectedOutput: [
      '✓ Server Express menyala bersih di http://localhost:4000',
      '✓ Ping SELECT 1 ke PostgreSQL localhost:5432 berhasil (200 OK)',
      '✓ Frontend React di http://localhost:3000 diizinkan memanggil API tanpa error CORS!'
    ]
  },
  quiz: [
    {
      id: 'p0-q1',
      question:
        'Mengapa folder node_modules/ dan file .env TIDAK BOLEH dimasukkan ke dalam repositori Git?',
      options: [
        'Karena Git tidak mendukung file teks dan folder bersarang',
        'node_modules/ sangat besar & selalu bisa diinstal ulang dari package-lock.json, sedangkan .env menyimpan kredensial rahasia lokal/server yang berbahaya jika bocor',
        'Karena keberadaan node_modules/ membuat TypeScript berhenti bekerja',
        'Agar aplikasi tidak membutuhkan package.json lagi di server produksi'
      ],
      correctIndex: 1,
      explanation:
        'package.json + package-lock.json sudah cukup untuk merekonstruksi node_modules secara identik lewat npm install/npm ci, sementara .env berisi rahasia (password DB, kunci API) yang wajib dijaga keluar dari riwayat Git menggunakan .gitignore.'
    },
    {
      id: 'p0-q2',
      question:
        'Saat menjalankan server Express lokal, terminal mencetak error: "connect ECONNREFUSED 127.0.0.1:5432". Apa arti paling akurat dari pesan tersebut?',
      options: [
        'Kode React di browser salah memanggil alamat port Vite',
        'Query SQL memiliki kesalahan penulisan kata kunci SELECT',
        'Mesin PostgreSQL di laptop belum menyala (atau tidak mendengarkan di port 5432) sehingga koneksi TCP ditolak',
        'Browser memblokir request karena kebijakan CORS'
      ],
      correctIndex: 2,
      explanation:
        '127.0.0.1:5432 adalah alamat localhost dan port default PostgreSQL. ECONNREFUSED berarti tidak ada layanan database aktif yang menerima koneksi di port tersebut (misal kontainer Docker belum dinyalakan).'
    },
    {
      id: 'p0-q3',
      question:
        'Aplikasi React berjalan di http://localhost:3000 dan memanggil fetch("http://localhost:4000/api/products", { credentials: "include" }). Konfigurasi CORS Express mana yang BENAR?',
      options: [
        'app.use(cors({ origin: "*", credentials: true }))',
        'app.use(cors({ origin: "http://localhost:3000", credentials: true }))',
        'Memasang ekstensi Chrome Disable-CORS di laptop kasir',
        'Menghapus protokol http:// pada pemanggilan fetch'
      ],
      correctIndex: 1,
      explanation:
        'Standar keamanan browser melarang keras penggunaan wildcard "*" ketika credentials: true aktif. Server wajib menyebutkan origin eksplisit yang dipercaya ("http://localhost:3000").'
    },
    {
      id: 'p0-q4',
      question:
        'Apa bahaya fatal jika seseorang menulis VITE_DATABASE_URL="postgresql://admin:rahasia123@db.toko.id:5432/prod" di file .env proyek frontend Vite?',
      options: [
        'Vite otomatis mengenkripsi variabel tersebut sehingga aman dipakai di browser',
        'Semua variabel berawalan VITE_ disisipkan mentah ke dalam file JavaScript publik yang diunduh browser, sehingga siapa pun dapat mencuri password database produksi',
        'PostgreSQL akan otomatis mengganti password setiap 5 menit',
        'Tidak ada bahaya selama website menggunakan protokol HTTPS'
      ],
      correctIndex: 1,
      explanation:
        'Awalan VITE_ berarti "ekspos variabel ini ke bundel publik browser". Rahasia database, API secret, dan kunci JWT hanya boleh hidup di .env milik server backend.'
    },
    {
      id: 'p0-q5',
      question:
        'Di dalam docker-compose.yml PostgreSQL lokal, mengapa bagian volumes (pgdata:/var/lib/postgresql/data) wajib dipasang?',
      options: [
        'Agar port 5432 bisa berubah otomatis setiap kali laptop direstart',
        'Agar seluruh tabel dan data uji transaksi tetap tersimpan aman di disk meskipun kontainer dimatikan atau dibuat ulang',
        'Untuk mempercepat kompilasi Tailwind CSS di browser',
        'Karena Docker menolak menyala tanpa minimal 3 volume'
      ],
      correctIndex: 1,
      explanation:
        'Tanpa volume persisten, penyimpanan internal kontainer bersifat sementara dan akan lenyap saat kontainer dihapus (docker compose down).'
    },
    {
      id: 'p0-q6',
      question:
        'Ketika kasir memindai barang dengan Barcode Scanner USB di dalam elemen <form>, halaman web tiba-tiba me-refresh sendiri dan keranjang kembali kosong. Apa penyebabnya?',
      options: [
        'Barcode scanner merusak memori RAM browser',
        'Barcode scanner mengirimkan tombol Enter yang memicu submit form HTML bawaan karena handler lupa memanggil event.preventDefault()',
        'CSS Flexbox tidak kompatibel dengan elemen <form>',
        'Port 3000 bentrok dengan port USB scanner'
      ],
      correctIndex: 1,
      explanation:
        'Scanner barcode beraksi seperti keyboard yang diakhiri tombol Enter. Di dalam <form>, tombol Enter memicu event submit yang secara default me-reload halaman kecuali dicegah dengan event.preventDefault().'
    },
    {
      id: 'p0-q7',
      question:
        'Anda mengklik tombol "Simpan Produk" di React, lalu di tab Network DevTools terlihat baris merah "POST /api/products" dengan status 500 Internal Server Error. Ke mana Anda harus melihat langkah berikutnya?',
      options: [
        'Mengganti warna tombol di file index.css',
        'Melihat jendela terminal tempat proses server Express berjalan untuk membaca stack trace error backend/PostgreSQL yang sebenarnya',
        'Menghapus folder node_modules di folder client setiap kali ada error 500',
        'Mengganti browser dari Chrome ke Firefox'
      ],
      correctIndex: 1,
      explanation:
        'Status 5xx berarti kegagalan terjadi di sisi server backend. Demi keamanan, detail stack trace tidak dikirim penuh ke browser melainkan dicetak di log terminal server.'
    },
    {
      id: 'p0-q8',
      question:
        'Apa keuntungan mengaktifkan konfigurasi server.proxy untuk "/api" -> "http://localhost:4000" di dalam client/vite.config.ts?',
      options: [
        'Membuat kode React bisa menjalankan query SQL tanpa server Express',
        'Kode frontend cukup memanggil path relatif fetch("/api/products") dalam satu origin yang sama dengan halaman web, meniru arsitektur Reverse Proxy produksi',
        'Menghapus kebutuhan menjalankan server Express di port 4000',
        'Mengubah database PostgreSQL menjadi localStorage otomatis'
      ],
      correctIndex: 1,
      explanation:
        'Dengan Vite proxy, browser berbicara ke localhost:3000/api dan Vite meneruskannya ke localhost:4000/api di belakang layar, menghilangkan kerumitan hardcode URL localhost di komponen UI.'
    }
  ]
};
