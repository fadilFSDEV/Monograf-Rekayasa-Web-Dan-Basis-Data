import type { HandsOnLab, PhaseId } from '../types';

export const HANDS_ON_LABS: Partial<Record<PhaseId, HandsOnLab>> = {
  // ============================================================================
  // FASE 00 — ORIENTASI, KOMPUTER & ALAT KERJA (PROYEK MINI belajar-web/)
  // ============================================================================
  0: {
    title: 'Siapkan VS Code, Node.js LTS & Bangun Folder belajar-web/ lewat Terminal',
    subtitle:
      'Praktik pertama di laptop: pasang VS Code dan Node.js LTS, atur File Explorer Windows, buat folder belajar-web/ lewat PowerShell, dan coba membaca pesan error.',
    projectFolderStatus:
      'Tahap 00 · Persiapan Alat Kerja & Proyek Mini Folder belajar-web/ (belum menulis kode web)',
    folderTree: `belajar-web/
├── catatan/
│   └── rencana-belajar.txt   # Catatan target belajar pertamamu
├── gambar/                   # Wadah aset gambar untuk latihan Fase 02+
└── latihan/                  # Wadah file percobaan HTML/CSS/JS nanti`,
    prerequisites: [
      'Laptop Windows 10/11 (atau macOS/Linux) dengan koneksi internet untuk mengunduh VS Code dan Node.js LTS',
      'Ruang kosong penyimpanan minimal 1 GB dan akses memasang aplikasi',
    ],
    steps: [
      {
        id: 'f00-lab-1',
        title: 'Instal VS Code & Node.js LTS, lalu Verifikasi di Terminal',
        goal: 'Memasang VS Code dari code.visualstudio.com dan Node.js versi LTS dari nodejs.org, lalu memastikan keduanya terbaca oleh terminal (termasuk node -v sebagai syarat sebelum Fase 05).',
        whyArchitecturally:
          'Memverifikasi alat kerja sejak Fase 00 mencegah hambatan teknis mendadak saat mulai menulis halaman HTML di Fase 02 maupun proyek mini Kasir Console Node.js di Fase 05.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell Baru) - Verifikasi Node.js LTS, npm & VS Code',
            shellType: 'powershell',
            command: `node -v
npm.cmd -v
code -v`,
            warningNote:
              'Unduh dan pasang dulu: (1) VS Code dari code.visualstudio.com (centang "Add to PATH" dan "Add Open with Code"), dan (2) Node.js versi LTS dari nodejs.org. Setelah selesai, TUTUP semua jendela PowerShell lama lalu buka yang baru sebelum mengetik perintah di atas.',
            breakdowns: [
              {
                command: 'node -v',
                meaning: 'Mengecek apakah Node.js LTS sudah terpasang (akan mencetak v20.x atau v22.x).',
              },
              {
                command: 'npm.cmd -v',
                meaning: 'Mengecek versi pengelola paket npm secara aman di Windows PowerShell tanpa terkena blokir npm.ps1.',
              },
              {
                command: 'code -v',
                meaning: 'Memastikan VS Code dikenali oleh terminal (opsi Add to PATH berhasil aktif).',
              },
            ],
          },
        ],
        alternativeTerminal: {
          primaryLabel: 'Windows PowerShell',
          secondaryLabel: 'macOS / Linux',
          command: `node -v
npm -v
code -v`,
          breakdowns: [
            {
              command: 'npm -v',
              meaning: 'Di macOS dan Linux tidak ada blokir ExecutionPolicy sehingga npm -v langsung berjalan.',
            },
          ],
        },
        practicalTips: [
          'Jika muncul pesan "node is not recognized", kemungkinan besar jendela terminal dibuka sebelum instalasi Node.js selesai. Tutup lalu buka ulang terminal (atau restart laptop bila perlu).',
          'Nomor versi yang tampil tidak harus sama persis; selama diawali huruf v (contoh v22.14.0) dan bukan teks merah error, instalasi sudah berhasil.',
        ],
        verification:
          'Ketiga perintah mencetak nomor versi tanpa pesan merah (node -v menampilkan v20/v22 LTS, npm.cmd -v menampilkan angka versi, dan code -v menampilkan versi VS Code).',
      },
      {
        id: 'f00-lab-2',
        title: 'Atur VS Code (Ekstensi Wajib & Format on Save) serta Ekstensi File Windows',
        goal: 'Memasang 3 ekstensi pemula (Prettier, Live Server, ESLint), mengaktifkan Format on Save, dan menampilkan ekstensi asli file di Windows File Explorer.',
        whyArchitecturally:
          'Menyalakan "File name extensions" melindungi pemula dari ekstensi ganda tersembunyi (kasir.js.txt), sedangkan Format on Save membuat setiap file rapi otomatis sejak hari pertama.',
        terminalBlocks: [
          {
            label: 'Blok 1 (Opsional PowerShell) - Pasang 3 Ekstensi Wajib via Perintah',
            shellType: 'powershell',
            command: `code --install-extension esbenp.prettier-vscode
code --install-extension ritwickdey.LiveServer
code --install-extension dbaeumer.vscode-eslint`,
            warningNote:
              'Kamu juga boleh memasangnya manual lewat panel Extensions di VS Code (tekan Ctrl + Shift + X lalu ketik Prettier, Live Server, dan ESLint). Setelah itu buka Settings (Ctrl + ,), atur "Default Formatter" ke "Prettier - Code formatter", lalu cari "Format On Save" dan centang kotaknya.',
            breakdowns: [
              {
                command: 'esbenp.prettier-vscode',
                meaning: 'Ekstensi Prettier untuk merapikan format kode otomatis.',
              },
              {
                command: 'ritwickdey.LiveServer',
                meaning: 'Ekstensi Live Server untuk pratinjau halaman HTML (dipakai mulai Fase 02).',
              },
              {
                command: 'dbaeumer.vscode-eslint',
                meaning: 'Ekstensi ESLint untuk membantu menandai potensi salah penulisan kode.',
              },
            ],
          },
        ],
        practicalTips: [
          'Di Windows 10 File Explorer: buka tab View lalu centang "File name extensions". Di Windows 11: klik menu View -> Show -> centang "File name extensions".',
          'Pastikan juga kamu tahu cara membuka terminal bawaan VS Code dengan menekan Ctrl + ` (tombol di bawah Esc, sebelah kiri angka 1).',
        ],
        verification:
          'Tiga ekstensi (Prettier, Live Server, ESLint) terpasang di panel Extensions VS Code, Format On Save tercentang, dan ekstensi seperti .txt/.png terlihat jelas di File Explorer.',
      },
      {
        id: 'f00-lab-3',
        title: 'Bangun Proyek Mini Folder belajar-web/ Sepenuhnya lewat Terminal',
        goal: 'Membuat folder induk belajar-web beserta 3 subfolder rapi (catatan, latihan, gambar) hanya memakai perintah terminal baris demi baris tanpa mouse dan tanpa &&.',
        whyArchitecturally:
          'Latihan navigasi dasar (pwd, mkdir, cd, dir, cd ..) membuat kamu terbiasa memakai terminal sebelum masuk ke server maupun Git nanti.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) - Ketik Satu Baris per Enter',
            shellType: 'powershell',
            command: `pwd
mkdir belajar-web
cd belajar-web
mkdir catatan
mkdir latihan
mkdir gambar
dir
cd ..
cd belajar-web`,
            warningNote:
              'Jangan menyalin sekaligus lalu digabung dengan && karena PowerShell 5.1 bawaan Windows menolaknya. Ketik atau jalankan satu per satu.',
            breakdowns: [
              {
                command: 'pwd',
                meaning: 'Memeriksa posisi awal folder agar kamu tahu di mana belajar-web/ akan dibuat.',
              },
              {
                command: 'mkdir belajar-web',
                meaning: 'Membuat folder induk belajar-web.',
              },
              {
                command: 'cd belajar-web',
                meaning: 'Masuk ke dalam folder belajar-web.',
              },
              {
                command: 'mkdir catatan / latihan / gambar',
                meaning: 'Membuat tiga subfolder rapi masing-masing pada satu perintah terpisah.',
              },
              {
                command: 'dir',
                meaning: 'Memverifikasi ketiga subfolder sudah muncul di dalam belajar-web.',
              },
              {
                command: 'cd ..',
                meaning: 'Berlatih naik satu tingkat kembali ke folder induk.',
              },
              {
                command: 'cd belajar-web',
                meaning: 'Masuk kembali ke belajar-web (coba ketik "cd bel" lalu tekan tombol Tab!).',
              },
            ],
          },
        ],
        practicalTips: [
          'Saat kembali masuk di baris terakhir, coba ketik "cd bel" lalu tekan tombol Tab supaya terminal melengkapi namanya otomatis.',
        ],
        verification:
          'Perintah dir menampilkan tepat 3 subfolder: catatan, gambar, dan latihan di dalam belajar-web/.',
      },
      {
        id: 'f00-lab-4',
        title: 'Buka di VS Code, Buat Catatan Belajar & Latih Membaca 1 Error Terminal',
        goal: 'Membuka belajar-web/ di VS Code lewat perintah code ., membuat satu file catatan tanpa ekstensi ganda, dan mencoba satu error ringan di terminal.',
        whyArchitecturally:
          'Mencoba langsung error Cannot find path membuat kamu tahu cara membacanya saat bertemu error serupa di proyek berikutnya.',
        fileSnippets: [
          {
            filePath: 'belajar-web/catatan/rencana-belajar.txt',
            language: 'text',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Setelah perintah code . membuka folder belajar-web di VS Code, buat file baru rencana-belajar.txt di dalam folder catatan/, salin teks di bawah (boleh ubah sesuai targetmu), lalu simpan dengan Ctrl + S.',
            code: `Rencana Belajar Web TokoKarsa POS
=================================
Target harian : 1 jam belajar + praktik sendiri
Status alat   : VS Code & Node.js LTS sudah terpasang
Langkah lanjut: Masuk Fase 01 (Cara Kerja Internet & Browser)`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) - Buka Folder di VS Code',
            shellType: 'powershell',
            command: `code .`,
            breakdowns: [
              {
                command: 'code .',
                meaning: 'Membuka folder aktif (belajar-web/) langsung di dalam jendela VS Code.',
              },
            ],
          },
          {
            label: 'Blok 2 (PowerShell) - Latihan Membaca 1 Pesan Error Aman',
            shellType: 'powershell',
            command: `cd folder-khayalan
dir`,
            warningNote:
              'Perintah cd folder-khayalan memang akan memunculkan pesan merah "Cannot find path ... because it does not exist". Tidak ada yang rusak, cukup baca kalimat intinya lalu ketik dir untuk melihat folder yang tersedia.',
            breakdowns: [
              {
                command: 'cd folder-khayalan',
                meaning: 'Memicu error PathNotFound untuk latihan membaca pesan merah di terminal.',
              },
              {
                command: 'dir',
                meaning: 'Langkah pemeriksaan pertama untuk melihat nama subfolder yang benar-benar tersedia.',
              },
            ],
          },
        ],
        verification:
          'File belajar-web/catatan/rencana-belajar.txt tersimpan rapi (tidak ada titik putih di tab VS Code, dan ekstensinya .txt bukan .txt.txt), serta kamu bisa menjelaskan arti pesan Cannot find path dengan kata-katamu sendiri.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: "node : The term 'node' is not recognized",
        cause: 'Node.js LTS belum terpasang atau terminal masih memakai jendela lama sebelum instalasi selesai.',
        fix: 'Pasang Node.js versi LTS dari nodejs.org, tutup semua jendela PowerShell dan VS Code, lalu buka kembali dan ketik node -v.',
      },
      {
        errorSignature: 'npm.ps1 cannot be loaded because running scripts is disabled',
        cause: 'Aturan keamanan bawaan Windows PowerShell (ExecutionPolicy) memblokir skrip .ps1.',
        fix: 'Gunakan npm.cmd -v (atau npm.cmd run dev saat di proyek web nanti). Cara ini 100% aman tanpa mengubah kebijakan keamanan Windows.',
      },
      {
        errorSignature: "The token '&&' is not a valid statement separator",
        cause: 'Menggabungkan dua perintah memakai && di Windows PowerShell 5.1 bawaan.',
        fix: 'Pisahkan menjadi baris terpisah lalu tekan Enter satu per satu (contoh: mkdir belajar-web [Enter], lalu cd belajar-web [Enter]).',
      },
      {
        errorSignature: "code : The term 'code' is not recognized",
        cause: 'Opsi "Add to PATH" tidak tercentang saat memasang VS Code di Windows, atau VS Code belum dibuka ulang.',
        fix: 'Buka folder belajar-web secara manual lewat menu File -> Open Folder di VS Code, atau jalankan ulang installer VS Code dan pastikan "Add to PATH" dicentang.',
      },
    ],
  },
  // ============================================================================
  // FASE 01 — CARA KERJA INTERNET & BROWSER (INVESTIGASI DEVTOOLS)
  // ============================================================================
  1: {
    title: 'Investigasi 1 Situs Nyata di DevTools & Catat 5 Request Pertama',
    subtitle:
      'Proyek mini Fase 01: cek langsung pola Client-Server, URL, DNS, dan HTTP (200/404) pada situs nyata lewat DevTools (Elements, Console, Network), lalu catat minimal 5 request di belajar-web/.',
    projectFolderStatus:
      'Tahap 01 · Melanjutkan folder belajar-web/ dari Fase 00 (menambah file catatan investigasi DevTools)',
    folderTree: `belajar-web/
├── catatan/
│   ├── rencana-belajar.txt       # Dari Fase 00
│   └── investigasi-devtools.txt  # File baru proyek mini Fase 01
├── gambar/
└── latihan/`,
    prerequisites: [
      'Folder belajar-web/ dan VS Code sudah siap dari Fase 00',
      'Browser modern (Google Chrome, Microsoft Edge, atau Firefox) dan koneksi internet aktif',
    ],
    steps: [
      {
        id: 'f01-lab-1',
        title: 'Siapkan File Laporan investigasi-devtools.txt di belajar-web/',
        goal: 'Membuka folder belajar-web/ lewat terminal PowerShell dan menyiapkan file catatan baru di subfolder catatan/ untuk menampung hasil pengamatan DevTools.',
        whyArchitecturally:
          'Mencatat hasil pengamatan nyata (URL, request, tipe file, dan status code) melatih kebiasaan engineer mengumpulkan bukti objektif sebelum menebak penyebab error.',
        fileSnippets: [
          {
            filePath: 'belajar-web/catatan/investigasi-devtools.txt',
            language: 'text',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file investigasi-devtools.txt di dalam folder belajar-web/catatan/ lewat VS Code, tempel templat berikut, lalu simpan dengan Ctrl + S.',
            code: `Laporan Investigasi DevTools - Fase 01
======================================
URL target : https://developer.mozilla.org/id/
Protokol   : https://
Domain     : developer.mozilla.org
Path       : /id/

Catatan 5 Request (isi dari tab Network DevTools):
1. Nama: _________ | Method: GET | Tipe: document   | Status: ___
2. Nama: _________ | Method: GET | Tipe: stylesheet | Status: ___
3. Nama: _________ | Method: GET | Tipe: script     | Status: ___
4. Nama: _________ | Method: GET | Tipe: _________  | Status: ___
5. Nama: _________ | Method: GET | Tipe: _________  | Status: ___

Uji halaman tidak ada (status 404):
URL uji    : https://example.com/halaman-tidak-ada-123
Status     : ___`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) - Masuk ke belajar-web & Buka VS Code',
            shellType: 'powershell',
            command: `cd belajar-web
dir
code .`,
            warningNote:
              'Jalankan satu baris per Enter tanpa &&. Jika kamu menyimpan belajar-web di folder lain (misal Documents), masuk ke folder induknya terlebih dahulu.',
            breakdowns: [
              {
                command: 'cd belajar-web',
                meaning: 'Masuk ke folder proyek yang sudah dibuat pada Fase 00.',
              },
              {
                command: 'dir',
                meaning: 'Memastikan subfolder catatan, gambar, dan latihan ada di sana.',
              },
              {
                command: 'code .',
                meaning: 'Membuka folder aktif belajar-web/ di dalam jendela VS Code.',
              },
            ],
          },
        ],
        verification:
          'File belajar-web/catatan/investigasi-devtools.txt tersimpan rapi di VS Code (titik putih di tab hilang) dan ekstensinya .txt.',
      },
      {
        id: 'f01-lab-2',
        title: 'Buka Situs Nyata & Jelajahi Tab Elements serta Console',
        goal: 'Membuka situs dokumentasi resmi ramah pemula di browser, menyalakan DevTools, lalu mencoba tab Elements dan tab Console dengan aman.',
        whyArchitecturally:
          'Membiasakan tangan membuka DevTools sejak Fase 01 membuatmu tidak canggung saat mulai memeriksa HTML/CSS di Fase 02–04 maupun error JavaScript di Fase 05.',
        practicalTips: [
          'Buka https://developer.mozilla.org/id/ (atau web belajar ini) di Chrome atau Edge.',
          'Tekan F12 atau Ctrl + Shift + I (atau klik kanan pada halaman -> pilih Inspect) untuk membuka panel DevTools.',
          'Pada tab Elements (di Firefox bernama Inspector), klik ikon panah kecil di pojok kiri atas DevTools (Select an element), lalu arahkan ke judul utama halaman untuk melihat struktur HTML-nya.',
          'Pindah ke tab Console: amati apakah ada teks merah, lalu ketik 1 + 1 dan tekan Enter untuk melihat jawaban 2.',
        ],
        verification:
          'Kamu berhasil membuka DevTools, menyorot satu judul di tab Elements, dan melihat hasil angka 2 di tab Console.',
      },
      {
        id: 'f01-lab-3',
        title: 'Rekam & Catat 5 Request Nyata pada Tab Network',
        goal: 'Merekam lalu lintas HTTP nyata di tab Network DevTools dengan Disable cache aktif dan mencatat minimal 5 request beserta status code-nya.',
        whyArchitecturally:
          'Melihat langsung puluhan baris request dari satu alamat URL membuktikan konsep bahwa browser memuat dokumen HTML terlebih dahulu lalu mengambil file CSS, JS, dan gambar.',
        practicalTips: [
          'Klik tab Network di panel DevTools, lalu centang kotak "Disable cache" di baris atas agar browser tidak memakai salinan lama.',
          'Tekan Ctrl + R atau F5 untuk memuat ulang halaman sambil merekam request.',
          'Klik salah satu baris untuk melihat panel detail di kanan: pastikan kamu melihat "Request Method: GET" dan "Status Code: 200" (atau 2xx lainnya).',
          'Pilih 5 baris berbeda (usahakan mencakup document, stylesheet, script, dan satu gambar/font/png), lalu salin nama file, tipe, dan angka statusnya ke investigasi-devtools.txt.',
        ],
        verification:
          'File investigasi-devtools.txt sudah berisi catatan 5 request nyata lengkap dengan Method, Tipe file, dan Status Code (seperti 200).',
      },
      {
        id: 'f01-lab-4',
        title: 'Buktikan Sendiri Status 404 & Coba 1 Pengecekan HTTP di Terminal',
        goal: 'Melihat langsung status 404 pada halaman yang tidak tersedia di tab Network, lalu mencoba perintah curl.exe -I di PowerShell untuk melihat status 200 tanpa browser.',
        whyArchitecturally:
          'Membedakan respons 200 dan 404 secara langsung di DevTools serta terminal menanamkan pemahaman nyata bahwa HTTP bukan sesuatu yang abstrak.',
        terminalBlocks: [
          {
            label: 'Blok 1 (Opsional PowerShell) - Lihat Header & Status 200 dari Terminal',
            shellType: 'powershell',
            command: `curl.exe -I https://example.com`,
            warningNote:
              'Di Windows PowerShell wajib ditulis curl.exe (pakai .exe) agar memakai alat asli dan tidak tertukar dengan alias bawaan PowerShell. Pastikan koneksi internet aktif.',
            breakdowns: [
              {
                command: 'curl.exe',
                meaning: 'Alat baris perintah bawaan Windows 10/11 untuk mengirim permintaan HTTP langsung tanpa browser.',
              },
              {
                command: '-I',
                meaning: 'Meminta informasi header (label/catatan ringkas seperti metode, alamat, dan status di atas pesan HTTP) tanpa mencetak seluruh isi halaman HTML.',
              },
              {
                command: 'https://example.com',
                meaning: 'Situs contoh resmi yang ringan dan aman untuk latihan pengecekan HTTP.',
              },
            ],
          },
        ],
        practicalTips: [
          'Di tab browser yang tab Network-nya masih terbuka, kunjungi alamat https://example.com/halaman-tidak-ada-123.',
          'Amati baris paling atas di tab Network berubah menjadi berwarna merah dengan angka status 404. Catat hasilnya ke file investigasi-devtools.txt lalu tekan Ctrl + S.',
        ],
        verification:
          'Kamu melihat langsung baris merah berstatus 404 di tab Network, hasil curl.exe -I menampilkan status 200, dan file investigasi-devtools.txt tersimpan rapi.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'Tab Network terlihat kosong tidak ada satu pun baris',
        cause: 'Tab Network baru dibuka setelah halaman selesai dimuat sehingga belum sempat merekam.',
        fix: 'Biarkan panel DevTools terbuka pada tab Network, centang "Disable cache", lalu tekan Ctrl + R atau F5 untuk memuat ulang halaman.',
      },
      {
        errorSignature: 'Status 304 di kolom Status atau "(disk cache)" di kolom Size',
        cause: 'Browser memakai salinan file lama yang tersimpan di komputer agar lebih cepat (saat diambil dari cache, kolom Status tetap 200 atau 304 dan kolom Size tertulis disk cache).',
        fix: 'Centang kotak "Disable cache" di bagian atas tab Network lalu tekan Ctrl + R lagi agar semua request diambil penuh dari server.',
      },
      {
        errorSignature: 'Tombol F12 malah mengatur kecerahan layar atau volume',
        cause: 'Beberapa laptop mengatur baris tombol F1–F12 sebagai tombol pintasan media secara bawaan.',
        fix: 'Tekan Fn + F12, atau gunakan kombinasi Ctrl + Shift + I, atau klik kanan pada halaman lalu pilih menu Inspect.',
      },
      {
        errorSignature: 'Perintah curl -I di PowerShell meminta parameter aneh atau error',
        cause: 'Di Windows PowerShell 5.1, nama "curl" tanpa .exe adalah alias untuk perintah lain (Invoke-WebRequest).',
        fix: 'Tambahkan ekstensi .exe sehingga menjadi: curl.exe -I https://example.com',
      },
    ],
  },
  // ============================================================================
  // FASE 02 — HTML DARI NOL (PROYEK MINI HALAMAN STATIS TOKO KARSA)
  // ============================================================================
  2: {
    title: 'Bangun Halaman Statis "Toko Karsa" (Profil, Tabel Katalog & Form Kontak)',
    subtitle:
      'Proyek mini Fase 02: menyusun website statis pertama dengan HTML5 semantik murni di dalam folder belajar-web/toko-karsa/, lengkap dengan gambar lokal via path relatif, tabel katalog produk, tautan antar-halaman, dan form kontak aksesibel yang diuji memakai Live Server dan DevTools.',
    projectFolderStatus:
      'Tahap 02 · Melanjutkan folder belajar-web/ dari Fase 00–01 (menambah subfolder proyek toko-karsa/)',
    folderTree: `belajar-web/
├── catatan/
│   ├── rencana-belajar.txt       # Dari Fase 00
│   └── investigasi-devtools.txt  # Dari Fase 01
├── gambar/                       # Dari Fase 00 (folder latihan umum)
├── latihan/                      # Dari Fase 00 (folder latihan umum)
└── toko-karsa/                   # Subfolder proyek mini Fase 02
    ├── index.html                # Halaman utama Toko Karsa
    ├── tentang.html              # Halaman profil lanjutan
    └── gambar/
        └── kopi-arabika.svg      # Ilustrasi vektor lokal offline`,
    prerequisites: [
      'VS Code dengan ekstensi Live Server & Prettier sudah terpasang dari Fase 00',
      'Folder belajar-web/ dan kemampuan navigasi dasar PowerShell sudah siap',
      'Pemahaman dasar membuka DevTools (Elements & Network) dari Fase 01',
    ],
    steps: [
      {
        id: 'f02-lab-1',
        title: 'Siapkan Folder toko-karsa/, Gambar Lokal SVG & Nyalakan Live Server',
        goal: 'Membuat subfolder proyek toko-karsa/ beserta folder gambar/ lewat terminal PowerShell, menyimpan file ilustrasi lokal kopi-arabika.svg, lalu membuat dokumen index.html pertama.',
        whyArchitecturally:
          'Menempatkan gambar di dalam folder proyek (bukan di Desktop atau path C:\\Users\\...) memastikan path relatif ./gambar/kopi-arabika.svg tetap berjalan di perangkat mana pun.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Buat Folder toko-karsa & Buka VS Code',
            shellType: 'powershell',
            command: `cd belajar-web
mkdir toko-karsa
cd toko-karsa
mkdir gambar
code .`,
            warningNote:
              'Jalankan satu baris per Enter tanpa &&. Jika kamu belum berada di folder induk belajar-web/, sesuaikan dulu posisinya.',
            breakdowns: [
              {
                command: 'cd belajar-web',
                meaning: 'Masuk ke folder belajar utama dari Fase 00.',
              },
              {
                command: 'mkdir toko-karsa',
                meaning: 'Membuat folder khusus untuk proyek mini HTML Toko Karsa.',
              },
              {
                command: 'cd toko-karsa',
                meaning: 'Pindah masuk ke dalam folder toko-karsa.',
              },
              {
                command: 'mkdir gambar',
                meaning: 'Membuat subfolder untuk menyimpan gambar lokal.',
              },
              {
                command: 'code .',
                meaning: 'Membuka folder toko-karsa/ sebagai ruang kerja aktif di VS Code (wajib agar Live Server bekerja).',
              },
            ],
          },
        ],
        fileSnippets: [
          {
            filePath: 'belajar-web/toko-karsa/gambar/kopi-arabika.svg',
            language: 'xml',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file kopi-arabika.svg di dalam folder gambar/ lewat panel Explorer VS Code. SVG adalah file gambar vektor berbasis teks XML yang bisa diketik langsung tanpa perlu mengunduh gambar dari internet.',
            code: `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="120" viewBox="0 0 160 120" role="img" aria-label="Ilustrasi cangkir kopi Toko Karsa">
  <rect width="160" height="120" rx="12" fill="#f3eadf" />
  <rect x="44" y="48" width="58" height="44" rx="8" fill="#5c3a21" />
  <path d="M102 58 h10 a10 10 0 0 1 0 20 h-10" fill="none" stroke="#5c3a21" stroke-width="6" />
  <rect x="34" y="92" width="78" height="8" rx="4" fill="#8b6240" />
  <text x="80" y="28" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#4a2e1a">Toko Karsa</text>
</svg>`,
          },
          {
            filePath: 'belajar-web/toko-karsa/index.html',
            language: 'html',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat index.html di root folder toko-karsa/, tempel kerangka awal ini, tekan Ctrl + S, lalu klik kanan index.html dan pilih "Open with Live Server".',
            code: `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Profil, katalog produk, dan formulir kontak resmi Toko Karsa." />
    <title>Toko Karsa — Kopi, Teh &amp; Roti</title>
  </head>
  <body>
    <h1>Toko Karsa</h1>
    <p>Halaman HTML5 pertama berhasil berjalan lewat Live Server.</p>
  </body>
</html>`,
          },
        ],
        verification:
          'Browser terbuka otomatis lewat Live Server dan menampilkan judul "Toko Karsa" serta teks tab "Toko Karsa — Kopi, Teh & Roti".',
      },
      {
        id: 'f02-lab-2',
        title: 'Susun Struktur Semantik, Profil, Gambar Relatif & Halaman tentang.html',
        goal: 'Melengkapi index.html dengan landmark semantik (<header>, <nav>, <main>, <section>, <aside>, <footer>), menampilkan ilustrasi lewat path relatif ./gambar/kopi-arabika.svg, dan menautkannya ke file tentang.html.',
        whyArchitecturally:
          'Memecah isi menjadi landmark semantik dan halaman terhubung membuktikan cara kerja tautan internal ./tentang.html dan jangkar #profil/#katalog/#kontak.',
        fileSnippets: [
          {
            filePath: 'belajar-web/toko-karsa/tentang.html',
            language: 'html',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file kedua bernama tentang.html sejajar dengan index.html untuk menguji navigasi bolak-balik antar-halaman.',
            code: `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Tentang Kami — Toko Karsa</title>
  </head>
  <body>
    <header>
      <h1>Tentang Toko Karsa</h1>
      <nav aria-label="Navigasi utama">
        <a href="./index.html">Kembali ke Beranda</a>
      </nav>
    </header>
    <main>
      <section>
        <h2>Cerita Singkat</h2>
        <p>Toko Karsa berdiri sejak 2020 untuk menghadirkan kopi sangrai segar, teh melati, dan roti gandum lokal.</p>
      </section>
    </main>
    <footer>
      <p>&copy; 2026 Toko Karsa — Bandung</p>
    </footer>
  </body>
</html>`,
          },
          {
            filePath: 'belajar-web/toko-karsa/index.html',
            language: 'html',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Perbarui index.html dengan struktur semantik lengkap, gambar lokal ./gambar/kopi-arabika.svg, serta tautan ke tentang.html.',
            code: `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Profil, katalog produk, dan formulir kontak resmi Toko Karsa." />
    <title>Toko Karsa — Kopi, Teh &amp; Roti</title>
  </head>
  <body>
    <header>
      <h1>Toko Karsa</h1>
      <nav aria-label="Navigasi utama">
        <a href="#profil">Profil</a>
        <a href="#katalog">Katalog</a>
        <a href="#kontak">Kontak</a>
        <a href="./tentang.html">Tentang Kami</a>
      </nav>
    </header>
    <main>
      <section id="profil">
        <h2>Profil Toko</h2>
        <p>Menyajikan <strong>kopi pilihan</strong>, teh hangat, dan roti segar setiap hari.</p>
        <img
          src="./gambar/kopi-arabika.svg"
          alt="Ilustrasi cangkir kopi arabika hangat Toko Karsa"
          width="160"
          height="120"
        />
      </section>
      <section id="katalog">
        <h2>Katalog Produk</h2>
        <p>Tabel katalog akan ditambahkan pada langkah berikutnya.</p>
      </section>
      <section id="kontak">
        <h2>Hubungi Kami</h2>
        <p>Form kontak akan ditambahkan pada langkah terakhir.</p>
      </section>
      <aside>
        <h2>Jam Operasional</h2>
        <p>Senin–Sabtu, pukul 08.00–20.00 WIB.</p>
      </aside>
    </main>
    <footer>
      <p>&copy; 2026 Toko Karsa — Bandung</p>
    </footer>
  </body>
</html>`,
          },
        ],
        verification:
          'Gambar ilustrasi cangkir kopi muncul jelas di browser, tautan "Tentang Kami" membuka halaman tentang.html, dan tautan "Kembali ke Beranda" membawa kamu balik ke index.html.',
      },
      {
        id: 'f02-lab-3',
        title: 'Tambahkan Tabel Katalog Produk dengan caption, thead, tbody, tfoot & colspan',
        goal: 'Mengisi bagian Katalog Produk di index.html memakai tabel data lengkap yang seimbang kolomnya dan memiliki baris total stok dengan colspan="3".',
        whyArchitecturally:
          'Memisahkan kepala, isi, dan ringkasan tabel serta memberi scope="col" dan scope="row" memastikan data harga dan stok tetap jelas bahkan bagi pembaca layar.',
        fileSnippets: [
          {
            filePath: 'belajar-web/toko-karsa/index.html',
            language: 'html',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Ganti seluruh isi index.html agar bagian #katalog sudah memuat tabel produk Toko Karsa lengkap dengan colspan.',
            code: `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Profil, katalog produk, dan formulir kontak resmi Toko Karsa." />
    <title>Toko Karsa — Kopi, Teh &amp; Roti</title>
  </head>
  <body>
    <header>
      <h1>Toko Karsa</h1>
      <nav aria-label="Navigasi utama">
        <a href="#profil">Profil</a>
        <a href="#katalog">Katalog</a>
        <a href="#kontak">Kontak</a>
        <a href="./tentang.html">Tentang Kami</a>
      </nav>
    </header>
    <main>
      <section id="profil">
        <h2>Profil Toko</h2>
        <p>Menyajikan <strong>kopi pilihan</strong>, teh hangat, dan roti segar setiap hari.</p>
        <img
          src="./gambar/kopi-arabika.svg"
          alt="Ilustrasi cangkir kopi arabika hangat Toko Karsa"
          width="160"
          height="120"
        />
      </section>
      <section id="katalog">
        <h2>Katalog Produk</h2>
        <table>
          <caption>Daftar Harga &amp; Stok Toko Karsa</caption>
          <thead>
            <tr>
              <th scope="col">Kode</th>
              <th scope="col">Produk</th>
              <th scope="col">Harga</th>
              <th scope="col">Stok</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">KPI-01</th>
              <td>Kopi Arabika Gayo</td>
              <td>Rp 45.000</td>
              <td>18</td>
            </tr>
            <tr>
              <th scope="row">TEH-01</th>
              <td>Teh Melati</td>
              <td>Rp 25.000</td>
              <td>24</td>
            </tr>
            <tr>
              <th scope="row">ROT-01</th>
              <td>Roti Gandum</td>
              <td>Rp 18.000</td>
              <td>12</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" colspan="3">Total Stok Tersedia</th>
              <td>54</td>
            </tr>
          </tfoot>
        </table>
      </section>
      <section id="kontak">
        <h2>Hubungi Kami</h2>
        <p>Form kontak akan ditambahkan pada langkah terakhir.</p>
      </section>
      <aside>
        <h2>Jam Operasional</h2>
        <p>Senin–Sabtu, pukul 08.00–20.00 WIB.</p>
      </aside>
    </main>
    <footer>
      <p>&copy; 2026 Toko Karsa — Bandung</p>
    </footer>
  </body>
</html>`,
          },
        ],
        verification:
          'Tabel tampil dengan 4 kolom rapi (Kode, Produk, Harga, Stok) dan baris "Total Stok Tersedia" melebar 3 kolom di samping angka 54.',
      },
      {
        id: 'f02-lab-4',
        title: 'Lengkapi Form Kontak Aksesibel & Audit di DevTools',
        goal: 'Menambahkan form kontak lengkap (<label for>, <input>, <select>, <textarea>, required, dan tombol submit/reset) lalu menguji keyboard Tab, validasi kosong, serta tab Elements & Network di DevTools.',
        whyArchitecturally:
          'Uji langsung di browser dan DevTools memastikan tidak ada path gambar yang menghasilkan 404, seluruh label terikat erat, dan urutan fokus keyboard terasa alami.',
        fileSnippets: [
          {
            filePath: 'belajar-web/toko-karsa/index.html',
            language: 'html',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Perbarui index.html dengan formulir kontak lengkap pada bagian #kontak, lalu simpan dengan Ctrl + S.',
            code: `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Profil, katalog produk, dan formulir kontak resmi Toko Karsa." />
    <title>Toko Karsa — Kopi, Teh &amp; Roti</title>
  </head>
  <body>
    <header>
      <h1>Toko Karsa</h1>
      <nav aria-label="Navigasi utama">
        <a href="#profil">Profil</a>
        <a href="#katalog">Katalog</a>
        <a href="#kontak">Kontak</a>
        <a href="./tentang.html">Tentang Kami</a>
      </nav>
    </header>
    <main>
      <section id="profil">
        <h2>Profil Toko</h2>
        <p>Menyajikan <strong>kopi pilihan</strong>, teh hangat, dan roti segar setiap hari.</p>
        <img
          src="./gambar/kopi-arabika.svg"
          alt="Ilustrasi cangkir kopi arabika hangat Toko Karsa"
          width="160"
          height="120"
        />
      </section>
      <section id="katalog">
        <h2>Katalog Produk</h2>
        <table>
          <caption>Daftar Harga &amp; Stok Toko Karsa</caption>
          <thead>
            <tr>
              <th scope="col">Kode</th>
              <th scope="col">Produk</th>
              <th scope="col">Harga</th>
              <th scope="col">Stok</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">KPI-01</th>
              <td>Kopi Arabika Gayo</td>
              <td>Rp 45.000</td>
              <td>18</td>
            </tr>
            <tr>
              <th scope="row">TEH-01</th>
              <td>Teh Melati</td>
              <td>Rp 25.000</td>
              <td>24</td>
            </tr>
            <tr>
              <th scope="row">ROT-01</th>
              <td>Roti Gandum</td>
              <td>Rp 18.000</td>
              <td>12</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" colspan="3">Total Stok Tersedia</th>
              <td>54</td>
            </tr>
          </tfoot>
        </table>
      </section>
      <section id="kontak">
        <h2>Hubungi Kami</h2>
        <form action="#kontak" method="get">
          <p>
            <label for="nama-lengkap">Nama Lengkap</label><br />
            <input id="nama-lengkap" name="nama" type="text" placeholder="Contoh: Siti Aminah" required />
          </p>
          <p>
            <label for="email-pelanggan">Alamat Email</label><br />
            <input id="email-pelanggan" name="email" type="email" placeholder="siti@contoh.id" required />
          </p>
          <p>
            <label for="jumlah-paket">Jumlah Paket (1–50)</label><br />
            <input id="jumlah-paket" name="jumlah" type="number" min="1" max="50" required />
          </p>
          <p>
            <label for="topik-pesan">Topik Pertanyaan</label><br />
            <select id="topik-pesan" name="topik">
              <option value="katalog">Tanya Katalog</option>
              <option value="pesanan">Pesanan Besar</option>
              <option value="lainnya">Lainnya</option>
            </select>
          </p>
          <p>
            <label for="isi-pesan">Pesan</label><br />
            <textarea id="isi-pesan" name="pesan" rows="4" required></textarea>
          </p>
          <p>
            <button type="submit">Kirim Pesan</button>
            <button type="reset">Kosongkan Form</button>
          </p>
        </form>
      </section>
      <aside>
        <h2>Jam Operasional</h2>
        <p>Senin–Sabtu, pukul 08.00–20.00 WIB.</p>
      </aside>
    </main>
    <footer>
      <p>&copy; 2026 Toko Karsa — Bandung</p>
    </footer>
  </body>
</html>`,
          },
        ],
        practicalTips: [
          'Klik tulisan "Nama Lengkap" di browser: kursor harus langsung melompat masuk ke kotak isian di bawahnya.',
          'Tekan tombol "Kirim Pesan" saat kolom masih kosong: browser harus menolak dan meminta kolom wajib diisi.',
          'Tekan F12 (DevTools) -> buka tab Network -> tekan Ctrl + R: pastikan index.html dan kopi-arabika.svg tampil berstatus 200 (tidak ada baris merah 404).',
          'Buka tab Elements di DevTools: periksa pohon tag <header>, <nav>, <main>, <section>, <table>, <form>, dan <footer> tampil utuh dan rapi.',
          'Coba isi form lalu klik "Kirim Pesan" dengan method="get": perhatikan isian muncul sebagai query string di bilah alamat browser. Di sini kita sengaja memakai method="get" sementara karena Live Server hanya server statis (belum ada backend sampai Fase 13) yang akan menolak method="post" dengan error 405.',
        ],
        verification:
          'Seluruh bagian halaman Toko Karsa tampil lengkap, label terhubung ke input, validasi required berjalan, dan tab Network DevTools tidak menunjukkan error 404.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'Gambar kopi-arabika.svg tidak tampil (ikon pecah / 404)',
        cause: 'Lokasi folder atau ejaan nama file berbeda dari atribut src="./gambar/kopi-arabika.svg".',
        fix: 'Pastikan struktur folder tepat: toko-karsa/gambar/kopi-arabika.svg (semua huruf kecil tanpa spasi), lalu cek statusnya di tab Network DevTools.',
      },
      {
        errorSignature: 'Menu "Open with Live Server" atau tombol "Go Live" tidak muncul di VS Code',
        cause: 'Kamu membuka file tunggal saja, bukan membuka folder toko-karsa/ sebagai workspace VS Code, atau ekstensi Live Server belum terpasang.',
        fix: 'Buka folder toko-karsa/ lewat terminal dengan perintah "code ." (atau File -> Open Folder), lalu pastikan ekstensi Live Server aktif.',
      },
      {
        errorSignature: 'Mengklik tulisan label tidak memindahkan kursor ke kotak input',
        cause: 'Nilai atribut for pada <label> berbeda satu huruf atau tanda hubung dengan atribut id pada <input>.',
        fix: 'Cocokkan persis keduanya, misalnya for="nama-lengkap" dengan id="nama-lengkap".',
      },
      {
        errorSignature: 'Tombol "Kirim Pesan" tidak mengecek kolom required',
        cause: 'Tombol berada di luar tag penutup </form>, atau tombol memakai type="button" alih-alih type="submit".',
        fix: 'Pastikan seluruh kolom isian dan <button type="submit"> berada di dalam pasangan <form> ... </form> yang sama.',
      },
    ],
  },
  // ============================================================================
  // FASE 03 — CSS DASAR (GAYA EKSTERNAL HALAMAN TOKO KARSA)
  // ============================================================================
  3: {
    title: 'Beri Gaya CSS Eksternal pada Halaman "Toko Karsa" (F02 → F03)',
    subtitle:
      'Proyek mini Fase 03: menghias halaman statis Toko Karsa dari Fase 02 memakai file styles.css eksternal terpusat, lengkap dengan variabel :root, tipografi, reset border-box, header sticky, badge promo relative/absolute, tabel & form rapi, serta audit Box Model dan Specificity di DevTools.',
    projectFolderStatus:
      'Tahap 03 · Melanjutkan folder belajar-web/toko-karsa/ dari Fase 02 (menambah styles.css)',
    folderTree: `belajar-web/
├── catatan/
│   ├── rencana-belajar.txt       # Dari Fase 00
│   └── investigasi-devtools.txt  # Dari Fase 01
└── toko-karsa/
    ├── index.html                # Diperbarui: link ke styles.css + class helper
    ├── tentang.html              # Diperbarui: link ke styles.css yang sama
    ├── styles.css                # BARU: aturan CSS eksternal Toko Karsa
    └── gambar/
        └── kopi-arabika.svg      # Ilustrasi lokal offline`,
    prerequisites: [
      'Folder belajar-web/toko-karsa/ hasil proyek mini Fase 02 sudah lengkap dan berjalan',
      'VS Code dengan ekstensi Live Server & Prettier aktif',
      'Pemahaman dasar membuka DevTools tab Elements dan Network dari Fase 01',
    ],
    steps: [
      {
        id: 'f03-lab-1',
        title: 'Buat File styles.css & Hubungkan ke index.html dan tentang.html',
        goal: 'Menambahkan file eksternal styles.css di folder toko-karsa/, menambahkan atribut class pembantu yang rapi pada HTML hasil F02, lalu menautkannya dari <head> kedua halaman.',
        whyArchitecturally:
          'Satu file styles.css eksternal memastikan index.html dan tentang.html memiliki identitas visual seragam tanpa mengulang aturan gaya di setiap halaman.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Masuk ke Folder toko-karsa & Buka VS Code',
            shellType: 'powershell',
            command: `cd belajar-web/toko-karsa
dir
code .`,
            warningNote:
              'Jalankan satu baris per Enter tanpa &&. Pastikan file index.html, tentang.html, dan folder gambar terlihat saat menjalankan dir.',
            breakdowns: [
              {
                command: 'cd belajar-web/toko-karsa',
                meaning: 'Masuk ke folder proyek Toko Karsa hasil Fase 02.',
              },
              {
                command: 'dir',
                meaning: 'Memastikan file index.html, tentang.html, dan folder gambar tersedia.',
              },
              {
                command: 'code .',
                meaning: 'Membuka folder toko-karsa sebagai ruang kerja aktif di VS Code.',
              },
            ],
          },
        ],
        fileSnippets: [
          {
            filePath: 'belajar-web/toko-karsa/styles.css',
            language: 'css',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file styles.css sejajar dengan index.html lalu isi aturan uji sambungan sederhana ini untuk membuktikan CSS berhasil dimuat.',
            code: `/* Stylesheet eksternal resmi Toko Karsa — Fase 03 */
body {
  background-color: #f8fafc;
  color: #1e293b;
}

h1 {
  color: #0f2942;
}`,
          },
          {
            filePath: 'belajar-web/toko-karsa/tentang.html',
            language: 'html',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Pasang <link rel="stylesheet" href="./styles.css" /> di dalam <head> serta tambahkan class pembantu yang sama agar desain seragam.',
            code: `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Tentang Kami — Toko Karsa</title>
    <link rel="stylesheet" href="./styles.css" />
  </head>
  <body>
    <header class="header-toko">
      <div class="wadah">
        <h1>Tentang Toko Karsa</h1>
        <nav class="nav-utama" aria-label="Navigasi utama">
          <a href="./index.html">Kembali ke Beranda</a>
        </nav>
      </div>
    </header>
    <main class="wadah">
      <section class="kartu-bagian">
        <h2>Cerita Singkat</h2>
        <p>Toko Karsa berdiri sejak 2020 untuk menghadirkan kopi sangrai segar, teh melati, dan roti gandum lokal.</p>
      </section>
    </main>
    <footer class="footer-toko">
      <div class="wadah">
        <p>&copy; 2026 Toko Karsa — Bandung</p>
      </div>
    </footer>
  </body>
</html>`,
          },
          {
            filePath: 'belajar-web/toko-karsa/index.html',
            language: 'html',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Perbarui index.html agar terhubung ke ./styles.css dan memakai class rapi (.header-toko, .wadah, .nav-utama, .kartu-bagian, .kartu-promo, .badge-promo, .btn-utama, .btn-sekunder).',
            code: `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Profil, katalog produk, dan formulir kontak resmi Toko Karsa." />
    <title>Toko Karsa — Kopi, Teh &amp; Roti</title>
    <link rel="stylesheet" href="./styles.css" />
  </head>
  <body>
    <header class="header-toko">
      <div class="wadah">
        <h1>Toko Karsa</h1>
        <nav class="nav-utama" aria-label="Navigasi utama">
          <a href="#profil">Profil</a>
          <a href="#katalog">Katalog</a>
          <a href="#kontak">Kontak</a>
          <a href="./tentang.html">Tentang Kami</a>
        </nav>
      </div>
    </header>
    <main class="wadah">
      <section id="profil" class="kartu-bagian">
        <h2>Profil Toko</h2>
        <p>Menyajikan <strong>kopi pilihan</strong>, teh hangat, dan roti segar setiap hari.</p>
        <img
          src="./gambar/kopi-arabika.svg"
          alt="Ilustrasi cangkir kopi arabika hangat Toko Karsa"
          width="160"
          height="120"
        />
      </section>
      <article class="kartu-bagian kartu-promo">
        <span class="badge-promo">Promo</span>
        <h2>Paket Pagi: Arabika Gayo + Roti Gandum</h2>
        <p>Harga khusus setiap Senin sampai Kamis pukul 08.00–11.00 WIB.</p>
      </article>
      <section id="katalog" class="kartu-bagian">
        <h2>Katalog Produk</h2>
        <table class="tabel-katalog">
          <caption>Daftar Harga &amp; Stok Toko Karsa</caption>
          <thead>
            <tr>
              <th scope="col">Kode</th>
              <th scope="col">Produk</th>
              <th scope="col">Harga</th>
              <th scope="col">Stok</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">KPI-01</th>
              <td>Kopi Arabika Gayo</td>
              <td>Rp 45.000</td>
              <td>18</td>
            </tr>
            <tr>
              <th scope="row">TEH-01</th>
              <td>Teh Melati</td>
              <td>Rp 25.000</td>
              <td>24</td>
            </tr>
            <tr>
              <th scope="row">ROT-01</th>
              <td>Roti Gandum</td>
              <td>Rp 18.000</td>
              <td>12</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" colspan="3">Total Stok Tersedia</th>
              <td>54</td>
            </tr>
          </tfoot>
        </table>
      </section>
      <section id="kontak" class="kartu-bagian">
        <h2>Hubungi Kami</h2>
        <form class="form-kontak" action="#kontak" method="get">
          <div class="grup-input">
            <label for="nama-lengkap">Nama Lengkap</label>
            <input id="nama-lengkap" name="nama" type="text" placeholder="Contoh: Siti Aminah" required />
          </div>
          <div class="grup-input">
            <label for="email-pelanggan">Alamat Email</label>
            <input id="email-pelanggan" name="email" type="email" placeholder="siti@contoh.id" required />
          </div>
          <div class="grup-input">
            <label for="jumlah-paket">Jumlah Paket (1–50)</label>
            <input id="jumlah-paket" name="jumlah" type="number" min="1" max="50" required />
          </div>
          <div class="grup-input">
            <label for="topik-pesan">Topik Pertanyaan</label>
            <select id="topik-pesan" name="topik">
              <option value="katalog">Tanya Katalog</option>
              <option value="pesanan">Pesanan Besar</option>
              <option value="lainnya">Lainnya</option>
            </select>
          </div>
          <div class="grup-input">
            <label for="isi-pesan">Pesan</label>
            <textarea id="isi-pesan" name="pesan" rows="4" required></textarea>
          </div>
          <div class="baris-tombol">
            <button class="btn-utama" type="submit">Kirim Pesan</button>
            <button class="btn-sekunder" type="reset">Kosongkan Form</button>
          </div>
        </form>
      </section>
      <aside class="kartu-bagian catatan-toko">
        <h2>Jam Operasional</h2>
        <p>Senin–Sabtu, pukul 08.00–20.00 WIB.</p>
      </aside>
    </main>
    <footer class="footer-toko">
      <div class="wadah">
        <p>&copy; 2026 Toko Karsa — Bandung</p>
      </div>
    </footer>
  </body>
</html>`,
          },
        ],
        verification:
          'Buka index.html lewat Live Server: latar halaman berubah lembut (#f8fafc) dan di DevTools tab Network file styles.css tampil dengan status 200.',
      },
      {
        id: 'f03-lab-2',
        title: 'Pasang Variabel :root, Reset border-box, Tipografi & Header Sticky',
        goal: 'Mengisi pondasi styles.css memakai token warna :root, reset box-sizing: border-box, unit rem/px/%/dvh yang tepat, wadah max-width terpusat, header sticky, dan navigasi inline-block.',
        whyArchitecturally:
          'Menerapkan reset border-box dan token :root di bagian teratas menjaga seluruh elemen kartu konsisten, tidak pernah meluber ke samping, dan mudah diganti temanya dari satu tempat.',
        fileSnippets: [
          {
            filePath: 'belajar-web/toko-karsa/styles.css',
            language: 'css',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Perbarui styles.css dengan fondasi token, tipografi, Box Model, header sticky, dan navigasi inline-block, lalu simpan dengan Ctrl + S.',
            code: `:root {
  --warna-utama: #0f2942;
  --warna-utama-hover: #1b4268;
  --warna-aksen: #b45309;
  --latar: #f8fafc;
  --permukaan: #ffffff;
  --permukaan-lembut: #f1f5f9;
  --teks: #1e293b;
  --teks-redup: #475569;
  --garis: #e2e8f0;
  --radius: 8px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100dvh;
  font-family: "Segoe UI", system-ui, Arial, sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  color: var(--teks);
  background-color: var(--latar);
}

h1,
h2,
h3 {
  margin-top: 0;
  color: var(--warna-utama);
  line-height: 1.25;
}

p {
  margin-top: 0;
  margin-bottom: 0.875rem;
}

img {
  max-width: 100%;
  height: auto;
  border-radius: 6px;
}

.wadah {
  width: 100%;
  max-width: 52rem;
  margin: 0 auto;
  padding: 0 1rem;
}

.header-toko {
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: var(--warna-utama);
  color: #ffffff;
  padding: 0.875rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
}

.header-toko h1 {
  color: #ffffff;
  font-size: 1.5rem;
  margin-bottom: 0.375rem;
}

.nav-utama a {
  display: inline-block;
  color: #e2e8f0;
  text-decoration: none;
  padding: 0.35rem 0.7rem;
  margin-right: 0.25rem;
  border-radius: 6px;
  font-size: 0.9375rem;
}

.kartu-bagian {
  background-color: var(--permukaan);
  border: 1px solid var(--garis);
  border-radius: var(--radius);
  padding: 1.25rem 1.5rem;
  margin: 1.25rem 0;
  /* Agar judul #profil/#katalog/#kontak tidak tertutup header sticky saat diklik */
  scroll-margin-top: 6rem;
  box-shadow: 0 2px 6px rgba(15, 41, 66, 0.04);
}

.catatan-toko {
  background-color: var(--permukaan-lembut);
}

.footer-toko {
  margin-top: 2rem;
  padding: 1.25rem 0;
  border-top: 1px solid var(--garis);
  color: var(--teks-redup);
  font-size: 0.875rem;
}`,
          },
        ],
        verification:
          'Konten berada rapi di tengah layar (tidak melebar penuh), kartu-kartu memiliki ruang bernapas nyaman, tautan menu berjajar dengan padding, dan header menempel di atas saat halaman digulir.',
      },
      {
        id: 'f03-lab-3',
        title: 'Rapikan Gaya Tabel Katalog & Formulir Kontak',
        goal: 'Menambahkan aturan CSS untuk tabel katalog produk (border-collapse, padding sel, warna thead/tfoot) dan kontrol formulir (display: block, width: 100%, serta tombol .btn-utama dan .btn-sekunder).',
        whyArchitecturally:
          'Memberi gaya block penuh dan ruang klik lega pada label, input, serta tombol membuat formulir nyaman dioperasikan baik di layar laptop maupun ponsel.',
        fileSnippets: [
          {
            filePath: 'belajar-web/toko-karsa/styles.css',
            language: 'css',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Perbarui styles.css dengan gaya tabel katalog dan formulir kontak yang rapi.',
            code: `:root {
  --warna-utama: #0f2942;
  --warna-utama-hover: #1b4268;
  --warna-aksen: #b45309;
  --latar: #f8fafc;
  --permukaan: #ffffff;
  --permukaan-lembut: #f1f5f9;
  --teks: #1e293b;
  --teks-redup: #475569;
  --garis: #e2e8f0;
  --radius: 8px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100dvh;
  font-family: "Segoe UI", system-ui, Arial, sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  color: var(--teks);
  background-color: var(--latar);
}

h1,
h2,
h3 {
  margin-top: 0;
  color: var(--warna-utama);
  line-height: 1.25;
}

p {
  margin-top: 0;
  margin-bottom: 0.875rem;
}

img {
  max-width: 100%;
  height: auto;
  border-radius: 6px;
}

.wadah {
  width: 100%;
  max-width: 52rem;
  margin: 0 auto;
  padding: 0 1rem;
}

.header-toko {
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: var(--warna-utama);
  color: #ffffff;
  padding: 0.875rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
}

.header-toko h1 {
  color: #ffffff;
  font-size: 1.5rem;
  margin-bottom: 0.375rem;
}

.nav-utama a {
  display: inline-block;
  color: #e2e8f0;
  text-decoration: none;
  padding: 0.35rem 0.7rem;
  margin-right: 0.25rem;
  border-radius: 6px;
  font-size: 0.9375rem;
}

.kartu-bagian {
  background-color: var(--permukaan);
  border: 1px solid var(--garis);
  border-radius: var(--radius);
  padding: 1.25rem 1.5rem;
  margin: 1.25rem 0;
  /* Agar judul #profil/#katalog/#kontak tidak tertutup header sticky saat diklik */
  scroll-margin-top: 6rem;
  box-shadow: 0 2px 6px rgba(15, 41, 66, 0.04);
}

.catatan-toko {
  background-color: var(--permukaan-lembut);
}

/* Tabel Katalog */
.tabel-katalog {
  width: 100%;
  /* Menggabungkan garis tepi sel bersebelahan menjadi satu garis rapi */
  border-collapse: collapse;
  font-size: 0.9375rem;
}

.tabel-katalog caption {
  text-align: left;
  font-weight: 600;
  color: var(--teks-redup);
  margin-bottom: 0.625rem;
}

.tabel-katalog th,
.tabel-katalog td {
  padding: 0.625rem 0.75rem;
  border: 1px solid var(--garis);
  text-align: left;
}

.tabel-katalog thead th {
  background-color: var(--warna-utama);
  color: #ffffff;
}

.tabel-katalog tfoot th,
.tabel-katalog tfoot td {
  background-color: var(--permukaan-lembut);
  font-weight: 700;
}

/* Formulir Kontak */
.grup-input {
  margin-bottom: 1rem;
}

.form-kontak label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.3rem;
}

.form-kontak input,
.form-kontak select,
.form-kontak textarea {
  display: block;
  width: 100%;
  font-family: inherit;
  font-size: 1rem;
  color: var(--teks);
  background-color: var(--permukaan);
  padding: 0.55rem 0.75rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
}

.baris-tombol {
  margin-top: 1.25rem;
}

.btn-utama,
.btn-sekunder {
  display: inline-block;
  font-family: inherit;
  font-size: 0.9375rem;
  font-weight: 600;
  padding: 0.625rem 1.25rem;
  border-radius: 6px;
  /* Mengubah ikon panah mouse menjadi tangan klik */
  cursor: pointer;
  margin-right: 0.5rem;
}

.btn-utama {
  background-color: var(--warna-utama);
  color: #ffffff;
  border: 1px solid var(--warna-utama);
}

.btn-sekunder {
  background-color: var(--permukaan);
  color: var(--warna-utama);
  border: 1px solid #cbd5e1;
}

.footer-toko {
  margin-top: 2rem;
  padding: 1.25rem 0;
  border-top: 1px solid var(--garis);
  color: var(--teks-redup);
  font-size: 0.875rem;
}`,
          },
        ],
        verification:
          'Tabel katalog memiliki garis tipis seragam dengan kepala biru tua dan baris total berwarna abu-abu lembut; setiap kolom input formulir tersusun vertikal rapi dengan tombol "Kirim Pesan" yang menonjol.',
      },
      {
        id: 'f03-lab-4',
        title: 'Tambahkan Badge Promo (relative/absolute), Hover, Focus-Visible & Audit DevTools',
        goal: 'Melengkapi styles.css dengan posisi badge promo, efek :hover/:active/:focus-visible, transition spesifik, lalu mengaudit Box Model dan Cascade langsung di DevTools.',
        whyArchitecturally:
          'Uji interaksi visual, keyboard Tab, dan inspeksi diagram Box Model di DevTools memastikan tampilan tidak hanya bagus dilihat, tetapi juga aksesibel dan bebas konflik aturan CSS.',
        fileSnippets: [
          {
            filePath: 'belajar-web/toko-karsa/styles.css',
            language: 'css',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Perbarui styles.css untuk versi akhir proyek mini Fase 03, simpan dengan Ctrl + S, lalu jalankan audit di browser dan DevTools.',
            code: `:root {
  --warna-utama: #0f2942;
  --warna-utama-hover: #1b4268;
  --warna-aksen: #b45309;
  --latar: #f8fafc;
  --permukaan: #ffffff;
  --permukaan-lembut: #f1f5f9;
  --teks: #1e293b;
  --teks-redup: #475569;
  --garis: #e2e8f0;
  --radius: 8px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100dvh;
  font-family: "Segoe UI", system-ui, Arial, sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  color: var(--teks);
  background-color: var(--latar);
}

h1,
h2,
h3 {
  margin-top: 0;
  color: var(--warna-utama);
  line-height: 1.25;
}

p {
  margin-top: 0;
  margin-bottom: 0.875rem;
}

img {
  max-width: 100%;
  height: auto;
  border-radius: 6px;
}

.wadah {
  width: 100%;
  max-width: 52rem;
  margin: 0 auto;
  padding: 0 1rem;
}

.header-toko {
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: var(--warna-utama);
  color: #ffffff;
  padding: 0.875rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
}

.header-toko h1 {
  color: #ffffff;
  font-size: 1.5rem;
  margin-bottom: 0.375rem;
}

.nav-utama a {
  display: inline-block;
  color: #e2e8f0;
  text-decoration: none;
  padding: 0.35rem 0.7rem;
  margin-right: 0.25rem;
  border-radius: 6px;
  font-size: 0.9375rem;
  transition: background-color 180ms ease, color 180ms ease;
}

.nav-utama a:hover {
  background-color: rgba(255, 255, 255, 0.14);
  color: #ffffff;
}

.nav-utama a:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 2px;
}

.kartu-bagian {
  background-color: var(--permukaan);
  border: 1px solid var(--garis);
  border-radius: var(--radius);
  padding: 1.25rem 1.5rem;
  margin: 1.25rem 0;
  /* Agar judul #profil/#katalog/#kontak tidak tertutup header sticky saat diklik */
  scroll-margin-top: 6rem;
  box-shadow: 0 2px 6px rgba(15, 41, 66, 0.04);
}

/* Jangkar relative untuk badge absolute */
.kartu-promo {
  position: relative;
  padding-right: 5.5rem;
  border-left: 4px solid var(--warna-aksen);
}

.badge-promo {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 2;
  background-color: var(--warna-aksen);
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
}

.catatan-toko {
  background-color: var(--permukaan-lembut);
}

/* Tabel Katalog */
.tabel-katalog {
  width: 100%;
  /* Menggabungkan garis tepi sel bersebelahan menjadi satu garis rapi */
  border-collapse: collapse;
  font-size: 0.9375rem;
}

.tabel-katalog caption {
  text-align: left;
  font-weight: 600;
  color: var(--teks-redup);
  margin-bottom: 0.625rem;
}

.tabel-katalog th,
.tabel-katalog td {
  padding: 0.625rem 0.75rem;
  border: 1px solid var(--garis);
  text-align: left;
}

.tabel-katalog thead th {
  background-color: var(--warna-utama);
  color: #ffffff;
}

.tabel-katalog tbody tr:hover {
  background-color: #f8fafc;
}

.tabel-katalog tfoot th,
.tabel-katalog tfoot td {
  background-color: var(--permukaan-lembut);
  font-weight: 700;
}

/* Formulir Kontak */
.grup-input {
  margin-bottom: 1rem;
}

.form-kontak label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.3rem;
}

.form-kontak input,
.form-kontak select,
.form-kontak textarea {
  display: block;
  width: 100%;
  font-family: inherit;
  font-size: 1rem;
  color: var(--teks);
  background-color: var(--permukaan);
  padding: 0.55rem 0.75rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  transition: border-color 180ms ease;
}

.form-kontak input:focus-visible,
.form-kontak select:focus-visible,
.form-kontak textarea:focus-visible {
  outline: 2px solid var(--warna-utama);
  outline-offset: 2px;
  border-color: var(--warna-utama);
}

.baris-tombol {
  margin-top: 1.25rem;
}

.btn-utama,
.btn-sekunder {
  display: inline-block;
  font-family: inherit;
  font-size: 0.9375rem;
  font-weight: 600;
  padding: 0.625rem 1.25rem;
  border-radius: 6px;
  /* Mengubah ikon panah mouse menjadi tangan klik */
  cursor: pointer;
  margin-right: 0.5rem;
  transition: background-color 180ms ease, border-color 180ms ease;
}

.btn-utama {
  background-color: var(--warna-utama);
  color: #ffffff;
  border: 1px solid var(--warna-utama);
}

.btn-utama:hover {
  background-color: var(--warna-utama-hover);
  border-color: var(--warna-utama-hover);
}

.btn-utama:active {
  background-color: #091b2c;
}

.btn-sekunder {
  background-color: var(--permukaan);
  color: var(--warna-utama);
  border: 1px solid #cbd5e1;
}

.btn-sekunder:hover {
  background-color: var(--permukaan-lembut);
}

.btn-utama:focus-visible,
.btn-sekunder:focus-visible {
  outline: 2px solid var(--warna-utama);
  outline-offset: 2px;
}

.footer-toko {
  margin-top: 2rem;
  padding: 1.25rem 0;
  border-top: 1px solid var(--garis);
  color: var(--teks-redup);
  font-size: 0.875rem;
}`,
          },
        ],
        practicalTips: [
          'Amati label oranye "Promo": karena .kartu-promo memakai position: relative, badge menempel rapi di pojok kanan atas kartu — coba hapus sementara baris position: relative di DevTools untuk melihat badge meloncat keluar kartu.',
          'Tekan F12 (DevTools) -> tab Elements -> pilih <section id="profil"> -> buka panel Computed untuk melihat diagram Box Model 4 lapis (margin, border, padding, content).',
          'Klik menu "Tentang Kami": pastikan halaman tentang.html langsung tampil dengan warna header, font, dan kartu yang seragam dari file styles.css yang sama.',
          'Arahkan kursor mouse ke tautan menu dan tombol "Kirim Pesan", lalu uji navigasi dengan tombol Tab keyboard untuk memastikan cincin fokus :focus-visible tampil jelas.',
          'Coba ubah nilai --warna-utama di :root menjadi #166534 (hijau tua), simpan, dan lihat seluruh header, judul, kepala tabel, serta tombol berubah serentak.',
        ],
        verification:
          'Header tetap menempel saat halaman digulir, badge "Promo" menempel di pojok kanan atas kartu promo, efek hover & fokus keyboard Tab terlihat jelas, dan halaman tentang.html berbagi desain identik dengan index.html.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'Halaman masih terlihat hitam-putih seperti Fase 02 (CSS tidak bekerja)',
        cause: 'Nama file atau path pada <link rel="stylesheet" href="./styles.css" /> tidak cocok (misalnya tertulis style.css tanpa huruf s).',
        fix: 'Buka DevTools tab Network lalu muat ulang halaman. Pastikan baris styles.css muncul dengan status 200 (bukan merah 404).',
      },
      {
        errorSignature: 'Satu bagian CSS tiba-tiba tidak berlaku semua setelah baris tertentu',
        cause: 'Lupa menutup kurung kurawal } atau lupa menulis titik koma (;) di akhir deklarasi sebelumnya.',
        fix: 'Jalankan Format Document di VS Code (Shift + Alt + F) dan periksa apakah VS Code menandai garis merah di panel Problems.',
      },
      {
        errorSignature: 'Sudah mengubah warna pada class tertentu tetapi tampilan tidak berubah',
        cause: 'Aturan lain memiliki skor Specificity lebih tinggi, ditulis lebih bawah (Cascade), atau ada salah ketik huruf besar-kecil nama class.',
        fix: 'Inspect elemen tersebut di DevTools tab Elements -> panel Styles untuk melihat aturan mana yang tercoret dan siapa pemenangnya.',
      },
      {
        errorSignature: 'Badge "Promo" meloncat ke pojok kanan atas layar browser',
        cause: 'Kartu pembungkus .kartu-promo belum diberi position: relative; atau class-nya tidak terpasang di HTML.',
        fix: 'Pastikan elemen pembungkus memiliki class="kartu-bagian kartu-promo" dan aturan .kartu-promo memuat position: relative;.',
      },
    ],
  },
  // ============================================================================
  // FASE 05 — LOGIKA PEMROGRAMAN I: PROYEK MINI KASIR CONSOLE (NODE.JS)
  // ============================================================================
  5: {
    title: 'Bangun Proyek Mini "Kasir Console TokoKarsa" di Laptop Anda',
    subtitle:
      'Praktik mandiri menjalankan file JavaScript memakai Node.js di terminal PowerShell Windows: dari folder kosong sampai struk lengkap dengan total, diskon member, PPN 11%, dan kembalian.',
    projectFolderStatus:
      'Tahap 05 · Skrip JavaScript Mandiri (Node.js di terminal, belum memakai browser/HTML)',
    folderTree: `belajar-js-f05/
└── kasir.js          # Program Kasir Console TokoKarsa (total, diskon, PPN, kembalian)`,
    prerequisites: [
      'Node.js v20 atau v22+ sudah terpasang (cek di terminal dengan perintah: node -v)',
      'Editor kode VS Code (buka terminal dengan tombol Ctrl + tombol backtick di sebelah kiri angka 1) atau terminal Windows PowerShell biasa',
    ],
    steps: [
      {
        id: 'f05-lab-1',
        title: 'Buat Folder Latihan & File Pertama kasir.js',
        goal: 'Membuat folder kerja khusus latihan JavaScript Fase 05 dan memastikan perintah node dapat menjalankan file .js pertama Anda.',
        whyArchitecturally:
          'Memisahkan file latihan di folder sendiri menjaga file rapi dan membiasakan alur kerja dasar programmer: buat folder -> simpan file -> jalankan di terminal.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Buat Folder belajar-js-f05 & Masuk ke Dalamnya',
            shellType: 'powershell',
            command: `mkdir belajar-js-f05
cd belajar-js-f05
node -v`,
            breakdowns: [
              {
                command: 'mkdir belajar-js-f05',
                meaning: 'Membuat folder baru bernama belajar-js-f05 di lokasi saat ini.',
              },
              {
                command: 'cd belajar-js-f05',
                meaning: 'Pindah masuk ke dalam folder belajar-js-f05.',
              },
              {
                command: 'node -v',
                meaning: 'Memastikan Node.js sudah terpasang dan siap menjalankan file .js.',
              },
            ],
          },
          {
            label: 'Blok 2 (PowerShell) — Jalankan File kasir.js Setelah Disimpan',
            shellType: 'powershell',
            command: `node kasir.js`,
            warningNote:
              'Pastikan file kasir.js sudah dibuat dan disimpan (Ctrl + S) di dalam folder belajar-js-f05 sebelum menjalankan perintah ini.',
            breakdowns: [
              {
                command: 'node kasir.js',
                meaning: 'Menjalankan seluruh instruksi JavaScript di dalam file kasir.js dari atas ke bawah.',
              },
            ],
          },
        ],
        fileSnippets: [
          {
            filePath: 'belajar-js-f05/kasir.js',
            language: 'javascript',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file baru bernama kasir.js di dalam folder belajar-js-f05, salin kode di bawah, lalu simpan (Ctrl + S).',
            code: `// Kasir Console TokoKarsa - Langkah 1
console.log("=== TOKOKARSA POS ===");
console.log("Program kasir console siap dijalankan!");`,
          },
        ],
        practicalTips: [
          'Kalau muncul error "Cannot find module", periksa apakah terminal sedang berada di dalam folder belajar-js-f05 dan nama file sudah persis kasir.js (bukan kasir.js.txt).',
        ],
        verification:
          'Terminal mencetak dua baris: === TOKOKARSA POS === dan Program kasir console siap dijalankan!.',
      },
      {
        id: 'f05-lab-2',
        title: 'Tambahkan Variabel Produk & Hitung Subtotal dengan Loop for',
        goal: 'Menyimpan data transaksi memakai const/let, merapikan kode SKU dengan method string, lalu menghitung subtotal bertahap memakai perulangan for.',
        whyArchitecturally:
          'Menaruh variabel let subtotal = 0 di luar loop dan mengisinya dengan const untuk data tetap mencegah kesalahan perubahan nilai yang tidak disengaja.',
        fileSnippets: [
          {
            filePath: 'belajar-js-f05/kasir.js',
            language: 'javascript',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction: 'Perbarui isi kasir.js dengan kode di bawah, lalu jalankan ulang perintah: node kasir.js',
            code: `// Kasir Console TokoKarsa - Langkah 2
const rawSku = "  kpi-01  ";
const skuBersih = rawSku.trim().toUpperCase();
const namaProduk = "Kopi Arabika";
const hargaSatuan = 20000;
const jumlahBeli = 5;

let subtotal = 0;
for (let i = 1; i <= jumlahBeli; i++) {
  subtotal = subtotal + hargaSatuan;
  console.log(\`Pindai #\${i}: \${skuBersih} -> Rp \${subtotal}\`);
}

console.log(\`Subtotal \${namaProduk}: Rp \${subtotal}\`);`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Jalankan Ulang untuk Cek Subtotal',
            shellType: 'powershell',
            command: `node kasir.js`,
          },
        ],
        verification:
          'Terminal menampilkan 5 baris pindai (Pindai #1 sampai Pindai #5) dan berakhir dengan Subtotal Kopi Arabika: Rp 100000.',
      },
      {
        id: 'f05-lab-3',
        title: 'Tambahkan Diskon Member, PPN 11% Bulat & Cek Uang Bayar',
        goal: 'Melengkapi kasir.js dengan percabangan diskon member (&&), pembulatan Math.round(), switch metode bayar, dan pengecekan uang kembalian.',
        whyArchitecturally:
          'Membulatkan hasil persen dengan Math.round() menjaga semua nominal Rupiah tetap bilangan bulat, sedangkan pengecekan eksplisit mencegah status Lunas palsu saat uang pelanggan kurang.',
        fileSnippets: [
          {
            filePath: 'belajar-js-f05/kasir.js',
            language: 'javascript',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction: 'Ganti seluruh isi kasir.js dengan versi lengkap ini, simpan (Ctrl + S), lalu jalankan.',
            code: `// Kasir Console TokoKarsa - Versi Lengkap
const rawSku = "  kpi-01  ";
const skuBersih = rawSku.trim().toUpperCase();
const namaProduk = "Kopi Arabika";
const hargaSatuan = 20000;
const jumlahBeli = 5;
const isMember = true;
const metodeBayar = "TUNAI";
const uangBayar = 120000;

let subtotal = 0;
for (let i = 1; i <= jumlahBeli; i++) {
  subtotal = subtotal + hargaSatuan;
}

let persenDiskon = 0;
if (isMember && subtotal >= 200000) {
  persenDiskon = 15;
} else if (isMember && subtotal >= 100000) {
  persenDiskon = 10;
} else {
  persenDiskon = 0;
}

const potongan = Math.round(subtotal * (persenDiskon / 100));
const setelahDiskon = subtotal - potongan;
const ppn = Math.round(setelahDiskon * 0.11);
const totalAkhir = setelahDiskon + ppn;

console.log("=== STRUK TOKOKARSA ===");
console.log(\`Produk: \${skuBersih} - \${namaProduk} x\${jumlahBeli}\`);
console.log(\`Subtotal: Rp \${subtotal}\`);
console.log(\`Diskon (\${persenDiskon}%): Rp \${potongan}\`);
console.log(\`PPN 11%: Rp \${ppn}\`);
console.log(\`Total akhir: Rp \${totalAkhir}\`);

switch (metodeBayar) {
  case "TUNAI":
    console.log("Metode: Pembayaran Tunai");
    break;
  case "QRIS":
    console.log("Metode: Pembayaran QRIS");
    break;
  default:
    console.log("Metode: Belum dikenal");
}

if (uangBayar >= totalAkhir) {
  console.log("Status: Lunas");
  console.log(\`Kembalian: Rp \${uangBayar - totalAkhir}\`);
} else {
  console.log("Status: Uang kurang");
  console.log(\`Kekurangan: Rp \${totalAkhir - uangBayar}\`);
}`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Cetak Struk Lengkap di Terminal',
            shellType: 'powershell',
            command: `node kasir.js`,
          },
        ],
        verification:
          'Output mencetak Total akhir: Rp 99900, Metode: Pembayaran Tunai, Status: Lunas, dan Kembalian: Rp 20100.',
      },
      {
        id: 'f05-lab-4',
        title: 'Uji 3 Skenario Berbeda & Latih Debugging Mandiri',
        goal: 'Menguji apakah logika percabangan dan hitungan kasir.js benar pada skenario non-member, belanja besar, dan uang kurang.',
        whyArchitecturally:
          'Kode yang berjalan benar untuk satu contoh belum tentu bebas bug. Menguji beberapa skenario tepi (edge case — skenario pinggiran seperti bukan member, batas diskon pas, atau uang kurang) adalah kebiasaan wajib sebelum melanjutkan ke fase berikutnya.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Jalankan Setelah Setiap Perubahan Skenario',
            shellType: 'powershell',
            command: `node kasir.js`,
            warningNote:
              'Uji 3 perubahan satu per satu: (1) ubah isMember menjadi false -> Diskon harus 0%; (2) ubah jumlahBeli menjadi 10 dan isMember true -> Diskon harus 15%; (3) ubah uangBayar menjadi 50000 -> Status harus Uang kurang.',
          },
        ],
        practicalTips: [
          'Kalau hasil tidak sesuai perkiraan, tambahkan console.log("DEBUG:", subtotal, typeof subtotal) tepat sebelum perhitungan diskon untuk melihat nilai aslinya.',
          'Setelah selesai bereksperimen, hapus baris DEBUG sementara dan kembalikan nilai awal bila ingin menyimpannya sebagai contoh rapi.',
        ],
        verification:
          'Ketiga skenario menghasilkan diskon dan status pembayaran yang tepat tanpa error merah di terminal.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'node : The term \'node\' is not recognized',
        cause: 'Node.js belum terpasang atau terminal dibuka sebelum instalasi selesai.',
        fix: 'Instal Node.js LTS dari situs resmi nodejs.org, tutup lalu buka kembali VS Code / PowerShell, kemudian cek ulang dengan perintah node -v.',
      },
      {
        errorSignature: 'Cannot find module ...\\kasir.js',
        cause: 'Posisi terminal belum berada di dalam folder belajar-js-f05, atau file masih bernama kasir.js.txt.',
        fix: 'Jalankan perintah dir di PowerShell untuk memastikan kasir.js benar-benar ada di folder aktif. Jika belum, buat/simpan ulang dari VS Code dengan nama tepat kasir.js.',
      },
      {
        errorSignature: 'TypeError: Assignment to constant variable',
        cause: 'Mencoba mengubah nilai variabel yang dideklarasikan dengan const (misalnya subtotal).',
        fix: 'Ubah deklarasi variabel yang memang berubah nilainya dari const menjadi let.',
      },
    ],
  },
  // ============================================================================
  // FASE 06 — LOGIKA PEMROGRAMAN II: MODUL DATA TOKO (NODE.JS)
  // ============================================================================
  6: {
    title: 'Bangun Proyek Mini "Modul Data Toko" di Laptop Anda',
    subtitle:
      'Praktik mandiri menulis file JavaScript modul-toko.js memakai Node.js di PowerShell Windows: mengelola array of objects katalog serta fungsi cari produk, total stok, produk terlaris tanpa mutasi, dan total keranjang.',
    projectFolderStatus:
      'Tahap 06 · Modul Logika JavaScript Murni (Node.js di terminal, belum memakai browser/HTML)',
    folderTree: `belajar-js-f06/
└── modul-toko.js     # Katalog TokoKarsa + 4 fungsi utama (cari, stok, terlaris, keranjang)`,
    prerequisites: [
      'Node.js v20 atau v22+ sudah terpasang (cek di terminal dengan perintah: node -v)',
      'Sudah menyelesaikan Fase 05 atau memahami variabel, percabangan if, loop for, dan console.log',
      'Editor kode VS Code atau terminal Windows PowerShell biasa',
    ],
    steps: [
      {
        id: 'f06-lab-1',
        title: 'Buat Folder Latihan & Siapkan Data Katalog (Array of Objects)',
        goal: 'Membuat folder belajar-js-f06 dan menulis file modul-toko.js berisi struktur array of objects katalog produk yang seragam.',
        whyArchitecturally:
          'Memisahkan data katalog dari logika perhitungan memastikan seluruh fungsi (pencarian, stok, terlaris, keranjang) membaca satu sumber data yang konsisten.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Buat Folder belajar-js-f06 & Masuk ke Dalamnya',
            shellType: 'powershell',
            command: `mkdir belajar-js-f06
cd belajar-js-f06
node -v`,
            breakdowns: [
              {
                command: 'mkdir belajar-js-f06',
                meaning: 'Membuat folder khusus proyek mini Fase 06.',
              },
              {
                command: 'cd belajar-js-f06',
                meaning: 'Masuk ke dalam folder belajar-js-f06.',
              },
              {
                command: 'node -v',
                meaning: 'Memastikan Node.js siap digunakan.',
              },
            ],
          },
          {
            label: 'Blok 2 (PowerShell) — Jalankan modul-toko.js',
            shellType: 'powershell',
            command: `node modul-toko.js`,
            warningNote:
              'Buat dan simpan dulu isi file modul-toko.js di kotak kode bagian bawah (Ctrl + S), baru jalankan perintah ini di PowerShell.',
          },
        ],
        fileSnippets: [
          {
            filePath: 'belajar-js-f06/modul-toko.js',
            language: 'javascript',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file baru modul-toko.js di dalam folder belajar-js-f06, salin kode di bawah, lalu simpan (Ctrl + S).',
            code: `// Modul Data Toko TokoKarsa - Langkah 1
const katalog = [
  { sku: "KPI-01", nama: "Kopi Arabika", harga: 25000, stok: 10, terjual: 28 },
  { sku: "TEH-01", nama: "Teh Melati", harga: 12000, stok: 20, terjual: 42 },
  { sku: "ROT-01", nama: "Roti Gandum", harga: 18000, stok: 4, terjual: 19 },
];

console.log("=== KATALOG TOKOKARSA ===");
katalog.forEach((item) => {
  console.log(\`\${item.sku} | \${item.nama} | Rp \${item.harga} | Stok: \${item.stok}\`);
});`,
          },
        ],
        verification:
          'Terminal mencetak header === KATALOG TOKOKARSA === diikuti 3 baris produk lengkap dengan SKU, nama, harga, dan stok.',
      },
      {
        id: 'f06-lab-2',
        title: 'Tambahkan Fungsi cariProduk (find) & hitungTotalStok (reduce)',
        goal: 'Membuat dua fungsi yang bisa dipakai ulang untuk mencari satu barang berdasarkan SKU dan menghitung total stok seluruh barang dengan nilai awal 0.',
        whyArchitecturally:
          'Membungkus method find() dan reduce() ke dalam fungsi bernama jelas membuat kode mudah dibaca ulang serta aman saat dipanggil pada array kosong.',
        fileSnippets: [
          {
            filePath: 'belajar-js-f06/modul-toko.js',
            language: 'javascript',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction: 'Perbarui modul-toko.js dengan kode di bawah, simpan, lalu jalankan node modul-toko.js.',
            code: `// Modul Data Toko TokoKarsa - Langkah 2
const katalog = [
  { sku: "KPI-01", nama: "Kopi Arabika", harga: 25000, stok: 10, terjual: 28 },
  { sku: "TEH-01", nama: "Teh Melati", harga: 12000, stok: 20, terjual: 42 },
  { sku: "ROT-01", nama: "Roti Gandum", harga: 18000, stok: 4, terjual: 19 },
];

function cariProduk(daftar, sku) {
  return daftar.find((item) => item.sku === sku);
}

function hitungTotalStok(daftar) {
  return daftar.reduce((acc, item) => acc + item.stok, 0);
}

const hasil = cariProduk(katalog, "TEH-01");
console.log(\`Cari TEH-01: \${hasil ? hasil.nama : "Tidak ditemukan"}\`);
console.log(\`Total stok toko: \${hitungTotalStok(katalog)}\`);`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Jalankan Ulang modul-toko.js',
            shellType: 'powershell',
            command: `node modul-toko.js`,
            warningNote:
              'Simpan dulu pembaruan file modul-toko.js di kotak kode bagian bawah (Ctrl + S), baru jalankan perintah ini di PowerShell.',
          },
        ],
        verification:
          'Terminal menampilkan Cari TEH-01: Teh Melati dan Total stok toko: 34.',
      },
      {
        id: 'f06-lab-3',
        title: 'Lengkapi Produk Terlaris (slice().sort) & Total Keranjang',
        goal: 'Menambahkan fungsi cariProdukTerlaris() tanpa memutasi katalog asli dan fungsi hitungTotalKeranjang() yang menggabungkan reduce() dengan lookup cariProduk().',
        whyArchitecturally:
          'Salinan array lewat slice() menjaga katalog asli tetap rapi untuk bagian program lain, sedangkan guard if (!produk) mencegah error ketika ada SKU asing di keranjang.',
        fileSnippets: [
          {
            filePath: 'belajar-js-f06/modul-toko.js',
            language: 'javascript',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction: 'Ganti seluruh isi modul-toko.js dengan versi lengkap ini, simpan, lalu jalankan.',
            code: `// Modul Data Toko TokoKarsa - Versi Lengkap
const katalog = [
  { sku: "KPI-01", nama: "Kopi Arabika", harga: 25000, stok: 10, terjual: 28 },
  { sku: "TEH-01", nama: "Teh Melati", harga: 12000, stok: 20, terjual: 42 },
  { sku: "ROT-01", nama: "Roti Gandum", harga: 18000, stok: 4, terjual: 19 },
];

const keranjang = [
  { sku: "KPI-01", qty: 2 },
  { sku: "ROT-01", qty: 1 },
];

function cariProduk(daftar, sku) {
  return daftar.find((item) => item.sku === sku);
}

function hitungTotalStok(daftar) {
  return daftar.reduce((acc, item) => acc + item.stok, 0);
}

function cariProdukTerlaris(daftar) {
  if (daftar.length === 0) {
    return null;
  }
  const urut = daftar.slice().sort((a, b) => b.terjual - a.terjual);
  return urut[0];
}

function hitungTotalKeranjang(isi, daftar) {
  return isi.reduce((acc, item) => {
    const produk = cariProduk(daftar, item.sku);
    if (!produk) {
      return acc;
    }
    return acc + produk.harga * item.qty;
  }, 0);
}

const ditemukan = cariProduk(katalog, "TEH-01");
const terlaris = cariProdukTerlaris(katalog);
const perluRestock = katalog.filter((item) => item.stok <= 5).map((item) => item.nama);

console.log("=== RINGKASAN TOKOKARSA ===");
console.log(\`Cari TEH-01: \${ditemukan ? ditemukan.nama : "Tidak ditemukan"}\`);
console.log(\`Total stok: \${hitungTotalStok(katalog)}\`);
console.log(\`Terlaris: \${terlaris ? terlaris.nama : "Tidak ada"}\`);
console.log(\`Perlu restock: \${perluRestock.join(", ")}\`);
console.log(\`Total keranjang: Rp \${hitungTotalKeranjang(keranjang, katalog)}\`);
console.log(\`Urutan asli indeks 0 tetap: \${katalog[0].nama}\`);`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Cetak Ringkasan Lengkap Toko',
            shellType: 'powershell',
            command: `node modul-toko.js`,
            warningNote:
              'Simpan dulu seluruh isi modul-toko.js versi lengkap di kotak kode bagian bawah (Ctrl + S), baru jalankan perintah ini di PowerShell.',
          },
        ],
        verification:
          'Output menampilkan Total stok: 34, Terlaris: Teh Melati, Perlu restock: Roti Gandum, Total keranjang: Rp 68000, dan Urutan asli indeks 0 tetap: Kopi Arabika.',
      },
      {
        id: 'f06-lab-4',
        title: 'Uji 3 Kasus Pinggiran (Edge Case) Secara Mandiri',
        goal: 'Memastikan modul-toko.js tidak error saat menerima SKU yang tidak dikenal, keranjang kosong [], atau katalog kosong [].',
        whyArchitecturally:
          'Pengujian edge case membuktikan fungsi benar-benar tangguh, misalnya membuktikan reduce() dengan nilai awal 0 dan null guard bekerja sebagaimana mestinya.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Jalankan Ulang Setelah Menguji Skenario',
            shellType: 'powershell',
            command: `node modul-toko.js`,
            warningNote:
              'Uji 3 hal satu per satu: (1) cari SKU "ZZZ-99" -> harus mencetak Tidak ditemukan (bukan error); (2) ubah keranjang menjadi [] -> Total keranjang harus Rp 0; (3) panggil cariProdukTerlaris([]) -> harus mencetak Tidak ada.',
          },
        ],
        practicalTips: [
          'Kalau muncul error saat mencoba SKU tidak ditemukan, pastikan kamu mengecek kondisi (ditemukan ? ditemukan.nama : "Tidak ditemukan") sebelum membaca .nama.',
        ],
        verification:
          'Ketiga skenario edge case berjalan mulus tanpa satu pun pesan error merah di terminal.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'TypeError: Cannot read properties of undefined (reading ...)',
        cause: 'Membaca properti seperti hasil.nama dari hasil find() padahal barang tidak ditemukan (hasil bernilai undefined).',
        fix: 'Selalu cek if (hasil) atau gunakan ternary (hasil ? hasil.nama : "Tidak ditemukan") sebelum membaca propertinya.',
      },
      {
        errorSignature: 'TypeError: Reduce of empty array with no initial value',
        cause: 'Memanggil .reduce(...) pada array kosong [] tanpa menulis nilai awal di argumen kedua.',
        fix: 'Tambahkan nilai awal seperti , 0 setelah callback: daftar.reduce((acc, item) => acc + item.stok, 0).',
      },
      {
        errorSignature: 'Output fungsi tercetak undefined',
        cause: 'Lupa menulis kata kunci return di dalam fungsi biasa atau di dalam arrow function yang memakai kurung kurawal {}.',
        fix: 'Tambahkan return di depan nilai hasil yang ingin dikembalikan oleh fungsi.',
      },
    ],
  },
  // ============================================================================
  // FASE 16 — MANAJEMEN PRODUK TOKOKARSA FULL-STACK (VITE :5173 ↔ EXPRESS :4000 ↔ PG :5432)
  // ============================================================================
  16: {
    title: 'Proyek Mini: Manajemen Produk TokoKarsa Full-Stack (React + Express + PostgreSQL + Swagger)',
    subtitle:
      'Menyambungkan seluruh lapisan menjadi satu aplikasi full-stack nyata di folder `belajar-web/tokokarsa-fullstack/`: `server/` (Express 4 berlapis, `pg.Pool`, `.env` fail-fast, CORS whitelist, `/api/v1/products`, OpenAPI 3.1 + Swagger UI `/api/docs`) dan `client/` (Vite `:5173`, React + TS + Tailwind v4, proxy `/api`, CRUD produk 4 kondisi UI, `useSearchParams`, `AbortController`) ke database PostgreSQL `tokokarsa_dev` dari F14–F15.',
    projectFolderStatus:
      'Tahap 16 · Folder `belajar-web/tokokarsa-fullstack/` (3 proses: Vite :5173 ↔ Express :4000 ↔ PostgreSQL :5432)',
    folderTree: `belajar-web/tokokarsa-fullstack/
├── .gitignore                        # Abaikan node_modules/, dist/, .env
├── server/                           # Backend Express 4 + pg (:4000)
│   ├── .env.example                  # Template aman untuk Git
│   ├── .env                          # Rahasia lokal (UTF-8, di-.gitignore)
│   ├── package.json                  # Versi terkunci (express 4.21.2, pg 8.13.3, dll)
│   ├── tsconfig.json                 # strict: true
│   └── src/
│       ├── config/env.ts             # Validasi .env fail-fast
│       ├── db.ts                     # pg.Pool + shutdownDatabase()
│       ├── utils/errors.ts           # AppError, asyncHandler, errorHandler (4 argumen)
│       ├── docs/openapi.ts           # Spesifikasi OpenAPI 3.1 nyata
│       ├── repositories/products.repo.ts
│       ├── services/products.service.ts
│       ├── controllers/products.controller.ts
│       ├── routes/products.routes.ts
│       └── index.ts                  # Express + CORS + /api/v1 + /api/docs
└── client/                           # Frontend Vite + React + TS + Tailwind v4 (:5173)
    ├── .env.example                  # Contoh variabel publik VITE_*
    ├── package.json                  # Versi terkunci (vite 6.2.0, react 19.0.0, dll)
    ├── tsconfig.json
    ├── vite.config.ts                # Port 5173 + proxy /api -> http://localhost:4000
    ├── index.html
    └── src/
        ├── vite-env.d.ts             # Deklarasi tipe Vite untuk impor .css
        ├── index.css                 # @import "tailwindcss";
        ├── main.tsx                  # BrowserRouter
        ├── api/productsApi.ts        # Helper fetch bertipe + res.ok + AbortSignal
        └── App.tsx                   # CRUD + 4 kondisi UI + useSearchParams + AbortController`,
    architectureOverview: {
      whatWeBuild:
        'Aplikasi Manajemen Produk TokoKarsa end-to-end: UI React (`client/`) berbicara ke API Express 4 berlapis (`server/`) yang menyimpan dan membaca data permanen di PostgreSQL 16 (`tokokarsa_dev`) lengkap dengan dokumentasi interaktif OpenAPI 3.1 di `/api/docs`.',
      whyItMatters:
        'Inilah momen penting ketika seluruh fondasi Blok A–D (HTML/CSS/JS, TypeScript, React, Express, PostgreSQL) menyatu menjadi satu web full-stack utuh yang berjalan nyata di laptopmu.',
      flowSummary:
        'React (:5173) ──[Vite proxy /api · useSearchParams · AbortController]──▶ Express 4 Lapis + /api/v1 + /api/docs (:4000) ──[pg.Pool $1 / Number()]──▶ PostgreSQL 16 (:5432)',
      components: [
        {
          component: 'server/src/config/env.ts + db.ts',
          purpose: 'Fail-fast `DATABASE_URL` & `ALLOWED_ORIGIN`, kolam `pg.Pool`, dan *graceful shutdown* `pool.end()`.',
        },
        {
          component: '4 Lapis Backend + OpenAPI /api/docs',
          purpose: 'Route → Controller → Service → Repository untuk `/api/v1/products`, plus Swagger UI interaktif.',
        },
        {
          component: 'client/ (Vite Proxy + React CRUD)',
          purpose: '4 kondisi UI (`loading`/`error`/`empty`/`ready`), CRUD soft-delete anti double-submit, `useSearchParams`, dan `AbortController`.',
        },
      ],
    },
    prerequisites: [
      'Node.js v20 atau v22+ terpasang (`node -v`)',
      'PostgreSQL 16 berjalan di `localhost:5432` dengan user `tokokarsa` dan database `tokokarsa_dev` berisi tabel `categories` & `products` (`KPI-01`, `TEH-01`, `ROT-01`, `SUS-01`) hasil F14–F15',
      'VS Code terpasang untuk membuat seluruh file konfigurasi (`.env`, `.env.example`, `.gitignore`) dalam UTF-8 murni',
    ],
    steps: [
      {
        id: 'f16-lab-1',
        title: 'Siapkan Struktur Folder, .env Fail-Fast, pg.Pool & Error Handler',
        goal: 'Membuat folder `belajar-web/tokokarsa-fullstack/`, memasang paket terkunci di `server/`, serta menyiapkan `.gitignore`, `.env.example`, `.env`, `config/env.ts`, `db.ts`, dan `utils/errors.ts`.',
        whyArchitecturally:
          'Fondasi `.env` fail-fast, `pg.Pool`, dan error handler 4-argumen memastikan server langsung menangkap salah konfigurasi pada detik ke-0 dan tidak pernah membocorkan detail error PostgreSQL `500` ke browser.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell 5.1) — Buat Folder Proyek Full-Stack (1 Perintah per Baris)',
            shellType: 'powershell',
            command: `mkdir belajar-web\\tokokarsa-fullstack
cd belajar-web\\tokokarsa-fullstack
mkdir server
mkdir server\\src
mkdir server\\src\\config
mkdir server\\src\\utils
mkdir server\\src\\docs
mkdir server\\src\\repositories
mkdir server\\src\\services
mkdir server\\src\\controllers
mkdir server\\src\\routes
mkdir client
mkdir client\\src
mkdir client\\src\\api`,
            warningNote:
              'Jangan gunakan `&&` di PowerShell 5.1. Buat file `.gitignore`, `server/.env.example`, dan `server/.env` lewat panel kiri VS Code (UTF-8), JANGAN memakai `echo ... >`!',
            breakdowns: [
              {
                command: 'mkdir belajar-web\\tokokarsa-fullstack',
                meaning: 'Membuat folder induk proyek full-stack pertama TokoKarsa.',
              },
              {
                command: 'mkdir server\\src\\repositories ...',
                meaning: 'Menyiapkan struktur 4 lapisan backend (routes, controllers, services, repositories).',
              },
            ],
          },
          {
            label: 'Blok 2 (PowerShell 5.1) — Pasang Paket Server SETELAH Menyimpan File di Bawah',
            shellType: 'powershell',
            command: `cd server
npm.cmd install`,
            breakdowns: [
              {
                command: 'npm.cmd install',
                meaning: 'Memasang Express 4.21.2, pg 8.13.3, cors 2.8.5, dotenv 16.4.7, swagger-ui-express 5.0.1, dan TypeScript sesuai versi terkunci.',
              },
            ],
          },
        ],
        alternativeTrack: {
          primaryLabel: 'Windows (PowerShell 5.1)',
          secondaryLabel: 'macOS / Linux (Terminal bash)',
          secondaryTerminalBlocks: [
            {
              label: 'Blok 1 (bash) — Buat Folder & Pasang Paket Server',
              shellType: 'bash',
              command: `mkdir -p belajar-web/tokokarsa-fullstack/server/src/{config,utils,docs,repositories,services,controllers,routes} belajar-web/tokokarsa-fullstack/client/src/api
cd belajar-web/tokokarsa-fullstack/server`,
            },
            {
              label: 'Blok 2 (bash) — Jalankan SETELAH Menyimpan File Config Server',
              shellType: 'bash',
              command: `npm install`,
            },
          ],
        },
        fileSnippets: [
          {
            filePath: 'belajar-web/tokokarsa-fullstack/.gitignore',
            language: 'gitignore',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat lewat panel kiri VS Code (UTF-8 murni). Pastikan `.env` tidak pernah ter-commit ke Git.',
            code: `node_modules/
dist/
.env
*.local`,
          },
          {
            filePath: 'belajar-web/tokokarsa-fullstack/server/package.json',
            language: 'json',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Simpan manifest backend dengan versi paket terkunci.',
            code: `{
  "name": "tokokarsa-fullstack-server",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "cors": "2.8.5",
    "dotenv": "16.4.7",
    "express": "4.21.2",
    "pg": "8.13.3",
    "swagger-ui-express": "5.0.1"
  },
  "devDependencies": {
    "@types/cors": "2.8.17",
    "@types/express": "4.17.21",
    "@types/node": "22.13.10",
    "@types/pg": "8.11.11",
    "@types/swagger-ui-express": "4.1.7",
    "tsx": "4.19.3",
    "typescript": "5.8.2"
  }
}`,
          },
          {
            filePath: 'belajar-web/tokokarsa-fullstack/server/tsconfig.json',
            language: 'json',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Aturan TypeScript ketat untuk backend Express.',
            code: `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "types": ["node"]
  },
  "include": ["src/**/*.ts"]
}`,
          },
          {
            filePath: 'belajar-web/tokokarsa-fullstack/server/.env.example',
            language: 'ini',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Template aman yang boleh di-commit ke Git (berisi placeholder tanpa password asli). Buat lewat VS Code UTF-8.',
            code: `PORT=4000
ALLOWED_ORIGIN=http://localhost:5173
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/tokokarsa_dev`,
          },
          {
            filePath: 'belajar-web/tokokarsa-fullstack/server/.env',
            language: 'ini',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Salin template di atas ke `server/.env` lewat VS Code (UTF-8) lalu sesuaikan password user `tokokarsa` lokalmu. Jangan sampai menjadi `.env.txt`!',
            code: `PORT=4000
ALLOWED_ORIGIN=http://localhost:5173
DATABASE_URL=postgresql://tokokarsa:rahasia_lokal@localhost:5432/tokokarsa_dev`,
          },
          {
            filePath: 'belajar-web/tokokarsa-fullstack/server/src/config/env.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Modul validasi .env fail-fast saat server startup.',
            code: `import 'dotenv/config';

export interface ServerEnv {
  port: number;
  databaseUrl: string;
  allowedOrigins: string[];
}

function requireNonEmpty(name: string): string {
  const value = (process.env[name] ?? '').trim();
  if (value.length === 0) {
    throw new Error('[BOOT_FATAL] Environment variable ' + name + ' wajib diisi di server/.env');
  }
  return value;
}

function loadServerEnv(): ServerEnv {
  const portText = (process.env.PORT ?? '').trim() || '4000';
  const port = Number(portText);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('[BOOT_FATAL] PORT tidak valid: ' + portText);
  }

  const databaseUrl = requireNonEmpty('DATABASE_URL');
  if (!databaseUrl.startsWith('postgresql://') && !databaseUrl.startsWith('postgres://')) {
    throw new Error('[BOOT_FATAL] DATABASE_URL wajib diawali postgresql:// atau postgres://');
  }

  const allowedOrigins = requireNonEmpty('ALLOWED_ORIGIN')
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
  if (allowedOrigins.length === 0 || allowedOrigins.includes('*')) {
    throw new Error('[BOOT_FATAL] ALLOWED_ORIGIN tidak boleh kosong atau wildcard *');
  }

  return { port, databaseUrl, allowedOrigins };
}

export const env: ServerEnv = loadServerEnv();`,
          },
          {
            filePath: 'belajar-web/tokokarsa-fullstack/server/src/db.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Kolam koneksi PostgreSQL tunggal dan fungsi shutdown rapi.',
            code: `import { Pool } from 'pg';
import { env } from './config/env';

export const pool = new Pool({
  connectionString: env.databaseUrl,
  max: 10,
  idleTimeoutMillis: 30000,
});

export async function shutdownDatabase(): Promise<void> {
  await pool.end();
}`,
          },
          {
            filePath: 'belajar-web/tokokarsa-fullstack/server/src/utils/errors.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'AppError, wrapper asyncHandler Express 4, dan Centralized Error Handler 4-argumen.',
            code: `import type { NextFunction, Request, RequestHandler, Response } from 'express';

export class AppError extends Error {
  readonly statusCode: number;
  readonly code: string;
  readonly details: string[];

  constructor(statusCode: number, code: string, message: string, details: string[] = []) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

type AsyncRouteFn = (req: Request, res: Response, next: NextFunction) => Promise<void>;

export function asyncHandler(fn: AsyncRouteFn): RequestHandler {
  return (req: Request, res: Response, next: NextFunction): void => {
    Promise.resolve()
      .then(() => fn(req, res, next))
      .catch(next);
  };
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
        ...(err.details.length > 0 ? { details: err.details } : {}),
      },
    });
    return;
  }

  if (typeof err === 'object' && err !== null && 'code' in err && typeof err.code === 'string') {
    if (err.code === '23505') {
      res.status(409).json({
        error: { code: 'DUPLICATE_RESOURCE', message: 'SKU produk sudah terdaftar.' },
      });
      return;
    }
    if (err.code === '23503') {
      res.status(400).json({
        error: { code: 'INVALID_REFERENCE', message: 'Kategori produk tidak ditemukan.' },
      });
      return;
    }
  }

  console.error(
    JSON.stringify({
      ts: new Date().toISOString(),
      level: 'ERROR',
      event: 'unhandled_error',
      detail: err instanceof Error ? err.message : 'Unknown error',
    })
  );
  res.status(500).json({
    error: { code: 'INTERNAL_ERROR', message: 'Terjadi gangguan pada server.' },
  });
}`,
          },
        ],
        verification:
          'Folder `server/node_modules/` terbentuk tanpa error dan seluruh file konfigurasi (`.gitignore`, `.env.example`, `.env`, `env.ts`, `db.ts`, `errors.ts`) tersimpan rapi sebagai UTF-8.',
      },
      {
        id: 'f16-lab-2',
        title: 'Bangun Backend Berlapis 4 Lapis, OpenAPI 3.1 (/api/docs) & /api/v1/products',
        goal: 'Membuat Repository, Service, Controller, Route, dokumen OpenAPI 3.1 interaktif di `/api/docs`, lalu menjalankan dan menguji server Express di port `4000`.',
        whyArchitecturally:
          'Seluruh SQL `$1/$2`, konversi `BIGINT -> Number(...)`, filter `deleted_at IS NULL`, `ILIKE`, whitelist `ORDER BY`, dan `LIMIT/OFFSET` terpusat di Repository, sementara Swagger UI `/api/docs` membuat API langsung bisa diuji dari browser.',
        fileSnippets: [
          {
            filePath: 'belajar-web/tokokarsa-fullstack/server/src/repositories/products.repo.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Satu-satunya lapisan yang memegang pg.Pool dan SQL PostgreSQL.',
            code: `import type { Pool } from 'pg';

export interface ProductDbRow {
  id: string;
  sku: string;
  name: string;
  price: string;
  stock: number;
  category_id: string;
}

export interface Product {
  id: number;
  sku: string;
  name: string;
  price: number;
  stock: number;
  categoryId: number;
}

export interface CategoryOption {
  id: number;
  name: string;
}

export interface ProductListFilter {
  q?: string;
  categoryId?: number;
  sort?: string;
  order?: string;
  page: number;
  limit: number;
}

export interface ProductListResult {
  items: Product[];
  total: number;
}

export interface CreateProductData {
  sku: string;
  name: string;
  price: number;
  stock: number;
  categoryId: number;
}

export interface UpdateProductData {
  name?: string;
  price?: number;
  stock?: number;
  categoryId?: number;
}

const SORT_WHITELIST: Record<string, string> = {
  sku: 'sku',
  name: 'name',
  price: 'price',
  stock: 'stock',
};

function mapProductRow(row: ProductDbRow): Product {
  return {
    id: Number(row.id),
    sku: row.sku,
    name: row.name,
    price: Number(row.price),
    stock: row.stock,
    categoryId: Number(row.category_id),
  };
}

export class ProductRepository {
  private readonly pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async listCategories(): Promise<CategoryOption[]> {
    const res = await this.pool.query<{ id: string; name: string }>(
      'SELECT id, name FROM categories ORDER BY id ASC'
    );
    return res.rows.map((row) => ({ id: Number(row.id), name: row.name }));
  }

  async listActive(filter: ProductListFilter): Promise<ProductListResult> {
    const conditions: string[] = ['deleted_at IS NULL'];
    const values: Array<string | number> = [];

    const cleanQ = (filter.q ?? '').trim();
    if (cleanQ.length > 0) {
      values.push('%' + cleanQ + '%');
      const idx = values.length;
      conditions.push('(name ILIKE $' + idx + ' OR sku ILIKE $' + idx + ')');
    }

    if (typeof filter.categoryId === 'number' && filter.categoryId > 0) {
      values.push(filter.categoryId);
      const idx = values.length;
      conditions.push('category_id = $' + idx);
    }

    const whereClause = 'WHERE ' + conditions.join(' AND ');
    const sortCol = SORT_WHITELIST[filter.sort ?? ''] ?? 'sku';
    const sortDir = filter.order === 'desc' ? 'DESC' : 'ASC';
    const offset = (filter.page - 1) * filter.limit;

    const countRes = await this.pool.query<{ total: string }>(
      'SELECT COUNT(*) AS total FROM products ' + whereClause,
      values
    );

    const limitIdx = values.length + 1;
    const offsetIdx = values.length + 2;
    const dataRes = await this.pool.query<ProductDbRow>(
      'SELECT id, sku, name, price, stock, category_id FROM products ' +
        whereClause +
        ' ORDER BY ' +
        sortCol +
        ' ' +
        sortDir +
        ' LIMIT $' +
        limitIdx +
        ' OFFSET $' +
        offsetIdx,
      [...values, filter.limit, offset]
    );

    return {
      items: dataRes.rows.map(mapProductRow),
      total: Number(countRes.rows[0]?.total ?? '0'),
    };
  }

  async findActiveBySku(sku: string): Promise<Product | null> {
    const res = await this.pool.query<ProductDbRow>(
      'SELECT id, sku, name, price, stock, category_id FROM products WHERE sku = $1 AND deleted_at IS NULL',
      [sku]
    );
    return res.rows[0] ? mapProductRow(res.rows[0]) : null;
  }

  async create(input: CreateProductData): Promise<Product> {
    const res = await this.pool.query<ProductDbRow>(
      'INSERT INTO products (sku, name, price, stock, category_id) VALUES ($1, $2, $3, $4, $5) RETURNING id, sku, name, price, stock, category_id',
      [input.sku, input.name, input.price, input.stock, input.categoryId]
    );
    return mapProductRow(res.rows[0]);
  }

  async updateBySku(sku: string, input: UpdateProductData): Promise<Product | null> {
    const sets: string[] = [];
    const values: Array<string | number> = [];

    if (input.name !== undefined) {
      values.push(input.name);
      sets.push('name = $' + values.length);
    }
    if (input.price !== undefined) {
      values.push(input.price);
      sets.push('price = $' + values.length);
    }
    if (input.stock !== undefined) {
      values.push(input.stock);
      sets.push('stock = $' + values.length);
    }
    if (input.categoryId !== undefined) {
      values.push(input.categoryId);
      sets.push('category_id = $' + values.length);
    }

    if (sets.length === 0) {
      return this.findActiveBySku(sku);
    }

    values.push(sku);
    const skuIdx = values.length;
    const res = await this.pool.query<ProductDbRow>(
      'UPDATE products SET ' +
        sets.join(', ') +
        ' WHERE sku = $' +
        skuIdx +
        ' AND deleted_at IS NULL RETURNING id, sku, name, price, stock, category_id',
      values
    );
    return res.rows[0] ? mapProductRow(res.rows[0]) : null;
  }

  async softDeleteBySku(sku: string): Promise<Product | null> {
    const res = await this.pool.query<ProductDbRow>(
      'UPDATE products SET deleted_at = NOW() WHERE sku = $1 AND deleted_at IS NULL RETURNING id, sku, name, price, stock, category_id',
      [sku]
    );
    return res.rows[0] ? mapProductRow(res.rows[0]) : null;
  }
}`,
          },
          {
            filePath: 'belajar-web/tokokarsa-fullstack/server/src/services/products.service.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Aturan bisnis produk murni tanpa Express dan tanpa SQL.',
            code: `import type {
  CategoryOption,
  CreateProductData,
  Product,
  ProductListFilter,
  ProductRepository,
  UpdateProductData,
} from '../repositories/products.repo';
import { AppError } from '../utils/errors';

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
}

export interface ProductPageResponse {
  data: Product[];
  meta: PaginationMeta;
}

export class ProductService {
  private readonly repo: ProductRepository;

  constructor(repo: ProductRepository) {
    this.repo = repo;
  }

  async listCategories(): Promise<CategoryOption[]> {
    return this.repo.listCategories();
  }

  async listProducts(filter: ProductListFilter): Promise<ProductPageResponse> {
    const safePage = Math.max(1, Math.trunc(filter.page || 1));
    const safeLimit = Math.min(50, Math.max(1, Math.trunc(filter.limit || 10)));
    const { items, total } = await this.repo.listActive({
      ...filter,
      page: safePage,
      limit: safeLimit,
    });
    const totalPages = Math.max(1, Math.ceil(total / safeLimit));
    return {
      data: items,
      meta: {
        page: safePage,
        limit: safeLimit,
        total,
        totalPages,
        hasPrev: safePage > 1,
        hasNext: safePage < totalPages,
      },
    };
  }

  async createProduct(input: CreateProductData): Promise<Product> {
    return this.repo.create({
      ...input,
      sku: input.sku.trim().toUpperCase(),
      name: input.name.trim(),
    });
  }

  async updateProduct(rawSku: string, input: UpdateProductData): Promise<Product> {
    const sku = rawSku.trim().toUpperCase();
    const updated = await this.repo.updateBySku(sku, input);
    if (!updated) {
      throw new AppError(404, 'PRODUCT_NOT_FOUND', 'Produk aktif ' + sku + ' tidak ditemukan.');
    }
    return updated;
  }

  async archiveProduct(rawSku: string): Promise<Product> {
    const sku = rawSku.trim().toUpperCase();
    const archived = await this.repo.softDeleteBySku(sku);
    if (!archived) {
      throw new AppError(404, 'PRODUCT_NOT_FOUND', 'Produk aktif ' + sku + ' tidak ditemukan.');
    }
    return archived;
  }
}`,
          },
          {
            filePath: 'belajar-web/tokokarsa-fullstack/server/src/controllers/products.controller.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Penerjemah HTTP dengan validasi manual bertipe (tanpa library tambahan).',
            code: `import type { Request, Response } from 'express';
import type { CreateProductData, UpdateProductData } from '../repositories/products.repo';
import type { ProductService } from '../services/products.service';
import { AppError } from '../utils/errors';

function validateCreateBody(raw: unknown): CreateProductData {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Body JSON wajib berupa objek.');
  }
  const rec = raw as Record<string, unknown>;
  const details: string[] = [];

  const sku = typeof rec.sku === 'string' ? rec.sku.trim().toUpperCase() : '';
  if (sku.length < 3) details.push('sku minimal 3 karakter');

  const name = typeof rec.name === 'string' ? rec.name.trim() : '';
  if (name.length < 3) details.push('name minimal 3 karakter');

  const price = rec.price;
  if (typeof price !== 'number' || !Number.isInteger(price) || price <= 0) {
    details.push('price wajib bilangan bulat > 0');
  }

  const stock = rec.stock;
  if (typeof stock !== 'number' || !Number.isInteger(stock) || stock < 0) {
    details.push('stock wajib bilangan bulat >= 0');
  }

  const categoryId = rec.categoryId;
  if (typeof categoryId !== 'number' || !Number.isInteger(categoryId) || categoryId <= 0) {
    details.push('categoryId wajib bilangan bulat > 0');
  }

  if (details.length > 0) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Data produk tidak valid.', details);
  }

  return {
    sku,
    name,
    price: price as number,
    stock: stock as number,
    categoryId: categoryId as number,
  };
}

function validateUpdateBody(raw: unknown): UpdateProductData {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Body JSON wajib berupa objek.');
  }
  const rec = raw as Record<string, unknown>;
  const out: UpdateProductData = {};
  const details: string[] = [];

  if (rec.name !== undefined) {
    if (typeof rec.name !== 'string' || rec.name.trim().length < 3) {
      details.push('name minimal 3 karakter');
    } else {
      out.name = rec.name.trim();
    }
  }
  if (rec.price !== undefined) {
    if (typeof rec.price !== 'number' || !Number.isInteger(rec.price) || rec.price <= 0) {
      details.push('price wajib bilangan bulat > 0');
    } else {
      out.price = rec.price;
    }
  }
  if (rec.stock !== undefined) {
    if (typeof rec.stock !== 'number' || !Number.isInteger(rec.stock) || rec.stock < 0) {
      details.push('stock wajib bilangan bulat >= 0');
    } else {
      out.stock = rec.stock;
    }
  }
  if (rec.categoryId !== undefined) {
    if (typeof rec.categoryId !== 'number' || !Number.isInteger(rec.categoryId) || rec.categoryId <= 0) {
      details.push('categoryId wajib bilangan bulat > 0');
    } else {
      out.categoryId = rec.categoryId;
    }
  }

  if (details.length > 0) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Data perubahan tidak valid.', details);
  }
  return out;
}

export class ProductController {
  private readonly service: ProductService;

  constructor(service: ProductService) {
    this.service = service;
  }

  async listCategories(_req: Request, res: Response): Promise<void> {
    const categories = await this.service.listCategories();
    res.status(200).json({ data: categories });
  }

  async listProducts(req: Request, res: Response): Promise<void> {
    const q = typeof req.query.q === 'string' ? req.query.q : undefined;
    const rawCat = typeof req.query.categoryId === 'string' ? Number(req.query.categoryId) : NaN;
    const categoryId = Number.isInteger(rawCat) && rawCat > 0 ? rawCat : undefined;
    const sort = typeof req.query.sort === 'string' ? req.query.sort : undefined;
    const order = typeof req.query.order === 'string' ? req.query.order : undefined;
    const page = Number(req.query.page ?? 1) || 1;
    const limit = Number(req.query.limit ?? 10) || 10;

    const result = await this.service.listProducts({
      q,
      categoryId,
      sort,
      order,
      page,
      limit,
    });
    res.status(200).json(result);
  }

  async createProduct(req: Request, res: Response): Promise<void> {
    const input = validateCreateBody(req.body);
    const created = await this.service.createProduct(input);
    res.status(201).json({ data: created });
  }

  async updateProduct(req: Request, res: Response): Promise<void> {
    const input = validateUpdateBody(req.body);
    const updated = await this.service.updateProduct(String(req.params.sku ?? ''), input);
    res.status(200).json({ data: updated });
  }

  async archiveProduct(req: Request, res: Response): Promise<void> {
    const archived = await this.service.archiveProduct(String(req.params.sku ?? ''));
    res.status(200).json({ data: archived });
  }
}`,
          },
          {
            filePath: 'belajar-web/tokokarsa-fullstack/server/src/routes/products.routes.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Router Express berversi untuk produk & kategori.',
            code: `import { Router } from 'express';
import type { ProductController } from '../controllers/products.controller';
import { asyncHandler } from '../utils/errors';

export function createProductRouter(controller: ProductController): Router {
  const router = Router();
  router.get('/categories', asyncHandler((req, res) => controller.listCategories(req, res)));
  router.get('/products', asyncHandler((req, res) => controller.listProducts(req, res)));
  router.post('/products', asyncHandler((req, res) => controller.createProduct(req, res)));
  router.patch('/products/:sku', asyncHandler((req, res) => controller.updateProduct(req, res)));
  router.delete('/products/:sku', asyncHandler((req, res) => controller.archiveProduct(req, res)));
  return router;
}`,
          },
          {
            filePath: 'belajar-web/tokokarsa-fullstack/server/src/docs/openapi.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Dokumen kontrak OpenAPI 3.1 nyata untuk Swagger UI /api/docs.',
            code: `export const openApiSpec = {
  openapi: '3.1.0',
  info: {
    title: 'TokoKarsa Products API',
    version: '1.0.0',
    description: 'Kontrak REST API manajemen produk TokoKarsa berversi /api/v1.',
  },
  servers: [{ url: 'http://localhost:4000', description: 'Server Express Lokal' }],
  paths: {
    '/api/v1/health': {
      get: {
        summary: 'Cek kesehatan API dan koneksi PostgreSQL',
        responses: {
          '200': { description: 'Server dan database terhubung' },
          '503': { description: 'Database tidak dapat dihubungi' },
        },
      },
    },
    '/api/v1/categories': {
      get: {
        summary: 'Daftar kategori produk TokoKarsa',
        responses: { '200': { description: 'Daftar kategori' } },
      },
    },
    '/api/v1/products': {
      get: {
        summary: 'Daftar produk aktif (pagination, filter, search & sort)',
        parameters: [
          { name: 'q', in: 'query', schema: { type: 'string' }, description: 'Cari nama atau SKU' },
          { name: 'categoryId', in: 'query', schema: { type: 'integer' } },
          { name: 'sort', in: 'query', schema: { type: 'string', enum: ['sku', 'name', 'price', 'stock'] } },
          { name: 'order', in: 'query', schema: { type: 'string', enum: ['asc', 'desc'] } },
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 5, maximum: 50 } },
        ],
        responses: { '200': { description: 'Daftar produk beserta meta pagination' } },
      },
      post: {
        summary: 'Tambah produk baru',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/CreateProductInput' },
            },
          },
        },
        responses: {
          '201': { description: 'Produk berhasil dibuat' },
          '400': { description: 'Validasi gagal' },
          '409': { description: 'SKU duplikat' },
        },
      },
    },
    '/api/v1/products/{sku}': {
      patch: {
        summary: 'Edit data produk aktif berdasarkan SKU',
        parameters: [{ name: 'sku', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          '200': { description: 'Produk diperbarui' },
          '404': { description: 'Produk aktif tidak ditemukan' },
        },
      },
      delete: {
        summary: 'Soft-delete (arsipkan) produk aktif berdasarkan SKU',
        parameters: [{ name: 'sku', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          '200': { description: 'Produk diarsipkan (deleted_at terisi)' },
          '404': { description: 'Produk aktif tidak ditemukan' },
        },
      },
    },
  },
  components: {
    schemas: {
      Product: {
        type: 'object',
        required: ['id', 'sku', 'name', 'price', 'stock', 'categoryId'],
        properties: {
          id: { type: 'integer', example: 1 },
          sku: { type: 'string', example: 'KPI-01' },
          name: { type: 'string', example: 'Kopi Arabika 250g' },
          price: { type: 'integer', example: 45000 },
          stock: { type: 'integer', example: 12 },
          categoryId: { type: 'integer', example: 1 },
        },
      },
      CreateProductInput: {
        type: 'object',
        required: ['sku', 'name', 'price', 'stock', 'categoryId'],
        properties: {
          sku: { type: 'string', example: 'GUL-01' },
          name: { type: 'string', example: 'Gula Aren 500g' },
          price: { type: 'integer', example: 25000 },
          stock: { type: 'integer', example: 10 },
          categoryId: { type: 'integer', example: 1 },
        },
      },
      ErrorResponse: {
        type: 'object',
        required: ['error'],
        properties: {
          error: {
            type: 'object',
            required: ['code', 'message'],
            properties: {
              code: { type: 'string', example: 'VALIDATION_ERROR' },
              message: { type: 'string', example: 'Data produk tidak valid.' },
            },
          },
        },
      },
    },
  },
};`,
          },
          {
            filePath: 'belajar-web/tokokarsa-fullstack/server/src/index.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Titik masuk server Express: CORS whitelist, structured log, /api/v1, Swagger UI /api/docs, dan graceful shutdown.',
            code: `import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import swaggerUi from 'swagger-ui-express';
import { env } from './config/env';
import { ProductController } from './controllers/products.controller';
import { pool, shutdownDatabase } from './db';
import { openApiSpec } from './docs/openapi';
import { ProductRepository } from './repositories/products.repo';
import { createProductRouter } from './routes/products.routes';
import { ProductService } from './services/products.service';
import { errorHandler } from './utils/errors';

const app = express();

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || env.allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error('CORS_ORIGIN_BLOCKED'));
    },
  })
);
app.use(express.json());

app.use((req: Request, res: Response, next: NextFunction) => {
  const startedAt = Date.now();
  res.on('finish', () => {
    console.log(
      JSON.stringify({
        ts: new Date().toISOString(),
        level: 'INFO',
        event: 'http_request',
        method: req.method,
        path: req.path,
        status: res.statusCode,
        durationMs: Date.now() - startedAt,
      })
    );
  });
  next();
});

app.get('/api/v1/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({ status: 'ok', database: 'connected' });
  } catch {
    res.status(503).json({ error: { code: 'DB_UNAVAILABLE', message: 'Database belum aktif.' } });
  }
});

app.get('/api/openapi.json', (_req, res) => {
  res.status(200).json(openApiSpec);
});
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(openApiSpec));

const productRepo = new ProductRepository(pool);
const productService = new ProductService(productRepo);
const productController = new ProductController(productService);
app.use('/api/v1', createProductRouter(productController));

app.use(errorHandler);

const server = app.listen(env.port, () => {
  console.log('[SERVER] Express aktif di http://localhost:' + env.port);
  console.log('[DOCS] Swagger UI aktif di http://localhost:' + env.port + '/api/docs');
});

async function handleShutdown(): Promise<void> {
  server.close();
  await shutdownDatabase();
  process.exit(0);
}

process.on('SIGINT', () => {
  void handleShutdown();
});
process.on('SIGTERM', () => {
  void handleShutdown();
});`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (Tab Terminal 1 di server/) — Cek Tipe & Nyalakan Express :4000',
            shellType: 'powershell',
            command: `npm.cmd run typecheck
npm.cmd run dev`,
            warningNote: 'Biarkan Tab Terminal 1 ini tetap menyala menjaga port 4000!',
          },
          {
            label: 'Blok 2 (Tab Terminal 2 Baru) — Uji /api/v1/products dengan curl.exe & Invoke-RestMethod',
            shellType: 'powershell',
            command: `curl.exe -i "http://localhost:4000/api/v1/products?limit=2&page=1"
Invoke-RestMethod -Uri "http://localhost:4000/api/v1/health"`,
          },
        ],
        alternativeTrack: {
          primaryLabel: 'Windows (PowerShell 5.1)',
          secondaryLabel: 'macOS / Linux (Terminal bash)',
          secondaryTerminalBlocks: [
            {
              label: 'Blok 1 (Tab Terminal 1 di server/) — Cek Tipe & Jalankan',
              shellType: 'bash',
              command: `npm run typecheck
npm run dev`,
            },
            {
              label: 'Blok 2 (Tab Terminal 2) — Uji Endpoint',
              shellType: 'bash',
              command: `curl -i "http://localhost:4000/api/v1/products?limit=2&page=1"`,
            },
          ],
        },
        verification:
          'Buka `http://localhost:4000/api/docs` di browser: halaman Swagger UI interaktif muncul lengkap dengan tombol **Try it out** untuk `/api/v1/products`, dan `curl.exe` mengembalikan JSON `{ data: [...], meta: {...} }` dengan status `200 OK`.',
      },
      {
        id: 'f16-lab-3',
        title: 'Siapkan Frontend client/ (Vite :5173 + Tailwind v4 + Proxy /api + Client API)',
        goal: 'Menyiapkan proyek React + TypeScript + Tailwind CSS v4 dengan proxy `/api` ke `http://localhost:4000`, React Router (`BrowserRouter`), dan helper API `productsApi.ts`.',
        whyArchitecturally:
          'Proxy `/api` di `vite.config.ts` membuat pemanggilan API di development bersifat same-origin bebas error CORS, sedangkan `productsApi.ts` menyatukan guard `!res.ok` dan dukungan `AbortSignal` untuk seluruh operasi CRUD.',
        fileSnippets: [
          {
            filePath: 'belajar-web/tokokarsa-fullstack/client/.env.example',
            language: 'ini',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Hanya boleh memuat nilai publik berawalan VITE_.',
            code: `VITE_APP_NAME=TokoKarsa POS`,
          },
          {
            filePath: 'belajar-web/tokokarsa-fullstack/client/package.json',
            language: 'json',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Manifest frontend React 19 + Router 7 + Tailwind v4 + Vite 6 terkunci.',
            code: `{
  "name": "tokokarsa-fullstack-client",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "react": "19.0.0",
    "react-dom": "19.0.0",
    "react-router-dom": "7.1.5"
  },
  "devDependencies": {
    "@tailwindcss/vite": "4.0.9",
    "@types/react": "19.0.0",
    "@types/react-dom": "19.0.0",
    "@vitejs/plugin-react": "4.3.4",
    "tailwindcss": "4.0.9",
    "typescript": "5.8.2",
    "vite": "6.2.0"
  }
}`,
          },
          {
            filePath: 'belajar-web/tokokarsa-fullstack/client/tsconfig.json',
            language: 'json',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Konfigurasi TypeScript ketat untuk client React.',
            code: `{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}`,
          },
          {
            filePath: 'belajar-web/tokokarsa-fullstack/client/vite.config.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Jalankan Vite di port 5173 dan teruskan /api ke Express :4000.',
            code: `import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
});`,
          },
          {
            filePath: 'belajar-web/tokokarsa-fullstack/client/index.html',
            language: 'html',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Dokumen HTML root untuk Vite.',
            code: `<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>TokoKarsa · Manajemen Produk Full-Stack</title>
  </head>
  <body class="bg-slate-50 text-slate-900">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`,
          },
          {
            filePath: 'belajar-web/tokokarsa-fullstack/client/src/vite-env.d.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Tambahkan deklarasi tipe klien Vite agar `tsc --noEmit` mengenali `import "./index.css"`.',
            code: `/// <reference types="vite/client" />`,
          },
          {
            filePath: 'belajar-web/tokokarsa-fullstack/client/src/index.css',
            language: 'css',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Aktifkan Tailwind CSS v4.',
            code: `@import "tailwindcss";`,
          },
          {
            filePath: 'belajar-web/tokokarsa-fullstack/client/src/main.tsx',
            language: 'tsx',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Bungkus App dengan BrowserRouter agar useSearchParams bekerja.',
            code: `import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);`,
          },
          {
            filePath: 'belajar-web/tokokarsa-fullstack/client/src/api/productsApi.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Helper CRUD bertipe ke /api/v1 dengan guard res.ok dan dukungan AbortSignal.',
            code: `export interface Product {
  id: number;
  sku: string;
  name: string;
  price: number;
  stock: number;
  categoryId: number;
}

export interface CategoryOption {
  id: number;
  name: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
}

export interface ProductPageResponse {
  data: Product[];
  meta: PaginationMeta;
}

export interface ProductPayload {
  sku: string;
  name: string;
  price: number;
  stock: number;
  categoryId: number;
}

export class ApiClientError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

async function requestRawJson(url: string, init?: RequestInit): Promise<unknown> {
  const res = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  });
  const payload: unknown = await res.json().catch(() => null);
  if (!res.ok) {
    const errBody =
      typeof payload === 'object' && payload !== null
        ? (payload as { error?: { code?: string; message?: string } })
        : {};
    throw new ApiClientError(
      res.status,
      errBody.error?.code ?? 'HTTP_ERROR',
      errBody.error?.message ?? 'Permintaan gagal diproses.'
    );
  }
  return payload;
}

export async function fetchCategories(): Promise<CategoryOption[]> {
  const body = (await requestRawJson('/api/v1/categories')) as { data: CategoryOption[] };
  return body.data;
}

export async function fetchProducts(
  queryString: string,
  signal: AbortSignal
): Promise<ProductPageResponse> {
  const url = queryString ? '/api/v1/products?' + queryString : '/api/v1/products';
  return (await requestRawJson(url, { signal })) as ProductPageResponse;
}

export async function createProduct(payload: ProductPayload): Promise<Product> {
  const body = (await requestRawJson('/api/v1/products', {
    method: 'POST',
    body: JSON.stringify(payload),
  })) as { data: Product };
  return body.data;
}

export async function updateProduct(
  sku: string,
  payload: Partial<Omit<ProductPayload, 'sku'>>
): Promise<Product> {
  const body = (await requestRawJson('/api/v1/products/' + encodeURIComponent(sku), {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })) as { data: Product };
  return body.data;
}

export async function archiveProduct(sku: string): Promise<Product> {
  const body = (await requestRawJson('/api/v1/products/' + encodeURIComponent(sku), {
    method: 'DELETE',
  })) as { data: Product };
  return body.data;
}`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (Tab Terminal 2 di belajar-web\\tokokarsa-fullstack\\client) — Pasang Paket Client',
            shellType: 'powershell',
            command: `cd client
npm.cmd install`,
          },
        ],
        alternativeTrack: {
          primaryLabel: 'Windows (PowerShell 5.1)',
          secondaryLabel: 'macOS / Linux (Terminal bash)',
          secondaryTerminalBlocks: [
            {
              label: 'Blok 1 (Tab Terminal 2) — Pasang Paket Client',
              shellType: 'bash',
              command: `cd client
npm install`,
            },
          ],
        },
        verification:
          'Folder `client/node_modules/` terbentuk bersih dan `client/vite.config.ts` mengarah ke port `5173` dengan proxy `/api` → `http://localhost:4000`.',
      },
      {
        id: 'f16-lab-4',
        title: 'Halaman Manajemen Produk Full-Stack & Verifikasi End-to-End 3 Proses',
        goal: 'Menulis `client/src/App.tsx` dengan CRUD penuh, 4 kondisi UI, `useSearchParams`, `AbortController`, lalu memverifikasi seluruh alur dari browser `:5173` hingga PostgreSQL `:5432`.',
        whyArchitecturally:
          'Menguji aplikasi nyata di DevTools Network, Swagger UI `/api/docs`, dan `psql.exe` membuktikan seluruh perubahan UI benar-benar tersimpan di PostgreSQL dan bertahan saat halaman di-refresh.',
        fileSnippets: [
          {
            filePath: 'belajar-web/tokokarsa-fullstack/client/src/App.tsx',
            language: 'tsx',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Halaman utama Manajemen Produk TokoKarsa Full-Stack.',
            code: `import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  archiveProduct,
  createProduct,
  fetchCategories,
  fetchProducts,
  updateProduct,
  type CategoryOption,
  type PaginationMeta,
  type Product,
} from './api/productsApi';

export default function App() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get('q') ?? '';
  const categoryId = searchParams.get('categoryId') ?? '';
  const sort = searchParams.get('sort') ?? 'sku';
  const order = searchParams.get('order') ?? 'asc';
  const page = Math.max(1, Number(searchParams.get('page') ?? '1') || 1);

  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [items, setItems] = useState<Product[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>({
    page: 1,
    limit: 5,
    total: 0,
    totalPages: 1,
    hasPrev: false,
    hasNext: false,
  });
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);

  const [editingSku, setEditingSku] = useState<string | null>(null);
  const [sku, setSku] = useState('');
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [formCategoryId, setFormCategoryId] = useState('1');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    fetchCategories()
      .then((rows) => {
        setCategories(rows);
        if (rows[0]) setFormCategoryId(String(rows[0].id));
      })
      .catch(() => {
        setCategories([]);
      });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams();
    if (q.trim()) params.set('q', q.trim());
    if (categoryId) params.set('categoryId', categoryId);
    params.set('sort', sort);
    params.set('order', order);
    params.set('page', String(page));
    params.set('limit', '5');

    setLoading(true);
    setErrorMsg(null);

    fetchProducts(params.toString(), controller.signal)
      .then((res) => {
        setItems(res.data);
        setMeta(res.meta);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        setErrorMsg(err instanceof Error ? err.message : 'Gagal memuat daftar produk.');
        setLoading(false);
      });

    return () => controller.abort();
  }, [q, categoryId, sort, order, page, reloadTick]);

  const updateFilter = (patch: Record<string, string | null>, resetPage = true) => {
    const next = new URLSearchParams(searchParams);
    for (const [key, val] of Object.entries(patch)) {
      if (val === null || val.trim().length === 0) {
        next.delete(key);
      } else {
        next.set(key, val);
      }
    }
    if (resetPage) next.set('page', '1');
    setSearchParams(next);
  };

  const resetForm = () => {
    setEditingSku(null);
    setSku('');
    setName('');
    setPrice('');
    setStock('');
    setFormError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setFormError(null);
    setSubmitting(true);
    try {
      const payload = {
        sku: sku.trim().toUpperCase(),
        name: name.trim(),
        price: Number(price),
        stock: Number(stock),
        categoryId: Number(formCategoryId),
      };
      if (editingSku) {
        const updated = await updateProduct(editingSku, {
          name: payload.name,
          price: payload.price,
          stock: payload.stock,
          categoryId: payload.categoryId,
        });
        setItems((prev) => prev.map((item) => (item.sku === editingSku ? updated : item)));
      } else {
        await createProduct(payload);
        setReloadTick((t) => t + 1);
      }
      resetForm();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Gagal menyimpan produk.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleArchive = async (targetSku: string) => {
    try {
      await archiveProduct(targetSku);
      setItems((prev) => prev.filter((item) => item.sku !== targetSku));
      setReloadTick((t) => t + 1);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal mengarsipkan produk.');
    }
  };

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-6">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">TokoKarsa · Manajemen Produk</h1>
          <p className="text-sm text-slate-600">
            React (:5173) ↔ Express 4 /api/v1 (:4000) ↔ PostgreSQL (:5432)
          </p>
        </div>
        <a
          href="http://localhost:4000/api/docs"
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          Buka Swagger UI (/api/docs)
        </a>
      </header>

      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-base font-semibold">
          {editingSku ? 'Edit Produk: ' + editingSku : 'Tambah Produk Baru'}
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 sm:grid-cols-6">
          <input
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            disabled={editingSku !== null}
            placeholder="SKU (GUL-01)"
            className="rounded border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
          />
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama produk"
            className="rounded border border-slate-300 px-3 py-2 text-sm sm:col-span-2"
          />
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Harga"
            className="rounded border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            placeholder="Stok"
            className="rounded border border-slate-300 px-3 py-2 text-sm"
          />
          <select
            value={formCategoryId}
            onChange={(e) => setFormCategoryId(e.target.value)}
            className="rounded border border-slate-300 px-3 py-2 text-sm"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          <div className="flex gap-2 sm:col-span-6">
            <button
              type="submit"
              disabled={submitting}
              className="rounded bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
            >
              {submitting ? 'Menyimpan...' : editingSku ? 'Simpan Perubahan' : 'Tambah Produk'}
            </button>
            {editingSku && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded border border-slate-300 px-4 py-2 text-sm"
              >
                Batal Edit
              </button>
            )}
          </div>
          {formError && (
            <p className="text-sm font-medium text-red-700 sm:col-span-6">{formError}</p>
          )}
        </form>
      </section>

      <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
          <input
            value={q}
            onChange={(e) => updateFilter({ q: e.target.value })}
            placeholder="Cari nama atau SKU..."
            className="rounded border border-slate-300 px-3 py-2 text-sm sm:col-span-2"
          />
          <select
            value={categoryId}
            onChange={(e) => updateFilter({ categoryId: e.target.value })}
            className="rounded border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="">Semua Kategori</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          <select
            value={sort + ':' + order}
            onChange={(e) => {
              const [nextSort, nextOrder] = e.target.value.split(':');
              updateFilter({ sort: nextSort, order: nextOrder });
            }}
            className="rounded border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="sku:asc">SKU (A–Z)</option>
            <option value="name:asc">Nama (A–Z)</option>
            <option value="price:asc">Harga Termurah</option>
            <option value="price:desc">Harga Termahal</option>
            <option value="stock:desc">Stok Terbanyak</option>
          </select>
        </div>

        {loading && <p className="py-8 text-center text-sm text-slate-500">Memuat katalog...</p>}

        {!loading && errorMsg && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            <p className="font-semibold">Gagal memuat produk</p>
            <p>{errorMsg}</p>
            <button
              type="button"
              onClick={() => setReloadTick((t) => t + 1)}
              className="mt-2 rounded bg-red-700 px-3 py-1 text-xs font-medium text-white"
            >
              Coba Lagi
            </button>
          </div>
        )}

        {!loading && !errorMsg && items.length === 0 && (
          <p className="py-8 text-center text-sm text-slate-500">
            Belum ada produk aktif yang cocok dengan pencarianmu.
          </p>
        )}

        {!loading && !errorMsg && items.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="py-2 pr-3">SKU</th>
                  <th className="py-2 pr-3">Nama Produk</th>
                  <th className="py-2 pr-3">Harga</th>
                  <th className="py-2 pr-3">Stok</th>
                  <th className="py-2 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((item) => (
                  <tr key={item.sku}>
                    <td className="py-2.5 pr-3 font-mono font-medium">{item.sku}</td>
                    <td className="py-2.5 pr-3">{item.name}</td>
                    <td className="py-2.5 pr-3">Rp {item.price.toLocaleString('id-ID')}</td>
                    <td className="py-2.5 pr-3">{item.stock}</td>
                    <td className="space-x-2 py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingSku(item.sku);
                          setSku(item.sku);
                          setName(item.name);
                          setPrice(String(item.price));
                          setStock(String(item.stock));
                          setFormCategoryId(String(item.categoryId));
                          setFormError(null);
                        }}
                        className="rounded border border-slate-300 px-2.5 py-1 text-xs hover:bg-slate-100"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleArchive(item.sku)}
                        className="rounded border border-red-200 px-2.5 py-1 text-xs text-red-700 hover:bg-red-50"
                      >
                        Arsipkan
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-sm text-slate-600">
          <span>
            Halaman {meta.page} dari {meta.totalPages} · Total {meta.total} produk aktif
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={!meta.hasPrev}
              onClick={() => updateFilter({ page: String(meta.page - 1) }, false)}
              className="rounded border border-slate-300 px-3 py-1 disabled:opacity-40"
            >
              Sebelumnya
            </button>
            <button
              type="button"
              disabled={!meta.hasNext}
              onClick={() => updateFilter({ page: String(meta.page + 1) }, false)}
              className="rounded border border-slate-300 px-3 py-1 disabled:opacity-40"
            >
              Berikutnya
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (Tab Terminal 2 di client/) — Cek Tipe & Nyalakan Vite :5173',
            shellType: 'powershell',
            command: `npm.cmd run typecheck
npm.cmd run dev`,
            warningNote: 'Pastikan Tab Terminal 1 (Express :4000) dan servis PostgreSQL 16 (:5432) tetap menyala!',
          },
          {
            label: 'Blok 2 (Tab Terminal 3) — Cek Data Asli & Soft-Delete di PostgreSQL',
            shellType: 'powershell',
            command: `& "C:\\Program Files\\PostgreSQL\\16\\bin\\psql.exe" "postgresql://tokokarsa:rahasia_lokal@localhost:5432/tokokarsa_dev" -c "SELECT sku, name, price, stock, deleted_at FROM products ORDER BY id;"`,
          },
        ],
        alternativeTrack: {
          primaryLabel: 'Windows (PowerShell 5.1)',
          secondaryLabel: 'macOS / Linux (Terminal bash)',
          secondaryTerminalBlocks: [
            {
              label: 'Blok 1 (Tab Terminal 2 di client/) — Cek Tipe & Nyalakan Vite :5173',
              shellType: 'bash',
              command: `npm run typecheck
npm run dev`,
            },
            {
              label: 'Blok 2 (Tab Terminal 3) — Verifikasi Data PostgreSQL',
              shellType: 'bash',
              command: `psql "postgresql://tokokarsa:rahasia_lokal@localhost:5432/tokokarsa_dev" -c "SELECT sku, name, price, stock, deleted_at FROM products ORDER BY id;"`,
            },
          ],
        },
        verification:
          'Buka `http://localhost:5173`: tambah produk baru (`GUL-01`), refresh browser (data tetap ada!), cari `"kopi"` (URL berubah ke `?q=kopi&page=1`), edit harga, lalu klik **Arsipkan** dan cek `psql` untuk memastikan kolom `deleted_at` terisi (bukan terhapus permanen).',
      },
    ],
    troubleshooting: [
      {
        errorSignature: '[BOOT_FATAL] Environment variable DATABASE_URL wajib diisi di server/.env',
        cause: 'File `server/.env` belum dibuat, tersembunyi bernama `.env.txt`, atau terbuat memakai `echo ... >` (encoding UTF-16 LE BOM).',
        fix: 'Buat ulang `server/.env` langsung lewat panel kiri VS Code (UTF-8), salin dari `.env.example`, lalu jalankan `dir server` untuk memastikan namanya persis `.env`.',
      },
      {
        errorSignature: 'CORS policy: blocked by CORS policy (saat memanggil :4000 langsung)',
        cause: 'Origin frontend (`http://localhost:5173`) belum tercantum pada `ALLOWED_ORIGIN` di `server/.env`.',
        fix: 'Gunakan path relatif `/api/v1/...` lewat Vite proxy di development, dan pastikan `ALLOWED_ORIGIN=http://localhost:5173` sesuai tanpa spasi atau wildcard `*`.',
      },
      {
        errorSignature: 'GET /api/v1/products -> 502 / ECONNREFUSED 127.0.0.1:4000',
        cause: 'Tab Terminal 1 (`server/`) belum dijalankan atau berhenti karena error startup.',
        fix: 'Buka Tab Terminal 1, baca pesan errornya, perbaiki bila perlu, lalu jalankan `npm.cmd run dev`.',
      },
      {
        errorSignature: 'TypeError / NaN saat menjumlahkan harga produk di frontend',
        cause: 'Mapper di backend lupa mengonversi `BIGINT` (`price`, `id`, `COUNT(*)`) memakai `Number(...)`.',
        fix: 'Periksa `mapProductRow` di `server/src/repositories/products.repo.ts` dan pastikan memakai `Number(row.price)`.',
      },
    ],
  },

  // ============================================================================
  // FASE 04 — LANDING PAGE TOKO KARSA RESPONSIF & PRATINJAU KASIR 2 KOLOM
  // ============================================================================
  4: {
    title: 'Landing Page Responsif "Toko Karsa" & Pratinjau Layar Kasir 2 Kolom (F03 → F04)',
    subtitle:
      'Proyek mini Fase 04: melanjutkan folder belajar-web/toko-karsa/ dari Fase 03 agar tampil adaptif di ponsel, tablet, dan laptop memakai Flexbox, CSS Grid (auto-fit & grid-template-areas), gambar responsif, serta Mobile-First @media query — lengkap dengan halaman pratinjau kasir 2 kolom.',
    projectFolderStatus:
      'Tahap 04 · Melanjutkan folder belajar-web/toko-karsa/ dari Fase 03 (menambah kasir.html & memperbarui layout responsif)',
    folderTree: `belajar-web/
├── catatan/
│   ├── rencana-belajar.txt       # Dari Fase 00
│   └── investigasi-devtools.txt  # Dari Fase 01
└── toko-karsa/
    ├── index.html                # Diperbarui: hero, grid kartu produk & area tata letak
    ├── tentang.html              # Diperbarui: navbar seragam & tautan ./kasir.html
    ├── kasir.html                # BARU: pratinjau layar kasir 2 kolom statis
    ├── styles.css                # Diperbarui: Flexbox, CSS Grid, Mobile-First @media
    └── gambar/
        └── kopi-arabika.svg      # Ilustrasi lokal offline`,
    prerequisites: [
      'Folder belajar-web/toko-karsa/ hasil proyek mini Fase 03 sudah berisi index.html, tentang.html, dan styles.css',
      'VS Code dengan ekstensi Live Server & Prettier aktif',
      'Pemahaman dasar membuka DevTools tab Elements dari Fase 01 dan Box Model dari Fase 03',
    ],
    steps: [
      {
        id: 'f04-lab-1',
        title: 'Siapkan Struktur Landing Page Responsif di index.html',
        goal: 'Masuk ke folder toko-karsa lewat PowerShell dan memperbarui index.html dengan navbar Flexbox, area header–sidebar–konten, grid kartu produk, serta tautan menuju halaman pratinjau kasir (./kasir.html).',
        whyArchitecturally:
          'HTML yang rapi dengan pembungkus semantik memudahkan CSS Grid menata ulang susunan area antar-ukuran layar tanpa mengubah isi teks.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Masuk ke Folder toko-karsa & Buka VS Code',
            shellType: 'powershell',
            command: `cd belajar-web/toko-karsa
dir
code .`,
            warningNote:
              'Jalankan satu baris per Enter tanpa &&. Pastikan index.html, tentang.html, styles.css, dan folder gambar sudah ada.',
            breakdowns: [
              {
                command: 'cd belajar-web/toko-karsa',
                meaning: 'Masuk ke folder proyek Toko Karsa hasil Fase 03.',
              },
              {
                command: 'dir',
                meaning: 'Memastikan seluruh file dasar sudah tersedia sebelum diedit.',
              },
              {
                command: 'code .',
                meaning: 'Membuka folder toko-karsa di VS Code.',
              },
            ],
          },
        ],
        fileSnippets: [
          {
            filePath: 'belajar-web/toko-karsa/index.html',
            language: 'html',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Perbarui index.html agar memuat navbar fleksibel, kartu produk unggulan dalam wadah grid, serta sidebar jam operasional.',
            code: `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Landing page responsif Toko Karsa: profil, kartu produk unggulan, dan pratinjau kasir." />
    <title>Toko Karsa — Kopi, Teh &amp; Roti</title>
    <link rel="stylesheet" href="./styles.css" />
  </head>
  <body>
    <div class="halaman-toko">
      <header class="header-toko area-header">
        <div class="wadah navbar">
          <a class="nav-logo" href="./index.html">Toko Karsa</a>
          <nav class="nav-utama" aria-label="Navigasi utama">
            <a href="#unggulan">Produk</a>
            <a href="#katalog">Tabel Harga</a>
            <a href="./tentang.html">Tentang</a>
            <a href="./kasir.html">Pratinjau Kasir</a>
          </nav>
        </div>
      </header>

      <main class="area-konten">
        <section class="kartu-bagian hero-toko">
          <h1>Kopi Segar, Teh Hangat &amp; Roti Harian</h1>
          <p>Halaman statis responsif yang dirancang rapi untuk ponsel, tablet, dan laptop dengan CSS murni tanpa alat bantu eksternal.</p>
        </section>

        <section id="unggulan" class="bagian-unggulan">
          <h2>Produk Unggulan</h2>
          <div class="grid-produk">
            <article class="kartu-produk">
              <img
                class="foto-produk"
                src="./gambar/kopi-arabika.svg"
                alt="Ilustrasi kopi arabika gayo Toko Karsa"
                width="320"
                height="240"
              />
              <h3>Kopi Arabika Gayo</h3>
              <p>Sangrai medium dengan rasa cokelat dan aroma buah ringan.</p>
              <div class="kartu-bawah">
                <strong>Rp 45.000</strong>
                <span class="label-stok">Stok: 18</span>
              </div>
            </article>

            <article class="kartu-produk">
              <img
                class="foto-produk"
                src="./gambar/kopi-arabika.svg"
                alt="Ilustrasi teh melati seduh Toko Karsa"
                width="320"
                height="240"
              />
              <h3>Teh Melati Seduh Hangat Edisi Pagi</h3>
              <p>Daun teh pilihan dari kebun pegunungan dengan wangi melati alami yang lembut.</p>
              <div class="kartu-bawah">
                <strong>Rp 25.000</strong>
                <span class="label-stok">Stok: 24</span>
              </div>
            </article>

            <article class="kartu-produk">
              <img
                class="foto-produk"
                src="./gambar/kopi-arabika.svg"
                alt="Ilustrasi roti gandum segar Toko Karsa"
                width="320"
                height="240"
              />
              <h3>Roti Gandum</h3>
              <p>Dipanggang setiap pagi sebelum toko dibuka.</p>
              <div class="kartu-bawah">
                <strong>Rp 18.000</strong>
                <span class="label-stok">Stok: 12</span>
              </div>
            </article>
          </div>
        </section>

        <section id="katalog" class="kartu-bagian pembungkus-tabel">
          <h2>Ringkasan Daftar Harga</h2>
          <table class="tabel-katalog">
            <thead>
              <tr>
                <th scope="col">Kode</th>
                <th scope="col">Produk</th>
                <th scope="col">Harga</th>
                <th scope="col">Stok</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">KPI-01</th>
                <td>Kopi Arabika Gayo</td>
                <td>Rp 45.000</td>
                <td>18</td>
              </tr>
              <tr>
                <th scope="row">TEH-01</th>
                <td>Teh Melati Seduh</td>
                <td>Rp 25.000</td>
                <td>24</td>
              </tr>
              <tr>
                <th scope="row">ROT-01</th>
                <td>Roti Gandum</td>
                <td>Rp 18.000</td>
                <td>12</td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>

      <aside class="kartu-bagian area-sidebar">
        <h2>Jam Operasional</h2>
        <p>Senin–Sabtu<br />08.00–20.00 WIB</p>
        <p class="teks-redup">Jl. Merdeka No. 12, Bandung</p>
        <a class="btn-utama tombol-sidebar" href="./kasir.html">Lihat Layar Kasir</a>
      </aside>

      <footer class="footer-toko area-footer">
        <div class="wadah">
          <p>&copy; 2026 Toko Karsa — Bandung</p>
        </div>
      </footer>
    </div>
  </body>
</html>`,
          },
        ],
        verification:
          'File index.html tersimpan rapi dan memiliki 3 kartu produk unggulan dengan panjang judul berbeda untuk membuktikan tombol/harga bawah tetap rata sejajar di langkah berikutnya.',
      },
      {
        id: 'f04-lab-2',
        title: 'Tulis Stylesheet Responsif (Flexbox, CSS Grid & Mobile-First @media)',
        goal: 'Memperbarui styles.css dengan navbar Flexbox (flex-wrap + gap), peta halaman grid-template-areas, grid kartu produk auto-fit, foto aspect-ratio/object-fit: cover, serta breakpoint Mobile-First 768px dan 1024px.',
        whyArchitecturally:
          'Memisahkan gaya dasar ponsel dari aturan @media (min-width: ...) membuat CSS ringan, mudah dilacak, dan mencegah konflik urutan Cascade.',
        fileSnippets: [
          {
            filePath: 'belajar-web/toko-karsa/styles.css',
            language: 'css',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Perbarui styles.css untuk menambahkan tata letak Flexbox, CSS Grid, dan aturan responsif bagi landing page maupun halaman kasir.',
            code: `:root {
  --warna-utama: #0f2942;
  --warna-utama-hover: #1b4268;
  --latar: #f8fafc;
  --permukaan: #ffffff;
  --permukaan-lembut: #f1f5f9;
  --teks: #1e293b;
  --teks-redup: #475569;
  --garis: #e2e8f0;
  --radius: 8px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100dvh;
  font-family: "Segoe UI", system-ui, Arial, sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  color: var(--teks);
  background-color: var(--latar);
}

h1,
h2,
h3 {
  margin-top: 0;
  color: var(--warna-utama);
  line-height: 1.25;
}

.wadah {
  width: 100%;
  max-width: 72rem;
  margin: 0 auto;
  padding: 0 1rem;
}

.teks-redup {
  color: var(--teks-redup);
  font-size: 0.9375rem;
}

/* Header & Navbar Flexbox */
.header-toko {
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: var(--warna-utama);
  color: #ffffff;
  padding: 0.875rem 0;
}

/* Menjaga judul <h1> di halaman tentang.html tetap putih di atas header biru */
.header-toko h1 {
  color: #ffffff;
  font-size: 1.5rem;
  margin-bottom: 0.375rem;
}

.navbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem 1.5rem;
}

.nav-logo {
  flex: 0 0 auto;
  color: #ffffff;
  font-size: 1.25rem;
  font-weight: 700;
  text-decoration: none;
}

.nav-utama {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.nav-utama a {
  color: #e2e8f0;
  text-decoration: none;
  padding: 0.35rem 0.7rem;
  border-radius: 6px;
  font-size: 0.9375rem;
  transition: background-color 180ms ease;
}

.nav-utama a:hover {
  background-color: rgba(255, 255, 255, 0.14);
}

.nav-utama a:focus-visible,
.btn-utama:focus-visible {
  outline: 2px solid #93c5fd;
  outline-offset: 2px;
}

/* Peta Halaman Mobile-First: grid-template-areas */
.halaman-toko {
  display: grid;
  grid-template-columns: 1fr;
  grid-template-areas:
    "header"
    "konten"
    "sidebar"
    "footer";
  gap: 1.25rem;
  min-height: 100dvh;
}

.area-header {
  grid-area: header;
}

.area-sidebar {
  grid-area: sidebar;
  margin: 0 1rem;
  align-self: start;
}

.area-konten {
  grid-area: konten;
  padding: 0 1rem;
  /* Mengizinkan kolom Grid menyusut agar tabel lebar tidak mendorong layar */
  min-width: 0;
}

.area-footer {
  grid-area: footer;
}

.kartu-bagian {
  background-color: var(--permukaan);
  border: 1px solid var(--garis);
  border-radius: var(--radius);
  padding: 1.25rem;
  margin-bottom: 1.25rem;
}

/* Beri jarak atas kartu pertama di halaman sederhana seperti tentang.html */
main.wadah > .kartu-bagian:first-child {
  margin-top: 1.25rem;
}

.hero-toko {
  background-color: var(--permukaan-lembut);
}

/* Grid Kartu Produk Adaptif (auto-fit) */
.grid-produk {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.kartu-produk {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  background-color: var(--permukaan);
  border: 1px solid var(--garis);
  border-radius: var(--radius);
  padding: 1rem;
}

.kartu-produk h3,
.kartu-produk p {
  margin: 0;
}

.foto-produk {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  display: block;
  border-radius: 6px;
  background-color: var(--permukaan-lembut);
}

.kartu-bawah {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--garis);
}

.label-stok {
  font-size: 0.875rem;
  color: var(--teks-redup);
}

/* Tabel Responsif Aman Overflow */
.pembungkus-tabel {
  /* Memunculkan geser mendatar khusus pada tabel bila layar lebih sempit */
  overflow-x: auto;
}

.tabel-katalog {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9375rem;
}

.tabel-katalog th,
.tabel-katalog td {
  padding: 0.625rem 0.75rem;
  border: 1px solid var(--garis);
  text-align: left;
}

.tabel-katalog thead th {
  background-color: var(--warna-utama);
  color: #ffffff;
}

.btn-utama {
  display: inline-block;
  background-color: var(--warna-utama);
  color: #ffffff;
  text-decoration: none;
  border: none;
  border-radius: 6px;
  padding: 0.625rem 1.1rem;
  font-family: inherit;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 180ms ease;
}

.btn-utama:hover {
  background-color: var(--warna-utama-hover);
}

.tombol-sidebar {
  width: 100%;
  margin-top: 1rem;
  text-align: center;
}

/* Pratinjau Layar Kasir 2 Kolom (Mobile-First) */
.layar-kasir {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  padding: 1.25rem 0;
}

.panel-struk {
  align-self: start;
}

.baris-struk {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--garis);
}

.footer-toko {
  padding: 1.25rem 0;
  border-top: 1px solid var(--garis);
  color: var(--teks-redup);
  font-size: 0.875rem;
}

/* Breakpoint Tablet (>= 768px) */
@media (min-width: 768px) {
  .halaman-toko {
    grid-template-columns: 240px minmax(0, 1fr);
    grid-template-areas:
      "header header"
      "sidebar konten"
      "footer footer";
  }

  .area-sidebar {
    margin: 0 0 0 1rem;
  }

  .area-konten {
    padding: 0 1rem 0 0;
  }
}

/* Breakpoint Laptop / Desktop (>= 1024px) */
@media (min-width: 1024px) {
  .layar-kasir {
    grid-template-columns: minmax(0, 1fr) 360px;
  }

  .panel-struk {
    position: sticky;
    top: 5rem;
  }
}`,
          },
        ],
        verification:
          'Buka index.html lewat Live Server: di layar laptop sidebar tampil di kiri dan 3 kartu produk berjajar dengan harga/stok bawah tepat segaris lurus meski panjang judul kartu berbeda.',
      },
      {
        id: 'f04-lab-3',
        title: 'Buat Halaman Pratinjau Layar Kasir 2 Kolom (kasir.html)',
        goal: 'Membuat file statis kasir.html yang mempraktikkan pola layar kasir 2 kolom Mobile-First (1 kolom di ponsel -> minmax(0, 1fr) 360px di laptop 1024px) dan baris struk Flexbox.',
        whyArchitecturally:
          'Kerangka visual kasir 2 kolom ini akan terus dipakai sebagai rujukan ketika kamu menambahkan logika keranjang belanja pada Fase 07 (DOM) dan Fase 11 (React).',
        fileSnippets: [
          {
            filePath: 'belajar-web/toko-karsa/kasir.html',
            language: 'html',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file kasir.html di sebelah index.html menggunakan kelas CSS responsif yang baru saja kita tulis.',
            code: `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Pratinjau Kasir — Toko Karsa</title>
    <link rel="stylesheet" href="./styles.css" />
  </head>
  <body>
    <header class="header-toko">
      <div class="wadah navbar">
        <a class="nav-logo" href="./index.html">Toko Karsa</a>
        <nav class="nav-utama" aria-label="Navigasi kasir">
          <a href="./index.html">Kembali ke Beranda</a>
          <a href="./tentang.html">Tentang</a>
        </nav>
      </div>
    </header>

    <main class="wadah">
      <div class="layar-kasir">
        <section aria-label="Katalog kasir">
          <h1>Meja Kasir (Pratinjau Statis)</h1>
          <div class="grid-produk">
            <article class="kartu-produk">
              <h3>Kopi Arabika Gayo</h3>
              <p>250g · Sangrai medium</p>
              <div class="kartu-bawah">
                <strong>Rp 45.000</strong>
                <span class="label-stok">Stok: 18</span>
              </div>
            </article>
            <article class="kartu-produk">
              <h3>Teh Melati Seduh</h3>
              <p>Kemasan daun kering</p>
              <div class="kartu-bawah">
                <strong>Rp 25.000</strong>
                <span class="label-stok">Stok: 24</span>
              </div>
            </article>
            <article class="kartu-produk">
              <h3>Roti Gandum</h3>
              <p>Panggang harian</p>
              <div class="kartu-bawah">
                <strong>Rp 18.000</strong>
                <span class="label-stok">Stok: 12</span>
              </div>
            </article>
          </div>
        </section>

        <aside class="kartu-bagian panel-struk" aria-label="Struk sementara">
          <h2>Struk Sementara</h2>
          <div class="baris-struk">
            <span>Kopi Arabika x1</span>
            <strong>Rp 45.000</strong>
          </div>
          <div class="baris-struk">
            <span>Roti Gandum x1</span>
            <strong>Rp 18.000</strong>
          </div>
          <div class="baris-struk">
            <span>Total</span>
            <strong>Rp 63.000</strong>
          </div>
          <button class="btn-utama tombol-sidebar" type="button">Contoh Tombol Bayar</button>
        </aside>
      </div>
    </main>
  </body>
</html>`,
          },
          {
            filePath: 'belajar-web/toko-karsa/tentang.html',
            language: 'html',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Perbarui tentang.html agar memakai navbar seragam dan menyertakan tautan menuju ./kasir.html.',
            code: `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Tentang Kami — Toko Karsa</title>
    <link rel="stylesheet" href="./styles.css" />
  </head>
  <body>
    <header class="header-toko">
      <div class="wadah navbar">
        <a class="nav-logo" href="./index.html">Toko Karsa</a>
        <nav class="nav-utama" aria-label="Navigasi utama">
          <a href="./index.html">Beranda</a>
          <a href="./kasir.html">Pratinjau Kasir</a>
        </nav>
      </div>
    </header>
    <main class="wadah">
      <section class="kartu-bagian">
        <h1>Tentang Toko Karsa</h1>
        <p>Toko Karsa berdiri sejak 2020 untuk menghadirkan kopi sangrai segar, teh melati, dan roti gandum lokal.</p>
      </section>
    </main>
    <footer class="footer-toko">
      <div class="wadah">
        <p>&copy; 2026 Toko Karsa — Bandung</p>
      </div>
    </footer>
  </body>
</html>`,
          },
        ],
        verification:
          'Klik tautan "Pratinjau Kasir" dari index.html: pada layar laptop katalog berada di kiri dan panel Struk Sementara selebar 360px berada di kanan.',
      },
      {
        id: 'f04-lab-4',
        title: 'Uji Responsivitas di Live Server & DevTools Device Toolbar',
        goal: 'Memastikan index.html dan kasir.html tampil rapi tanpa scrollbar mendatar di 3 ukuran layar utama (390px, 768px, dan 1280px) sekaligus memeriksa overlay garis Flex dan Grid di DevTools.',
        whyArchitecturally:
          'Menguji langsung pada lebar layar sempit, sedang, dan lebar memastikan aturan @media (min-width: ...) aktif di urutan yang tepat.',
        practicalTips: [
          'Buka DevTools (F12), lalu aktifkan Device Toolbar dengan pintasan Ctrl + Shift + M.',
          'Uji lebar 390px (ponsel): halaman utama dan kasir harus menumpuk 1 kolom rapi tanpa geseran ke samping.',
          'Uji lebar 768px (tablet): sidebar pada index.html pindah ke kiri dan isi utama ke kanan.',
          'Uji lebar 1280px (laptop): pada kasir.html panel Struk Sementara duduk rapi di kanan selebar 360px.',
          'Di tab Elements DevTools, klik lencana kecil "flex" dan "grid" di samping tag HTML untuk menampilkan garis kisi berwarna di layar.',
        ],
        verification:
          'Tidak ada scrollbar mendatar di layar 390px, 768px, maupun 1280px; seluruh foto produk proporsional tanpa gepeng; harga dan label stok bawah setiap kartu sejajar rata.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'Layar ponsel 390px tetap mengecil seperti tampilan desktop',
        cause: 'Tag <meta name="viewport" content="width=device-width, initial-scale=1.0" /> belum ada di <head>.',
        fix: 'Pastikan baris meta viewport terpasang di index.html, tentang.html, dan kasir.html.',
      },
      {
        errorSignature: 'Aturan 2 kolom di laptop 1024px/1280px tidak berubah atau kembali seperti tablet',
        cause: 'Urutan @media (min-width: ...) terbalik atau salah ketik tanda titik koma pada styles.css.',
        fix: 'Pastikan urutan selalu naik: gaya dasar ponsel -> @media (min-width: 768px) -> @media (min-width: 1024px).',
      },
    ],
  },

  // ============================================================================
  // FASE 07 — JAVASCRIPT DI BROWSER: DOM & EVENT (KERANJANG BELANJA VANILLA JS)
  // ============================================================================
  7: {
    title: 'Bangun Keranjang Belanja Vanilla JS "Toko Karsa" (DOM, Event & localStorage)',
    subtitle:
      'Proyek mini Fase 07: menghidupkan halaman kasir.html dari Fase 04 memakai JavaScript murni (kasir.js) — katalog dinamis, tambah/ubah jumlah/hapus barang dengan Event Delegation, validasi form scan SKU, shortcut F2, dan simpan keranjang otomatis di localStorage.',
    projectFolderStatus:
      'Tahap 07 · Melanjutkan folder belajar-web/toko-karsa/ dari Fase 04 (menghidupkan kasir.html dengan kasir.js)',
    folderTree: `belajar-web/
├── catatan/
│   ├── rencana-belajar.txt       # Dari Fase 00
│   └── investigasi-devtools.txt  # Dari Fase 01
└── toko-karsa/
    ├── index.html                # Dari Fase 04
    ├── tentang.html              # Dari Fase 04
    ├── kasir.html                # Diperbarui: tambah <script defer>, form scan & wadah keranjang
    ├── kasir.js                  # BARU: logika DOM, Event Delegation, validasi & localStorage
    ├── styles.css                # Ditambah gaya tombol aksi keranjang & pesan error
    └── gambar/
        └── kopi-arabika.svg      # Ilustrasi lokal offline`,
    prerequisites: [
      'Folder belajar-web/toko-karsa/ hasil proyek mini Fase 04 sudah memiliki index.html, kasir.html, dan styles.css',
      'VS Code dengan ekstensi Live Server aktif',
      'Sudah memahami dasar fungsi, array of objects, map/filter/find/reduce dari Fase 06',
    ],
    steps: [
      {
        id: 'f07-lab-1',
        title: 'Siapkan HTML Interaktif kasir.html & Gaya Pelengkap styles.css',
        goal: 'Masuk ke folder belajar-web/toko-karsa lewat terminal, memperbarui kasir.html agar memuat <script defer src="./kasir.js"></script>, form scan SKU, wadah katalog dinamis, daftar keranjang, dan menambah kelas CSS tombol aksi serta pesan error.',
        whyArchitecturally:
          'Memasang <script defer> di <head> menjamin seluruh tag HTML siap menjadi pohon DOM sebelum kasir.js mulai mencari elemen memakai querySelector.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Masuk ke Folder toko-karsa & Buka VS Code',
            shellType: 'powershell',
            command: `cd belajar-web/toko-karsa
dir
code .`,
            warningNote:
              'Jalankan satu baris per Enter tanpa &&. Pastikan kasir.html dan styles.css hasil Fase 04 sudah ada.',
            breakdowns: [
              {
                command: 'cd belajar-web/toko-karsa',
                meaning: 'Masuk ke folder proyek Toko Karsa yang kita lanjutkan dari Fase 04.',
              },
              {
                command: 'dir',
                meaning: 'Memeriksa daftar file sebelum kita menambahkan kasir.js.',
              },
              {
                command: 'code .',
                meaning: 'Membuka folder toko-karsa langsung di VS Code.',
              },
            ],
          },
        ],
        alternativeTerminal: {
          primaryLabel: 'Windows PowerShell',
          secondaryLabel: 'macOS / Linux',
          command: `cd belajar-web/toko-karsa
ls
code .`,
          breakdowns: [
            {
              command: 'ls',
              meaning: 'Perintah melihat isi folder di macOS dan Linux.',
            },
          ],
        },
        fileSnippets: [
          {
            filePath: 'belajar-web/toko-karsa/kasir.html',
            language: 'html',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Perbarui kasir.html agar menyediakan wadah katalog (#grid-katalog), form scan SKU (#form-scan), daftar keranjang (#daftar-keranjang), dan memuat kasir.js dengan atribut defer.',
            code: `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Kasir Interaktif — Toko Karsa</title>
    <link rel="stylesheet" href="./styles.css" />
    <script defer src="./kasir.js"></script>
  </head>
  <body>
    <header class="header-toko">
      <div class="wadah navbar">
        <a class="nav-logo" href="./index.html">Toko Karsa</a>
        <nav class="nav-utama" aria-label="Navigasi kasir">
          <a href="./index.html">Beranda</a>
          <a href="./tentang.html">Tentang</a>
        </nav>
      </div>
    </header>

    <main class="wadah">
      <div class="layar-kasir">
        <section aria-label="Katalog kasir">
          <h1>Meja Kasir Interaktif</h1>
          <form id="form-scan" class="form-scan" novalidate>
            <label for="input-sku" class="label-scan">Scan / Ketik Kode SKU (Pintasan: F2)</label>
            <div class="baris-form-scan">
              <input
                id="input-sku"
                type="text"
                placeholder="Contoh: KPI-01, TEH-01, atau ROT-01"
                autocomplete="off"
              />
              <button class="btn-utama" type="submit">Tambah SKU</button>
            </div>
            <p id="pesan-error" class="pesan-error" role="alert"></p>
          </form>

          <div id="grid-katalog" class="grid-produk"></div>
        </section>

        <aside class="kartu-bagian panel-struk" aria-label="Keranjang belanja">
          <h2>Keranjang Belanja</h2>
          <ul id="daftar-keranjang" class="daftar-keranjang"></ul>
          <div class="baris-struk">
            <span>Jumlah Item</span>
            <strong id="total-item">0</strong>
          </div>
          <div class="baris-struk">
            <span>Total Belanja</span>
            <strong id="total-belanja">Rp 0</strong>
          </div>
          <button id="btn-kosongkan" class="btn-sekunder tombol-sidebar" type="button">
            Kosongkan Keranjang
          </button>
        </aside>
      </div>
    </main>
  </body>
</html>`,
          },
          {
            filePath: 'belajar-web/toko-karsa/styles.css',
            language: 'css',
            actionLabel: 'TAMBAHKAN DI BAGIAN BAWAH',
            instruction:
              'Salin aturan tambahan ini ke bagian PALING BAWAH file styles.css milikmu dari Fase 04 (jangan hapus isi styles.css lama).',
            code: `/* Tambahan gaya interaktif Fase 07 (tempel di bagian paling bawah styles.css) */
.form-scan {
  background-color: var(--permukaan);
  border: 1px solid var(--garis);
  border-radius: var(--radius);
  padding: 1rem;
  margin-bottom: 1.25rem;
}

.label-scan {
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.baris-form-scan {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.baris-form-scan input {
  flex: 1 1 220px;
  padding: 0.55rem 0.75rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-family: inherit;
  font-size: 0.9375rem;
}

.pesan-error {
  margin: 0.5rem 0 0;
  min-height: 1.25rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: #b91c1c;
}

.daftar-keranjang {
  list-style: none;
  margin: 0 0 1rem;
  padding: 0;
}

.item-keranjang {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding: 0.65rem 0;
  border-bottom: 1px solid var(--garis);
}

.item-keranjang .baris-struk {
  padding: 0;
  border-bottom: none;
}

.item-keranjang-kosong {
  color: var(--teks-redup);
  font-size: 0.9375rem;
  padding: 0.5rem 0;
}

.aksi-keranjang {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.btn-kecil {
  border: 1px solid #cbd5e1;
  background-color: #ffffff;
  color: var(--teks);
  border-radius: 6px;
  padding: 0.25rem 0.6rem;
  font-family: inherit;
  font-size: 0.8125rem;
  cursor: pointer;
}

.btn-kecil:hover {
  background-color: var(--permukaan-lembut);
}

.btn-hapus {
  border-color: #fecaca;
  color: #b91c1c;
}

.btn-sekunder {
  display: inline-block;
  background-color: #ffffff;
  color: #b91c1c;
  border: 1px solid #fecaca;
  border-radius: 6px;
  padding: 0.6rem 1rem;
  font-family: inherit;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
}

.btn-sekunder:hover {
  background-color: #fef2f2;
}`,
          },
        ],
        verification:
          'Buka kasir.html lewat Live Server: muncul kotak "Scan / Ketik Kode SKU", area katalog kosong (siap diisi kasir.js), dan panel Keranjang Belanja.',
      },
      {
        id: 'f07-lab-2',
        title: 'Buat kasir.js Tahap 1: Render Katalog & Keranjang dari Array',
        goal: 'Membuat file baru kasir.js yang mengambil referensi DOM dengan querySelector lalu merender kartu katalog dan daftar keranjang memakai createElement, textContent, dan append.',
        whyArchitecturally:
          'Memulai dari fungsi render satu pintu memastikan seluruh tampilan berasal dari array data sehingga selalu konsisten saat nanti diubah oleh klik pengguna.',
        fileSnippets: [
          {
            filePath: 'belajar-web/toko-karsa/kasir.js',
            language: 'javascript',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file kasir.js di sebelah kasir.html dengan isi tahap 1 ini untuk menguji render katalog dinamis.',
            code: `const katalog = [
  { sku: "KPI-01", nama: "Kopi Arabika Gayo", harga: 45000, stok: 18 },
  { sku: "TEH-01", nama: "Teh Melati Seduh", harga: 25000, stok: 24 },
  { sku: "ROT-01", nama: "Roti Gandum", harga: 18000, stok: 12 },
];

let keranjang = [];

const gridKatalog = document.querySelector("#grid-katalog");
const daftarKeranjang = document.querySelector("#daftar-keranjang");
const totalItemEl = document.querySelector("#total-item");
const totalBelanjaEl = document.querySelector("#total-belanja");

function formatRupiah(nominal) {
  return "Rp " + nominal.toLocaleString("id-ID");
}

function renderKatalog() {
  gridKatalog.textContent = "";
  katalog.forEach((produk) => {
    const kartu = document.createElement("article");
    kartu.classList.add("kartu-produk");

    const judul = document.createElement("h3");
    judul.textContent = produk.nama;

    const info = document.createElement("p");
    info.textContent = "SKU: " + produk.sku + " · Stok: " + produk.stok;

    const bawah = document.createElement("div");
    bawah.classList.add("kartu-bawah");

    const harga = document.createElement("strong");
    harga.textContent = formatRupiah(produk.harga);

    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.classList.add("btn-utama");
    tombol.textContent = "+ Keranjang";
    tombol.dataset.sku = produk.sku;

    bawah.append(harga, tombol);
    kartu.append(judul, info, bawah);
    gridKatalog.append(kartu);
  });
}

function renderKeranjang() {
  daftarKeranjang.textContent = "";
  if (keranjang.length === 0) {
    const kosong = document.createElement("li");
    kosong.classList.add("item-keranjang-kosong");
    kosong.textContent = "Keranjang masih kosong.";
    daftarKeranjang.append(kosong);
    totalItemEl.textContent = "0";
    totalBelanjaEl.textContent = "Rp 0";
    return;
  }

  keranjang.forEach((item) => {
    const li = document.createElement("li");
    li.classList.add("item-keranjang");

    const barisInfo = document.createElement("div");
    barisInfo.classList.add("baris-struk");
    const nama = document.createElement("span");
    nama.textContent = item.nama + " x" + item.qty;
    const subtotal = document.createElement("strong");
    subtotal.textContent = formatRupiah(item.harga * item.qty);
    barisInfo.append(nama, subtotal);

    const aksi = document.createElement("div");
    aksi.classList.add("aksi-keranjang");

    const btnKurang = document.createElement("button");
    btnKurang.type = "button";
    btnKurang.classList.add("btn-kecil");
    btnKurang.textContent = "-";
    btnKurang.dataset.aksi = "kurang";
    btnKurang.dataset.sku = item.sku;

    const btnTambah = document.createElement("button");
    btnTambah.type = "button";
    btnTambah.classList.add("btn-kecil");
    btnTambah.textContent = "+";
    btnTambah.dataset.aksi = "tambah";
    btnTambah.dataset.sku = item.sku;

    const btnHapus = document.createElement("button");
    btnHapus.type = "button";
    btnHapus.classList.add("btn-kecil", "btn-hapus");
    btnHapus.textContent = "Hapus";
    btnHapus.dataset.aksi = "hapus";
    btnHapus.dataset.sku = item.sku;

    aksi.append(btnKurang, btnTambah, btnHapus);
    li.append(barisInfo, aksi);
    daftarKeranjang.append(li);
  });

  const jumlahItem = keranjang.reduce((acc, item) => acc + item.qty, 0);
  const totalHarga = keranjang.reduce((acc, item) => acc + item.harga * item.qty, 0);
  totalItemEl.textContent = String(jumlahItem);
  totalBelanjaEl.textContent = formatRupiah(totalHarga);
}

renderKatalog();
renderKeranjang();`,
          },
        ],
        verification:
          'Segarkan kasir.html di Live Server: 3 kartu produk muncul otomatis dari array katalog dan panel kanan menampilkan "Keranjang masih kosong." tanpa error merah di DevTools Console.',
      },
      {
        id: 'f07-lab-3',
        title: 'Perbarui kasir.js Tahap 2: Event Delegation, Validasi Form & Shortcut F2',
        goal: 'Menghidupkan tombol + Keranjang, tombol -, +, Hapus memakai Event Delegation (event.target.closest("button")), form scan SKU dengan event.preventDefault() + validasi, serta pintasan keyboard F2.',
        whyArchitecturally:
          'Satu listener pada gridKatalog dan daftarKeranjang menangani seluruh tombol yang dibuat ulang secara dinamis tanpa memasang listener satu per satu.',
        fileSnippets: [
          {
            filePath: 'belajar-web/toko-karsa/kasir.js',
            language: 'javascript',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Perbarui kasir.js dengan fungsi tambahBySku, Event Delegation, validasi form scan SKU, dan listener shortcut F2.',
            code: `const katalog = [
  { sku: "KPI-01", nama: "Kopi Arabika Gayo", harga: 45000, stok: 18 },
  { sku: "TEH-01", nama: "Teh Melati Seduh", harga: 25000, stok: 24 },
  { sku: "ROT-01", nama: "Roti Gandum", harga: 18000, stok: 12 },
];

let keranjang = [];

const formScan = document.querySelector("#form-scan");
const inputSku = document.querySelector("#input-sku");
const pesanError = document.querySelector("#pesan-error");
const gridKatalog = document.querySelector("#grid-katalog");
const daftarKeranjang = document.querySelector("#daftar-keranjang");
const totalItemEl = document.querySelector("#total-item");
const totalBelanjaEl = document.querySelector("#total-belanja");
const btnKosongkan = document.querySelector("#btn-kosongkan");

function formatRupiah(nominal) {
  return "Rp " + nominal.toLocaleString("id-ID");
}

function renderKatalog() {
  gridKatalog.textContent = "";
  katalog.forEach((produk) => {
    const kartu = document.createElement("article");
    kartu.classList.add("kartu-produk");

    const judul = document.createElement("h3");
    judul.textContent = produk.nama;

    const info = document.createElement("p");
    info.textContent = "SKU: " + produk.sku + " · Stok: " + produk.stok;

    const bawah = document.createElement("div");
    bawah.classList.add("kartu-bawah");

    const harga = document.createElement("strong");
    harga.textContent = formatRupiah(produk.harga);

    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.classList.add("btn-utama");
    tombol.textContent = "+ Keranjang";
    tombol.dataset.sku = produk.sku;

    bawah.append(harga, tombol);
    kartu.append(judul, info, bawah);
    gridKatalog.append(kartu);
  });
}

function renderKeranjang() {
  daftarKeranjang.textContent = "";
  if (keranjang.length === 0) {
    const kosong = document.createElement("li");
    kosong.classList.add("item-keranjang-kosong");
    kosong.textContent = "Keranjang masih kosong.";
    daftarKeranjang.append(kosong);
    totalItemEl.textContent = "0";
    totalBelanjaEl.textContent = "Rp 0";
    return;
  }

  keranjang.forEach((item) => {
    const li = document.createElement("li");
    li.classList.add("item-keranjang");

    const barisInfo = document.createElement("div");
    barisInfo.classList.add("baris-struk");
    const nama = document.createElement("span");
    nama.textContent = item.nama + " x" + item.qty;
    const subtotal = document.createElement("strong");
    subtotal.textContent = formatRupiah(item.harga * item.qty);
    barisInfo.append(nama, subtotal);

    const aksi = document.createElement("div");
    aksi.classList.add("aksi-keranjang");

    const btnKurang = document.createElement("button");
    btnKurang.type = "button";
    btnKurang.classList.add("btn-kecil");
    btnKurang.textContent = "-";
    btnKurang.dataset.aksi = "kurang";
    btnKurang.dataset.sku = item.sku;

    const btnTambah = document.createElement("button");
    btnTambah.type = "button";
    btnTambah.classList.add("btn-kecil");
    btnTambah.textContent = "+";
    btnTambah.dataset.aksi = "tambah";
    btnTambah.dataset.sku = item.sku;

    const btnHapus = document.createElement("button");
    btnHapus.type = "button";
    btnHapus.classList.add("btn-kecil", "btn-hapus");
    btnHapus.textContent = "Hapus";
    btnHapus.dataset.aksi = "hapus";
    btnHapus.dataset.sku = item.sku;

    aksi.append(btnKurang, btnTambah, btnHapus);
    li.append(barisInfo, aksi);
    daftarKeranjang.append(li);
  });

  const jumlahItem = keranjang.reduce((acc, item) => acc + item.qty, 0);
  const totalHarga = keranjang.reduce((acc, item) => acc + item.harga * item.qty, 0);
  totalItemEl.textContent = String(jumlahItem);
  totalBelanjaEl.textContent = formatRupiah(totalHarga);
}

function tambahBySku(sku) {
  const produk = katalog.find((p) => p.sku === sku);
  if (!produk) {
    pesanError.textContent = "SKU " + sku + " tidak ditemukan. Coba KPI-01, TEH-01, atau ROT-01.";
    return;
  }
  pesanError.textContent = "";
  const sudahAda = keranjang.find((item) => item.sku === sku);
  if (sudahAda) {
    sudahAda.qty += 1;
  } else {
    keranjang.push({ sku: produk.sku, nama: produk.nama, harga: produk.harga, qty: 1 });
  }
  renderKeranjang();
}

gridKatalog.addEventListener("click", (event) => {
  const tombol = event.target.closest("button");
  if (!tombol) {
    return;
  }
  tambahBySku(tombol.dataset.sku);
});

daftarKeranjang.addEventListener("click", (event) => {
  const tombol = event.target.closest("button");
  if (!tombol) {
    return;
  }
  const aksi = tombol.dataset.aksi;
  const sku = tombol.dataset.sku;
  if (aksi === "tambah") {
    const item = keranjang.find((x) => x.sku === sku);
    if (item) {
      item.qty += 1;
    }
  } else if (aksi === "kurang") {
    const item = keranjang.find((x) => x.sku === sku);
    if (item) {
      item.qty -= 1;
      if (item.qty <= 0) {
        keranjang = keranjang.filter((x) => x.sku !== sku);
      }
    }
  } else if (aksi === "hapus") {
    keranjang = keranjang.filter((x) => x.sku !== sku);
  }
  renderKeranjang();
});

formScan.addEventListener("submit", (event) => {
  event.preventDefault();
  const sku = inputSku.value.trim().toUpperCase();
  if (sku === "") {
    pesanError.textContent = "Masukkan kode SKU terlebih dahulu.";
    return;
  }
  tambahBySku(sku);
  if (pesanError.textContent === "") {
    formScan.reset();
  }
});

btnKosongkan.addEventListener("click", () => {
  keranjang = [];
  pesanError.textContent = "";
  renderKeranjang();
});

window.addEventListener("keydown", (event) => {
  if (event.key === "F2") {
    event.preventDefault();
    inputSku.focus();
  }
});

renderKatalog();
renderKeranjang();`,
          },
        ],
        practicalTips: [
          'Coba ketik "kpi-01" huruf kecil lalu tekan Enter: halaman tidak me-reload dan Kopi Arabika Gayo langsung masuk keranjang.',
          'Jika tombol F2 di laptop Windows malah mengatur kecerahan layar, tekan kombinasi Fn + F2.',
        ],
        verification:
          'Klik + Keranjang, uji tombol +, -, dan Hapus, coba kirim form kosong (muncul pesan error), serta uji F2 (atau Fn + F2). Perhatikan: saat ini jika menekan F5, keranjang masih hilang — kita akan memperbaikinya di Langkah 4.',
      },
      {
        id: 'f07-lab-4',
        title: 'Perbarui kasir.js Tahap 3: Simpan Keranjang di localStorage (JSON) & Cek DevTools',
        goal: 'Menambahkan fungsi simpanKeranjang(), muatKeranjang(), dan kosongkanKeranjang() memakai JSON.stringify, JSON.parse, dan localStorage lalu memverifikasinya di tab Application DevTools.',
        whyArchitecturally:
          'Menyimpan setiap perubahan array keranjang ke localStorage membuat pengalaman kasir langsung tahan terhadap refresh halaman (F5) tanpa memerlukan server backend terlebih dahulu.',
        fileSnippets: [
          {
            filePath: 'belajar-web/toko-karsa/kasir.js',
            language: 'javascript',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Perbarui kasir.js dengan persistensi JSON + localStorage (versi final proyek mini Fase 07).',
            code: `const KUNCI_KERANJANG = "tokokarsa_keranjang";
const katalog = [
  { sku: "KPI-01", nama: "Kopi Arabika Gayo", harga: 45000, stok: 18 },
  { sku: "TEH-01", nama: "Teh Melati Seduh", harga: 25000, stok: 24 },
  { sku: "ROT-01", nama: "Roti Gandum", harga: 18000, stok: 12 },
];

function simpanKeranjang() {
  localStorage.setItem(KUNCI_KERANJANG, JSON.stringify(keranjang));
}

function muatKeranjang() {
  const mentah = localStorage.getItem(KUNCI_KERANJANG);
  if (!mentah) {
    return [];
  }
  const hasil = JSON.parse(mentah);
  return Array.isArray(hasil) ? hasil : [];
}

let keranjang = muatKeranjang();

const formScan = document.querySelector("#form-scan");
const inputSku = document.querySelector("#input-sku");
const pesanError = document.querySelector("#pesan-error");
const gridKatalog = document.querySelector("#grid-katalog");
const daftarKeranjang = document.querySelector("#daftar-keranjang");
const totalItemEl = document.querySelector("#total-item");
const totalBelanjaEl = document.querySelector("#total-belanja");
const btnKosongkan = document.querySelector("#btn-kosongkan");

function formatRupiah(nominal) {
  return "Rp " + nominal.toLocaleString("id-ID");
}

function renderKatalog() {
  gridKatalog.textContent = "";
  katalog.forEach((produk) => {
    const kartu = document.createElement("article");
    kartu.classList.add("kartu-produk");

    const judul = document.createElement("h3");
    judul.textContent = produk.nama;

    const info = document.createElement("p");
    info.textContent = "SKU: " + produk.sku + " · Stok: " + produk.stok;

    const bawah = document.createElement("div");
    bawah.classList.add("kartu-bawah");

    const harga = document.createElement("strong");
    harga.textContent = formatRupiah(produk.harga);

    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.classList.add("btn-utama");
    tombol.textContent = "+ Keranjang";
    tombol.dataset.sku = produk.sku;

    bawah.append(harga, tombol);
    kartu.append(judul, info, bawah);
    gridKatalog.append(kartu);
  });
}

function renderKeranjang() {
  daftarKeranjang.textContent = "";
  if (keranjang.length === 0) {
    const kosong = document.createElement("li");
    kosong.classList.add("item-keranjang-kosong");
    kosong.textContent = "Keranjang masih kosong.";
    daftarKeranjang.append(kosong);
    totalItemEl.textContent = "0";
    totalBelanjaEl.textContent = "Rp 0";
    return;
  }

  keranjang.forEach((item) => {
    const li = document.createElement("li");
    li.classList.add("item-keranjang");

    const barisInfo = document.createElement("div");
    barisInfo.classList.add("baris-struk");
    const nama = document.createElement("span");
    nama.textContent = item.nama + " x" + item.qty;
    const subtotal = document.createElement("strong");
    subtotal.textContent = formatRupiah(item.harga * item.qty);
    barisInfo.append(nama, subtotal);

    const aksi = document.createElement("div");
    aksi.classList.add("aksi-keranjang");

    const btnKurang = document.createElement("button");
    btnKurang.type = "button";
    btnKurang.classList.add("btn-kecil");
    btnKurang.textContent = "-";
    btnKurang.dataset.aksi = "kurang";
    btnKurang.dataset.sku = item.sku;

    const btnTambah = document.createElement("button");
    btnTambah.type = "button";
    btnTambah.classList.add("btn-kecil");
    btnTambah.textContent = "+";
    btnTambah.dataset.aksi = "tambah";
    btnTambah.dataset.sku = item.sku;

    const btnHapus = document.createElement("button");
    btnHapus.type = "button";
    btnHapus.classList.add("btn-kecil", "btn-hapus");
    btnHapus.textContent = "Hapus";
    btnHapus.dataset.aksi = "hapus";
    btnHapus.dataset.sku = item.sku;

    aksi.append(btnKurang, btnTambah, btnHapus);
    li.append(barisInfo, aksi);
    daftarKeranjang.append(li);
  });

  const jumlahItem = keranjang.reduce((acc, item) => acc + item.qty, 0);
  const totalHarga = keranjang.reduce((acc, item) => acc + item.harga * item.qty, 0);
  totalItemEl.textContent = String(jumlahItem);
  totalBelanjaEl.textContent = formatRupiah(totalHarga);
}

function tambahBySku(sku) {
  const produk = katalog.find((p) => p.sku === sku);
  if (!produk) {
    pesanError.textContent = "SKU " + sku + " tidak ditemukan. Coba KPI-01, TEH-01, atau ROT-01.";
    return;
  }
  pesanError.textContent = "";
  const sudahAda = keranjang.find((item) => item.sku === sku);
  if (sudahAda) {
    sudahAda.qty += 1;
  } else {
    keranjang.push({ sku: produk.sku, nama: produk.nama, harga: produk.harga, qty: 1 });
  }
  simpanKeranjang();
  renderKeranjang();
}

gridKatalog.addEventListener("click", (event) => {
  const tombol = event.target.closest("button");
  if (!tombol) {
    return;
  }
  tambahBySku(tombol.dataset.sku);
});

daftarKeranjang.addEventListener("click", (event) => {
  const tombol = event.target.closest("button");
  if (!tombol) {
    return;
  }
  const aksi = tombol.dataset.aksi;
  const sku = tombol.dataset.sku;
  if (aksi === "tambah") {
    const item = keranjang.find((x) => x.sku === sku);
    if (item) {
      item.qty += 1;
    }
  } else if (aksi === "kurang") {
    const item = keranjang.find((x) => x.sku === sku);
    if (item) {
      item.qty -= 1;
      if (item.qty <= 0) {
        keranjang = keranjang.filter((x) => x.sku !== sku);
      }
    }
  } else if (aksi === "hapus") {
    keranjang = keranjang.filter((x) => x.sku !== sku);
  }
  simpanKeranjang();
  renderKeranjang();
});

formScan.addEventListener("submit", (event) => {
  event.preventDefault();
  const sku = inputSku.value.trim().toUpperCase();
  if (sku === "") {
    pesanError.textContent = "Masukkan kode SKU terlebih dahulu.";
    return;
  }
  tambahBySku(sku);
  if (pesanError.textContent === "") {
    formScan.reset();
  }
});

function kosongkanKeranjang() {
  keranjang = [];
  localStorage.removeItem(KUNCI_KERANJANG);
  pesanError.textContent = "";
  renderKeranjang();
}

btnKosongkan.addEventListener("click", () => {
  kosongkanKeranjang();
});

window.addEventListener("keydown", (event) => {
  if (event.key === "F2") {
    event.preventDefault();
    inputSku.focus();
  }
});

renderKatalog();
renderKeranjang();`,
          },
        ],
        practicalTips: [
          'Tambahkan minimal 2 barang ke keranjang di Live Server, lalu tekan F5 untuk me-refresh tab: barang dan total belanja wajib tetap muncul utuh!',
          'Buka DevTools (F12) -> tab Application -> Local Storage -> alamat http://127.0.0.1:5500 -> perhatikan kunci "tokokarsa_keranjang" berisi teks JSON.',
          'Klik tombol "Kosongkan Keranjang" dan pastikan kunci tokokarsa_keranjang ikut terhapus dari tab Application.',
        ],
        verification:
          'Isi keranjang tetap bertahan setelah refresh (F5), kunci tokokarsa_keranjang terlihat rapi sebagai string JSON di DevTools → Application → Local Storage, dan tidak ada error merah di Console.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: "TypeError: Cannot read properties of null (reading 'addEventListener')",
        cause: 'Tag <script src="./kasir.js"> dipasang di <head> tanpa atribut defer, atau ada salah ketik ID di querySelector.',
        fix: 'Pastikan <script defer src="./kasir.js"></script> ada di <head> dan ejaan id di kasir.html sama persis dengan selektor #... di kasir.js.',
      },
      {
        errorSignature: 'Halaman berkedip reload dan keranjang langsung hilang saat menekan Enter di form SKU',
        cause: 'Lupa memanggil event.preventDefault() di baris pertama handler submit.',
        fix: 'Tambahkan event.preventDefault(); tepat di baris pertama callback formScan.addEventListener("submit", ...).',
      },
      {
        errorSignature: 'Data di DevTools -> Application -> Local Storage hanya bertuliskan [object Object]',
        cause: 'Menyimpan array/object langsung ke localStorage.setItem tanpa mengubahnya ke string JSON.',
        fix: 'Bungkus data dengan JSON.stringify(keranjang) saat setItem, lalu parse dengan JSON.parse(mentah) saat getItem.',
      },
      {
        errorSignature: 'Tombol +, -, atau Hapus yang baru muncul tidak bereaksi saat diklik',
        cause: 'Memasang addEventListener langsung ke elemen tombol sebelum tombol itu dibuat ulang oleh renderKeranjang().',
        fix: 'Pasang 1 listener click di wadah induk #daftar-keranjang lalu cari tombolnya dengan event.target.closest("button").',
      },
    ],
  },

  // ============================================================================
  // FASE 08 — GIT, GITHUB & DEPLOY STATIS PERTAMA (TOKO KARSA ONLINE)
  // ============================================================================
  8: {
    title: 'Simpan Riwayat Git, Unggah ke GitHub & Tayangkan Toko Karsa di GitHub Pages',
    subtitle:
      'Proyek mini penutup Blok B: melengkapi folder belajar-web/toko-karsa/ (hasil F04 + F07) dengan Git, file .gitignore dan README.md, latihan branch/merge aman, unggah ke GitHub, lalu menayangkan URL publik gratis lewat GitHub Pages.',
    projectFolderStatus:
      'Tahap 08 · Melanjutkan folder belajar-web/toko-karsa/ dari F04 + F07 hingga resmi online',
    folderTree: `belajar-web/
└── toko-karsa/
    ├── .git/                     # BARU: riwayat lokal otomatis dari git init (jangan diubah manual)
    ├── .gitignore                # BARU: daftar file sistem/sementara yang diabaikan Git
    ├── README.md                 # BARU: halaman sampul proyek untuk GitHub
    ├── index.html                # Dari F04 (pastikan huruf kecil & path ./)
    ├── tentang.html              # Dari F04
    ├── kasir.html                # Dari F07
    ├── kasir.js                  # Dari F07
    ├── styles.css                # Dari F04 + F07
    └── gambar/
        └── kopi-arabika.svg      # Ilustrasi lokal offline`,
    prerequisites: [
      'Folder belajar-web/toko-karsa/ sudah berisi index.html, tentang.html, kasir.html, kasir.js, styles.css, dan gambar/kopi-arabika.svg',
      'Git sudah terpasang di laptop (unduh dari https://git-scm.com bila belum)',
      'Akun GitHub gratis sudah aktif (daftar di https://github.com)',
    ],
    steps: [
      {
        id: 'f08-lab-1',
        title: 'Konfigurasi Git, Inisialisasi Repo, .gitignore, README.md & Commit Awal',
        goal: 'Memastikan Git aktif dengan identitas milikmu, memulai pencatatan Git di folder toko-karsa/, menambahkan .gitignore serta README.md, lalu menyimpan commit pertama secara selektif.',
        whyArchitecturally:
          'Memasang .gitignore sebelum commit pertama mencegah file sampah sistem (seperti Thumbs.db atau .DS_Store) maupun file catatan pribadi ikut masuk ke riwayat sejak awal.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Cek Git & Atur Identitas Global (Cukup Sekali)',
            shellType: 'powershell',
            command: `git --version
git config --global user.name "Nama Kamu"
git config --global user.email "email-github-kamu@contoh.id"
git config --global init.defaultBranch main
git config --list`,
            warningNote:
              'Ganti "Nama Kamu" dan email dengan data milikmu sendiri. Jalankan satu baris per Enter tanpa &&.',
            breakdowns: [
              {
                command: 'git --version',
                meaning: 'Memastikan Git sudah dikenali terminal.',
              },
              {
                command: 'git config --global user.name / user.email',
                meaning: 'Mencatat identitas pemilik pada setiap commit di laptop.',
              },
              {
                command: 'git config --global init.defaultBranch main',
                meaning: 'Menjadikan `main` sebagai nama cabang utama otomatis.',
              },
            ],
          },
          {
            label: 'Blok 2 (PowerShell) — Masuk ke toko-karsa/ & Mulai Repositori',
            shellType: 'powershell',
            command: `cd belajar-web/toko-karsa
dir
git init
git status`,
            breakdowns: [
              {
                command: 'cd belajar-web/toko-karsa',
                meaning: 'Masuk ke folder proyek Toko Karsa yang akan diberi version control.',
              },
              {
                command: 'git init',
                meaning: 'Membuat folder tersembunyi `.git` untuk mulai mencatat riwayat.',
              },
              {
                command: 'git status',
                meaning: 'Mengecek daftar file awal yang masih berstatus untracked (merah).',
              },
            ],
          },
          {
            label: 'Blok 3 (PowerShell) — Staging Selektif & Commit Awal (Setelah Membuat .gitignore & README.md)',
            shellType: 'powershell',
            command: `git add .gitignore README.md index.html tentang.html kasir.html kasir.js styles.css gambar/kopi-arabika.svg
git commit -m "feat: simpan versi awal toko karsa"
git log --oneline
git status`,
            warningNote:
              'Jalankan Blok 3 SETELAH file `.gitignore` dan `README.md` di bawah selesai dibuat dan disimpan.',
            breakdowns: [
              {
                command: 'git add .gitignore README.md ...',
                meaning: 'Memilih seluruh file proyek Toko Karsa ke Staging Area secara selektif (tanpa `git add .` buta).',
              },
              {
                command: 'git commit -m "feat: simpan versi awal toko karsa"',
                meaning: 'Menyimpan titik aman permanen pertama di cabang `main`.',
              },
              {
                command: 'git log --oneline',
                meaning: 'Memastikan 1 commit awal tampil rapi dengan kode hash pendek.',
              },
              {
                command: 'git status',
                meaning: 'Memastikan kondisi akhir bersih (`nothing to commit, working tree clean`).',
              },
            ],
          },
        ],
        alternativeTrack: {
          primaryLabel: 'Windows PowerShell',
          secondaryLabel: 'macOS / Linux',
          secondaryTerminalBlocks: [
            {
              label: 'Blok 1 (Terminal macOS/Linux) — Cek Git & Atur Identitas Global',
              shellType: 'bash',
              command: `git --version
git config --global user.name "Nama Kamu"
git config --global user.email "email-github-kamu@contoh.id"
git config --global init.defaultBranch main
git config --list`,
            },
            {
              label: 'Blok 2 (Terminal macOS/Linux) — Masuk ke toko-karsa/ & Mulai Repositori',
              shellType: 'bash',
              command: `cd belajar-web/toko-karsa
ls
git init
git status`,
            },
            {
              label: 'Blok 3 (Terminal macOS/Linux) — Staging Selektif & Commit Awal',
              shellType: 'bash',
              command: `git add .gitignore README.md index.html tentang.html kasir.html kasir.js styles.css gambar/kopi-arabika.svg
git commit -m "feat: simpan versi awal toko karsa"
git log --oneline
git status`,
            },
          ],
        },
        fileSnippets: [
          {
            filePath: 'belajar-web/toko-karsa/.gitignore',
            language: 'bash',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file bernama `.gitignore` (diawali tanda titik, tanpa ekstensi lain) di dalam folder `toko-karsa/`.',
            code: `# File sistem operasi otomatis
.DS_Store
Thumbs.db

# File sementara dan log lokal
*.log
catatan-pribadi.txt

# Pengaturan editor lokal
.vscode/`,
          },
          {
            filePath: 'belajar-web/toko-karsa/README.md',
            language: 'markdown',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file sampul `README.md` di dalam folder `toko-karsa/` agar halaman GitHub nanti terlihat rapi.',
            code: `# Toko Karsa — Web Statis & Kasir Mini

Proyek belajar web dari nol (Blok A + Blok B): halaman profil responsif dan aplikasi kasir sederhana yang menyimpan keranjang di localStorage.

## Fitur Utama
- Landing page responsif (HTML5 semantik & CSS Flexbox/Grid)
- Halaman kasir interaktif dengan validasi scan SKU & shortcut F2
- Keranjang belanja tersimpan otomatis di browser (JSON + localStorage)

## Struktur File
- \`index.html\` — Halaman utama Toko Karsa
- \`tentang.html\` — Profil singkat toko
- \`kasir.html\` & \`kasir.js\` — Simulasi layar kasir lokal
- \`styles.css\` — Gaya responsif utama

## Demo Live
(Tautan GitHub Pages akan ditambahkan pada Langkah 4)`,
          },
        ],
        practicalTips: [
          'Setelah membuat `.gitignore` dan `README.md`, lanjutkan dengan menjalankan Blok 3 di atas agar commit awal tersimpan rapi secara selektif (bukan `git add .` buta).',
          'Pastikan nama file `index.html`, `tentang.html`, `kasir.html`, `kasir.js`, dan `styles.css` seluruhnya memakai huruf kecil.',
        ],
        verification:
          'Output `git log --oneline` menampilkan 1 commit (`feat: simpan versi awal toko karsa`) dan `git status` menampilkan `nothing to commit, working tree clean`.',
      },
      {
        id: 'f08-lab-2',
        title: 'Latihan Branch Fitur, Audit git diff & Merge ke main',
        goal: 'Mencoba alur kerja profesional: membuat cabang baru `feat/catatan-rilis`, melakukan satu perubahan kecil, memeriksa `git status` & `git diff`, menyimpan commit atomik, lalu menggabungkannya kembali ke `main`.',
        whyArchitecturally:
          'Membiasakan branch + diff pada perubahan kecil membuatmu siap memakai Git sebagai sabuk pengaman ketika nanti bereksperimen besar atau bekerja bersama AI.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Buat Branch Fitur & Cek Posisi Aktif',
            shellType: 'powershell',
            command: `git switch -c feat/catatan-rilis
git branch`,
            breakdowns: [
              {
                command: 'git switch -c feat/catatan-rilis',
                meaning: 'Membuat cabang baru bernama `feat/catatan-rilis` dan langsung berpindah ke sana.',
              },
              {
                command: 'git branch',
                meaning: 'Memastikan tanda bintang `*` berada di samping `feat/catatan-rilis`.',
              },
            ],
          },
          {
            label: 'Blok 2 (PowerShell) — Audit Diff, Commit Atomik & Merge ke main',
            shellType: 'powershell',
            command: `git status
git diff --stat
git diff README.md
git add README.md
git commit -m "docs: tambah catatan status rilis pertama"
git switch main
git merge feat/catatan-rilis
git branch -d feat/catatan-rilis
git log --oneline`,
            warningNote:
              'Sebelum menjalankan Blok 2, edit dulu `README.md` (tambahkan 1 baris catatan versi, misalnya `Versi belajar: Blok B selesai.`).',
            breakdowns: [
              {
                command: 'git diff --stat',
                meaning: 'Melihat ringkasan file mana saja yang tersentuh sebelum di-add.',
              },
              {
                command: 'git merge feat/catatan-rilis',
                meaning: 'Menggabungkan hasil kerja cabang fitur kembali ke cabang utama `main`.',
              },
              {
                command: 'git branch -d feat/catatan-rilis',
                meaning: 'Menghapus label cabang fitur yang sudah selesai digabung agar rapi.',
              },
            ],
          },
        ],
        verification:
          '`git log --oneline` menampilkan 2 commit rapi di cabang `main`, dan `git branch` hanya menyisakan `* main`.',
      },
      {
        id: 'f08-lab-3',
        title: 'Buat Repositori GitHub & Unggah dengan git push',
        goal: 'Menyambungkan repositori lokal `toko-karsa/` ke GitHub memakai alias remote `origin`, lalu mengunggah riwayat commit cabang `main` ke internet.',
        whyArchitecturally:
          'Menaruh salinan repositori di GitHub memberi cadangan cloud di luar laptop sekaligus menjadi syarat langsung untuk mengaktifkan URL publik di GitHub Pages.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Sambungkan Remote origin & Push Pertama',
            shellType: 'powershell',
            command: `git remote add origin https://github.com/USERNAME_KAMU/toko-karsa.git
git remote -v
git push -u origin main`,
            warningNote:
              'Ganti `USERNAME_KAMU` dengan username GitHub aslimu. Saat muncul jendela login Git Credential Manager, klik sign-in lewat browser (bukan memasukkan password biasa di terminal).',
            breakdowns: [
              {
                command: 'git remote add origin ...',
                meaning: 'Mendaftarkan alamat URL repositori GitHub dengan nama alias `origin`.',
              },
              {
                command: 'git remote -v',
                meaning: 'Memeriksa bahwa URL `fetch` dan `push` sudah benar tanpa salah ketik.',
              },
              {
                command: 'git push -u origin main',
                meaning: 'Mengunggah cabang `main` ke GitHub sekaligus mengikatnya agar berikutnya cukup `git push`.',
              },
            ],
          },
        ],
        practicalTips: [
          'Di GitHub.com, klik tombol `+` → `New repository`, beri nama `toko-karsa`, pilih `Public`, dan BIARKAN opsi "Add a README file" serta ".gitignore" TIDAK dicentang.',
          'Jika muncul salah ketik URL pada `origin`, perbaiki dengan `git remote set-url origin https://github.com/USERNAME_KAMU/toko-karsa.git`.',
        ],
        verification:
          'Buka `https://github.com/USERNAME_KAMU/toko-karsa` di browser: semua file proyek terlihat lengkap dan isi `README.md` otomatis tampil rapi di halaman utama repositori.',
      },
      {
        id: 'f08-lab-4',
        title: 'Aktifkan GitHub Pages & Verifikasi Website Online Pertama',
        goal: 'Menayangkan website Toko Karsa ke URL publik HTTPS lewat GitHub Pages, menguji halaman utama & kasir di DevTools Network (0 error 404), lalu memperbarui tautan demo live di `README.md`.',
        whyArchitecturally:
          'Menguji situs langsung di URL publik subpath `/toko-karsa/` membuktikan seluruh path relatif `./styles.css`, `./kasir.js`, dan `./gambar/...` benar serta peka huruf kecil/besar aman di server Linux.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Simpan Tautan Demo Live ke README.md & Push',
            shellType: 'powershell',
            command: `git status
git diff README.md
git add README.md
git commit -m "docs: tambahkan tautan demo live github pages"
git push`,
            warningNote:
              'Perbarui dulu baris "(Tautan GitHub Pages akan ditambahkan pada Langkah 4)" di `README.md` dengan URL aktifmu `https://USERNAME_KAMU.github.io/toko-karsa/`.',
            breakdowns: [
              {
                command: 'git push',
                meaning: 'Karena Langkah 3 sudah memakai `-u`, kini cukup mengetik `git push` saja.',
              },
            ],
          },
        ],
        practicalTips: [
          'Di halaman repo GitHub, buka menu `Settings` → `Pages` (di sidebar kiri) → pada `Build and deployment`, pilih Source `Deploy from a branch` → Branch `main` dan folder `/ (root)` → klik `Save`.',
          'Tunggu 1–2 menit lalu refresh halaman `Settings → Pages` hingga muncul banner URL publik `https://USERNAME_KAMU.github.io/toko-karsa/`.',
          'Buka URL tersebut (dan tambahkan `kasir.html` di belakangnya untuk mencoba keranjang lokal). Tekan `F12` → tab `Network` → refresh (`F5`) dan pastikan 0 file berstatus `404`.',
          'Alternatif bila ingin mencoba layanan lain di proyek berikutnya: Netlify dan Vercel juga menyediakan deploy statis gratis langsung dari repositori GitHub.',
        ],
        verification:
          'Website Toko Karsa dapat dibuka lewat URL publik HTTPS dari laptop maupun HP, CSS & gambar tampil utuh tanpa error 404, fitur kasir berjalan, dan tautan demo tercatat di `README.md`.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: "error: failed to push some refs to 'https://github.com/...'",
        cause: 'Repositori GitHub dibuat dengan mencentang README atau .gitignore otomatis sehingga memiliki commit berbeda dari laptop.',
        fix: 'Buat ulang repo kosong di GitHub (tanpa centang README/.gitignore), atau gabungkan dengan `git pull origin main --allow-unrelated-histories` lalu `git push -u origin main`.',
      },
      {
        errorSignature: 'Tampilan online di GitHub Pages polos tanpa warna CSS atau gambar pecah (404)',
        cause: 'Path memakai garis miring di depan (`/styles.css`) atau ada perbedaan huruf besar/kecil nama file di server Linux.',
        fix: 'Ubah menjadi path relatif `./styles.css`, `./kasir.js`, dan `./gambar/kopi-arabika.svg` serta pastikan seluruh nama file huruf kecil semua, lalu commit & `git push`.',
      },
      {
        errorSignature: "fatal: not a git repository (or any of the parent directories): .git",
        cause: 'Terminal masih berada di folder induk (mis. `belajar-web/`), belum masuk ke dalam folder `toko-karsa/` tempat `.git` berada.',
        fix: 'Pindah dulu ke folder proyek dengan `cd belajar-web/toko-karsa` (atau `dir` untuk mengecek posisimu).',
      },
      {
        errorSignature: 'Autentikasi git push gagal atau jendela login Git Credential Manager (GCM) tidak muncul',
        cause: 'Jendela browser login tersembunyi di belakang aplikasi lain, GCM belum aktif, atau terminal meminta kredensial manual (password akun GitHub biasa sudah tidak berlaku).',
        fix: 'Cek ikon browser/login di taskbar Windows, atau aktifkan GCM dengan `git config --global credential.helper manager` lalu ulangi `git push -u origin main`. Jika tetap gagal, buat Personal Access Token (PAT) di GitHub (`Settings → Developer settings → Personal access tokens`) lalu tempelkan sebagai password saat diminta.',
      },
      {
        errorSignature: 'Perubahan yang baru di-push belum terlihat di URL GitHub Pages',
        cause: 'GitHub Pages membutuhkan waktu sekitar 1–2 menit untuk membangun ulang situs dan browser kadang menyimpan cache lama.',
        fix: 'Cek tab `Actions` (penunjuk progres publikasi di bagian atas halaman repositori GitHub) atau menu `Settings → Pages` sampai status selesai hijau, lalu tekan `Ctrl + Shift + R` di browser untuk refresh keras.',
      },
    ],
  },

  // ============================================================================
  // FASE 09 — KATALOG PRODUK API PUBLIK (ES MODULES, NPM & ASYNC/AWAIT)
  // ============================================================================
  9: {
    title: 'Proyek Mini: Katalog Produk API Publik TokoKarsa (ES Modules & Async/Await)',
    subtitle:
      'Bangun proyek kecil terstruktur memakai package.json ("type": "module"), ES Modules (import/export), Custom Error, AbortController, dan fetch() ke API publik dengan 4 kondisi UI lengkap.',
    projectFolderStatus:
      'Tahap 09 · Proyek Mini JS Modern di belajar-web/katalog-api-tokokarsa/',
    folderTree: `belajar-web/katalog-api-tokokarsa/
├── .gitignore                # Mengabaikan node_modules/
├── package.json              # "type": "module" & skrip uji Node.js
├── index.html                # Halaman katalog 4 kondisi UI
└── src/
    ├── format.js             # Helper format Rupiah & ringkasan imutabel
    ├── api.js                # ApiHttpError, fetch() + guard res.ok + AbortSignal
    └── app.js                # Menghubungkan DOM + 4 kondisi UI + AbortController`,
    prerequisites: [
      'Node.js LTS terpasang (cek dengan `node -v`) dan ekstensi Live Server aktif di VS Code',
      'Koneksi internet saat menguji API publik `https://dummyjson.com/products?limit=6`',
    ],
    steps: [
      {
        id: 'f09-lab-1',
        title: 'Siapkan Folder, package.json ("type": "module") & .gitignore',
        goal: 'Membuat struktur folder proyek katalog, menyiapkan konfigurasi ES Modules di package.json, dan melindungi Git dari node_modules/.',
        whyArchitecturally:
          'Menandai "type": "module" sejak awal membuat kode di Node.js dan browser sama-sama memakai standar import/export yang seragam.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Buat Folder Proyek Katalog',
            shellType: 'powershell',
            command: `mkdir belajar-web\\katalog-api-tokokarsa
mkdir belajar-web\\katalog-api-tokokarsa\\src
cd belajar-web\\katalog-api-tokokarsa
npm.cmd init -y`,
            breakdowns: [
              {
                command: 'npm.cmd init -y',
                meaning: 'Membuat file package.json awal otomatis tanpa tanya-jawab.',
              },
            ],
          },
        ],
        fileSnippets: [
          {
            filePath: 'belajar-web/katalog-api-tokokarsa/package.json',
            language: 'json',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction: 'Perbarui isi package.json agar mengaktifkan ES Modules.',
            code: `{
  "name": "katalog-api-tokokarsa",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "check": "node --check src/format.js"
  }
}`,
          },
          {
            filePath: 'belajar-web/katalog-api-tokokarsa/.gitignore',
            language: 'text',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Pastikan node_modules/ tidak pernah ikut masuk ke Git.',
            code: `node_modules/
.DS_Store`,
          },
        ],
        verification: 'File `package.json` memiliki `"type": "module"` dan `.gitignore` memuat `node_modules/`.',
      },
      {
        id: 'f09-lab-2',
        title: 'Buat Modul Helper & Klien API Aman (src/format.js & src/api.js)',
        goal: 'Memisahkan logika format Rupiah imutabel dan pemanggil API fetch() dengan ApiHttpError serta guard res.ok.',
        whyArchitecturally:
          'Pemisahan modul membuat setiap file singkat, mudah dibaca ulang, dan mudah diuji langsung lewat Node.js sebelum dipasang ke browser.',
        fileSnippets: [
          {
            filePath: 'belajar-web/katalog-api-tokokarsa/src/format.js',
            language: 'javascript',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Simpan helper format dan ringkasan katalog imutabel.',
            code: `export function formatRupiah(nominal) {
  return 'Rp ' + Math.round(nominal ?? 0).toLocaleString('id-ID');
}

export function hitungRingkasan(items) {
  const daftar = [...items];
  const totalHarga = daftar.reduce((acc, item) => acc + (item.priceIdr ?? 0), 0);
  const rataHarga = daftar.length === 0 ? 0 : Math.round(totalHarga / daftar.length);
  return { jumlah: daftar.length, totalHarga, rataHarga };
}`,
          },
          {
            filePath: 'belajar-web/katalog-api-tokokarsa/src/api.js',
            language: 'javascript',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Buat Custom Error ApiHttpError dan fungsi async ambilProdukPublik().',
            code: `export class ApiHttpError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiHttpError';
    this.status = status;
  }
}

export async function ambilProdukPublik(limit = 6, signal) {
  const url = 'https://dummyjson.com/products?limit=' + limit;
  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new ApiHttpError('Gagal memuat katalog (HTTP ' + res.status + ')', res.status);
  }
  const data = await res.json();
  const rawList = Array.isArray(data.products) ? data.products : [];
  return rawList.map((item) => ({
    id: item.id,
    title: item.title,
    priceIdr: Math.round((item.price ?? 0) * 16000),
  }));
}`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Cek Sintaks Modul dengan Node.js',
            shellType: 'powershell',
            command: `node --check src/format.js
node --check src/api.js`,
          },
        ],
        verification: 'Kedua perintah `node --check` selesai tanpa pesan error merah.',
      },
      {
        id: 'f09-lab-3',
        title: 'Rakit Halaman Katalog 4 Kondisi UI (index.html & src/app.js)',
        goal: 'Menampilkan status loading, error, empty, dan ready di browser dengan tombol Muat Ulang dan Batalkan (AbortController).',
        whyArchitecturally:
          'Setiap pemanggilan jaringan nyata harus jujur kepada pengguna: memberi tanda saat memuat, pesan ramah saat gagal, dan tombol batal bila request terlalu lama.',
        fileSnippets: [
          {
            filePath: 'belajar-web/katalog-api-tokokarsa/index.html',
            language: 'html',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Buat kerangka HTML bersih yang memuat src/app.js sebagai ES Module.',
            code: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Katalog API TokoKarsa</title>
</head>
<body>
  <main>
    <h1>Katalog API TokoKarsa</h1>
    <button id="btn-muat" type="button">Muat Ulang</button>
    <button id="btn-kosong" type="button">Uji Empty</button>
    <button id="btn-batal" type="button">Batalkan</button>
    <p id="status">Menunggu...</p>
    <p id="ringkasan"></p>
    <ul id="daftar"></ul>
  </main>
  <script type="module" src="./src/app.js"></script>
</body>
</html>`,
          },
          {
            filePath: 'belajar-web/katalog-api-tokokarsa/src/app.js',
            language: 'javascript',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Hubungkan tombol, AbortController, dan 4 kondisi UI ke DOM.',
            code: `import { ambilProdukPublik, ApiHttpError } from './api.js';
import { formatRupiah, hitungRingkasan } from './format.js';

const statusEl = document.querySelector('#status');
const ringkasanEl = document.querySelector('#ringkasan');
const daftarEl = document.querySelector('#daftar');
let activeController = null;

function renderItems(items) {
  daftarEl.innerHTML = '';
  for (const item of items) {
    const li = document.createElement('li');
    li.textContent = item.title + ' — ' + formatRupiah(item.priceIdr);
    daftarEl.append(li);
  }
}

async function muatKatalog(limit = 6) {
  if (activeController) activeController.abort();
  activeController = new AbortController();

  statusEl.textContent = 'Sedang memuat katalog...';
  ringkasanEl.textContent = '';
  daftarEl.innerHTML = '';

  try {
    const items = await ambilProdukPublik(limit, activeController.signal);
    if (items.length === 0) {
      statusEl.textContent = 'Belum ada produk (empty).';
      return;
    }
    const info = hitungRingkasan(items);
    statusEl.textContent = 'Katalog siap (' + info.jumlah + ' produk).';
    ringkasanEl.textContent = 'Rata-rata harga: ' + formatRupiah(info.rataHarga);
    renderItems(items);
  } catch (err) {
    if (err && err.name === 'AbortError') {
      statusEl.textContent = 'Permintaan dibatalkan.';
    } else if (err instanceof ApiHttpError) {
      statusEl.textContent = err.message;
    } else {
      statusEl.textContent = 'Gagal terhubung ke API.';
    }
  } finally {
    activeController = null;
  }
}

document.querySelector('#btn-muat').addEventListener('click', () => muatKatalog(6));
document.querySelector('#btn-kosong').addEventListener('click', () => muatKatalog(0));
document.querySelector('#btn-batal').addEventListener('click', () => {
  if (activeController) activeController.abort();
});

muatKatalog(6);`,
          },
        ],
        verification:
          'Buka `index.html` memakai ekstensi Live Server. Daftar produk tampil (ready), tombol Uji Empty menampilkan pesan empty, dan tidak ada error merah di DevTools Console.',
      },
      {
        id: 'f09-lab-4',
        title: 'Uji Kondisi Error di DevTools & Simpan Commit Git',
        goal: 'Memverifikasi status error dengan mode Offline di tab Network DevTools lalu menyimpan progres proyek ke Git.',
        whyArchitecturally:
          'Aplikasi wajib diuji juga saat jaringan mati, bukan hanya saat internet lancar.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Simpan Snapshot Git',
            shellType: 'powershell',
            command: `git init -b main
git status
git add .gitignore package.json index.html src
git commit -m "feat(f09): katalog produk API publik dengan 4 kondisi UI"`,
          },
        ],
        verification:
          'Saat DevTools → Network disetel ke Offline lalu klik Muat Ulang, muncul pesan "Gagal terhubung ke API." Kembalikan ke No throttling dan pastikan `node_modules/` tidak muncul di `git status`.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'CORS error / Failed to load module script',
        cause: 'File index.html dibuka langsung dengan klik dua kali (file://) bukan lewat server lokal.',
        fix: 'Klik kanan `index.html` di VS Code lalu pilih **Open with Live Server** agar ES Modules berjalan melalui http://.',
      },
      {
        errorSignature: 'ERR_MODULE_NOT_FOUND saat menjalankan node',
        cause: 'Lupa menambahkan ekstensi `.js` di belakang path impor lokal.',
        fix: 'Pastikan selalu menulis `from "./format.js"` (bukan `from "./format"`).',
      },
    ],
  },

  // ============================================================================
  // FASE 10 — MIGRASI MESIN KERANJANG KE TYPESCRIPT KETAT (ZERO any)
  // ============================================================================
  10: {
    title: 'Proyek Mini: Mesin Keranjang TypeScript Ketat (Zero any)',
    subtitle:
      'Migrasikan logika keranjang belanja TokoKarsa menjadi proyek TypeScript ketat dengan tsconfig.json, kontrak tipe domain, parser JSON aman dari unknown, dan pengujian error tipe nyata lewat tsc.',
    projectFolderStatus:
      'Tahap 10 · Proyek Mini TypeScript di belajar-web/keranjang-ts-tokokarsa/',
    folderTree: `belajar-web/keranjang-ts-tokokarsa/
├── .gitignore                # Mengabaikan node_modules/
├── package.json              # Skrip typecheck (tsc --noEmit) & start (tsx)
├── tsconfig.json             # strict: true & noEmit: true
└── src/
    ├── types/
    │   └── pos.ts            # PaymentMethod, Product, CartItem, CartSummary, ApiResult<T>
    ├── domain/
    │   └── cartEngine.ts     # addCartItem, calculateSummary, parseSavedCart
    └── index.ts              # Demo terminal & verifikasi output`,
    prerequisites: [
      'Node.js LTS terpasang (cek `node -v`) dan F09 selesai',
    ],
    steps: [
      {
        id: 'f10-lab-1',
        title: 'Inisialisasi Proyek TypeScript Ketat (tsconfig.json)',
        goal: 'Memasang TypeScript, tsx, dan @types/node lalu mengaktifkan strict mode dan noEmit di tsconfig.json.',
        whyArchitecturally:
          'Mengaktifkan `"strict": true` sejak awal membuat editor langsung menolak implicit any dan potensi bug null/undefined.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Buat Folder & Pasang Paket Dev TypeScript',
            shellType: 'powershell',
            command: `mkdir belajar-web\\keranjang-ts-tokokarsa
mkdir belajar-web\\keranjang-ts-tokokarsa\\src\\types
mkdir belajar-web\\keranjang-ts-tokokarsa\\src\\domain
cd belajar-web\\keranjang-ts-tokokarsa
npm.cmd init -y
npm.cmd install -D typescript tsx @types/node`,
          },
        ],
        fileSnippets: [
          {
            filePath: 'belajar-web/keranjang-ts-tokokarsa/tsconfig.json',
            language: 'json',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Aktifkan strict mode dan noEmit agar tsc fokus memeriksa tipe.',
            code: `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true,
    "verbatimModuleSyntax": true
  },
  "include": ["src"]
}`,
          },
          {
            filePath: 'belajar-web/keranjang-ts-tokokarsa/package.json',
            language: 'json',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction: 'Tambahkan skrip typecheck dan start.',
            code: `{
  "name": "keranjang-ts-tokokarsa",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "typecheck": "tsc --noEmit",
    "start": "tsx src/index.ts"
  },
  "devDependencies": {
    "@types/node": "^22.0.0",
    "tsx": "^4.19.0",
    "typescript": "^5.7.0"
  }
}`,
          },
        ],
        verification: 'Folder `node_modules/` dan `tsconfig.json` terbentuk rapi di dalam proyek.',
      },
      {
        id: 'f10-lab-2',
        title: 'Buat Kontrak Tipe Domain (src/types/pos.ts)',
        goal: 'Mendefinisikan PaymentMethod, Product (readonly id), CartItem, CartSummary, CreateProduct (Omit), dan ApiResult<T>.',
        whyArchitecturally:
          'Satu file kontrak tipe mencegah duplikasi struktur data dan membuat perubahan skema langsung terlihat di seluruh file lain.',
        fileSnippets: [
          {
            filePath: 'belajar-web/keranjang-ts-tokokarsa/src/types/pos.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Tulis seluruh kontrak tipe domain TokoKarsa bebas any.',
            code: `export type PaymentMethod = 'CASH' | 'QRIS' | 'DEBIT';

export interface Product {
  readonly id: number;
  sku: string;
  name: string;
  price: number;
  stock: number;
  discount?: number;
}

export type CreateProduct = Omit<Product, 'id'>;

export interface CartItem {
  productId: number;
  name: string;
  price: number;
  qty: number;
}

export interface CartSummary {
  subtotal: number;
  discount: number;
  tax: number;
  grandTotal: number;
}

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string };`,
          },
        ],
        verification: 'Tidak ada garis merah maupun kata kunci `any` di `src/types/pos.ts`.',
      },
      {
        id: 'f10-lab-3',
        title: 'Tulis Mesin Keranjang & Parser JSON Aman (src/domain/cartEngine.ts & src/index.ts)',
        goal: 'Memigrasikan logika keranjang imutabel serta mengamankan JSON.parse() dari unknown memakai validasi runtime nyata.',
        whyArchitecturally:
          'Menggunakan `import type` dan `readonly CartItem[]` menjamin disiplin imutabilitas sekaligus lolos aturan `verbatimModuleSyntax`.',
        fileSnippets: [
          {
            filePath: 'belajar-web/keranjang-ts-tokokarsa/src/domain/cartEngine.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Buat fungsi addCartItem, calculateSummary, dan parseSavedCart.',
            code: `import type { CartItem, CartSummary, Product } from '../types/pos.js';

export function addCartItem(cart: readonly CartItem[], product: Product): CartItem[] {
  if (product.stock <= 0) {
    return [...cart];
  }
  const existing = cart.find((item) => item.productId === product.id);
  if (existing) {
    return cart.map((item) =>
      item.productId === product.id
        ? { ...item, qty: Math.min(item.qty + 1, product.stock) }
        : item
    );
  }
  return [...cart, { productId: product.id, name: product.name, price: product.price, qty: 1 }];
}

export function calculateSummary(cart: readonly CartItem[], discountPercent = 0): CartSummary {
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const discount = Math.round(subtotal * (discountPercent / 100));
  const taxable = Math.max(0, subtotal - discount);
  const tax = Math.round(taxable * 0.11);
  return { subtotal, discount, tax, grandTotal: taxable + tax };
}

export function parseSavedCart(raw: string): CartItem[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    const items: CartItem[] = [];
    for (const row of parsed) {
      if (typeof row !== 'object' || row === null) continue;
      const obj = row as Record<string, unknown>;
      if (
        typeof obj.productId === 'number' &&
        typeof obj.name === 'string' &&
        typeof obj.price === 'number' &&
        typeof obj.qty === 'number'
      ) {
        items.push({
          productId: obj.productId,
          name: obj.name,
          price: obj.price,
          qty: obj.qty,
        });
      }
    }
    return items;
  } catch {
    return [];
  }
}`,
          },
          {
            filePath: 'belajar-web/keranjang-ts-tokokarsa/src/index.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction: 'Buat titik masuk terminal untuk menguji mesin keranjang.',
            code: `import type { PaymentMethod, Product } from './types/pos.js';
import { addCartItem, calculateSummary, parseSavedCart } from './domain/cartEngine.js';

const kopi: Product = { id: 1, sku: 'KOP-01', name: 'Arabika', price: 45000, stock: 5 };
const metode: PaymentMethod = 'QRIS';
const cart1 = addCartItem([], kopi);
const cart2 = addCartItem(cart1, kopi);
const summary = calculateSummary(cart2, 0);
const restored = parseSavedCart(JSON.stringify(cart2));

console.log('Metode:', metode);
console.log('Qty:', cart2[0].qty, '| Grand Total:', summary.grandTotal);
console.log('Pulih dari JSON:', restored.length, 'item');
console.log('JSON rusak:', parseSavedCart('{rusak').length, 'item');`,
          },
        ],
        verification: 'Kedua file tersimpan rapi tanpa error merah di editor.',
      },
      {
        id: 'f10-lab-4',
        title: 'Uji TypeScript (typecheck), Jalankan via tsx & Simpan Git',
        goal: 'Membuktikan npm run typecheck lolos 0 error, menjalankan program di Node via tsx, dan menguji bahwa typo tipe benar-benar ditolak tsc.',
        whyArchitecturally:
          'Uji coba sengaja (misal menulis `"qris"` huruf kecil) membuktikan TypeScript benar-benar bekerja menjaga kode sebelum rilis.',
        fileSnippets: [
          {
            filePath: 'belajar-web/keranjang-ts-tokokarsa/.gitignore',
            language: 'gitignore',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file .gitignore langsung di VS Code agar tersimpan dalam format UTF-8 bersih (hindari `echo node_modules/ > .gitignore` di PowerShell 5.1 karena menghasilkan UTF-16 LE BOM yang tidak terbaca Git).',
            code: `node_modules/
`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Audit Tipe & Jalankan Proyek',
            shellType: 'powershell',
            command: `npm.cmd run typecheck
npm.cmd start`,
          },
          {
            label: 'Blok 2 (PowerShell) — Simpan Snapshot Git',
            shellType: 'powershell',
            command: `git init -b main
git add .gitignore package.json package-lock.json tsconfig.json src
git commit -m "feat(f10): mesin keranjang TypeScript ketat zero any"`,
            warningNote:
              'Pastikan file `.gitignore` di atas sudah dibuat dan disimpan lewat VS Code sebelum menjalankan `git add`. Jangan memakai `echo node_modules/ > .gitignore` di PowerShell 5.1 karena encoding UTF-16 LE BOM membuat Git mengabaikan isinya.',
          },
        ],
        verification:
          '`npm.cmd run typecheck` selesai dengan 0 error, dan `npm.cmd start` mencetak `Qty: 2 | Grand Total: 99900`, `Pulih dari JSON: 1 item`, serta `JSON rusak: 0 item`.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: "error TS1484: 'Product' is a type and must be imported using a type-only import",
        cause: 'Opsi `verbatimModuleSyntax: true` mewajibkan `import type` khusus untuk interface dan type.',
        fix: 'Ubah menjadi `import type { Product } from ...` seperti pada contoh kode di atas.',
      },
      {
        errorSignature: 'error TS2322: Type \'"qris"\' is not assignable to type \'PaymentMethod\'',
        cause: 'Literal union hanya menerima huruf besar `CASH`, `QRIS`, atau `DEBIT`.',
        fix: 'Ganti menjadi `QRIS` (huruf besar semua).',
      },
    ],
  },

  // ============================================================================
  // FASE 03 — INTERAKTIVITAS REACT: FILTER LIVE, SCANNER F2 & KERANJANG HIDUP
  // ============================================================================
  11: {
    title: 'Proyek Mini: Layar Kasir React + TypeScript + Tailwind CSS v4 (Data Dummy)',
    subtitle:
      'Membangun layar kasir TokoKarsa POS di laptop memakai Vite, React, TypeScript ketat (Zero any), dan Tailwind CSS v4 tanpa backend: katalog tersaring live, keranjang immutabel, Controlled Form uang tunai, Lifting State Up, serta inspeksi Box Model di DevTools.',
    projectFolderStatus:
      'Tahap 11 · Proyek Mini React Dasar di belajar-web/kasir-react-tokokarsa/',
    folderTree: `belajar-web/kasir-react-tokokarsa/
├── vite.config.ts              # Plugin React + @tailwindcss/vite
├── index.html                  # Wadah <div id="root"></div>
└── src/
    ├── index.css               # @import "tailwindcss"; + utilitas kecil tambahan
    ├── main.tsx                # Titik masuk createRoot()
    ├── types/
    │   └── pos.ts              # Kontrak Product, CartItem, CartSummary, PaymentEval
    ├── data/
    │   └── products.ts         # Data dummy KPI-01, TEH-01, ROT-01, SUS-01
    ├── utils/
    │   └── cart.ts             # Fungsi murni keranjang, pajak 11%, & sanitasi tunai
    ├── components/
    │   ├── PanelBox.tsx        # Pembungkus modular dengan prop children
    │   ├── CatalogPanel.tsx    # Input cari terkendali & daftar produk ber-key sku
    │   └── CartPanel.tsx       # Struk aktif, +/-, hapus, & form uang tunai
    └── App.tsx                 # Induk Lifting State Up & Derived State`,
    prerequisites: [
      'Node.js LTS terpasang (cek `node -v`) dan F10 (TypeScript) selesai',
      'Koneksi internet aktif untuk memasang paket Vite dan Tailwind CSS v4',
    ],
    steps: [
      {
        id: 'f11-lab-1',
        title: 'Buat Proyek Vite React + TypeScript & Pasang Tailwind CSS v4',
        goal: 'Menyiapkan folder proyek belajar-web/kasir-react-tokokarsa/ memakai template react-ts dan mengaktifkan Tailwind CSS v4 melalui plugin @tailwindcss/vite.',
        whyArchitecturally:
          'Vite memberikan server dev HMR yang cepat, sementara plugin resmi @tailwindcss/vite memproses @import "tailwindcss"; langsung tanpa konfigurasi Tailwind v3 yang rumit.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell 5.1) — Buat Proyek Vite React TS',
            shellType: 'powershell',
            command: `cd belajar-web
npm.cmd create vite@latest kasir-react-tokokarsa -- --template react-ts`,
            warningNote:
              'Jika PowerShell menanyakan apakah ingin menjalankan paket atau membuka server sekarang, pilih "No" lalu lanjutkan ke Blok 2.',
            breakdowns: [
              {
                command: 'cd belajar-web',
                meaning: 'Masuk ke folder kerja utama belajar dari fase sebelumnya.',
              },
              {
                command: 'npm.cmd create vite@latest kasir-react-tokokarsa -- --template react-ts',
                meaning: 'Membuat kerangka proyek React + TypeScript siap pakai dengan Vite.',
              },
            ],
          },
          {
            label: 'Blok 2 (PowerShell 5.1) — Masuk Folder & Pasang Paket Tailwind v4',
            shellType: 'powershell',
            command: `cd kasir-react-tokokarsa
npm.cmd install
npm.cmd install -D tailwindcss @tailwindcss/vite`,
            breakdowns: [
              {
                command: 'npm.cmd install',
                meaning: 'Mengunduh dependensi bawaan React, TypeScript, dan Vite.',
              },
              {
                command: 'npm.cmd install -D tailwindcss @tailwindcss/vite',
                meaning: 'Memasang Tailwind CSS v4 beserta plugin integrasi resmi untuk Vite.',
              },
            ],
          },
        ],
        alternativeTrack: {
          primaryLabel: 'Windows (PowerShell)',
          secondaryLabel: 'macOS / Linux',
          secondaryTerminalBlocks: [
            {
              label: 'Blok 1 (Bash/Zsh) — Buat Proyek Vite React TS',
              shellType: 'bash',
              command: `cd belajar-web
npm create vite@latest kasir-react-tokokarsa -- --template react-ts`,
            },
            {
              label: 'Blok 2 (Bash/Zsh) — Masuk Folder & Pasang Paket Tailwind v4',
              shellType: 'bash',
              command: `cd kasir-react-tokokarsa
npm install
npm install -D tailwindcss @tailwindcss/vite`,
            },
          ],
        },
        fileSnippets: [
          {
            filePath: 'belajar-web/kasir-react-tokokarsa/vite.config.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Buka vite.config.ts di VS Code, lalu timpa isinya agar plugin tailwindcss() terdaftar bersama react().',
            code: `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});`,
          },
          {
            filePath: 'belajar-web/kasir-react-tokokarsa/src/index.css',
            language: 'css',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Hapus CSS bawaan Vite di src/index.css lalu isi satu baris impor Tailwind CSS v4 ini.',
            code: `@import "tailwindcss";`,
          },
        ],
        verification:
          'File `vite.config.ts` memuat plugin `tailwindcss()` dan `src/index.css` berisi `@import "tailwindcss";`. Pastikan juga `.gitignore` bawaan Vite sudah mencantumkan `node_modules`.',
      },
      {
        id: 'f11-lab-2',
        title: 'Buat Tipe Data, Katalog Dummy & Fungsi Murni Keranjang (Zero any)',
        goal: 'Memisahkan kontrak TypeScript, data produk contoh (KPI-01, TEH-01, ROT-01, SUS-01), dan fungsi hitung immutabel dari komponen UI.',
        whyArchitecturally:
          'Menaruh logika tambah/ubah/hapus keranjang dan perhitungan pajak di utilitas murni membuat komponen React tetap ringkas dan mudah dibaca.',
        fileSnippets: [
          {
            filePath: 'belajar-web/kasir-react-tokokarsa/src/types/pos.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat folder src/types/ lalu buat file pos.ts dengan seluruh properti bertipe ketat.',
            code: `export type StockStatus = 'ok' | 'low' | 'out';

export interface Product {
  readonly sku: string;
  readonly name: string;
  readonly price: number;
  readonly stock: number;
  readonly badge?: string;
}

export interface CartItem {
  readonly sku: string;
  readonly name: string;
  readonly unitPrice: number;
  readonly qty: number;
}

export interface CartSummary {
  readonly totalQty: number;
  readonly subtotal: number;
  readonly taxAmount: number;
  readonly grandTotal: number;
}

export interface PaymentEval {
  readonly valid: boolean;
  readonly changeDue: number;
  readonly message: string;
}`,
          },
          {
            filePath: 'belajar-web/kasir-react-tokokarsa/src/data/products.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat folder src/data/ lalu buat file products.ts berisi katalog dummy konsisten TokoKarsa.',
            code: `import type { Product } from '../types/pos';

export const DUMMY_PRODUCTS: readonly Product[] = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 8, badge: 'Terlaris' },
  { sku: 'TEH-01', name: 'Teh Melati 100g', price: 22000, stock: 6 },
  { sku: 'ROT-01', name: 'Roti Sourdough', price: 28000, stock: 3, badge: 'Promo' },
  { sku: 'SUS-01', name: 'Susu Oat Barista 1L', price: 32000, stock: 5 },
];`,
          },
          {
            filePath: 'belajar-web/kasir-react-tokokarsa/src/utils/cart.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat folder src/utils/ lalu buat file cart.ts untuk logika immutabel, Derived State, dan sanitasi uang tunai.',
            code: `import type { CartItem, CartSummary, PaymentEval, Product, StockStatus } from '../types/pos';

export function formatRupiah(amount: number): string {
  return \`Rp \${amount.toLocaleString('id-ID')}\`;
}

export function getStockStatus(remainingStock: number): StockStatus {
  if (remainingStock <= 0) return 'out';
  if (remainingStock <= 3) return 'low';
  return 'ok';
}

export function addItemToCart(prevCart: readonly CartItem[], product: Product): CartItem[] {
  const existing = prevCart.find((item) => item.sku === product.sku);
  if (existing) {
    if (existing.qty >= product.stock) return [...prevCart];
    return prevCart.map((item) =>
      item.sku === product.sku ? { ...item, qty: item.qty + 1 } : item
    );
  }
  return [
    ...prevCart,
    { sku: product.sku, name: product.name, unitPrice: product.price, qty: 1 },
  ];
}

export function updateCartQty(
  prevCart: readonly CartItem[],
  sku: string,
  nextQty: number,
  maxStock: number
): CartItem[] {
  if (nextQty <= 0) {
    return prevCart.filter((item) => item.sku !== sku);
  }
  const safeQty = Math.min(nextQty, maxStock);
  return prevCart.map((item) =>
    item.sku === sku ? { ...item, qty: safeQty } : item
  );
}

export function calculateCartSummary(cart: readonly CartItem[]): CartSummary {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const taxAmount = Math.round(subtotal * 0.11);
  return {
    totalQty,
    subtotal,
    taxAmount,
    grandTotal: subtotal + taxAmount,
  };
}

export function parseCashInput(raw: string): number {
  const digits = raw.replace(/[^0-9]/g, '');
  return digits ? Number(digits) : 0;
}

export function evaluatePayment(grandTotal: number, cashText: string): PaymentEval {
  const cash = parseCashInput(cashText);
  if (grandTotal <= 0) {
    return { valid: false, changeDue: 0, message: 'Keranjang masih kosong.' };
  }
  const changeDue = cash - grandTotal;
  if (changeDue < 0) {
    return {
      valid: false,
      changeDue,
      message: \`Uang tunai kurang \${formatRupiah(Math.abs(changeDue))}.\`,
    };
  }
  return {
    valid: true,
    changeDue,
    message: \`Kembalian: \${formatRupiah(changeDue)}\`,
  };
}`,
          },
        ],
        verification:
          'Tiga file dasar (`pos.ts`, `products.ts`, `cart.ts`) tersimpan rapi tanpa garis merah TypeScript.',
      },
      {
        id: 'f11-lab-3',
        title: 'Buat Komponen Modular (PanelBox, CatalogPanel & CartPanel)',
        goal: 'Memecah tampilan kasir menjadi komponen fungsional PascalCase dengan Props read-only, children, key stabil, Controlled Input, dan peta kelas Tailwind utuh.',
        whyArchitecturally:
          'Pemisahan komponen presentasi memastikan tidak ada duplikasi state di panel kiri maupun kanan—seluruh data mengalir satu arah dari induk.',
        fileSnippets: [
          {
            filePath: 'belajar-web/kasir-react-tokokarsa/src/components/PanelBox.tsx',
            language: 'tsx',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat folder src/components/ lalu simpan PanelBox.tsx sebagai komponen pembungkus memakai prop children.',
            code: `import type { ReactNode } from 'react';

interface PanelBoxProps {
  title: string;
  aside?: ReactNode;
  children: ReactNode;
}

export function PanelBox({ title, aside, children }: PanelBoxProps) {
  return (
    <section className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <h2 className="text-base font-bold text-slate-900">{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
}`,
          },
          {
            filePath: 'belajar-web/kasir-react-tokokarsa/src/components/CatalogPanel.tsx',
            language: 'tsx',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat CatalogPanel.tsx dengan input pencarian terkendali, peta kelas status utuh (anti Purge Bug), dan key={product.sku}.',
            code: `import type { CartItem, Product, StockStatus } from '../types/pos';
import { formatRupiah, getStockStatus } from '../utils/cart';
import { PanelBox } from './PanelBox';

const STATUS_BADGE_CLASSES: Record<StockStatus, string> = {
  ok: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  low: 'border-amber-200 bg-amber-50 text-amber-800',
  out: 'border-rose-200 bg-rose-50 text-rose-800',
};

interface CatalogPanelProps {
  products: readonly Product[];
  cart: readonly CartItem[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onAddProduct: (product: Product) => void;
}

export function CatalogPanel({
  products,
  cart,
  searchQuery,
  onSearchChange,
  onAddProduct,
}: CatalogPanelProps) {
  return (
    <PanelBox
      title="Katalog Produk"
      aside={
        <span className="font-mono text-xs text-slate-500">
          {products.length} produk tampil
        </span>
      }
    >
      <div className="mb-4">
        <label
          htmlFor="cari-produk"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
        >
          Cari Nama Produk atau Kode SKU
        </label>
        <div className="flex gap-2">
          <input
            id="cari-produk"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Contoh: Kopi atau KPI-01..."
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-teal-700 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {products.length === 0 ? (
        <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
          Tidak ada produk yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo;.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {products.map((product) => {
            const inCartQty = cart.find((item) => item.sku === product.sku)?.qty ?? 0;
            const remainingStock = product.stock - inCartQty;
            const status = getStockStatus(remainingStock);
            const isOut = status === 'out';

            return (
              <article
                key={product.sku}
                className="flex min-w-0 flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="font-semibold text-slate-600">{product.sku}</span>
                    <span
                      className={\`rounded-full border px-2 py-0.5 text-[11px] font-semibold \${STATUS_BADGE_CLASSES[status]}\`}
                    >
                      Sisa {remainingStock}
                    </span>
                  </div>
                  <h3 className="mt-2 truncate text-sm font-semibold text-slate-900">
                    {product.name}
                  </h3>
                  {product.badge && (
                    <span className="mt-1 inline-block rounded bg-teal-50 px-2 py-0.5 text-[11px] font-medium text-teal-800">
                      {product.badge}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
                  <span className="angka-rupiah font-mono text-sm font-bold tabular-nums text-teal-800">
                    {formatRupiah(product.price)}
                  </span>
                  <button
                    type="button"
                    disabled={isOut}
                    onClick={() => onAddProduct(product)}
                    className="rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
                  >
                    {isOut ? 'Habis' : '+ Tambah'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </PanelBox>
  );
}`,
          },
          {
            filePath: 'belajar-web/kasir-react-tokokarsa/src/components/CartPanel.tsx',
            language: 'tsx',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat CartPanel.tsx untuk daftar keranjang ber-key SKU, tombol +/-, ringkasan Derived State, serta form uang tunai terkendali.',
            code: `import type { FormEvent } from 'react';
import type { CartItem, CartSummary, PaymentEval } from '../types/pos';
import { formatRupiah } from '../utils/cart';
import { PanelBox } from './PanelBox';

interface CartPanelProps {
  cart: readonly CartItem[];
  summary: CartSummary;
  cashText: string;
  paymentEval: PaymentEval;
  receiptMessage: string;
  onCashChange: (value: string) => void;
  onChangeQty: (sku: string, nextQty: number) => void;
  onRemoveItem: (sku: string) => void;
  onClearCart: () => void;
  onPaySubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function CartPanel({
  cart,
  summary,
  cashText,
  paymentEval,
  receiptMessage,
  onCashChange,
  onChangeQty,
  onRemoveItem,
  onClearCart,
  onPaySubmit,
}: CartPanelProps) {
  return (
    <PanelBox
      title={\`Struk Aktif (\${summary.totalQty})\`}
      aside={
        cart.length > 0 ? (
          <button
            type="button"
            onClick={onClearCart}
            className="text-xs font-semibold text-rose-700 hover:underline"
          >
            Kosongkan
          </button>
        ) : null
      }
    >
      {cart.length === 0 ? (
        <p className="py-6 text-center text-sm text-slate-500">
          Keranjang masih kosong. Klik <strong>+ Tambah</strong> di katalog.
        </p>
      ) : (
        <ul className="divide-y divide-slate-200">
          {cart.map((item) => (
            <li key={item.sku} className="flex items-center justify-between gap-2 py-2.5 text-sm">
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-slate-900">{item.name}</p>
                <p className="angka-rupiah font-mono text-xs tabular-nums text-slate-500">
                  {formatRupiah(item.unitPrice)} × {item.qty}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label={\`Kurangi \${item.name}\`}
                  onClick={() => onChangeQty(item.sku, item.qty - 1)}
                  className="h-7 w-7 rounded border border-slate-300 bg-white font-mono text-xs font-bold hover:bg-slate-100"
                >
                  -
                </button>
                <span className="w-6 text-center font-mono text-xs font-semibold tabular-nums">
                  {item.qty}
                </span>
                <button
                  type="button"
                  aria-label={\`Tambah \${item.name}\`}
                  onClick={() => onChangeQty(item.sku, item.qty + 1)}
                  className="h-7 w-7 rounded border border-slate-300 bg-white font-mono text-xs font-bold hover:bg-slate-100"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveItem(item.sku)}
                  className="ml-1 text-xs font-semibold text-rose-700 hover:underline"
                >
                  Hapus
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 space-y-1.5 border-t border-slate-200 pt-3 text-sm">
        <div className="flex justify-between text-slate-600">
          <span>Subtotal</span>
          <span className="angka-rupiah font-mono tabular-nums">
            {formatRupiah(summary.subtotal)}
          </span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>PPN (11%)</span>
          <span className="angka-rupiah font-mono tabular-nums">
            {formatRupiah(summary.taxAmount)}
          </span>
        </div>
        <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
          <span>Total</span>
          <span className="angka-rupiah font-mono tabular-nums text-teal-800">
            {formatRupiah(summary.grandTotal)}
          </span>
        </div>
      </div>

      <form onSubmit={onPaySubmit} className="mt-4 space-y-3 border-t border-slate-200 pt-4">
        <div>
          <label
            htmlFor="uang-tunai"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600"
          >
            Uang Tunai Diterima (Rp)
          </label>
          <input
            id="uang-tunai"
            type="text"
            inputMode="numeric"
            value={cashText}
            onChange={(e) => onCashChange(e.target.value)}
            placeholder="Contoh: 100000"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums focus:border-teal-700 focus:outline-none"
          />
          {cart.length > 0 && (
            <p
              className={\`mt-1 text-xs font-medium \${
                paymentEval.valid ? 'text-emerald-700' : 'text-rose-700'
              }\`}
            >
              {paymentEval.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={!paymentEval.valid}
          className="w-full rounded-lg bg-teal-700 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
        >
          Konfirmasi Pembayaran (Lokal)
        </button>

        {receiptMessage && (
          <p
            role="status"
            className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-900"
          >
            {receiptMessage}
          </p>
        )}
      </form>
    </PanelBox>
  );
}`,
          },
        ],
        verification:
          'Komponen `PanelBox.tsx`, `CatalogPanel.tsx`, dan `CartPanel.tsx` tersimpan bersih tanpa peringatan TypeScript.',
      },
      {
        id: 'f11-lab-4',
        title: 'Satukan Lifting State Up di App.tsx, Tambah CSS Kecil & Uji di Browser',
        goal: 'Menghubungkan seluruh komponen di src/App.tsx memakai satu sumber kebenaran state, menambahkan aturan kecil tabular-nums di bagian bawah src/index.css, lalu memeriksa hasilnya lewat tsc dan DevTools.',
        whyArchitecturally:
          'Dengan meletakkan cart, searchQuery, dan cashText di App.tsx, kedua panel saudara selalu membaca data yang sama dan seluruh ringkasan harga dihitung sebagai Derived State.',
        fileSnippets: [
          {
            filePath: 'belajar-web/kasir-react-tokokarsa/src/App.tsx',
            language: 'tsx',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi src/App.tsx dengan komponen induk layar kasir React Dasar ini.',
            code: `import { useState, type FormEvent } from 'react';
import { CartPanel } from './components/CartPanel';
import { CatalogPanel } from './components/CatalogPanel';
import { DUMMY_PRODUCTS } from './data/products';
import type { CartItem, Product } from './types/pos';
import {
  addItemToCart,
  calculateCartSummary,
  evaluatePayment,
  formatRupiah,
  updateCartQty,
} from './utils/cart';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cashText, setCashText] = useState('');
  const [receiptMessage, setReceiptMessage] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = normalizedQuery
    ? DUMMY_PRODUCTS.filter(
        (product) =>
          product.name.toLowerCase().includes(normalizedQuery) ||
          product.sku.toLowerCase().includes(normalizedQuery)
      )
    : DUMMY_PRODUCTS;

  const summary = calculateCartSummary(cart);
  const paymentEval = evaluatePayment(summary.grandTotal, cashText);

  function handleAddProduct(product: Product): void {
    setReceiptMessage('');
    setCart((prev) => addItemToCart(prev, product));
  }

  function handleChangeQty(sku: string, nextQty: number): void {
    const product = DUMMY_PRODUCTS.find((p) => p.sku === sku);
    if (!product) return;
    setReceiptMessage('');
    setCart((prev) => updateCartQty(prev, sku, nextQty, product.stock));
  }

  function handleRemoveItem(sku: string): void {
    setCart((prev) => prev.filter((item) => item.sku !== sku));
  }

  function handleClearCart(): void {
    setCart([]);
    setCashText('');
    setReceiptMessage('');
  }

  function handlePaySubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (!paymentEval.valid) return;
    setReceiptMessage(
      \`Transaksi lokal lunas (\${formatRupiah(summary.grandTotal)}). Kembalian: \${formatRupiah(paymentEval.changeDue)}.\`
    );
    setCart([]);
    setCashText('');
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-teal-700">
              TokoKarsa POS · Data Dummy Lokal
            </p>
            <h1 className="text-xl font-bold text-slate-900">Layar Kasir React Dasar</h1>
          </div>
          <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 font-mono text-xs font-semibold text-teal-800">
            Item Aktif: {summary.totalQty}
          </span>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 p-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <CatalogPanel
          products={filteredProducts}
          cart={cart}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onAddProduct={handleAddProduct}
        />
        <CartPanel
          cart={cart}
          summary={summary}
          cashText={cashText}
          paymentEval={paymentEval}
          receiptMessage={receiptMessage}
          onCashChange={setCashText}
          onChangeQty={handleChangeQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          onPaySubmit={handlePaySubmit}
        />
      </main>
    </div>
  );
}`,
          },
          {
            filePath: 'belajar-web/kasir-react-tokokarsa/src/index.css',
            language: 'css',
            actionLabel: 'TAMBAHKAN DI BAGIAN BAWAH',
            instruction:
              'Biarkan baris @import "tailwindcss"; di paling atas, lalu tambahkan aturan kecil ini di bagian bawah src/index.css agar setiap nominal Rupiah selalu rapi sejajar.',
            code: `.angka-rupiah {
  font-variant-numeric: tabular-nums;
}`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell 5.1) — Periksa Tipe TypeScript Ketat',
            shellType: 'powershell',
            command: `npx.cmd tsc --noEmit`,
          },
          {
            label: 'Blok 2 (PowerShell 5.1) — Jalankan Server Dev Vite',
            shellType: 'powershell',
            command: `npm.cmd run dev`,
            warningNote:
              'Server dev berjalan terus di tab terminal ini. Tekan Ctrl+C bila ingin menghentikannya.',
          },
        ],
        alternativeTrack: {
          primaryLabel: 'Windows (PowerShell)',
          secondaryLabel: 'macOS / Linux',
          secondaryTerminalBlocks: [
            {
              label: 'Blok 1 (Bash/Zsh) — Periksa Tipe TypeScript Ketat',
              shellType: 'bash',
              command: `npx tsc --noEmit`,
            },
            {
              label: 'Blok 2 (Bash/Zsh) — Jalankan Server Dev Vite',
              shellType: 'bash',
              command: `npm run dev`,
              warningNote:
                'Server dev berjalan terus di tab terminal ini. Tekan Ctrl+C bila ingin menghentikannya.',
            },
          ],
        },
        verification:
          'Buka URL `http://localhost:5173` dari terminal: (1) ketik `Kopi` atau `KPI-01` → katalog langsung tersaring; (2) klik `+ Tambah` → sisa stok berkurang dan Struk Aktif ikut terbarui; (3) uji tombol `-`, `+`, `Hapus`, dan input uang tunai → kembalian dihitung langsung; (4) buka DevTools tab `Elements` → `Styles` & `Computed` untuk memeriksa Box Model dan `grid-template-columns` pada layar ponsel (390px) & laptop (1280px).',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'error: Cannot find module "@tailwindcss/vite"',
        cause: 'Paket Tailwind CSS v4 belum terpasang di dalam folder kasir-react-tokokarsa.',
        fix: 'Pastikan terminal berada di dalam `belajar-web\\kasir-react-tokokarsa`, lalu jalankan `npm.cmd install -D tailwindcss @tailwindcss/vite`.',
      },
      {
        errorSignature: 'Tampilan halaman masih polos hitam-putih tanpa warna Tailwind',
        cause: 'File src/index.css belum memuat `@import "tailwindcss";` atau vite.config.ts belum mendaftarkan plugin `tailwindcss()`.',
        fix: 'Periksa ulang kedua file sesuai Langkah 1, lalu hentikan server (Ctrl+C) dan jalankan kembali `npm.cmd run dev`.',
      },
      {
        errorSignature: 'TS2322 atau error strict null di npx.cmd tsc --noEmit',
        cause: 'Ada nama properti atau tipe parameter yang tidak cocok dengan kontrak di src/types/pos.ts.',
        fix: 'Baca nomor baris yang disebut `tsc`, cocokkan nama field dengan `Product` / `CartItem`, dan hindari menambal error memakai tipe `any`.',
      },
    ],
  },
  // ============================================================================
  // FASE 12 — REACT LANJUTAN: KASIR MULTI-HALAMAN + API TIRUAN JSON-SERVER
  // ============================================================================
  12: {
    title: 'Proyek Mini: Aplikasi Kasir Multi-Halaman dengan API Tiruan (json-server)',
    subtitle:
      'Membangun aplikasi kasir TokoKarsa POS multi-halaman di laptop memakai Vite, React, TypeScript ketat (Zero any), Tailwind CSS v4, React Router, useReducer + Context, Custom Hook ber-AbortController, react-hook-form, Error Boundary, React.lazy/Suspense, serta API tiruan json-server@0.17.4.',
    projectFolderStatus:
      'Tahap 12 · Proyek Mini React Lanjutan di belajar-web/kasir-react-lanjut/ (Frontend :5173 + json-server :4000)',
    folderTree: `belajar-web/kasir-react-lanjut/
├── db.json                     # Data tiruan produk & riwayat pesanan (json-server)
├── package.json                # Script "api" & "dev"
├── vite.config.ts              # Plugin React + @tailwindcss/vite
└── src/
    ├── index.css               # @import "tailwindcss"; + utilitas kecil di bawah
    ├── types/
    │   └── pos.ts              # Kontrak Product, CartItem, OrderRecord, UiStatus
    ├── context/
    │   └── CartContext.tsx     # useReducer + Context + custom hook useCart()
    ├── hooks/
    │   └── useProductSearch.ts # useEffect + debounce + AbortController
    ├── components/
    │   └── PosErrorBoundary.tsx # Penangkap error render (fallback ramah)
    ├── pages/
    │   ├── CashierPage.tsx     # 4 kondisi UI + anti double-submit POST /orders
    │   ├── ProductDetailPage.tsx # Parameter dinamis /produk/:id (useParams)
    │   ├── AddProductPage.tsx  # Form react-hook-form + validasi POST /products
    │   ├── HistoryPage.tsx     # Dimuat React.lazy + Suspense
    │   └── NotFoundPage.tsx    # Halaman 404 (path="*")
    └── App.tsx                 # BrowserRouter, NavLink, Routes & ErrorBoundary`,
    prerequisites: [
      'Node.js LTS terpasang (cek `node -v`) dan proyek F11 sudah dipahami',
      'Koneksi internet aktif untuk memasang Vite, React Router, react-hook-form, dan json-server@0.17.4',
    ],
    steps: [
      {
        id: 'f12-lab-1',
        title: 'Siapkan Proyek Vite, Paket Lanjutan & API Tiruan json-server@0.17.4',
        goal: 'Membuat folder belajar-web/kasir-react-lanjut/, memasang paket pendukung dengan versi stabil, serta menyiapkan file db.json untuk API tiruan di port 4000.',
        whyArchitecturally:
          'Kita memaku json-server@0.17.4 agar perintah --watch dan query ?q= berjalan stabil dan konsisten di semua laptop siswa.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell 5.1) — Buat Proyek Vite React TS',
            shellType: 'powershell',
            command: `cd belajar-web
npm.cmd create vite@latest kasir-react-lanjut -- --template react-ts`,
            warningNote:
              'Jika muncul pertanyaan untuk menjalankan server sekarang, pilih "No" lalu lanjutkan ke Blok 2.',
            breakdowns: [
              {
                command: 'cd belajar-web',
                meaning: 'Masuk ke folder kerja utama belajar dari fase sebelumnya.',
              },
              {
                command: 'npm.cmd create vite@latest kasir-react-lanjut -- --template react-ts',
                meaning: 'Membuat kerangka aplikasi React + TypeScript dengan Vite.',
              },
            ],
          },
          {
            label: 'Blok 2 (PowerShell 5.1) — Pasang Paket React Lanjutan & json-server',
            shellType: 'powershell',
            command: `cd kasir-react-lanjut
npm.cmd install
npm.cmd install react-router-dom@7 react-hook-form@7
npm.cmd install -D tailwindcss @tailwindcss/vite json-server@0.17.4`,
            breakdowns: [
              {
                command: 'npm.cmd install react-router-dom@7 react-hook-form@7',
                meaning: 'Memasang router multi-halaman dan library validasi form.',
              },
              {
                command: 'npm.cmd install -D tailwindcss @tailwindcss/vite json-server@0.17.4',
                meaning: 'Memasang Tailwind CSS v4 dan server API tiruan versi stabil 0.17.4.',
              },
            ],
          },
        ],
        alternativeTrack: {
          primaryLabel: 'Windows (PowerShell)',
          secondaryLabel: 'macOS / Linux',
          secondaryTerminalBlocks: [
            {
              label: 'Blok 1 (Bash/Zsh) — Buat Proyek Vite React TS',
              shellType: 'bash',
              command: `cd belajar-web
npm create vite@latest kasir-react-lanjut -- --template react-ts`,
            },
            {
              label: 'Blok 2 (Bash/Zsh) — Pasang Paket React Lanjutan & json-server',
              shellType: 'bash',
              command: `cd kasir-react-lanjut
npm install
npm install react-router-dom@7 react-hook-form@7
npm install -D tailwindcss @tailwindcss/vite json-server@0.17.4`,
            },
          ],
        },
        fileSnippets: [
          {
            filePath: 'belajar-web/kasir-react-lanjut/vite.config.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Buka vite.config.ts di VS Code lalu timpa isinya agar plugin tailwindcss() aktif.',
            code: `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});`,
          },
          {
            filePath: 'belajar-web/kasir-react-lanjut/src/index.css',
            language: 'css',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa isi src/index.css dengan baris impor Tailwind CSS v4.',
            code: `@import "tailwindcss";`,
          },
          {
            filePath: 'belajar-web/kasir-react-lanjut/db.json',
            language: 'json',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file db.json langsung di VS Code (jangan memakai echo di terminal PowerShell 5.1 agar encoding selalu UTF-8 bersih).',
            code: `{
  "products": [
    { "id": 1, "sku": "KPI-01", "name": "Kopi Arabika 250g", "price": 45000, "stock": 8, "description": "Biji kopi panggang medium aroma cokelat." },
    { "id": 2, "sku": "TEH-01", "name": "Teh Melati 100g", "price": 22000, "stock": 6, "description": "Teh hijau melati pilihan untuk seduh hangat." },
    { "id": 3, "sku": "ROT-01", "name": "Roti Sourdough", "price": 28000, "stock": 4, "description": "Roti fermentasi alami dipanggang setiap pagi." },
    { "id": 4, "sku": "SUS-01", "name": "Susu Oat Barista 1L", "price": 32000, "stock": 5, "description": "Susu nabati lembut untuk kopi susu kekinian." }
  ],
  "orders": []
}`,
          },
          {
            filePath: 'belajar-web/kasir-react-lanjut/package.json (bagian "scripts")',
            language: 'json',
            instruction:
              'Buka package.json di VS Code, temukan bagian "scripts", lalu tambahkan baris "api" di bawah "preview" (jangan lupa tanda koma di baris "preview", dan JANGAN menghapus bagian "dependencies" atau "devDependencies").',
            code: `{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview",
    "api": "json-server --watch db.json --port 4000"
  }
}`,
          },
        ],
        practicalTips: [
          'Pastikan tanda koma di akhir baris "preview" pada package.json tidak terlewat agar JSON tetap valid.',
          'Eksplorasi opsional (Zustand v5): proyek lab ini memakai Context + useReducer bawaan React. Jika ingin mencoba store ringan seperti di sub-modul 12.4, jalankan `npm.cmd install zustand@5` (macOS/Linux: `npm install zustand@5`) lalu buat store kecil memakai pola currying resmi Zustand v5: `create<ShiftStore>()((set) => ({ shift: "Pagi", setShift: (shift) => set({ shift }) }))`.',
        ],
        verification:
          'Folder `kasir-react-lanjut` sudah memuat `db.json` berisi 4 produk (`KPI-01`, `TEH-01`, `ROT-01`, `SUS-01`), `vite.config.ts` memuat plugin `tailwindcss()`, dan `package.json` memiliki script `"api"`.',
      },
      {
        id: 'f12-lab-2',
        title: 'Buat Kontrak Tipe, CartContext (useReducer) & Hook useProductSearch',
        goal: 'Membangun lapisan data aplikasi: tipe ketat tanpa any, reducer keranjang lintas halaman di Context, dan Custom Hook pencarian dengan debounce + AbortController.',
        whyArchitecturally:
          'Memisahkan data keranjang ke Context dan pencarian ke Custom Hook menjaga seluruh halaman tetap ramping dan bebas Race Condition.',
        fileSnippets: [
          {
            filePath: 'belajar-web/kasir-react-lanjut/src/types/pos.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat folder src/types/ dan simpan kontrak tipe pos.ts.',
            code: `export type UiStatus = 'loading' | 'error' | 'empty' | 'success';

export interface Product {
  readonly id: number;
  readonly sku: string;
  readonly name: string;
  readonly price: number;
  readonly stock: number;
  readonly description?: string;
}

export interface CartItem {
  readonly id: number;
  readonly sku: string;
  readonly name: string;
  readonly unitPrice: number;
  readonly qty: number;
  readonly maxStock: number;
}

export interface OrderRecord {
  readonly id: number;
  readonly createdAt: string;
  readonly total: number;
  readonly items: readonly CartItem[];
}`,
          },
          {
            filePath: 'belajar-web/kasir-react-lanjut/src/context/CartContext.tsx',
            language: 'tsx',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat folder src/context/ lalu simpan CartContext.tsx berbasis useReducer dan guard useCart().',
            code: `import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react';
import type { CartItem, Product } from '../types/pos';

export type CartAction =
  | { type: 'ADD_ITEM'; product: Product }
  | { type: 'UPDATE_QTY'; sku: string; qty: number }
  | { type: 'REMOVE_ITEM'; sku: string }
  | { type: 'CLEAR_CART' };

export function cartReducer(state: readonly CartItem[], action: CartAction): readonly CartItem[] {
  switch (action.type) {
    case 'ADD_ITEM': {
      if (action.product.stock <= 0) return state;
      const existing = state.find((item) => item.sku === action.product.sku);
      if (existing) {
        if (existing.qty >= existing.maxStock) return state;
        return state.map((item) =>
          item.sku === action.product.sku ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...state,
        {
          id: action.product.id,
          sku: action.product.sku,
          name: action.product.name,
          unitPrice: action.product.price,
          qty: 1,
          maxStock: action.product.stock,
        },
      ];
    }
    case 'UPDATE_QTY': {
      const target = state.find((item) => item.sku === action.sku);
      if (!target) return state;
      const clampedQty = Math.min(action.qty, target.maxStock);
      if (clampedQty <= 0) {
        return state.filter((item) => item.sku !== action.sku);
      }
      return state.map((item) =>
        item.sku === action.sku ? { ...item, qty: clampedQty } : item
      );
    }
    case 'REMOVE_ITEM':
      return state.filter((item) => item.sku !== action.sku);
    case 'CLEAR_CART':
      return [];
  }
}

interface CartContextValue {
  readonly cart: readonly CartItem[];
  readonly dispatch: Dispatch<CartAction>;
  readonly totalQty: number;
  readonly totalAmount: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

  return (
    <CartContext.Provider value={{ cart, dispatch, totalQty, totalAmount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart wajib dipakai di dalam CartProvider');
  }
  return ctx;
}`,
          },
          {
            filePath: 'belajar-web/kasir-react-lanjut/src/hooks/useProductSearch.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat folder src/hooks/ lalu simpan useProductSearch.ts yang memanggil API tiruan json-server.',
            code: `import { useEffect, useState } from 'react';
import type { Product, UiStatus } from '../types/pos';

const API_BASE = 'http://localhost:4000';

export function useProductSearch(query: string) {
  const [items, setItems] = useState<Product[]>([]);
  const [status, setStatus] = useState<UiStatus>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const timerId = window.setTimeout(async () => {
      setStatus('loading');
      setErrorMessage(null);
      try {
        const res = await fetch(
          \`\${API_BASE}/products?q=\${encodeURIComponent(query.trim())}\`,
          { signal: controller.signal }
        );
        if (!res.ok) {
          throw new Error(\`Server mengembalikan HTTP \${res.status}\`);
        }
        const data = (await res.json()) as Product[];
        setItems(data);
        setStatus(data.length === 0 ? 'empty' : 'success');
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') return;
        setErrorMessage(
          err instanceof Error
            ? err.message
            : 'Gagal terhubung ke API tiruan (pastikan npm.cmd run api aktif).'
        );
        setStatus('error');
      }
    }, 200);

    return () => {
      window.clearTimeout(timerId);
      controller.abort();
    };
  }, [query, reloadTick]);

  const retry = () => setReloadTick((prev) => prev + 1);

  return { items, status, errorMessage, retry };
}`,
          },
        ],
        verification:
          'Tiga file inti (`pos.ts`, `CartContext.tsx`, `useProductSearch.ts`) tersimpan rapi tanpa garis merah TypeScript.',
      },
      {
        id: 'f12-lab-3',
        title: 'Buat 5 Halaman Multi-Halaman (Kasir, Detail, Tambah Produk, Riwayat & 404)',
        goal: 'Menerapkan 4 kondisi UI, anti double-submit, useParams(), react-hook-form dengan validasi, serta halaman 404 ramah.',
        whyArchitecturally:
          'Setiap halaman fokus pada satu tugas jelas sehingga mudah dirawat, diuji, dan dipecah chunk-nya dengan React.lazy.',
        fileSnippets: [
          {
            filePath: 'belajar-web/kasir-react-lanjut/src/pages/CashierPage.tsx',
            language: 'tsx',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat folder src/pages/ lalu simpan CashierPage.tsx.',
            code: `import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useProductSearch } from '../hooks/useProductSearch';

function formatRupiah(amount: number): string {
  return \`Rp \${amount.toLocaleString('id-ID')}\`;
}

export function CashierPage() {
  const [query, setQuery] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const { items, status, errorMessage, retry } = useProductSearch(query);
  const { cart, dispatch, totalQty, totalAmount } = useCart();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'F2') {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  async function handleCheckout(): Promise<void> {
    if (isSubmitting || cart.length === 0) return;
    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitMessage(null);
    try {
      const res = await fetch('http://localhost:4000/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          createdAt: new Date().toISOString(),
          total: totalAmount,
          items: cart,
        }),
      });
      if (!res.ok) {
        throw new Error(\`Gagal menyimpan transaksi (HTTP \${res.status})\`);
      }
      dispatch({ type: 'CLEAR_CART' });
      setSubmitMessage('Transaksi berhasil disimpan ke db.json.');
    } catch (err: unknown) {
      setSubmitError(
        err instanceof Error ? err.message : 'Koneksi ke API tiruan terputus.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      <section className="min-w-0 rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-lg font-bold text-slate-900">Katalog Kasir</h1>
          <span className="font-mono text-xs text-slate-500">Tekan F2 untuk fokus cari</span>
        </div>

        <input
          ref={searchInputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari nama produk atau SKU..."
          className="mb-4 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />

        {status === 'loading' && (
          <p className="py-8 text-center text-sm text-slate-500">Memuat katalog dari API tiruan...</p>
        )}
        {status === 'error' && (
          <div role="alert" className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
            <p className="font-semibold">Gagal memuat katalog</p>
            <p className="mt-1">{errorMessage}</p>
            <button
              type="button"
              onClick={retry}
              className="mt-3 rounded-lg bg-rose-700 px-3 py-1.5 text-xs font-semibold text-white"
            >
              Coba Lagi
            </button>
          </div>
        )}
        {status === 'empty' && (
          <p className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
            Tidak ada produk yang cocok dengan kata kunci &ldquo;{query}&rdquo;.
          </p>
        )}
        {status === 'success' && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {items.map((product) => (
              <article key={product.sku} className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div>
                  <p className="font-mono text-xs text-slate-500">{product.sku}</p>
                  <Link
                    to={\`/produk/\${product.id}\`}
                    className="mt-1 block font-semibold text-slate-900 hover:text-teal-700 hover:underline"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1 text-xs text-slate-500">Stok: {product.stock}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
                  <span className="angka-rupiah font-mono text-sm font-bold text-teal-800">
                    {formatRupiah(product.price)}
                  </span>
                  <button
                    type="button"
                    disabled={product.stock <= 0}
                    onClick={() => dispatch({ type: 'ADD_ITEM', product })}
                    className="rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
                  >
                    {product.stock <= 0 ? 'Stok Habis' : '+ Tambah'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <aside className="min-w-0 rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 className="text-base font-bold text-slate-900">Keranjang ({totalQty})</h2>
          {cart.length > 0 && (
            <button
              type="button"
              onClick={() => dispatch({ type: 'CLEAR_CART' })}
              className="text-xs font-semibold text-rose-700 hover:underline"
            >
              Kosongkan
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-500">Belum ada barang di keranjang.</p>
        ) : (
          <ul className="divide-y divide-slate-200">
            {cart.map((item) => (
              <li key={item.sku} className="flex items-center justify-between gap-2 py-2.5 text-sm">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-slate-900">{item.name}</p>
                  <p className="angka-rupiah font-mono text-xs text-slate-500">
                    {formatRupiah(item.unitPrice)} x {item.qty}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => dispatch({ type: 'UPDATE_QTY', sku: item.sku, qty: item.qty - 1 })}
                    className="h-7 w-7 rounded border border-slate-300 font-mono text-xs font-bold"
                  >
                    -
                  </button>
                  <button
                    type="button"
                    onClick={() => dispatch({ type: 'UPDATE_QTY', sku: item.sku, qty: item.qty + 1 })}
                    className="h-7 w-7 rounded border border-slate-300 font-mono text-xs font-bold"
                  >
                    +
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4 flex justify-between border-t border-slate-200 pt-3 text-base font-bold">
          <span>Total</span>
          <span className="angka-rupiah font-mono text-teal-800">{formatRupiah(totalAmount)}</span>
        </div>

        <button
          type="button"
          disabled={isSubmitting || cart.length === 0}
          onClick={() => void handleCheckout()}
          className="mt-4 w-full rounded-lg bg-teal-700 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
        >
          {isSubmitting ? 'Memproses...' : 'Bayar Sekarang'}
        </button>

        {submitError && (
          <p role="alert" className="mt-3 rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
            {submitError}
          </p>
        )}
        {submitMessage && (
          <p role="status" className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
            {submitMessage}
          </p>
        )}
      </aside>
    </div>
  );
}`,
          },
          {
            filePath: 'belajar-web/kasir-react-lanjut/src/pages/ProductDetailPage.tsx',
            language: 'tsx',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat ProductDetailPage.tsx untuk rute dinamis /produk/:id.',
            code: `import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import type { Product, UiStatus } from '../types/pos';

export function ProductDetailPage() {
  const { id } = useParams();
  const { dispatch } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [status, setStatus] = useState<UiStatus>('loading');

  useEffect(() => {
    const controller = new AbortController();
    async function loadDetail(): Promise<void> {
      setStatus('loading');
      try {
        const res = await fetch(\`http://localhost:4000/products/\${id}\`, {
          signal: controller.signal,
        });
        if (res.status === 404) {
          setStatus('empty');
          return;
        }
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        const data = (await res.json()) as Product;
        setProduct(data);
        setStatus('success');
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') return;
        setStatus('error');
      }
    }
    void loadDetail();
    return () => controller.abort();
  }, [id]);

  if (status === 'loading') return <p className="text-sm text-slate-500">Memuat detail produk...</p>;
  if (status === 'empty') {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <p className="text-sm text-slate-700">Produk dengan ID #{id} tidak ditemukan.</p>
        <Link to="/" className="mt-3 inline-block text-sm font-semibold text-teal-700 hover:underline">
          Kembali ke Kasir
        </Link>
      </div>
    );
  }
  if (status === 'error' || !product) {
    return <p role="alert" className="text-sm text-rose-700">Gagal memuat detail produk.</p>;
  }

  return (
    <article className="max-w-xl rounded-xl border border-slate-200 bg-white p-6">
      <p className="font-mono text-xs text-slate-500">{product.sku}</p>
      <h1 className="mt-1 text-2xl font-bold text-slate-900">{product.name}</h1>
      <p className="mt-3 text-sm text-slate-600">
        {product.description ?? 'Belum ada deskripsi produk.'}
      </p>
      <p className="angka-rupiah mt-4 font-mono text-xl font-bold text-teal-800">
        Rp {product.price.toLocaleString('id-ID')}
      </p>
      <p className="mt-1 text-xs text-slate-500">Stok tersedia: {product.stock}</p>
      <div className="mt-6 flex gap-3">
        <button
          type="button"
          disabled={product.stock <= 0}
          onClick={() => dispatch({ type: 'ADD_ITEM', product })}
          className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
        >
          {product.stock <= 0 ? 'Stok Habis' : '+ Masukkan Keranjang'}
        </button>
        <Link
          to="/"
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Kembali
        </Link>
      </div>
    </article>
  );
}`,
          },
          {
            filePath: 'belajar-web/kasir-react-lanjut/src/pages/AddProductPage.tsx',
            language: 'tsx',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat AddProductPage.tsx memakai react-hook-form + validasi.',
            code: `import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

interface ProductFormValues {
  sku: string;
  name: string;
  price: number;
  stock: number;
  description: string;
}

export function AddProductPage() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormValues>({
    defaultValues: { sku: '', name: '', price: 1000, stock: 1, description: '' },
  });

  async function onSubmit(values: ProductFormValues): Promise<void> {
    setServerError(null);
    try {
      const res = await fetch('http://localhost:4000/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          sku: values.sku.trim().toUpperCase(),
          name: values.name.trim(),
        }),
      });
      if (!res.ok) {
        setServerError(\`Gagal menambah produk (HTTP \${res.status})\`);
        return;
      }
      reset();
      navigate('/');
    } catch (err: unknown) {
      setServerError(
        err instanceof Error
          ? err.message
          : 'Gagal terhubung ke API tiruan (pastikan npm.cmd run api aktif).'
      );
    }
  }

  return (
    <section className="max-w-xl rounded-xl border border-slate-200 bg-white p-6">
      <h1 className="text-xl font-bold text-slate-900">Tambah Produk Baru</h1>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-4 space-y-4">
        <div>
          <label htmlFor="sku" className="mb-1 block text-xs font-semibold uppercase text-slate-600">
            Kode SKU
          </label>
          <input
            id="sku"
            aria-invalid={Boolean(errors.sku)}
            placeholder="Contoh: KUE-01"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm"
            {...register('sku', {
              required: 'SKU wajib diisi',
              pattern: { value: /^[A-Za-z]{3}-\\d{2}$/, message: 'Format harus 3 huruf + tanda hubung + 2 angka (ABC-01)' },
            })}
          />
          {errors.sku && <p role="alert" className="mt-1 text-xs text-rose-700">{errors.sku.message}</p>}
        </div>

        <div>
          <label htmlFor="name" className="mb-1 block text-xs font-semibold uppercase text-slate-600">
            Nama Produk
          </label>
          <input
            id="name"
            aria-invalid={Boolean(errors.name)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            {...register('name', {
              required: 'Nama produk wajib diisi',
              minLength: { value: 3, message: 'Nama minimal 3 karakter' },
            })}
          />
          {errors.name && <p role="alert" className="mt-1 text-xs text-rose-700">{errors.name.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="price" className="mb-1 block text-xs font-semibold uppercase text-slate-600">
              Harga (Rp)
            </label>
            <input
              id="price"
              type="number"
              aria-invalid={Boolean(errors.price)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm"
              {...register('price', {
                required: 'Harga wajib diisi',
                valueAsNumber: true,
                validate: (v) => !Number.isNaN(v) || 'Harga harus berupa angka valid',
                min: { value: 100, message: 'Minimal Rp 100' },
              })}
            />
            {errors.price && <p role="alert" className="mt-1 text-xs text-rose-700">{errors.price.message}</p>}
          </div>
          <div>
            <label htmlFor="stock" className="mb-1 block text-xs font-semibold uppercase text-slate-600">
              Stok Awal
            </label>
            <input
              id="stock"
              type="number"
              aria-invalid={Boolean(errors.stock)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm"
              {...register('stock', {
                required: 'Stok wajib diisi',
                valueAsNumber: true,
                validate: (v) => !Number.isNaN(v) || 'Stok harus berupa angka valid',
                min: { value: 0, message: 'Stok tidak boleh negatif' },
              })}
            />
            {errors.stock && <p role="alert" className="mt-1 text-xs text-rose-700">{errors.stock.message}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="description" className="mb-1 block text-xs font-semibold uppercase text-slate-600">
            Deskripsi Singkat
          </label>
          <textarea
            id="description"
            rows={2}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            {...register('description')}
          />
        </div>

        {serverError && <p role="alert" className="text-xs text-rose-700">{serverError}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 disabled:bg-slate-300"
        >
          {isSubmitting ? 'Menyimpan...' : 'Simpan Produk'}
        </button>
      </form>
    </section>
  );
}`,
          },
          {
            filePath: 'belajar-web/kasir-react-lanjut/src/pages/HistoryPage.tsx',
            language: 'tsx',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat HistoryPage.tsx yang nanti dimuat secara lazy lewat React.lazy + Suspense.',
            code: `import { useEffect, useState } from 'react';
import type { OrderRecord, UiStatus } from '../types/pos';

export default function HistoryPage() {
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [status, setStatus] = useState<UiStatus>('loading');

  useEffect(() => {
    const controller = new AbortController();
    async function loadOrders(): Promise<void> {
      try {
        const res = await fetch('http://localhost:4000/orders', {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        const data = (await res.json()) as OrderRecord[];
        setOrders(data);
        setStatus(data.length === 0 ? 'empty' : 'success');
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') return;
        setStatus('error');
      }
    }
    void loadOrders();
    return () => controller.abort();
  }, []);

  if (status === 'loading') return <p className="text-sm text-slate-500">Memuat riwayat transaksi...</p>;
  if (status === 'error') return <p role="alert" className="text-sm text-rose-700">Gagal memuat riwayat.</p>;
  if (status === 'empty') {
    return <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">Belum ada transaksi tercatat.</p>;
  }

  return (
    <section className="space-y-3">
      <h1 className="text-xl font-bold text-slate-900">Riwayat Transaksi</h1>
      {orders.map((order) => (
        <article key={order.id} className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs text-slate-500">Order #{order.id}</p>
            <p className="angka-rupiah font-mono text-sm font-bold text-teal-800">
              Rp {order.total.toLocaleString('id-ID')}
            </p>
          </div>
          <p className="mt-1 text-xs text-slate-500">{order.items.length} jenis produk</p>
        </article>
      ))}
    </section>
  );
}`,
          },
          {
            filePath: 'belajar-web/kasir-react-lanjut/src/pages/NotFoundPage.tsx',
            language: 'tsx',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat NotFoundPage.tsx sebagai halaman 404 ramah.',
            code: `import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-10 text-center">
      <p className="font-mono text-sm font-bold text-teal-700">404</p>
      <h1 className="mt-2 text-xl font-bold text-slate-900">Halaman Tidak Ditemukan</h1>
      <p className="mt-2 text-sm text-slate-600">
        Alamat yang kamu buka tidak terdaftar pada aplikasi kasir TokoKarsa.
      </p>
      <Link
        to="/"
        className="mt-5 inline-block rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
      >
        Kembali ke Layar Kasir
      </Link>
    </section>
  );
}`,
          },
        ],
        verification:
          'Kelima file halaman tersimpan di `src/pages/` tanpa error TypeScript.',
      },
      {
        id: 'f12-lab-4',
        title: 'Pasang ErrorBoundary, React Router + Lazy/Suspense & Jalankan 2 Terminal',
        goal: 'Menyatukan seluruh halaman dengan navigasi, Error Boundary, dan React.lazy/Suspense di App.tsx, menambahkan utilitas kecil di bagian bawah src/index.css, lalu menjalankan API tiruan dan Vite bersamaan.',
        whyArchitecturally:
          'Menjalankan json-server di Terminal 1 dan Vite di Terminal 2 mencerminkan pola pemisahan frontend dan API server yang sesungguhnya.',
        fileSnippets: [
          {
            filePath: 'belajar-web/kasir-react-lanjut/src/components/PosErrorBoundary.tsx',
            language: 'tsx',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat folder src/components/ lalu simpan PosErrorBoundary.tsx.',
            code: `import { Component, type ErrorInfo, type ReactNode } from 'react';

interface State {
  readonly hasError: boolean;
}

export class PosErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Error render tertangkap:', error, info.componentStack);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div role="alert" className="mx-auto mt-10 max-w-lg rounded-xl border border-rose-200 bg-rose-50 p-6 text-center text-rose-900">
          <h1 className="text-lg font-bold">Terjadi Gangguan Tampilan</h1>
          <p className="mt-2 text-sm">Muat ulang halaman untuk memulihkan layar kasir.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 rounded-lg bg-rose-700 px-4 py-2 text-sm font-semibold text-white"
          >
            Muat Ulang
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}`,
          },
          {
            filePath: 'belajar-web/kasir-react-lanjut/src/App.tsx',
            language: 'tsx',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa isi src/App.tsx dengan konfigurasi Router, CartProvider, ErrorBoundary, dan Suspense.',
            code: `import { Suspense, lazy } from 'react';
import { BrowserRouter, NavLink, Outlet, Route, Routes } from 'react-router-dom';
import { PosErrorBoundary } from './components/PosErrorBoundary';
import { CartProvider, useCart } from './context/CartContext';
import { AddProductPage } from './pages/AddProductPage';
import { CashierPage } from './pages/CashierPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProductDetailPage } from './pages/ProductDetailPage';

const HistoryPage = lazy(() => import('./pages/HistoryPage'));

function navLinkClass({ isActive }: { isActive: boolean }): string {
  return isActive
    ? 'rounded-lg bg-teal-700 px-3 py-1.5 text-sm font-semibold text-white'
    : 'rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100';
}

function AppLayout() {
  const { totalQty } = useCart();
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-teal-700">
              TokoKarsa POS · React Lanjutan
            </p>
            <p className="text-lg font-bold">Kasir Multi-Halaman</p>
          </div>
          <nav className="flex flex-wrap items-center gap-2">
            <NavLink to="/" end className={navLinkClass}>
              Kasir ({totalQty})
            </NavLink>
            <NavLink to="/tambah-produk" className={navLinkClass}>
              Tambah Produk
            </NavLink>
            <NavLink to="/riwayat" className={navLinkClass}>
              Riwayat
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <PosErrorBoundary>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<CashierPage />} />
              <Route path="/produk/:id" element={<ProductDetailPage />} />
              <Route path="/tambah-produk" element={<AddProductPage />} />
              <Route
                path="/riwayat"
                element={
                  <Suspense fallback={<p className="text-sm text-slate-500">Memuat halaman riwayat...</p>}>
                    <HistoryPage />
                  </Suspense>
                }
              />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </PosErrorBoundary>
  );
}`,
          },
          {
            filePath: 'belajar-web/kasir-react-lanjut/src/index.css',
            language: 'css',
            actionLabel: 'TAMBAHKAN DI BAGIAN BAWAH',
            instruction:
              'Biarkan @import "tailwindcss"; di paling atas, lalu tambahkan aturan kecil ini di bagian bawah src/index.css.',
            code: `.angka-rupiah {
  font-variant-numeric: tabular-nums;
}`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell 5.1) — Cek Tipe TypeScript',
            shellType: 'powershell',
            command: `npx.cmd tsc --noEmit`,
          },
          {
            label: 'Blok 2 (Terminal 1 PowerShell 5.1) — Nyalakan API Tiruan json-server',
            shellType: 'powershell',
            command: `npm.cmd run api`,
            warningNote:
              'Biarkan Terminal 1 tetap menyala agar http://localhost:4000/products bisa diakses oleh Vite.',
          },
          {
            label: 'Blok 3 (Terminal 2 PowerShell 5.1) — Jalankan Server Dev Vite',
            shellType: 'powershell',
            command: `npm.cmd run dev`,
          },
        ],
        alternativeTrack: {
          primaryLabel: 'Windows (PowerShell)',
          secondaryLabel: 'macOS / Linux',
          secondaryTerminalBlocks: [
            {
              label: 'Blok 1 (Bash/Zsh) — Cek Tipe TypeScript',
              shellType: 'bash',
              command: `npx tsc --noEmit`,
            },
            {
              label: 'Blok 2 (Terminal 1 Bash/Zsh) — Nyalakan API Tiruan json-server',
              shellType: 'bash',
              command: `npm run api`,
              warningNote:
                'Biarkan Terminal 1 tetap menyala agar http://localhost:4000/products bisa diakses oleh Vite.',
            },
            {
              label: 'Blok 3 (Terminal 2 Bash/Zsh) — Jalankan Server Dev Vite',
              shellType: 'bash',
              command: `npm run dev`,
            },
          ],
        },
        verification:
          'Buka `http://localhost:5173`: (1) cek pencarian & shortcut `F2`; (2) klik nama produk untuk membuka `/produk/1`; (3) tambah barang baru lewat `/tambah-produk` (uji pesan error saat SKU salah); (4) lakukan transaksi lalu cek `/riwayat` (perhatikan chunk terpisah di tab Network DevTools); (5) buka `/halaman-ngawur` untuk memastikan halaman 404 tampil; (6) hentikan Terminal 1 sesaat lalu klik refresh katalog untuk melihat pesan Error + tombol Coba Lagi.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'Gagal terhubung ke API tiruan / Failed to fetch',
        cause: 'Terminal 1 (json-server) belum dijalankan atau tertutup.',
        fix: 'Buka tab terminal baru di folder `kasir-react-lanjut`, jalankan `npm.cmd run api`, lalu klik tombol "Coba Lagi" di browser.',
      },
      {
        errorSignature: 'Option --watch is not supported (json-server v1 beta)',
        cause: 'Terpasang versi json-server 1.x terbaru alih-alih 0.17.4.',
        fix: 'Jalankan `npm.cmd install -D json-server@0.17.4` lalu jalankan kembali `npm.cmd run api`.',
      },
      {
        errorSignature: 'EADDRINUSE: address already in use :::4000',
        cause: 'Port 4000 masih dipakai proses node/json-server lain.',
        fix: 'Tutup terminal API lama dengan Ctrl+C, atau ubah sementara `--port 4000` di `package.json` dan `API_BASE` di kode.',
      },
    ],
  },
  // ============================================================================
  // FASE 13 — CRUD API PRODUK TOKOKARSA IN-MEMORY (node:http & EXPRESS)
  // ============================================================================
  13: {
    title: 'Proyek Mini: CRUD API Produk TokoKarsa In-Memory (node:http → Express)',
    subtitle:
      'Membangun server HTTP pertama tanpa framework (`node:http`), lalu naik ke REST API CRUD produk Express dengan penyimpanan array di RAM (`KPI-01`, `TEH-01`, `ROT-01`, `SUS-01`), middleware lengkap, dan pengujian menyeluruh memakai Thunder Client / `.http` / `curl.exe` / `Invoke-RestMethod`.',
    projectFolderStatus:
      'Tahap 13 · Folder mandiri `belajar-web/api-produk-tokokarsa/` (array in-memory, belum database permanen)',
    folderTree: `belajar-web/api-produk-tokokarsa/
├── .gitignore
├── package.json
├── tsconfig.json
├── requests/
│   └── products.http             # Paket uji Happy Path & Sad Path
└── src/
    ├── rawServer.ts              # Server HTTP pertama tanpa framework (node:http)
    ├── data/
    │   └── productsStore.ts      # Array katalog in-memory (KPI-01, TEH-01, ROT-01, SUS-01)
    ├── middleware/
    │   ├── requestLogger.ts      # Pencatat method, URL, status & durasi
    │   ├── validateProduct.ts    # Pemeriksaan body POST (400)
    │   └── errorHandler.ts       # Penangkap error 4-argumen (500 generik)
    ├── routes/
    │   └── productsRouter.ts     # CRUD + preview total anti manipulasi harga
    └── index.ts                  # Titik masuk server Express (:4000)`,
    architectureOverview: {
      whatWeBuild:
        'Server backend API mandiri untuk mengelola produk TokoKarsa di port `4000` dengan penyimpanan array sementara di RAM.',
      whyItMatters:
        'Karena data masih berada di array memori, seluruh perubahan akan kembali ke 4 produk awal saat server dimatikan—itulah alasan kamu akan belajar penyimpanan permanen di fase berikutnya.',
      flowSummary:
        'Thunder Client / .http / curl.exe / Invoke-RestMethod ──▶ requestLogger ──▶ express.json() ──▶ productsRouter (Array RAM) ──▶ 404 Fallback / errorHandler',
      components: [
        {
          component: 'rawServer.ts (node:http)',
          purpose: 'Membuktikan cara kerja request, URL query, header JSON, dan penutupan respons tanpa framework.',
        },
        {
          component: 'productsStore.ts',
          purpose: 'Menyimpan 4 produk seragam TokoKarsa (KPI-01, TEH-01, ROT-01, SUS-01) di memori RAM.',
        },
        {
          component: 'Middleware (Logger, Validator, Error Handler)',
          purpose: 'Menegakkan urutan pipa Express, menolak data cacat (400), dan menyembunyikan detail error internal (500).',
        },
        {
          component: 'requests/products.http & curl.exe',
          purpose: 'Menguji kasus sukses (200/201/204) maupun gagal (400/404/409) secara aman di Windows PowerShell 5.1.',
        },
      ],
    },
    prerequisites: [
      'Node.js LTS terpasang (cek dengan `node -v`)',
      'VS Code terpasang (opsional: ekstensi Thunder Client atau REST Client untuk membuka file `.http`)',
    ],
    steps: [
      {
        id: 'f13-lab-1',
        title: 'Buat Proyek, Pasang Paket Versi Terkunci & Jalankan Server node:http Pertama',
        goal: 'Menyiapkan folder `belajar-web/api-produk-tokokarsa/`, memasang versi paket Express + TypeScript + tsx yang terkunci, lalu mencoba server HTTP murni tanpa framework (`src/rawServer.ts`).',
        whyArchitecturally:
          'Mengunci versi paket (`express@4.21.2`, `tsx@4.19.3`, `typescript@5.8.2`, `@types/node@22.13.10`, `@types/express@4.17.21`) mencegah perbedaan API antar-versi ketika pemula mengulang lab ini nanti.',
        fileSnippets: [
          {
            filePath: 'belajar-web/api-produk-tokokarsa/package.json',
            language: 'json',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Setelah `npm.cmd init -y` dan instalasi paket selesai, timpa isi `package.json` agar skrip `raw`, `dev`, dan `typecheck` siap dipakai.',
            code: `{
  "name": "api-produk-tokokarsa",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "raw": "tsx watch src/rawServer.ts",
    "dev": "tsx watch src/index.ts",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "express": "4.21.2"
  },
  "devDependencies": {
    "@types/express": "4.17.21",
    "@types/node": "22.13.10",
    "tsx": "4.19.3",
    "typescript": "5.8.2"
  }
}`,
          },
          {
            filePath: 'belajar-web/api-produk-tokokarsa/tsconfig.json',
            language: 'json',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file `tsconfig.json` ketat untuk server TypeScript ESM di Node.js.',
            code: `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "types": ["node"]
  },
  "include": ["src/**/*.ts"]
}`,
          },
          {
            filePath: 'belajar-web/api-produk-tokokarsa/.gitignore',
            language: 'text',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file `.gitignore` UTF-8 langsung dari editor VS Code (jangan pakai `echo ... > .gitignore` di PowerShell 5.1 karena akan menulis UTF-16 BOM).',
            code: `node_modules/
.env
`,
          },
          {
            filePath: 'belajar-web/api-produk-tokokarsa/src/rawServer.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat folder `src/` lalu simpan server HTTP pertama tanpa Express ini untuk merasakan cara kerja `node:http`.',
            code: `import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';

const PORT = Number(process.env.PORT ?? 4000);

function sendJson(res: ServerResponse, status: number, payload: unknown): void {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

const server = createServer((req: IncomingMessage, res: ServerResponse) => {
  const url = new URL(req.url ?? '/', 'http://localhost');

  if (url.pathname === '/api/health') {
    if (req.method !== 'GET') {
      sendJson(res, 405, { error: 'Method tidak diizinkan' });
      return;
    }
    sendJson(res, 200, { ok: true, mode: 'node:http' });
    return;
  }

  if (req.method === 'GET' && url.pathname === '/api/halo') {
    const nama = (url.searchParams.get('nama') ?? 'Kasir').trim();
    sendJson(res, 200, { message: 'Halo, ' + nama + '!' });
    return;
  }

  sendJson(res, 404, { error: 'Rute tidak ditemukan' });
});

server.listen(PORT, () => {
  console.log('[RAW] Server node:http siap di http://localhost:' + PORT);
});`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell 5.1) — Buat Folder & Pasang Paket Versi Terkunci',
            shellType: 'powershell',
            command: `mkdir belajar-web\\api-produk-tokokarsa
cd belajar-web\\api-produk-tokokarsa
npm.cmd init -y
npm.cmd install express@4.21.2
npm.cmd install -D typescript@5.8.2 tsx@4.19.3 @types/node@22.13.10 @types/express@4.17.21`,
            warningNote:
              'Di Windows PowerShell 5.1 jangan memakai operator `&&` dan selalu gunakan `npm.cmd` / `npx.cmd`.',
          },
          {
            label: 'Blok 2 (PowerShell 5.1) — Jalankan Server node:http',
            shellType: 'powershell',
            command: `npm.cmd run raw`,
            breakdowns: [
              {
                command: 'npm.cmd run raw',
                meaning:
                  'Membuka server node:http di http://localhost:4000. Coba buka http://localhost:4000/api/health di browser, lalu hentikan dengan Ctrl+C sebelum lanjut ke Langkah 3.',
              },
            ],
          },
        ],
        alternativeTrack: {
          primaryLabel: 'Windows (PowerShell)',
          secondaryLabel: 'macOS / Linux',
          secondaryTerminalBlocks: [
            {
              label: 'Blok 1 (Bash/Zsh) — Buat Folder & Pasang Paket Versi Terkunci',
              shellType: 'bash',
              command: `mkdir -p belajar-web/api-produk-tokokarsa
cd belajar-web/api-produk-tokokarsa
npm init -y
npm install express@4.21.2
npm install -D typescript@5.8.2 tsx@4.19.3 @types/node@22.13.10 @types/express@4.17.21`,
            },
            {
              label: 'Blok 2 (Bash/Zsh) — Jalankan Server node:http',
              shellType: 'bash',
              command: `npm run raw`,
            },
          ],
        },
        verification:
          'Buka `http://localhost:4000/api/health` dan `http://localhost:4000/api/halo?nama=TokoKarsa` di browser: harus tampil JSON `{"ok":true,"mode":"node:http"}` dan `{"message":"Halo, TokoKarsa!"}`.',
      },
      {
        id: 'f13-lab-2',
        title: 'Buat Store Array In-Memory & Tiga Middleware Express',
        goal: 'Menyusun katalog sementara 4 SKU TokoKarsa di RAM serta menulis middleware `requestLogger`, `validateProduct`, dan `errorHandler` 4-argumen.',
        whyArchitecturally:
          'Memisahkan penyimpanan array dan fungsi middleware membuat file utama `src/index.ts` tetap ringkas dan urutan eksekusinya mudah dibaca.',
        fileSnippets: [
          {
            filePath: 'belajar-web/api-produk-tokokarsa/src/data/productsStore.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat folder `src/data/` lalu simpan file katalog in-memory dengan 4 SKU standar TokoKarsa.',
            code: `export interface Product {
  sku: string;
  name: string;
  price: number;
  stock: number;
}

const initialProducts: Product[] = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 8 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, stock: 6 },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000, stock: 4 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000, stock: 5 },
];

let store: Product[] = initialProducts.map((p) => ({ ...p }));

export function listProducts(): Product[] {
  return store.map((p) => ({ ...p }));
}

export function findProductBySku(sku: string): Product | undefined {
  const key = sku.trim().toUpperCase();
  const found = store.find((p) => p.sku === key);
  return found ? { ...found } : undefined;
}

export function addProduct(product: Product): Product {
  const normalized: Product = {
    sku: product.sku.trim().toUpperCase(),
    name: product.name.trim(),
    price: product.price,
    stock: product.stock,
  };
  store = [...store, normalized];
  return { ...normalized };
}

export function updateProduct(
  sku: string,
  patch: { name?: string; price?: number; stock?: number }
): Product | undefined {
  const key = sku.trim().toUpperCase();
  const existing = store.find((p) => p.sku === key);
  if (!existing) return undefined;

  const updated: Product = {
    ...existing,
    name: patch.name !== undefined ? patch.name.trim() : existing.name,
    price: patch.price !== undefined ? patch.price : existing.price,
    stock: patch.stock !== undefined ? patch.stock : existing.stock,
  };
  store = store.map((p) => (p.sku === key ? updated : p));
  return { ...updated };
}

export function removeProduct(sku: string): boolean {
  const key = sku.trim().toUpperCase();
  const before = store.length;
  store = store.filter((p) => p.sku !== key);
  return store.length < before;
}`,
          },
          {
            filePath: 'belajar-web/api-produk-tokokarsa/src/middleware/requestLogger.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat folder `src/middleware/` lalu buat pencatat setiap request masuk.',
            code: `import type { NextFunction, Request, Response } from 'express';

export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(req.method + ' ' + req.originalUrl + ' ' + res.statusCode + ' (' + duration + 'ms)');
  });
  next();
}`,
          },
          {
            filePath: 'belajar-web/api-produk-tokokarsa/src/middleware/validateProduct.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat middleware validasi body khusus untuk `POST /api/products`.',
            code: `import type { NextFunction, Request, Response } from 'express';

export function validateProduct(req: Request, res: Response, next: NextFunction): void {
  const body = req.body as { sku?: unknown; name?: unknown; price?: unknown; stock?: unknown };
  if (typeof body?.sku !== 'string' || body.sku.trim().length === 0) {
    res.status(400).json({ error: { code: 'INVALID_SKU', message: 'SKU wajib diisi' } });
    return;
  }
  if (typeof body.name !== 'string' || body.name.trim().length < 3) {
    res.status(400).json({ error: { code: 'INVALID_NAME', message: 'Nama minimal 3 huruf' } });
    return;
  }
  if (typeof body.price !== 'number' || !Number.isInteger(body.price) || body.price <= 0) {
    res.status(400).json({ error: { code: 'INVALID_PRICE', message: 'Harga harus lebih dari 0' } });
    return;
  }
  if (typeof body.stock !== 'number' || !Number.isInteger(body.stock) || body.stock < 0) {
    res.status(400).json({ error: { code: 'INVALID_STOCK', message: 'Stok tidak boleh negatif' } });
    return;
  }
  next();
}`,
          },
          {
            filePath: 'belajar-web/api-produk-tokokarsa/src/middleware/errorHandler.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat penangkap error 4-argumen yang akan dipasang di urutan paling akhir `src/index.ts`.',
            code: `import type { NextFunction, Request, Response } from 'express';

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  console.error('[SERVER_ERROR]', err);
  res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: 'Gangguan internal server',
    },
  });
}`,
          },
        ],
        verification:
          'Keempat file tersimpan rapi di `src/data/` dan `src/middleware/` tanpa tipe `any`.',
      },
      {
        id: 'f13-lab-3',
        title: 'Buat productsRouter (CRUD + Preview Harga) & Jalankan Server Express',
        goal: 'Menyambungkan seluruh operasi CRUD produk (`GET`, `POST`, `PATCH`, `DELETE`) dan endpoint `POST /api/orders/preview` anti-manipulasi harga ke server Express di `src/index.ts`.',
        whyArchitecturally:
          'Urutan pendaftaran di `src/index.ts` sangat penting: `requestLogger` → `express.json()` → router → fallback 404 → `errorHandler` 4-argumen.',
        fileSnippets: [
          {
            filePath: 'belajar-web/api-produk-tokokarsa/src/routes/productsRouter.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat folder `src/routes/` lalu simpan file `productsRouter.ts` berikut.',
            code: `import { Router, type Request, type Response } from 'express';
import {
  addProduct,
  findProductBySku,
  listProducts,
  removeProduct,
  updateProduct,
} from '../data/productsStore.js';
import { validateProduct } from '../middleware/validateProduct.js';

export const productsRouter = Router();

productsRouter.get('/', (req: Request, res: Response) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';
  const rawMax = typeof req.query.maxPrice === 'string' ? req.query.maxPrice.trim() : '';
  let items = listProducts();

  if (q.length > 0) {
    items = items.filter(
      (p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
    );
  }
  if (rawMax.length > 0) {
    const maxPrice = Number(rawMax);
    if (Number.isFinite(maxPrice) && maxPrice > 0) {
      items = items.filter((p) => p.price <= maxPrice);
    }
  }

  res.status(200).json({ count: items.length, data: items });
});

productsRouter.get('/:sku', (req: Request, res: Response) => {
  const found = findProductBySku(req.params.sku);
  if (!found) {
    res.status(404).json({
      error: { code: 'PRODUCT_NOT_FOUND', message: 'Produk tidak ditemukan' },
    });
    return;
  }
  res.status(200).json({ data: found });
});

productsRouter.post('/', validateProduct, (req: Request, res: Response) => {
  const body = req.body as { sku: string; name: string; price: number; stock: number };
  if (findProductBySku(body.sku)) {
    res.status(409).json({
      error: { code: 'DUPLICATE_SKU', message: 'SKU sudah terdaftar' },
    });
    return;
  }
  const created = addProduct(body);
  res.status(201).json({ data: created });
});

productsRouter.patch('/:sku', (req: Request, res: Response) => {
  const body = req.body as { name?: unknown; price?: unknown; stock?: unknown };
  const patch: { name?: string; price?: number; stock?: number } = {};

  if (body?.name !== undefined) {
    if (typeof body.name !== 'string' || body.name.trim().length < 3) {
      res.status(400).json({ error: { code: 'INVALID_NAME', message: 'Nama minimal 3 huruf' } });
      return;
    }
    patch.name = body.name;
  }
  if (body?.price !== undefined) {
    if (typeof body.price !== 'number' || !Number.isInteger(body.price) || body.price <= 0) {
      res.status(400).json({ error: { code: 'INVALID_PRICE', message: 'Harga harus lebih dari 0' } });
      return;
    }
    patch.price = body.price;
  }
  if (body?.stock !== undefined) {
    if (typeof body.stock !== 'number' || !Number.isInteger(body.stock) || body.stock < 0) {
      res.status(400).json({ error: { code: 'INVALID_STOCK', message: 'Stok tidak boleh negatif' } });
      return;
    }
    patch.stock = body.stock;
  }

  const updated = updateProduct(req.params.sku, patch);
  if (!updated) {
    res.status(404).json({
      error: { code: 'PRODUCT_NOT_FOUND', message: 'Produk tidak ditemukan' },
    });
    return;
  }
  res.status(200).json({ data: updated });
});

productsRouter.delete('/:sku', (req: Request, res: Response) => {
  const deleted = removeProduct(req.params.sku);
  if (!deleted) {
    res.status(404).json({
      error: { code: 'PRODUCT_NOT_FOUND', message: 'Produk tidak ditemukan' },
    });
    return;
  }
  res.status(204).send();
});`,
          },
          {
            filePath: 'belajar-web/api-produk-tokokarsa/src/index.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat titik masuk utama `src/index.ts` lengkap dengan urutan middleware yang benar dan endpoint `POST /api/orders/preview` anti-manipulasi harga.',
            code: `import express, { type Request, type Response } from 'express';
import { findProductBySku } from './data/productsStore.js';
import { errorHandler } from './middleware/errorHandler.js';
import { requestLogger } from './middleware/requestLogger.js';
import { productsRouter } from './routes/productsRouter.js';

const app = express();
const rawPort = process.env.PORT !== undefined ? Number(process.env.PORT) : Number.NaN;
const PORT =
  Number.isInteger(rawPort) && rawPort >= 1024 && rawPort <= 65535 ? rawPort : 4000;

app.use(requestLogger);
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req: Request, res: Response) => {
  res.status(200).json({ ok: true, service: 'api-produk-tokokarsa' });
});

app.use('/api/products', productsRouter);

app.post('/api/orders/preview', (req: Request, res: Response) => {
  const body = req.body as { sku?: unknown; qty?: unknown };
  if (
    typeof body?.sku !== 'string' ||
    body.sku.trim().length === 0 ||
    typeof body.qty !== 'number' ||
    !Number.isInteger(body.qty) ||
    body.qty <= 0
  ) {
    res.status(400).json({
      error: { code: 'INVALID_PREVIEW', message: 'SKU dan qty bulat positif wajib diisi' },
    });
    return;
  }

  const product = findProductBySku(body.sku);
  if (!product) {
    res.status(404).json({
      error: { code: 'PRODUCT_NOT_FOUND', message: 'Produk tidak ditemukan' },
    });
    return;
  }

  // Never Trust the Client: properti price kiriman klien sengaja diabaikan!
  res.status(200).json({
    data: {
      sku: product.sku,
      qty: body.qty,
      officialPrice: product.price,
      trustedTotal: product.price * body.qty,
    },
  });
});

app.use((_req: Request, res: Response) => {
  res.status(404).json({
    error: { code: 'ROUTE_NOT_FOUND', message: 'Rute tidak ditemukan' },
  });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log('[EXPRESS] API produk TokoKarsa siap di http://localhost:' + PORT);
});`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell 5.1) — Cek Tipe TypeScript',
            shellType: 'powershell',
            command: `npx.cmd tsc --noEmit`,
          },
          {
            label: 'Blok 2 (Terminal 1 PowerShell 5.1) — Jalankan Server Express',
            shellType: 'powershell',
            command: `npm.cmd run dev`,
            warningNote:
              'Biarkan Terminal 1 tetap menyala saat kamu menjalankan pengujian di Langkah 4.',
          },
        ],
        alternativeTrack: {
          primaryLabel: 'Windows (PowerShell)',
          secondaryLabel: 'macOS / Linux',
          secondaryTerminalBlocks: [
            {
              label: 'Blok 1 (Bash/Zsh) — Cek Tipe TypeScript',
              shellType: 'bash',
              command: `npx tsc --noEmit`,
            },
            {
              label: 'Blok 2 (Terminal 1 Bash/Zsh) — Jalankan Server Express',
              shellType: 'bash',
              command: `npm run dev`,
            },
          ],
        },
        verification:
          '`npx.cmd tsc --noEmit` keluar tanpa error dan terminal mencetak `[EXPRESS] API produk TokoKarsa siap di http://localhost:4000`.',
      },
      {
        id: 'f13-lab-4',
        title: 'Uji CRUD Lengkap dengan File .http, Invoke-RestMethod & curl.exe',
        goal: 'Menguji Happy Path (`200`, `201`, `204`) dan Sad Path (`400`, `404`, `409`, serta manipulasi `price: 1`) tanpa terjebak alias `curl` di Windows PowerShell 5.1.',
        whyArchitecturally:
          'Di Windows PowerShell 5.1, `curl` biasa adalah alias `Invoke-WebRequest` sehingga flag `-X`, `-H`, dan `-d` gagal. Menggunakan `curl.exe` + `--data-binary "@file.json"`, `Invoke-RestMethod`, atau file `.http` menjamin pengujian selalu konsisten.',
        fileSnippets: [
          {
            filePath: 'belajar-web/api-produk-tokokarsa/requests/products.http',
            language: 'http',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat folder `requests/` lalu simpan file uji ini. Buka di VS Code dengan ekstensi REST Client atau salin skenarionya ke Thunder Client / Postman.',
            code: `@baseUrl = http://localhost:4000

### 1. Ambil semua produk (harap 200 OK)
GET {{baseUrl}}/api/products

### 2. Cari kopi dengan query string (harap 200 OK)
GET {{baseUrl}}/api/products?q=kopi&maxPrice=50000

### 3. Tambah produk baru GUL-01 (harap 201 Created)
POST {{baseUrl}}/api/products
Content-Type: application/json

{ "sku": "GUL-01", "name": "Gula Aren 500g", "price": 25000, "stock": 10 }

### 4. Uji duplikat SKU GUL-01 (harap 409 Conflict)
POST {{baseUrl}}/api/products
Content-Type: application/json

{ "sku": "GUL-01", "name": "Gula Aren Duplikat", "price": 25000, "stock": 5 }

### 5. Uji harga negatif (harap 400 Bad Request)
POST {{baseUrl}}/api/products
Content-Type: application/json

{ "sku": "ERR-01", "name": "Produk Salah", "price": -5000, "stock": 2 }

### 6. Uji manipulasi harga pada preview (harap 200 dengan trustedTotal 90000)
POST {{baseUrl}}/api/orders/preview
Content-Type: application/json

{ "sku": "KPI-01", "qty": 2, "price": 1 }

### 7. Ubah stok GUL-01 (harap 200 OK)
PATCH {{baseUrl}}/api/products/GUL-01
Content-Type: application/json

{ "stock": 25 }

### 8. Hapus GUL-01 (harap 204 No Content)
DELETE {{baseUrl}}/api/products/GUL-01

### 9. Ambil SKU tidak ada (harap 404 Not Found)
GET {{baseUrl}}/api/products/XYZ-99`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (Terminal 2 PowerShell 5.1) — Uji Cepat GET & POST dengan Invoke-RestMethod',
            shellType: 'powershell',
            command: `Invoke-RestMethod -Uri "http://localhost:4000/api/products" -Method Get
$bodyPreview = '{"sku":"KPI-01","qty":2,"price":1}'
Invoke-RestMethod -Uri "http://localhost:4000/api/orders/preview" -Method Post -ContentType "application/json" -Body $bodyPreview`,
            warningNote:
              'Jebakan PowerShell 5.1: `curl` tanpa `.exe` adalah alias `Invoke-WebRequest` (sering error dengan `-X`, `-H`, `-d`). Pakai `Invoke-RestMethod`, `curl.exe`, atau file `.http`.',
          },
          {
            label: 'Blok 2 (Terminal 2 PowerShell 5.1) — Uji Status HTTP Mentah dengan curl.exe & File JSON Tanpa BOM',
            shellType: 'powershell',
            command: `[IO.File]::WriteAllText("$PWD\\body-produk.json", '{"sku":"GUL-01","name":"Gula Aren 500g","price":25000,"stock":10}', [Text.UTF8Encoding]::new($false))
curl.exe -i -X POST http://localhost:4000/api/products -H "Content-Type: application/json" --data-binary "@body-produk.json"
curl.exe -i -X DELETE http://localhost:4000/api/products/GUL-01
Remove-Item body-produk.json -ErrorAction SilentlyContinue`,
            breakdowns: [
              {
                command: '[IO.File]::WriteAllText(... UTF8Encoding($false)) + --data-binary "@body-produk.json"',
                meaning:
                  'Menulis JSON UTF-8 tanpa BOM agar aman dari bug tanda kutip di Windows PowerShell 5.1, lalu mengirimkannya utuh memakai `curl.exe`.',
              },
            ],
          },
        ],
        alternativeTrack: {
          primaryLabel: 'Windows (PowerShell)',
          secondaryLabel: 'macOS / Linux',
          secondaryTerminalBlocks: [
            {
              label: 'Blok 1 (Bash/Zsh) — Uji GET & Preview Anti-Manipulasi Harga',
              shellType: 'bash',
              command: `curl -i http://localhost:4000/api/products
printf '%s' '{"sku":"KPI-01","qty":2,"price":1}' > /tmp/body-preview.json
curl -i -X POST http://localhost:4000/api/orders/preview -H "Content-Type: application/json" --data-binary @/tmp/body-preview.json
rm -f /tmp/body-preview.json`,
            },
            {
              label: 'Blok 2 (Bash/Zsh) — Uji POST 201 & DELETE 204',
              shellType: 'bash',
              command: `printf '%s' '{"sku":"GUL-01","name":"Gula Aren 500g","price":25000,"stock":10}' > /tmp/body-produk.json
curl -i -X POST http://localhost:4000/api/products -H "Content-Type: application/json" --data-binary @/tmp/body-produk.json
curl -i -X DELETE http://localhost:4000/api/products/GUL-01
rm -f /tmp/body-produk.json`,
            },
          ],
        },
        verification:
          'Uji preview dengan `price: 1` mengembalikan `trustedTotal: 90000` (bukan 2!), tambah `GUL-01` membalas `201 Created`, hapus `GUL-01` membalas `204 No Content`, dan SKU `XYZ-99` membalas `404 Not Found`. Catatan: bila server dimatikan lalu dinyalakan lagi, array RAM kembali ke 4 SKU awal.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'Invoke-WebRequest : A parameter cannot be found that matches parameter name "X" / "H" / "d"',
        cause: 'Mengetik `curl` tanpa akhiran `.exe` di Windows PowerShell 5.1 (terkena alias `Invoke-WebRequest`).',
        fix: 'Gunakan `curl.exe` lengkap dengan `--data-binary "@file.json"`, gunakan `Invoke-RestMethod`, atau jalankan lewat Thunder Client / file `.http`.',
      },
      {
        errorSignature: 'ERR_HTTP_HEADERS_SENT: Cannot set headers after they are sent to the client',
        cause: 'Lupa menulis `return;` setelah mengirim respons awal (`400`, `404`, atau `409`).',
        fix: 'Pastikan setiap blok `if` yang memanggil `res.status(...).json(...)` langsung diakhiri `return;`.',
      },
      {
        errorSignature: 'EADDRINUSE: address already in use :::4000',
        cause: 'Server `rawServer.ts` atau proses node lain masih menyala di port `4000`.',
        fix: 'Tekan `Ctrl + C` pada terminal server sebelumnya sebelum menjalankan `npm.cmd run dev`.',
      },
    ],
  },

  // ============================================================================
  // FASE 14 — SQL & POSTGRESQL DARI NOL (PROYEK MINI TOKOKARSA POS)
  // ============================================================================
  14: {
    title: 'Proyek Mini: Skema Database TokoKarsa POS & 20 Query Laporan Penjualan',
    subtitle:
      'Menyalakan PostgreSQL 16 lokal, merakit 5 tabel relasional TokoKarsa (`schema.sql`), mengisi data awal lengkap termasuk snapshot harga `unit_price` (`seed.sql`), serta menjalankan 20 query laporan penjualan dan stok (`reports.sql`) di `psql`, pgAdmin 4, atau DBeaver.',
    projectFolderStatus:
      'Tahap 14 · Folder mandiri `belajar-web/database-tokokarsa/` (SQL murni UTF-8, dijalankan langsung di PostgreSQL 16)',
    folderTree: `belajar-web/database-tokokarsa/
├── schema.sql                    # 5 tabel: categories, suppliers, products, transactions, transaction_items
├── seed.sql                      # Data awal 4 SKU inti + GUL-01 belum laku + OLD-01 arsip + 4 transaksi
└── reports.sql                   # 20 query laporan penjualan & stok (SELECT, GROUP BY, HAVING, JOIN)`,
    architectureOverview: {
      whatWeBuild:
        'Basis data relasional permanen `tokokarsa_dev` berisi 5 tabel ternormalisasi 3NF, kunci asing `ON DELETE`, snapshot harga `unit_price`, dan 20 query laporan bisnis nyata.',
      whyItMatters:
        'Setelah ini data TokoKarsa tidak lagi hilang saat aplikasi dimatikan, angka uang terlindungi dari pembulatan biner (`BIGINT`), dan seluruh laporan keuangan masa lalu tetap akurat walau harga katalog berubah.',
      flowSummary:
        'PostgreSQL 16 (:5432) ──▶ schema.sql (5 Tabel) ──▶ seed.sql (Data Uji + Snapshot) ──▶ reports.sql (20 Query Laporan via psql / pgAdmin 4 / DBeaver)',
      components: [
        {
          component: 'schema.sql',
          purpose: 'Membangun 5 tabel lengkap dengan PK, FK `ON DELETE`, `BIGINT` untuk uang, `TIMESTAMPTZ`, `CHECK`, dan `UNIQUE` gabungan.',
        },
        {
          component: 'seed.sql',
          purpose: 'Memasukkan `KPI-01`, `TEH-01`, `ROT-01`, `SUS-01`, plus `GUL-01` (belum laku) dan `OLD-01` (arsip soft delete) untuk menguji semua skenario laporan.',
        },
        {
          component: 'reports.sql',
          purpose: 'Kumpulan 20 query laporan harian (`-- Laporan 01` sampai `-- Laporan 20`) siap dijalankan langsung di terminal maupun alat GUI.',
        },
      ],
    },
    prerequisites: [
      'PostgreSQL 16 terpasang (jalur Windows Native atau Docker opsional seperti pada sub-modul 14.2)',
      'VS Code terpasang untuk membuat file `.sql` ber-encoding UTF-8 murni',
      'Opsional: pgAdmin 4 (bawaan installer resmi Windows) atau DBeaver Community untuk melihat hasil tabel secara visual',
    ],
    steps: [
      {
        id: 'f14-lab-1',
        title: 'Siapkan PostgreSQL 16, PATH psql.exe, Akun tokokarsa & Folder Proyek',
        goal: 'Memastikan server PostgreSQL hidup di port `5432`, menyiapkan folder `belajar-web/database-tokokarsa/`, serta membuat akun khusus `tokokarsa` dan database `tokokarsa_dev` sesuai prinsip Least Privilege.',
        whyArchitecturally:
          'Memisahkan akun proyek (`tokokarsa`) dari akun superuser `postgres` menjaga keamanan lokal dan membiasakan praktik yang dipakai di lingkungan kerja nyata.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell 5.1) — Cek Servis PostgreSQL & Port 5432',
            shellType: 'powershell',
            command: `Get-Service *postgres*
Test-NetConnection -ComputerName localhost -Port 5432
mkdir belajar-web\\database-tokokarsa
cd belajar-web\\database-tokokarsa`,
            warningNote:
              'Di Windows PowerShell 5.1 jangan memakai operator `&&`. Jika perintah `psql.exe` nanti tidak dikenali ("is not recognized"), tambahkan folder `C:\\Program Files\\PostgreSQL\\16\\bin` ke Environment Variable PATH Windows (lalu buka ulang terminal) atau panggil lengkap dengan `& "C:\\Program Files\\PostgreSQL\\16\\bin\\psql.exe"`.',
          },
          {
            label: 'Blok 2 (PowerShell 5.1) — Masuk sebagai Admin postgres Sekali Saja',
            shellType: 'powershell',
            command: `psql.exe -U postgres -h localhost -p 5432`,
            warningNote:
              'Saat diminta Password, huruf dan bintang (*) memang sengaja tidak tampil di layar. Tetap ketik password admin yang kamu buat saat instalasi lalu tekan Enter.',
          },
          {
            label: 'Blok 3 (Shell psql) — Buat User Khusus & Database tokokarsa_dev',
            shellType: 'psql-interactive',
            command: `CREATE USER tokokarsa WITH PASSWORD 'rahasia_lokal';
CREATE DATABASE tokokarsa_dev OWNER tokokarsa;
\\l
\\q`,
            breakdowns: [
              {
                command: '\\l',
                meaning: 'Memastikan database tokokarsa_dev sudah muncul dengan Owner tokokarsa.',
              },
              {
                command: '\\q',
                meaning: 'Keluar dari sesi superuser postgres agar pekerjaan selanjutnya memakai akun tokokarsa.',
              },
            ],
          },
        ],
        alternativeTrack: {
          primaryLabel: 'Windows (PowerShell)',
          secondaryLabel: 'macOS / Linux',
          secondaryTerminalBlocks: [
            {
              label: 'Blok 1 (Bash/Zsh) — Cek PostgreSQL & Buat Folder',
              shellType: 'bash',
              command: `pg_isready -h localhost -p 5432
mkdir -p belajar-web/database-tokokarsa
cd belajar-web/database-tokokarsa`,
            },
            {
              label: 'Blok 2 (Bash/Zsh) — Masuk psql sebagai postgres',
              shellType: 'bash',
              command: `psql -U postgres -h localhost -p 5432`,
            },
            {
              label: 'Blok 3 (Shell psql) — Buat User Khusus & Database tokokarsa_dev',
              shellType: 'psql-interactive',
              command: `CREATE USER tokokarsa WITH PASSWORD 'rahasia_lokal';
CREATE DATABASE tokokarsa_dev OWNER tokokarsa;
\\l
\\q`,
            },
          ],
        },
        verification:
          'Output `\\l` menampilkan `tokokarsa_dev` dimiliki oleh `tokokarsa`, dan `Test-NetConnection` menampilkan `TcpTestSucceeded : True`.',
      },
      {
        id: 'f14-lab-2',
        title: 'Buat schema.sql (UTF-8 VS Code) & Bangun 5 Tabel Relasional TokoKarsa',
        goal: 'Membuat file `schema.sql` ber-encoding UTF-8 murni lewat VS Code berisi 5 tabel (`categories`, `suppliers`, `products`, `transactions`, `transaction_items`) lalu menjalankannya ke database `tokokarsa_dev`.',
        whyArchitecturally:
          'Menulis file `.sql` langsung di VS Code menghindari jebakan UTF-16 BOM pada PowerShell 5.1 yang sering membuat `psql.exe` gagal membaca baris pertama file.',
        fileSnippets: [
          {
            filePath: 'belajar-web/database-tokokarsa/schema.sql',
            language: 'sql',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file `schema.sql` baru langsung di VS Code (jangan pakai `echo ... > schema.sql` di PowerShell 5.1 agar encoding tetap murni UTF-8).',
            code: `-- Skema Database TokoKarsa POS (5 tabel relasional 3NF + snapshot harga)
DROP TABLE IF EXISTS transaction_items;
DROP TABLE IF EXISTS transactions;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS suppliers;
DROP TABLE IF EXISTS categories;

CREATE TABLE categories (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE suppliers (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  phone TEXT NOT NULL,
  city TEXT NOT NULL
);

CREATE TABLE products (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  sku TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  price BIGINT NOT NULL CHECK (price >= 0),
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  category_id BIGINT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  supplier_id BIGINT REFERENCES suppliers(id) ON DELETE SET NULL,
  deleted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE transactions (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  invoice_number TEXT NOT NULL UNIQUE,
  cashier_name TEXT NOT NULL,
  payment_method TEXT NOT NULL CHECK (payment_method IN ('CASH', 'QRIS', 'DEBIT')),
  total_amount BIGINT NOT NULL CHECK (total_amount >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE transaction_items (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  transaction_id BIGINT NOT NULL REFERENCES transactions(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  qty INTEGER NOT NULL CHECK (qty > 0),
  unit_price BIGINT NOT NULL CHECK (unit_price >= 0),
  UNIQUE (transaction_id, product_id)
);
`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell 5.1) — Jalankan schema.sql ke tokokarsa_dev',
            shellType: 'powershell',
            command: `psql.exe -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f schema.sql`,
            warningNote:
              'Jika `psql.exe` tidak dikenali, gunakan path lengkap `& "C:\\Program Files\\PostgreSQL\\16\\bin\\psql.exe" -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f schema.sql`.',
          },
          {
            label: 'Blok 2 (PowerShell 5.1) — Cek Daftar & Struktur Tabel',
            shellType: 'powershell',
            command: `psql.exe -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -c "\\dt" -c "\\d transaction_items"`,
          },
        ],
        alternativeTrack: {
          primaryLabel: 'Windows (PowerShell)',
          secondaryLabel: 'macOS / Linux',
          secondaryTerminalBlocks: [
            {
              label: 'Blok 1 (Bash/Zsh) — Jalankan schema.sql ke tokokarsa_dev',
              shellType: 'bash',
              command: `psql -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f schema.sql`,
            },
            {
              label: 'Blok 2 (Bash/Zsh) — Cek Daftar & Struktur Tabel',
              shellType: 'bash',
              command: `psql -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -c "\\dt" -c "\\d transaction_items"`,
            },
          ],
        },
        verification:
          'Terminal mencetak 5 baris `CREATE TABLE`, dan perintah `\\dt` menampilkan `categories`, `products`, `suppliers`, `transaction_items`, serta `transactions`.',
      },
      {
        id: 'f14-lab-3',
        title: 'Buat seed.sql & Uji Pola Snapshot Harga Secara Nyata',
        goal: 'Mengisi data awal konsisten (`KPI-01`, `TEH-01`, `ROT-01`, `SUS-01`, plus `GUL-01` belum laku & `OLD-01` arsip soft delete) serta 4 transaksi `INV-2026-001` sampai `INV-2026-004`.',
        whyArchitecturally:
          'Data contoh yang sengaja memuat produk belum laku, produk arsip, dan dua harga historis berbeda untuk `KPI-01` (`45000` vs `48000`) memungkinkanmu membuktikan keunggulan `LEFT JOIN`, `IS NULL`, dan snapshot `unit_price`.',
        fileSnippets: [
          {
            filePath: 'belajar-web/database-tokokarsa/seed.sql',
            language: 'sql',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file `seed.sql` UTF-8 langsung lewat VS Code agar bebas karakter aneh UTF-16 BOM.',
            code: `-- Data Awal TokoKarsa POS (4 SKU inti + 1 belum laku + 1 arsip + 4 transaksi)
INSERT INTO categories (name)
VALUES ('Minuman'), ('Makanan'), ('Pemanis');

INSERT INTO suppliers (name, phone, city)
VALUES ('PT Kopi Nusantara', '0812-1111-2222', 'Bandung'),
       ('CV Pangan Sehat', '0813-3333-4444', 'Jakarta');

INSERT INTO products (sku, name, price, stock, category_id, supplier_id, deleted_at)
VALUES ('KPI-01', 'Kopi Arabika 250g', 48000, 12, 1, 1, NULL),
       ('TEH-01', 'Teh Hijau 100g', 22000, 20, 1, 1, NULL),
       ('ROT-01', 'Roti Gandum', 18000, 15, 2, 2, NULL),
       ('SUS-01', 'Susu Oat 1L', 35000, 8, 1, 2, NULL),
       ('GUL-01', 'Gula Aren 500g', 25000, 10, 3, 2, NULL),
       ('OLD-01', 'Biskuit Musiman', 12000, 0, 2, 2, '2026-12-01 09:00:00+07');

INSERT INTO transactions (invoice_number, cashier_name, payment_method, total_amount, created_at)
VALUES ('INV-2026-001', 'Budi', 'QRIS', 108000, '2026-12-21 09:15:00+07'),
       ('INV-2026-002', 'Sari', 'CASH', 101000, '2026-12-22 14:30:00+07'),
       ('INV-2026-003', 'Budi', 'DEBIT', 84000, '2026-12-23 11:05:00+07'),
       ('INV-2026-004', 'Sari', 'QRIS', 114000, '2026-12-24 16:45:00+07');

-- Snapshot harga unit_price: KPI-01 pada INV-2026-001 dibeli saat harga masih 45000
-- lalu pada INV-2026-003 dibeli saat harga sudah naik menjadi 48000!
INSERT INTO transaction_items (transaction_id, product_id, qty, unit_price)
SELECT t.id, p.id, 2, 45000
FROM transactions t INNER JOIN products p ON p.sku = 'KPI-01'
WHERE t.invoice_number = 'INV-2026-001';

INSERT INTO transaction_items (transaction_id, product_id, qty, unit_price)
SELECT t.id, p.id, 1, 18000
FROM transactions t INNER JOIN products p ON p.sku = 'ROT-01'
WHERE t.invoice_number = 'INV-2026-001';

INSERT INTO transaction_items (transaction_id, product_id, qty, unit_price)
SELECT t.id, p.id, 3, 22000
FROM transactions t INNER JOIN products p ON p.sku = 'TEH-01'
WHERE t.invoice_number = 'INV-2026-002';

INSERT INTO transaction_items (transaction_id, product_id, qty, unit_price)
SELECT t.id, p.id, 1, 35000
FROM transactions t INNER JOIN products p ON p.sku = 'SUS-01'
WHERE t.invoice_number = 'INV-2026-002';

INSERT INTO transaction_items (transaction_id, product_id, qty, unit_price)
SELECT t.id, p.id, 1, 48000
FROM transactions t INNER JOIN products p ON p.sku = 'KPI-01'
WHERE t.invoice_number = 'INV-2026-003';

INSERT INTO transaction_items (transaction_id, product_id, qty, unit_price)
SELECT t.id, p.id, 2, 18000
FROM transactions t INNER JOIN products p ON p.sku = 'ROT-01'
WHERE t.invoice_number = 'INV-2026-003';

INSERT INTO transaction_items (transaction_id, product_id, qty, unit_price)
SELECT t.id, p.id, 2, 22000
FROM transactions t INNER JOIN products p ON p.sku = 'TEH-01'
WHERE t.invoice_number = 'INV-2026-004';

INSERT INTO transaction_items (transaction_id, product_id, qty, unit_price)
SELECT t.id, p.id, 2, 35000
FROM transactions t INNER JOIN products p ON p.sku = 'SUS-01'
WHERE t.invoice_number = 'INV-2026-004';
`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell 5.1) — Masukkan Data Awal seed.sql',
            shellType: 'powershell',
            command: `psql.exe -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f seed.sql`,
          },
          {
            label: 'Blok 2 (PowerShell 5.1) — Uji Constraint CHECK Negatif (Wajib Ditolak!)',
            shellType: 'powershell',
            command: `psql.exe -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -c "INSERT INTO products (sku, name, price, stock, category_id) VALUES ('ERR-01', 'Salah Harga', -500, 1, 1);"`,
            warningNote:
              'Perintah ini memang sengaja gagal dengan pesan `violates check constraint` — bukti penjaga tabelmu bekerja!',
          },
        ],
        alternativeTrack: {
          primaryLabel: 'Windows (PowerShell)',
          secondaryLabel: 'macOS / Linux',
          secondaryTerminalBlocks: [
            {
              label: 'Blok 1 (Bash/Zsh) — Masukkan Data Awal seed.sql',
              shellType: 'bash',
              command: `psql -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f seed.sql`,
            },
            {
              label: 'Blok 2 (Bash/Zsh) — Uji Constraint CHECK Negatif (Wajib Ditolak!)',
              shellType: 'bash',
              command: `psql -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -c "INSERT INTO products (sku, name, price, stock, category_id) VALUES ('ERR-01', 'Salah Harga', -500, 1, 1);"`,
            },
          ],
        },
        verification:
          '`seed.sql` selesai tanpa error (`INSERT 0 1` muncul untuk tiap item), dan uji `ERR-01` harga `-500` ditolak oleh PostgreSQL.',
      },
      {
        id: 'f14-lab-4',
        title: 'Buat reports.sql & Jalankan 20 Query Laporan Penjualan & Stok',
        goal: 'Merakit dan menjalankan 20 query laporan bisnis nyata di `tokokarsa_dev`, lalu membukanya di `psql` maupun pgAdmin 4 / DBeaver untuk melihat hasil tiap laporan dengan nyaman.',
        whyArchitecturally:
          'Latihan 20 query berurutan merangkum seluruh perjalanan F14—mulai dari `SELECT`/`ILIKE`/`IS NULL` hingga `GROUP BY`/`HAVING`/`INNER JOIN`/`LEFT JOIN`/`COALESCE`/audit snapshot `unit_price`.',
        fileSnippets: [
          {
            filePath: 'belajar-web/database-tokokarsa/reports.sql',
            language: 'sql',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Simpan seluruh 20 query laporan di file `reports.sql` (UTF-8 lewat VS Code). Kamu juga bisa menyalin satu blok laporan saja ke Query Tool pgAdmin 4 / DBeaver.',
            code: `-- Kumpulan 20 Query Laporan Penjualan & Stok TokoKarsa POS

-- Laporan 01: Daftar seluruh produk aktif urut abjad SKU
SELECT sku, name, price, stock
FROM products
WHERE deleted_at IS NULL
ORDER BY sku ASC;

-- Laporan 02: Daftar produk yang sudah diarsipkan (soft delete)
SELECT sku, name, deleted_at
FROM products
WHERE deleted_at IS NOT NULL
ORDER BY deleted_at DESC;

-- Laporan 03: Cari produk mengandung kata 'kopi' tanpa peka kapital (ILIKE)
SELECT sku, name, price
FROM products
WHERE name ILIKE '%kopi%' AND deleted_at IS NULL;

-- Laporan 04: 2 produk aktif termahal yang stoknya tersedia
SELECT sku, name, price, stock
FROM products
WHERE deleted_at IS NULL AND stock > 0
ORDER BY price DESC
LIMIT 2;

-- Laporan 05: Produk dengan stok menipis (<= 10 unit)
SELECT sku, name, stock
FROM products
WHERE deleted_at IS NULL AND stock <= 10
ORDER BY stock ASC, sku ASC;

-- Laporan 06: Ringkasan jumlah SKU aktif, total stok, harga termurah & termahal
SELECT COUNT(*) AS active_skus,
       SUM(stock) AS total_stock,
       MIN(price) AS min_price,
       MAX(price) AS max_price
FROM products
WHERE deleted_at IS NULL;

-- Laporan 07: Rata-rata harga produk aktif dibulatkan ke Rupiah
SELECT ROUND(AVG(price)) AS avg_product_price
FROM products
WHERE deleted_at IS NULL;

-- Laporan 08: Total nilai persediaan gudang (SUM price * stock)
SELECT SUM(price * stock) AS total_inventory_value
FROM products
WHERE deleted_at IS NULL;

-- Laporan 09: Jumlah SKU & total stok per kategori (LEFT JOIN + GROUP BY)
SELECT c.name AS category_name,
       COUNT(p.id) AS product_count,
       COALESCE(SUM(p.stock), 0) AS total_stock
FROM categories c
LEFT JOIN products p ON p.category_id = c.id AND p.deleted_at IS NULL
GROUP BY c.id, c.name
ORDER BY total_stock DESC;

-- Laporan 10: Kategori yang memiliki minimal 2 produk aktif (HAVING COUNT)
SELECT c.name AS category_name, COUNT(p.id) AS product_count
FROM categories c
INNER JOIN products p ON p.category_id = c.id
WHERE p.deleted_at IS NULL
GROUP BY c.id, c.name
HAVING COUNT(p.id) >= 2
ORDER BY product_count DESC;

-- Laporan 11: Katalog lengkap produk beserta nama kategori dan kota pemasok
SELECT p.sku, p.name, c.name AS category_name, s.name AS supplier_name, s.city
FROM products p
INNER JOIN categories c ON c.id = p.category_id
LEFT JOIN suppliers s ON s.id = p.supplier_id
WHERE p.deleted_at IS NULL
ORDER BY p.sku ASC;

-- Laporan 12: Rincian item struk INV-2026-001 (INNER JOIN 3 tabel + snapshot unit_price)
SELECT t.invoice_number, p.sku, p.name, ti.qty, ti.unit_price, ti.qty * ti.unit_price AS subtotal
FROM transactions t
INNER JOIN transaction_items ti ON ti.transaction_id = t.id
INNER JOIN products p ON p.id = ti.product_id
WHERE t.invoice_number = 'INV-2026-001'
ORDER BY p.sku ASC;

-- Laporan 13: Total jumlah transaksi & total omzet seluruh toko
SELECT COUNT(*) AS total_transactions,
       SUM(total_amount) AS total_revenue
FROM transactions;

-- Laporan 14: Omzet dan jumlah transaksi per metode pembayaran
SELECT payment_method,
       COUNT(*) AS tx_count,
       SUM(total_amount) AS revenue
FROM transactions
GROUP BY payment_method
ORDER BY revenue DESC;

-- Laporan 15: Performa penjualan per kasir
SELECT cashier_name,
       COUNT(*) AS tx_count,
       SUM(total_amount) AS revenue,
       ROUND(AVG(total_amount)) AS avg_basket
FROM transactions
GROUP BY cashier_name
ORDER BY revenue DESC;

-- Laporan 16: Produk aktif yang BELUM PERNAH terjual (LEFT JOIN + IS NULL)
SELECT p.sku, p.name, p.stock
FROM products p
LEFT JOIN transaction_items ti ON ti.product_id = p.id
WHERE p.deleted_at IS NULL AND ti.id IS NULL
ORDER BY p.sku ASC;

-- Laporan 17: Laporan omzet SEMUA produk aktif (termasuk 0 penjualan lewat COALESCE)
SELECT p.sku,
       p.name,
       COALESCE(SUM(ti.qty), 0) AS total_qty,
       COALESCE(SUM(ti.qty * ti.unit_price), 0) AS total_revenue
FROM products p
LEFT JOIN transaction_items ti ON ti.product_id = p.id
WHERE p.deleted_at IS NULL
GROUP BY p.id, p.sku, p.name
ORDER BY total_revenue DESC, p.sku ASC;

-- Laporan 18: Produk terlaris dengan omzet minimal 100.000 (HAVING SUM)
SELECT p.sku,
       p.name,
       SUM(ti.qty) AS total_qty,
       SUM(ti.qty * ti.unit_price) AS total_revenue
FROM transaction_items ti
INNER JOIN products p ON p.id = ti.product_id
GROUP BY p.id, p.sku, p.name
HAVING SUM(ti.qty * ti.unit_price) >= 100000
ORDER BY total_revenue DESC;

-- Laporan 19: Omzet historis per kategori memakai snapshot ti.unit_price
SELECT c.name AS category_name,
       SUM(ti.qty) AS total_qty,
       SUM(ti.qty * ti.unit_price) AS historical_revenue
FROM transaction_items ti
INNER JOIN products p ON p.id = ti.product_id
INNER JOIN categories c ON c.id = p.category_id
GROUP BY c.id, c.name
ORDER BY historical_revenue DESC;

-- Laporan 20: Audit perbedaan harga snapshot (unit_price) vs harga katalog saat ini (p.price)
SELECT t.invoice_number,
       p.sku,
       ti.qty,
       ti.unit_price AS sold_price,
       p.price AS current_catalog_price,
       (p.price - ti.unit_price) AS price_diff
FROM transaction_items ti
INNER JOIN transactions t ON t.id = ti.transaction_id
INNER JOIN products p ON p.id = ti.product_id
WHERE ti.unit_price <> p.price
ORDER BY t.invoice_number ASC;
`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell 5.1) — Jalankan Seluruh 20 Laporan',
            shellType: 'powershell',
            command: `psql.exe -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f reports.sql`,
          },
        ],
        alternativeTrack: {
          primaryLabel: 'Windows (PowerShell)',
          secondaryLabel: 'macOS / Linux',
          secondaryTerminalBlocks: [
            {
              label: 'Blok 1 (Bash/Zsh) — Jalankan Seluruh 20 Laporan',
              shellType: 'bash',
              command: `psql -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f reports.sql`,
            },
          ],
        },
        practicalTips: [
          'Di pgAdmin 4 atau DBeaver, buat koneksi baru ke Host `localhost`, Port `5432`, Database `tokokarsa_dev`, User `tokokarsa`, lalu blok satu laporan dan tekan tombol Run (F5 di pgAdmin 4 / Ctrl+Enter di DBeaver).',
          'Perhatikan Laporan 16 menampilkan `GUL-01` (belum pernah terjual) dan Laporan 20 menampilkan `INV-2026-001` `KPI-01` dengan `sold_price = 45000` vs `current_catalog_price = 48000`.',
        ],
        verification:
          'Seluruh 20 query selesai berjalan tanpa error; Laporan 13 menampilkan `4` transaksi dengan total omzet `407000`, Laporan 16 menemukan `GUL-01`, dan Laporan 20 membuktikan snapshot `45000` vs `48000`.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'psql.exe : The term \'psql.exe\' is not recognized as the name of a cmdlet',
        cause: 'Folder instalasi PostgreSQL `bin` belum terdaftar di Environment Variable `PATH` Windows.',
        fix: 'Tambahkan `C:\\Program Files\\PostgreSQL\\16\\bin` ke System PATH lalu buka ulang terminal, atau panggil lengkap `& "C:\\Program Files\\PostgreSQL\\16\\bin\\psql.exe" ...`.',
      },
      {
        errorSignature: 'ERROR: syntax error at or near "\\xFF\\xFE" atau karakter aneh di awal schema.sql',
        cause: 'File `.sql` dibuat dengan perintah `echo ... > schema.sql` di PowerShell 5.1 yang otomatis menyimpan format UTF-16 LE BOM.',
        fix: 'Hapus file tersebut lalu buat ulang langsung dari VS Code (pastikan pojok kanan bawah VS Code tertulis `UTF-8`, bukan `UTF-16 LE`).',
      },
      {
        errorSignature: 'ERROR: aggregate functions are not allowed in WHERE',
        cause: 'Menaruh fungsi `SUM()`, `COUNT()`, atau `AVG()` di dalam klausa `WHERE`.',
        fix: 'Pindahkan syarat agregasi ke dalam klausa `HAVING` setelah `GROUP BY`.',
      },
    ],
  },

  // ============================================================================
  // FASE 15 — DATABASE LANJUTAN (MIGRASI, CTE, SEARCH, INDEX, ACID & BACKUP)
  // ============================================================================
  15: {
    title: 'Proyek Mini: Database Produksi TokoKarsa (Migrasi, Trigger Audit, Pencarian, ACID & Backup -f)',
    subtitle:
      'Memperluas folder `belajar-web/database-tokokarsa/` dengan 3 file migrasi berurutan, seed idempoten, laporan CTE + Window Function, VIEW, UPSERT, TRIGGER audit stok, pencarian `pg_trgm` & Full-Text Search, `EXPLAIN (ANALYZE, BUFFERS)`, simulasi locking `FOR UPDATE` 2 jendela, serta backup/restore aman memakai flag `-f` (bebas bug UTF-16 LE BOM PowerShell 5.1).',
    projectFolderStatus:
      'Tahap 15 · Folder `belajar-web/database-tokokarsa/` (SQL murni UTF-8, dijalankan langsung di PostgreSQL 16)',
    folderTree: `belajar-web/database-tokokarsa/
├── migrations/
│   ├── 001_core_schema.sql           # schema_migrations + 5 tabel inti F14 (tanpa DROP TABLE)
│   ├── 002_stock_audit_trigger.sql   # stock_audit_logs + fungsi & trigger audit stok
│   └── 003_search_and_indexes.sql    # ekstensi pg_trgm, B-Tree FK/Partial & GIN index
├── seed/
│   └── 001_seed_tokokarsa.sql        # Data awal KPI-01, TEH-01, ROT-01, SUS-01, GUL-01, OLD-01
├── queries/
│   ├── 01_analytics_upsert_trigger.sql
│   └── 02_search_explain_acid.sql
└── backups/                          # Hasil pg_dump -f (.sql & .dump)`,
    architectureOverview: {
      whatWeBuild:
        'Database PostgreSQL 16 TokoKarsa yang siap bertumbuh aman: perubahan tabel lewat migrasi bernomor urut, pencatatan audit otomatis via trigger, pencarian cepat tahan typo, transaksi checkout ACID ber-row-lock, serta cadangan teruji.',
      whyItMatters:
        'Inilah standar ketahanan data backend profesional sebelum database dihubungkan ke aplikasi penuh pada fase berikutnya.',
      flowSummary:
        'migrations/001..003.sql ──▶ seed/001_seed_tokokarsa.sql ──▶ queries/01..02.sql (CTE, Trigger, GIN, ACID) ──▶ pg_dump -f / pg_restore',
      components: [
        {
          component: 'migrations/ + schema_migrations',
          purpose: 'Evolusi tabel bertahap tanpa menghapus data transaksi pelanggan.',
        },
        {
          component: 'stock_audit_logs + TRIGGER',
          purpose: 'Buku besar audit stok otomatis setiap kali kolom `stock` berubah.',
        },
        {
          component: 'pg_dump -f & pg_restore',
          purpose: 'Cadangan Plain SQL & Custom `-Fc` bebas jebakan UTF-16 LE BOM PowerShell 5.1 dan teruji pada `tokokarsa_restore`.',
        },
      ],
    },
    prerequisites: [
      'PostgreSQL 16 berjalan di `localhost:5432` dengan user `tokokarsa` dan database `tokokarsa_dev` (dari F14)',
      'VS Code terpasang untuk membuat seluruh file `.sql` dalam encoding UTF-8 murni',
    ],
    steps: [
      {
        id: 'f15-lab-1',
        title: 'Siapkan Migrasi Berurutan (001–003) & Seed Idempoten',
        goal: 'Membuat 3 file migrasi SQL berurutan plus 1 file seed idempoten (UTF-8 lewat VS Code) dan menerapkannya ke `tokokarsa_dev` memakai `psql.exe -f`.',
        whyArchitecturally:
          'Setiap file migrasi dijalankan berurutan dan dicatat ke `schema_migrations`, sehingga database dapat diperbarui berulang kali tanpa merusak data transaksi yang sudah ada.',
        fileSnippets: [
          {
            filePath: 'belajar-web/database-tokokarsa/migrations/001_core_schema.sql',
            language: 'sql',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat folder `migrations/`, lalu buat file `001_core_schema.sql` langsung di VS Code (UTF-8 murni, jangan pakai `echo ... >`).',
            code: `CREATE TABLE IF NOT EXISTS schema_migrations (
  filename TEXT PRIMARY KEY,
  applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS categories (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS suppliers (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  phone TEXT NOT NULL,
  city TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  sku TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  price BIGINT NOT NULL CHECK (price >= 0),
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  category_id BIGINT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  supplier_id BIGINT REFERENCES suppliers(id) ON DELETE SET NULL,
  deleted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS transactions (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  invoice_number TEXT NOT NULL UNIQUE,
  cashier_name TEXT NOT NULL,
  payment_method TEXT NOT NULL CHECK (payment_method IN ('CASH', 'QRIS', 'DEBIT')),
  total_amount BIGINT NOT NULL CHECK (total_amount >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS transaction_items (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  transaction_id BIGINT NOT NULL REFERENCES transactions(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  qty INTEGER NOT NULL CHECK (qty > 0),
  unit_price BIGINT NOT NULL CHECK (unit_price >= 0),
  UNIQUE (transaction_id, product_id)
);

INSERT INTO schema_migrations (filename)
VALUES ('001_core_schema.sql')
ON CONFLICT (filename) DO NOTHING;
`,
          },
          {
            filePath: 'belajar-web/database-tokokarsa/migrations/002_stock_audit_trigger.sql',
            language: 'sql',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file `002_stock_audit_trigger.sql` di dalam `migrations/` (UTF-8 murni lewat VS Code).',
            code: `CREATE TABLE IF NOT EXISTS stock_audit_logs (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  old_stock INTEGER NOT NULL,
  new_stock INTEGER NOT NULL,
  delta_stock INTEGER NOT NULL,
  reason TEXT NOT NULL DEFAULT 'UPDATE',
  changed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE OR REPLACE FUNCTION log_stock_change()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.stock IS DISTINCT FROM OLD.stock THEN
    INSERT INTO stock_audit_logs (product_id, old_stock, new_stock, delta_stock)
    VALUES (NEW.id, OLD.stock, NEW.stock, NEW.stock - OLD.stock);
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_audit_product_stock ON products;
CREATE TRIGGER trg_audit_product_stock
AFTER UPDATE OF stock ON products
FOR EACH ROW
EXECUTE FUNCTION log_stock_change();

INSERT INTO schema_migrations (filename)
VALUES ('002_stock_audit_trigger.sql')
ON CONFLICT (filename) DO NOTHING;
`,
          },
          {
            filePath: 'belajar-web/database-tokokarsa/migrations/003_search_and_indexes.sql',
            language: 'sql',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file `003_search_and_indexes.sql` di dalam `migrations/` (UTF-8 murni lewat VS Code).',
            code: `CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE INDEX IF NOT EXISTS idx_products_active_category
  ON products (category_id)
  WHERE deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_products_active_stock
  ON products (stock)
  WHERE deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_transaction_items_product_id
  ON transaction_items (product_id);

CREATE INDEX IF NOT EXISTS idx_transactions_created_at
  ON transactions (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_products_name_trgm
  ON products USING GIN (name gin_trgm_ops);

CREATE INDEX IF NOT EXISTS idx_products_name_fts
  ON products USING GIN (to_tsvector('indonesian', name));

INSERT INTO schema_migrations (filename)
VALUES ('003_search_and_indexes.sql')
ON CONFLICT (filename) DO NOTHING;
`,
          },
          {
            filePath: 'belajar-web/database-tokokarsa/seed/001_seed_tokokarsa.sql',
            language: 'sql',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat folder `seed/` lalu simpan `001_seed_tokokarsa.sql` (UTF-8 murni). Seluruh `INSERT` aman diulang berkali-kali.',
            code: `INSERT INTO categories (name)
VALUES ('Minuman'), ('Makanan'), ('Pemanis')
ON CONFLICT (name) DO NOTHING;

INSERT INTO suppliers (name, phone, city)
VALUES ('PT Kopi Nusantara', '0812-1111-2222', 'Bandung'),
       ('CV Pangan Sehat', '0813-3333-4444', 'Jakarta')
ON CONFLICT (name) DO NOTHING;

INSERT INTO products (sku, name, price, stock, category_id, supplier_id, deleted_at)
VALUES ('KPI-01', 'Kopi Arabika 250g', 48000, 12, (SELECT id FROM categories WHERE name = 'Minuman'), (SELECT id FROM suppliers WHERE name = 'PT Kopi Nusantara'), NULL),
       ('TEH-01', 'Teh Hijau 100g', 22000, 20, (SELECT id FROM categories WHERE name = 'Minuman'), (SELECT id FROM suppliers WHERE name = 'PT Kopi Nusantara'), NULL),
       ('ROT-01', 'Roti Gandum', 18000, 15, (SELECT id FROM categories WHERE name = 'Makanan'), (SELECT id FROM suppliers WHERE name = 'CV Pangan Sehat'), NULL),
       ('SUS-01', 'Susu Oat 1L', 35000, 8, (SELECT id FROM categories WHERE name = 'Minuman'), (SELECT id FROM suppliers WHERE name = 'CV Pangan Sehat'), NULL),
       ('GUL-01', 'Gula Aren 500g', 25000, 10, (SELECT id FROM categories WHERE name = 'Pemanis'), (SELECT id FROM suppliers WHERE name = 'CV Pangan Sehat'), NULL),
       ('OLD-01', 'Biskuit Musiman', 12000, 0, (SELECT id FROM categories WHERE name = 'Makanan'), (SELECT id FROM suppliers WHERE name = 'CV Pangan Sehat'), '2026-12-01 09:00:00+07')
ON CONFLICT (sku) DO NOTHING;

INSERT INTO transactions (invoice_number, cashier_name, payment_method, total_amount, created_at)
VALUES ('INV-2026-001', 'Budi', 'QRIS', 108000, '2026-12-21 09:15:00+07'),
       ('INV-2026-002', 'Sari', 'CASH', 101000, '2026-12-22 14:30:00+07'),
       ('INV-2026-003', 'Budi', 'DEBIT', 84000, '2026-12-23 11:05:00+07'),
       ('INV-2026-004', 'Sari', 'QRIS', 114000, '2026-12-24 16:45:00+07')
ON CONFLICT (invoice_number) DO NOTHING;

INSERT INTO transaction_items (transaction_id, product_id, qty, unit_price)
SELECT t.id, p.id, v.qty, v.unit_price
FROM (VALUES
  ('INV-2026-001', 'KPI-01', 2, 45000::BIGINT),
  ('INV-2026-001', 'ROT-01', 1, 18000::BIGINT),
  ('INV-2026-002', 'TEH-01', 3, 22000::BIGINT),
  ('INV-2026-002', 'SUS-01', 1, 35000::BIGINT),
  ('INV-2026-003', 'KPI-01', 1, 48000::BIGINT),
  ('INV-2026-003', 'ROT-01', 2, 18000::BIGINT),
  ('INV-2026-004', 'TEH-01', 2, 22000::BIGINT),
  ('INV-2026-004', 'SUS-01', 2, 35000::BIGINT)
) AS v(invoice_number, sku, qty, unit_price)
INNER JOIN transactions t ON t.invoice_number = v.invoice_number
INNER JOIN products p ON p.sku = v.sku
ON CONFLICT (transaction_id, product_id) DO NOTHING;
`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell 5.1) — Buat Folder Sub & Jalankan Migrasi Berurutan',
            shellType: 'powershell',
            command: `cd belajar-web\\database-tokokarsa
mkdir migrations, seed, queries, backups -Force
psql.exe -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f migrations\\001_core_schema.sql
psql.exe -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f migrations\\002_stock_audit_trigger.sql
psql.exe -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f migrations\\003_search_and_indexes.sql
psql.exe -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f seed\\001_seed_tokokarsa.sql`,
            warningNote:
              'Jangan pakai `&&` di PowerShell 5.1. Jika `psql.exe` tidak dikenali, pastikan folder `C:\\Program Files\\PostgreSQL\\16\\bin` sudah ada di Environment Variable PATH Windows.',
          },
        ],
        alternativeTrack: {
          primaryLabel: 'Windows (PowerShell)',
          secondaryLabel: 'macOS / Linux',
          secondaryTerminalBlocks: [
            {
              label: 'Blok 1 (Bash/Zsh) — Buat Folder & Jalankan Migrasi Berurutan',
              shellType: 'bash',
              command: `cd belajar-web/database-tokokarsa
mkdir -p migrations seed queries backups
psql -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f migrations/001_core_schema.sql
psql -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f migrations/002_stock_audit_trigger.sql
psql -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f migrations/003_search_and_indexes.sql
psql -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f seed/001_seed_tokokarsa.sql`,
            },
          ],
        },
        verification:
          'Query `SELECT filename, applied_at FROM schema_migrations ORDER BY filename;` menampilkan 3 file migrasi (`001`–`003`), dan menjalankan ulang `seed/001_seed_tokokarsa.sql` tidak menimbulkan error.',
      },
      {
        id: 'f15-lab-2',
        title: 'Uji CTE, Window Function, VIEW, UPSERT & TRIGGER Audit Stok',
        goal: 'Menjalankan laporan peringkat produk terlaris, membuat `v_active_products`, melakukan restock `KPI-01` via `UPSERT`, lalu membuktikan `stock_audit_logs` terisi otomatis oleh trigger.',
        whyArchitecturally:
          'Pengujian langsung membuktikan perubahan stok selalu meninggalkan jejak audit dan laporan omzet tetap memakai snapshot `unit_price`.',
        fileSnippets: [
          {
            filePath: 'belajar-web/database-tokokarsa/queries/01_analytics_upsert_trigger.sql',
            language: 'sql',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file `queries/01_analytics_upsert_trigger.sql` langsung di VS Code (UTF-8 murni).',
            code: `-- 1. CTE + Window Function Ranking Produk Terlaris
WITH product_sales AS (
  SELECT ti.product_id,
         SUM(ti.qty) AS total_qty,
         SUM(ti.qty * ti.unit_price) AS total_revenue
  FROM transaction_items ti
  GROUP BY ti.product_id
)
SELECT c.name AS category_name,
       p.sku,
       ps.total_qty,
       ps.total_revenue,
       ROW_NUMBER() OVER (ORDER BY ps.total_revenue DESC, p.sku ASC) AS overall_rank,
       RANK() OVER (PARTITION BY c.name ORDER BY ps.total_revenue DESC) AS category_rank
FROM product_sales ps
INNER JOIN products p ON p.id = ps.product_id
INNER JOIN categories c ON c.id = p.category_id
ORDER BY overall_rank ASC;

-- 2. VIEW produk aktif (menyaring arsip soft delete)
CREATE OR REPLACE VIEW v_active_products AS
SELECT sku, name, price, stock
FROM products
WHERE deleted_at IS NULL;

SELECT sku, name, price, stock
FROM v_active_products
ORDER BY sku ASC;

-- 3. UPSERT restock KPI-01 (tambah +5 unit)
INSERT INTO products (sku, name, price, stock, category_id)
VALUES ('KPI-01', 'Kopi Arabika 250g', 50000, 5, (SELECT id FROM categories WHERE name = 'Minuman'))
ON CONFLICT (sku) DO UPDATE
SET price = EXCLUDED.price,
    stock = products.stock + EXCLUDED.stock;

-- 4. Cek jejak audit otomatis dari TRIGGER
SELECT p.sku, l.old_stock, l.new_stock, l.delta_stock, l.changed_at
FROM stock_audit_logs l
INNER JOIN products p ON p.id = l.product_id
ORDER BY l.id DESC
LIMIT 5;
`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell 5.1) — Jalankan Analitik, VIEW, UPSERT & Cek Audit',
            shellType: 'powershell',
            command: `psql.exe -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f queries\\01_analytics_upsert_trigger.sql`,
          },
        ],
        alternativeTrack: {
          primaryLabel: 'Windows (PowerShell)',
          secondaryLabel: 'macOS / Linux',
          secondaryTerminalBlocks: [
            {
              label: 'Blok 1 (Bash/Zsh) — Jalankan Analitik, VIEW, UPSERT & Cek Audit',
              shellType: 'bash',
              command: `psql -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f queries/01_analytics_upsert_trigger.sql`,
            },
          ],
        },
        verification:
          '`KPI-01` muncul peringkat #1 (`138000`), `v_active_products` menyaring `OLD-01`, stok `KPI-01` naik +5, dan tabel `stock_audit_logs` otomatis mencatat baris `delta_stock = 5`.',
      },
      {
        id: 'f15-lab-3',
        title: 'Uji Pencarian pg_trgm/FTS, EXPLAIN ANALYZE & Transaksi ACID FOR UPDATE',
        goal: 'Membandingkan pencarian tahan salah ketik `kopy`, Full-Text Search, rencana eksekusi `EXPLAIN (ANALYZE, BUFFERS)`, serta transaksi `BEGIN`/`FOR UPDATE`/`ROLLBACK`/`COMMIT`.',
        whyArchitecturally:
          'Melihat langsung hasil `ROLLBACK` dan `EXPLAIN ANALYZE` memastikan kamu paham bahwa performa serta keamanan konkurensi bukan sekadar teori.',
        fileSnippets: [
          {
            filePath: 'belajar-web/database-tokokarsa/queries/02_search_explain_acid.sql',
            language: 'sql',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file `queries/02_search_explain_acid.sql` langsung di VS Code (UTF-8 murni).',
            code: `-- 1a. Pencarian 1 kata tahan salah ketik ('kopy') dengan word_similarity()
-- Catatan PG 16 nyata: similarity('Kopi Arabika 250g', 'kopy') = 3/20 = 0.15 (0 baris!),
-- sedangkan word_similarity('kopy', 'Kopi Arabika 250g') = 3/7 ≈ 0.43 (>= 0.3).
SELECT sku, name, word_similarity('kopy', name) AS score
FROM products
WHERE deleted_at IS NULL
  AND word_similarity('kopy', name) >= 0.3
ORDER BY score DESC;

-- 1b. Operator % agar index GIN (gin_trgm_ops) benar-benar terpakai (skor 11/20 = 0.55)
SELECT sku, name, similarity(name, 'kopy arabika') AS score
FROM products
WHERE deleted_at IS NULL
  AND name % 'kopy arabika'
ORDER BY score DESC;

-- 2. Full-Text Search urutan kata bebas ('indonesian' bawaan PG 12+; 'simple' tanpa stemming)
SELECT sku, name
FROM products
WHERE deleted_at IS NULL
  AND to_tsvector('indonesian', name) @@ plainto_tsquery('indonesian', 'arabika kopi')
ORDER BY sku ASC;

-- 3. EXPLAIN ANALYZE rentang tanggal SARGable
-- Catatan: pada tabel contoh kecil (4 baris), PostgreSQL sering tetap memilih Seq Scan
-- karena seluruh baris muat dalam 1 halaman disk (8 KB) dan lebih cepat daripada membaca index.
EXPLAIN (ANALYZE, BUFFERS)
SELECT invoice_number, total_amount
FROM transactions
WHERE created_at >= '2026-12-23 00:00:00+07'
  AND created_at < '2026-12-24 00:00:00+07'
ORDER BY created_at DESC;

-- 4. Batch anti N+1 (1 query untuk 3 transaksi)
SELECT transaction_id, product_id, qty, unit_price
FROM transaction_items
WHERE transaction_id IN (1, 2, 3)
ORDER BY transaction_id ASC, product_id ASC;

-- 5. Simulasi transaksi ACID anti-deadlock (diakhiri ROLLBACK agar aman diulang)
BEGIN;
  SELECT id, sku, stock
  FROM products
  WHERE sku IN ('KPI-01', 'ROT-01')
  ORDER BY sku ASC
  FOR UPDATE;

  UPDATE products
  SET stock = stock - 1
  WHERE sku = 'ROT-01' AND stock >= 1;
ROLLBACK;

SELECT sku, stock FROM products WHERE sku = 'ROT-01';
`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell 5.1) — Jalankan Pencarian, EXPLAIN & Demo ROLLBACK',
            shellType: 'powershell',
            command: `psql.exe -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f queries\\02_search_explain_acid.sql`,
          },
        ],
        alternativeTrack: {
          primaryLabel: 'Windows (PowerShell)',
          secondaryLabel: 'macOS / Linux',
          secondaryTerminalBlocks: [
            {
              label: 'Blok 1 (Bash/Zsh) — Jalankan Pencarian, EXPLAIN & Demo ROLLBACK',
              shellType: 'bash',
              command: `psql -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f queries/02_search_explain_acid.sql`,
            },
          ],
        },
        practicalTips: [
          'Pada tabel contoh kecil (hanya 4 baris di `transactions`), output `EXPLAIN (ANALYZE, BUFFERS)` di PostgreSQL asli sering tetap menampilkan `Seq Scan`. Itu normal—membaca 1 halaman disk lebih murah daripada melompat ke index; `Index Scan` baru menonjol saat data mencapai ribuan–ratusan ribu baris.',
          'Ingin melihat `FOR UPDATE` menahan kasir kedua secara nyata? Buka 2 jendela PowerShell yang sama-sama masuk `psql.exe`: di Jendela 1 jalankan `BEGIN; SELECT stock FROM products WHERE sku = \'ROT-01\' FOR UPDATE;`, lalu di Jendela 2 jalankan perintah yang sama—Jendela 2 akan berhenti menunggu sampai Jendela 1 mengetik `COMMIT;` atau `ROLLBACK;`.',
        ],
        verification:
          'Pencarian `kopy` dan `arabika kopi` sama-sama menemukan `KPI-01`, `EXPLAIN (ANALYZE, BUFFERS)` mencetak rencana eksekusi + `Execution Time`, dan stok `ROT-01` tetap `15` sesudah `ROLLBACK`.',
      },
      {
        id: 'f15-lab-4',
        title: 'Backup Aman (pg_dump -f / -Fc) & Uji Restore ke tokokarsa_restore',
        goal: 'Mencadangkan `tokokarsa_dev` dalam format Plain SQL (`-f`) dan Custom (`-Fc -f`), lalu menguji pemulihan ke database terpisah `tokokarsa_restore` dengan `pg_restore.exe`.',
        whyArchitecturally:
          'Backup hanya dianggap valid setelah berhasil di-restore ke database baru dan jumlah barisnya terbukti cocok.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell 5.1) — Backup Plain SQL & Custom (-Fc) Memakai Flag -f',
            shellType: 'powershell',
            command: `pg_dump.exe -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f backups\\tokokarsa_plain.sql
pg_dump.exe -U tokokarsa -h localhost -p 5432 -Fc -d tokokarsa_dev -f backups\\tokokarsa_custom.dump
Get-ChildItem backups`,
            warningNote:
              'DILARANG menulis `pg_dump.exe ... > backups\\tokokarsa_plain.sql` di Windows PowerShell 5.1! Operator `>` otomatis menghasilkan encoding UTF-16 LE BOM yang gagal dibaca saat restore. Selalu gunakan flag resmi `-f`.',
          },
          {
            label: 'Blok 2 (PowerShell 5.1) — Buat Database Uji & Pulihkan dengan pg_restore.exe',
            shellType: 'powershell',
            command: `psql.exe -U postgres -h localhost -p 5432 -c "CREATE DATABASE tokokarsa_restore OWNER tokokarsa;"
pg_restore.exe -U tokokarsa -h localhost -p 5432 -d tokokarsa_restore backups\\tokokarsa_custom.dump
psql.exe -U tokokarsa -h localhost -p 5432 -d tokokarsa_restore -c "SELECT COUNT(*) AS products_count FROM products; SELECT COUNT(*) AS tx_count FROM transactions;"`,
            warningNote:
              'Selalu pulihkan file backup ke database uji terpisah (`tokokarsa_restore`), jangan langsung menimpa `tokokarsa_dev`. Jika mengulang restore ke `tokokarsa_restore` yang sudah terisi, tambahkan opsi `--clean --if-exists` pada `pg_restore.exe`. Jika `pg_dump.exe` atau `pg_restore.exe` belum dikenali, tambahkan `C:\\Program Files\\PostgreSQL\\16\\bin` ke PATH Windows.',
          },
        ],
        alternativeTrack: {
          primaryLabel: 'Windows (PowerShell)',
          secondaryLabel: 'macOS / Linux',
          secondaryTerminalBlocks: [
            {
              label: 'Blok 1 (Bash/Zsh) — Backup Plain SQL & Custom (-Fc) Memakai Flag -f',
              shellType: 'bash',
              command: `pg_dump -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f backups/tokokarsa_plain.sql
pg_dump -U tokokarsa -h localhost -p 5432 -Fc -d tokokarsa_dev -f backups/tokokarsa_custom.dump
ls -lh backups`,
            },
            {
              label: 'Blok 2 (Bash/Zsh) — Buat Database Uji & Pulihkan dengan pg_restore',
              shellType: 'bash',
              command: `psql -U postgres -h localhost -p 5432 -c "CREATE DATABASE tokokarsa_restore OWNER tokokarsa;"
pg_restore -U tokokarsa -h localhost -p 5432 -d tokokarsa_restore backups/tokokarsa_custom.dump
psql -U tokokarsa -h localhost -p 5432 -d tokokarsa_restore -c "SELECT COUNT(*) AS products_count FROM products; SELECT COUNT(*) AS tx_count FROM transactions;"`,
            },
          ],
        },
        verification:
          'Folder `backups/` berisi `tokokarsa_plain.sql` dan `tokokarsa_custom.dump`, dan database `tokokarsa_restore` menampilkan `products_count = 6` serta `tx_count = 4`.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'ERROR: operator class "gin_trgm_ops" does not exist',
        cause: 'Ekstensi `pg_trgm` belum diaktifkan sebelum membuat index GIN trigram.',
        fix: 'Pastikan perintah `CREATE EXTENSION IF NOT EXISTS pg_trgm;` di `003_search_and_indexes.sql` sudah dijalankan.',
      },
      {
        errorSignature: 'ERROR: syntax error at or near "\\xFF\\xFE" saat restore backup SQL',
        cause: 'File backup dibuat memakai operator redirection `>` di PowerShell 5.1 sehingga berformat UTF-16 LE BOM.',
        fix: 'Hapus file tersebut dan ulangi backup memakai flag resmi `pg_dump.exe ... -f backups\\tokokarsa_plain.sql`.',
      },
      {
        errorSignature: 'ERROR: deadlock detected',
        cause: 'Dua sesi psql mengunci `KPI-01` dan `ROT-01` dalam urutan terbalik.',
        fix: 'Pastikan kedua sesi selalu menulis `ORDER BY sku ASC FOR UPDATE`.',
      },
    ],
  },

  // ============================================================================
  // FASE 06 — AUTENTIKASI BCRYPT + COOKIE HTTPONLY, RBAC & UI LOGIN REACT
  // ============================================================================
  17: {
    title: 'Pasang Autentikasi Cookie HttpOnly, Otorisasi RBAC & Form Login Kasir/Owner di React',
    subtitle:
      'Kita mengamankan sistem dari ujung ke ujung: membuat tabel users & sessions, skrip seed akun uji Kasir & Owner dengan bcrypt, middleware requireAuth + requireRole di Express, SERTA komponen Form Login nyata di React agar pembayaran di browser tetap berfungsi mulus!',
    projectFolderStatus:
      'Tahap 06 · Login Pegawai Aktif End-to-End (Cookie HttpOnly pos_sid + RBAC CASHIER/OWNER + UI Login)',
    folderTree: `tokokarsa-pos/
├── server/
│   ├── db/migrations/
│   │   └── 002_auth_users.sql      # Tabel users, sessions & kolom cashier_user_id
│   └── src/
│       ├── seed.ts                 # Pembuat akun uji Kasir & Owner (bcrypt cost 12)
│       ├── middleware/auth.ts      # requireAuth & requireRole
│       ├── routes/authRoutes.ts    # POST /login, GET /me, POST /logout
│       ├── routes/posRoutes.ts     # POST /orders dikunci requireAuth
│       ├── services/checkoutService.ts
│       └── index.ts                # Memasang cookieParser() + /api/auth
└── client/src/
    ├── types/pos.ts                # Ditambah tipe UserRole & AuthUser
    ├── components/LoginPanel.tsx   # Bar form login & info sesi pegawai di header
    └── App.tsx                     # Memulihkan sesi /api/auth/me & alur login/logout`,
    prerequisites: ['Fase 05 selesai (migrasi `001_init_pos.sql` sudah terpasang di PostgreSQL)'],
    steps: [
      {
        id: 'f17-lab-1',
        title:
          'Instal bcryptjs & cookie-parser, Tambah Migrasi 002_auth_users.sql, & Jalankan seed.ts',
        goal: 'Menambahkan tabel users dan sessions ke PostgreSQL lewat skrip migrasi dinamis kita, lalu menanam 2 akun resmi siap pakai: Kasir (kasir@tokokarsa.id) dan Owner (owner@tokokarsa.id).',
        whyArchitecturally:
          'Password digiling satu-arah memakai bcrypt dengan cost factor 12 sehingga teks password asli tidak pernah tersimpan di tabel database.',
        terminalBlocks: [
          {
            label:
              'Blok 1 (Tab Terminal 3 — Masuk ke tokokarsa-pos/server) — Instal Paket Keamanan',
            shellType: 'powershell',
            command: `cd server
npm install bcryptjs@^2.4.3 cookie-parser@^1.4.7
npm install -D @types/bcryptjs@^2.4.6 @types/cookie-parser@^1.4.8`,
          },
          {
            label:
              'Blok 2 (Tab Terminal 3 di tokokarsa-pos/server) — Jalankan SETELAH Menyimpan 2 File di Bawah!',
            shellType: 'powershell',
            command: `npm run db:migrate
npm run db:seed`,
          },
        ],
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/server/db/migrations/002_auth_users.sql',
            language: 'sql',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Simpan file migrasi kedua ini di dalam tokokarsa-pos/server/db/migrations/.',
            code: `CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('CASHIER', 'OWNER')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS cashier_user_id INTEGER REFERENCES users(id) ON DELETE RESTRICT;`,
          },
          {
            filePath: 'tokokarsa-pos/server/src/seed.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat skrip penanam akun uji di tokokarsa-pos/server/src/seed.ts dengan isi lengkap berikut.',
            code: `import bcrypt from 'bcryptjs';
import { pool } from './db';

async function seedUsers(): Promise<void> {
  const cashierHash = await bcrypt.hash('kasir12345', 12);
  const ownerHash = await bcrypt.hash('owner12345', 12);

  await pool.query(
    \`INSERT INTO users (name, email, password_hash, role)
     VALUES
       ('Sinta (Kasir Utama)', 'kasir@tokokarsa.id', $1, 'CASHIER'),
       ('Budi (Pemilik Toko)', 'owner@tokokarsa.id', $2, 'OWNER')
     ON CONFLICT (email) DO UPDATE
       SET name = EXCLUDED.name,
           password_hash = EXCLUDED.password_hash,
           role = EXCLUDED.role\`,
    [cashierHash, ownerHash]
  );

  console.log('[SEED_OK] Akun uji berhasil disiapkan:');
  console.log('  1. Kasir -> kasir@tokokarsa.id  | password: kasir12345');
  console.log('  2. Owner -> owner@tokokarsa.id  | password: owner12345');
  await pool.end();
}

seedUsers().catch((err: unknown) => {
  console.error('[SEED_FAILED]', err);
  process.exit(1);
});`,
          },
        ],
        verification:
          '`npm run db:migrate` mencetak `[SKIP] 001_init_pos.sql` dan `[MIGRATED] 002_auth_users.sql`, lalu `npm run db:seed` mencetak `[SEED_OK]` beserta daftar 2 akun uji.',
      },
      {
        id: 'f17-lab-2',
        title:
          'Buat Middleware requireAuth & requireRole (auth.ts) serta Endpoint Sesi (authRoutes.ts)',
        goal: 'Membangun verifikator sesi Cookie HttpOnly di server, pembatas peran RBAC, serta endpoint POST /api/auth/login (dilengkapi pembatas percobaan login), GET /api/auth/me, dan POST /api/auth/logout.',
        whyArchitecturally:
          'Tiket sesi pos_sid dikirim dalam Cookie bersegel HttpOnly + SameSite=Lax sehingga browser otomatis melampirkannya ke API, namun kode JavaScript berbahaya (XSS) mustahil membacanya lewat document.cookie.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/server/src/middleware/auth.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file auth.ts di dalam tokokarsa-pos/server/src/middleware/.',
            code: `import type { NextFunction, Request, Response } from 'express';
import { pool } from '../db';
import { AppError } from '../errors/AppError';

export type UserRole = 'CASHIER' | 'OWNER';

export interface AuthenticatedUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

export async function requireAuth(
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> {
  const sid: unknown = req.cookies?.pos_sid;
  if (typeof sid !== 'string' || sid.length === 0) {
    throw new AppError(401, 'UNAUTHENTICATED', 'Silakan login terlebih dahulu.');
  }

  const result = await pool.query<AuthenticatedUser>(
    \`SELECT u.id, u.name, u.email, u.role
     FROM sessions s
     INNER JOIN users u ON u.id = s.user_id
     WHERE s.id = $1 AND s.expires_at > NOW()\`,
    [sid]
  );

  const user = result.rows[0];
  if (!user) {
    throw new AppError(
      401,
      'SESSION_EXPIRED',
      'Sesi login tidak valid atau sudah kedaluwarsa. Silakan login kembali.'
    );
  }

  req.user = user;
  next();
}

export function requireRole(...allowedRoles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      throw new AppError(401, 'UNAUTHENTICATED', 'Silakan login terlebih dahulu.');
    }
    if (!allowedRoles.includes(req.user.role)) {
      throw new AppError(
        403,
        'FORBIDDEN',
        \`Akses ditolak: fitur ini hanya untuk peran \${allowedRoles.join(' / ')}.\`
      );
    }
    next();
  };
}`,
          },
          {
            filePath: 'tokokarsa-pos/server/src/routes/authRoutes.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file authRoutes.ts di dalam tokokarsa-pos/server/src/routes/.',
            code: `import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { pool } from '../db';
import { AppError } from '../errors/AppError';
import { requireAuth, type UserRole } from '../middleware/auth';

export const authRouter = Router();

const DUMMY_BCRYPT_HASH =
  '$2a$12$CwTycUXWue0Thq9StjUM0uJ8p4K1aF0Y1x0pW6vF5mR9O0yS8mK2e';

const loginAttempts = new Map<string, { count: number; resetAt: number }>();

interface DbUserRow {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  role: UserRole;
}

authRouter.post('/login', async (req, res) => {
  const clientIp = req.ip ?? 'unknown';
  const now = Date.now();
  const attempt = loginAttempts.get(clientIp);
  if (attempt && now < attempt.resetAt && attempt.count >= 12) {
    throw new AppError(
      429,
      'TOO_MANY_ATTEMPTS',
      'Terlalu banyak percobaan login. Tunggu beberapa menit lagi.'
    );
  }

  const email =
    typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!email || !password) {
    throw new AppError(400, 'MISSING_CREDENTIALS', 'Email dan password wajib diisi.');
  }

  const userRes = await pool.query<DbUserRow>(
    'SELECT id, name, email, password_hash, role FROM users WHERE email = $1',
    [email]
  );
  const user = userRes.rows[0];

  const isPasswordValid = await bcrypt.compare(
    password,
    user ? user.password_hash : DUMMY_BCRYPT_HASH
  );

  if (!user || !isPasswordValid) {
    const nextCount = attempt && now < attempt.resetAt ? attempt.count + 1 : 1;
    loginAttempts.set(clientIp, {
      count: nextCount,
      resetAt: attempt && now < attempt.resetAt ? attempt.resetAt : now + 15 * 60 * 1000,
    });
    throw new AppError(401, 'INVALID_CREDENTIALS', 'Email atau password salah.');
  }

  loginAttempts.delete(clientIp);

  const sessionId = crypto.randomBytes(32).toString('hex');
  await pool.query(
    \`INSERT INTO sessions (id, user_id, expires_at)
     VALUES ($1, $2, NOW() + INTERVAL '8 hours')\`,
    [sessionId, user.id]
  );

  res.cookie('pos_sid', sessionId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 8 * 60 * 60 * 1000,
    path: '/',
  });

  res.status(200).json({
    data: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

authRouter.get('/me', requireAuth, (req, res) => {
  res.status(200).json({ data: req.user });
});

authRouter.post('/logout', async (req, res) => {
  const sid: unknown = req.cookies?.pos_sid;
  if (typeof sid === 'string' && sid.length > 0) {
    await pool.query('DELETE FROM sessions WHERE id = $1', [sid]);
  }
  res.clearCookie('pos_sid', { path: '/' });
  res.status(200).json({ data: { loggedOut: true } });
});`,
          },
        ],
        verification: 'File `auth.ts` dan `authRoutes.ts` tersimpan bersih.',
      },
      {
        id: 'f17-lab-3',
        title:
          'Kunci Endpoint Checkout dengan requireAuth & Perbarui Penuh checkoutService.ts, posRoutes.ts, dan index.ts',
        goal: 'Mencatat ID pegawai yang melayani transaksi pada kolom cashier_user_id, melindungi POST /api/orders dengan requireAuth + requireRole, dan mengaktifkan cookieParser() di server/src/index.ts.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/server/src/services/checkoutService.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi server/src/services/checkoutService.ts agar ikut mencatat cashierUserId pada tabel orders.',
            code: `import crypto from 'node:crypto';
import { pool } from '../db';
import { AppError } from '../errors/AppError';

export interface CheckoutItemInput {
  sku: string;
  qty: number;
}

export interface CheckoutReceiptResult {
  orderId: number;
  invoiceNumber: string;
  status: 'PENDING' | 'PAID';
  totalAmount: number;
  createdAt: string;
}

interface LockedProductRow {
  id: number;
  sku: string;
  name: string;
  price: number;
  stock: number;
}

export async function executePosCheckout(
  rawItems: readonly CheckoutItemInput[],
  paymentMethod: 'CASH' | 'QRIS' = 'CASH',
  cashierUserId: number | null = null
): Promise<CheckoutReceiptResult> {
  const mergedMap = new Map<string, number>();
  for (const item of rawItems) {
    const cleanSku = item.sku.trim().toUpperCase();
    mergedMap.set(cleanSku, (mergedMap.get(cleanSku) ?? 0) + item.qty);
  }

  const sortedItems = Array.from(mergedMap.entries())
    .map(([sku, qty]) => ({ sku, qty }))
    .sort((a, b) => a.sku.localeCompare(b.sku));

  const dbClient = await pool.connect();
  try {
    await dbClient.query('BEGIN');

    let subtotal = 0;
    const snapshots: Array<{ productId: number; qty: number; unitPrice: number }> = [];

    for (const item of sortedItems) {
      const productRes = await dbClient.query<LockedProductRow>(
        \`SELECT id, sku, name, price, stock
         FROM products
         WHERE sku = $1 AND is_active = TRUE
         FOR UPDATE\`,
        [item.sku]
      );

      const product = productRes.rows[0];
      if (!product) {
        throw new AppError(
          404,
          'SKU_NOT_FOUND',
          \`Produk dengan SKU \${item.sku} tidak ditemukan.\`
        );
      }

      if (product.stock < item.qty) {
        throw new AppError(
          409,
          'OUT_OF_STOCK',
          \`Stok \${product.name} tidak cukup (tersisa \${product.stock}, diminta \${item.qty}).\`
        );
      }

      await dbClient.query('UPDATE products SET stock = stock - $1 WHERE id = $2', [
        item.qty,
        product.id,
      ]);

      subtotal += product.price * item.qty;
      snapshots.push({
        productId: product.id,
        qty: item.qty,
        unitPrice: product.price,
      });
    }

    const taxAmount = Math.round(subtotal * 0.11);
    const totalAmount = subtotal + taxAmount;
    const initialStatus: 'PENDING' | 'PAID' =
      paymentMethod === 'QRIS' ? 'PENDING' : 'PAID';
    const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
    const invoiceNumber = \`INV-\${Date.now()}-\${suffix}\`;

    const orderRes = await dbClient.query<{ id: number; created_at: Date }>(
      \`INSERT INTO orders (invoice_number, status, total_amount, cashier_user_id)
       VALUES ($1, $2, $3, $4)
       RETURNING id, created_at\`,
      [invoiceNumber, initialStatus, totalAmount, cashierUserId]
    );

    const orderRow = orderRes.rows[0];

    for (const snap of snapshots) {
      await dbClient.query(
        \`INSERT INTO order_items (order_id, product_id, qty, unit_price)
         VALUES ($1, $2, $3, $4)\`,
        [orderRow.id, snap.productId, snap.qty, snap.unitPrice]
      );
    }

    await dbClient.query('COMMIT');

    return {
      orderId: orderRow.id,
      invoiceNumber,
      status: initialStatus,
      totalAmount,
      createdAt: new Date(orderRow.created_at).toISOString(),
    };
  } catch (err) {
    await dbClient.query('ROLLBACK');
    throw err;
  } finally {
    dbClient.release();
  }
}`,
          },
          {
            filePath: 'tokokarsa-pos/server/src/routes/posRoutes.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi server/src/routes/posRoutes.ts agar POST /orders dijaga oleh requireAuth dan requireRole.',
            code: `import { Router } from 'express';
import { pool } from '../db';
import { AppError } from '../errors/AppError';
import { requireAuth, requireRole } from '../middleware/auth';
import { executePosCheckout } from '../services/checkoutService';

export const posRouter = Router();

posRouter.get('/products', async (_req, res) => {
  const result = await pool.query(
    \`SELECT id, sku, name, price, stock
     FROM products
     WHERE is_active = TRUE
     ORDER BY id ASC\`
  );
  res.status(200).json({ data: result.rows });
});

posRouter.post(
  '/orders',
  requireAuth,
  requireRole('CASHIER', 'OWNER'),
  async (req, res) => {
    const rawItems: unknown = req.body?.items;
    if (!Array.isArray(rawItems) || rawItems.length === 0) {
      throw new AppError(400, 'EMPTY_ITEMS', 'Daftar item pesanan tidak boleh kosong.');
    }

    const cleanItems: Array<{ sku: string; qty: number }> = [];
    for (const raw of rawItems) {
      const sku = typeof raw?.sku === 'string' ? raw.sku.trim().toUpperCase() : '';
      const qty = typeof raw?.qty === 'number' ? raw.qty : Number.NaN;
      if (!sku || !Number.isInteger(qty) || qty <= 0) {
        throw new AppError(
          400,
          'INVALID_ITEM_PAYLOAD',
          'Setiap item wajib memiliki kode SKU teks dan qty bilangan bulat positif.'
        );
      }
      cleanItems.push({ sku, qty });
    }

    const paymentMethod = req.body?.paymentMethod === 'QRIS' ? 'QRIS' : 'CASH';
    const receipt = await executePosCheckout(
      cleanItems,
      paymentMethod,
      req.user?.id ?? null
    );
    res.status(201).json({ data: receipt });
  }
);`,
          },
          {
            filePath: 'tokokarsa-pos/server/src/index.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi server/src/index.ts agar cookieParser() dan rute /api/auth terdaftar resmi.',
            code: `import 'dotenv/config';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import { pool } from './db';
import { errorHandler } from './middleware/errorHandler';
import { authRouter } from './routes/authRoutes';
import { posRouter } from './routes/posRoutes';

const app = express();
const PORT = Number(process.env.PORT ?? 4000);
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN ?? 'http://localhost:3000';

app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(cookieParser());
app.use(express.json());

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({
      status: 'ok',
      service: 'tokokarsa-api',
      database: 'connected',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown database error';
    res.status(503).json({
      status: 'error',
      database: 'disconnected',
      detail: message,
    });
  }
});

app.use('/api/auth', authRouter);
app.use('/api', posRouter);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(\`[SERVER] Express siap di http://localhost:\${PORT}\`);
});`,
          },
        ],
        verification: 'Server Express di Tab Terminal 1 me-reload bersih tanpa error.',
      },
      {
        id: 'f17-lab-4',
        title:
          'Bangun Form Login Pegawai di React (LoginPanel.tsx, types/pos.ts & App.tsx)',
        goal: 'Menambahkan antarmuka Login/Logout pegawai di bagian kepala halaman kasir sehingga Anda bisa langsung masuk sebagai Kasir atau Owner dan memproses pembayaran di browser tanpa terhalang 401!',
        whyArchitecturally:
          'Saat halaman di-refresh (F5), App.tsx memanggil GET /api/auth/me; karena browser otomatis mengirim Cookie HttpOnly pos_sid, sesi pegawai langsung pulih tanpa pernah menyimpan token di localStorage.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/client/src/types/pos.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi client/src/types/pos.ts untuk menambahkan tipe UserRole dan AuthUser.',
            code: `export type UserRole = 'CASHIER' | 'OWNER';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

export interface Product {
  id: number;
  sku: string;
  name: string;
  price: number;
  stock: number;
}

export interface CartItem {
  productId: number;
  sku: string;
  name: string;
  unitPrice: number;
  qty: number;
}

export interface CartSummary {
  totalQty: number;
  subtotal: number;
  taxAmount: number;
  grandTotal: number;
}

export interface CreateOrderPayload {
  items: Array<{
    sku: string;
    qty: number;
  }>;
  paymentMethod?: 'CASH' | 'QRIS';
}

export interface OrderReceipt {
  orderId: number;
  invoiceNumber: string;
  status: 'PENDING' | 'PAID' | 'VOID';
  totalAmount: number;
  createdAt: string;
}`,
          },
          {
            filePath: 'tokokarsa-pos/client/src/components/LoginPanel.tsx',
            language: 'tsx',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat komponen LoginPanel.tsx di dalam tokokarsa-pos/client/src/components/.',
            code: `import { useState, type FormEvent } from 'react';
import type { AuthUser } from '../types/pos';

interface LoginPanelProps {
  currentUser: AuthUser | null;
  onLogin: (email: string, password: string) => Promise<void>;
  onLogout: () => Promise<void>;
}

export function LoginPanel({ currentUser, onLogin, onLogout }: LoginPanelProps) {
  const [email, setEmail] = useState('kasir@tokokarsa.id');
  const [password, setPassword] = useState('kasir12345');
  const [isBusy, setIsBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  if (currentUser) {
    return (
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs">
        <div>
          <span className="font-semibold text-slate-900">{currentUser.name}</span>
          <span className="ml-2 rounded bg-teal-100 px-2 py-0.5 font-mono text-[11px] font-bold text-teal-800">
            {currentUser.role}
          </span>
        </div>
        <button
          type="button"
          disabled={isBusy}
          onClick={async () => {
            setIsBusy(true);
            try {
              await onLogout();
            } finally {
              setIsBusy(false);
            }
          }}
          className="rounded-md border border-slate-300 px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-100"
        >
          Keluar
        </button>
      </div>
    );
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsBusy(true);
    setAuthError(null);
    try {
      await onLogin(email, password);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Gagal login.');
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <div className="space-y-1.5">
      <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2">
        <input
          type="email"
          aria-label="Email Pegawai"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email pegawai"
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
        />
        <input
          type="password"
          aria-label="Password Pegawai"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-32 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
        />
        <button
          type="submit"
          disabled={isBusy}
          className="rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-800 disabled:bg-slate-400"
        >
          {isBusy ? 'Masuk...' : 'Masuk Sesi'}
        </button>
        <button
          type="button"
          onClick={() => {
            setEmail('kasir@tokokarsa.id');
            setPassword('kasir12345');
          }}
          className="rounded border border-slate-300 bg-white px-2 py-1 font-mono text-[11px] text-slate-600 hover:bg-slate-100"
        >
          Isi Kasir
        </button>
        <button
          type="button"
          onClick={() => {
            setEmail('owner@tokokarsa.id');
            setPassword('owner12345');
          }}
          className="rounded border border-slate-300 bg-white px-2 py-1 font-mono text-[11px] text-slate-600 hover:bg-slate-100"
        >
          Isi Owner
        </button>
      </form>
      {authError && <p className="text-xs font-medium text-red-700">{authError}</p>}
    </div>
  );
}`,
          },
          {
            filePath: 'tokokarsa-pos/client/src/App.tsx',
            language: 'tsx',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi client/src/App.tsx agar menampilkan LoginPanel di header dan menghubungkan sesi autentikasi.',
            code: `import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { fetchJson } from './api/http';
import { LoginPanel } from './components/LoginPanel';
import { PosLayout } from './components/PosLayout';
import { useBarcodeShortcut } from './hooks/useBarcodeShortcut';
import type { AuthUser, CartItem, OrderReceipt, Product } from './types/pos';
import {
  addItemToCart,
  calculateCartSummary,
  formatRupiah,
  updateItemQty,
} from './utils/cartMath';

export default function App() {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [productsError, setProductsError] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  useBarcodeShortcut(searchInputRef);

  const loadProducts = useCallback(async () => {
    setIsLoadingProducts(true);
    setProductsError(null);
    try {
      const res = await fetchJson<{ data: Product[] }>('/api/products');
      setProducts(res.data);
    } catch (err) {
      setProductsError(
        err instanceof Error ? err.message : 'Gagal memuat katalog dari server.'
      );
    } finally {
      setIsLoadingProducts(false);
    }
  }, []);

  useEffect(() => {
    void loadProducts();
    fetchJson<{ data: AuthUser }>('/api/auth/me')
      .then((res) => setCurrentUser(res.data))
      .catch(() => setCurrentUser(null));
  }, [loadProducts]);

  const handleLogin = async (email: string, password: string) => {
    const res = await fetchJson<{ data: AuthUser }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setCurrentUser(res.data);
    setFeedback({
      type: 'success',
      text: \`Selamat bertugas, \${res.data.name} (\${res.data.role})!\`,
    });
  };

  const handleLogout = async () => {
    await fetchJson<{ data: { loggedOut: boolean } }>('/api/auth/logout', {
      method: 'POST',
    });
    setCurrentUser(null);
    setFeedback(null);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = normalizedQuery
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(normalizedQuery) ||
          p.sku.toLowerCase().includes(normalizedQuery)
      )
    : products;

  const summary = calculateCartSummary(cart);

  const handleAddProduct = (product: Product) => {
    setFeedback(null);
    setCart((prev) => addItemToCart(prev, product));
  };

  const handleChangeQty = (sku: string, nextQty: number) => {
    const product = products.find((p) => p.sku === sku);
    setCart((prev) => updateItemQty(prev, sku, nextQty, product?.stock));
  };

  const handleScanSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const raw = searchQuery.trim().toUpperCase();
    if (!raw) return;

    const exactProduct =
      products.find((p) => p.sku.toUpperCase() === raw) ??
      (filteredProducts.length === 1 ? filteredProducts[0] : undefined);

    if (!exactProduct) {
      setFeedback({
        type: 'error',
        text: \`SKU "\${raw}" tidak ditemukan di katalog.\`,
      });
      return;
    }

    handleAddProduct(exactProduct);
    setSearchQuery('');
  };

  const handleCheckout = async () => {
    if (cart.length === 0 || isSubmitting) return;
    if (!currentUser) {
      setFeedback({
        type: 'error',
        text: 'Silakan klik "Masuk Sesi" pada bar login di kanan atas sebelum memproses pembayaran.',
      });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetchJson<{ data: OrderReceipt }>('/api/orders', {
        method: 'POST',
        body: JSON.stringify({
          items: cart.map((item) => ({ sku: item.sku, qty: item.qty })),
        }),
      });
      setCart([]);
      await loadProducts();
      setFeedback({
        type: 'success',
        text: \`Nota \${res.data.invoiceNumber} berhasil dicatat oleh \${currentUser.name} (\${formatRupiah(res.data.totalAmount)})!\`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal memproses pesanan.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PosLayout
      products={filteredProducts}
      cart={cart}
      summary={summary}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      onScanSubmit={handleScanSubmit}
      onAddProduct={handleAddProduct}
      onChangeQty={handleChangeQty}
      onClearCart={() => setCart([])}
      onCheckout={handleCheckout}
      isLoadingProducts={isLoadingProducts}
      productsError={productsError}
      onRetryProducts={() => void loadProducts()}
      isSubmitting={isSubmitting}
      feedbackMessage={feedback}
      searchInputRef={searchInputRef}
      headerSlot={
        <LoginPanel
          currentUser={currentUser}
          onLogin={handleLogin}
          onLogout={handleLogout}
        />
      }
    />
  );
}`,
          },
        ],
        verification:
          'Buka `http://localhost:3000`: di pojok kanan atas muncul bar Login Pegawai. Klik **Masuk Sesi**, tambahkan produk, lalu klik **Bayar Sekarang**—transaksi berhasil `201 Created` atas nama `Sinta (Kasir Utama)`! Tekan `F5` (refresh halaman), sesi Sinta tetap bertahan otomatis.',
      },
      {
        id: 'f17-lab-5',
        title:
          'Verifikasi Penolakan 401 Tanpa Cookie lewat curl.exe & Simpan Commit Fase 06',
        goal: 'Membuktikan bahwa tembakan langsung ke POST /api/orders tanpa Cookie sesi ditolak keras oleh server, serta memeriksa kedua proyek bebas error TypeScript.',
        terminalBlocks: [
          {
            label:
              'Blok 1 (Tab Terminal 3) — Buktikan Checkout Tanpa Login Ditolak HTTP 401',
            shellType: 'powershell',
            command: `[IO.File]::WriteAllText("$PWD\\body-unauth.json", '{"items":[{"sku":"KOPI-001","qty":1}]}', [Text.UTF8Encoding]::new($false))
curl.exe -i -X POST http://localhost:4000/api/orders -H "Content-Type: application/json" --data-binary "@body-unauth.json"
Remove-Item body-unauth.json -ErrorAction SilentlyContinue`,
          },
          {
            label: 'Blok 2 (Tab Terminal 3 — Kembali ke akar tokokarsa-pos) — Cek Tipe & Commit',
            shellType: 'powershell',
            command: `cd ..
npm --prefix server run typecheck
npm --prefix client run typecheck
git add .
git commit -m "feat(phase-6): add bcrypt auth, httponly session cookie, rbac middleware, and react login ui"`,
          },
        ],
        verification:
          '`curl.exe` tanpa cookie ditolak `HTTP/1.1 401 Unauthorized` (`Silakan login terlebih dahulu`), dan bila Anda mengecek `document.cookie` di Console F12 browser saat login, hasilnya string kosong `""` (bukti `HttpOnly` melindungi sesi!).',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'Sudah login tapi saat refresh F5 sesi langsung hilang',
        cause: 'Memanggil URL lintas origin tanpa credentials: "include" atau tanpa proxy /api Vite.',
        fix: 'Pastikan client/src/api/http.ts menyertakan `credentials: "include"` dan memanggil path relatif `/api/...` lewat Vite Proxy di port 3000.',
      },
    ],
  },
  // ============================================================================
  // FASE 07 — SKEMA ZOD, WEBHOOK QRIS BER-HMAC & TANSTACK QUERY REACT
  // ============================================================================
  19: {
    title: 'Pasang Validasi Zod, Webhook QRIS Anti-Palsu (HMAC-SHA256) & TanStack Query',
    subtitle:
      'Kita mengganti pengecekan if manual di server dengan skema deklaratif Zod, membangun pintu penerima pembayaran QRIS (/api/webhooks/qris) dengan verifikasi tanda tangan HMAC atas teks mentah (rawBody), dan memigrasikan data React ke TanStack Query.',
    projectFolderStatus:
      'Tahap 07 · Validasi Zod + Webhook QRIS Idempoten Ber-HMAC + Auto-Refetch Stok TanStack Query',
    folderTree: `tokokarsa-pos/
├── server/src/
│   ├── rawBody.ts                 # Penyimpan Buffer mentah bebas-any (WeakMap)
│   ├── schemas/
│   │   └── orderSchema.ts         # Kontrak Zod pesanan & payload webhook QRIS
│   ├── routes/
│   │   ├── posRoutes.ts           # Diperbarui memakai CreateOrderSchema.safeParse
│   │   └── webhookRoutes.ts       # POST /api/webhooks/qris (HMAC + Idempoten ACID)
│   └── index.ts                   # express.json({ verify: saveRawBody }) + /api/webhooks
└── client/src/
    ├── main.tsx                   # Dibungkus QueryClientProvider
    └── App.tsx                    # useQuery(['products']) + useMutation + invalidateQueries`,
    prerequisites: [
      'Fase 06 selesai (`WEBHOOK_SECRET=whsec_tokokarsa_lokal_2026` sudah tercatat di `server/.env`)',
    ],
    steps: [
      {
        id: 'f19-lab-1',
        title:
          'Instal Zod di server/, Buat Skema orderSchema.ts & Perbarui Penuh posRoutes.ts',
        goal: 'Mengganti perulangan validasi manual dengan skema Zod yang memeriksa format SKU, bilangan bulat qty (1..999), serta pilihan metode pembayaran (CASH / QRIS).',
        whyArchitecturally:
          'Satu definisi skema Zod sekaligus bertindak sebagai penjaga runtime di pintu HTTP dan penghasil tipe TypeScript otomatis lewat z.infer.',
        terminalBlocks: [
          {
            label: 'Blok 1 (Tab Terminal 3 — Masuk ke tokokarsa-pos/server) — Instal Zod',
            shellType: 'powershell',
            command: `cd server
npm install zod@^3.24.4`,
          },
        ],
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/server/src/schemas/orderSchema.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat subfolder schemas di dalam server/src/, lalu buat file orderSchema.ts berikut.',
            code: `import { z } from 'zod';

export const CreateOrderSchema = z.object({
  items: z
    .array(
      z.object({
        sku: z
          .string()
          .trim()
          .min(3, 'SKU minimal 3 karakter')
          .max(32, 'SKU maksimal 32 karakter')
          .transform((val) => val.toUpperCase()),
        qty: z
          .number()
          .int('Kuantitas harus bilangan bulat')
          .min(1, 'Kuantitas minimal 1')
          .max(999, 'Kuantitas maksimal 999 per baris'),
      })
    )
    .min(1, 'Daftar item pesanan tidak boleh kosong'),
  paymentMethod: z.enum(['CASH', 'QRIS']).default('CASH'),
});

export type CreateOrderInput = z.infer<typeof CreateOrderSchema>;

export const QrisWebhookSchema = z.object({
  invoiceNumber: z.string().trim().min(5),
  status: z.enum(['PAID', 'VOID']),
});

export type QrisWebhookInput = z.infer<typeof QrisWebhookSchema>;`,
          },
          {
            filePath: 'tokokarsa-pos/server/src/routes/posRoutes.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi server/src/routes/posRoutes.ts agar memakai CreateOrderSchema.safeParse.',
            code: `import { Router } from 'express';
import { pool } from '../db';
import { AppError } from '../errors/AppError';
import { requireAuth, requireRole } from '../middleware/auth';
import { CreateOrderSchema } from '../schemas/orderSchema';
import { executePosCheckout } from '../services/checkoutService';

export const posRouter = Router();

posRouter.get('/products', async (_req, res) => {
  const result = await pool.query(
    \`SELECT id, sku, name, price, stock
     FROM products
     WHERE is_active = TRUE
     ORDER BY id ASC\`
  );
  res.status(200).json({ data: result.rows });
});

posRouter.post(
  '/orders',
  requireAuth,
  requireRole('CASHIER', 'OWNER'),
  async (req, res) => {
    const parsed = CreateOrderSchema.safeParse(req.body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message ?? 'Payload pesanan tidak valid.';
      throw new AppError(400, 'VALIDATION_ERROR', firstIssue);
    }

    const receipt = await executePosCheckout(
      parsed.data.items,
      parsed.data.paymentMethod,
      req.user?.id ?? null
    );
    res.status(201).json({ data: receipt });
  }
);`,
          },
        ],
        verification: 'Server Express di Tab Terminal 1 me-reload bersih dengan validasi Zod aktif.',
      },
      {
        id: 'f19-lab-2',
        title:
          'Bangun Endpoint Webhook QRIS Ber-HMAC (rawBody.ts, webhookRoutes.ts & index.ts)',
        goal: 'Menyimpan Buffer body mentah sebelum diparsing JSON, memverifikasi tanda tangan kriptografi HMAC-SHA256 menggunakan crypto.timingSafeEqual, dan memperbarui status pesanan secara idempoten.',
        whyArchitecturally:
          'Kita menyimpan rawBody di dalam WeakMap<IncomingMessage, Buffer> agar 100% bebas tipe any dan otomatis dibersihkan memori begitu request selesai. Transaksi FOR UPDATE memastikan kiriman ulang webhook dari Payment Gateway tidak pernah dieksekusi dua kali.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/server/src/rawBody.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file rawBody.ts di dalam tokokarsa-pos/server/src/.',
            code: `import type { IncomingMessage } from 'node:http';

const rawBodyStore = new WeakMap<IncomingMessage, Buffer>();

export function saveRawBody(req: IncomingMessage, buf: Buffer): void {
  rawBodyStore.set(req, Buffer.from(buf));
}

export function getRawBody(req: IncomingMessage): Buffer | undefined {
  return rawBodyStore.get(req);
}`,
          },
          {
            filePath: 'tokokarsa-pos/server/src/routes/webhookRoutes.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file webhookRoutes.ts di dalam tokokarsa-pos/server/src/routes/ dengan isi lengkap berikut.',
            code: `import crypto from 'node:crypto';
import { Router } from 'express';
import { pool } from '../db';
import { AppError } from '../errors/AppError';
import { getRawBody } from '../rawBody';
import { QrisWebhookSchema } from '../schemas/orderSchema';

export const webhookRouter = Router();

function isValidHmacSignature(rawPayload: Buffer, headerSig: string, secret: string): boolean {
  const expectedHex = crypto
    .createHmac('sha256', secret)
    .update(rawPayload)
    .digest('hex');

  const expectedBuf = Buffer.from(expectedHex, 'utf8');
  const receivedBuf = Buffer.from(headerSig.trim(), 'utf8');

  if (expectedBuf.length !== receivedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, receivedBuf);
}

webhookRouter.post('/qris', async (req, res) => {
  const secret = process.env.WEBHOOK_SECRET;
  if (!secret) {
    throw new AppError(
      500,
      'WEBHOOK_SECRET_MISSING',
      'WEBHOOK_SECRET belum diatur di server/.env.'
    );
  }

  const signature = req.header('x-qris-signature') ?? '';
  const rawBuf = getRawBody(req);

  if (!rawBuf || !signature || !isValidHmacSignature(rawBuf, signature, secret)) {
    throw new AppError(
      401,
      'INVALID_WEBHOOK_SIGNATURE',
      'Tanda tangan HMAC webhook tidak sah!'
    );
  }

  const parsed = QrisWebhookSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new AppError(400, 'INVALID_WEBHOOK_PAYLOAD', 'Format payload webhook QRIS tidak valid.');
  }

  const { invoiceNumber, status } = parsed.data;
  const dbClient = await pool.connect();

  try {
    await dbClient.query('BEGIN');

    const orderRes = await dbClient.query<{ id: number; status: string }>(
      'SELECT id, status FROM orders WHERE invoice_number = $1 FOR UPDATE',
      [invoiceNumber]
    );
    const order = orderRes.rows[0];

    if (!order) {
      throw new AppError(404, 'ORDER_NOT_FOUND', \`Nota \${invoiceNumber} tidak ditemukan.\`);
    }

    if (order.status === status) {
      await dbClient.query('COMMIT');
      res.status(200).json({
        data: { invoiceNumber, status: order.status, idempotent: true },
      });
      return;
    }

    await dbClient.query('UPDATE orders SET status = $1 WHERE id = $2', [
      status,
      order.id,
    ]);
    await dbClient.query('COMMIT');

    res.status(200).json({
      data: { invoiceNumber, status, idempotent: false },
    });
  } catch (err) {
    await dbClient.query('ROLLBACK');
    throw err;
  } finally {
    dbClient.release();
  }
});`,
          },
          {
            filePath: 'tokokarsa-pos/server/src/index.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi server/src/index.ts agar express.json menyimpan rawBody dan mendaftarkan /api/webhooks.',
            code: `import 'dotenv/config';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import { pool } from './db';
import { errorHandler } from './middleware/errorHandler';
import { saveRawBody } from './rawBody';
import { authRouter } from './routes/authRoutes';
import { posRouter } from './routes/posRoutes';
import { webhookRouter } from './routes/webhookRoutes';

const app = express();
const PORT = Number(process.env.PORT ?? 4000);
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN ?? 'http://localhost:3000';

app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(cookieParser());
app.use(
  express.json({
    verify: (req, _res, buf) => {
      saveRawBody(req, buf);
    },
  })
);

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({
      status: 'ok',
      service: 'tokokarsa-api',
      database: 'connected',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown database error';
    res.status(503).json({
      status: 'error',
      database: 'disconnected',
      detail: message,
    });
  }
});

app.use('/api/auth', authRouter);
app.use('/api/webhooks', webhookRouter);
app.use('/api', posRouter);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(\`[SERVER] Express siap di http://localhost:\${PORT}\`);
});`,
          },
        ],
        verification: 'Endpoint `POST /api/webhooks/qris` aktif dan server bebas error kompilasi.',
      },
      {
        id: 'f19-lab-3',
        title:
          'Instal TanStack Query di client/ & Perbarui Penuh main.tsx serta App.tsx',
        goal: 'Mengganti pengambilan data useEffect manual dengan useQuery dan useMutation agar katalog stok otomatis disegarkan (invalidateQueries) setiap selesai checkout.',
        terminalBlocks: [
          {
            label:
              'Blok 1 (Tab Terminal 3 — Pindah ke tokokarsa-pos/client) — Instal TanStack React Query',
            shellType: 'powershell',
            command: `cd ..
cd client
npm install @tanstack/react-query@^5.76.0`,
          },
        ],
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/client/src/main.tsx',
            language: 'tsx',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi client/src/main.tsx agar membungkus aplikasi dengan QueryClientProvider.',
            code: `import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 15_000,
      retry: 1,
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>
);`,
          },
          {
            filePath: 'tokokarsa-pos/client/src/App.tsx',
            language: 'tsx',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi client/src/App.tsx dengan kode ringkas berbasis useQuery dan useMutation berikut.',
            code: `import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { fetchJson } from './api/http';
import { LoginPanel } from './components/LoginPanel';
import { PosLayout } from './components/PosLayout';
import { useBarcodeShortcut } from './hooks/useBarcodeShortcut';
import type {
  AuthUser,
  CartItem,
  CreateOrderPayload,
  OrderReceipt,
  Product,
} from './types/pos';
import {
  addItemToCart,
  calculateCartSummary,
  formatRupiah,
  updateItemQty,
} from './utils/cartMath';

export default function App() {
  const queryClient = useQueryClient();
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  useBarcodeShortcut(searchInputRef);

  useEffect(() => {
    fetchJson<{ data: AuthUser }>('/api/auth/me')
      .then((res) => setCurrentUser(res.data))
      .catch(() => setCurrentUser(null));
  }, []);

  const productsQuery = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const res = await fetchJson<{ data: Product[] }>('/api/products');
      return res.data;
    },
  });

  const checkoutMutation = useMutation({
    mutationFn: async (payload: CreateOrderPayload) => {
      const res = await fetchJson<{ data: OrderReceipt }>('/api/orders', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      return res.data;
    },
    onSuccess: async (receipt) => {
      setCart([]);
      await queryClient.invalidateQueries({ queryKey: ['products'] });
      setFeedback({
        type: 'success',
        text: \`Nota \${receipt.invoiceNumber} sukses (\${receipt.status})! Total: \${formatRupiah(receipt.totalAmount)}\`,
      });
    },
    onError: (err: unknown) => {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal memproses pesanan.',
      });
    },
  });

  const products = productsQuery.data ?? [];

  const handleLogin = async (email: string, password: string) => {
    const res = await fetchJson<{ data: AuthUser }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setCurrentUser(res.data);
    setFeedback({
      type: 'success',
      text: \`Selamat bertugas, \${res.data.name} (\${res.data.role})!\`,
    });
  };

  const handleLogout = async () => {
    await fetchJson<{ data: { loggedOut: boolean } }>('/api/auth/logout', {
      method: 'POST',
    });
    setCurrentUser(null);
    setFeedback(null);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = normalizedQuery
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(normalizedQuery) ||
          p.sku.toLowerCase().includes(normalizedQuery)
      )
    : products;

  const summary = calculateCartSummary(cart);

  const handleAddProduct = (product: Product) => {
    setFeedback(null);
    setCart((prev) => addItemToCart(prev, product));
  };

  const handleChangeQty = (sku: string, nextQty: number) => {
    const product = products.find((p) => p.sku === sku);
    setCart((prev) => updateItemQty(prev, sku, nextQty, product?.stock));
  };

  const handleScanSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const raw = searchQuery.trim().toUpperCase();
    if (!raw) return;

    const exactProduct =
      products.find((p) => p.sku.toUpperCase() === raw) ??
      (filteredProducts.length === 1 ? filteredProducts[0] : undefined);

    if (!exactProduct) {
      setFeedback({
        type: 'error',
        text: \`SKU "\${raw}" tidak ditemukan di katalog.\`,
      });
      return;
    }

    handleAddProduct(exactProduct);
    setSearchQuery('');
  };

  const handleCheckout = () => {
    if (cart.length === 0 || checkoutMutation.isPending) return;
    if (!currentUser) {
      setFeedback({
        type: 'error',
        text: 'Silakan login terlebih dahulu di pojok kanan atas sebelum membayar.',
      });
      return;
    }
    setFeedback(null);
    checkoutMutation.mutate({
      items: cart.map((item) => ({ sku: item.sku, qty: item.qty })),
      paymentMethod: 'CASH',
    });
  };

  return (
    <PosLayout
      products={filteredProducts}
      cart={cart}
      summary={summary}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      onScanSubmit={handleScanSubmit}
      onAddProduct={handleAddProduct}
      onChangeQty={handleChangeQty}
      onClearCart={() => setCart([])}
      onCheckout={handleCheckout}
      isLoadingProducts={productsQuery.isLoading}
      productsError={
        productsQuery.error instanceof Error ? productsQuery.error.message : null
      }
      onRetryProducts={() => void productsQuery.refetch()}
      isSubmitting={checkoutMutation.isPending}
      feedbackMessage={feedback}
      searchInputRef={searchInputRef}
      headerSlot={
        <LoginPanel
          currentUser={currentUser}
          onLogin={handleLogin}
          onLogout={handleLogout}
        />
      }
    />
  );
}`,
          },
        ],
        verification:
          'Buka `http://localhost:3000`, login dan lakukan 1 transaksi: angka sisa stok langsung menyegar otomatis berkat `invalidateQueries(["products"])`.',
      },
      {
        id: 'f19-lab-4',
        title:
          'Uji Serangan Webhook Palsu (401) vs Webhook Resmi Ber-HMAC lewat PowerShell & Commit',
        goal: 'Membuktikan bahwa tembakan webhook tanpa segel HMAC asli ditolak 401, sedangkan segel HMAC-SHA256 resmi diterima oleh verifikator kriptografi server.',
        terminalBlocks: [
          {
            label:
              'Blok 1 (Tab Terminal 3) — Simulasi Peretas Menembak Webhook dengan Segel Palsu (Ditolak 401)',
            shellType: 'powershell',
            command: `[IO.File]::WriteAllText("$PWD\\webhook-fake.json", '{"invoiceNumber":"INV-UJI-001","status":"PAID"}', [Text.UTF8Encoding]::new($false))
curl.exe -i -X POST http://localhost:4000/api/webhooks/qris -H "Content-Type: application/json" -H "x-qris-signature: segel_palsu_buatan_hacker" --data-binary "@webhook-fake.json"
Remove-Item webhook-fake.json -ErrorAction SilentlyContinue`,
          },
          {
            label:
              'Blok 2 (Tab Terminal 3) — Tulis File JSON Tanpa BOM, Hitung HMAC dari Byte File yang SAMA & Kirim',
            shellType: 'powershell',
            command: `[IO.File]::WriteAllText("$PWD\\webhook-body.json", '{"invoiceNumber":"INV-TIDAK-ADA","status":"PAID"}', [Text.UTF8Encoding]::new($false))
$bytes = [IO.File]::ReadAllBytes("$PWD\\webhook-body.json")
$hmac = New-Object System.Security.Cryptography.HMACSHA256
$hmac.Key = [Text.Encoding]::UTF8.GetBytes('whsec_tokokarsa_lokal_2026')
$sig = ($hmac.ComputeHash($bytes) | ForEach-Object { $_.ToString('x2') }) -join ''
curl.exe -i -X POST http://localhost:4000/api/webhooks/qris -H "Content-Type: application/json" -H "x-qris-signature: $sig" --data-binary "@webhook-body.json"
Remove-Item webhook-body.json -ErrorAction SilentlyContinue`,
            breakdowns: [
              {
                command: '[IO.File]::ReadAllBytes + HMACSHA256 + --data-binary "@webhook-body.json"',
                meaning:
                  'Menghitung segel HMAC-SHA256 dari byte file yang PERSIS SAMA dengan yang dikirim curl.exe (anti rusak tanda kutip PowerShell 5.1 & anti mismatch BOM/CRLF). Server memvalidasi segel sebagai sah lalu membalas 404 ORDER_NOT_FOUND untuk INV-TIDAK-ADA.',
              },
            ],
          },
          {
            label: 'Blok 3 (Tab Terminal 3 — Kembali ke akar tokokarsa-pos) — Cek Tipe & Commit',
            shellType: 'powershell',
            command: `cd ..
npm --prefix server run typecheck
npm --prefix client run typecheck
git add .
git commit -m "feat(phase-7): integrate zod validation, hmac qris webhook, and tanstack query"`,
          },
        ],
        verification:
          'Blok 1 ditolak `401 INVALID_WEBHOOK_SIGNATURE`, Blok 2 lolos pengecekan HMAC (`404 ORDER_NOT_FOUND`), dan kedua proyek bebas error TypeScript.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: '401 INVALID_WEBHOOK_SIGNATURE padahal sudah menghitung HMAC',
        cause: 'WEBHOOK_SECRET di server/.env belum disetel ke whsec_tokokarsa_lokal_2026 atau server Express belum di-restart setelah mengedit .env.',
        fix: 'Pastikan baris `WEBHOOK_SECRET=whsec_tokokarsa_lokal_2026` ada di `server/.env`, lalu tekan Ctrl+C dan jalankan `npm run dev` ulang di Tab Terminal 1.',
      },
    ],
  },

  // ============================================================================
  // FASE 08 — UNIT TEST VITEST, MULTI-STAGE DOCKERFILE & PIPELINE CI GITHUB ACTIONS
  // ============================================================================
  21: {
    title: 'Pasang Unit Test Otomatis Vitest, Multi-Stage Dockerfile & Pipeline CI/CD GitHub Actions',
    subtitle:
      'Kita memasang sabuk pengaman rekayasa produksi: pengujian otomatis logika keranjang dengan Vitest, pengemasan satu pintu produksi dengan Multi-Stage Dockerfile, dan robot pemeriksa otomatis GitHub Actions.',
    projectFolderStatus:
      'Tahap 08 · Terlindungi Unit Test Vitest + Siap Kontainer Docker + CI GitHub Actions',
    folderTree: `tokokarsa-pos/
├── .dockerignore
├── Dockerfile                         # Multi-stage build (Client dist + Server bundle)
├── .github/
│   └── workflows/
│       └── ci.yml                     # Robot CI: Typecheck + Vitest + Production Build
├── server/src/
│   └── index.ts                       # Menyajikan aset statis public/ saat NODE_ENV=production
└── client/src/utils/
    └── cartMath.test.ts               # Pengujian otomatis matematika Rupiah & batas stok`,
    prerequisites: ['Fase 07 selesai dengan `typecheck` bersih di `server/` dan `client/`'],
    steps: [
      {
        id: 'f21-lab-1',
        title:
          'Instal Vitest di client/ & Tulis Unit Test Otomatis Matematika Keranjang (cartMath.test.ts)',
        goal: 'Memasang mesin uji cepat Vitest dan memverifikasi imutabilitas keranjang, batas maksimum stok, penghapusan baris qty <= 0, serta perhitungan PPN 11% bulat.',
        whyArchitecturally:
          'Unit test pada fungsi bisnis murni berjalan dalam hitungan milidetik dan langsung menggagalkan build bila suatu saat ada perubahan kode yang merusak rumus uang.',
        terminalBlocks: [
          {
            label: 'Blok 1 (Tab Terminal 3 — Masuk ke tokokarsa-pos/client) — Instal Vitest',
            shellType: 'powershell',
            command: `cd client
npm install -D vitest@^5.1.0`,
            warningNote:
              'Terverifikasi kompatibel dengan Vite 8: vitest@5.1.x mendukung peer dependency vite ^6.4.0 || ^7.0.0 || ^8.0.0, dan @tailwindcss/vite@4.3.x mendukung vite ^5.2.0 || ^6 || ^7 || ^8.',
          },
          {
            label:
              'Blok 2 (Tab Terminal 3 di tokokarsa-pos/client) — Jalankan SETELAH Menyimpan cartMath.test.ts!',
            shellType: 'powershell',
            command: `npm test`,
          },
        ],
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/client/src/utils/cartMath.test.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file pengujian otomatis ini tepat di sebelah cartMath.ts di dalam client/src/utils/.',
            code: `import { describe, expect, it } from 'vitest';
import type { CartItem, Product } from '../types/pos';
import { addItemToCart, calculateCartSummary, updateItemQty } from './cartMath';

const SAMPLE_PRODUCT: Product = {
  id: 1,
  sku: 'KOPI-001',
  name: 'Kopi Susu Gula Aren',
  price: 18000,
  stock: 2,
};

describe('cartMath domain rules', () => {
  it('menambah produk secara imutabel tanpa memutasi array asal dan menahan di batas stok', () => {
    const initial: CartItem[] = [];
    const first = addItemToCart(initial, SAMPLE_PRODUCT);
    const second = addItemToCart(first, SAMPLE_PRODUCT);
    const thirdOverStock = addItemToCart(second, SAMPLE_PRODUCT);

    expect(initial).toHaveLength(0);
    expect(first[0]?.qty).toBe(1);
    expect(second[0]?.qty).toBe(2);
    expect(thirdOverStock[0]?.qty).toBe(2);
  });

  it('menghapus item dari keranjang ketika kuantitas diubah menjadi 0 atau negatif', () => {
    const cart = addItemToCart([], SAMPLE_PRODUCT);
    const afterRemove = updateItemQty(cart, 'KOPI-001', 0);

    expect(afterRemove).toHaveLength(0);
  });

  it('menghitung subtotal, PPN 11% bulat, dan grandTotal secara presisi', () => {
    const cart = updateItemQty(addItemToCart([], SAMPLE_PRODUCT), 'KOPI-001', 2, 5);
    const summary = calculateCartSummary(cart);

    expect(summary.totalQty).toBe(2);
    expect(summary.subtotal).toBe(36000);
    expect(summary.taxAmount).toBe(3960);
    expect(summary.grandTotal).toBe(39960);
  });
});`,
          },
        ],
        verification:
          '`npm test` (`vitest run`) keluar hijau dengan `1 passed (3 tests)` dalam waktu kurang dari 2 detik!',
      },
      {
        id: 'f21-lab-2',
        title:
          'Siapkan Mode Produksi Satu Pintu di server/src/index.ts, .dockerignore & Multi-Stage Dockerfile',
        goal: 'Mengatur agar server Express otomatis menyajikan hasil build React (folder public/) saat NODE_ENV=production, serta menyediakan resep kontainer produksi Multi-Stage yang ramping dan aman (non-root user).',
        whyArchitecturally:
          'Menyajikan bundel statis React dan endpoint /api dari satu proses Express yang sama di produksi menghilangkan kebutuhan dua domain terpisah serta menghapus kerumitan CORS lintas domain.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/server/src/index.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi server/src/index.ts untuk menambahkan penyajian folder statis public/ saat berjalan di lingkungan produksi.',
            code: `import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import { pool } from './db';
import { errorHandler } from './middleware/errorHandler';
import { saveRawBody } from './rawBody';
import { authRouter } from './routes/authRoutes';
import { posRouter } from './routes/posRoutes';
import { webhookRouter } from './routes/webhookRoutes';

const app = express();
const PORT = Number(process.env.PORT ?? 4000);
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN ?? 'http://localhost:3000';

app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(cookieParser());
app.use(
  express.json({
    verify: (req, _res, buf) => {
      saveRawBody(req, buf);
    },
  })
);

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({
      status: 'ok',
      service: 'tokokarsa-api',
      database: 'connected',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown database error';
    res.status(503).json({
      status: 'error',
      database: 'disconnected',
      detail: message,
    });
  }
});

app.use('/api/auth', authRouter);
app.use('/api/webhooks', webhookRouter);
app.use('/api', posRouter);

if (process.env.NODE_ENV === 'production') {
  const currentDir = path.dirname(fileURLToPath(import.meta.url));
  const publicDir = path.resolve(currentDir, '../public');
  app.use(express.static(publicDir));
  app.use((req: Request, res: Response, next: NextFunction) => {
    if (req.method === 'GET' && !req.path.startsWith('/api')) {
      res.sendFile(path.join(publicDir, 'index.html'));
      return;
    }
    next();
  });
}

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(\`[SERVER] Express siap di http://localhost:\${PORT}\`);
});`,
          },
          {
            filePath: 'tokokarsa-pos/.dockerignore',
            language: 'gitignore',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file .dockerignore di akar folder tokokarsa-pos/ agar node_modules lokal dan rahasia .env tidak pernah masuk ke dalam image Docker.',
            code: `**/node_modules
**/dist
.git
**/.env
*.log`,
          },
          {
            filePath: 'tokokarsa-pos/Dockerfile',
            language: 'dockerfile',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file bernama persis Dockerfile (tanpa ekstensi) di akar folder tokokarsa-pos/.',
            code: `# Tahap 1: Build bundel statis frontend React + Vite
FROM node:22-alpine AS client-builder
WORKDIR /build/client
COPY client/package*.json ./
RUN npm ci
COPY client/ ./
RUN npm run build

# Tahap 2: Cek tipe & bundel kode server TypeScript menjadi ESM produksi
FROM node:22-alpine AS server-builder
WORKDIR /build/server
COPY server/package*.json ./
RUN npm ci
COPY server/ ./
RUN npm run typecheck
RUN ./node_modules/.bin/esbuild src/index.ts --bundle --platform=node --format=esm --packages=external --outfile=dist/index.mjs

# Tahap 3: Image produksi ramping & non-root
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY server/package*.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=server-builder /build/server/dist ./dist
COPY --from=server-builder /build/server/db ./db
COPY --from=client-builder /build/client/dist ./public
USER node
EXPOSE 4000
CMD ["node", "dist/index.mjs"]`,
          },
        ],
        terminalBlocks: [
          {
            label:
              'Blok 1 (Tab Terminal 3 di akar tokokarsa-pos) — Pastikan esbuild Terdaftar & Uji Build Image Docker',
            shellType: 'powershell',
            command: `npm --prefix server install -D esbuild
docker build -t tokokarsa-pos .`,
            warningNote:
              'Lewati perintah docker build/run hanya jika laptop Anda tidak memasang Docker Desktop (Jalur A Windows Native). Pastikan esbuild tetap terdaftar di server/package.json agar Dockerfile selalu deterministik.',
          },
          {
            label:
              'Blok 2 (PowerShell) — Jalankan Kontainer Produksi Tersambung ke PostgreSQL Lokal',
            shellType: 'powershell',
            command: `docker run --rm -p 4000:4000 -e DATABASE_URL=postgresql://tokokarsa:rahasia_lokal@host.docker.internal:5432/tokokarsa_dev -e WEBHOOK_SECRET=whsec_tokokarsa_lokal_2026 tokokarsa-pos`,
            breakdowns: [
              {
                command: 'host.docker.internal:5432',
                meaning:
                  'Alamat khusus dari dalam kontainer Docker untuk menjangkau PostgreSQL yang sedang berjalan di komputer Windows host Anda. Matikan dulu Tab Terminal 1 (Express dev) agar port 4000 tidak bentrok!',
              },
            ],
          },
        ],
        verification:
          'Ketiga file kesiapan kontainer tersimpan rapi; jika Docker Desktop aktif, `docker build` sukses dan `http://localhost:4000/api/health` menjawab 200 OK dari dalam kontainer.',
      },
      {
        id: 'f21-lab-3',
        title:
          'Pasang Pipeline CI GitHub Actions (.github/workflows/ci.yml) & Jalankan 4 Gerbang Verifikasi',
        goal: 'Membuat konfigurasi robot pemeriksa kualitas otomatis untuk GitHub, lalu menjalankan keempat gerbangnya langsung di laptop Anda.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/.github/workflows/ci.yml',
            language: 'yaml',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat folder .github di akar tokokarsa-pos/, buat subfolder workflows di dalamnya, lalu simpan file ci.yml berikut.',
            code: `name: TokoKarsa POS Quality Gate

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22

      - name: Install & Typecheck Server
        working-directory: server
        run: |
          npm ci
          npm run typecheck

      - name: Install, Typecheck, Test & Build Client
        working-directory: client
        run: |
          npm ci
          npm run typecheck
          npm test
          npm run build`,
          },
        ],
        terminalBlocks: [
          {
            label:
              'Blok 1 (Tab Terminal 3 — Kembali ke akar tokokarsa-pos) — Jalankan 4 Gerbang CI Lokal & Commit',
            shellType: 'powershell',
            command: `cd ..
npm --prefix server run typecheck
npm --prefix client run typecheck
npm --prefix client test
npm --prefix client run build
git add .
git commit -m "chore(phase-8): add vitest domain unit tests, multi-stage dockerfile, and github actions ci"`,
          },
          {
            label:
              'Blok 2 (PowerShell) — Hubungkan ke Repositori GitHub Baru & Push agar CI Benar-Benar Jalan',
            shellType: 'powershell',
            command: `git remote add origin https://github.com/USERNAME_ANDA/tokokarsa-pos.git
git push -u origin main`,
            warningNote:
              'Buat dulu repositori kosong bernama "tokokarsa-pos" di github.com (tanpa mencentang README/.gitignore), lalu ganti USERNAME_ANDA dengan username GitHub Anda. Setelah push, buka tab Actions di GitHub untuk melihat centang hijau CI!',
          },
        ],
        verification:
          'Keempat gerbang (`server typecheck`, `client typecheck`, `client test`, dan `client build`) sukses 100%, commit Fase 08 tercatat, dan tab **Actions** di repositori GitHub menampilkan workflow hijau setelah `git push`.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'client/dist ikut muncul saat mengetik git status',
        cause: 'File .gitignore di akar proyek belum mencantumkan dist/.',
        fix: 'Pastikan `dist/` ada di dalam `tokokarsa-pos/.gitignore` seperti yang sudah kita buat pada Fase 00.',
      },
    ],
  },

  // ============================================================================
  // FASE 09 — CAPSTONE VERTICAL SLICE: SPEC-FIRST & LAPORAN OMZET HARIAN OWNER
  // ============================================================================
  22: {
    title: 'Capstone Spec-First & Vertical Slice: Bangun Fitur Laporan Omzet Harian Khusus Owner',
    subtitle:
      'Sebagai ujian puncak kelulusan rekayasa web utuh, Anda menulis spesifikasi kontrak fitur (ARCHITECTURE_SPEC.md), lalu merakit satu fitur baru menembus PostgreSQL -> Express RBAC OWNER -> Komponen Kartu Analitik React!',
    projectFolderStatus:
      'Tahap 09 · Aplikasi Full-Stack TokoKarsa POS Utuh (Katalog + Transaksi ACID + Auth RBAC + Webhook HMAC + Laporan Owner)',
    folderTree: `tokokarsa-pos/
├── ARCHITECTURE_SPEC.md               # Kontrak Spec-First (PRD + SQL + REST API)
├── server/src/
│   ├── routes/
│   │   └── reportRoutes.ts            # GET /api/reports/daily (Khusus peran OWNER)
│   └── index.ts                       # Mendaftarkan /api/reports
└── client/src/
    ├── types/pos.ts                   # Ditambah kontrak DailyReport
    ├── components/
    │   └── DailyReportCard.tsx        # Kartu analitik omzet harian + pemilih tanggal
    └── App.tsx                        # Menampilkan DailyReportCard saat login sebagai OWNER`,
    prerequisites: [
      'Fase 08 selesai (seluruh gerbang TypeScript, Vitest, dan Vite Build lulus)',
    ],
    steps: [
      {
        id: 'f22-lab-1',
        title:
          'Tulis Dokumen Kontrak Spesifikasi Fitur (tokokarsa-pos/ARCHITECTURE_SPEC.md)',
        goal: 'Mengunci aturan bisnis, batasan indeks SQL, keamanan RBAC, dan bentuk JSON endpoint sebelum menulis satu baris pun kode implementasi.',
        whyArchitecturally:
          'Dokumen kontrak 1 halaman ini adalah cetak biru resmi seorang Arsitek Perangkat Lunak—baik saat bekerja bersama rekan tim maupun saat mengarahkan asisten AI agar tidak menghasilkan kode asal jalan.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/ARCHITECTURE_SPEC.md',
            language: 'markdown',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Simpan dokumen spesifikasi ini di akar folder tokokarsa-pos/ARCHITECTURE_SPEC.md.',
            code: `# Spesifikasi Vertical Slice: Laporan Ringkasan Omzet Harian Owner

## 1. Tujuan & Aturan Bisnis
- Menyediakan ringkasan jumlah nota lunas (\`PAID\`) dan total omzet kotor Rupiah pada tanggal tertentu.
- Hanya pengguna terautentikasi dengan jabatan **\`OWNER\`** yang berhak mengakses data ini.
- Pengguna tidak login wajib ditolak \`401\`, dan pengguna \`CASHIER\` wajib ditolak \`403\` di sisi server.
- Jika belum ada transaksi lunas pada tanggal tersebut, angka omzet wajib kembali \`0\` (bukan \`null\`).

## 2. Strategi Query PostgreSQL Ramah Indeks
- Memanfaatkan indeks \`idx_orders_created_at\` dengan rentang waktu \`created_at >= start AND created_at < next_day\` (pantang membungkus kolom dengan \`DATE(created_at)\` agar B-Tree Index tetap terpakai).
- Menggunakan \`COUNT(*)::int\` dan \`COALESCE(SUM(total_amount), 0)::int\` agar tipe kembalian murni \`number\`.

## 3. Kontrak REST API
- **Endpoint**: \`GET /api/reports/daily?date=YYYY-MM-DD\`
- **Middleware**: \`requireAuth\`, \`requireRole('OWNER')\`
- **Validasi**: Zod regex \`^\\d{4}-\\d{2}-\\d{2}$\` (default tanggal hari ini bila dikosongkan).
- **Respons 200 OK**:
  \`\`\`json
  {
    "data": {
      "reportDate": "2026-12-19",
      "paidOrderCount": 4,
      "grossRevenue": 159840
    }
  }
  \`\`\``,
          },
        ],
        verification: 'Dokumen `ARCHITECTURE_SPEC.md` tersimpan di akar repositori.',
      },
      {
        id: 'f22-lab-2',
        title:
          'Bangun Endpoint Backend GET /api/reports/daily Khusus OWNER (reportRoutes.ts & index.ts)',
        goal: 'Mengimplementasikan rute agregasi laporan harian sesuai spesifikasi kontrak dan mendaftarkannya di server/src/index.ts.',
        whyArchitecturally:
          'Keamanan RBAC ditegakkan langsung pada router Express memakai requireRole("OWNER") sehingga kasir tidak mungkin membocorkan omzet toko meskipun memanggil API lewat curl.exe.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/server/src/routes/reportRoutes.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file reportRoutes.ts di dalam tokokarsa-pos/server/src/routes/.',
            code: `import { Router } from 'express';
import { z } from 'zod';
import { pool } from '../db';
import { AppError } from '../errors/AppError';
import { requireAuth, requireRole } from '../middleware/auth';

export const reportRouter = Router();

const DateQuerySchema = z
  .string()
  .regex(/^\\d{4}-\\d{2}-\\d{2}$/, 'Format parameter date wajib YYYY-MM-DD');

interface DailySummaryRow {
  paidOrderCount: number;
  grossRevenue: number;
}

function todayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return \`\${year}-\${month}-\${day}\`;
}

reportRouter.get(
  '/daily',
  requireAuth,
  requireRole('OWNER'),
  async (req, res) => {
    const rawDate =
      typeof req.query.date === 'string' && req.query.date.trim().length > 0
        ? req.query.date.trim()
        : todayIsoDate();

    const parsedDate = DateQuerySchema.safeParse(rawDate);
    if (!parsedDate.success) {
      throw new AppError(
        400,
        'INVALID_REPORT_DATE',
        parsedDate.error.issues[0]?.message ?? 'Tanggal laporan tidak valid.'
      );
    }

    const reportDate = parsedDate.data;

    const result = await pool.query<DailySummaryRow>(
      \`SELECT
         COUNT(*)::int AS "paidOrderCount",
         COALESCE(SUM(total_amount), 0)::int AS "grossRevenue"
       FROM orders
       WHERE status = 'PAID'
         AND created_at >= ($1::date)::timestamptz
         AND created_at < (($1::date + INTERVAL '1 day'))::timestamptz\`,
      [reportDate]
    );

    const row = result.rows[0] ?? { paidOrderCount: 0, grossRevenue: 0 };

    res.status(200).json({
      data: {
        reportDate,
        paidOrderCount: row.paidOrderCount,
        grossRevenue: row.grossRevenue,
      },
    });
  }
);`,
          },
          {
            filePath: 'tokokarsa-pos/server/src/index.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi server/src/index.ts versi final lengkap ini untuk mendaftarkan /api/reports.',
            code: `import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import { pool } from './db';
import { errorHandler } from './middleware/errorHandler';
import { saveRawBody } from './rawBody';
import { authRouter } from './routes/authRoutes';
import { posRouter } from './routes/posRoutes';
import { reportRouter } from './routes/reportRoutes';
import { webhookRouter } from './routes/webhookRoutes';

const app = express();
const PORT = Number(process.env.PORT ?? 4000);
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN ?? 'http://localhost:3000';

app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(cookieParser());
app.use(
  express.json({
    verify: (req, _res, buf) => {
      saveRawBody(req, buf);
    },
  })
);

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({
      status: 'ok',
      service: 'tokokarsa-api',
      database: 'connected',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown database error';
    res.status(503).json({
      status: 'error',
      database: 'disconnected',
      detail: message,
    });
  }
});

app.use('/api/auth', authRouter);
app.use('/api/webhooks', webhookRouter);
app.use('/api/reports', reportRouter);
app.use('/api', posRouter);

if (process.env.NODE_ENV === 'production') {
  const currentDir = path.dirname(fileURLToPath(import.meta.url));
  const publicDir = path.resolve(currentDir, '../public');
  app.use(express.static(publicDir));
  app.use((req: Request, res: Response, next: NextFunction) => {
    if (req.method === 'GET' && !req.path.startsWith('/api')) {
      res.sendFile(path.join(publicDir, 'index.html'));
      return;
    }
    next();
  });
}

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(\`[SERVER] Express siap di http://localhost:\${PORT}\`);
});`,
          },
        ],
        verification: 'Server Express di Tab Terminal 1 me-reload bersih dengan rute `/api/reports/daily` aktif.',
      },
      {
        id: 'f22-lab-3',
        title:
          'Bangun Komponen Kartu Laporan Owner (DailyReportCard.tsx) & Sambungkan di App.tsx',
        goal: 'Menampilkan ringkasan omzet harian live di bagian atas meja kasir khusus ketika pengguna login menggunakan akun OWNER.',
        whyArchitecturally:
          'Saat checkoutMutation sukses, kita memanggil invalidateQueries(["daily-report"]) sekaligus invalidateQueries(["products"]) sehingga begitu Owner melakukan transaksi, angka total omzet harian di atas layar langsung bertambah detik itu juga!',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/client/src/types/pos.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi client/src/types/pos.ts versi final lengkap dengan kontrak DailyReport.',
            code: `export type UserRole = 'CASHIER' | 'OWNER';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

export interface Product {
  id: number;
  sku: string;
  name: string;
  price: number;
  stock: number;
}

export interface CartItem {
  productId: number;
  sku: string;
  name: string;
  unitPrice: number;
  qty: number;
}

export interface CartSummary {
  totalQty: number;
  subtotal: number;
  taxAmount: number;
  grandTotal: number;
}

export interface CreateOrderPayload {
  items: Array<{
    sku: string;
    qty: number;
  }>;
  paymentMethod?: 'CASH' | 'QRIS';
}

export interface OrderReceipt {
  orderId: number;
  invoiceNumber: string;
  status: 'PENDING' | 'PAID' | 'VOID';
  totalAmount: number;
  createdAt: string;
}

export interface DailyReport {
  reportDate: string;
  paidOrderCount: number;
  grossRevenue: number;
}`,
          },
          {
            filePath: 'tokokarsa-pos/client/src/components/DailyReportCard.tsx',
            language: 'tsx',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat komponen DailyReportCard.tsx di dalam tokokarsa-pos/client/src/components/.',
            code: `import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { fetchJson } from '../api/http';
import type { DailyReport } from '../types/pos';
import { formatRupiah } from '../utils/cartMath';

function getTodayLocalIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return \`\${year}-\${month}-\${day}\`;
}

export function DailyReportCard() {
  const [selectedDate, setSelectedDate] = useState<string>(getTodayLocalIso);

  const reportQuery = useQuery({
    queryKey: ['daily-report', selectedDate],
    queryFn: async () => {
      const res = await fetchJson<{ data: DailyReport }>(
        \`/api/reports/daily?date=\${encodeURIComponent(selectedDate)}\`
      );
      return res.data;
    },
  });

  return (
    <section
      aria-label="Ringkasan Omzet Harian Owner"
      className="rounded-xl border border-teal-300 bg-teal-50/70 p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-teal-800">
            Panel Eksekutif OWNER · Laporan Real-Time PostgreSQL
          </span>
          <h2 className="text-base font-bold text-slate-900">
            Ringkasan Omzet Harian TokoKarsa
          </h2>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <label htmlFor="report-date" className="font-semibold text-slate-700">
            Tanggal:
          </label>
          <input
            id="report-date"
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs"
          />
        </div>
      </div>

      {reportQuery.isLoading ? (
        <p className="mt-3 text-xs text-slate-600">Menghitung agregasi transaksi...</p>
      ) : reportQuery.error instanceof Error ? (
        <p className="mt-3 text-xs font-semibold text-red-700">
          {reportQuery.error.message}
        </p>
      ) : (
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-teal-200 bg-white p-3">
            <span className="text-xs text-slate-500">Jumlah Transaksi Lunas (PAID)</span>
            <p className="mt-0.5 font-mono text-lg font-bold tabular-nums text-slate-900">
              {reportQuery.data?.paidOrderCount ?? 0} Nota
            </p>
          </div>
          <div className="rounded-lg border border-teal-200 bg-white p-3">
            <span className="text-xs text-slate-500">Total Omzet Kotor (Termasuk PPN)</span>
            <p className="mt-0.5 font-mono text-lg font-bold tabular-nums text-teal-800">
              {formatRupiah(reportQuery.data?.grossRevenue ?? 0)}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}`,
          },
          {
            filePath: 'tokokarsa-pos/client/src/App.tsx',
            language: 'tsx',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi client/src/App.tsx versi puncak Capstone yang menyatukan Login RBAC, Katalog TanStack Query, Keranjang, dan Kartu Laporan Owner.',
            code: `import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { fetchJson } from './api/http';
import { DailyReportCard } from './components/DailyReportCard';
import { LoginPanel } from './components/LoginPanel';
import { PosLayout } from './components/PosLayout';
import { useBarcodeShortcut } from './hooks/useBarcodeShortcut';
import type {
  AuthUser,
  CartItem,
  CreateOrderPayload,
  OrderReceipt,
  Product,
} from './types/pos';
import {
  addItemToCart,
  calculateCartSummary,
  formatRupiah,
  updateItemQty,
} from './utils/cartMath';

export default function App() {
  const queryClient = useQueryClient();
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  useBarcodeShortcut(searchInputRef);

  useEffect(() => {
    fetchJson<{ data: AuthUser }>('/api/auth/me')
      .then((res) => setCurrentUser(res.data))
      .catch(() => setCurrentUser(null));
  }, []);

  const productsQuery = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const res = await fetchJson<{ data: Product[] }>('/api/products');
      return res.data;
    },
  });

  const checkoutMutation = useMutation({
    mutationFn: async (payload: CreateOrderPayload) => {
      const res = await fetchJson<{ data: OrderReceipt }>('/api/orders', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      return res.data;
    },
    onSuccess: async (receipt) => {
      setCart([]);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['products'] }),
        queryClient.invalidateQueries({ queryKey: ['daily-report'] }),
      ]);
      setFeedback({
        type: 'success',
        text: \`Nota \${receipt.invoiceNumber} sukses (\${receipt.status})! Total: \${formatRupiah(receipt.totalAmount)}\`,
      });
    },
    onError: (err: unknown) => {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal memproses pesanan.',
      });
    },
  });

  const products = productsQuery.data ?? [];

  const handleLogin = async (email: string, password: string) => {
    const res = await fetchJson<{ data: AuthUser }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setCurrentUser(res.data);
    setFeedback({
      type: 'success',
      text: \`Selamat bertugas, \${res.data.name} (\${res.data.role})!\`,
    });
  };

  const handleLogout = async () => {
    await fetchJson<{ data: { loggedOut: boolean } }>('/api/auth/logout', {
      method: 'POST',
    });
    setCurrentUser(null);
    setFeedback(null);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = normalizedQuery
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(normalizedQuery) ||
          p.sku.toLowerCase().includes(normalizedQuery)
      )
    : products;

  const summary = calculateCartSummary(cart);

  const handleAddProduct = (product: Product) => {
    setFeedback(null);
    setCart((prev) => addItemToCart(prev, product));
  };

  const handleChangeQty = (sku: string, nextQty: number) => {
    const product = products.find((p) => p.sku === sku);
    setCart((prev) => updateItemQty(prev, sku, nextQty, product?.stock));
  };

  const handleScanSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const raw = searchQuery.trim().toUpperCase();
    if (!raw) return;

    const exactProduct =
      products.find((p) => p.sku.toUpperCase() === raw) ??
      (filteredProducts.length === 1 ? filteredProducts[0] : undefined);

    if (!exactProduct) {
      setFeedback({
        type: 'error',
        text: \`SKU "\${raw}" tidak ditemukan di katalog.\`,
      });
      return;
    }

    handleAddProduct(exactProduct);
    setSearchQuery('');
  };

  const handleCheckout = () => {
    if (cart.length === 0 || checkoutMutation.isPending) return;
    if (!currentUser) {
      setFeedback({
        type: 'error',
        text: 'Silakan login terlebih dahulu di pojok kanan atas sebelum membayar.',
      });
      return;
    }
    setFeedback(null);
    checkoutMutation.mutate({
      items: cart.map((item) => ({ sku: item.sku, qty: item.qty })),
      paymentMethod: 'CASH',
    });
  };

  return (
    <PosLayout
      products={filteredProducts}
      cart={cart}
      summary={summary}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      onScanSubmit={handleScanSubmit}
      onAddProduct={handleAddProduct}
      onChangeQty={handleChangeQty}
      onClearCart={() => setCart([])}
      onCheckout={handleCheckout}
      isLoadingProducts={productsQuery.isLoading}
      productsError={
        productsQuery.error instanceof Error ? productsQuery.error.message : null
      }
      onRetryProducts={() => void productsQuery.refetch()}
      isSubmitting={checkoutMutation.isPending}
      feedbackMessage={feedback}
      searchInputRef={searchInputRef}
      headerSlot={
        <LoginPanel
          currentUser={currentUser}
          onLogin={handleLogin}
          onLogout={handleLogout}
        />
      }
      topBannerSlot={currentUser?.role === 'OWNER' ? <DailyReportCard /> : null}
    />
  );
}`,
          },
        ],
        verification:
          'Buka `http://localhost:3000`: saat login sebagai **Kasir** (`Klik Isi Kasir -> Masuk Sesi`), panel Laporan Eksekutif tersembunyi. Klik **Keluar**, lalu klik **Isi Owner -> Masuk Sesi**: panel **Ringkasan Omzet Harian TokoKarsa** langsung muncul menampilkan jumlah nota dan omzet Rupiah hari ini—dan saat Anda menambah transaksi baru, angka omzetnya langsung naik secara real-time!',
      },
      {
        id: 'f22-lab-4',
        title:
          'Uji RBAC Kasir (403) vs Owner (200), Jalankan Audit Akhir Produksi & Final Commit',
        goal: 'Memverifikasi pembatasan hak akses laporan di server, memastikan 0 penggunaan tipe any, serta lulus seluruh pemeriksaan tipe, unit test, dan production build.',
        terminalBlocks: [
          {
            label:
              'Blok 1 (Tab Terminal 3 di akar tokokarsa-pos) — Jalankan Seluruh Gerbang Kualitas Produksi Final',
            shellType: 'powershell',
            command: `npm --prefix server run typecheck
npm --prefix client run typecheck
npm --prefix client test
npm --prefix client run build`,
          },
          {
            label: 'Blok 2 (Tab Terminal 3) — Kunci Commit Puncak Capstone Fase 09',
            shellType: 'powershell',
            command: `git status
git add .
git commit -m "feat(phase-9): deliver owner daily revenue vertical slice and architecture spec"`,
          },
        ],
        verification:
          'Seluruh pemeriksaan lulus 100% hijau dan Anda resmi merampungkan pembangunan aplikasi web full-stack TokoKarsa POS dari folder kosong hingga arsitektur siap produksi!',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'Akses ditolak: fitur ini hanya untuk peran OWNER (HTTP 403)',
        cause: 'Sedang login menggunakan akun kasir@tokokarsa.id ketika memanggil /api/reports/daily.',
        fix: 'Itu bukti RBAC Anda bekerja sempurna! Klik Keluar di kanan atas lalu login memakai akun owner@tokokarsa.id (password: owner12345).',
      },
    ],
  },
};
