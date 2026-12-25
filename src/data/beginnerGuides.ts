import type { BeginnerSubmoduleGuide } from '../types';

export const BEGINNER_SUBMODULE_GUIDES: Record<string, BeginnerSubmoduleGuide> = {
  // ============================================================================
  // FASE 00 — PERSIAPAN DAPUR LOKAL & FONDASI BROWSER
  // ============================================================================
  'f16-m1': {
    plainExplanation:
      'Sebelum menulis satu baris kode pun, pemula sering bingung hal paling fisik: "Di mana saya mengetik perintah? Bagaimana cara membuat folder proyek yang benar?" Di sub-bab pertama ini, kita berkenalan dengan Terminal (kotak teks tempat kita memberi perintah langsung ke komputer) dan cara membagi rumah proyek kita menjadi dua ruangan terpisah: folder client/ untuk layar tampilan kasir di browser, dan folder server/ untuk mesin pengolah data di belakang layar.',
    reassurance:
      'Cara membuka Terminal di editor kode: jika memakai VS Code tekan Ctrl + ` (tombol di sebelah kiri angka 1), atau jika memakai IntelliJ / WebStorm tekan Alt + F12. Lihat tulisan di sebelah kiri kursor (misal PS C:\\Users\\nama\\Downloads>)—itu menunjukkan di folder mana Anda sedang berdiri sekarang. Jangan takut salah ketik; membuat folder lewat terminal sama persis hasilnya dengan klik kanan -> New Folder di Windows Explorer.',
    glossary: [
      {
        term: 'Terminal / PowerShell',
        plainMeaning:
          'Layar teks di dalam editor kode untuk menyuruh komputer membuat folder, menginstal paket, atau menyalakan server tanpa klik-klik mouse.',
      },
      {
        term: 'Node.js & npm',
        plainMeaning:
          'Node.js adalah mesin agar bahasa JavaScript bisa jalan di laptop (di luar browser). npm adalah "toko aplikasi" resminya untuk mengunduh kode pustaka siap pakai.',
      },
      {
        term: 'package.json',
        plainMeaning:
          'File KTP proyek yang mencatat daftar paket yang dipakai proyek beserta tombol perintah pintas ( seperti npm run dev ).',
      },
      {
        term: 'node_modules/',
        plainMeaning:
          'Folder gudang berisi ribuan file pustaka hasil unduhan npm install. Ukurannya besar, jadi tidak boleh diunggah ke GitHub.',
      },
      {
        term: 'Git (.git)',
        plainMeaning:
          'Mesin pencatat sejarah perubahan kode (seperti fitur Save Slot di game) supaya kalau kode rusak, kita bisa kembali ke kondisi sebelumnya.',
      },
    ],
  },
  'f14-m2': {
    plainExplanation:
      'Data barang dan uang transaksi kasir tidak boleh disimpan di memori sementara yang hilang saat laptop dimatikan. Kita butuh aplikasi "gudang brankas" bernama PostgreSQL yang hidup terus di latar belakang laptop Anda pada pintu nomor 5432. Di sub-bab ini kita mempelajari bedanya mesin gudang (PostgreSQL) dengan kabel penghubungnya (paket pg di Node.js), serta cara merangkai satu baris kalimat alamat kunci bernama DATABASE_URL agar server kita tahu cara masuk ke brankas tersebut.',
    reassurance:
      'Saat nanti Anda masuk ke program psql.exe di terminal dan diminta mengetik Password, layar memang sengaja diam membisu (tidak muncul huruf dan tidak muncul tanda bintang *). Itu fitur keamanan normal agar orang di sebelah Anda tidak bisa menghitung panjang password—cukup ketik passwordnya lalu tekan Enter!',
    glossary: [
      {
        term: 'Database Server (PostgreSQL)',
        plainMeaning:
          'Program gudang pencatat tabel data yang berjalan mandiri di laptop/server, terpisah dari kode website Anda.',
      },
      {
        term: 'Driver (paket pg)',
        plainMeaning:
          'Kabel penerjemah di dalam folder server/ agar kode Node.js mampu mengirim perintah SQL ke mesin PostgreSQL.',
      },
      {
        term: 'Port (misal :5432)',
        plainMeaning:
          'Nomor pintu kamar di dalam satu komputer. Laptop Anda adalah gedungnya (localhost), sedangkan 5432 adalah nomor pintu khusus kamar PostgreSQL.',
      },
      {
        term: 'Least Privilege',
        plainMeaning:
          'Kebiasaan aman membuat akun khusus aplikasi (tokokarsa) yang cuma boleh menyentuh satu database proyek ini, bukan memakai akun raja (postgres).',
      },
      {
        term: 'Connection String (DATABASE_URL)',
        plainMeaning:
          'Satu baris alamat lengkap berisi nama user, password, alamat komputer, nomor port, dan nama database tujuan.',
      },
    ],
  },
  'f16-m2': {
    plainExplanation:
      'Karena kita memisahkan ruang tampilan kasir (React di pintu nomor 3000) dan ruang dapur server (Express di pintu nomor 4000), browser otomatis curiga saat tampilan pintu 3000 mencoba meminta data ke pintu 4000. Fitur satpam bawaan browser ini bernama CORS. Di sini kita belajar cara memberi "surat izin resmi" di sisi server Express serta memasang jalur terowongan (Vite Proxy) supaya keduanya bisa mengobrol lancar tanpa pesan merah di browser.',
    reassurance:
      'Jika muncul pesan "Blocked by CORS policy" di browser, umumnya penyebabnya bukan kerusakan pada kode antarmuka. Pesan tersebut menunjukkan bahwa server backend belum memberikan izin origin/port untuk frontend, atau proses server belum berjalan.',
    glossary: [
      {
        term: 'localhost',
        plainMeaning:
          'Nama panggilan untuk komputer Anda sendiri (alamat angkanya 127.0.0.1). Hanya Anda di laptop itu yang bisa membukanya.',
      },
      {
        term: 'Origin (Asal Rumah)',
        plainMeaning:
          'Gabungan protokol + nama alamat + nomor port (contoh: http://localhost:3000). Beda nomor port saja sudah dianggap beda rumah oleh browser.',
      },
      {
        term: 'CORS (Cross-Origin Resource Sharing)',
        plainMeaning:
          'Surat izin resmi dari server belakang yang memberi tahu browser: "Tampilan dari port 3000 adalah teman saya, izinkan dia membaca data ini."',
      },
      {
        term: 'Dev Proxy (Vite Proxy)',
        plainMeaning:
          'Penerus pesan otomatis saat ngoding: tampilan cukup memanggil /api/health ke port 3000 sendiri, lalu Vite diam-diam meneruskannya ke port 4000.',
      },
    ],
  },
  'f15-m1': {
    plainExplanation:
      'Menulis password database langsung di dalam file kode program itu ibarat menempelkan PIN ATM di kaca depan toko—begitu kodenya diunggah ke GitHub, semua orang bisa mencurinya. Solusinya adalah menaruh semua kunci rahasia di sebuah file catatan khusus bernama .env yang hanya tinggal di laptop Anda. Kita juga mengenal skrip Migrasi SQL, yaitu file resep untuk mencetak tabel database secara otomatis.',
    reassurance:
      'Penting untuk pengguna Windows: selalu buat file .env dari panel kiri editor kode (klik kanan folder server -> New File -> ketik persis .env diawali titik). Jangan membuatnya lewat Notepad / klik kanan New Text Document di Windows Explorer, karena Windows sering diam-diam menamainya .env.txt sehingga tidak terbaca oleh server! Selain itu, jika Anda melihat kata async atau await di contoh kode sub-bab ini, anggap saja artinya "tunggu sampai database selesai menjawab"—kita akan membedahnya sampai tuntas dari nol di Fase 02.',
    glossary: [
      {
        term: 'Environment Variable (.env)',
        plainMeaning:
          'File teks rahasia tempat menyimpan password database dan nomor port di luar kode program utama.',
      },
      {
        term: '.gitignore',
        plainMeaning:
          'Daftar hitam berisi nama file/folder (seperti node_modules dan .env) yang dilarang ikut terunggah ke GitHub.',
      },
      {
        term: 'Connection Pool (pg.Pool)',
        plainMeaning:
          'Kolam berisi beberapa sambungan telepon ke database yang selalu siaga supaya server tidak lambat menelepon ulang dari nol tiap ada pembeli.',
      },
      {
        term: 'Migrasi SQL (Migration)',
        plainMeaning:
          'File bernomor urut (001_init.sql, 002_auth.sql) berisi perintah pembuatan tabel agar bentuk database selalu rapi dan seragam.',
      },
    ],
  },
  // ============================================================================
  // FASE 01 — CARA KERJA INTERNET & BROWSER
  // ============================================================================
  'f01-m1': {
    plainExplanation:
      'Setiap kali kamu membuka sebuah website, browser di laptop atau ponselmu sebenarnya sedang mengirim pesan permintaan (Request) ke komputer lain di pusat data yang disebut Server. Server lalu mengolah permintaan itu dan mengirim kembali balasannya (Response). Pola tanya-jawab inilah yang disebut arsitektur Client–Server.',
    reassurance:
      'Satu halaman web utuh biasanya terdiri dari beberapa file terpisah. Jadi wajar sekali bila sekali membuka halaman, browser otomatis mengirim banyak permintaan sekaligus untuk mengambil teks, warna, logika, dan gambar.',
    glossary: [
      {
        term: 'Client',
        plainMeaning:
          'Pihak yang meminta layanan atau halaman web, umumnya browser (Chrome, Edge, Firefox) di laptop atau ponsel pengguna.',
      },
      {
        term: 'Server',
        plainMeaning:
          'Komputer pelayan di pusat data yang hidup terus 24 jam untuk menerima permintaan dan mengirim balik data/halaman.',
      },
      {
        term: 'Request',
        plainMeaning:
          'Pesan permintaan yang dikirim oleh browser (Client) menuju Server.',
      },
      {
        term: 'Response',
        plainMeaning:
          'Pesan jawaban yang dikirim balik oleh Server kepada browser setelah permintaan diproses.',
      },
    ],
  },
  'f01-m2': {
    plainExplanation:
      'URL adalah alamat lengkap sebuah halaman di internet yang tersusun dari bagian-bagian rapi: protokol (https://), domain (tokokarsa.id), path (/katalog/kopi), query string (?kategori=arabika&halaman=2), dan fragment (#promo). Karena komputer berkomunikasi memakai alamat angka (IP), sistem bernama DNS bertugas seperti buku telepon yang menerjemahkan nama domain menjadi alamat IP.',
    reassurance:
      'Kamu tidak perlu menghafal nomor IP server mana pun. Cukup kenali bagian-bagian URL dan ingat satu aturan penting: bagian di belakang tanda pagar (#) hanya dibaca browser dan tidak pernah dikirim ke server.',
    glossary: [
      {
        term: 'URL',
        plainMeaning:
          'Uniform Resource Locator — alamat lengkap yang menunjukkan lokasi sebuah halaman atau file di internet.',
      },
      {
        term: 'Domain',
        plainMeaning:
          'Nama situs yang mudah diingat manusia, misalnya tokokarsa.id.',
      },
      {
        term: 'Alamat IP',
        plainMeaning:
          'Identitas numerik unik milik sebuah komputer/server di jaringan internet (contoh dokumentasi: 203.0.113.10).',
      },
      {
        term: 'DNS (Domain Name System)',
        plainMeaning:
          'Buku telepon internet yang menerjemahkan nama domain menjadi alamat IP numerik.',
      },
      {
        term: 'Query String & Fragment (#)',
        plainMeaning:
          'Query diawali tanda ? untuk mengirim filter ke server (dipisahkan & bila banyak); Fragment diawali # dan hanya dipakai browser untuk menggulir layar.',
      },
    ],
  },
  'f01-m3': {
    plainExplanation:
      'HTTP adalah bahasa aturan surat-menyurat antara browser dan server. Di Fase 01 ini cukup kenali dua kata kerja utamanya: GET untuk meminta atau membaca data, dan POST untuk mengirim data baru. Setiap jawaban server membawa stempel 3 angka (Status Code): 200 berarti sukses, 404 berarti alamat tidak ditemukan, dan 500 berarti server sedang bermasalah. Huruf S pada HTTPS menandakan pesan dikunci enkripsi agar aman di Wi-Fi publik.',
    reassurance:
      'Jangan cemas dengan banyaknya istilah HTTP di luar sana. Di tahap awal ini kuasai dulu GET vs POST, angka 200/404/500, dan arti HTTPS. Detail lengkap header dan metode lain akan dipelajari bertahap di Fase 13.',
    glossary: [
      {
        term: 'HTTP',
        plainMeaning:
          'HyperText Transfer Protocol — aturan format pesan permintaan dan balasan antara browser dan server.',
      },
      {
        term: 'Header HTTP',
        plainMeaning:
          'Bagian label atau catatan ringkas di atas pesan HTTP (misalnya metode, alamat tujuan, dan status balasan) sebelum isi utama halaman.',
      },
      {
        term: 'GET vs POST',
        plainMeaning:
          'GET dipakai untuk meminta/membaca halaman atau data; POST dipakai untuk mengirim data baru seperti formulir pesanan atau login.',
      },
      {
        term: 'Status Code (200 / 404 / 500)',
        plainMeaning:
          'Kode 3 digit balasan server: 200 (2xx) berarti berhasil, 404 (4xx) berarti tidak ditemukan, dan 500 (5xx) berarti gangguan di sisi server.',
      },
      {
        term: 'HTTPS (TLS)',
        plainMeaning:
          'Versi aman dari HTTP yang membungkus data memakai enkripsi (TLS) agar tidak mudah diintip penyadap di jaringan Wi-Fi publik.',
      },
    ],
  },
  'f01-m4': {
    plainExplanation:
      'DevTools adalah ruang rontgen bawaan Chrome, Edge, dan Firefox yang dibuka dengan F12 atau Ctrl + Shift + I. Sebagai pemula, cukup fokus ke tiga tab: Elements (melihat struktur HTML), Console (melihat pesan log/error), dan Network (melihat seluruh request HTTP beserta status code-nya).',
    reassurance:
      'Tenang, mengutak-atik tampilan di DevTools tidak akan pernah merusak website asli milik siapa pun. Semua perubahan hanya sementara di layarmu dan langsung kembali normal begitu halaman di-refresh.',
    glossary: [
      {
        term: 'DevTools (Developer Tools)',
        plainMeaning:
          'Alat inspeksi bawaan browser untuk melihat struktur halaman, log error, dan daftar request jaringan secara aman.',
      },
      {
        term: 'Tab Elements (Firefox: Inspector)',
        plainMeaning:
          'Bagian DevTools yang menampilkan susunan kerangka HTML dan tampilan halaman yang sedang dibuka.',
      },
      {
        term: 'Tab Console',
        plainMeaning:
          'Bagian DevTools untuk membaca catatan log, pesan error merah halaman, dan mencoba hitungan sederhana.',
      },
      {
        term: 'Tab Network',
        plainMeaning:
          'Bagian DevTools yang merekam setiap request HTTP beserta kolom Name, Status, Type, dan Time (perlu muat ulang dengan Ctrl + R).',
      },
      {
        term: 'Disable cache',
        plainMeaning:
          'Kotak centang di tab Network agar browser mengambil ulang file secara penuh dari server saat halaman di-refresh, bukan memakai salinan lama.',
      },
    ],
  },
  'f01-m5': {
    plainExplanation:
      'Sub-modul penutup ini merangkai seluruh pelajaran Fase 01 menjadi satu perjalanan utuh sejak kamu mengetik URL sampai halaman muncul: DNS mencari alamat IP, TCP membuka jalur koneksi andal, TLS memasang enkripsi HTTPS, browser mengambil file HTML awal, lalu mengambil CSS, JS, dan gambar, hingga akhirnya melakukan Render ke layar.',
    reassurance:
      'Cukup pahami urutan logisnya saja—tidak perlu menghafal detail paket jaringan. Begitu urutan ini jelas, kamu akan jauh lebih tenang saat melihat error karena langsung tahu di tahap mana masalah terjadi.',
    glossary: [
      {
        term: 'TCP (Transmission Control Protocol)',
        plainMeaning:
          'Aturan jalur koneksi yang memastikan potongan data sampai ke tujuan dengan utuh dan berurutan.',
      },
      {
        term: 'TLS (Transport Layer Security)',
        plainMeaning:
          'Lapisan keamanan yang memeriksa sertifikat situs dan mengunci enkripsi pada koneksi HTTPS.',
      },
      {
        term: 'Sertifikat Keamanan',
        plainMeaning:
          'Kartu identitas digital resmi milik sebuah situs web yang diperiksa browser saat koneksi HTTPS dimulai.',
      },
      {
        term: 'Aset Pendukung (CSS, JS, gambar)',
        plainMeaning:
          'File tambahan yang diminta browser setelah membaca file HTML awal agar tampilan, interaksi, dan foto muncul lengkap.',
      },
      {
        term: 'Render',
        plainMeaning:
          'Tahap akhir saat browser menggabungkan HTML, CSS, dan JavaScript lalu menggambar halaman utuh di layar.',
      },
    ],
  },
  'f13-m1': {
    plainExplanation:
      'Setelah jalur tersambung, browser dan server berkomunikasi dengan bahasa surat resmi bernama HTTP. Setiap surat permintaan punya Kata Kerja tujuan (GET untuk minta daftar barang, POST untuk kirim pesanan baru), Amplop Keterangan (Headers), Isi Surat (Body JSON), dan Kode Angka Jawaban dari server (200 artinya sukses, 400 artinya salah isi form, 401 belum login, 500 mesin server bermasalah).',
    reassurance:
      'Hafalkan saja kepala angkanya: kepala 2xx berarti Kabar Baik (Sukses), kepala 4xx berarti Salah Pengirim/Browser (data kurang atau belum login), dan kepala 5xx berarti Salah Dapur Server (bug di kode backend atau database mati).',
    glossary: [
      {
        term: 'HTTP Method (GET, POST, PATCH, DELETE)',
        plainMeaning:
          'Label niat pada surat permintaan: GET cuma membaca data, POST membuat data baru, PATCH mengubah sebagian data, DELETE menghapus.',
      },
      {
        term: 'HTTP Headers',
        plainMeaning:
          'Catatan di luar amplop surat, misalnya memberi tahu "isi surat ini berformat JSON" (Content-Type: application/json).',
      },
      {
        term: 'Payload / Body JSON',
        plainMeaning:
          'Isi muatan data yang dikirim di dalam surat HTTP, ditulis dalam format teks terstruktur kurung kurawal { "sku": "KOPI-01", "qty": 2 }.',
      },
      {
        term: 'HTTP Status Code',
        plainMeaning:
          'Kode 3 angka balasan server agar browser langsung tahu apakah permintaan berhasil (200/201) atau ditolak (400/401/403/404/500).',
      },
    ],
  },
  // ============================================================================
  // FASE 02 — HTML DARI NOL
  // ============================================================================
  'f02-m1': {
    plainExplanation:
      'HTML adalah bahasa penanda untuk menyusun kerangka halaman web. Setiap bagian halaman dibungkus dengan tag pembuka dan tag penutup (seperti <h1>...</h1>), kecuali elemen kosong khusus seperti <meta> atau <img>. Semua dokumen HTML5 diawali <!DOCTYPE html>, lalu dibagi dua ruang: <head> untuk pengaturan di balik layar dan <body> untuk seluruh isi yang tampak di browser.',
    reassurance:
      'Kamu tidak perlu menghafal seluruh daftar tag HTML hari ini. Mulai dari kerangka dasar, lalu biasakan menekan Ctrl + S dan melihat hasilnya berubah otomatis lewat Live Server di VS Code.',
    glossary: [
      {
        term: 'HTML',
        plainMeaning:
          'HyperText Markup Language — bahasa penanda struktur dokumen web, bukan bahasa pemrograman.',
      },
      {
        term: 'Tag vs Elemen',
        plainMeaning:
          'Tag adalah penanda seperti <p> atau </p>; Elemen adalah satu kesatuan lengkap dari tag pembuka, isi, hingga tag penutup.',
      },
      {
        term: 'Atribut',
        plainMeaning:
          'Informasi tambahan di dalam tag pembuka berbentuk nama="nilai", misalnya lang="id".',
      },
      {
        term: 'Void Element',
        plainMeaning:
          'Elemen HTML tanpa isi dan tanpa tag penutup, contohnya <meta>, <br>, <hr>, <img>, dan <input>.',
      },
      {
        term: 'Nesting',
        plainMeaning:
          'Aturan menyusun tag di dalam tag lain: tag yang dibuka paling terakhir wajib ditutup paling pertama.',
      },
    ],
  },
  'f02-m2': {
    plainExplanation:
      'Di sini kamu belajar menyusun isi nyata: judul berjenjang (<h1>–<h6>), paragraf (<p>), daftar poin/nomor (<ul>/<ol>), tautan (<a href>), serta gambar (<img src alt>). Kunci yang paling sering membuat pemula tersandung adalah path relatif pada gambar dan tautan antar-halaman: ./ berarti mulai dari folder saat ini, sedangkan ../ berarti naik satu folder.',
    reassurance:
      'Kalau gambar tiba-tiba tidak muncul (ikon pecah), jangan panik—9 dari 10 kali penyebabnya hanya salah path relatif atau beda huruf besar/kecil pada nama file.',
    glossary: [
      {
        term: 'Heading (<h1>–<h6>)',
        plainMeaning:
          'Enam tingkatan judul dokumen berdasarkan peran strukturnya, bukan sekadar ukuran huruf.',
      },
      {
        term: 'Daftar <ul> & <ol>',
        plainMeaning:
          '<ul> untuk daftar poin tak berurutan dan <ol> untuk daftar bernomor; setiap butirnya dibungkus <li>.',
      },
      {
        term: 'Tautan Jangkar (#)',
        plainMeaning:
          'Tautan seperti href="#katalog" yang menggulir layar ke bagian ber-id sama di halaman yang sama.',
      },
      {
        term: 'Path Relatif (./ & ../)',
        plainMeaning:
          'Alamat lokasi file relatif terhadap posisi file HTML sekarang: ./ untuk folder sama, ../ untuk naik satu folder.',
      },
      {
        term: 'Atribut alt',
        plainMeaning:
          'Teks deskripsi singkat pada <img> yang tampil jika gambar gagal dimuat dan dibacakan oleh pembaca layar.',
      },
    ],
  },
  'f02-m3': {
    plainExplanation:
      'HTML5 menyediakan tag bermakna (semantik) seperti <header> untuk kepala halaman, <nav> untuk menu navigasi, <main> untuk isi utama, <section> untuk pengelompokan topik, <article> untuk konten mandiri, <aside> untuk informasi sampingan, dan <footer> untuk kaki halaman. Memakai tag yang tepat membuat struktur halaman mudah dipahami manusia, browser, pembaca layar, dan mesin pencari.',
    reassurance:
      'Kapan boleh memakai <div> atau <span>? Cukup pakai keduanya sebagai pembungkus netral ketika memang tidak ada tag semantik yang cocok. Tidak perlu bingung menghafal segalanya—bayangkan memberi label rapi pada kardus barang.',
    glossary: [
      {
        term: 'HTML Semantik',
        plainMeaning:
          'Penggunaan nama tag HTML sesuai arti aslinya (<header>, <nav>, <main>, <footer>) alih-alih membungkus semua dengan <div>.',
      },
      {
        term: 'Div Soup',
        plainMeaning:
          'Kebiasaan buruk menumpuk terlalu banyak tag <div> tanpa label semantik sehingga struktur halaman sulit dibaca.',
      },
      {
        term: 'Pohon DOM',
        plainMeaning:
          'Susunan cabang elemen HTML yang dibentuk browser di memori dan dapat dilihat di tab Elements DevTools.',
      },
      {
        term: 'Landmark <main>',
        plainMeaning:
          'Landmark adalah penanda area utama halaman bagi pembaca layar. Khusus <main> adalah wadah tunggal konten inti halaman; dalam satu halaman aktif sebaiknya hanya ada satu <main>.',
      },
      {
        term: 'aria-label',
        plainMeaning:
          'Atribut label tambahan untuk pembaca layar agar jelas membedakan fungsi elemen (misalnya saat ada lebih dari satu <nav>).',
      },
      {
        term: '<div> & <span>',
        plainMeaning:
          'Wadah umum tanpa makna khusus: <div> untuk blok besar, <span> untuk potongan teks di tengah kalimat.',
      },
    ],
  },
  'f02-m4': {
    plainExplanation:
      'Untuk data yang memang berbentuk baris dan kolom—seperti daftar harga, stok barang, atau jadwal—kita menggunakan <table>. Pisahkan tabel dengan rapi menjadi <caption> (judul), <thead> (kepala kolom), <tbody> (isi data), dan <tfoot> (baris ringkasan). Jika satu sel perlu melebar menutupi beberapa kolom sekaligus, gunakan atribut colspan.',
    reassurance:
      'Cukup pastikan jumlah kolom di setiap baris selalu sama. Misalnya pada tabel 4 kolom, jika di baris total ada 1 sel angka di kanan, maka sel judul di kirinya memakai colspan="3" (3 + 1 = 4).',
    glossary: [
      {
        term: 'Data Tabular',
        plainMeaning:
          'Informasi yang secara alami tersusun dalam baris dan kolom, seperti katalog harga dan laporan stok.',
      },
      {
        term: '<thead>, <tbody> & <tfoot>',
        plainMeaning:
          'Tiga bagian pengelompokan tabel untuk memisahkan baris judul kolom, isi data, dan ringkasan akhir.',
      },
      {
        term: '<th scope="...">',
        plainMeaning:
          'Sel judul tabel dengan scope="col" (judul kolom) atau scope="row" (judul baris) agar jelas bagi pembaca layar.',
      },
      {
        term: 'colspan',
        plainMeaning:
          'Atribut pada <th> atau <td> untuk menggabungkan beberapa sel kolom secara mendatar.',
      },
    ],
  },
  'f02-m5': {
    plainExplanation:
      'Formulir HTML (<form>) mengumpulkan masukan dari pengguna—misalnya formulir kontak atau pesanan Toko Karsa. Setiap kolom isian harus memiliki pasangan <label for="id-sama"> agar ramah keyboard dan pembaca layar, atribut name sebagai kunci data saat dikirim, serta atribut required untuk kolom wajib. Di dalam form, biasakan selalu menulis atribut type secara jelas pada setiap tombol <button>.',
    reassurance:
      'Hati-hati pada satu jebakan klasik: tombol <button> di dalam <form> tanpa atribut type akan otomatis dianggap tombol kirim (submit). Cukup biasakan menulis type="submit", type="button", atau type="reset".',
    glossary: [
      {
        term: 'Atribut for & id',
        plainMeaning:
          'Pengait antara <label for="x"> dengan kontrol <input id="x"> agar teks label dapat diklik untuk memfokuskan input.',
      },
      {
        term: 'Atribut name',
        plainMeaning:
          'Nama kunci data milik kolom isian ketika formulir dikirim menuju server.',
      },
      {
        term: 'Atribut required',
        plainMeaning:
          'Penanda validasi dasar HTML agar pengguna tidak mengirim kolom penting dalam keadaan kosong.',
      },
      {
        term: 'Kontrol <select> & <textarea>',
        plainMeaning:
          '<select> membuat daftar pilihan dropdown (<option>), sedangkan <textarea> menyediakan kotak pesan banyak baris.',
      },
      {
        term: 'Tipe <button>',
        plainMeaning:
          'Tiga jenis tombol form: submit (kirim data), reset (kosongkan isian), dan button (aksi biasa tanpa mengirim).',
      },
    ],
  },
  'f02-m6': {
    plainExplanation:
      'Di balik layar bagian <head>, beberapa baris tag meta membantu halaman tampil pas di layar ponsel (viewport), menampilkan karakter huruf yang benar (charset), dan memudahkan mesin pencari merangkum isi situs (title & meta description). Digabung dengan kebiasaan aksesibilitas—alt gambar, label form, urutan heading bertahap, serta fokus keyboard—halaman HTML-mu langsung siap diakses semua orang.',
    reassurance:
      'Kamu dapat menguji aksesibilitas paling dasar dalam 10 detik: taruh mouse di meja, lalu tekan tombol Tab di keyboard. Jika semua tautan dan tombol dapat dijangkau dengan urutan rapi, fondasimu sudah benar.',
    glossary: [
      {
        term: 'Meta Viewport',
        plainMeaning:
          'Tag <meta name="viewport"> yang memastikan lebar halaman mengikuti layar ponsel sehingga teks tidak menjadi terlalu kecil.',
      },
      {
        term: 'Meta Description',
        plainMeaning:
          'Kalimat ringkasan singkat isi halaman di dalam <head> yang sering tampil di hasil pencarian.',
      },
      {
        term: 'Aksesibilitas (a11y)',
        plainMeaning:
          'Praktik membuat halaman web dapat digunakan nyaman oleh semua orang, termasuk pengguna keyboard dan pembaca layar.',
      },
      {
        term: 'SEO Dasar',
        plainMeaning:
          'Search Engine Optimization — menata judul, meta, heading, dan tautan agar halaman mudah dipahami mesin pencari.',
      },
      {
        term: 'Gambar Dekoratif (alt="")',
        plainMeaning:
          'Pengisian atribut alt kosong pada gambar murni hiasan supaya tidak membebani pembaca layar.',
      },
    ],
  },
  'f03-m1': {
    plainExplanation:
      'Jika HTML di Fase 02 adalah kerangka ruangan rumah, CSS adalah cat tembok, lantai, dan kerapian tampilannya. Di sub-modul ini kamu belajar tiga cara memasang CSS (inline, internal, eksternal) lalu membiasakan diri memakai file terpisah styles.css agar semua halaman Toko Karsa punya gaya seragam. Kamu juga belajar memilih elemen sasaran memakai selector tag, class, ID, dan kombinator sederhana.',
    reassurance:
      'Tidak perlu menghafal semua jenis kombinator sekaligus. Dalam praktik harian, hampir 80% waktumu cukup memakai selector class (.nama-class) karena paling aman dan mudah dipakai ulang.',
    glossary: [
      {
        term: 'CSS (Cascading Style Sheets)',
        plainMeaning:
          'Bahasa aturan untuk mengatur tampilan visual dokumen HTML seperti warna, huruf, jarak, garis tepi, dan posisi elemen.',
      },
      {
        term: 'CSS Eksternal (<link rel="stylesheet">)',
        plainMeaning:
          'Standar proyek nyata yang menyimpan seluruh aturan gaya di file terpisah berekstensi .css lalu dihubungkan dari <head>.',
      },
      {
        term: 'Selector (Tag / Class / ID)',
        plainMeaning:
          'Penanda elemen HTML mana yang ingin diberi gaya: nama tag (p), titik untuk class (.kartu), atau pagar untuk ID (#katalog).',
      },
      {
        term: 'Kombinator',
        plainMeaning:
          'Cara menggabungkan dua selector berdasarkan hubungan posisi di HTML, seperti spasi (di dalam), > (anak langsung), dan + (tepat sesudahnya).',
      },
      {
        term: 'Grouping Selector (,)',
        plainMeaning:
          'Memisahkan beberapa selector dengan koma agar mereka berbagi satu blok aturan gaya yang sama tanpa ditulis ulang.',
      },
    ],
  },
  'f03-m2': {
    plainExplanation:
      'Warna yang enak dilihat dan huruf yang nyaman dibaca membuat halaman web langsung terasa profesional meski tata letaknya masih sederhana. Kamu belajar membedakan format warna Hex, RGB/RGBA, dan HSL, menyusun daftar huruf cadangan (font stack) agar tampilan tetap rapi bila huruf utama gagal dimuat, serta mengatur jarak antarbaris (line-height) supaya paragraf tidak tampak sesak.',
    reassurance:
      'Kunci keterbacaan paling cepat bagi pemula hanya dua: pastikan teks gelap berada di atas latar terang (atau sebaliknya), lalu pasang line-height: 1.6 pada body.',
    glossary: [
      {
        term: 'Hex / RGB / HSL',
        plainMeaning:
          'Tiga format penulisan warna di CSS. Hex (#0F2942) paling ringkas; RGBA bisa mengatur transparansi; HSL memudahkan mengatur terang-gelap warna.',
      },
      {
        term: 'Font Stack (Fallback)',
        plainMeaning:
          'Daftar urutan huruf cadangan di properti font-family supaya browser tetap punya pilihan rapi jika font pertama tidak tersedia.',
      },
      {
        term: 'Google Fonts',
        plainMeaning:
          'Layanan pustaka huruf gratis yang dapat dimuat lewat tag <link> di dalam <head> sebelum file styles.css.',
      },
      {
        term: 'line-height',
        plainMeaning:
          'Tinggi ruang tiap baris teks; ditulis tanpa satuan (misal 1.6) agar selalu mengikuti ukuran huruf secara proporsional.',
      },
      {
        term: 'Kontras Warna',
        plainMeaning:
          'Perbedaan tingkat terang-gelap antara warna teks dan warna latarnya sehingga tulisan tetap jelas dibaca.',
      },
    ],
  },
  'f03-m3': {
    plainExplanation:
      'Setiap ukuran di CSS butuh satuan angka. Sebagian bersifat tetap (px), sedangkan yang lain bersifat fleksibel mengikuti ukuran induk, ukuran huruf utama, atau ukuran layar pengunjung (%, rem, em, vw, vh, dan dvh). Memilih satuan yang tepat membuat halaman tetap nyaman saat dizoom maupun dibuka dari layar ponsel yang kecil.',
    reassurance:
      'Aturan praktis pemula: pakai rem untuk ukuran font dan jarak ruang (padding di dalam dan margin di luar), px untuk garis border tipis (1px), dan % untuk lebar fleksibel gambar.',
    glossary: [
      {
        term: 'px (Piksel CSS)',
        plainMeaning:
          'Satuan tetap yang paling cocok untuk detail kecil seperti garis tepi border 1px atau lengkung sudut 6px.',
      },
      {
        term: 'rem (Root em)',
        plainMeaning:
          'Satuan relatif terhadap ukuran huruf <html> (bawaan 16px) sehingga otomatis menghormati pengaturan zoom pengguna.',
      },
      {
        term: 'em',
        plainMeaning:
          'Satuan relatif terhadap ukuran huruf induk (atau elemen sendiri); hati-hati karena nilainya bisa berlipat bila dipakai bersarang.',
      },
      {
        term: 'Persen (%)',
        plainMeaning:
          'Ukuran relatif terhadap elemen induknya, sangat berguna pada gambar (max-width: 100%) agar tidak menembus keluar layar.',
      },
      {
        term: 'vw / vh / dvh',
        plainMeaning:
          'Satuan mengikuti lebar/tinggi layar browser. Di ponsel, dvh lebih aman daripada vh karena memperhitungkan bilah alamat browser.',
      },
    ],
  },
  'f03-m4': {
    plainExplanation:
      'Di mata CSS, setiap elemen di layar web sebenarnya adalah sebuah kotak persegi panjang berlapis empat (Box Model): Isi terdalam (Content), Bantalan dalam (Padding), Garis tepi (Border), dan Jarak luar antar-kotak (Margin). Dengan menambahkan satu baris box-sizing: border-box, lebar kotak yang kamu tulis tidak lagi membengkak diam-diam saat ditambah padding atau garis tepi.',
    reassurance:
      'Bingung membedakan Padding vs Margin? Ingat saja bingkai foto: Padding adalah ruang putih di DALAM bingkai antara foto dan kayu bingkai, sedangkan Margin adalah jarak tembok di LUAR bingkai antara foto pertama dengan foto sebelahnya.',
    glossary: [
      {
        term: 'Box Model (Padding vs Margin)',
        plainMeaning:
          'Padding memberi napas ruang di dalam batas kotak; Margin memberi jarak dorong di luar batas kotak terhadap elemen tetangga.',
      },
      {
        term: 'box-sizing: border-box',
        plainMeaning:
          'Aturan wajib CSS modern agar ukuran lebar kotak sudah menghitung padding dan garis tepi (margin tetap di luar perhitungan width).',
      },
      {
        term: 'Universal Selector (*) & Pseudo-element (::before/::after)',
        plainMeaning:
          '* memilih semua elemen HTML di halaman; ::before dan ::after adalah bagian tambahan buatan CSS sebelum/sesudah isi elemen.',
      },
      {
        term: 'Shorthand (4 Arah)',
        plainMeaning:
          'Penulisan singkat padding/margin berurutan searah jarum jam: Atas, Kanan, Bawah, Kiri.',
      },
      {
        term: 'Margin Collapsing',
        plainMeaning:
          'Perilaku browser yang melebur dua margin vertikal bersentuhan menjadi satu nilai terbesar, bukan menjumlahkannya.',
      },
      {
        term: 'margin: 0 auto',
        plainMeaning:
          'Cara klasik memusatkan elemen blok berlebar terbatas (misal max-width: 52rem) tepat di tengah layar secara mendatar.',
      },
    ],
  },
  'f03-m5': {
    plainExplanation:
      'Saat sebuah aturan warna seolah "bandel" tidak mau berubah, browser sebenarnya sedang menjalankan mekanisme payung Cascade (menimbang Origin/!important -> Inline -> Specificity -> Urutan penulisan paling bawah) dan pewarisan Inheritance (properti teks diwariskan ke elemen anak, sedangkan properti kotak tidak).',
    reassurance:
      'Trik terbaik saat style tidak berubah adalah membuka tab Elements -> panel Styles di DevTools: aturan yang kalah akan langsung terlihat dicoret sehingga kamu tidak perlu menebak.',
    glossary: [
      {
        term: 'Specificity (Prioritas CSS)',
        plainMeaning:
          'Sistem skor 4 angka (Inline, ID, Class/Pseudo-class, Tag) penentu aturan mana yang menang saat dua selector menarget elemen sama.',
      },
      {
        term: 'Cascade',
        plainMeaning:
          'Algoritma payung CSS yang memutuskan aturan pemenang secara bertahap: Origin/!important -> Inline -> Specificity -> Urutan penulisan (baris bawah menang bila seri).',
      },
      {
        term: 'Inheritance (Pewarisan)',
        plainMeaning:
          'Turunan otomatis properti teks (color, font-family, line-height) dari elemen induk ke anak; margin/padding/border tidak diwariskan.',
      },
      {
        term: '!important',
        plainMeaning:
          'Penanda pemaksa yang mengacaukan urutan normal CSS; sebaiknya dihindari agar stylesheet tidak sulit dirawat.',
      },
    ],
  },
  'f03-m6': {
    plainExplanation:
      'Properti display menentukan apakah sebuah elemen menempati satu baris sendiri (block), mengalir menyamping di dalam teks (inline), atau gabungan keduanya (inline-block). Setelah itu, properti position dan z-index memungkinkanmu mengunci header agar tetap menempel saat halaman digulir (sticky) atau menaruh lencana Promo tepat di pojok kartu (relative + absolute).',
    reassurance:
      'Ingat satu pasangan wajib yang paling sering menyelamatkan pemula: setiap kali kamu menulis position: absolute pada anak (misal badge), pastikan kartu induknya diberi position: relative.',
    glossary: [
      {
        term: 'display: block / inline / inline-block',
        plainMeaning:
          'block mengambil satu baris penuh; inline mengalir dalam kalimat dan abaikan width/height; inline-block sebaris namun bisa diberi padding dan ukuran penuh.',
      },
      {
        term: 'display: none vs visibility: hidden',
        plainMeaning:
          'display: none menghapus elemen beserta ruang kosongnya; visibility: hidden menyembunyikan tampilan namun ruangnya tetap ada.',
      },
      {
        term: 'position: relative & absolute',
        plainMeaning:
          'relative menjaga elemen tetap di alur sekaligus menjadi patokan koordinat bagi elemen anak ber-position: absolute.',
      },
      {
        term: 'position: sticky & fixed',
        plainMeaning:
          'sticky ikut menempel saat halaman digulir melewati batas (misal top: 0); fixed menempel permanen di layar browser.',
      },
      {
        term: 'z-index',
        plainMeaning:
          'Penentu urutan tumpukan depan-belakang untuk elemen ber-position selain static (angka lebih besar tampil lebih di depan).',
      },
    ],
  },
  'f03-m7': {
    plainExplanation:
      'Di sub-modul penutup CSS Dasar ini kamu menghidupkan tombol dan tautan memakai umpan balik :hover, :active, dan :focus-visible, memperhalus perpindahan warna dengan transition yang terarah, lalu mengumpulkan seluruh kode warna merek Toko Karsa ke dalam satu blok CSS Variables (:root) agar mudah diubah kapan saja.',
    reassurance:
      'Jangan pernah menghapus garis fokus tombol dengan outline: none tanpa gantinya. Pasang :focus-visible agar pengguna mouse tetap melihat desain bersih dan pengguna keyboard (Tab) tetap tahu posisi fokusnya.',
    glossary: [
      {
        term: 'Pseudo-class (:hover, :active, :focus-visible)',
        plainMeaning:
          'Kondisi khusus elemen saat diarahkan mouse (:hover), ditekan (:active), atau dipilih lewat navigasi keyboard (:focus-visible).',
      },
      {
        term: 'transition',
        plainMeaning:
          'Efek perubahan halus dari satu nilai CSS ke nilai lain; sebutkan properti spesifik (hindari transition: all).',
      },
      {
        term: 'CSS Custom Properties (--variabel)',
        plainMeaning:
          'Variabel penyimpan kode warna atau ukuran terpusat di CSS (didefinisikan di :root) dan dipanggil memakai var(--nama).',
      },
      {
        term: 'border-radius & box-shadow',
        plainMeaning:
          'border-radius membulatkan sudut kotak; box-shadow memberi bayangan lembut di sekeliling permukaan kartu.',
      },
    ],
  },
  'f04-m1': {
    plainExplanation:
      'Setelah mengenal Box Model di Fase 03, sekarang kamu mulai menata posisi beberapa kotak sekaligus. Flexbox I membantu merapikan elemen dalam satu sumbu—baik satu baris mendatar (row) maupun satu kolom menurun (column). Cukup aktifkan display: flex pada elemen induk, lalu kendalikan jarak dan perataan lewat justify-content (sepanjang arah utama) dan align-items (tegak lurus arah utama).',
    reassurance:
      'Hampir semua pemula sempat tertukar antara justify-content dan align-items. Kuncinya cuma satu: selalu cek dulu flex-direction-nya—row berarti justify-content mengatur kiri–kanan, sedangkan column memutarnya menjadi atas–bawah.',
    glossary: [
      {
        term: 'Flex Container & Flex Item',
        plainMeaning:
          'Container adalah elemen induk yang diberi display: flex; item adalah anak langsung yang ikut ditata di dalamnya.',
      },
      {
        term: 'Main Axis',
        plainMeaning:
          'Sumbu utama tempat item berjajar mengikuti flex-direction (bawaan mendatar untuk row, vertikal untuk column).',
      },
      {
        term: 'Cross Axis',
        plainMeaning:
          'Sumbu silang yang selalu tegak lurus terhadap Main Axis, diatur oleh align-items.',
      },
      {
        term: 'justify-content',
        plainMeaning:
          'Properti pada container untuk membagi ruang dan meratakan item di sepanjang Main Axis (misal center atau space-between).',
      },
      {
        term: 'align-items',
        plainMeaning:
          'Properti pada container untuk meratakan item di sepanjang Cross Axis (misal stretch, center, atau baseline).',
      },
    ],
  },
  'f04-m2': {
    plainExplanation:
      'Di Flexbox II kamu belajar menjaga barisan elemen tetap luwes ketika ukuran layar berubah. flex-wrap: wrap mengizinkan item turun ke baris baru alih-alih tergencet, gap memberi celah seragam tanpa repot menghitung margin tepi, sedangkan flex-grow, flex-shrink, dan flex-basis mengatur siapa yang boleh melar, menyusut, atau terkunci pada ukuran tertentu.',
    reassurance:
      'Untuk pemakaian harian kamu jarang perlu menghafal ketiga angka panjangnya. Cukup ingat dua pola emas: flex: 1 (1 1 0%, membagi ruang container secara sama rata) dan flex: 0 0 240px (kunci tepat 240px).',
    glossary: [
      {
        term: 'flex-wrap: wrap',
        plainMeaning:
          'Aturan agar flex item yang tidak muat dalam satu baris otomatis turun ke baris berikutnya.',
      },
      {
        term: 'gap',
        plainMeaning:
          'Pengatur jarak sela seragam antarbaris dan antarkolom item langsung dari elemen induk.',
      },
      {
        term: 'flex-grow / flex-shrink / flex-basis',
        plainMeaning:
          'Tiga aturan ukuran item: grow (jatah melar), shrink (izin menyusut), dan basis (ukuran awal ideal).',
      },
      {
        term: 'align-self',
        plainMeaning:
          'Properti pada satu flex item untuk mengatur posisi Cross Axis-nya sendiri berbeda dari teman-temannya.',
      },
    ],
  },
  'f04-m3': {
    plainExplanation:
      'Saat halaman membutuhkan pembagian baris DAN kolom sekaligus (2 dimensi), CSS Grid mengambil alih. Kamu bisa mendefinisikan lebar kolom memakai unit pecahan fr, menyingkat kolom seragam dengan repeat(), dan memberi batas minimum–maksimum lewat minmax(). Trik terpentingnya adalah menulis minmax(0, 1fr) agar tabel lebar tidak pernah merusak lebar halaman.',
    reassurance:
      'Unit fr terdengar teknis, padahal artinya sangat sederhana: "bagi sisa ruang kosong menjadi beberapa potongan sama besar". Misalnya 1fr 2fr berarti sisi kiri 1 potong dan sisi kanan 2 potong.',
    glossary: [
      {
        term: 'CSS Grid (2 Dimensi)',
        plainMeaning:
          'Sistem tata letak yang mengatur jalur kolom (vertikal) dan baris (horizontal) secara bersamaan.',
      },
      {
        term: 'Unit fr',
        plainMeaning:
          'Singkatan dari fraction; mewakili satu bagian dari sisa ruang kosong di dalam wadah grid.',
      },
      {
        term: 'repeat()',
        plainMeaning:
          'Fungsi penyingkat untuk menulis beberapa jalur kolom/baris yang berulang, misalnya repeat(3, 1fr).',
      },
      {
        term: 'minmax(0, 1fr)',
        plainMeaning:
          'Pengganti aman dari 1fr yang mengizinkan kolom menyusut hingga 0 saat isinya sangat lebar agar tidak muncul scrollbar mendatar.',
      },
      {
        term: 'Overflow & overflow-x: auto',
        plainMeaning:
          'Overflow terjadi saat isi meluber keluar batas kotaknya; overflow-x: auto menambahkan bilah geser mendatar khusus pada kotak itu (misal pembungkus tabel).',
      },
      {
        term: 'min-width: 0',
        plainMeaning:
          'Dipasang pada item Grid/Flex agar mau menyusut mengikuti wadahnya dan tidak terdorong melebar oleh tabel atau teks panjang.',
      },
    ],
  },
  'f04-m4': {
    plainExplanation:
      'CSS Grid II membuat kode tata letak halaman jauh lebih mudah dibaca. Dengan grid-template-areas kamu cukup menggambar denah ruangan memakai nama area di dalam tanda kutip, lalu setiap bagian halaman menempel lewat grid-area. Untuk katalog kartu yang jumlahnya fleksibel, repeat(auto-fit, minmax(220px, 1fr)) otomatis menyesuaikan banyak kolom tanpa perlu banyak aturan tambahan.',
    reassurance:
      'Bila peta grid-template-areas mendadak tidak bekerja, biasanya hanya ada dua penyebab kecil: jumlah kata dalam satu baris berbeda dari baris lain, atau lupa menghapus tanda kutip pada grid-area anak.',
    glossary: [
      {
        term: 'grid-template-areas',
        plainMeaning:
          'Peta visual halaman berbasis nama area di dalam tanda kutip pada wadah grid.',
      },
      {
        term: 'grid-area',
        plainMeaning:
          'Label pada elemen anak (tanpa tanda kutip) yang menempatkannya ke nama area di peta induk.',
      },
      {
        term: 'grid-column: 1 / -1',
        plainMeaning:
          'Perintah agar satu elemen membentang penuh dari garis kolom paling kiri sampai garis paling kanan.',
      },
      {
        term: 'auto-fit vs auto-fill',
        plainMeaning:
          'Saat jumlah kartu sedikit, auto-fit melipat kolom kosong agar kartu melar penuh; auto-fill mempertahankan kavling kosong.',
      },
    ],
  },
  'f04-m5': {
    plainExplanation:
      'Satu website Toko Karsa harus nyaman dilihat di ponsel, tablet, maupun laptop. Dengan pendekatan Mobile-First, kamu menata tampilan 1 kolom sederhana untuk layar kecil terlebih dahulu, lalu menambahkan kolom ekstra hanya ketika layar makin lebar melalui @media (min-width: ...). Agar foto produk tetap tajam dan tidak gepeng, padukan aspect-ratio dan object-fit: cover.',
    reassurance:
      'Jangan bingung memilih angka breakpoint sempurna untuk setiap merek HP. Mulai saja dari gaya dasar ponsel, lalu dua batas yang sudah sangat cukup untuk belajar: 768px (tablet) dan 1024px (laptop).',
    glossary: [
      {
        term: 'Mobile-First',
        plainMeaning:
          'Strategi menulis gaya dasar layar kecil (1 kolom) dulu, baru menambah aturan layar lebih besar lewat min-width.',
      },
      {
        term: '@media (min-width: ...)',
        plainMeaning:
          'Aturan bersyarat CSS (media query) yang hanya aktif ketika lebar layar minimal sebesar angka yang ditentukan.',
      },
      {
        term: 'Breakpoint',
        plainMeaning:
          'Titik batas lebar layar tempat susunan kolom atau jarak mulai berubah agar tetap enak dibaca.',
      },
      {
        term: 'aspect-ratio & object-fit: cover',
        plainMeaning:
          'Pasangan properti gambar agar bingkai selalu proporsional dan foto tidak gepeng meski ukuran aslinya berbeda.',
      },
      {
        term: 'srcset / sizes & <picture>',
        plainMeaning:
          'Fitur HTML agar browser memilih ukuran atau potongan file gambar paling pas sesuai layar pengunjung.',
      },
    ],
  },
  'f04-m6': {
    plainExplanation:
      'Di sub-modul penutup Fase 04 ini semua potongan puzzle menyatu. Kamu menggabungkan CSS Grid (untuk kerangka besar 2D), Flexbox (untuk baris menu, isi kartu, dan baris item struk), serta Mobile-First untuk membangun 3 pola nyata Toko Karsa: halaman Header–Sidebar–Konten, Grid Kartu Produk sejajar tinggi, dan Layar Kasir 2 Kolom responsif.',
    reassurance:
      'Coba langsung mainkan Studio Tata Letak Responsif tepat di bawah sub-modul ini! Melihat langsung efek Desktop/Tablet/Mobile dan kotak padding bocor akan membuat konsep Grid serta border-box terasa jauh lebih nyata.',
    glossary: [
      {
        term: 'Kombinasi Grid + Flexbox',
        plainMeaning:
          'Pola standar industri: CSS Grid memegang kerangka utama halaman, Flexbox merapikan barisan isi di dalam tiap kotak.',
      },
      {
        term: 'margin-top: auto (Kartu Flex)',
        plainMeaning:
          'Trik mendorong tombol atau harga ke dasar kartu agar sejajar rata meski panjang judul tiap produk berbeda.',
      },
      {
        term: 'align-self: start (Sticky Grid)',
        plainMeaning:
          'Mencegah panel struk meregang setinggi kolom katalog sehingga position: sticky bisa menempel mulus saat digulir.',
      },
      {
        term: 'Layar Kasir 2 Kolom',
        plainMeaning:
          'Pola 1 kolom di ponsel yang melebar menjadi minmax(0, 1fr) 360px di layar laptop 1024px ke atas.',
      },
    ],
  },

  // ============================================================================
  // FASE 09 — JAVASCRIPT MODERN & ASYNCHRONOUS
  // ============================================================================
  'f09-m1': {
    plainExplanation:
      'Di awal Blok C ini kita memahami cara komputer menyimpan data di RAM: angka dan teks (primitif) disalin utuh, sedangkan objek dan array (referensi) hanya menyalin alamat memorinya. Kita juga belajar Closure, yaitu kemampuan fungsi dalam untuk mengingat variabel milik fungsi induknya.',
    reassurance:
      'Jika kamu pernah bingung mengapa mengubah variabel salinan ikut merusak data asli, sub-modul ini menjawab tuntas penyebabnya.',
    glossary: [
      {
        term: 'Tipe Primitif',
        plainMeaning:
          'Nilai sederhana (string, number, boolean, null, undefined) yang digandakan utuh saat disalin ke variabel baru.',
      },
      {
        term: 'Tipe Referensi',
        plainMeaning:
          'Objek dan Array yang menyimpan alamat lokasi di memori sehingga menyalinnya dengan = membuat dua label menunjuk benda yang sama.',
      },
      {
        term: 'Shallow Copy',
        plainMeaning:
          'Salinan dangkal tingkat teratas memakai { ...obj } atau [...arr]; objek bersarang di dalamnya masih berbagi alamat yang sama.',
      },
      {
        term: 'Closure',
        plainMeaning:
          'Fungsi di dalam fungsi yang tetap mengingat variabel lokal milik fungsi induknya meski fungsi induk sudah selesai berjalan.',
      },
    ],
  },
  'f09-m2': {
    plainExplanation:
      'Kode JavaScript modern penuh singkatan rapi seperti destructuring ({ name, price }), tiga titik spread/rest (...), tanda tanya (?.) untuk membaca data bertingkat tanpa crash, dan ?? untuk nilai cadangan yang aman terhadap angka 0.',
    reassurance:
      'Jangan takut melihat banyak tanda tanya atau titik tiga. Semua simbol itu justru mempersingkat kode pengecekan panjang menjadi satu baris mudah dibaca.',
    glossary: [
      {
        term: 'Destructuring',
        plainMeaning:
          'Membongkar isi properti objek atau elemen array langsung menjadi variabel terpisah dalam satu baris.',
      },
      {
        term: 'Spread & Rest (...)',
        plainMeaning:
          'Spread menyebarkan isi array/objek ke wadah baru; Rest mengumpulkan sisa argumen atau elemen ke dalam satu variabel array.',
      },
      {
        term: 'Optional Chaining (?.)',
        plainMeaning:
          'Membaca properti bersarang dengan aman—jika bagian tengah kosong (null/undefined), hasilnya undefined tanpa melempar error.',
      },
      {
        term: 'Nullish Coalescing (??)',
        plainMeaning:
          'Memberi nilai cadangan hanya bila sisi kiri null atau undefined, sehingga angka 0 tetap terjaga utuh.',
      },
    ],
  },
  'f09-m3': {
    plainExplanation:
      'Kita menggabungkan method array dari F06 (.map, .filter, .reduce, .find, .some, .sort) dengan spread ES6+ agar seluruh pengolahan daftar produk dan keranjang menghasilkan data baru tanpa pernah merusak data aslinya.',
    reassurance:
      'Cukup pegang dua aturan emas: selalu beri nilai awal 0 di .reduce(), dan selalu salin dulu dengan [...arr] sebelum memanggil .sort().',
    glossary: [
      {
        term: 'Imutabel (Immutability)',
        plainMeaning:
          'Kebiasaan tidak mengubah array atau objek asli secara langsung, melainkan membuat salinan baru berisi perubahan.',
      },
      {
        term: 'Mutasi',
        plainMeaning:
          'Mengubah isi objek atau array langsung di alamat memori aslinya (contoh: .push() atau mengurutkan .sort() tanpa salinan).',
      },
      {
        term: 'Chaining Method',
        plainMeaning:
          'Menyambung beberapa method array berurutan dalam satu aliran, misalnya .filter(...).reduce(..., 0).',
      },
      {
        term: 'Komparator Numerik',
        plainMeaning:
          'Fungsi pembanding (a, b) => a.harga - b.harga agar .sort() mengurutkan angka secara benar, bukan alfabetis.',
      },
    ],
  },
  'f09-m4': {
    plainExplanation:
      'Saat program bertambah besar, kita memecah kode ke beberapa file terpisah memakai ES Modules (import/export) dan mengelola paket pihak ketiga lewat npm, package.json, serta package-lock.json.',
    reassurance:
      'Ingat aturan sederhananya: simpan package.json dan package-lock.json ke Git, lalu masukkan node_modules/ ke .gitignore.',
    glossary: [
      {
        term: 'ES Modules (ESM)',
        plainMeaning:
          'Sistem resmi JavaScript untuk memecah dan menghubungkan file memakai kata kunci export dan import.',
      },
      {
        term: 'npm',
        plainMeaning:
          'Alat pengelola paket bawaan Node.js untuk mengunduh dan mencatat pustaka pihak ketiga.',
      },
      {
        term: 'package.json & package-lock.json',
        plainMeaning:
          'Daftar identitas, skrip, dan versi pasti paket proyek agar lingkungan kerja konsisten di semua laptop.',
      },
      {
        term: 'node_modules/',
        plainMeaning:
          'Folder hasil unduhan npm yang berukuran besar dan wajib dikecualikan lewat .gitignore.',
      },
    ],
  },
  'f09-m5': {
    plainExplanation:
      'Di dunia nyata, data bisa rusak dan input pengguna bisa salah. Blok try/catch/finally membantu kita menangkap kesalahan dengan tenang, throw new Error() menolak aturan bisnis yang dilanggar, dan Custom Error membedakan jenis kesalahan secara rapi.',
    reassurance:
      'Error yang tertangkap di catch bukanlah tanda kegagalan—justru itulah tanda aplikasi yang siap menghadapi kondisi tidak sempurna.',
    glossary: [
      {
        term: 'try / catch / finally',
        plainMeaning:
          'try menjalankan kode berisiko, catch menangkap error bila terjadi, dan finally selalu berjalan di akhir baik sukses maupun gagal.',
      },
      {
        term: 'throw new Error()',
        plainMeaning:
          'Perintah untuk memicu error terstruktur yang membawa pesan dan jejak baris (stack trace).',
      },
      {
        term: 'Custom Error',
        plainMeaning:
          'Class turunan Error buatan sendiri (misalnya StokKurangError) untuk membawa informasi tambahan yang spesifik.',
      },
      {
        term: 'instanceof',
        plainMeaning:
          'Operator untuk memeriksa apakah sebuah objek error benar-benar dibuat dari class Error tertentu.',
      },
    ],
  },
  'f09-m6': {
    plainExplanation:
      'JavaScript hanya punya satu jalur kerja utama (Call Stack), namun tetap bisa menunggu proses jaringan tanpa membekukan layar berkat Web API, Promise, dan aturan antrean Event Loop.',
    reassurance:
      'Coba tekan langkah demi langkah pada Visualizer Event Loop di bawah agar urutan Call Stack → Microtask → Macrotask langsung terlihat nyata.',
    glossary: [
      {
        term: 'Call Stack',
        plainMeaning:
          'Meja kerja tunggal tempat baris kode sinkron dijalankan berurutan sampai selesai.',
      },
      {
        term: 'Promise',
        plainMeaning:
          'Objek tanda terima untuk tugas masa depan dengan 3 status: pending, fulfilled, atau rejected.',
      },
      {
        term: 'Microtask Queue',
        plainMeaning:
          'Antrean prioritas tinggi berisi callback Promise yang selalu dikuras habis sebelum setTimeout.',
      },
      {
        term: 'Macrotask Queue',
        plainMeaning:
          'Antrean prioritas lebih rendah berisi callback seperti setTimeout yang baru jalan setelah Call Stack dan Microtask kosong.',
      },
    ],
  },
  'f09-m7': {
    plainExplanation:
      'async/await membuat kode Promise terbaca lurus dari atas ke bawah saat kita memanggil API memakai fetch(). Kita juga wajib memeriksa res.ok, menangani 4 kondisi tampilan (loading, error, empty, ready), dan membatalkan request lama dengan AbortController.',
    reassurance:
      'Satu hal yang selalu wajib dicek: status 404/500 tidak otomatis masuk blok catch di fetch() — tulis selalu if (!res.ok)!',
    glossary: [
      {
        term: 'async & await',
        plainMeaning:
          'Pasangan kata kunci untuk menulis kode asinkron yang menunggu Promise selesai tanpa membekukan browser.',
      },
      {
        term: 'fetch() & res.ok',
        plainMeaning:
          'fetch() mengirim permintaan HTTP; res.ok hanya true jika kode status server berada di rentang 200–299.',
      },
      {
        term: '4 Kondisi UI',
        plainMeaning:
          'Empat keadaan layar saat memuat data: loading (memuat), error (gagal), empty (data kosong), dan ready (siap tampil).',
      },
      {
        term: 'AbortController',
        plainMeaning:
          'Alat pembatalan resmi untuk menghentikan request fetch() yang sudah tidak relevan agar memicu AbortError.',
      },
    ],
  },

  // ============================================================================
  // FASE 10 — TYPESCRIPT
  // ============================================================================
  'f10-m1': {
    plainExplanation:
      'TypeScript adalah lapisan pemeriksa tipe statis di atas JavaScript yang menangkap typo nama properti dan salah tipe data langsung saat kita masih mengetik di editor, sebelum kode dijalankan pengguna.',
    reassurance:
      'Kamu tidak perlu menulis anotasi tipe di setiap baris: TypeScript otomatis menebak tipe variabel sederhana lewat type inference.',
    glossary: [
      {
        term: 'Compile-Time vs Runtime',
        plainMeaning:
          'Compile-time adalah saat kode diperiksa/dikompilasi oleh tsc; runtime adalah saat JavaScript benar-benar berjalan di browser atau Node.js.',
      },
      {
        term: 'Type Inference',
        plainMeaning:
          'Kemampuan TypeScript menebak tipe variabel otomatis dari nilai awalnya (misalnya const harga = 45000 otomatis bertipe number).',
      },
      {
        term: 'tsc --noEmit',
        plainMeaning:
          'Perintah pemeriksa tipe TypeScript tanpa menghasilkan file output .js baru.',
      },
      {
        term: 'strict mode',
        plainMeaning:
          'Pengaturan "strict": true di tsconfig.json yang mengaktifkan pemeriksaan tipe paling aman dan disiplin.',
      },
    ],
  },
  'f10-m2': {
    plainExplanation:
      'Di sini kita belajar mengunci bentuk objek Product dan CartItem dengan interface maupun type, menandai properti opsional dengan ?, serta mencegah perubahan tak sengaja memakai readonly.',
    reassurance:
      'Setiap kali memakai properti opsional seperti discount?: number, pasangkan selalu dengan ?? 0 saat melakukan perhitungan.',
    glossary: [
      {
        term: 'interface & type',
        plainMeaning:
          'Dua cara mendefinisikan kontrak bentuk data; interface umum dipakai untuk objek entitas, type fleksibel untuk alias dan kombinasi.',
      },
      {
        term: 'Properti Opsional (?)',
        plainMeaning:
          'Menandakan properti boleh tidak ada (nilainya bisa undefined), contoh: discount?: number.',
      },
      {
        term: 'readonly',
        plainMeaning:
          'Penanda agar properti tidak dapat ditimpa ulang dan array readonly T[] tidak dapat dimutasi dengan .push().',
      },
      {
        term: 'Tuple',
        plainMeaning:
          'Array berpanjang tetap dengan urutan tipe tertentu, misalnya [string, number].',
      },
    ],
  },
  'f10-m3': {
    plainExplanation:
      'Union Type membatasi pilihan nilai yang sah (seperti metode bayar CASH | QRIS | DEBIT), sedangkan Type Narrowing dan Discriminated Union memaksa kita memeriksa cabang sukses/gagal sebelum membaca datanya.',
    reassurance:
      'Anggap Discriminated Union seperti dua amplop berbeda warna: periksa label ok-nya dulu sebelum mengambil isi di dalamnya.',
    glossary: [
      {
        term: 'Literal Union',
        plainMeaning:
          'Gabungan beberapa nilai tetap yang sah, misalnya "CASH" | "QRIS" | "DEBIT", untuk mencegah salah ketik.',
      },
      {
        term: 'Union Type ( | )',
        plainMeaning:
          'Menyatakan sebuah nilai boleh berupa salah satu dari beberapa tipe, contoh string | number atau Product | null.',
      },
      {
        term: 'Type Narrowing',
        plainMeaning:
          'Mempersempit tipe memakai if (typeof ...), === null, in, atau instanceof agar aman dipakai.',
      },
      {
        term: 'Discriminated Union',
        plainMeaning:
          'Union dua objek yang dibedakan properti penanda sama, misalnya ok: true vs ok: false.',
      },
    ],
  },
  'f10-m4': {
    plainExplanation:
      'Memberi tipe pada parameter, nilai kembalian, callback, dan fungsi async (Promise<T>) membuat kontrak antar fungsi sangat jelas. Generics (<T>) memungkinkan satu fungsi atau pembungkus dipakai ulang untuk berbagai tipe data.',
    reassurance:
      'Pikirkan <T> sebagai label sementara pada kotak paket: isinya bisa Product atau string, dan TypeScript tetap mengingat jenis isinya.',
    glossary: [
      {
        term: 'Return Type',
        plainMeaning:
          'Tipe nilai yang dikembalikan fungsi, ditulis setelah tanda kurung parameter seperti ): number.',
      },
      {
        term: 'Promise<T>',
        plainMeaning:
          'Tipe kembalian wajib untuk fungsi async yang akhirnya menghasilkan nilai bertipe T.',
      },
      {
        term: 'Generics (<T>)',
        plainMeaning:
          'Parameter tipe fleksibel agar satu fungsi atau tipe seperti ApiResult<T> bisa dipakai ulang lintas tipe data.',
      },
      {
        term: 'Generic Constraint',
        plainMeaning:
          'Syarat minimal bagi tipe T, misalnya <T extends { id: number }>, agar fungsi boleh mengakses properti id.',
      },
    ],
  },
  'f10-m5': {
    plainExplanation:
      'Utility Types (Omit, Pick, Partial, Record) membantu kita menurunkan tipe baru tanpa menyalin ulang properti. Di sisi keamanan, kita mengganti any dengan unknown lalu memeriksa data JSON/error saat runtime.',
    reassurance:
      'Menolak : any bukan untuk mempersulit diri sendiri—justru itu menjaga alarm keamanan TypeScript tetap menyala.',
    glossary: [
      {
        term: 'Omit & Pick',
        plainMeaning:
          'Omit<T, K> membuang properti tertentu dari tipe T; Pick<T, K> mengambil hanya properti tertentu dari tipe T.',
      },
      {
        term: 'Partial & Record',
        plainMeaning:
          'Partial<T> membuat semua properti opsional; Record<K, V> membuat peta objek wajib berisi seluruh key K.',
      },
      {
        term: 'any vs unknown',
        plainMeaning:
          'any mematikan pemeriksaan tipe; unknown tetap aman karena memaksa pengecekan tipe sebelum nilai dipakai.',
      },
      {
        term: 'Type Guard',
        plainMeaning:
          'Fungsi pengecek runtime (seperti isProduct) untuk membuktikan bentuk data mentah dari luar sebelum digunakan.',
      },
    ],
  },
  'f10-m6': {
    plainExplanation:
      'Sub-modul penutup F10 memandu proses migrasi bertahap file JavaScript (seperti keranjang F07/F09) menjadi TypeScript ketat: mulai dari ekstensi .ts, kontrak interface, guard null/undefined, sampai memvalidasi JSON.parse() dari unknown.',
    reassurance:
      'Migrasikan satu file logika murni dalam satu waktu. Setiap error merah yang muncul membantu menutup bug tersembunyi sebelum dirilis.',
    glossary: [
      {
        term: 'Migrasi Bertahap',
        plainMeaning:
          'Mengubah file .js menjadi .ts satu per satu dimulai dari modul logika inti agar tidak kewalahan.',
      },
      {
        term: 'Implicit any',
        plainMeaning:
          'Error TypeScript saat parameter fungsi tidak diberi tipe eksplisit pada mode strict.',
      },
      {
        term: 'import type',
        plainMeaning:
          'Cara impor khusus untuk interface/type agar bersih dan aman pada aturan TypeScript modern.',
      },
      {
        term: 'Parser JSON Aman',
        plainMeaning:
          'Membungkus JSON.parse() dalam try/catch, menangkap ke unknown, lalu memeriksa Array.isArray() dan setiap propertinya.',
      },
    ],
  },

  // ============================================================================
  // FASE 11 — REACT DASAR
  // ============================================================================
  'f11-m1': {
    plainExplanation:
      'Kalau memakai JavaScript DOM manual (F07), setiap kali 1 barang masuk keranjang kita harus repot mencari dan mengubah teks HTML di banyak tempat. React membalik cara kerja itu lewat rumus UI = f(state): kamu cukup menjelaskan bentuk tampilan untuk suatu kondisi data, lalu React otomatis memperbarui bagian layar yang berubah saja.',
    reassurance:
      'Vite adalah alat pembuat proyek React modern yang sangat cepat. Kamu hanya perlu satu perintah create vite untuk mendapatkan folder kerja siap pakai.',
    glossary: [
      {
        term: 'Deklaratif (UI = f(state))',
        plainMeaning:
          'Gaya menulis kode dengan mendeskripsikan hasil tampilan berdasarkan data saat ini, bukan memberi perintah ubah DOM satu per satu.',
      },
      {
        term: 'Virtual DOM',
        plainMeaning:
          'Representasi pohon tampilan ringan di memori yang dipakai React untuk membandingkan kondisi lama dan baru.',
      },
      {
        term: 'Reconciliation (Diffing)',
        plainMeaning:
          'Proses cerdas React mencari bagian mana saja yang benar-benar berubah agar hanya bagian itu yang disentuh di layar asli.',
      },
      {
        term: 'Vite & HMR',
        plainMeaning:
          'Alat pengembangan cepat yang langsung memperbarui tampilan di browser begitu file disimpan (Hot Module Replacement).',
      },
    ],
  },
  'f11-m2': {
    plainExplanation:
      'JSX terlihat seperti HTML yang ditulis di dalam file TypeScript (.tsx). Sebenarnya JSX adalah jalan pintas agar kita mudah mendeskripsikan tampilan—di balik layar, Vite mengubah setiap tag JSX menjadi objek JavaScript biasa.',
    reassurance:
      'Aturan yang paling sering bikin salah ketik di minggu pertama hanya 3: nama komponen harus diawali huruf besar, atribut class ditulis className, dan atribut for ditulis htmlFor.',
    glossary: [
      {
        term: 'JSX (.tsx)',
        plainMeaning:
          'Sintaks mirip HTML di dalam kode TypeScript. Kurung kurawal { } dipakai untuk menyisipkan data atau ekspresi JavaScript.',
      },
      {
        term: 'PascalCase',
        plainMeaning:
          'Aturan penulisan huruf besar di awal setiap kata (contoh: ProductCard) yang wajib dipakai untuk nama komponen React.',
      },
      {
        term: 'React Fragment (<>...</>)',
        plainMeaning:
          'Pembungkus tak terlihat agar komponen bisa mengembalikan beberapa elemen sejajar tanpa menambah <div> ekstra.',
      },
      {
        term: 'Auto-Escaping',
        plainMeaning:
          'Pengaman otomatis React yang mengubah karakter khusus seperti < dan > menjadi teks biasa agar aman di layar.',
      },
    ],
  },
  'f11-m3': {
    plainExplanation:
      'Props adalah cara komponen induk mengirim data atau fungsi turun ke komponen anak, mirip argumen pada fungsi biasa. Sementara children adalah wadah khusus agar komponen pembungkus (seperti kotak panel) bisa diisi tampilan apa saja.',
    reassurance:
      'Ingat satu aturan emas: komponen anak boleh membaca props, tetapi tidak boleh mengubah isi props. Kalau butuh mengubah data, panggil fungsi callback kiriman induk.',
    glossary: [
      {
        term: 'Props (Properties)',
        plainMeaning:
          'Objek data dan fungsi yang dikirim satu arah dari komponen Induk turun ke komponen Anak.',
      },
      {
        term: 'One-Way Data Flow',
        plainMeaning:
          'Pola aliran data searah dari atas ke bawah (Induk → Anak), sedangkan laporan klik naik lewat callback (Anak → Induk).',
      },
      {
        term: 'Read-Only',
        plainMeaning:
          'Sifat hanya-baca: komponen anak tidak boleh mengubah nilai props yang diterimanya.',
      },
      {
        term: 'children (ReactNode)',
        plainMeaning:
          'Prop bawaan React yang menampung isi bebas di antara tag pembuka dan penutup sebuah komponen pembungkus.',
      },
    ],
  },
  'f11-m4': {
    plainExplanation:
      'Variabel biasa di dalam komponen akan ter-reset ke awal setiap kali layar digambar ulang. Hook useState adalah ingatan resmi milik React yang menjaga nilai data tetap hidup sekaligus memberi tahu React untuk menggambar ulang layar saat nilainya berubah.',
    reassurance:
      'Jika ingin menambah, mengubah, atau menghapus isi array keranjang, selalu buat array baru memakai spread ([...prev, item]), .map(), atau .filter(). Hindari .push() agar React sadar ada perubahan!',
    glossary: [
      {
        term: 'useState',
        plainMeaning:
          'Hook React untuk menyimpan data hidup komponen; mengembalikan pasangan [nilaiSaatIni, fungsiPengubah].',
      },
      {
        term: 'Immutability',
        plainMeaning:
          'Kebiasaan tidak mengubah array/objek lama secara langsung, melainkan selalu membuat salinan baru.',
      },
      {
        term: 'Functional Updater',
        plainMeaning:
          'Bentuk pemanggilan setter memakai fungsi (prev) => ... agar selalu membaca nilai state paling mutakhir.',
      },
      {
        term: 'Automatic Batching',
        plainMeaning:
          'Efisiensi React menggabungkan beberapa pembaruan state dalam satu klik menjadi satu kali gambar ulang layar.',
      },
    ],
  },
  'f11-m5': {
    plainExplanation:
      'Di layar kasir, tampilan berubah mengikuti isi keranjang (kosong vs berisi) dan menampilkan daftar produk memakai .map(). Sub-modul ini juga mengajarkan trik anti-bug terbesar pemula: jangan membuat useState baru untuk nilai yang bisa dihitung langsung dari state yang sudah ada.',
    reassurance:
      'Selalu pasang key={item.sku} (atau item.id) pada hasil .map()—jangan gunakan indeks 0, 1, 2—supaya identitas tiap baris tidak tertukar saat ada item dihapus.',
    glossary: [
      {
        term: 'Conditional Rendering',
        plainMeaning:
          'Menampilkan potongan UI berbeda berdasarkan kondisi data memakai operator ternary (? :) atau && yang tegas boolean.',
      },
      {
        term: 'Prop key Stabil',
        plainMeaning:
          'Identitas unik permanen dari data asli (seperti sku atau id) untuk tiap baris hasil .map().',
      },
      {
        term: 'Derived State',
        plainMeaning:
          'Nilai turunan seperti subtotal, PPN, atau daftar hasil filter yang dihitung langsung saat render tanpa useState tambahan.',
      },
      {
        term: 'Bug Angka 0',
        plainMeaning:
          'Jebakan menulis {cart.length && <List />} yang mencetak angka 0 di layar saat keranjang kosong.',
      },
    ],
  },
  'f11-m6': {
    plainExplanation:
      'Controlled Form adalah cara React mengendalikan penuh kotak input: teks yang muncul di kotak berasal dari state (value), dan setiap ketikan pengguna langsung disimpan kembali ke state (onChange). Dengan begitu validasi uang tunai dan tombol Reset bekerja sangat mudah.',
    reassurance:
      'Simpan input nominal uang sebagai teks (string) agar nyaman dihapus sampai kosong, lalu bersihkan digit angkanya saat menghitung kembalian.',
    glossary: [
      {
        term: 'Controlled Component',
        plainMeaning:
          'Elemen form HTML (seperti <input>) yang nilainya diatur penuh oleh state React lewat pasangan value dan onChange.',
      },
      {
        term: 'event.preventDefault()',
        plainMeaning:
          'Perintah di handler onSubmit untuk mencegah browser me-refresh halaman sehingga data keranjang tidak hilang.',
      },
      {
        term: 'Sanitasi Input',
        plainMeaning:
          'Membersihkan teks ketikan (misal menghapus huruf, spasi, dan titik dari "Rp 50.000") sebelum diubah ke angka.',
      },
      {
        term: 'type="button"',
        plainMeaning:
          'Atribut eksplisit untuk tombol non-submit di dalam <form> agar tidak tidak sengaja mengirim form saat diklik.',
      },
    ],
  },
  'f11-m7': {
    plainExplanation:
      'Saat dua komponen berdampingan (misal Katalog di kiri dan Struk di kanan) membutuhkan data keranjang yang sama, React menyarankan Lifting State Up: naikkan state ke induk bersama terdekat (App), lalu bagikan turun lewat props.',
    reassurance:
      'Cobalah Simulator Re-Render tepat di bawah materi 11.7. Kamu akan melihat sendiri satu state cart di Inspektor menggerakkan kedua panel secara serentak!',
    glossary: [
      {
        term: 'Thinking in React',
        plainMeaning:
          'Lima langkah resmi merancang antarmuka React: pecah komponen, buat versi statis, cari state minimal, pilih pemilik state, lalu sambungkan callback.',
      },
      {
        term: 'Lifting State Up',
        plainMeaning:
          'Memindahkan state naik ke komponen induk terdekat agar beberapa komponen anak berbagi data yang sama.',
      },
      {
        term: 'Single Source of Truth',
        plainMeaning:
          'Prinsip menyimpan satu versi kebenaran data saja di aplikasi supaya dua panel mustahil menampilkan angka berbeda.',
      },
      {
        term: 'Sibling Components',
        plainMeaning:
          'Dua komponen anak sejajar yang berada di bawah satu komponen induk yang sama.',
      },
    ],
  },
  'f11-m8': {
    plainExplanation:
      'Tailwind CSS v4 memungkinkan kita menata tampilan React langsung lewat kelas-kelas pendek siap rangkai seperti flex, grid, gap-4, dan p-5. Semua kelas tersebut tetap memetakan langsung ke properti CSS yang sudah kamu pelajari di F03–F04.',
    reassurance:
      'Kamu tidak perlu menghafal ratusan kelas Tailwind. Biasakan memakai ~25 kelas harian serta dua kelas wajib aplikasi kasir: min-w-0 dan tabular-nums.',
    glossary: [
      {
        term: 'Tailwind CSS v4',
        plainMeaning:
          'Kerangka utilitas CSS modern yang dipasang ke Vite lewat plugin @tailwindcss/vite dan satu baris @import "tailwindcss";.',
      },
      {
        term: 'min-w-0',
        plainMeaning:
          'Kelas penyelamat pada anak Grid/Flex agar teks panjang bisa menyusut rapi tanpa mendorong kolom meluber keluar layar.',
      },
      {
        term: 'tabular-nums',
        plainMeaning:
          'Pengaturan agar lebar setiap digit angka 0–9 sama persis sehingga kolom harga Rupiah lurus sejajar ke bawah.',
      },
      {
        term: 'Purge Bug (Kelas Dinamis)',
        plainMeaning:
          'Bug warna hilang saat build akibat merakit kelas lewat template string seperti bg-${warna}-500; solusinya tulis nama kelas utuh di objek peta.',
      },
    ],
  },
  'f12-m1': {
    plainExplanation:
      'Komponen React utamanya menggambar tampilan dari data. Namun kadang komponen perlu berhubungan dengan "dunia luar"—seperti memanggil API tiruan (fetch), memasang pendengar tombol keyboard F2, atau menjalankan timer jeda ketikan. Pintu khusus untuk menyinkronkan komponen dengan dunia luar itu adalah useEffect.',
    reassurance:
      'Biasakan selalu memasangkan cleanup function (return () => ...): jika efek memasang listener atau menjalankan fetch, cleanup akan mencabut listener atau membatalkan request lama agar tidak menumpuk atau saling menimpa.',
    glossary: [
      {
        term: 'Side Effect (useEffect)',
        plainMeaning:
          'Kode penghubung ke sistem di luar React (jaringan, keyboard global, timer) yang dijalankan sesudah tampilan digambar.',
      },
      {
        term: 'Dependency Array [ ... ]',
        plainMeaning:
          'Daftar variabel pemicu di argumen kedua useEffect; efek hanya dijalankan ulang jika nilai di dalamnya berubah.',
      },
      {
        term: 'Cleanup Function',
        plainMeaning:
          'Fungsi pembersih yang dikembalikan useEffect untuk mencabut listener, menghentikan timer, atau membatalkan fetch lama.',
      },
      {
        term: 'AbortController',
        plainMeaning:
          'Alat bawaan browser untuk membatalkan request fetch yang masih berjalan agar respons lama tidak menimpa hasil terbaru.',
      },
      {
        term: 'useRef',
        plainMeaning:
          'Wadah rujukan langsung ke elemen HTML asli (misal kotak input barcode) atau nilai kecil tanpa memicu render ulang.',
      },
    ],
  },
  'f12-m2': {
    plainExplanation:
      'Saat dua atau tiga halaman sama-sama membutuhkan logika useState dan useEffect yang persis sama—misalnya pencarian produk dengan jeda ketikan dan AbortController—kita merapikannya menjadi satu fungsi sendiri berawalan "use", yang disebut Custom Hook.',
    reassurance:
      'Ingat satu aturan emas: Custom Hook hanya berbagi logika (resep), bukan berbagi state global. Dua komponen yang memanggilnya tetap punya data terpisah.',
    glossary: [
      {
        term: 'Custom Hook (use...)',
        plainMeaning:
          'Fungsi buatan sendiri berawalan kata "use" + huruf kapital yang membungkus hook React agar bisa dipakai ulang di banyak komponen.',
      },
      {
        term: 'Rules of Hooks',
        plainMeaning:
          'Aturan wajib memanggil hook hanya di tingkat teratas komponen/hook lain, tidak pernah di dalam if, loop, atau event handler.',
      },
      {
        term: 'Debounce',
        plainMeaning:
          'Menunda eksekusi pencarian beberapa ratus milidetik setelah ketikan terakhir agar API tidak dibanjiri request tiap huruf.',
      },
      {
        term: 'Isolasi State',
        plainMeaning:
          'Setiap komponen pemanggil Custom Hook mendapatkan salinan state sendiri yang tidak saling menimpa.',
      },
    ],
  },
  'f12-m3': {
    plainExplanation:
      'Saat aturan perubahan keranjang makin banyak (tambah barang dengan batas stok, ubah jumlah jadi 0 otomatis hapus, diskon persen, kosongkan), useReducer membantu menyatukan semuanya ke satu fungsi murni bernama reducer.',
    reassurance:
      'Anggap reducer seperti petugas pencatat yang rapi: komponen tidak mengubah keranjang sendiri, melainkan mengirim slip perintah (dispatch action) dan reducer menghitung kondisi baru.',
    glossary: [
      {
        term: 'useReducer',
        plainMeaning:
          'Hook React untuk mengelola state kompleks lewat satu fungsi pembaru terpusat (state, action) => nextState.',
      },
      {
        term: 'Reducer (Fungsi Murni)',
        plainMeaning:
          'Fungsi tanpa efek samping yang tidak memutasi state lama, selalu mengembalikan objek/array baru.',
      },
      {
        term: 'Action',
        plainMeaning:
          'Objek perintah dengan properti type (dan data tambahan bila perlu), misalnya { type: "CLEAR_CART" }.',
      },
      {
        term: 'dispatch',
        plainMeaning:
          'Fungsi kiriman dari useReducer untuk menyerahkan sebuah action agar diproses oleh reducer.',
      },
    ],
  },
  'f12-m4': {
    plainExplanation:
      'Jika data seperti keranjang atau shift kasir harus dipakai lintas banyak halaman, mengoper props menembus banyak lapis komponen terasa melelahkan (Prop Drilling). React Context menyiarkan data lewat Provider, sedangkan Zustand menawarkan store ringan dengan selector agar komponen tidak ikut render ulang sia-sia.',
    reassurance:
      'Untuk aplikasi kecil–menengah, Context + useReducer sudah sangat cukup. Kenali Zustand agar kamu siap saat aplikasi mulai punya banyak komponen yang sering berubah.',
    glossary: [
      {
        term: 'Prop Drilling',
        plainMeaning:
          'Mengoper props melewati banyak komponen perantara yang sebenarnya tidak membutuhkan data tersebut.',
      },
      {
        term: 'Context API (Provider)',
        plainMeaning:
          'Mekanisme bawaan React untuk membagikan satu data ke seluruh komponen di dalam cabang <Provider>.',
      },
      {
        term: 'Zustand',
        plainMeaning:
          'Library state global ringan tanpa wajib Provider yang memungkinkan komponen memantau irisan data spesifik lewat selector.',
      },
      {
        term: 'Selector',
        plainMeaning:
          'Fungsi kecil seperti (s) => s.count yang memilih sebagian kecil state sehingga perubahan data lain tidak memicu render ulang.',
      },
    ],
  },
  'f12-m5': {
    plainExplanation:
      'Aplikasi kasir sungguhan terbagi menjadi beberapa halaman (Kasir, Detail Produk, Tambah Produk, Riwayat). React Router mengganti tampilan halaman mengikuti URL browser secara instan tanpa memuat ulang seluruh file HTML, sehingga keranjang di memori tetap aman.',
    reassurance:
      'Jangan lupa menyediakan rute catch-all path="*" di paling bawah sebagai halaman 404 ramah supaya pengunjung tidak pernah melihat layar kosong saat salah ketik URL.',
    glossary: [
      {
        term: 'Client-Side Routing',
        plainMeaning:
          'Perpindahan halaman lewat JavaScript dan History API browser tanpa me-reload seluruh dokumen dari server.',
      },
      {
        term: 'Outlet',
        plainMeaning:
          'Slot penampung di dalam layout bersama tempat halaman anak React Router ditampilkan.',
      },
      {
        term: 'useParams()',
        plainMeaning:
          'Hook React Router untuk membaca potongan dinamis dari URL, seperti id pada /produk/:id.',
      },
      {
        term: 'Catch-all Route (path="*")',
        plainMeaning:
          'Rute penangkap seluruh alamat URL yang tidak terdaftar agar menampilkan halaman 404 yang rapi.',
      },
    ],
  },
  'f12-m6': {
    plainExplanation:
      'Di dunia nyata, koneksi Wi-Fi toko tidak selalu cepat. Setiap layar pemanggil API wajib menangani 4 kondisi secara jelas (Memuat, Error + tombol Coba Lagi, Kosong, dan Sukses), sekaligus mengunci tombol Bayar saat sedang memproses agar klik ganda tidak mengirim dua pesanan.',
    reassurance:
      'Satu blok finally { setIsSubmitting(false); } terlihat sepele, tapi itulah penyelamat agar tombol Bayar tidak membeku mati selamanya ketika koneksi putus.',
    glossary: [
      {
        term: '4 Kondisi UI',
        plainMeaning:
          'Empat wajah layar wajib saat mengambil data API: loading, error (dengan retry), empty, dan success.',
      },
      {
        term: 'Happy Path Bias',
        plainMeaning:
          'Kebiasaan merancang tampilan hanya untuk skenario ideal ketika data cepat dan tidak pernah gagal.',
      },
      {
        term: 'Double-Submit',
        plainMeaning:
          'Terkirimnya pesanan yang sama lebih dari sekali akibat pengguna panik mengklik tombol saat loading.',
      },
      {
        term: 'Blok finally',
        plainMeaning:
          'Bagian try/catch yang pasti dijalankan baik sukses maupun gagal, ideal untuk membuka kembali kunci tombol.',
      },
    ],
  },
  'f12-m7': {
    plainExplanation:
      'Saat formulir punya banyak kolom (SKU, nama, harga, stok), membuat satu useState untuk tiap kolom terasa panjang. react-hook-form merapikan registrasi input, validasi aturan, pesan error, dan status submit dengan re-render minimal.',
    reassurance:
      'Kamu tetap memakai pengetahuan validasi dari F11, hanya saja sekarang react-hook-form mengotomatiskan pengecekannya saat form dikirim.',
    glossary: [
      {
        term: 'react-hook-form',
        plainMeaning:
          'Library pengelola formulir React yang ringan dan minim re-render berbasis ref.',
      },
      {
        term: 'register()',
        plainMeaning:
          'Fungsi untuk menghubungkan elemen input ke react-hook-form beserta aturan validasinya (required, pattern, min).',
      },
      {
        term: 'handleSubmit()',
        plainMeaning:
          'Pembungkus event submit yang menjalankan validasi dulu dan hanya memanggil onValid bila semua kolom lolos.',
      },
      {
        term: 'valueAsNumber',
        plainMeaning:
          'Opsi pada register() agar nilai input angka langsung dibaca sebagai number, bukan teks string.',
      },
    ],
  },
  'f12-m8': {
    plainExplanation:
      'Saat aplikasi mulai besar, kita butuh 3 pengaman tambahan: Error Boundary agar satu error render tidak mengubah seluruh layar jadi putih, React.lazy + Suspense agar halaman sekunder baru diunduh saat dibuka, serta pemahaman jujur kapan memo/useMemo perlu dipakai.',
    reassurance:
      'Jangan membungkus semua komponen dengan memo/useMemo sejak hari pertama. Ukur dulu bila memang terasa lambat pada daftar besar atau perhitungan berat.',
    glossary: [
      {
        term: 'Error Boundary',
        plainMeaning:
          'Class Component khusus React untuk menangkap error render pada komponen anak dan menampilkan UI cadangan aman.',
      },
      {
        term: 'React.lazy & Suspense',
        plainMeaning:
          'Pasangan fitur untuk memuat kode halaman secara bertahap (Code Splitting) sambil menampilkan tampilan tunggu.',
      },
      {
        term: 'React.memo',
        plainMeaning:
          'Pembungkus komponen agar melewati render ulang bila props yang diterima belum berubah.',
      },
      {
        term: 'useMemo',
        plainMeaning:
          'Hook untuk menyimpan sementara hasil perhitungan berat agar tidak dihitung ulang selama dependensi tetap sama.',
      },
    ],
  },
  'f12-m9': {
    plainExplanation:
      'React + Vite (SPA) dan Next.js sama-sama memakai React. Bedanya, SPA merakit tampilan sepenuhnya di browser (sederhana dan ideal untuk aplikasi kasir internal), sedangkan Next.js bisa merender HTML di server terlebih dahulu (unggul untuk toko online publik yang mengandalkan Google Search/SEO).',
    reassurance:
      'Kamu tidak tertinggal jika memilih React + Vite untuk proyek kasir POS TokoKarsa. Arsitektur yang paling sederhana dan sesuai kebutuhan selalu merupakan pilihan insinyur yang matang.',
    glossary: [
      {
        term: 'SPA (CSR)',
        plainMeaning:
          'Single-Page Application / Client-Side Rendering: HTML awal ringkas lalu JavaScript menggambar UI di browser.',
      },
      {
        term: 'SSR & RSC (Next.js)',
        plainMeaning:
          'Server-Side Rendering / React Server Components: merender HTML di server sebelum dikirim ke browser untuk SEO & muat awal cepat.',
      },
      {
        term: 'Direktif "use client"',
        plainMeaning:
          'Penanda di baris atas file Next.js yang menyatakan komponen memakai hook interaktif atau API browser.',
      },
      {
        term: 'Hydration Mismatch',
        plainMeaning:
          'Error saat HTML yang dirender server berbeda dengan hasil render pertama browser (misal akibat new Date() atau localStorage).',
      },
    ],
  },

  // ============================================================================
  // FASE 04 — BACKEND NODE.JS, EXPRESS & KONTRAK REST API
  // ============================================================================
  'f13-m2': {
    plainExplanation:
      'Mulai Fase 04 kita masuk ke ruang dapur belakang (server/). Pelajaran mental nomor satu seorang engineer backend adalah: JANGAN PERNAH PERCAYA DATA DARI BROWSER (Never Trust the Client)! Siapa pun pengguna nakal bisa menekan F12 di browsernya lalu memalsukan harga kopi dari Rp18.000 menjadi Rp1. Karena itu, browser hanya boleh mengirim kode barang dan jumlah beli, sedangkan harga resmi WAJIB dihitung ulang oleh server!',
    reassurance:
      'Karena alasan tersebut, validasi idealnya diterapkan pada dua lapisan: validasi di React untuk memberikan umpan balik cepat kepada pengguna, dan validasi di Express sebagai pemeriksaan akhir yang tidak dapat dilewati melalui konsol browser.',
    glossary: [
      {
        term: 'Trust Boundary (Batas Kepercayaan)',
        plainMeaning:
          'Garis pemisah tegas antara zona tidak tepercaya (browser/HP pengguna luar) dan zona tepercaya yang kita kuasai penuh (server & database).',
      },
      {
        term: 'Price Tampering',
        plainMeaning:
          'Serangan memalsukan angka harga atau total diskon di dalam paket request browser sebelum dikirim ke server.',
      },
      {
        term: 'Non-Blocking I/O Node.js',
        plainMeaning:
          'Kemampuan satu server Node.js melayani ratusan kasir bersamaan karena ia tidak ikut bengong saat menunggu database mengambil data.',
      },
    ],
  },
  'f16-m3': {
    plainExplanation:
      'Agar tim frontend dan tim backend tidak salah paham, alamat-alamat API dirancang mengikuti tata krama rapi bernama REST API. Alamatnya memakai kata benda jamak (/api/products, /api/orders), dan format amplop JSON balasannya selalu seragam baik saat sukses ({ data: ... }) maupun saat gagal ({ error: { code, message } }).',
    reassurance:
      'Konsistensi bentuk amplop balasan ini sangat memudahkan kode React Anda nanti: komponen di depan selalu tahu persis harus membaca pesan salah di properti error.message.',
    glossary: [
      {
        term: 'Endpoint API',
        plainMeaning:
          'Satu pintu layanan spesifik di server yang menggabungkan Method HTTP + alamat URL, contohnya POST /api/orders.',
      },
      {
        term: 'Idempotensi (Idempotency)',
        plainMeaning:
          'Jaminan aman bahwa jika satu permintaan pembayaran yang sama terkirim ulang karena sinyal putus-nyambung, server tidak mencatat tagihan ganda.',
      },
      {
        term: 'Pagination (Penomoran Halaman Data)',
        plainMeaning:
          'Membatasi pengiriman data bertahap (misal 20 transaksi per halaman) supaya server dan browser tidak jebol memuat jutaan baris sekaligus.',
      },
    ],
  },
  'f13-m4': {
    plainExplanation:
      'Bagaimana cara kerja kerangka Express di dalam server? Bayangkan ban berjalan pabrik: saat sepucuk permintaan HTTP masuk, ia melewati berurutan pos-pos pemeriksaan kecil bernama Middleware (pos pembuka izin CORS -> pos pembaca paket JSON -> pos pemeriksa kartu login -> baru masuk ke fungsi pengolah utama) yang disambungkan dengan pemanggilan fungsi next().',
    reassurance:
      'Urutan baris app.use(...) di file server/src/index.ts sangat menentukan! Pos pembaca JSON (express.json()) harus selalu dipasang DI ATAS pendaftaran rute API, sedangkan pos penangkap error harus dipasang PALING BAWAH.',
    glossary: [
      {
        term: 'Middleware Express',
        plainMeaning:
          'Fungsi pos perantara (req, res, next) yang memeriksa atau menyiapkan data request sebelum sampai ke fungsi rute tujuan.',
      },
      {
        term: 'express.json()',
        plainMeaning:
          'Middleware pembuka paket yang menerjemahkan teks JSON kiriman browser menjadi objek JavaScript siap pakai di req.body.',
      },
      {
        term: 'req.params vs req.query vs req.body',
        plainMeaning:
          'Tiga tempat titipan data: params di tengah jalur URL (/orders/:id), query setelah tanda tanya (?date=2026-12-19), dan body di dalam paket POST.',
      },
    ],
  },
  'f16-m4': {
    plainExplanation:
      'Tipe interface TypeScript ternyata menghilang habis saat kode sudah berjalan di server nyata! Artinya kalau ada orang luar mengirim qty: -5 atau qty: "abc" lewat aplikasi penguji API, TypeScript saja tidak bisa menghadangnya. Kita harus memasang pemeriksaan nilai nyata (Runtime Validation) dan menyatukan semua penanganan pesan gagal ke satu pintu terpusat (Centralized Error Handler).',
    reassurance:
      'Dengan membuat kelas khusus AppError dan satu fungsi errorHandler di paling bawah index.ts, kode rute Anda jadi sangat bersih—setiap ada aturan dilanggar, cukup lempar throw new AppError(...) dan pintu pusat yang akan mengemas kode status HTTP-nya!',
    glossary: [
      {
        term: 'Runtime Validation',
        plainMeaning:
          'Pemeriksaan isi data nyata saat server sedang hidup menerima kiriman pengguna (misal memastikan qty benar-benar bilangan bulat > 0).',
      },
      {
        term: 'AppError (Operational Error)',
        plainMeaning:
          'Kelas error buatan kita yang membawa kode HTTP terukur (seperti 400 input salah atau 409 stok habis), dibedakan dari crash bug tak terduga (500).',
      },
      {
        term: 'Centralized Error Handler',
        plainMeaning:
          'Middleware khusus 4 parameter (err, req, res, next) di ujung paling bawah Express yang menangkap semua error dan membalas JSON rapi tanpa membocorkan rahasia kode server.',
      },
    ],
  },
  'f16-m5': {
    plainExplanation:
      'Supaya file server tidak tumbuh menjadi satu file raksasa 2.000 baris yang memusingkan (Spaghetti Code), arsitektur industri membagi tugas dapur ke beberapa meja spesialis: Route/Controller fokus mengurus lalu lintas HTTP, Service fokus mengurus aturan bisnis toko (cek stok, hitung total Rupiah), dan Repository/DB fokus menjalankan bahasa SQL ke PostgreSQL.',
    reassurance:
      'Pemisahan ini membuat otak kita tenang saat mencari masalah: kalau salah kode status HTTP cek file routes/, kalau salah rumus hitung stok cek file services/!',
    glossary: [
      {
        term: 'Separation of Concerns (Arsitektur Berlapis)',
        plainMeaning:
          'Memisahkan kode berdasarkan tanggung jawabnya (lalu lintas HTTP vs aturan bisnis vs query database) agar mudah dirawat dan diuji.',
      },
      {
        term: 'Service Layer (checkoutService.ts)',
        plainMeaning:
          'Lapisan murni logika bisnis (misal pengurangan stok & pembuatan pesanan) yang tidak peduli apakah ia dipanggil dari browser web atau aplikasi kasir HP.',
      },
    ],
  },
  'f16-m6': {
    plainExplanation:
      'Sebelum menyambungkan server Express ke database PostgreSQL asli di Fase 05, kita merapikan kesiapan operasionalnya: memastikan variabel konfigurasi (.env) dicek tegas sejak detik pertama server dinyalakan (Fail-Fast), mengunci alamat CORS hanya untuk domain resmi, dan mencetak catatan kejadian terstruktur (Structured Logging) agar setiap transaksi mudah dilacak.',
    reassurance:
      'Jangan pernah mencatat (console.log) isi password user atau nomor rahasia token ke dalam log terminal, karena catatan log di server perusahaan bisa dibaca oleh tim pemantau sistem.',
    glossary: [
      {
        term: 'Fail-Fast Configuration',
        plainMeaning:
          'Prinsip langsung menolak menyalakan server dengan pesan jelas sejak detik ke-0 jika variabel penting seperti DATABASE_URL lupa diisi.',
      },
      {
        term: 'Structured Logging',
        plainMeaning:
          'Mencatat log server dalam format rapi yang memuat waktu, kode pelacak request, dan hasil statusnya, bukan sekadar console.log("tes 123").',
      },
    ],
  },
  // ============================================================================
  // FASE 05 — BASIS DATA RELASIONAL POSTGRESQL & TRANSAKSI ACID
  // ============================================================================
  'f14-m1': {
    plainExplanation:
      'Bagaimana cara menyimpan data Produk, Struk Pesanan, dan Rincian Barang yang dibeli supaya tidak berantakan seperti satu lembar Excel raksasa yang penuh kolom duplikat? Di dunia database relasional (SQL), kita memecahnya menjadi tabel-tabel terpisah yang saling terhubung lewat nomor identitas unik (Primary Key & Foreign Key).',
    reassurance:
      'Hubungan "Banyak-ke-Banyak" (satu struk berisi banyak produk, dan satu produk bisa dibeli di banyak struk) selalu diselesaikan dengan satu tabel jembatan di tengah bernama order_items (Rincian Baris Struk). Pola ini dipakai di hampir semua aplikasi toko di dunia!',
    glossary: [
      {
        term: 'ERD (Entity-Relationship Diagram)',
        plainMeaning:
          'Peta denah tabel-tabel database beserta garis hubungan di antara mereka sebelum kita menulis kode SQL.',
      },
      {
        term: 'Primary Key (PK)',
        plainMeaning:
          'Kolom nomor KTP unik milik setiap baris di sebuah tabel (misal products.id) yang dijamin tidak mungkin kembar dan tidak boleh kosong.',
      },
      {
        term: 'Foreign Key (FK)',
        plainMeaning:
          'Kolom rujukan di tabel anak (misal order_items.order_id) yang menunjuk resmi ke Primary Key tabel induk agar tidak ada data yatim-piatu.',
      },
      {
        term: 'Tabel Jembatan (Junction Table)',
        plainMeaning:
          'Tabel penghubung seperti order_items yang menjembatani hubungan banyak-ke-banyak antara tabel orders dan products.',
      },
    ],
  },
  'f14-m3': {
    plainExplanation:
      'Database PostgreSQL bisa menjadi penjaga gawang paling tangguh kalau kita memasang aturan tipe data dan larangan (Constraints) langsung di tingkat tabel. Misalnya: uang Rupiah WAJIB disimpan sebagai bilangan bulat (INTEGER/BIGINT), bukan angka desimal pecahan (FLOAT) yang punya bug pembulatan komputer; dan kolom stok kita pasangi sabuk pengaman CHECK (stock >= 0) sehingga mustahil bisa minus!',
    reassurance:
      'Kenapa barang yang sudah pernah terjual tidak boleh dihapus permanen dengan DELETE (Hard Delete)? Karena kalau produknya dihapus, riwayat struk bulan lalu akan kehilangan nama barangnya! Solusinya adalah Soft Delete: cukup beri kolom penanda is_active = false atau archived_at.',
    glossary: [
      {
        term: 'DDL (Data Definition Language)',
        plainMeaning:
          'Perintah SQL pembentuk kerangka tabel seperti CREATE TABLE dan ALTER TABLE.',
      },
      {
        term: 'CHECK Constraint',
        plainMeaning:
          'Hukum penjaga langsung di dalam tabel PostgreSQL, misalnya menolak keras penyimpanan jika nilai stok kurang dari nol (stock >= 0).',
      },
      {
        term: 'TIMESTAMPTZ',
        plainMeaning:
          'Tipe kolom waktu PostgreSQL yang otomatis memperhitungkan zona waktu (WIB/UTC) sehingga laporan pergantian hari tidak meleset.',
      },
      {
        term: 'Soft Delete',
        plainMeaning:
          'Menonaktifkan data dengan kolom penanda (tanpa menghapus baris fisiknya) demi menjaga keutuhan riwayat transaksi keuangan.',
      },
    ],
  },
  'f14-m9': {
    plainExplanation:
      'Normalisasi adalah seni merapikan tabel agar satu fakta cukup disimpan di satu tempat (misal ganti nama produk cukup ubah 1 baris di tabel products). TETAPI ada pengecualian emas di sistem kasir: saat pembeli beli Kopi seharga Rp18.000 hari ini, kita WAJIB menyalin angka 18.000 itu ke kolom unit_price di tabel order_items (Snapshot Historis). Kenapa? Supaya ketika bulan depan harga kopi naik jadi Rp22.000, angka di struk bulan lalu tidak ikut berubah!',
    reassurance:
      'Memahami kapan harus merapikan (Normalisasi) dan kapan wajib membekukan salinan harga saat transaksi (Snapshot Historis) adalah ciri pembeda antara sekadar penghafal sintaks SQL dan perancang sistem bisnis sejati.',
    glossary: [
      {
        term: 'Normalisasi (1NF–3NF)',
        plainMeaning:
          'Aturan penataan tabel database agar bebas dari duplikasi data yang membingungkan saat diperbarui.',
      },
      {
        term: 'Snapshot Historis (Denormalisasi Terkendali)',
        plainMeaning:
          'Menyalin nilai harga saat detik pembelian (unit_price) ke tabel rincian struk agar kenaikan harga di masa depan tidak merusak arsip masa lalu.',
      },
    ],
  },
  'f14-m8': {
    plainExplanation:
      'Data yang tadi kita pisah rapi ke beberapa tabel bisa digabungkan kembali kapan saja saat membuat laporan menggunakan perintah JOIN, lalu dikelompokkan per hari atau per produk memakai GROUP BY dan dijumlahkan memakai SUM() atau COUNT().',
    reassurance:
      'Bedakan INNER JOIN dan LEFT JOIN dengan mudah: INNER JOIN hanya menampilkan produk yang SUDAH PERNAH laku terjual, sedangkan LEFT JOIN menampilkan SEMUA produk di gudang (termasuk produk yang belum laku sama sekali dengan angka penjualan 0).',
    glossary: [
      {
        term: 'INNER JOIN vs LEFT JOIN',
        plainMeaning:
          'INNER JOIN hanya menggabungkan baris yang punya pasangan di kedua tabel; LEFT JOIN tetap membawa semua baris tabel kiri walau pasangannya kosong.',
      },
      {
        term: 'GROUP BY & Agregasi (SUM, COUNT)',
        plainMeaning:
          'Mengelompokkan banyak baris transaksi berdasarkan kategori/produk lalu menghitung total omzet atau jumlah struknya.',
      },
      {
        term: 'COALESCE(nilai, 0)',
        plainMeaning:
          'Fungsi penyelamat SQL untuk mengubah hasil kosong (NULL) ketika belum ada penjualan hari ini menjadi angka 0 yang bersih.',
      },
      {
        term: 'CTE (WITH ... AS)',
        plainMeaning:
          'Cara memecah query laporan SQL yang panjang menjadi tahapan-tahapan bernama rapi di bagian atas sehingga mudah dibaca.',
      },
    ],
  },
  'f15-m5': {
    plainExplanation:
      'Saat tabel transaksi baru berisi 50 baris, pencarian apa pun terasa kilat. Tapi begitu toko berjalan setahun dan tabel berisi 2 juta baris, mencari transaksi hari ini tanpa daftar indeks ibarat membaca buku tebal dari halaman 1 sampai halaman 1.000 satu per satu (Sequential Scan). Memasang B-Tree INDEX membuat PostgreSQL punya "daftar isi urut" sehingga langsung lompat ke halaman yang dicari dalam hitungan milidetik!',
    reassurance:
      'Kita juga menghindari jebakan N+1 Query: jangan pernah menaruh perintah await pool.query() di dalam perulangan for untuk ratusan barang satu per satu—ambil atau proses sekaligus agar database tidak tersedak.',
    glossary: [
      {
        term: 'B-Tree INDEX',
        plainMeaning:
          'Struktur daftar indeks terurut di PostgreSQL supaya pencarian kolom (seperti SKU atau tanggal transaksi) berjalan super cepat.',
      },
      {
        term: 'EXPLAIN ANALYZE',
        plainMeaning:
          'Perintah rontgen PostgreSQL untuk melihat rencana kerja asli dan berapa milidetik waktu yang dihabiskan sebuah query SQL.',
      },
      {
        term: 'N+1 Query Problem',
        plainMeaning:
          'Penyakit performa akibat memanggil query database berulang-ulang di dalam perulangan (loop), padahal bisa diambil sekali jalan.',
      },
    ],
  },
  'f15-m6': {
    plainExplanation:
      'Bayangkan sisa stok Roti tinggal 1 bungkus, lalu Kasir A dan Kasir B menekan tombol "Bayar" di detik yang persis sama! Tanpa penguncian transaksi database, keduanya sama-sama membaca sisa stok = 1, lalu stok terkuras menjadi minus atau barang terjual ganda! Di sub-bab krusial ini kita membungkus proses bayar dengan Transaksi ACID (BEGIN ... COMMIT / ROLLBACK) dan mengunci baris barang sesaat dengan SELECT ... FOR UPDATE.',
    reassurance:
      'Inilah puncak ilmu backend finansial: dengan BEGIN dan ROLLBACK, kalau langkah ke-3 gagal di tengah jalan, langkah ke-1 dan ke-2 otomatis dibatalkan bersih seolah tidak pernah terjadi apa-apa (All-or-Nothing).',
    glossary: [
      {
        term: 'Transaksi ACID (BEGIN / COMMIT / ROLLBACK)',
        plainMeaning:
          'Paket operasi database satu-kesatuan: harus sukses semuanya lalu disimpan permanen (COMMIT), atau jika ada 1 gagal maka batalkan semuanya (ROLLBACK).',
      },
      {
        term: 'Race Condition',
        plainMeaning:
          'Tabrakan data berbahaya ketika dua proses/kasir membaca dan mengubah stok barang yang sama pada sepersekian detik bersamaan.',
      },
      {
        term: 'SELECT ... FOR UPDATE (Row Lock)',
        plainMeaning:
          'Mengunci baris produk yang sedang dibeli kasir pertama sehingga kasir kedua wajib antre sepersekian detik sampai stok selesai dikurangi.',
      },
      {
        term: 'Deadlock',
        plainMeaning:
          'Kondisi saling tunggu mengunci silang—dicegah dengan selalu mengurutkan kode barang berdasarkan abjad SKU sebelum dikunci.',
      },
    ],
  },

  // ============================================================================
  // FASE 06 — AUTENTIKASI, OTORISASI (RBAC) & KEAMANAN OWASP
  // ============================================================================
  'f17-m1': {
    plainExplanation:
      'Pada Fase 06, kita menambahkan autentikasi dan otorisasi pegawai pada TokoKarsa POS. Autentikasi menjawab pertanyaan "siapa pengguna yang masuk?" (melalui email dan kata sandi), sedangkan otorisasi mengatur hak aksesnya (misalnya kasir mencatat transaksi, sedangkan pemilik dapat melihat laporan laba dan mengelola produk). Kata sandi tidak boleh disimpan dalam bentuk teks biasa di basis data, melainkan harus di-hash satu arah menggunakan algoritma khusus seperti bcrypt atau Argon2id.',
    reassurance:
      'Kenapa algoritma pengacak password justru harus "sengaja lambat" (sekitar 0,2 detik per cek)? Supaya kalau peretas mencuri tabelnya dan mencoba menebak jutaan password per detik dengan kartu grafis superkomputer, proses tebakannya menjadi terlalu lambat hingga butuh ratusan tahun!',
    glossary: [
      {
        term: 'Autentikasi (AuthN) vs Otorisasi (AuthZ)',
        plainMeaning:
          'Autentikasi memverifikasi identitas saat login (401 jika belum login); Otorisasi memeriksa hak jabatan setelah login (403 jika jabatan tidak berhak).',
      },
      {
        term: 'Password Hashing (bcrypt / Argon2id)',
        plainMeaning:
          'Menggiling password asli menjadi rangkaian karakter acak satu-arah yang mustahil dikembalikan menjadi teks password semula.',
      },
      {
        term: 'Salt',
        plainMeaning:
          'Bumbu karakter acak unik yang otomatis diselipkan bcrypt di tiap user supaya dua orang ber-password sama tetap menghasilkan hash berbeda.',
      },
    ],
  },
  'f17-m3': {
    plainExplanation:
      'Setelah kasir berhasil login sekali, bagaimana browser membuktikan ia masih login saat menekan tombol "Bayar" lima menit kemudian tanpa perlu mengetik password terus-menerus? Banyak tutorial menyuruh menyimpan token login di localStorage browser—padahal itu rawan dicuri skrip jahat! Cara jauh lebih aman untuk aplikasi web adalah menitipkan tiket sesi di dalam Cookie bersegel HttpOnly yang otomatis dibawa browser namun tidak bisa disentuh oleh kode JavaScript mana pun.',
    reassurance:
      'Saat memakai Cookie sesi lintas port lokal (:3000 ke :4000) atau lewat Vite Proxy, pastikan fungsi fetch() di React menyertakan opsi credentials: "include" agar browser rajin melampirkan kartu sesi tersebut di setiap permintaan.',
    glossary: [
      {
        term: 'Session ID Cookie',
        plainMeaning:
          'Kartu nomor tiket acak yang diberikan server seusai login dan otomatis dilampirkan browser pada setiap permintaan berikutnya.',
      },
      {
        term: 'Atribut HttpOnly',
        plainMeaning:
          'Segel pelindung Cookie agar kartu login tidak bisa dibaca atau dicuri lewat document.cookie oleh skrip JavaScript asing (XSS).',
      },
      {
        term: 'SameSite=Lax & Secure',
        plainMeaning:
          'SameSite mencegah situs asing membonceng cookie sesi Anda; Secure memastikan cookie hanya dikirim lewat jalur terenkripsi HTTPS di produksi.',
      },
    ],
  },
  'f17-m7': {
    plainExplanation:
      'Pernah melihat tombol "Masuk dengan Akun Google" di berbagai aplikasi? Itulah protokol OAuth 2.0. Alih-alih aplikasi kita ikut mengurus password Google milik pengguna, browser diarahkan sebentar ke halaman resmi Google, lalu kembali membawa kode tukar sekali pakai yang diverifikasi secara aman dari server-ke-server.',
    reassurance:
      'Di proyek kasir lokal kita, kita fokus merakit login email + password + Cookie HttpOnly mandiri terlebih dulu supaya Anda benar-benar menguasai mesin intinya dari nol tanpa ketergantungan layanan pihak ketiga.',
    glossary: [
      {
        term: 'OAuth 2.0 / OIDC',
        plainMeaning:
          'Protokol umum untuk mendelegasikan proses masuk secara aman ke penyedia identitas seperti Google atau Microsoft.',
      },
      {
        term: 'State Parameter & PKCE',
        plainMeaning:
          'Kode pengaman acak saat redirect OAuth agar sesi balasan login tidak bisa dibajak atau dipalsukan di tengah jalan.',
      },
    ],
  },
  'f17-m5': {
    plainExplanation:
      'Menyembunyikan tombol "Laporan Omzet Owner" di layar React ketika yang login adalah Kasir itu bagus untuk kerapian tampilan, TAPI sama sekali BUKAN keamanan! Kasir yang melek teknologi tetap bisa menembak alamat API /api/reports/daily langsung lewat terminal curl.exe. Maka setiap pintu rute sensitif di Express wajib dijaga oleh satpam middleware Role-Based Access Control (RBAC).',
    reassurance:
      'Periksa juga kepemilikan data (mencegah celah IDOR): jangan sampai Kasir Toko Cabang Bandung cukup mengganti angka ujung URL /api/orders/105 menjadi /api/orders/106 lalu bisa mengintip struk milik Toko Cabang Surabaya!',
    glossary: [
      {
        term: 'RBAC (Role-Based Access Control)',
        plainMeaning:
          'Pengaturan izin akses API di sisi server berdasarkan peran/jabatan akun (misal CASHIER vs OWNER).',
      },
      {
        term: 'IDOR (Insecure Direct Object Reference)',
        plainMeaning:
          'Celah keamanan ketika pengguna bisa mengakses data milik orang/cabang lain hanya dengan menebak dan mengganti nomor ID di URL.',
      },
    ],
  },
  'f17-m8': {
    plainExplanation:
      'Dua serangan web paling legendaris dalam daftar OWASP adalah SQL Injection (menyusupkan perintah penghancur tabel lewat kotak input pencarian) dan XSS (menyusupkan skrip pencuri lewat teks komentar/nama barang). Kabar baiknya: SQL Injection mati kutu 100% asal kita DISIPLIN memakai tanda tanya bernomor ($1, $2) di PostgreSQL dan pantang menyambung kalimat SQL langsung dengan variabel input pengguna!',
    reassurance:
      'React secara bawaan sudah otomatis menetralkan teks biasa di dalam {product.name} agar tidak dieksekusi sebagai skrip berbahaya (anti-XSS), selama Anda tidak nekat memakai properti berbahaya dangerouslySetInnerHTML.',
    glossary: [
      {
        term: 'SQL Injection',
        plainMeaning:
          'Serangan menyisipkan potongan perintah SQL berbahaya ke kotak input karena developer menggabungkan teks query secara mentah.',
      },
      {
        term: 'Parameterized Query ($1, $2)',
        plainMeaning:
          'Cara aman mengirim data ke PostgreSQL secara terpisah dari kalimat perintah SQL-nya sehingga input nakal diperlakukan murni sebagai teks biasa.',
      },
      {
        term: 'XSS (Cross-Site Scripting)',
        plainMeaning:
          'Serangan menyelundupkan kode JavaScript jahat agar ikut dijalankan di browser pengguna lain yang membuka halaman tersebut.',
      },
    ],
  },
  'f17-m9': {
    plainExplanation:
      'Untuk melengkapi perlindungan backend, terdapat empat mekanisme tambahan: pencegahan CSRF agar situs lain tidak memicu permintaan tanpa izin, pembatasan field input (*allowlist*) guna mencegah Mass Assignment (misalnya menyelipkan `role: "OWNER"` saat registrasi), Rate Limiting untuk membatasi percobaan login berulang, serta konfigurasi header keamanan HTTP.',
    reassurance:
      'Keamanan bukanlah fitur yang ditempel belakangan sehari sebelum rilis, melainkan kebiasaan kecil yang konsisten: parameter $1 di SQL, Cookie HttpOnly, middleware requireRole, dan pembatasan kolom input.',
    glossary: [
      {
        term: 'CSRF (Cross-Site Request Forgery)',
        plainMeaning:
          'Serangan menjebak browser pengguna yang sedang login agar tanpa sadar mengirim perintah ke server kita dari tab situs jahat.',
      },
      {
        term: 'Mass Assignment',
        plainMeaning:
          'Celah ketika server menyimpan mentah seluruh isi req.body ke database sehingga user bisa menyelundupkan kolom terlarang seperti role="OWNER".',
      },
      {
        term: 'Rate Limiting',
        plainMeaning:
          'Pembatas jumlah percobaan per menit pada pintu sensitif (seperti /api/auth/login) untuk menggagalkan robot penebak password (Brute Force).',
      },
    ],
  },

  // ============================================================================
  // FASE 07 — POLA FULL-STACK MODERN: ZOD, TANSTACK QUERY & WEBHOOK QRIS
  // ============================================================================
  'f18-m1': {
    plainExplanation:
      'Di Fase 04 kita menulis kode pengecekan if satu per satu untuk memvalidasi kiriman data pesanan. Saat formulir makin kompleks, menulis puluhan if manual itu melelahkan dan rawan terlewat. Pustaka Zod memungkinkan kita menulis satu "cetakan aturan skema" yang ringkas—ia otomatis memvalidasi data nyata di server sekaligus menghasilkan tipe TypeScript-nya secara gratis!',
    reassurance:
      'Pikirkan Zod sebagai satpam meja pendaftaran yang membawa daftar centang lengkap: kalau ada SKU kosong atau jumlah beli bukan angka bulat positif, Zod langsung menolak di pintu depan dengan daftar kesalahan yang sangat rapi.',
    glossary: [
      {
        term: 'Schema Validation (Zod)',
        plainMeaning:
          'Pustaka pendeklarasi aturan bentuk dan batas nilai data saat aplikasi berjalan (runtime) yang terintegrasi penuh dengan TypeScript.',
      },
      {
        term: 'z.infer<typeof Schema>',
        plainMeaning:
          'Kemampuan ajaib Zod mengekstrak tipe TypeScript otomatis dari aturan skema sehingga kita tidak perlu menulis ulang interface dua kali.',
      },
      {
        term: 'safeParse()',
        plainMeaning:
          'Metode validasi Zod yang tidak melempar crash mendadak, melainkan mengembalikan objek rapi { success: true/false }.',
      },
    ],
  },
  'f18-m2': {
    plainExplanation:
      'Mengambil data katalog produk dari server memakai useEffect + beberapa useState manual (loading, error, data) sebenarnya cukup merepotkan—apalagi kalau stok barang harus otomatis disegarkan ulang begitu transaksi pembayaran berhasil! TanStack Query (React Query) mengambil alih semua kerumitan itu: cukup panggil useQuery untuk membaca data dan useMutation untuk mengirim pembayaran, lalu stok di layar otomatis ter-update segar!',
    reassurance:
      'Setelah merasakan ringkasnya useQuery dan invalidateQueries(["products"]) di Fase 07 ini, Anda akan paham kenapa hampir semua perusahaan pemakai React mengandalkan TanStack Query untuk urusan data server.',
    glossary: [
      {
        term: 'Client State vs Server State',
        plainMeaning:
          'Client State murni milik layar lokal (isi keranjang sebelum dibayar, kata ketikan); Server State adalah pinjaman potret data dari database (daftar produk & stok).',
      },
      {
        term: 'useQuery',
        plainMeaning:
          'Hook TanStack Query untuk mengambil, menyimpan cache pintar, dan memantau status loading/error data dari endpoint GET.',
      },
      {
        term: 'useMutation & invalidateQueries',
        plainMeaning:
          'useMutation menjalankan aksi pengubah data (POST pesanan); invalidateQueries memberi sinyal agar daftar produk langsung dimuat ulang sehingga angka stok terbaru muncul!',
      },
    ],
  },
  'f18-m3': {
    plainExplanation:
      'Di proyek ini kita sengaja menulis perintah SQL asli menggunakan paket pg supaya Anda benar-benar mengerti mesin di balik kap mobil. Di dunia kerja, Anda juga akan bertemu alat pembantu bernama Query Builder / ORM (seperti Drizzle atau Prisma) yang membungkus tabel SQL menjadi fungsi TypeScript. Sub-bab ini membandingkan secara jujur kapan lebih baik memakai SQL murni dan kapan memakai ORM.',
    reassurance:
      'Developer yang belajar dari ORM duluan sering panik saat harus menulis laporan analitik atau mengunci stok transaksi. Sebaliknya, karena Anda sudah menguasai SQL & transaksi PostgreSQL asli di Fase 05, mempelajari Drizzle atau Prisma nanti hanya butuh waktu satu sore!',
    glossary: [
      {
        term: 'Raw SQL Driver (pg)',
        plainMeaning:
          'Menulis kalimat SQL standar secara langsung—memberi kendali performa 100% tanpa lapisan penyembunyi.',
      },
      {
        term: 'ORM / Query Builder (Drizzle, Prisma)',
        plainMeaning:
          'Pustaka yang memetakan tabel database menjadi kode TypeScript agar query harian mendapat bantuan auto-complete tipe kolom.',
      },
    ],
  },
  'f18-m4': {
    plainExplanation:
      'Pada lingkungan produksi, berkas gambar produk sebaiknya tidak disimpan langsung di disk lokal server Express karena dapat hilang saat server di-deploy ulang. Pendekatan yang umum digunakan adalah menyimpannya di layanan object storage terpisah (seperti AWS S3 atau Cloudflare R2) melalui URL unggah sementara (*Presigned URL*).',
    reassurance:
      'Di database PostgreSQL, kita TIDAK menyimpan isi biner file fotonya (karena akan membuat database bengkak dan lambat), melainkan hanya menyimpan alamat URL teks gambarnya saja!',
    glossary: [
      {
        term: 'Object Storage (S3 / Cloudflare R2)',
        plainMeaning:
          'Layanan penyimpanan file awan khusus gambar, PDF, dan video yang terpisah dari mesin server kode maupun database SQL.',
      },
      {
        term: 'Presigned URL',
        plainMeaning:
          'Tautan izin unggah sementara berbatas waktu (misal berlaku 5 menit) agar browser bisa mengunggah foto langsung ke Object Storage dengan aman.',
      },
    ],
  },
  'f19-m1': {
    plainExplanation:
      'Saat pembeli membayar dengan scan QRIS di kasir, uangnya diproses dulu oleh penyedia gerbang pembayaran (Payment Gateway seperti Midtrans/Xendit). Begitu uang pembeli masuk, server Payment Gateway akan mengetuk pintu khusus di server kita bernama Webhook (/api/webhooks/qris) untuk mengabarkan: "Pesanan #12 SUDAH LUNAS!". Agar penjahat tidak bisa memalsukan kabar lunas tersebut, kita wajib memeriksa segel tanda tangan kriptografi HMAC pada teks mentah (rawBody) suratnya!',
    reassurance:
      'Kenapa pemeriksaan segel HMAC wajib memakai teks mentah asli (rawBody) sebelum diubah oleh express.json()? Karena beda satu spasi saja pada urutan teks JSON akan menghasilkan kode segel HMAC yang sama sekali berbeda!',
    glossary: [
      {
        term: 'Webhook',
        plainMeaning:
          'Panggilan HTTP otomatis dari server luar (misal Payment Gateway QRIS) ke endpoint server kita saat terjadi peristiwa penting seperti pembayaran lunas.',
      },
      {
        term: 'HMAC-SHA256 Signature',
        plainMeaning:
          'Segel tanda tangan digital hasil hitungan isi paket asli + kunci rahasia bersama (WEBHOOK_SECRET) untuk membuktikan pengirimnya asli.',
      },
      {
        term: 'crypto.timingSafeEqual',
        plainMeaning:
          'Fungsi pembanding segel rahasia dengan waktu konstan agar peretas tidak bisa menebak huruf segel sedikit demi sedikit lewat selisih mikrodetik.',
      },
    ],
  },
  'f19-m2': {
    plainExplanation:
      'Tidak semua pekerjaan boleh dikerjakan saat pembeli sedang berdiri menunggu di depan meja kasir! Tugas berat yang makan waktu beberapa detik—seperti membuat PDF rekap bulanan atau mengirim email struk—harus dilempar ke antrean pekerja belakang layar (Background Job Queue) agar balasan kasir tetap selesai dalam sekejap (<100 milidetik).',
    reassurance:
      'Prinsip sederhananya: lakukan yang wajib saja untuk mengesahkan transaksi di jalur utama (simpan order & potong stok), lalu titipkan tugas pelengkap (kirim notifikasi/email) ke antrean latar belakang.',
    glossary: [
      {
        term: 'Background Job & Message Queue',
        plainMeaning:
          'Daftar antrean tugas berat yang dikerjakan di latar belakang oleh proses pekerja terpisah supaya respons ke pengguna tidak lambat.',
      },
      {
        term: 'Cron Job',
        plainMeaning:
          'Pengatur jadwal otomatis berulang di server, misalnya menjalankan rekap tutup buku setiap jam 23:59 malam.',
      },
    ],
  },

  // ============================================================================
  // FASE 20 — PENGUJIAN OTOMATIS & DEBUGGING
  // ============================================================================
  'f20-m1': {
    plainExplanation:
      'Saat aplikasi mengalami bug, pemula sering panik lalu asal mengubah-ubah lima tempat sekaligus sambil berharap ajaib sembuh. Engineer profesional bekerja seperti dokter memakai metode ilmiah: baca pesan error paling atas beserta nomor barisnya, periksa bukti di tab Network apakah salahnya di kiriman browser atau balasan server, perkecil sumber masalahnya, baru perbaiki satu titik penyebab aslinya.',
    reassurance:
      'Ingat rumus cepat 2 detik: kalau di tab Network statusnya 4xx, periksa data yang dikirim kode frontend React Anda; kalau statusnya 500, langsung buka jendela terminal tempat server Express menyala untuk membaca lokasi baris errornya!',
    glossary: [
      {
        term: 'Stack Trace',
        plainMeaning:
          'Jejak urutan nama file dan nomor baris kode yang tercetak saat terjadi error, menuntun kita langsung ke titik sumber masalah.',
      },
      {
        term: 'Minimal Reproduction',
        plainMeaning:
          'Langkah urutan terkecil yang konsisten memicu bug tersebut muncul, sehingga kita juga bisa memastikan bugnya benar-benar hilang setelah diperbaiki.',
      },
    ],
  },
  'f20-m2': {
    plainExplanation:
      'Menguji aplikasi dengan cara klik tombol satu-satu di browser setiap habis mengubah kode itu lambat dan pasti ada skenario yang lupa dicek. Di sini kita menulis kode Pengujian Otomatis (Automated Tests) menggunakan Vitest: robot penguji yang dalam waktu kurang dari 1 detik mengecek apakah rumus hitung keranjang, pajak, dan pengurangan kuantitas masih 100% akurat!',
    reassurance:
      'Pola menulis tes selalu terdiri dari 3 langkah sederhana (AAA): siapkan data awal (Arrange), panggil fungsinya (Act), lalu periksa apakah hasilnya sesuai harapan dengan expect(...).toBe(...) (Assert).',
    glossary: [
      {
        term: 'Unit Test (Vitest)',
        plainMeaning:
          'Pengujian otomatis terisolasi pada fungsi murni (seperti matematika keranjang cartMath.ts) yang berjalan super cepat dalam milidetik.',
      },
      {
        term: 'Integration Test',
        plainMeaning:
          'Pengujian otomatis yang memeriksa kerja sama antar-komponen nyata, misalnya menguji endpoint API Express sampai ke database uji.',
      },
      {
        term: 'Regression Bug',
        plainMeaning:
          'Fitur lama yang tadinya sudah benar tiba-tiba ikut rusak saat kita menambah fitur baru—inilah yang langsung tertangkap oleh Automated Test!',
      },
    ],
  },
  'f21-m1': {
    plainExplanation:
      'Saat ngoding di laptop kita menjalankan npm run dev, tetapi server pengembangan itu tidak dirancang untuk dibuka ribuan orang di internet. Sebelum tayang ke publik, proyek React harus "dipanggang matang" lewat perintah npm run build menjadi sekumpulan file HTML, CSS, dan JavaScript statis berukuran super kecil di folder dist/ yang telah diberi sidik jari nama file (Content Hash) agar cepat dimuat ulang.',
    reassurance:
      'Menjalankan perintah npm run build secara berkala juga merupakan ujian ketelitian terbaik, karena ia memaksa kompiler TypeScript memeriksa seluruh file proyek tanpa kompromi sebelum menghasilkan paket rilis.',
    glossary: [
      {
        term: 'Production Bundle (dist/)',
        plainMeaning:
          'Hasil kompilasi akhir kode frontend yang sudah diringkas, dihapus komentarnya, dan dioptimalkan ukurannya untuk pengunjung nyata.',
      },
      {
        term: 'Cache Busting (Content Hash)',
        plainMeaning:
          'Penambahan kode unik di nama file (misal index-a83f9c.js) yang otomatis berubah tiap ada update kode supaya browser pengguna tidak terjebak tampilan lama.',
      },
    ],
  },
  'f21-m5': {
    plainExplanation:
      'Sering dengar keluhan klasik "Kok di laptop saya jalan lancar, tapi pas dipasang di server malah error?" Docker menyelesaikan masalah itu selamanya dengan mengemas aplikasi kita beserta versi Node.js yang pas ke dalam satu peti kemas standar (Container Image). Lalu GitHub Actions (CI/CD) bertindak sebagai robot pemeriksa kualitas otomatis setiap kali kita mengunggah kode ke GitHub!',
    reassurance:
      'Pada pola Docker Multi-Stage yang kita rakit di Lab Fase 08, hasil build tampilan React (client/dist) disajikan langsung oleh server Express yang sama di pintu tunggal—sehingga saat tayang di produksi, frontend dan backend berada di satu rumah yang sama!',
    glossary: [
      {
        term: 'Dockerfile (Multi-Stage Build)',
        plainMeaning:
          'Resep bertahap untuk mengompilasi aplikasi di ruang bengkel pertama, lalu hanya memindahkan hasil bersihnya ke peti kontainer produksi yang ramping.',
      },
      {
        term: 'CI/CD (GitHub Actions)',
        plainMeaning:
          'Robot otomatis di GitHub yang menjalankan pemeriksaan tipe TypeScript, tes Vitest, dan build setiap ada kode baru yang di-push.',
      },
      {
        term: 'Health Check (/api/health)',
        plainMeaning:
          'Endpoint pemeriksa denyut nadi aplikasi yang dipantau mesin Cloud untuk memastikan server dan sambungan database masih sehat.',
      },
    ],
  },
  'f21-m7': {
    plainExplanation:
      'Begitu aplikasi toko sudah hidup melayani transaksi uang nyata, kita tidak boleh sembarangan mengubah kolom tabel yang membuat server mati setengah jam, dan kita WAJIB punya cadangan data (Backup) otomatis yang rutin diuji pemulihannya. Sub-bab ini mengajarkan pola ubah tabel bertahap tanpa mematikan layanan (Expand-Contract) serta pemantauan kesehatan produksi.',
    reassurance:
      'Pepatah emas engineer infrastruktur: "Backup database yang belum pernah dicoba di-restore bukanlah backup, melainkan sekadar harapan."',
    glossary: [
      {
        term: 'Zero-Downtime Migration (Expand–Contract)',
        plainMeaning:
          'Strategi mengubah struktur tabel produksi secara bertahap (tambah kolom baru dulu -> sesuaikan kode -> baru hapus kolom lama belakangan) tanpa memutus transaksi.',
      },
      {
        term: 'Observabilitas (Logs, Metrics, Alerts)',
        plainMeaning:
          'Kemampuan memantau kondisi kesehatan server dari luar lewat catatan log terstruktur, grafik kecepatan respons, dan alarm peringatan dini.',
      },
    ],
  },

  // ============================================================================
  // FASE 09 — REKAYASA BERBANTUAN AI & CAPSTONE ARSITEKTUR PRODUKSI
  // ============================================================================
  'f22-m1': {
    plainExplanation:
      'Sekarang Anda sudah memahami seluruh pondasi asli dari Fase 00 sampai Fase 08! Inilah saatnya memanfaatkan AI secara benar. Pemula yang tidak paham arsitektur biasanya menyuruh AI dengan kalimat kabur ("Buatkan web kasir bagus")—hasilnya pasti kode berantakan penuh lubang keamanan (Vibe Coding). Sebaliknya, Anda sekarang mampu memberi perintah berbasis spesifikasi arsitektur tegas (Spec-First Prompting) di mana Anda bertindak sebagai Arsitek Kepala dan AI menjadi asisten pengetik cepat!',
    reassurance:
      'AI sangat hebat saat diberi batasan kontrak yang spesifik (nama file, skema tabel SQL, tipe TypeScript tanpa any, dan aturan keamanan), tetapi sangat ceroboh bila dibiarkan menebak-nebak arsitektur sendiri.',
    glossary: [
      {
        term: 'Vibe Coding vs Spec-First Engineering',
        plainMeaning:
          'Vibe Coding adalah menyalin kode AI tanpa mengerti isinya; Spec-First Engineering adalah mengunci desain arsitektur & kontrak data dulu sebelum menugaskan AI.',
      },
      {
        term: 'Context Boundaries',
        plainMeaning:
          'Memberikan konteks file dan aturan arsitektur proyek yang relevan kepada AI agar kode yang dihasilkan menyatu mulus dengan proyek yang sudah ada.',
      },
    ],
  },
  'f23-m1': {
    plainExplanation:
      'Sebelum membangun fitur baru apa pun (baik diketik sendiri maupun dibantu AI), biasakan menulis satu lembar dokumen kontrak ringkas (ARCHITECTURE_SPEC.md) yang menyatukan 3 hal dalam satu halaman: aturan bisnisnya apa (PRD mini), tabel SQL-nya seperti apa (ERD), dan alamat beserta bentuk JSON API-nya bagaimana (Kontrak REST).',
    reassurance:
      'Menulis dokumen spesifikasi 1 halaman ini hanya memakan waktu 10 menit, tetapi menghemat berjam-jam waktu bongkar-pasang akibat frontend dan backend tidak nyambung!',
    glossary: [
      {
        term: 'PRD (Product Requirements Document)',
        plainMeaning:
          'Ringkasan tujuan fitur, siapa penggunanya, aturan bisnis wajib, dan batasan kasus khusus yang harus ditangani.',
      },
      {
        term: 'API Contract',
        plainMeaning:
          'Kesepakatan tertulis mengenai URL endpoint, metode HTTP, bentuk input, dan bentuk output JSON sebelum kode ditulis.',
      },
    ],
  },
  'f23-m2': {
    plainExplanation:
      'Jangan pernah membangun aplikasi besar dengan cara membuat 30 tabel database sekaligus di minggu pertama, lalu 40 endpoint API di minggu kedua, baru membuat layar di minggu ketiga—kalau ternyata ada salah desain, bongkarnya setengah mati! Bangunlah secara irisan tipis tegak lurus ujung-ke-ujung (Vertical Slice): selesaikan 1 fitur utuh mulai dari SQL -> Endpoint Express -> Komponen React -> Tes sampai benar-benar jalan, baru lanjut ke fitur kedua!',
    reassurance:
      'Di Lab Fase 09 nanti, Anda langsung mempraktikkan Vertical Slice ini dengan membangun fitur baru "Laporan Omzet Harian Khusus Owner" menembus dari query agregasi PostgreSQL, rute Express ber-RBAC OWNER, sampai kartu UI di React!',
    glossary: [
      {
        term: 'Vertical Slice Architecture',
        plainMeaning:
          'Strategi menyelesaikan satu fitur tipis secara tuntas menembus database, backend, frontend, dan pengujian sebelum pindah ke fitur berikutnya.',
      },
    ],
  },
  'f22-m2': {
    plainExplanation:
      'Kode buatan AI sering terlihat rapi di permukaan sehingga mengecoh pemula, padahal di dalamnya menyimpan bom waktu: memakai FLOAT untuk uang, lupa mengunci baris stok transaksi, bocor kunci rahasia di VITE_, atau hanya menyembunyikan tombol admin di layar tanpa menjaga API-nya. Sub-bab ini membekali Anda dengan 7 Daftar Periksa Audit Kode AI sebelum satu baris pun diizinkan masuk ke proyek produksi Anda.',
    reassurance:
      'Ketujuh poin audit ini merangkum seluruh ilmu inti yang telah Anda pelajari dari Fase 00 hingga Fase 08 menjadi daftar centang praktis siap pakai seumur hidup karier Anda.',
    glossary: [
      {
        term: 'Code Review / Security Audit',
        plainMeaning:
          'Pemeriksaan kritis baris demi baris terhadap keamanan, kebenaran transaksi data, tipe TypeScript, dan penanganan error sebelum kode digabungkan ke cabang utama.',
      },
    ],
  },
  'f22-m3': {
    plainExplanation:
      'Di dunia kerja nyata, 70% waktu seorang software engineer bukanlah membuat proyek baru dari nol, melainkan membaca, memahami, dan merapikan kode lama warisan orang lain atau hasil generasi AI (Legacy Code). Kita mempelajari cara memetakan alur kode asing dari pintu masuknya tanpa panik, lalu merapikannya sedikit demi sedikit (Refactoring) sambil dijaga oleh tes otomatis.',
    reassurance:
      'Aturan pertama merapikan kode asing (Refactoring): pastikan perilaku luarnya tetap sama persis dan dilindungi tes, jangan mengubah struktur kode sekaligus mengubah rumus bisnis dalam satu langkah yang sama.',
    glossary: [
      {
        term: 'Legacy Code',
        plainMeaning:
          'Kode lama yang sudah berjalan di sistem namun sulit dipahami, minim dokumentasi, atau belum memiliki pengujian otomatis.',
      },
      {
        term: 'Refactoring',
        plainMeaning:
          'Merapikan struktur internal kode agar lebih bersih dan mudah dirawat tanpa mengubah perilaku maupun hasil akhirnya.',
      },
    ],
  },
  'f23-m3': {
    plainExplanation:
      'Selamat sampai di puncak perjalanan Monograf Rekayasa Web & Basis Data! Di sub-bab penutup ini kita meninjau utuh arsitektur TokoKarsa POS yang telah Anda rakit sendiri baris demi baris dari folder kosong di Fase 00 hingga menjadi sistem full-stack lengkap dengan PostgreSQL ACID, Auth Cookie HttpOnly + RBAC, Zod, TanStack Query, Webhook HMAC QRIS, Vitest, Docker, CI/CD, dan Laporan Omzet Owner—beserta peta jalan langkah karier Anda selanjutnya menuju Cloud Engineering!',
    reassurance:
      'Anda kini tidak lagi sekadar peniru tutorial atau penyalin kode AI yang buta. Anda sudah memegang peta mental utuh bagaimana browser, frontend React, backend Express, dan database PostgreSQL bekerja sama secara presisi.',
    glossary: [
      {
        term: 'Production Readiness Checklist',
        plainMeaning:
          'Daftar pemeriksaan kelayakan akhir mencakup keamanan, keutuhan database, pengujian otomatis, dan kesiapan pemulihan sebelum aplikasi resmi melayani publik.',
      },
      {
        term: 'End-to-End Ownership',
        plainMeaning:
          'Kapasitas seorang engineer untuk memahami, merancang, membangun, menguji, dan mendiagnosa sistem secara menyeluruh dari layar pengguna hingga tabel database.',
      },
    ],
  },
  // ============================================================================
  // FASE 00 — ORIENTASI, KOMPUTER & ALAT KERJA
  // ============================================================================
  'f00-m1': {
    plainExplanation:
      'Di langkah paling awal ini kita belum menulis satu baris kode pun. Kita hanya berkenalan dengan gambaran besar cara kerja website dan aplikasi web lewat contoh nyata TokoKarsa POS. Cukup pahami tiga peran besarnya dengan analogi restoran: tampilan depan yang dilihat pembeli (Frontend), dapur pengolah pesanan (Backend), dan gudang penyimpanan data permanen (Database).',
    reassurance:
      'Kamu tidak perlu langsung mengerti cara membuat ketiga lapisan itu sekarang. Bayangkan saja sedang melihat denah bangunan sebelum belajar memasang batu bata satu per satu.',
    glossary: [
      {
        term: 'Website',
        plainMeaning:
          'Halaman informasi di internet yang dibuka lewat browser, biasanya bersifat statis seperti brosur digital.',
      },
      {
        term: 'Aplikasi Web',
        plainMeaning:
          'Program di web yang lebih hidup karena bisa menerima input, menghitung aturan bisnis, dan menyimpan data (contoh: TokoKarsa POS).',
      },
      {
        term: 'Browser',
        plainMeaning:
          'Aplikasi pembuka halaman web di laptop atau ponsel, seperti Google Chrome, Microsoft Edge, atau Mozilla Firefox.',
      },
      {
        term: 'Frontend',
        plainMeaning:
          'Bagian tampilan aplikasi web yang berjalan di browser — tombol, teks, warna, tabel, dan tata letak.',
      },
      {
        term: 'Backend',
        plainMeaning:
          'Program di komputer server yang memproses logika bisnis, memeriksa stok/harga resmi, dan menjaga keamanan data.',
      },
      {
        term: 'Database',
        plainMeaning:
          'Gudang penyimpanan data permanen agar data produk dan transaksi tidak hilang walau browser ditutup atau komputer dimatikan.',
      },
      {
        term: 'Server',
        plainMeaning:
          'Komputer khusus yang menyala terus untuk melayani permintaan dari banyak browser pengguna.',
      },
    ],
  },
  'f00-m2': {
    plainExplanation:
      'Belajar membuat web adalah perjalanan panjang yang seru bila ekspektasinya tepat. Di sub-modul ini kamu melihat peta 6 Blok (24 fase) dari nol sampai jadi aplikasi utuh, alasan kenapa materi sulit dikenalkan bertahap, serta cara memanfaatkan 5 tab ruang belajar ini supaya kamu tidak sekadar membaca teori.',
    reassurance:
      'Merasa lambat, bingung, atau sering lupa istilah di minggu-minggu awal itu sangat wajar. Semua programmer pernah merasakannya—kuncinya adalah konsisten mencoba sedikit demi sedikit.',
    glossary: [
      {
        term: 'Blok Kurikulum',
        plainMeaning:
          'Pengelompokan besar 24 fase belajar menjadi 6 tahap (Blok A Fondasi sampai Blok F Capstone & Karier).',
      },
      {
        term: 'Kurikulum Spiral',
        plainMeaning:
          'Cara belajar bertahap: topik penting dikenalkan versi ringannya dulu, lalu diperdalam di fase berikutnya.',
      },
      {
        term: 'Milestone',
        plainMeaning:
          'Target hasil nyata di akhir setiap fase (contoh: folder belajar-web/ rapi atau Kasir Console jalan) sebagai penanda kemajuan.',
      },
      {
        term: 'Tutorial Hell',
        plainMeaning:
          'Jebakan terus membaca materi atau menonton video tanpa pernah mengetik dan mencoba latihan sendiri.',
      },
      {
        term: 'Active Recall',
        plainMeaning:
          'Cara belajar dengan mencoba menjawab atau mengerjakan sendiri tanpa melihat kunci dulu agar pemahaman lebih melekat.',
      },
      {
        term: 'Full-Stack',
        plainMeaning:
          'Aplikasi web utuh yang menggabungkan tampilan Frontend, logika server Backend, hingga penyimpanan Database.',
      },
    ],
  },
  'f00-m3': {
    plainExplanation:
      'Sebelum menyimpan file kode, kamu perlu rapi mengatur file dan folder di komputer. Di sini kamu belajar membaca ekstensi file (dan menyalakannya di Windows agar tidak tertipu akhiran .txt tersembunyi), mengenal file pengaturan bertitik di awal, membedakan alamat lengkap (path absolut) dengan alamat relatif (./ dan ../), serta memberi nama file tanpa spasi.',
    reassurance:
      'Menata folder dengan rapi mungkin terasa sepele sekarang, tetapi kebiasaan ini akan menyelamatkanmu dari puluhan error "file tidak ditemukan" di fase-fase berikutnya.',
    glossary: [
      {
        term: 'File & Folder (Direktori)',
        plainMeaning:
          'File adalah satuan dokumen/kode, sedangkan folder (direktori) adalah wadah untuk mengelompokkan file dan subfolder.',
      },
      {
        term: 'Ekstensi File',
        plainMeaning:
          'Akhiran nama file setelah tanda titik (.html, .css, .js, .txt) yang menunjukkan jenis isi file kepada komputer.',
      },
      {
        term: 'File Tersembunyi',
        plainMeaning:
          'File pengaturan yang diawali tanda titik (contoh: .gitignore, .env) yang sering disembunyikan secara bawaan oleh komputer.',
      },
      {
        term: 'Path Absolut',
        plainMeaning:
          'Alamat lengkap lokasi file mulai dari drive/akar komputer (contoh: C:\\Users\\Budi\\belajar-web\\index.html).',
      },
      {
        term: 'Path Relatif',
        plainMeaning:
          'Alamat file yang dihitung dari posisi folder saat ini memakai ./ (folder ini) atau ../ (naik satu folder).',
      },
      {
        term: 'Subfolder',
        plainMeaning:
          'Folder yang berada di dalam folder lain, misalnya catatan/ yang berada di dalam belajar-web/.',
      },
    ],
  },
  'f00-m4': {
    plainExplanation:
      'Di sini kita menyiapkan dua alat kerja utama di laptopmu: VS Code sebagai meja kerja untuk menulis kode, dan Node.js LTS sebagai mesin penjalan JavaScript di luar browser. Pastikan keduanya terpasang dengan benar dan terverifikasi lewat perintah node -v di terminal karena proyek mini Kasir Console di Fase 05 langsung membutuhkannya.',
    reassurance:
      'Kamu tidak perlu memasang puluhan ekstensi atau menghafal semua tombol VS Code sekaligus. Tiga ekstensi (Prettier, Live Server, ESLint) dan beberapa shortcut dasar sudah sangat cukup untuk perjalanan panjangmu.',
    glossary: [
      {
        term: 'VS Code',
        plainMeaning:
          'Visual Studio Code — editor kode gratis dan ringan yang paling banyak dipakai programmer web.',
      },
      {
        term: 'Node.js',
        plainMeaning:
          'Mesin yang memungkinkan laptopmu menjalankan kode JavaScript langsung di terminal tanpa membuka browser.',
      },
      {
        term: 'LTS (Long Term Support)',
        plainMeaning:
          'Versi rilis Node.js yang paling stabil, teruji, dan didukung dalam jangka panjang — selalu pilih versi ini.',
      },
      {
        term: 'npm',
        plainMeaning:
          'Pengelola paket bawaan Node.js untuk memasang pustaka bantu proyek (di Windows PowerShell bisa dipanggil dengan npm.cmd).',
      },
      {
        term: 'Ekstensi Editor',
        plainMeaning:
          'Alat tambahan di dalam VS Code seperti Prettier (merapikan kode), Live Server (pratinjau HTML), dan ESLint (pengecek aturan).',
      },
      {
        term: 'Format on Save',
        plainMeaning:
          'Pengaturan VS Code agar tata letak kode otomatis dirapikan setiap kali kamu menekan Ctrl + S.',
      },
      {
        term: 'PATH',
        plainMeaning:
          'Daftar alamat folder tempat sistem mencari program saat kamu mengetik perintah seperti node atau code di terminal.',
      },
      {
        term: 'ExecutionPolicy',
        plainMeaning:
          'Aturan keamanan bawaan Windows PowerShell yang kadang memblokir skrip npm.ps1 (solusi aman: ketik npm.cmd).',
      },
    ],
  },
  'f00-m5': {
    plainExplanation:
      'Terminal mungkin awalnya tampak menyeramkan karena hanya layar teks tanpa ikon. Tenang saja—di Fase 00 kamu cukup mengenal 6 perintah pendek untuk melihat posisi folder, melihat isi folder, membuat folder baru, berpindah masuk/keluar, dan membersihkan layar. Ditambah dua tombol penyelamat (Tab dan Ctrl + C), bekerja di terminal akan terasa jauh lebih cepat.',
    reassurance:
      'Perintah melihat posisi (pwd) dan melihat isi folder (dir) sama sekali aman dan tidak menghapus apa pun. Jangan takut mencoba mengetiknya di terminal bawaan VS Code.',
    glossary: [
      {
        term: 'Terminal / CLI',
        plainMeaning:
          'Command Line Interface — antarmuka teks tempat kamu memberi perintah ke komputer dengan mengetik, bukan mengklik ikon.',
      },
      {
        term: 'GUI',
        plainMeaning:
          'Graphical User Interface — tampilan bergambar dengan ikon, tombol, dan jendela yang dioperasikan dengan mouse (seperti File Explorer).',
      },
      {
        term: 'Prompt',
        plainMeaning:
          'Teks di sebelah kiri kursor terminal (misalnya PS C:\\Users\\Budi>) yang menunjukkan folder aktif tempatmu berada.',
      },
      {
        term: 'Tab Completion',
        plainMeaning:
          'Fitur menekan tombol Tab setelah mengetik beberapa huruf awal agar terminal otomatis melengkapi nama folder atau file.',
      },
      {
        term: 'Ctrl + C',
        plainMeaning:
          'Kombinasi tombol darurat di terminal untuk menghentikan atau membatalkan perintah yang sedang berjalan atau macet.',
      },
      {
        term: 'PowerShell',
        plainMeaning:
          'Aplikasi terminal bawaan Windows. Pada versi 5.1, ketik satu perintah per baris tanpa tanda &&.',
      },
    ],
  },
  'f00-m6': {
    plainExplanation:
      'Semua programmer bertemu error setiap hari—bedanya mereka tidak panik saat melihat teks merah. Di sub-modul penutup ini kamu belajar membaca inti pesan error dalam tiga langkah sederhana, mencari solusinya di Google atau MDN tanpa membocorkan path pribadi, dan memakai AI sebagai tutor yang membimbingmu paham bukan joki yang mengerjakan semuanya.',
    reassurance:
      'Jangan merasa bersalah saat butuh mencari solusi di Google atau bertanya ke AI. Programmer profesional melakukannya setiap hari—yang membedakan adalah mereka membaca dan memahami jawabannya.',
    glossary: [
      {
        term: 'Pesan Error',
        plainMeaning:
          'Pemberitahuan dari komputer yang menjelaskan apa yang tidak cocok dan di mana lokasinya agar kita bisa memperbaikinya.',
      },
      {
        term: 'MDN Web Docs',
        plainMeaning:
          'Dokumentasi resmi dan tepercaya buatan Mozilla untuk belajar standar HTML, CSS, dan JavaScript.',
      },
      {
        term: 'Prompt AI',
        plainMeaning:
          'Teks instruksi atau pertanyaan yang kamu ketik ke AI (berbeda dengan prompt terminal di 00.5 yang berarti teks lokasi folder di kiri kursor).',
      },
      {
        term: 'Tutor AI vs Joki AI',
        plainMeaning:
          'Tutor AI membimbing dan menjelaskan penyebab error agar kamu paham; Joki AI langsung memberi jawaban akhir tanpa proses belajar.',
      },
      {
        term: 'Path Pribadi',
        plainMeaning:
          'Bagian alamat folder yang memuat nama pengguna/laptop (contoh: C:\\Users\\Budi) yang sebaiknya dihapus saat mencari di Google.',
      },
    ],
  },
  // ============================================================================
  // FASE 05 — LOGIKA PEMROGRAMAN I: DASAR JAVASCRIPT
  // ============================================================================
  'f05-m1': {
    plainExplanation:
      'Di langkah paling pertama ini kamu tidak perlu menghafal banyak rumus. Kita hanya berkenalan dengan cara kerja program: menulis instruksi berurutan dari atas ke bawah, lalu menyuruh komputer menampilkan hasilnya ke layar teks bernama console memakai console.log(). Kamu juga belajar menulis catatan komentar (//) untuk diri sendiri tanpa dijalankan komputer.',
    reassurance:
      'Tidak apa-apa jika di percobaan pertama muncul pesan merah hanya karena lupa tanda kutip atau salah huruf besar/kecil. Setiap programmer melewati tahap ini—cukup perbaiki satu tanda lalu tekan Jalankan lagi.',
    glossary: [
      {
        term: 'Program',
        plainMeaning:
          'Daftar instruksi berurutan yang dibaca dan dijalankan komputer dari atas ke bawah.',
      },
      {
        term: 'JavaScript',
        plainMeaning:
          'Bahasa pemrograman utama web yang bisa berjalan di dalam browser maupun di laptop lewat Node.js.',
      },
      {
        term: 'Console',
        plainMeaning:
          'Layar teks tempat program menampilkan hasil cetak console.log() dan pesan error.',
      },
      {
        term: 'Komentar (//)',
        plainMeaning:
          'Catatan manusia di dalam file kode yang sengaja dilewati oleh komputer saat program berjalan.',
      },
      {
        term: 'Case-sensitive',
        plainMeaning:
          'Komputer membedakan huruf besar dan kecil: console.log dianggap berbeda dengan Console.log.',
      },
      {
        term: 'Argumen',
        plainMeaning:
          'Nilai yang dimasukkan di dalam tanda kurung sebuah perintah agar diproses, misalnya "Halo" pada console.log("Halo").',
      },
    ],
  },
  'f05-m2': {
    plainExplanation:
      'Supaya kita tidak menulis ulang harga kopi atau jumlah stok di banyak baris, kita menyimpannya di dalam kotak berlabel bernama variabel. Kamu cukup menghafal dua kata kunci modern: const untuk nilai tetap, dan let untuk nilai yang boleh berubah. Kita juga mengenal lima jenis isi kotak dasar: teks (string), angka (number), status ya/tidak (boolean), sengaja kosong (null), dan belum diisi (undefined).',
    reassurance:
      'Kalau bingung harus pilih const atau let, mulai saja dari const. Nanti bila nilai tersebut memang perlu berubah (seperti sisa stok), ubah menjadi let.',
    glossary: [
      {
        term: 'Variabel (const / let)',
        plainMeaning:
          'Kotak berlabel di memori komputer untuk menyimpan nilai. const mengunci isinya, let mengizinkan isinya diganti.',
      },
      {
        term: 'String',
        plainMeaning:
          'Tipe data teks yang selalu dibungkus tanda kutip, contohnya "Kopi Arabika".',
      },
      {
        term: 'Number',
        plainMeaning:
          'Tipe data angka tanpa tanda kutip dan tanpa titik ribuan, contohnya 45000.',
      },
      {
        term: 'Boolean',
        plainMeaning:
          'Tipe data logika yang hanya punya dua pilihan nilai: true (ya/benar) atau false (tidak/salah).',
      },
      {
        term: 'null & undefined',
        plainMeaning:
          'null berarti sengaja dikosongkan, sedangkan undefined berarti variabel sudah dibuat tetapi belum diberi nilai.',
      },
      {
        term: 'typeof',
        plainMeaning:
          'Perintah untuk mengecek tipe data yang tersimpan di dalam sebuah variabel.',
      },
      {
        term: 'camelCase',
        plainMeaning:
          'Gaya penamaan variabel tanpa spasi: huruf awal kecil, lalu awal kata berikutnya kapital (contoh: hargaKopi, sisaStok).',
      },
      {
        term: 'SKU (Stock Keeping Unit)',
        plainMeaning:
          'Kode unik pengenal setiap produk di toko atau gudang, misalnya "KPI-01" untuk Kopi Arabika.',
      },
    ],
  },
  'f05-m3': {
    plainExplanation:
      'Setelah data tersimpan, kita mulai menyuruh komputer berhitung dan membandingkan syarat memakai operator. Selain tambah, kurang, kali, dan bagi, ada operator sisa bagi (%) yang praktis untuk mengecek genap/ganjil. Kita juga belajar membandingkan secara ketat memakai === agar komputer tidak keliru menganggap teks "10" sama dengan angka 10, serta menggabungkan beberapa syarat dengan && (DAN), || (ATAU), dan ! (BUKAN).',
    reassurance:
      'Operator && dan || sering terasa seperti teka-teki di awal. Baca dengan kalimat Bahasa Indonesia biasa: "member aktif DAN belanja minimal 100 ribu" — maknanya langsung terasa masuk akal.',
    glossary: [
      {
        term: 'Modulo (%)',
        plainMeaning:
          'Operator yang mencari sisa pembagian. Contoh: 10 % 3 bernilai 1 karena 10 dibagi 3 sisa 1.',
      },
      {
        term: 'Strict Equality (===)',
        plainMeaning:
          'Membandingkan apakah nilai DAN tipe datanya sama persis. Lebih aman daripada ==.',
      },
      {
        term: 'Operator && (DAN)',
        plainMeaning:
          'Menghasilkan true hanya jika syarat di kiri dan di kanan sama-sama benar.',
      },
      {
        term: 'Operator || (ATAU)',
        plainMeaning:
          'Menghasilkan true jika salah satu syarat (kiri atau kanan) bernilai benar.',
      },
      {
        term: 'Operator ! (BUKAN)',
        plainMeaning:
          'Membalikkan nilai boolean: true menjadi false, dan false menjadi true.',
      },
      {
        term: 'Assignment (=)',
        plainMeaning:
          'Operator pengisian nilai ke dalam variabel (contoh: let x = 5), berbeda dengan === yang membandingkan.',
      },
    ],
  },
  'f05-m4': {
    plainExplanation:
      'Data yang diketik manusia sering masih berantakan—ada spasi nyasar atau masih berbentuk teks angka seperti "25000". Di sub-modul ini kita belajar merangkai kalimat rapi memakai backtick (`...${...}`), membersihkan teks dengan .trim() dan .toUpperCase()/.toLowerCase(), mencari kata dengan .includes(), serta mengubah teks angka memakai Number(). Kamu juga akan mengenal mengapa 0.1 + 0.2 aneh di komputer dan cara mengatasinya dengan bilangan bulat serta Math.round().',
    reassurance:
      'Hampir semua pemula awalnya kesulitan menemukan tombol backtick (`) di keyboard. Lokasinya ada di pojok kiri atas, tepat di sebelah kiri angka 1 (dan di bawah tombol Esc).',
    glossary: [
      {
        term: 'Template Literal (`...`)',
        plainMeaning:
          'Cara merangkai teks dengan tanda backtick sehingga kita bisa menyelipkan variabel langsung via ${namaVariabel}.',
      },
      {
        term: '.trim()',
        plainMeaning:
          'Alat bantu teks untuk menghapus spasi kosong yang tidak sengaja ada di depan dan belakang.',
      },
      {
        term: '.includes()',
        plainMeaning:
          'Alat bantu teks untuk mengecek apakah suatu kata ada di dalam kalimat (hasilnya true/false).',
      },
      {
        term: 'Number("25000")',
        plainMeaning:
          'Perintah untuk mengubah teks angka menjadi bilangan number sungguhan agar bisa dijumlahkan dengan benar.',
      },
      {
        term: 'Math.round()',
        plainMeaning:
          'Membulatkan angka pecahan ke bilangan bulat terdekat agar hitungan Rupiah tetap rapi.',
      },
      {
        term: 'Method Chaining',
        plainMeaning:
          'Menjalankan beberapa alat bantu (method) secara berurutan dengan tanda titik, contohnya rawSku.trim().toUpperCase().',
      },
      {
        term: 'Float & Integer',
        plainMeaning:
          'Integer adalah bilangan bulat (misal 45000), sedangkan float adalah bilangan pecahan berkoma (misal 0.1 atau 1710.5) yang disimpan komputer dalam sistem biner (0 dan 1).',
      },
    ],
  },
  'f05-m5': {
    plainExplanation:
      'Sekarang programmu mulai bisa "berpikir" memilih jalan. Dengan if / else if / else, kasir bisa menentukan apakah uang pelanggan cukup atau berapa persen diskon yang didapat. Untuk pilihan nilai tetap seperti "TUNAI" atau "QRIS" kita bisa memakai switch, dan untuk pilihan pendek satu baris ada operator ternary (? :). Kita juga berhati-hati pada 6 nilai falsy (terutama angka 0) agar tidak salah dibaca sebagai "kosong".',
    reassurance:
      'Jika logika diskon bertingkat terasa membingungkan, bayangkan kamu mengantre dari atas ke bawah: komputer selalu berhenti di pintu PERTAMA yang syaratnya cocok, lalu mengabaikan pintu di bawahnya.',
    glossary: [
      {
        term: 'if / else if / else',
        plainMeaning:
          'Struktur percabangan untuk menjalankan blok kode berbeda tergantung syarat mana yang bernilai true.',
      },
      {
        term: 'switch & break',
        plainMeaning:
          'Struktur pemilih yang rapi untuk satu variabel dengan daftar nilai tetap; break menghentikan pengecekan agar tidak lanjut ke case berikutnya.',
      },
      {
        term: 'Operator Ternary (? :)',
        plainMeaning:
          'Bentuk singkat if/else untuk dua pilihan pendek: kondisi ? hasilBenar : hasilSalah.',
      },
      {
        term: 'Truthy & Falsy',
        plainMeaning:
          'Cara JavaScript menilai nilai non-boolean di dalam if. Enam nilai falsy yang paling umum adalah false, 0, "", null, undefined, dan NaN (selain angka khusus seperti -0 dan 0n).',
      },
      {
        term: 'NaN (Not a Number)',
        plainMeaning:
          'Nilai khusus penanda hasil operasi angka yang gagal, misalnya saat memaksa teks bukan angka diubah lewat Number("kopi").',
      },
      {
        term: 'Fall-through',
        plainMeaning:
          'Kondisi di dalam switch ketika lupa menulis break sehingga kode terus meluncur menjalankan case di bawahnya.',
      },
    ],
  },
  'f05-m6': {
    plainExplanation:
      'Komputer paling hebat dalam pekerjaan berulang yang membosankan. Dengan perulangan for dan while, kamu bisa mencetak 50 nomor antrean atau menjumlahkan harga berkali-kali hanya dengan beberapa baris kode. Kita juga mengenal do...while (jalan minimal sekali), continue (lewati satu putaran), dan break (berhenti total dari loop).',
    reassurance:
      'Latihan FizzBuzz versi TokoKarsa di nomor 5 mungkin terasa menantang—itu sangat wajar! Buka petunjuk pertama bila buntu, dan ingat urutan pengecekan syarat gabungan (kelipatan 3 & 5) di posisi paling atas.',
    glossary: [
      {
        term: 'Perulangan (Loop)',
        plainMeaning:
          'Struktur kode untuk menjalankan blok instruksi yang sama berulang kali selama syarat masih terpenuhi.',
      },
      {
        term: 'Iterasi',
        plainMeaning:
          'Satu kali putaran eksekusi di dalam perulangan for, while, atau do...while.',
      },
      {
        term: 'Accumulator (Variabel Penampung)',
        plainMeaning:
          'Variabel let yang disiapkan di luar loop (misal let total = 0) untuk mengumpulkan jumlah secara bertahap.',
      },
      {
        term: 'Infinite Loop',
        plainMeaning:
          'Perulangan yang syarat berhentinya tidak pernah tercapai sehingga membuat program macet berjalan terus.',
      },
      {
        term: 'continue & break',
        plainMeaning:
          'continue melompati sisa kode di putaran ini lalu lanjut ke putaran berikutnya; break langsung menghentikan seluruh loop.',
      },
      {
        term: 'Off-by-one Bug',
        plainMeaning:
          'Kesalahan batas hitungan kurang atau lebih satu putaran, biasanya karena tertukar antara < dan <=.',
      },
    ],
  },
  'f05-m7': {
    plainExplanation:
      'Semua programmer pasti bertemu error dan angka yang meleset. Di sub-modul penutup Fase 05 ini kita belajar bersikap tenang saat melihat pesan error merah: mengenali 3 error klasik (SyntaxError, ReferenceError, TypeError) dan melacak bug logika (yang tidak memunculkan error tapi hasilnya salah) memakai console.log berlabel serta breakpoint di DevTools.',
    reassurance:
      'Setiap kali menemukan bug sendiri tanpa menebak-nebak, rasa percaya dirimu akan naik drastis. Kemampuan debugging justru salah satu keahlian paling berharga dari seorang programmer.',
    glossary: [
      {
        term: 'Bug & Debugging',
        plainMeaning:
          'Bug adalah kesalahan pada program yang membuat hasil tidak sesuai harapan; debugging adalah proses melacak dan memperbaikinya.',
      },
      {
        term: 'SyntaxError',
        plainMeaning:
          'Error tata bahasa kode, misalnya tanda kurung, tanda kutip, atau koma yang lupa ditutup.',
      },
      {
        term: 'ReferenceError',
        plainMeaning:
          'Error karena memanggil nama variabel yang belum dibuat atau salah ketik huruf besar/kecil.',
      },
      {
        term: 'TypeError',
        plainMeaning:
          'Error karena melakukan hal yang tidak cocok dengan tipe datanya, seperti mengubah nilai variabel const.',
      },
      {
        term: 'Breakpoint',
        plainMeaning:
          'Titik berhenti sementara di DevTools agar kita bisa memeriksa isi variabel baris demi baris saat kode berjalan.',
      },
    ],
  },
  // ============================================================================
  // FASE 06 — LOGIKA PEMROGRAMAN II: FUNGSI, ARRAY & OBJECT
  // ============================================================================
  'f06-m1': {
    plainExplanation:
      'Daripada menyalin rumus diskon atau pajak berkali-kali, kita membungkusnya ke dalam satu mesin kecil bernama fungsi (function). Kamu cukup memberi nama fungsi, menuliskan bahan masukannya (parameter), dan mengembalikan hasil keluarannya memakai return. Bila salah satu bahan bersifat opsional, kamu bisa memberi nilai default sebagai cadangan otomatis.',
    reassurance:
      'Banyak pemula sering tertukar antara console.log() dan return. Ingat saja: console.log() hanya menampilkan ke layar agar matamu melihatnya, sedangkan return menyerahkan nilainya agar bisa disimpan atau dihitung lagi oleh baris kode lain.',
    glossary: [
      {
        term: 'Fungsi (function)',
        plainMeaning:
          'Blok kode bernama yang bisa dipanggil berulang kali untuk mengerjakan satu tugas tertentu.',
      },
      {
        term: 'Parameter',
        plainMeaning:
          'Nama variabel masukan yang ditulis di dalam tanda kurung saat mendefinisikan fungsi.',
      },
      {
        term: 'Argumen',
        plainMeaning:
          'Nilai nyata yang dikirim ke dalam fungsi ketika fungsi tersebut dipanggil.',
      },
      {
        term: 'return',
        plainMeaning:
          'Perintah untuk mengirim nilai hasil keluar dari fungsi sekaligus menghentikan eksekusi di dalam fungsi itu.',
      },
      {
        term: 'Nilai Default Parameter',
        plainMeaning:
          'Nilai cadangan yang otomatis dipakai bila pemanggil fungsi tidak mengirimkan argumen tersebut (contoh: diskon = 0).',
      },
    ],
  },
  'f06-m2': {
    plainExplanation:
      'Di sub-modul ini kita berkenalan dengan dua hal penting. Pertama, scope — aturan wilayah hidup sebuah variabel, mana yang bisa dibaca seluruh file (global) dan mana yang hanya hidup di dalam fungsi atau blok kurung kurawal (lokal/blok). Kedua, arrow function (=>), yaitu cara menulis fungsi yang lebih singkat dan sangat sering dipakai di JavaScript modern.',
    reassurance:
      'Kalau suatu saat arrow function-mu mengembalikan undefined padahal hitungannya sudah benar, cek dulu apakah kamu memakai kurung kurawal {}. Kalau pakai {}, kata return wajib ditulis.',
    glossary: [
      {
        term: 'Scope',
        plainMeaning:
          'Wilayah atau batas tempat sebuah variabel boleh dikenali dan dibaca oleh kode.',
      },
      {
        term: 'Scope Global',
        plainMeaning:
          'Wilayah terluar file; variabel global bisa dibaca dari hampir seluruh bagian kode di file tersebut.',
      },
      {
        term: 'Scope Lokal / Blok',
        plainMeaning:
          'Variabel yang dibuat di dalam fungsi atau di dalam kurung kurawal {} (if/for) dan hanya hidup di sana.',
      },
      {
        term: 'Arrow Function (=>)',
        plainMeaning:
          'Sintaks singkat penulisan fungsi memakai tanda panah => yang disimpan ke dalam variabel.',
      },
      {
        term: 'Implicit Return',
        plainMeaning:
          'Pengembalian nilai otomatis pada arrow function satu baris tanpa kurung kurawal {} dan tanpa menulis kata return.',
      },
      {
        term: 'Shadowing',
        plainMeaning:
          'Membuat variabel baru di dalam blok memakai nama yang sama dengan variabel di luar blok sehingga menutupi variabel luar.',
      },
      {
        term: 'Ekspresi',
        plainMeaning:
          'Potongan kode yang langsung menghasilkan satu nilai, misalnya 5 + 3 atau a * b.',
      },
    ],
  },
  'f06-m3': {
    plainExplanation:
      'Array adalah satu wadah berurutan untuk menyimpan banyak data sekaligus, seperti daftar menu atau antrean pembeli. Setiap isi array diberi nomor urut bernama index yang selalu dimulai dari 0. Kamu juga belajar menambah dan mengurangi isi (push, pop, shift, unshift), mengecek keberadaan (includes, indexOf), dan menelusuri semua elemennya memakai loop for.',
    reassurance:
      'Bingung karena index pertama adalah 0 bukan 1 adalah hal paling wajar bagi setiap pemula. Biasakan saja mengucapkan "laci nomor 0 adalah barang pertama" sampai terasa otomatis.',
    glossary: [
      {
        term: 'Array',
        plainMeaning:
          'Struktur data berbentuk daftar berurutan yang dibungkus tanda kurung siku [...].',
      },
      {
        term: 'Elemen',
        plainMeaning:
          'Setiap item atau nilai individual yang tersimpan di dalam sebuah array.',
      },
      {
        term: 'Index',
        plainMeaning:
          'Nomor posisi elemen di dalam array yang selalu dimulai dari angka 0.',
      },
      {
        term: 'length',
        plainMeaning:
          'Properti array yang memberi tahu jumlah total elemen yang ada di dalamnya.',
      },
      {
        term: 'push / pop / shift / unshift',
        plainMeaning:
          'Method untuk menambah/menghapus elemen di ujung belakang array (push/pop) atau di ujung depan array (unshift/shift).',
      },
      {
        term: 'includes / indexOf',
        plainMeaning:
          'includes mengembalikan true/false apakah nilai ada; indexOf mengembalikan nomor index atau -1 bila tidak ditemukan.',
      },
      {
        term: 'join',
        plainMeaning:
          'Method untuk menggabungkan seluruh elemen array menjadi satu teks dengan pemisah pilihan (misal ", ").',
      },
    ],
  },
  'f06-m4': {
    plainExplanation:
      'Kalau array menyimpan daftar berurutan, object menyimpan detail satu barang utuh dengan label yang jelas: misalnya sku, nama, harga, dan stok. Kita membaca nilainya lewat notasi titik (produk.harga) atau kurung siku (produk["harga"]) saat nama propertinya berasal dari variabel. Object juga bisa berisi object lain di dalamnya (nested object) dan fungsi miliknya sendiri (method).',
    reassurance:
      'Aturan cepat memakai titik vs kurung siku: kalau nama labelnya sudah kamu ketik langsung tanpa spasi, pakai titik (produk.nama). Kalau nama labelnya disimpan di variabel atau punya tanda strip, pakai kurung siku (produk[kunci]).',
    glossary: [
      {
        term: 'Object',
        plainMeaning:
          'Wadah data berbentuk kurung kurawal {...} yang mengelompokkan beberapa informasi memakai nama label.',
      },
      {
        term: 'Properti (key: value)',
        plainMeaning:
          'Pasangan nama label (key) dan nilainya (value) di dalam sebuah object.',
      },
      {
        term: 'Dot Notation (.)',
        plainMeaning:
          'Cara mengakses properti object dengan tanda titik, contohnya produk.harga.',
      },
      {
        term: 'Bracket Notation ([...])',
        plainMeaning:
          'Cara mengakses properti object memakai kurung siku, wajib bila nama properti ada di variabel atau memuat spasi/tanda strip.',
      },
      {
        term: 'Nested Object',
        plainMeaning:
          'Object yang berada di dalam properti object lain, contohnya produk.pemasok.kota.',
      },
      {
        term: 'Method',
        plainMeaning:
          'Fungsi yang diletakkan di dalam sebuah object sebagai bagian dari perilaku object tersebut.',
      },
      {
        term: 'this',
        plainMeaning:
          'Kata kunci di dalam method biasa yang merujuk ke object pemilik method itu sendiri.',
      },
    ],
  },
  'f06-m5': {
    plainExplanation:
      'Di aplikasi toko nyata, katalog produk dan keranjang belanja berbentuk daftar yang setiap barisnya adalah satu object — disebut array of objects ([{...}, {...}]). Di sini kita berlatih menampilkan semua produk, menjumlahkan stok/harga, mencari satu barang berdasarkan SKU, dan mencari produk terlaris hanya memakai loop for biasa yang sudah kamu kenal.',
    reassurance:
      'Kalau terasa panjang menulis loop for di sini, memang sengaja begitu. Begitu kamu paham alurnya secara manual, kamu akan langsung merasa lega dan takjub saat memakai shortcut method array di sub-modul berikutnya.',
    glossary: [
      {
        term: 'Array of Objects',
        plainMeaning:
          'Array yang setiap elemennya berupa satu object dengan nama properti seragam, misalnya daftar produk katalog.',
      },
      {
        term: 'Accumulator',
        plainMeaning:
          'Variabel penampung yang dimulai di luar loop (biasanya let total = 0) lalu terus ditambah di setiap putaran.',
      },
      {
        term: 'Iterasi',
        plainMeaning:
          'Satu putaran proses membaca elemen di dalam perulangan array.',
      },
      {
        term: 'Null Guard',
        plainMeaning:
          'Pengecekan aman seperti if (hasil !== null) sebelum membaca properti object hasil pencarian.',
      },
    ],
  },
  'f06-m6': {
    plainExplanation:
      'Sekarang kita memakai empat shortcut populer untuk mengolah daftar tanpa menulis loop for panjang: forEach() untuk menjalankan aksi per item, map() untuk mengubah tiap item ke bentuk baru, filter() untuk menyaring yang lolos syarat, dan find() untuk mengambil 1 item pertama yang cocok. Semuanya menerima fungsi kecil bernama callback.',
    reassurance:
      'Jangan coba menghafal keempatnya dalam satu menit. Cukup ingat kata kuncinya: cetak = forEach, ubah = map, saring banyak = filter, cari satu = find.',
    glossary: [
      {
        term: 'Callback',
        plainMeaning:
          'Fungsi kecil yang dikirim sebagai argumen ke dalam method lain (biasanya ditulis sebagai arrow function).',
      },
      {
        term: 'forEach()',
        plainMeaning:
          'Method array yang menjalankan perintah untuk setiap elemen tanpa menghasilkan array baru.',
      },
      {
        term: 'map()',
        plainMeaning:
          'Method array yang mengubah setiap elemen menjadi bentuk baru dengan jumlah elemen tetap sama.',
      },
      {
        term: 'filter()',
        plainMeaning:
          'Method array yang menyaring dan menghasilkan array baru berisi hanya elemen yang memenuhi syarat.',
      },
      {
        term: 'find()',
        plainMeaning:
          'Method array yang mengembalikan 1 elemen pertama yang cocok, atau undefined jika tidak ada.',
      },
      {
        term: 'Efek Samping (Side Effect)',
        plainMeaning:
          'Aksi yang memengaruhi luar fungsi, seperti mencetak ke console.',
      },
    ],
  },
  'f06-m7': {
    plainExplanation:
      'Empat perkakas pamungkas pengolahan array adalah reduce(), sort(), some(), dan every(). Kita membiasakan dua kebiasaan aman penting: selalu menulis nilai awal (misal 0) pada reduce() agar tidak meledak di keranjang kosong, dan selalu menyalin array dengan .slice().sort(komparator) agar urutan angka benar dan data asli tidak rusak.',
    reassurance:
      'reduce() sering terlihat paling menakutkan di awal. Anggap saja ia hanya loop for yang variabel total-nya (accumulator) dititipkan di parameter pertama dan nilai awalnya ditulis di paling kanan.',
    glossary: [
      {
        term: 'reduce()',
        plainMeaning:
          'Method array yang meringkas seluruh elemen menjadi satu nilai akhir, misalnya total stok atau total tagihan.',
      },
      {
        term: 'Initial Value (Nilai Awal)',
        plainMeaning:
          'Angka atau nilai permulaan pada argumen kedua reduce() (contoh: , 0) agar aman saat array kosong [].',
      },
      {
        term: 'sort() & Komparator',
        plainMeaning:
          'sort() mengurutkan array; untuk angka wajib diberi fungsi komparator (a, b) => a - b agar tidak diurutkan sebagai teks huruf.',
      },
      {
        term: 'Mutasi',
        plainMeaning:
          'Perubahan langsung terhadap isi atau urutan array asli yang bisa memengaruhi bagian kode lain.',
      },
      {
        term: 'slice()',
        plainMeaning:
          'Method untuk menyalin seluruh array baru (tanpa argumen) agar array asli aman saat di-sort(), atau mengambil sebagian elemen lewat slice(awal, akhir) seperti slice(0, 2) untuk 2 elemen pertama.',
      },
      {
        term: 'some() & every()',
        plainMeaning:
          'some() bernilai true bila minimal 1 elemen lolos syarat; every() bernilai true hanya bila seluruh elemen lolos syarat.',
      },
    ],
  },
  'f06-m8': {
    plainExplanation:
      'Mengetahui sintaks saja tidak cukup — programmer perlu cara tenang untuk mengubah soal cerita menjadi kode. Kita memakai kebiasaan sederhana bernama pseudocode: tulis dulu Input, Output, dan 2–4 langkah bahasa manusia biasa, lalu terjemahkan satu per satu ke fungsi kecil. Jangan lupa menguji kasus pinggiran seperti daftar kosong atau barang yang tidak ketemu.',
    reassurance:
      'Bahkan programmer senior pun sering mencoret-coret langkah bahasa manusia di komentar atau kertas sebelum menulis kodenya. Itu bukan tanda lambat, justru tanda cara kerja yang rapi.',
    glossary: [
      {
        term: 'Pseudocode',
        plainMeaning:
          'Rancangan langkah logika program yang ditulis dengan bahasa manusia sederhana sebelum diubah menjadi kode asli.',
      },
      {
        term: 'Dekomposisi Masalah',
        plainMeaning:
          'Kebiasaan memecah satu masalah besar menjadi beberapa langkah atau fungsi kecil yang mudah diselesaikan.',
      },
      {
        term: 'Lookup',
        plainMeaning:
          'Proses mencocokkan kode (misal SKU di keranjang) ke tabel data lain (katalog) untuk mengambil informasi tambahannya seperti harga.',
      },
      {
        term: 'Normalisasi Teks',
        plainMeaning:
          'Merapikan teks input seperti membuang spasi (trim) dan menyeragamkan huruf kecil (toLowerCase) sebelum dibandingkan.',
      },
      {
        term: 'Edge Case',
        plainMeaning:
          'Kasus pinggiran yang tidak biasa tapi sering terjadi di dunia nyata, seperti keranjang kosong [] atau SKU tidak ditemukan.',
      },
    ],
  },
  // ============================================================================
  // FASE 07 — JAVASCRIPT DI BROWSER: DOM & EVENT
  // ============================================================================
  'f07-m1': {
    plainExplanation:
      'Di sini kita menyambungkan JavaScript ke halaman HTML sungguhan. Browser mengubah tag HTML (<header>, <h1>, <button>) menjadi pohon objek hidup di memori yang disebut DOM. Agar JavaScript tidak jalan terlalu cepat sebelum HTML selesai dibaca, kita memasang atribut defer pada tag <script>, lalu mencari elemen halaman memakai querySelector (satu elemen) atau querySelectorAll (banyak elemen).',
    reassurance:
      'Error "Cannot read properties of null" di awal belajar DOM itu sangat normal. Hampir selalu penyebabnya cuma dua: lupa atribut defer pada tag <script>, atau salah ketik tanda # / . di dalam querySelector.',
    glossary: [
      {
        term: 'DOM (Document Object Model)',
        plainMeaning:
          'Pohon objek hidup di memori browser yang mewakili setiap elemen HTML sehingga bisa dibaca dan diubah oleh JavaScript.',
      },
      {
        term: '<script defer>',
        plainMeaning:
          'Atribut pada tag <script> agar file JavaScript baru dieksekusi setelah seluruh file HTML selesai dibaca.',
      },
      {
        term: 'document.querySelector()',
        plainMeaning:
          'Perintah untuk mengambil 1 elemen pertama yang cocok dengan selektor CSS (#id atau .class), atau null jika tidak ditemukan.',
      },
      {
        term: 'document.querySelectorAll()',
        plainMeaning:
          'Perintah untuk mengambil semua elemen yang cocok sekaligus dalam bentuk daftar bernama NodeList.',
      },
      {
        term: 'NodeList',
        plainMeaning:
          'Daftar hasil querySelectorAll yang mirip array: punya properti .length dan bisa ditelusuri dengan .forEach().',
      },
    ],
  },
  'f07-m2': {
    plainExplanation:
      'Setelah berhasil memegang elemen HTML, kita belajar mengubahnya. Gunakan textContent untuk mengganti tulisan polos secara aman, classList untuk menambah/menghapus/membalik kelas CSS, style untuk perubahan gaya kecil, setAttribute/removeAttribute untuk atribut HTML seperti disabled, serta dataset untuk membaca atribut kustom seperti data-sku.',
    reassurance:
      'Kamu tidak perlu menghafal semua properti CSS dalam versi camelCase di JavaScript. Biasakan cukup menaruh warna/layout di file styles.css, lalu menyalakan atau mematikannya memakai classList.',
    glossary: [
      {
        term: 'textContent',
        plainMeaning:
          'Properti untuk membaca atau mengganti teks polos di dalam elemen tanpa risiko teks dianggap tag HTML.',
      },
      {
        term: 'classList',
        plainMeaning:
          'Alat bantu di elemen DOM untuk menambah (add), menghapus (remove), membalik (toggle), atau mengecek (contains) kelas CSS.',
      },
      {
        term: 'Atribut disabled',
        plainMeaning:
          'Penanda HTML agar tombol tidak bisa diklik. Untuk mengaktifkannya kembali wajib memakai removeAttribute("disabled").',
      },
      {
        term: 'dataset',
        plainMeaning:
          'Pintu cepat JavaScript untuk membaca atribut buatan sendiri yang diawali data-, misalnya data-sku dibaca lewat el.dataset.sku.',
      },
      {
        term: 'style inline',
        plainMeaning:
          'Cara mengubah satu properti gaya langsung dari JS dengan nama camelCase, misalnya el.style.backgroundColor.',
      },
    ],
  },
  'f07-m3': {
    plainExplanation:
      'Di aplikasi kasir, jumlah baris keranjang terus berubah mengikuti belanjaan pembeli. Kita belajar menciptakan elemen HTML baru dari JavaScript dengan siklus 3 langkah: buat (createElement), isi teks/kelasnya (textContent), lalu tempelkan ke wadah di halaman (append). Sebelum merender ulang dari array, kita mengosongkan wadahnya dulu agar baris lama dan baru tidak menumpuk ganda.',
    reassurance:
      'Jika elemen yang kamu buat belum muncul di layar, jangan panik dulu: cek apakah kamu sudah memanggil induk.append(elemen). Itu langkah kecil yang paling sering terlewat oleh pemula.',
    glossary: [
      {
        term: 'document.createElement()',
        plainMeaning:
          'Perintah untuk membuat elemen HTML baru (misalnya <li>) di memori sebelum ditempel ke halaman.',
      },
      {
        term: 'append()',
        plainMeaning:
          'Perintah untuk menempelkan elemen baru ke bagian akhir elemen induk sehingga akhirnya tampil di layar.',
      },
      {
        term: 'remove()',
        plainMeaning:
          'Perintah untuk mencabut dan menghapus sebuah elemen dari pohon DOM di halaman.',
      },
      {
        term: 'Render Ulang',
        plainMeaning:
          'Kebiasaan mengosongkan wadah (textContent = "") lalu menggambar ulang seluruh isi daftar berdasarkan data array terbaru.',
      },
      {
        term: 'innerHTML',
        plainMeaning:
          'Properti lama yang menafsirkan teks sebagai tag HTML. Hindari untuk teks ketikan pengguna agar aman dari sisipan tag berbahaya.',
      },
    ],
  },
  'f07-m4': {
    plainExplanation:
      'Event adalah sinyal kejadian saat pengguna mengklik tombol, mengetik teks, mengirim formulir, atau menekan tombol keyboard. Kita belajar menangkapnya dengan addEventListener, mencegah halaman me-reload saat form dikirim memakai event.preventDefault(), memahami sifat rambatan naik klik (Event Bubbling), serta memakai Event Delegation agar satu listener pada wadah induk mampu melayani seluruh tombol yang dibuat dinamis.',
    reassurance:
      'Alat scanner barcode USB di kasir sungguhan sebenarnya sangat sederhana: ia mengetik kode barang super cepat lalu menekan tombol Enter, persis seperti keyboard biasa — jadi langsung tertangkap event submit!',
    glossary: [
      {
        term: 'addEventListener()',
        plainMeaning:
          'Perintah untuk memasang "telinga" pada elemen agar menjalankan fungsi tertentu saat event seperti click, input, submit, atau keydown terjadi.',
      },
      {
        term: 'event.preventDefault()',
        plainMeaning:
          'Perintah untuk membatalkan aksi bawaan browser, paling sering dipakai agar submit <form> tidak me-reload halaman dan menghapus data.',
      },
      {
        term: 'Event Bubbling',
        plainMeaning:
          'Sifat event yang merambat naik dari elemen kecil di dalam (<button>) menuju pembungkus di luarnya (<li>, <ul>, window).',
      },
      {
        term: 'Event Delegation',
        plainMeaning:
          'Pola cerdas memasang 1 listener saja pada elemen induk (<ul>) untuk menangani klik dari semua tombol anak yang baru lahir secara dinamis.',
      },
      {
        term: 'closest()',
        plainMeaning:
          'Metode untuk mencari pembungkus terdekat ke atas yang cocok dengan selektor (misalnya event.target.closest("button")).',
      },
      {
        term: 'event.stopPropagation()',
        plainMeaning:
          'Perintah untuk menahan agar sinyal event tidak terus merambat naik ke elemen pembungkusnya.',
      },
    ],
  },
  'f07-m5': {
    plainExplanation:
      'Semua isi kotak input form di browser selalu masuk sebagai string (teks), termasuk kotak angka (<input type="number">). Di sub-modul ini kita belajar merapikan teks dengan trim(), mengecek kotak kosong sebelum konversi Number(), menolak teks bukan angka lewat Number.isNaN(), menampilkan pesan error ramah langsung di halaman, dan mereset form hanya setelah seluruh isian lolos validasi.',
    reassurance:
      'Validasi yang baik menjaga agar pengguna tidak perlu mengetik ulang seluruh form hanya karena satu kolom salah. Hapus isi form (form.reset()) hanya saat semua data sudah diterima.',
    glossary: [
      {
        term: 'input.value',
        plainMeaning:
          'Properti untuk membaca isi teks dari kotak input HTML; tipenya selalu string.',
      },
      {
        term: 'Number.isNaN()',
        plainMeaning:
          'Fungsi untuk mengecek apakah hasil konversi angka gagal menjadi NaN (Not a Number), misalnya akibat teks "abc".',
      },
      {
        term: 'novalidate',
        plainMeaning:
          'Atribut opsional pada <form> untuk mematikan balon pesan bawaan browser agar kita bisa menampilkan pesan error kustom yang seragam.',
      },
      {
        term: 'form.reset()',
        plainMeaning:
          'Metode bawaan elemen <form> untuk mengembalikan seluruh kotak input ke nilai kosong awalnya setelah transaksi valid.',
      },
      {
        term: 'Pesan Error DOM',
        plainMeaning:
          'Teks peringatan yang ditampilkan langsung di dekat form lewat textContent, jauh lebih ramah daripada popup alert().',
      },
    ],
  },
  'f07-m6': {
    plainExplanation:
      'Variabel JavaScript biasa hilang begitu halaman di-refresh (F5). Untuk menyimpan keranjang belanja secara sederhana di browser, kita memakai localStorage. Karena localStorage hanya menerima teks string, kita mengubah array menjadi teks JSON dengan JSON.stringify() saat menyimpan, dan menghidupkannya kembali dengan JSON.parse() saat membaca ulang.',
    reassurance:
      'Kamu bisa mengintip isi localStorage langsung di DevTools → Application → Local Storage. Kalau ada yang aneh, cukup hapus barisnya dari sana dan refresh halaman untuk mulai bersih lagi.',
    glossary: [
      {
        term: 'localStorage',
        plainMeaning:
          'Penyimpanan lokal kecil di browser berbasis pasangan kunci–nilai bertipe string yang bertahan walau halaman di-refresh.',
      },
      {
        term: 'JSON.stringify()',
        plainMeaning:
          'Fungsi bawaan JavaScript untuk mengubah array atau object menjadi teks JSON agar aman disimpan di localStorage.',
      },
      {
        term: 'JSON.parse()',
        plainMeaning:
          'Fungsi kebalikan stringify() untuk menguraikan teks JSON kembali menjadi array atau object JavaScript yang bisa diolah.',
      },
      {
        term: 'setItem / getItem / removeItem',
        plainMeaning:
          'Tiga perintah dasar localStorage: menyimpan data, membaca data (menghasilkan null bila belum ada), dan menghapus satu kunci.',
      },
      {
        term: 'Array.isArray()',
        plainMeaning:
          'Fungsi pengecekan untuk memastikan data hasil JSON.parse() benar-benar berbentuk array sebelum dijalankan loop .forEach().',
      },
    ],
  },

  // ============================================================================
  // FASE 08 — GIT, GITHUB & ONLINE PERTAMA KALI
  // ============================================================================
  'f08-m1': {
    plainExplanation:
      'Mulai fase ini kita tidak lagi menyimpan salinan proyek dengan menggandakan folder seperti toko-karsa-final-revisi2. Git membantu laptopmu mengingat setiap titik perubahan secara rapi, sedangkan GitHub menjadi tempat penyimpanan online sekaligus etalase proyekmu di internet.',
    reassurance:
      'Instalasi dan konfigurasi git config --global cukup dilakukan satu kali di laptopmu. Setelah perintah git --version menampilkan nomor versi, kamu siap melangkah ke siklus simpan pertama.',
    glossary: [
      {
        term: 'Version Control',
        plainMeaning:
          'Sistem pencatat riwayat perubahan file sehingga kamu bisa melihat apa yang berubah dan kembali ke versi aman sebelumnya kapan saja.',
      },
      {
        term: 'Git vs GitHub',
        plainMeaning:
          'Git adalah program lokal di laptop yang mencatat riwayat (bisa offline); GitHub adalah situs web online tempat menyimpan cadangan repositori Git.',
      },
      {
        term: 'Repository (Repo)',
        plainMeaning:
          'Satu folder proyek yang riwayat perubahannya sudah diawasi dan dicatat oleh Git.',
      },
      {
        term: 'Git Credential Manager',
        plainMeaning:
          'Alat bantu bawaan Git di Windows yang memudahkan login aman ke GitHub lewat browser tanpa menyimpan password biasa di terminal.',
      },
      {
        term: 'git config --global',
        plainMeaning:
          'Perintah untuk mengatur nama, email, dan cabang utama bawaan (main) sekali saja untuk seluruh proyek di laptop.',
      },
    ],
  },
  'f08-m2': {
    plainExplanation:
      'Setiap kali selesai membuat satu bagian kecil Toko Karsa, Git memintamu melewati tiga langkah sadar: cek kondisi dengan git status, pilih file yang siap masuk meja seleksi memakai git add, lalu kunci sebagai titik simpan permanen lewat git commit -m "pesan jelas".',
    reassurance:
      'Tidak perlu hafal semua opsi Git sekaligus. Empat kebiasaan inti—status, diff, add selektif, dan commit berpesan jelas—sudah mencakup 80% aktivitas harian programmer.',
    glossary: [
      {
        term: 'Working Directory',
        plainMeaning:
          'Folder proyek biasa tempat kamu mengedit file HTML, CSS, atau JS sehari-hari di VS Code.',
      },
      {
        term: 'Staging Area (Index)',
        plainMeaning:
          'Meja seleksi sementara tempat file yang sudah kamu pilih dengan git add menunggu untuk disimpan permanen.',
      },
      {
        term: 'Commit Atomik',
        plainMeaning:
          'Satu titik simpan kecil yang hanya mewakili satu perubahan utuh dan masuk akal, bukan menumpuk puluhan file acak sekaligus.',
      },
      {
        term: 'git diff & git diff --staged',
        plainMeaning:
          'Perintah untuk mengintip baris tambah (+) dan hapus (-) sebelum masuk staging (git diff) atau sesudah masuk staging (git diff --staged).',
      },
      {
        term: 'Hash Commit & git log --oneline',
        plainMeaning:
          'Kode pengenal unik pendek untuk setiap titik simpan yang tampil rapi satu baris per riwayat lewat git log --oneline.',
      },
    ],
  },
  'f08-m3': {
    plainExplanation:
      'Salah edit atau salah memasukkan file adalah hal yang sangat biasa. Git menyediakan beberapa tombol "batalkan" sesuai kondisinya—mulai dari mengeluarkan file dari Staging Area, menyimpan editan sementara di laci stash, hingga membatalkan commit lama secara aman lewat git revert.',
    reassurance:
      'Aturan aman untuk pemula: hindari git reset --hard sebelum benar-benar yakin tidak butuh editannya. Kalau commit sudah dibagikan ke GitHub, selalu pilih git revert agar sejarah tetap jujur.',
    glossary: [
      {
        term: 'git restore & --staged',
        plainMeaning:
          'git restore membatalkan editan belum disimpan; git restore --staged hanya mengeluarkan file dari Staging Area tanpa menghapus isi kodemu.',
      },
      {
        term: 'git reset --soft HEAD~1',
        plainMeaning:
          'Membatalkan 1 commit lokal terakhir sambil menjaga semua perubahan kodemu tetap utuh di Staging Area.',
      },
      {
        term: 'git revert <kode-hash>',
        plainMeaning:
          'Membuat commit baru berisi kebalikan dari commit bermasalah—cara paling aman untuk membatalkan commit yang sudah dibagikan.',
      },
      {
        term: 'git stash & git stash pop',
        plainMeaning:
          'Menyimpan sementara editan setengah jadi ke laci darurat agar folder kerja bersih, lalu mengambilnya kembali nanti.',
      },
      {
        term: '.gitignore & git rm --cached',
        plainMeaning:
          '.gitignore menyaring file sampah baru agar tidak terlacak; git rm --cached melepas pelacakan file lama tanpa menghapus file aslinya di laptop.',
      },
    ],
  },
  'f08-m4': {
    plainExplanation:
      'Cabang (branch) memberimu ruang eksperimen terpisah supaya tampilan utama Toko Karsa di branch main selalu aman. Setelah fitur barumu selesai dicoba di browser, barulah kamu menggabungkannya kembali ke main memakai git merge.',
    reassurance:
      'Melihat pesan "CONFLICT" saat merge pertama kali memang sering mengagetkan, padahal Git hanya meminta kamu memilih baris mana yang benar. Cukup hapus tiga penanda konflik (<<<, ===, >>>), simpan, add, lalu commit.',
    glossary: [
      {
        term: 'Branch (Cabang)',
        plainMeaning:
          'Jalur sejarah paralel untuk bereksperimen membuat fitur baru tanpa mengganggu kode stabil di branch main.',
      },
      {
        term: 'git switch -c (vs checkout -b)',
        plainMeaning:
          'Perintah modern untuk membuat dan langsung pindah ke branch baru; di tutorial lama sering ditulis git checkout -b.',
      },
      {
        term: 'git merge',
        plainMeaning:
          'Perintah untuk menggabungkan seluruh commit dari branch fitur ke branch yang sedang aktif (biasanya main).',
      },
      {
        term: 'Merge Conflict',
        plainMeaning:
          'Kondisi saat dua cabang mengubah baris yang persis sama sehingga Git berhenti sejenak meminta keputusanmu.',
      },
      {
        term: 'HEAD',
        plainMeaning:
          'Penanda posisi commit dan cabang tempat kamu sedang berdiri bekerja saat ini.',
      },
    ],
  },
  'f08-m5': {
    plainExplanation:
      'Menghubungkan laptop ke GitHub membuat seluruh kerja kerasmu di Blok B punya cadangan aman di internet. Kamu cukup mendaftarkan alamat URL repositori dengan nama alias origin, lalu mengirim commit memakai git push.',
    reassurance:
      'Saat membuat repo baru di GitHub untuk folder yang sudah punya commit lokal, biarkan opsi README dan .gitignore kosong dulu supaya perintah git push -u origin main langsung mulus tanpa bentrok. Di Windows, saat pertama kali melakukan git push, cukup ikuti login browser lewat Git Credential Manager (GCM) — atau gunakan Personal Access Token (PAT) jika jendela login browser tidak muncul.',
    glossary: [
      {
        term: 'Remote (origin)',
        plainMeaning:
          'Nama panggilan standar di Git untuk alamat URL repositori proyekmu di GitHub.',
      },
      {
        term: 'git push -u origin main',
        plainMeaning:
          'Mengunggah commit cabang main ke GitHub sekaligus mengikat pasangan lokal–online agar berikutnya cukup ketik git push.',
      },
      {
        term: 'Personal Access Token (PAT)',
        plainMeaning:
          'Kode akses pengganti password GitHub bila login browser Git Credential Manager (GCM) tidak muncul di terminal Windows.',
      },
      {
        term: 'git pull',
        plainMeaning:
          'Menarik pembaruan commit terbaru dari GitHub ke folder proyek yang sudah ada di laptopmu.',
      },
      {
        term: 'git clone',
        plainMeaning:
          'Mengunduh seluruh isi repositori beserta riwayatnya dari GitHub ke folder baru di komputer lain.',
      },
      {
        term: 'README.md & Markdown',
        plainMeaning:
          'File teks berformat sederhana (# judul, - poin) yang otomatis ditampilkan GitHub sebagai halaman sampul proyek.',
      },
    ],
  },
  'f08-m6': {
    plainExplanation:
      'Inilah puncak Blok B: website Toko Karsa milikmu resmi tayang online lewat GitHub Pages dan bisa dibuka siapa saja dari HP! Selain itu, kebiasaan membuat branch dan membaca git diff akan melindungimu setiap kali meminta bantuan AI.',
    reassurance:
      'Kalau tampilan di GitHub Pages tiba-tiba polos tanpa warna, jangan panik dulu. Hampir selalu penyebabnya cuma satu: huruf besar/kecil nama file atau tanda garis miring di depan path seperti /styles.css (seharusnya ./styles.css).',
    glossary: [
      {
        term: 'Deploy Statis',
        plainMeaning:
          'Menaruh file HTML, CSS, JS, dan gambar ke server hosting agar bisa diakses publik lewat alamat URL.',
      },
      {
        term: 'GitHub Pages',
        plainMeaning:
          'Layanan hosting statis gratis bawaan GitHub yang otomatis menayangkan cabang main menjadi situs ber-HTTPS.',
      },
      {
        term: 'Case-Sensitive',
        plainMeaning:
          'Sifat server Linux yang membedakan huruf besar dan kecil—misalnya Index.html dianggap berbeda dari index.html.',
      },
      {
        term: 'Path Relatif Subpath (./)',
        plainMeaning:
          'Cara aman menulis alamat file seperti ./styles.css agar tetap ketemu saat situs tayang di /toko-karsa/.',
      },
      {
        term: 'git diff --stat',
        plainMeaning:
          'Ringkasan cepat daftar file dan jumlah baris yang berubah—sangat berguna untuk mengaudit perubahan buatan AI sebelum commit.',
      },
    ],
  },
};
