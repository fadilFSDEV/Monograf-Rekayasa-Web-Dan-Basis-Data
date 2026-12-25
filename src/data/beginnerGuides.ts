import type { BeginnerSubmoduleGuide } from '../types';

export const BEGINNER_SUBMODULE_GUIDES: Record<string, BeginnerSubmoduleGuide> = {
  // ============================================================================
  // FASE 00 — PERSIAPAN DAPUR LOKAL & FONDASI BROWSER
  // ============================================================================
  'f16-m1': {
    plainExplanation:
      'Di sub-modul ini kita merapikan rumah proyek full-stack pertama menjadi dua ruang kerja terpisah: client/ untuk layar React yang dibuka di browser (Vite port 5173) dan server/ untuk API Express yang berbicara dengan PostgreSQL (port 4000 dan 5432). Kita juga mengenal cara membaca 3 Jendela Bukti saat ada error sehingga kamu tahu persis harus memeriksa Console, Network, atau Terminal Server.',
    reassurance:
      'Melihat tiga tab terminal hidup bersamaan memang terasa ramai di awal, tetapi masing-masing punya tugas sederhana: satu menjaga tampilan Vite, satu menjaga server Express, dan satu lagi bebas untuk perintah Git atau pengecekan.',
    glossary: [
      {
        term: 'client/ vs server/',
        plainMeaning:
          'Pemisahan folder antara aplikasi tampilan browser (client/) dan program backend pemegang akses database (server/) dalam satu repositori.',
      },
      {
        term: 'package.json',
        plainMeaning:
          'File daftar paket dan skrip perintah untuk satu ruang kerja Node.js; proyek full-stack memiliki satu di client/ dan satu di server/.',
      },
      {
        term: 'node_modules/ & .gitignore',
        plainMeaning:
          'node_modules/ adalah folder unduhan paket yang sangat besar, sehingga wajib dimasukkan ke .gitignore agar tidak ikut masuk riwayat Git.',
      },
      {
        term: '3 Proses Lokal',
        plainMeaning:
          'Tiga mesin terpisah yang sama-sama harus hidup di laptop saat ngoding full-stack: PostgreSQL (:5432), Express (:4000), dan Vite (:5173).',
      },
      {
        term: 'ECONNREFUSED & EADDRINUSE',
        plainMeaning:
          'ECONNREFUSED berarti layanan tujuan belum menyala (port tertutup), sedangkan EADDRINUSE berarti nomor port sudah dipakai program lain.',
      },
    ],
  },
  'f16-m2': {
    plainExplanation:
      'Driver pg adalah kabel penghubung dari Node.js ke mesin PostgreSQL. Alih-alih membuka-tutup satu koneksi baru tiap kali ada permintaan, kita memakai Pool agar koneksi dapat dipakai ulang. Di sini kamu juga akan mengenal fakta penting bahwa angka BIGINT, NUMERIC, dan COUNT(*) tiba sebagai string di JavaScript sehingga harus dikonversi dengan Number(...), serta cara mengembalikan koneksi transaksi lewat finally { client.release(); }.',
    reassurance:
      'Kalau suatu saat hasil penjumlahan harga terlihat aneh seperti "450005000", itu hampir selalu karena lupa mengubah nilai string dari driver pg menjadi angka dengan Number(...).',
    glossary: [
      {
        term: 'pg.Pool (Connection Pool)',
        plainMeaning:
          'Kumpulan koneksi TCP PostgreSQL siap pakai ulang agar server tidak lambat dan tidak kewalahan membuka koneksi baru berulang kali.',
      },
      {
        term: 'Parameterized Query ($1, $2)',
        plainMeaning:
          'Cara mengirim nilai input secara terpisah dari kalimat SQL supaya teks berbahaya tidak dapat mengubah perintah database.',
      },
      {
        term: 'BIGINT / COUNT(*) sebagai string',
        plainMeaning:
          'Perilaku nyata driver pg yang mengembalikan angka 64-bit dan hasil COUNT(*) sebagai teks string untuk menjaga presisi; wajib diubah dengan Number(...).',
      },
      {
        term: 'client.release() di finally',
        plainMeaning:
          'Langkah wajib mengembalikan koneksi pinjaman transaksi ke Pool baik saat COMMIT sukses maupun saat ROLLBACK gagal agar koneksi tidak bocor.',
      },
      {
        term: 'Graceful Shutdown (pool.end())',
        plainMeaning:
          'Menutup seluruh koneksi database secara sopan saat server berhenti supaya tidak memutus query yang masih berjalan.',
      },
    ],
  },
  // ============================================================================
  // FASE 01 — CARA KERJA INTERNET & BROWSER
  // ============================================================================
  'f01-m1': {
    plainExplanation:
      'Tiap kali kamu membuka website, browser di laptop atau ponsel mengirim pesan permintaan (Request) ke komputer server. Server mengolah permintaan itu lalu mengirim balasannya (Response). Pola tanya-jawab ini disebut Client-Server.',
    reassurance:
      'Satu halaman web biasanya terdiri dari beberapa file terpisah. Jadi wajar kalau membuka satu halaman langsung memicu banyak request sekaligus untuk HTML, CSS, JS, dan gambar.',
    glossary: [
      {
        term: 'Client',
        plainMeaning:
          'Pihak yang meminta halaman web, umumnya browser (Chrome, Edge, Firefox) di laptop atau ponsel pengguna.',
      },
      {
        term: 'Server',
        plainMeaning:
          'Komputer di pusat data yang aktif 24 jam untuk menerima permintaan dan mengirim balik data atau halaman.',
      },
      {
        term: 'Request',
        plainMeaning:
          'Pesan permintaan yang dikirim oleh browser (Client) ke Server.',
      },
      {
        term: 'Response',
        plainMeaning:
          'Pesan balasan yang dikirim balik oleh Server ke browser setelah permintaan diproses.',
      },
    ],
  },
  'f01-m2': {
    plainExplanation:
      'URL adalah alamat lengkap halaman di internet: protokol (https://), domain (tokokarsa.id), path (/katalog/kopi), query string (?kategori=arabika&halaman=2), dan fragment (#promo). Karena komputer memakai alamat angka (IP), DNS bertugas menerjemahkan nama domain ke alamat IP.',
    reassurance:
      'Tidak perlu menghafal nomor IP server mana pun. Cukup kenali bagian-bagian URL dan ingat bahwa bagian di belakang tanda # hanya dibaca browser, tidak dikirim ke server.',
    glossary: [
      {
        term: 'URL',
        plainMeaning:
          'Uniform Resource Locator: alamat lengkap lokasi sebuah halaman atau file di internet.',
      },
      {
        term: 'Domain',
        plainMeaning:
          'Nama situs yang mudah diingat manusia, misalnya tokokarsa.id.',
      },
      {
        term: 'Alamat IP',
        plainMeaning:
          'Identitas angka unik milik server di jaringan internet (contoh dokumentasi: 203.0.113.10).',
      },
      {
        term: 'DNS (Domain Name System)',
        plainMeaning:
          'Sistem yang menerjemahkan nama domain menjadi alamat IP numerik.',
      },
      {
        term: 'Query String & Fragment (#)',
        plainMeaning:
          'Query diawali ? untuk mengirim filter ke server (dipisahkan & bila banyak). Fragment diawali # dan hanya dipakai browser untuk menggulir layar.',
      },
    ],
  },
  'f01-m3': {
    plainExplanation:
      'HTTP adalah aturan format pesan antara browser dan server. Di Fase 01 cukup kenali dua method utama: GET untuk membaca data dan POST untuk mengirim data baru. Balasan server membawa Status Code 3 angka: 200 sukses, 404 tidak ditemukan, 500 gangguan server. Huruf S pada HTTPS berarti pesan dienkripsi.',
    reassurance:
      'Di awal cukup kuasai GET vs POST, angka 200/404/500, dan arti HTTPS. Detail header dan metode lain dibahas di Fase 13.',
    glossary: [
      {
        term: 'HTTP',
        plainMeaning:
          'HyperText Transfer Protocol: aturan format pesan permintaan dan balasan antara browser dan server.',
      },
      {
        term: 'Header HTTP',
        plainMeaning:
          'Bagian informasi ringkas di atas pesan HTTP (seperti metode, alamat tujuan, dan status) sebelum isi utama.',
      },
      {
        term: 'GET vs POST',
        plainMeaning:
          'GET dipakai untuk membaca halaman atau data; POST dipakai untuk mengirim data baru seperti form pesanan atau login.',
      },
      {
        term: 'Status Code (200 / 404 / 500)',
        plainMeaning:
          'Kode 3 digit balasan server: 200 (2xx) berhasil, 404 (4xx) tidak ditemukan, dan 500 (5xx) gangguan di server.',
      },
      {
        term: 'HTTPS (TLS)',
        plainMeaning:
          'HTTP dengan enkripsi TLS supaya data tidak mudah diintip di jaringan Wi-Fi publik.',
      },
    ],
  },
  'f01-m4': {
    plainExplanation:
      'DevTools adalah alat inspeksi bawaan Chrome, Edge, dan Firefox (buka lewat F12 atau Ctrl + Shift + I). Fokus dulu pada tiga tab: Elements (struktur HTML), Console (log/error), dan Network (daftar request HTTP dan status code-nya).',
    reassurance:
      'Perubahan di DevTools hanya sementara di browsermu sendiri dan kembali normal begitu halaman di-refresh.',
    glossary: [
      {
        term: 'DevTools (Developer Tools)',
        plainMeaning:
          'Alat bawaan browser untuk mengecek struktur halaman, log error, dan daftar request jaringan.',
      },
      {
        term: 'Tab Elements (Firefox: Inspector)',
        plainMeaning:
          'Tab untuk melihat susunan HTML dan tampilan halaman yang sedang dibuka.',
      },
      {
        term: 'Tab Console',
        plainMeaning:
          'Tab untuk membaca catatan log, error halaman, dan mencoba hitungan sederhana.',
      },
      {
        term: 'Tab Network',
        plainMeaning:
          'Tab yang merekam request HTTP beserta kolom Name, Status, Type, dan Time (perlu muat ulang dengan Ctrl + R).',
      },
      {
        term: 'Disable cache',
        plainMeaning:
          'Opsi di tab Network agar browser mengambil ulang file penuh dari server saat refresh, bukan dari salinan lama.',
      },
    ],
  },
  'f01-m5': {
    plainExplanation:
      'Sub-modul ini merangkai alur lengkap sejak kamu mengetik URL sampai halaman tampil: DNS cari IP, TCP buka koneksi, TLS pasang enkripsi HTTPS, ambil HTML awal, unduh CSS/JS/gambar, lalu Render ke layar.',
    reassurance:
      'Pahami urutan garis besarnya saja. Begitu urutannya jelas, lebih gampang menebak tahap mana yang bermasalah saat muncul error.',
    glossary: [
      {
        term: 'TCP (Transmission Control Protocol)',
        plainMeaning:
          'Aturan koneksi supaya potongan data sampai ke tujuan dengan utuh dan berurutan.',
      },
      {
        term: 'TLS (Transport Layer Security)',
        plainMeaning:
          'Lapisan keamanan yang mengecek sertifikat situs dan mengenkripsi koneksi HTTPS.',
      },
      {
        term: 'Sertifikat Keamanan',
        plainMeaning:
          'Identitas digital milik situs web yang diperiksa browser saat koneksi HTTPS dimulai.',
      },
      {
        term: 'Aset Pendukung (CSS, JS, gambar)',
        plainMeaning:
          'File tambahan yang diminta browser setelah membaca file HTML awal.',
      },
      {
        term: 'Render',
        plainMeaning:
          'Tahap browser menggabungkan HTML, CSS, dan JavaScript lalu menggambar halaman di layar.',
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
  // FASE 13 — HTTP MENDALAM & NODE.JS / EXPRESS
  // ============================================================================
  'f13-m1': {
    plainExplanation:
      'HTTP adalah bahasa surat resmi antara klien dan server. Setiap surat memiliki baris tujuan (Method + Path), catatan amplop (Headers seperti Content-Type dan Cache-Control), baris kosong pemisah, serta isi surat (Body JSON). Balasannya memakai kode angka 3 digit yang jujur: 2xx berarti berhasil, 3xx berarti cache/pengalihan (seperti 304 Not Modified), 4xx berarti salah pengirim, dan 5xx berarti gangguan di sisi server.',
    reassurance:
      'Kamu tidak perlu menghafal seluruh kode HTTP sekaligus. Mulai dari yang paling sering dipakai di TokoKarsa: 200, 201, 204, 304, 400, 404, 405, 409, dan 500.',
    glossary: [
      {
        term: 'Stateless',
        plainMeaning:
          'Server tidak otomatis mengingat permintaan sebelumnya; setiap pesan HTTP harus membawa informasi yang dibutuhkan untuk diproses.',
      },
      {
        term: 'Idempoten (Idempotent)',
        plainMeaning:
          'Operasi yang bila diulang berkali-kali menghasilkan keadaan akhir yang sama, seperti GET, PUT, dan DELETE.',
      },
      {
        term: 'Cache-Control',
        plainMeaning:
          'Header yang mengatur boleh tidaknya respons disimpan sementara oleh browser atau perantara jaringan (misalnya no-store atau public, max-age=60).',
      },
      {
        term: 'ETag & If-None-Match',
        plainMeaning:
          'Sidik jari versi data yang dikirim server agar pada permintaan berikutnya server cukup membalas 304 Not Modified bila data belum berubah.',
      },
    ],
  },
  'f13-m2': {
    plainExplanation:
      'Node.js menjalankan JavaScript langsung di komputer server—bukan di browser—sehingga tidak punya layar DOM (window/document), tetapi punya akses ke file (node:fs/promises), penggabung path lintas sistem operasi (node:path), dan pengaturan lingkungan (process.env). Pelajaran terpenting di backend adalah Never Trust the Client: jangan pernah percaya angka harga atau total yang dikirim browser.',
    reassurance:
      'Bayangkan server seperti kasir berkaca tebal. Pembeli boleh mengusulkan daftar barang yang ingin dibeli, tetapi kasir wajib mengecek sendiri daftar harga resmi di dalam loket.',
    glossary: [
      {
        term: 'Runtime Node.js',
        plainMeaning:
          'Lingkungan untuk menjalankan kode JavaScript di luar browser, lengkap dengan modul akses file, jaringan, dan sistem operasi.',
      },
      {
        term: 'Non-Blocking I/O',
        plainMeaning:
          'Cara Node.js tetap melayani request lain saat sedang menunggu pembacaan file atau operasi jaringan selesai.',
      },
      {
        term: 'Path Traversal',
        plainMeaning:
          'Celah keamanan saat input pengguna berisi ".." sehingga bisa melompat keluar folder data untuk membaca file rahasia.',
      },
      {
        term: 'Trust Boundary (Batas Kepercayaan)',
        plainMeaning:
          'Garis pemisah antara data luar yang tidak bisa dipercaya (browser/alat uji) dan logika resmi yang dikuasai penuh oleh server.',
      },
    ],
  },
  'f13-m3': {
    plainExplanation:
      'Sebelum memakai framework Express, kita membuat server HTTP murni dengan modul bawaan node:http. Tujuannya sederhana: supaya kamu melihat sendiri bahwa di balik layar, server hanya membaca req.method dan req.url, mengumpulkan potongan body (chunk stream), menulis header Content-Type, lalu menutup balasan dengan res.end().',
    reassurance:
      'Wajar jika kode node:http terasa agak panjang dan berulang. Justru pengalaman itulah yang membuatmu langsung paham manfaat Express di sub-modul berikutnya.',
    glossary: [
      {
        term: 'node:http',
        plainMeaning:
          'Modul bawaan Node.js untuk membuat server maupun klien HTTP tanpa memasang paket tambahan.',
      },
      {
        term: 'Chunk / Stream',
        plainMeaning:
          'Potongan data kecil yang mengalir bertahap dari jaringan saat klien mengirim body POST/PATCH ke server.',
      },
      {
        term: 'res.writeHead & res.end',
        plainMeaning:
          'Perintah dasar di node:http untuk menulis status + header balasan, lalu mengirim isi akhir sekaligus menutup koneksi respons.',
      },
      {
        term: '405 Method Not Allowed',
        plainMeaning:
          'Kode status saat alamat URL benar-benar ada di server, tetapi HTTP Method yang dipakai (misal DELETE pada /api/health) tidak didukung.',
      },
    ],
  },
  'f13-m4': {
    plainExplanation:
      'Express merapikan kerja berulang dari node:http. Cukup pasang express.json() agar teks JSON langsung berubah menjadi objek req.body, lalu pisahkan tiga pintu masuk data: req.params dari segmen jalur URL (/:sku), req.query dari filter setelah tanda tanya (?q=kopi), dan req.body dari muatan JSON.',
    reassurance:
      'Biasakan menulis return segera setelah mengirim balasan error (400/404/409). Satu kebiasaan kecil itu menyelamatkanmu dari error ERR_HTTP_HEADERS_SENT.',
    glossary: [
      {
        term: 'Express Router',
        plainMeaning:
          'Mini-aplikasi Express untuk mengelompokkan endpoint sejenis (misal semua rute /api/products) ke dalam file terpisah.',
      },
      {
        term: 'req.params vs req.query vs req.body',
        plainMeaning:
          'Params ada di jalur URL (/:sku), query ada setelah tanda tanya (?q=kopi), dan body ada di dalam payload JSON POST/PATCH.',
      },
      {
        term: 'In-Memory Array',
        plainMeaning:
          'Penyimpanan data sementara di RAM memakai array JavaScript biasa—praktis untuk belajar CRUD sebelum pindah ke penyimpanan permanen.',
      },
      {
        term: 'ERR_HTTP_HEADERS_SENT',
        plainMeaning:
          'Error karena server mencoba mengirim balasan kedua untuk satu request yang sebenarnya sudah selesai dibalas.',
      },
    ],
  },
  'f13-m5': {
    plainExplanation:
      'Express bekerja seperti ban berjalan pabrik: setiap request melewati fungsi perantara bernama Middleware secara berurutan dari atas ke bawah. Setiap middleware bisa langsung membalas dan berhenti, meneruskan ke tahap berikut lewat next(), atau melompat ke Error Handler 4-argumen lewat next(err).',
    reassurance:
      'Selalu ingat dua hal: (1) urutan app.use sangat menentukan (logger dan express.json di atas, fallback 404 dan errorHandler paling bawah), dan (2) errorHandler wajib memiliki tepat 4 parameter.',
    glossary: [
      {
        term: 'Middleware',
        plainMeaning:
          'Fungsi perantara (req, res, next) yang mencatat, mengurai, atau memeriksa request sebelum sampai ke route handler tujuan.',
      },
      {
        term: 'next()',
        plainMeaning:
          'Sinyal untuk menyerahkan kendali request ke middleware atau rute berikutnya di dalam pipa Express.',
      },
      {
        term: 'Fallback 404',
        plainMeaning:
          'Middleware setelah semua rute yang menangkap alamat URL tak dikenal dan mengembalikan JSON 404 seragam.',
      },
      {
        term: 'Error Handler 4-Argumen',
        plainMeaning:
          'Fungsi (err, _req, res, _next) di posisi paling akhir yang menangkap error agar server selalu membalas JSON 500 rapi.',
      },
    ],
  },
  'f13-m6': {
    plainExplanation:
      'Bilah alamat browser hanya nyaman untuk request GET. Agar bisa menguji POST, PATCH, DELETE, serta kasus error (400/404/409), gunakan Thunder Client di VS Code, Postman, file .http, atau perintah terminal. Di Windows PowerShell 5.1, hati-hati: perintah curl biasa sebenarnya adalah alias Invoke-WebRequest sehingga sering gagal dengan flag -X/-H/-d.',
    reassurance:
      'Cara paling nyaman bagi pemula di Windows adalah memakai file requests/products.http (ekstensi REST Client) atau Thunder Client, lalu sesekali mencoba curl.exe dan Invoke-RestMethod di terminal.',
    glossary: [
      {
        term: 'Alias curl di PowerShell 5.1',
        plainMeaning:
          'Di Windows PowerShell 5.1, mengetik curl memanggil Invoke-WebRequest, bukan program curl asli. Solusinya: ketik curl.exe lengkap.',
      },
      {
        term: 'Invoke-RestMethod',
        plainMeaning:
          'Cmdlet bawaan PowerShell untuk mengirim permintaan HTTP (GET/POST/PATCH/DELETE) dan langsung menampilkan hasil JSON sebagai objek.',
      },
      {
        term: 'File .http',
        plainMeaning:
          'File teks biasa yang berisi daftar skenario uji HTTP terpisah tanda ### dan bisa langsung dijalankan lewat tombol Send Request.',
      },
      {
        term: 'Happy Path vs Sad Path',
        plainMeaning:
          'Happy Path menguji skenario sukses (200/201/204), sedangkan Sad Path sengaja menguji data salah/hilang/duplikat (400/404/409).',
      },
    ],
  },
  'f16-m3': {
    plainExplanation:
      'Kontrak REST API adalah aturan main yang rapi supaya frontend dan backend selalu sepaham: alamat URL memakai kata benda jamak (/api/products, /api/transactions), data daftar selalu dibatasi dengan halaman (pagination), bentuk amplop JSON sukses maupun gagal selalu seragam, dan request pembuatan transaksi diberi Idempotency-Key supaya tidak terjadi pencatatan ganda saat koneksi terputus.',
    reassurance:
      'Dengan bentuk amplop JSON yang konsisten sejak awal, kamu tidak perlu mengingat puluhan format balasan yang berbeda saat menulis kode pemanggil API nanti.',
    glossary: [
      {
        term: 'Resource REST',
        plainMeaning:
          'Objek data utama yang diberi alamat URL kata benda jamak, misalnya /api/products dan /api/transactions.',
      },
      {
        term: 'Pagination & Clamping',
        plainMeaning:
          'Membagi daftar panjang menjadi beberapa halaman (page, limit, offset) serta membatasi nilai limit maksimal (misal 100) agar server tidak kewalahan.',
      },
      {
        term: 'Error Schema Konsisten',
        plainMeaning:
          'Format JSON gagal yang selalu sama di seluruh server: { error: { code, message, details? } } dipasangkan dengan status HTTP semantik.',
      },
      {
        term: 'Idempotensi (Idempotency-Key)',
        plainMeaning:
          'Jaminan bahwa mengirim ulang request yang sama akibat gangguan jaringan tidak akan membuat transaksi kedua.',
      },
      {
        term: 'Replay vs Conflict',
        plainMeaning:
          'Replay mengembalikan hasil lama (200) jika kunci dan isi payload sama; Conflict (409) menolak jika kunci sama dipakai dengan isi berbeda.',
      },
    ],
  },
  'f16-m4': {
    plainExplanation:
      'Di JavaScript yang sedang berjalan, semua anotasi tipe TypeScript sudah menghilang. Jadi kita wajib memeriksa isi req.body secara manual dengan tipe awal unknown, membuang properti liar yang tidak diminta, dan mengumpulkan error dengan kelas AppError. Di Express 4, error dari fungsi async tidak otomatis tertangkap, jadi kita memakai pembungkus asyncHandler dan satu Centralized Error Handler 4-argumen yang menerjemahkan kode PostgreSQL 23505 (duplikat -> 409) dan 23503 (referensi salah -> 400).',
    reassurance:
      'Kamu tidak perlu menghafal ratusan kode SQLSTATE PostgreSQL. Cukup hafalkan dua yang paling sering ditemui pemula: 23505 (data unik kembar -> 409) dan 23503 (data rujukan tidak ada -> 400).',
    glossary: [
      {
        term: 'Type Erasure',
        plainMeaning:
          'Proses hilangnya seluruh interface dan anotasi tipe TypeScript ketika kode dikompilasi menjadi JavaScript yang dijalankan server.',
      },
      {
        term: 'Whitelisting Field',
        plainMeaning:
          'Mengembalikan objek baru yang hanya memuat properti resmi yang diizinkan sehingga properti liar kiriman klien otomatis terbuang.',
      },
      {
        term: 'AppError',
        plainMeaning:
          'Kelas turunan Error buatan sendiri yang membawa statusCode HTTP, kode error mesin, dan pesan ramah untuk error bisnis.',
      },
      {
        term: 'asyncHandler (Express 4)',
        plainMeaning:
          'Fungsi pembungkus route async memakai Promise.resolve().then(...).catch(next) agar error selalu mengalir ke error handler dan request tidak menggantung.',
      },
      {
        term: 'Kode PG 23505 & 23503',
        plainMeaning:
          '23505 menandakan pelanggaran nilai unik (UNIQUE -> 409 Conflict), sedangkan 23503 menandakan pelanggaran relasi asing (FOREIGN KEY -> 400 Bad Request).',
      },
    ],
  },
  'f16-m5': {
    plainExplanation:
      'Agar file server tidak membengkak menjadi satu file panjang yang membingungkan, kode backend dibagi menjadi 4 lapisan tipis: Route (daftar alamat URL), Controller (penerjemah req/res HTTP), Service (otak aturan bisnis murni), dan Repository (satu-satunya tempat query SQL PostgreSQL berada). Dengan batas yang jelas ini, setiap bagian mudah dicari, diubah, dan diuji sendiri.',
    reassurance:
      'Pemula sering khawatir membuat terlalu banyak file. Ingat: untuk satu fitur produk, cukup 4 file tipis (route, controller, service, repo)—tidak perlu abstraksi berlapis-lapis yang rumit.',
    glossary: [
      {
        term: 'Route Layer',
        plainMeaning:
          'Lapisan terluar yang hanya memasangkan alamat URL dan HTTP Method ke Controller melalui asyncHandler.',
      },
      {
        term: 'Controller Layer',
        plainMeaning:
          'Penerjemah HTTP yang membaca req.params/req.body, menjalankan validasi, memanggil Service, lalu mengirim res.status().json().',
      },
      {
        term: 'Service Layer',
        plainMeaning:
          'Lapisan aturan bisnis murni (cek stok, normalisasi SKU, lempar AppError) yang bebas dari objek Express maupun sintaks SQL.',
      },
      {
        term: 'Repository Layer',
        plainMeaning:
          'Satu-satunya lapisan yang memegang pg.Pool, menjalankan query $1/$2, dan memetakan baris mentah database ke tipe domain.',
      },
      {
        term: 'Spaghetti Code',
        plainMeaning:
          'Kode yang mencampur validasi, aturan bisnis, HTTP, dan SQL dalam satu fungsi besar sehingga sulit dirawat dan rawan merusak fitur lain saat diubah.',
      },
    ],
  },
  'f16-m6': {
    plainExplanation:
      'Sebelum frontend React dan backend Express saling berbicara, kita menata kejelasan konfigurasi. File server/.env menyimpan rahasia lokal seperti DATABASE_URL (dan wajib masuk .gitignore), sedangkan server/.env.example menjadi template aman untuk Git. Saat server baru dinyalakan, ia memeriksa variabel wajib secara fail-fast agar langsung menolak jalan jika kosong. Di laptop (development), Vite proxy meneruskan /api dari :5173 ke :4000 sehingga bebas masalah beda origin; di produksi lintas domain, Express memasang CORS whitelist eksplisit tanpa wildcard *.',
    reassurance:
      'Jangan pernah menulis password atau DATABASE_URL dengan awalan VITE_ di folder client/. Apa pun yang berawalan VITE_ otomatis disalin ke JavaScript browser yang bisa dibaca semua pengunjung.',
    glossary: [
      {
        term: '.env vs .env.example',
        plainMeaning:
          '.env berisi nilai konfigurasi asli di komputermu (dilarang masuk Git), sedangkan .env.example hanya berisi daftar nama kunci dan contoh palsu yang aman dibagikan.',
      },
      {
        term: 'Fail-Fast Validation',
        plainMeaning:
          'Kebiasaan menolak menyalakan server pada detik ke-0 dengan pesan error jelas apabila DATABASE_URL atau ALLOWED_ORIGIN kosong atau salah format.',
      },
      {
        term: 'Vite Proxy (/api)',
        plainMeaning:
          'Jembatan khusus saat development yang meneruskan request /api dari port 5173 ke server Express port 4000 sehingga browser menganggapnya satu alamat (same-origin).',
      },
      {
        term: 'CORS Whitelist',
        plainMeaning:
          'Daftar resmi domain frontend di backend Express yang diizinkan browser membaca balasan API lintas origin (tanpa memakai wildcard *).',
      },
      {
        term: 'Structured JSON Logging',
        plainMeaning:
          'Mencatat aktivitas server sebagai baris JSON rapi (waktu, level, method, path, status, durasi) tanpa pernah mencetak password atau alamat database.',
      },
    ],
  },
  'f16-m7': {
    plainExplanation:
      'Di sub-modul ini, layar React akhirnya tersambung ke Express dan PostgreSQL asli untuk menampilkan, menambah, mengedit, dan mengarsipkan (soft-delete) produk. Semua panggilan fetch dirapikan lewat satu helper bertipe yang selalu memeriksa res.ok, karena status 400/404/409/500 tidak otomatis melompat ke catch. Layar selalu menjaga 4 kondisi UI (loading, error, empty, ready) serta mengunci tombol simpan selama request berjalan agar tidak terjadi klik ganda.',
    reassurance:
      'Membangun CRUD manual tanpa library besar justru membuatmu benar-benar paham alur data asli dari tombol React sampai baris tabel PostgreSQL.',
    glossary: [
      {
        term: 'Guard res.ok',
        plainMeaning:
          'Pengecekan wajib setelah fetch() karena balasan error 4xx/5xx tetap dianggap berhasil terhubung jaringan oleh browser.',
      },
      {
        term: 'ApiClientError',
        plainMeaning:
          'Objek error buatan sendiri di frontend yang menyimpan status HTTP, kode mesin, dan pesan ramah dari server.',
      },
      {
        term: '4 Kondisi UI',
        plainMeaning:
          'Urutan tampilan jujur pada layar data jaringan: loading (sedang memuat), error (gagal + tombol coba lagi), empty (sukses tapi kosong), dan ready (data tampil).',
      },
      {
        term: 'Update State Imutabel',
        plainMeaning:
          'Mengubah daftar produk React dengan membuat array baru (spread, map, filter) agar layar selalu ter-render ulang dengan akurat.',
      },
      {
        term: 'Anti Double-Submit',
        plainMeaning:
          'Mengunci tombol kirim memakai flag submitting hingga request selesai (reset di blok finally) agar tidak terkirim dua kali.',
      },
    ],
  },
  'f16-m8': {
    plainExplanation:
      'Saat produk semakin banyak, kita membagi daftar per halaman (pagination), menambahkan filter kategori, pengurutan (sorting), dan kolom pencarian. Di React, semua nilai itu disimpan di URL lewat useSearchParams (dan page selalu di-reset ke 1 saat kata kunci berubah), sementara AbortController membatalkan request ketikan lama agar tidak menimpa hasil terbaru. Di Express + PostgreSQL, query memakai deleted_at IS NULL, ILIKE berparameter $1, whitelist ORDER BY, serta LIMIT dan OFFSET.',
    reassurance:
      'Membatalkan request lama dengan AbortController akan memicu error bernama AbortError. Itu pertanda fitur pembatalanmu berhasil bekerja—cukup abaikan error tersebut agar tidak memunculkan kotak merah palsu.',
    glossary: [
      {
        term: 'useSearchParams',
        plainMeaning:
          'Hook React Router untuk membaca dan mengubah query string URL (?q=kopi&page=2) agar hasil pencarian tahan di-refresh dan bisa dibagikan.',
      },
      {
        term: 'Race Condition',
        plainMeaning:
          'Situasi balapan ketika balasan pencarian lama yang lebih lambat datang belakangan dan menimpa hasil ketikan terbaru di layar.',
      },
      {
        term: 'AbortController',
        plainMeaning:
          'Alat bawaan browser untuk membatalkan request fetch() yang sudah usang saat pengguna mengetik ulang atau berpindah halaman.',
      },
      {
        term: 'Whitelist ORDER BY',
        plainMeaning:
          'Daftar kolom dan arah urut resmi (sku, name, price, stock; ASC/DESC) di server karena placeholder SQL $1 tidak bisa dipakai untuk nama kolom.',
      },
      {
        term: 'LIMIT / OFFSET & Meta',
        plainMeaning:
          'Teknik memotong baris tabel per halaman beserta informasi pendukung (page, limit, total, totalPages, hasPrev, hasNext) untuk tombol navigasi UI.',
      },
    ],
  },
  'f16-m9': {
    plainExplanation:
      'Agar API yang sudah jadi mudah dipahami dan diuji siapa saja, kita menuliskan spesifikasi OpenAPI 3.1 nyata lalu menayangkannya secara interaktif di alamat /api/docs memakai Swagger UI (lengkap dengan tombol Try it out). Kita juga memberi awalan versi /api/v1 pada seluruh endpoint bisnis supaya jika suatu hari ada perubahan besar yang merusak klien lama (breaking change), kita bisa merilis /api/v2 tanpa mengganggu aplikasi yang sedang berjalan.',
    reassurance:
      'Kamu tidak perlu menghafal seluruh aturan panjang OpenAPI. Mulai dari empat bagian utama: info, servers, paths (/api/v1/...), dan components.schemas.',
    glossary: [
      {
        term: 'OpenAPI 3.1',
        plainMeaning:
          'Standar deskripsi REST API berbentuk JSON/YAML yang memuat daftar URL, parameter, contoh body, skema data, dan kode status respons.',
      },
      {
        term: 'Swagger UI (/api/docs)',
        plainMeaning:
          'Halaman dokumentasi web interaktif di server Express yang menampilkan dokumen OpenAPI dan menyediakan tombol Try it out.',
      },
      {
        term: 'Versioning /api/v1',
        plainMeaning:
          'Pemberian nomor versi di awal alamat API untuk melindungi aplikasi klien lama saat API terus berkembang.',
      },
      {
        term: 'Non-Breaking Change',
        plainMeaning:
          'Perubahan aman yang tidak merusak klien lama, misalnya menambah endpoint baru atau field opsional baru (tetap di /api/v1).',
      },
      {
        term: 'Breaking Change',
        plainMeaning:
          'Perubahan yang merusak klien lama, seperti mengganti nama field, menghapus field, atau mengubah tipe data (wajib naik ke /api/v2).',
      },
    ],
  },
  // ============================================================================
  // FASE 14 — SQL & POSTGRESQL DARI NOL
  // ============================================================================
  'f14-m1': {
    plainExplanation:
      'Kalau daftar produk hanya disimpan di dalam array memori server (seperti di F13), semua data akan hilang begitu server dimatikan. Database relasional seperti PostgreSQL menyimpan data secara permanen di disk dalam bentuk tabel rapi—punya nama kolom tetap (seperti sku, name, price, stock) dan satu baris untuk tiap produk. Berbeda dari NoSQL dokumen yang bebas bentuk, tabel relasional menjaga agar setiap baris harga dan stok selalu seragam.',
    reassurance:
      'Membaca perintah SQL pertamamu tidak perlu dihafal mati! Cukup ingat pola kalimat bahasa Inggris sederhana: SELECT (pilih kolom apa) FROM (dari tabel mana), diakhiri titik koma (;).',
    glossary: [
      {
        term: 'Database Relasional',
        plainMeaning:
          'Sistem penyimpanan permanen di disk yang menata data dalam tabel-tabel terstruktur dengan baris dan kolom.',
      },
      {
        term: 'Tabel, Baris & Kolom',
        plainMeaning:
          'Tabel adalah satu jenis data (misal products), kolom adalah atributnya (sku, name, price, stock), dan baris (record) adalah satu data utuh seperti satu produk.',
      },
      {
        term: 'Skema Tetap (Schema)',
        plainMeaning:
          'Aturan struktur kolom dan jenis data di dalam tabel sehingga teks tidak bisa sembarangan masuk ke kolom harga.',
      },
      {
        term: 'SQL (Structured Query Language)',
        plainMeaning:
          'Bahasa standar untuk meminta, menambah, mengubah, dan menghapus data di database relasional.',
      },
      {
        term: 'NoSQL Dokumen',
        plainMeaning:
          'Jenis database non-relasional yang menyimpan data mirip JSON bebas; cocok untuk catatan fleksibel yang bentuknya sering berubah.',
      },
    ],
  },
  'f14-m2': {
    plainExplanation:
      'PostgreSQL adalah program penyimpanan terpisah yang berjalan di komputermu (localhost) pada pintu nomor 5432. Kamu cukup memilih satu jalur instalasi: Windows Native (ringan RAM lewat winget atau installer resmi, langsung membawa psql dan pgAdmin 4) atau Docker (opsional). Setelah menyala, biasakan membuat akun khusus tokokarsa dan database tokokarsa_dev supaya tidak memakai akun admin utama postgres.',
    reassurance:
      'Saat masuk ke psql.exe di terminal dan diminta mengetik password, layar memang sengaja tidak menampilkan huruf maupun tanda bintang (*). Itu fitur keamanan normal—tetap ketik password sampai selesai lalu tekan Enter!',
    glossary: [
      {
        term: 'Port 5432',
        plainMeaning:
          'Nomor pintu standar tempat server PostgreSQL di komputermu menerima koneksi.',
      },
      {
        term: 'Least Privilege',
        plainMeaning:
          'Kebiasaan aman membuat akun khusus proyek (tokokarsa) yang hanya menguasai databasenya sendiri, bukan memakai superuser postgres.',
      },
      {
        term: 'psql',
        plainMeaning:
          'Alat terminal bawaan PostgreSQL untuk mengetik query SQL dan perintah pintas (meta-command) langsung dari command line.',
      },
      {
        term: 'Meta-Command psql',
        plainMeaning:
          'Perintah pintas di dalam psql yang diawali tanda garis miring terbalik (\\) tanpa titik koma, seperti \\l, \\c, \\dt, dan \\q.',
      },
      {
        term: 'Alat GUI (pgAdmin 4 / DBeaver)',
        plainMeaning:
          'Aplikasi visual agar kamu bisa melihat daftar database dan isi tabel dengan tampilan mirip spreadsheet.',
      },
    ],
  },
  'f14-m3': {
    plainExplanation:
      'Perintah CREATE TABLE membuat kerangka tabel beserta aturan tipe data setiap kolomnya. Aturan emas untuk uang di PostgreSQL: JANGAN PERNAH memakai FLOAT/REAL/DOUBLE karena pecahan biner bisa menimbulkan selisih pembulatan receh! Gunakan BIGINT (Rupiah utuh) atau NUMERIC(12, 2) (presisi desimal). Untuk waktu, selalu gunakan TIMESTAMPTZ agar zona waktu server dan toko tidak pernah meleset.',
    reassurance:
      'Aturan seperti NOT NULL, UNIQUE, DEFAULT, dan CHECK (price >= 0) adalah penjaga otomatis di tingkat tabel. Kamu tidak perlu khawatir data minus atau SKU kembar menyelinap masuk.',
    glossary: [
      {
        term: 'CREATE TABLE',
        plainMeaning:
          'Perintah SQL untuk membuat tabel baru beserta nama kolom, tipe data, dan aturan penjaganya.',
      },
      {
        term: 'NUMERIC(12, 2) / BIGINT',
        plainMeaning:
          'Tipe data angka eksak yang aman untuk menyimpan uang (BIGINT untuk Rupiah bulat, NUMERIC untuk angka desimal presisi).',
      },
      {
        term: 'FLOAT (Hindari untuk Uang!)',
        plainMeaning:
          'Tipe bilangan pecahan biner yang bisa meleset sedikit saat dihitung, sehingga dilarang untuk harga dan saldo.',
      },
      {
        term: 'TIMESTAMPTZ',
        plainMeaning:
          'Tipe data waktu yang menyimpan zona waktu secara aman sehingga jam transaksi tidak meleset antara UTC dan WIB.',
      },
      {
        term: 'CHECK / NOT NULL / UNIQUE',
        plainMeaning:
          'Aturan penjaga kolom: NOT NULL melarang kosong, UNIQUE melarang kembar, dan CHECK menolak nilai yang melanggar syarat seperti harga minus.',
      },
    ],
  },
  'f14-m4': {
    plainExplanation:
      'Setelah tabel dibuat, kita mengisi baris data dengan INSERT INTO ... VALUES (...) lalu membacanya kembali dengan SELECT. Untuk menyaring produk tertentu gunakan WHERE, untuk mengurutkan gunakan ORDER BY (ASC atau DESC), dan untuk membatasi jumlah baris gunakan LIMIT. Saat mencari kata di nama produk, pakai ILIKE agar pencarian tidak peduli huruf besar atau kecil.',
    reassurance:
      'Ingat urutan penulisan klausa agar tidak bingung: SELECT (kolom) → FROM (tabel) → WHERE (saringan) → ORDER BY (urutan) → LIMIT (batas).',
    glossary: [
      {
        term: 'INSERT INTO ... VALUES',
        plainMeaning:
          'Perintah SQL untuk menambahkan satu atau beberapa baris data baru ke dalam sebuah tabel.',
      },
      {
        term: 'WHERE',
        plainMeaning:
          'Klausa penyaring baris agar hanya data yang memenuhi syarat tertentu saja yang ditampilkan.',
      },
      {
        term: 'ORDER BY & LIMIT',
        plainMeaning:
          'ORDER BY mengurutkan hasil (ASC kecil ke besar, DESC besar ke kecil), sedangkan LIMIT membatasi jumlah baris yang ditampilkan.',
      },
      {
        term: 'LIKE vs ILIKE',
        plainMeaning:
          'Operator pencarian potongan teks dengan wildcard (% dan _). LIKE peka huruf besar/kecil, sedangkan ILIKE milik PostgreSQL mengabaikannya.',
      },
      {
        term: 'RETURNING *',
        plainMeaning:
          'Tambahan praktis di akhir INSERT PostgreSQL untuk langsung menampilkan kembali baris yang baru saja tersimpan.',
      },
    ],
  },
  'f14-m5': {
    plainExplanation:
      'Untuk mengubah isi data gunakan UPDATE ... SET ... WHERE ..., dan untuk menghapus baris permanen gunakan DELETE FROM ... WHERE .... Selalu pastikan ada WHERE, karena tanpanya seluruh baris di tabel akan ikut berubah atau terhapus! Untuk data produk penting, praktik terbaiknya adalah soft delete: isi kolom waktu deleted_at = NOW() alih-alih menghapus permanen, lalu saring produk aktif dengan WHERE deleted_at IS NULL.',
    reassurance:
      'Kebiasaan aman sebelum menekan Enter pada UPDATE atau DELETE: jalankan dulu SELECT dengan syarat WHERE yang sama untuk melihat baris mana saja yang akan terkena perubahan.',
    glossary: [
      {
        term: 'UPDATE ... SET ... WHERE',
        plainMeaning:
          'Perintah SQL untuk mengubah nilai kolom pada baris tertentu yang cocok dengan syarat WHERE.',
      },
      {
        term: 'DELETE FROM ... WHERE',
        plainMeaning:
          'Perintah SQL untuk menghapus baris secara permanen (hard delete). Wajib memakai WHERE kecuali sengaja mengosongkan tabel.',
      },
      {
        term: 'Soft Delete (deleted_at)',
        plainMeaning:
          'Cara mengarsipkan data tanpa menghapus fisiknya dengan mengisi kolom waktu deleted_at (NULL = masih aktif, terisi = diarsipkan).',
      },
      {
        term: 'IS NULL vs = NULL',
        plainMeaning:
          'Di SQL, nilai kosong (NULL) harus dicek dengan IS NULL atau IS NOT NULL; menulis "= NULL" tidak pernah cocok dengan baris mana pun.',
      },
      {
        term: 'NOW()',
        plainMeaning:
          'Fungsi bawaan PostgreSQL untuk mengambil tanggal dan jam saat ini lengkap dengan zona waktu.',
      },
    ],
  },
  'f14-m6': {
    plainExplanation:
      'Fungsi agregasi membantu kamu merangkum puluhan baris menjadi angka laporan yang langsung terbaca pemilik toko: COUNT(*) menghitung jumlah baris, SUM() menjumlahkan angka, AVG() mencari rata-rata, MIN() mencari terkecil, dan MAX() mencari terbesar. Kalau ingin dihitung per kelompok (seperti per kategori), pakai GROUP BY. Ingat: syarat untuk baris mentah masuk di WHERE, sedangkan syarat untuk hasil penjumlahan kelompok wajib masuk di HAVING.',
    reassurance:
      'Kalau kamu pernah mendapat error "must appear in the GROUP BY clause" atau "aggregate functions are not allowed in WHERE", itu sangat normal! Cukup cek kembali apakah semua kolom biasa sudah di GROUP BY dan syarat SUM()/COUNT() sudah pindah ke HAVING.',
    glossary: [
      {
        term: 'Fungsi Agregasi',
        plainMeaning:
          'Fungsi SQL yang merangkum banyak baris menjadi satu angka: COUNT, SUM, AVG, MIN, dan MAX.',
      },
      {
        term: 'GROUP BY',
        plainMeaning:
          'Klausa untuk mengelompokkan baris yang nilainya sama (misal semua barang berkategori Minuman) sebelum dihitung.',
      },
      {
        term: 'HAVING',
        plainMeaning:
          'Penyaring khusus untuk kelompok SETELAH agregasi dihitung (misal hanya tampilkan kategori dengan SUM(stock) >= 20).',
      },
      {
        term: 'Alias (AS)',
        plainMeaning:
          'Nama panggilan rapi untuk kolom hasil query agar mudah dibaca pada tabel laporan.',
      },
      {
        term: 'ROUND(AVG(...))',
        plainMeaning:
          'Cara membulatkan hasil rata-rata harga ke bilangan Rupiah terdekat agar tidak memunculkan banyak angka di belakang koma.',
      },
    ],
  },
  'f14-m7': {
    plainExplanation:
      'Supaya data toko tidak berantakan dan tidak ditulis berulang-ulang, kita memisahkannya ke beberapa tabel yang saling terhubung. Peta hubungan ini disebut ERD. Setiap tabel punya PRIMARY KEY (nomor KTP unik), dan tabel anak menyimpan FOREIGN KEY (REFERENCES) untuk menunjuk induknya. Hubungan satu-ke-banyak (1:N) menaruh FK di sisi banyak, sedangkan hubungan banyak-ke-banyak (M:N) dipecah memakai tabel penghubung seperti transaction_items.',
    reassurance:
      'Jangan bingung memilih aturan ON DELETE! Pegang rumus praktis: RESTRICT untuk melindungi produk yang sudah terjual, CASCADE untuk item rincian yang memang ikut induk struknya, dan SET NULL kalau kolom penghubungnya boleh dikosongkan.',
    glossary: [
      {
        term: 'PRIMARY KEY (PK)',
        plainMeaning:
          'Kolom identitas unik (biasanya id otomatis) yang tidak boleh kosong dan tidak boleh kembar dalam satu tabel.',
      },
      {
        term: 'FOREIGN KEY (FK)',
        plainMeaning:
          'Kolom rujukan (REFERENCES) yang memastikan ID induk yang disimpan benar-benar ada di tabel asalnya.',
      },
      {
        term: 'ERD (Entity Relationship Diagram)',
        plainMeaning:
          'Gambar peta yang menunjukkan daftar tabel, kolom kunci, dan cara tabel-tabel tersebut saling terhubung.',
      },
      {
        term: 'Relasi 1:N & M:N',
        plainMeaning:
          '1:N berarti satu induk punya banyak anak (kategori → produk). M:N berarti banyak ke banyak (transaksi ↔ produk) yang wajib dipecah lewat tabel penghubung.',
      },
      {
        term: 'Junction Table (Tabel Penghubung)',
        plainMeaning:
          'Tabel perantara seperti transaction_items yang menghubungkan dua tabel pada relasi M:N.',
      },
    ],
  },
  'f14-m8': {
    plainExplanation:
      'Data yang dipisah rapi di beberapa tabel bisa digabungkan kembali saat membuat laporan menggunakan JOIN. INNER JOIN hanya menampilkan baris yang punya pasangan di kedua tabel (cocok untuk mencetak struk), sedangkan LEFT JOIN tetap menampilkan semua baris di tabel kiri meski belum punya penjualan di tabel kanan (kosongnya tampil NULL). Bungkus NULL dengan COALESCE(nilai, 0) supaya laporan tetap bersih menampilkan angka 0.',
    reassurance:
      'Biasakan memberi alias pendek pada nama tabel (products p, categories c, transactions t, transaction_items ti) agar penulisan kolom tetap singkat dan tidak pernah bentrok nama kolom id atau name.',
    glossary: [
      {
        term: 'INNER JOIN',
        plainMeaning:
          'Menggabungkan dua tabel dan hanya menampilkan baris yang punya pasangan cocok di kedua sisi.',
      },
      {
        term: 'LEFT JOIN',
        plainMeaning:
          'Menjaga semua baris tabel kiri tetap muncul walau pasangannya di tabel kanan kosong (bernilai NULL).',
      },
      {
        term: 'Alias Tabel',
        plainMeaning:
          'Singkatan 1–2 huruf untuk tabel di dalam query (contoh: p untuk products, ti untuk transaction_items) agar penulisan kolom singkat dan jelas.',
      },
      {
        term: 'COALESCE(nilai, 0)',
        plainMeaning:
          'Fungsi penyelamat yang mengubah hasil NULL menjadi angka 0 agar laporan mudah dibaca.',
      },
      {
        term: 'Filter ON vs WHERE pada LEFT JOIN',
        plainMeaning:
          'Menaruh syarat tabel kanan di WHERE membuang baris NULL sehingga merusak LEFT JOIN; letakkan di klausa ON bila ingin menjaga seluruh baris kiri.',
      },
    ],
  },
  'f14-m9': {
    plainExplanation:
      'Normalisasi 1NF–3NF adalah cara merapikan tabel agar satu informasi cukup disimpan di satu tempat (misal nomor telepon pemasok di tabel suppliers, bukan diulang di ratusan baris produk). Namun ada satu pengecualian wajib di aplikasi kasir: saat pelanggan membeli Kopi seharga 45.000 hari ini, kita WAJIB menyalin harga itu ke kolom unit_price di tabel transaction_items (snapshot harga). Dengan begitu, saat bulan depan harga Kopi naik jadi 50.000, angka di struk kemarin tidak ikut berubah!',
    reassurance:
      'Bisa membedakan kapan harus merapikan data master (3NF) dan kapan wajib membekukan salinan harga saat transaksi (snapshot) adalah bekal terpenting sebelum kamu masuk ke database lanjutan.',
    glossary: [
      {
        term: 'Constraints',
        plainMeaning:
          'Lima penjaga otomatis pada tabel SQL: NOT NULL, UNIQUE, CHECK, DEFAULT, dan FOREIGN KEY.',
      },
      {
        term: '1NF (First Normal Form)',
        plainMeaning:
          'Aturan agar setiap kolom hanya berisi satu nilai tunggal (bukan daftar dipisah koma) dan tabel punya PRIMARY KEY.',
      },
      {
        term: '2NF & 3NF',
        plainMeaning:
          'Aturan agar kolom biasa hanya bergantung pada kunci utama tabelnya sendiri, sehingga atribut pemasok dipisah ke tabel suppliers.',
      },
      {
        term: 'Update Anomaly',
        plainMeaning:
          'Masalah data tidak sinkron saat fakta yang sama disimpan di banyak baris lalu hanya sebagian yang ikut diperbarui.',
      },
      {
        term: 'Snapshot Harga (unit_price)',
        plainMeaning:
          'Salinan harga resmi yang dikunci di transaction_items saat transaksi terjadi supaya kenaikan harga katalog tidak mengubah laporan lama.',
      },
    ],
  },
  // ============================================================================
  // FASE 15 — DATABASE LANJUTAN (MIGRASI, CTE, SEARCH, INDEX, ACID & BACKUP)
  // ============================================================================
  'f15-m1': {
    plainExplanation:
      'Bayangkan database toko sudah terisi ribuan nota pelanggan—kamu tentu tidak boleh menghapus tabel lama hanya demi menambah satu kolom barcode. Migrasi SQL adalah catatan perubahan bertahap bernomor urut (001, 002, 003) sehingga struktur tabel berkembang rapi tanpa menghilangkan data lama.',
    reassurance:
      'Pastikan selalu membuat file .sql langsung lewat VS Code (encoding UTF-8). Menambahkan IF NOT EXISTS dan ON CONFLICT DO NOTHING membuat file migrasi serta data awal aman dijalankan ulang tanpa panik error duplikat.',
    glossary: [
      {
        term: 'Migrasi SQL',
        plainMeaning:
          'File perubahan skema database bernomor urut agar struktur tabel selalu bisa dilacak dan diperbarui tanpa menghapus data lama.',
      },
      {
        term: 'schema_migrations',
        plainMeaning:
          'Tabel pencatat khusus berisi nama file migrasi yang sudah diterapkan beserta waktu penerapannya (TIMESTAMPTZ).',
      },
      {
        term: 'Seed Data',
        plainMeaning:
          'Data awal penting (misalnya SKU KPI-01, TEH-01, ROT-01, SUS-01) yang diisi otomatis ke database.',
      },
      {
        term: 'Idempoten',
        plainMeaning:
          'Sifat perintah yang aman dijalankan lebih dari sekali tanpa menimbulkan error atau menggandakan data.',
      },
      {
        term: 'UTF-16 LE BOM',
        plainMeaning:
          'Format encoding bawaan redirection PowerShell 5.1 yang sering membuat psql.exe gagal membaca file .sql.',
      },
    ],
  },
  'f15-m2': {
    plainExplanation:
      'Saat laporan makin panjang, menumpuk subquery di dalam query utama cepat bikin pusing. CTE (WITH) memisahkan langkah hitung sementara di bagian atas agar query terbaca mengalir dari atas ke bawah. Window Function (OVER) lalu menambahkan nomor peringkat produk terlaris tanpa menyusutkan baris datanya.',
    reassurance:
      'Cukup ingat perbedaan utamanya: ROW_NUMBER() memaksa nomor selalu unik (1, 2, 3, 4), sedangkan RANK() memberi angka kembar untuk omzet seri lalu melompat (1, 1, 3).',
    glossary: [
      {
        term: 'CTE (WITH)',
        plainMeaning:
          'Tabel hasil sementara bernama yang hanya hidup selama satu query untuk merapikan perhitungan bertingkat.',
      },
      {
        term: 'Window Function',
        plainMeaning:
          'Fungsi analitik dengan klausa OVER (...) yang menghitung peringkat atau perbandingan sambil mempertahankan semua baris asli.',
      },
      {
        term: 'ROW_NUMBER()',
        plainMeaning:
          'Memberi nomor urut unik berurutan (1, 2, 3, ...) tanpa angka kembar; tambahkan kolom pemecah seri seperti sku ASC.',
      },
      {
        term: 'RANK()',
        plainMeaning:
          'Memberi nomor peringkat sama untuk nilai seri lalu melompati angka berikutnya (1, 1, 3).',
      },
      {
        term: 'PARTITION BY',
        plainMeaning:
          'Membagi baris ke kelompok (misal per kategori) sehingga penomoran peringkat direset dari 1 untuk tiap kelompok.',
      },
    ],
  },
  'f15-m3': {
    plainExplanation:
      'Tiga fitur ini menghemat pekerjaan berulang langsung di mesin database. VIEW menyimpan query yang sering dipakai (seperti saringan produk aktif), UPSERT menggabungkan tambah-baru atau perbarui-lama dalam satu perintah restock, dan TRIGGER otomatis mencatat riwayat tiap kali stok berubah.',
    reassurance:
      'Pada UPSERT restock, hati-hati agar tidak menimpa stok lama! Gunakan products.stock + EXCLUDED.stock supaya stok masuk dijumlahkan dengan stok yang sudah ada di rak.',
    glossary: [
      {
        term: 'VIEW',
        plainMeaning:
          'Tabel virtual yang menyimpan definisi query SELECT sehingga kamu tidak perlu menulis ulang filter seperti deleted_at IS NULL.',
      },
      {
        term: 'UPSERT',
        plainMeaning:
          'Gabungan INSERT dan UPDATE di PostgreSQL memakai ON CONFLICT (kolom_unik) DO UPDATE SET ...',
      },
      {
        term: 'EXCLUDED',
        plainMeaning:
          'Kata kunci khusus di DO UPDATE yang menunjuk nilai baru yang tadi bertabrakan karena SKU sudah ada.',
      },
      {
        term: 'TRIGGER',
        plainMeaning:
          'Reaksi otomatis PostgreSQL yang memanggil fungsi PL/pgSQL setiap kali baris diubah, misalnya mencatat stok lama dan baru.',
      },
      {
        term: 'stock_audit_logs',
        plainMeaning:
          'Tabel buku besar audit untuk menyimpan jejak perubahan stok (old_stock, new_stock, delta_stock, changed_at).',
      },
    ],
  },
  'f15-m4': {
    plainExplanation:
      'ILIKE cukup nyaman untuk mencari produk di katalog kecil, tapi ia gagal kalau kasir salah ketik "kopy" dan menjadi lambat saat produk berjumlah puluhan ribu. PostgreSQL menyediakan ekstensi pg_trgm (tahan salah ketik lewat kemiripan 3 huruf) dan Full-Text Search (pencarian kata meski urutannya terbalik) yang keduanya dipercepat oleh index GIN.',
    reassurance:
      'Kamu tidak perlu memasang server pencarian tambahan hanya untuk katalog toko. Mulai dari ILIKE, lalu naikkan ke pg_trgm atau Full-Text Search ketika fitur pencarian makin dibutuhkan.',
    glossary: [
      {
        term: 'pg_trgm (Trigram)',
        plainMeaning:
          'Ekstensi PostgreSQL yang memecah kata menjadi potongan 3 huruf untuk mendeteksi kemiripan meski ada salah ketik.',
      },
      {
        term: 'word_similarity() & similarity()',
        plainMeaning:
          'similarity() membandingkan seluruh kalimat (untuk "Kopi Arabika 250g" vs "kopy" hanya 0.15), sedangkan word_similarity() mencari kata paling mirip di dalam kalimat (skor ~0.43). Pada tabel besar gunakan operator % atau <% agar index GIN terpakai.',
      },
      {
        term: 'GIN Index',
        plainMeaning:
          'Jenis index terbalik di PostgreSQL yang sangat cepat untuk pencarian potongan trigram dan Full-Text Search.',
      },
      {
        term: 'to_tsvector & plainto_tsquery',
        plainMeaning:
          'Pasangan fungsi Full-Text Search untuk mengubah nama produk dan ketikan pengguna menjadi daftar kata terindeks.',
      },
      {
        term: 'Operator @@',
        plainMeaning:
          'Operator pencocokan Full-Text Search yang menjawab apakah dokumen tsvector cocok dengan query tsquery.',
      },
    ],
  },
  'f15-m5': {
    plainExplanation:
      'Saat tabel masih puluhan baris, semua query terasa cepat. Ketika transaksi menumpuk hingga ratusan ribu baris, pencarian tanpa daftar indeks memaksa database membaca semua baris dari awal (Seq Scan). Index B-Tree membuat lompatan cepat, sementara EXPLAIN ANALYZE menjadi alat rontgen untuk membuktikannya.',
    reassurance:
      'Konsep N+1 query di sini cukup dipahami sebagai pola loop sederhana: jangan mengambil 50 transaksi lalu mengirim 50 query rincian satu per satu. Gunakan satu query gabungan INNER JOIN atau WHERE transaction_id IN (...).',
    glossary: [
      {
        term: 'B-Tree Index',
        plainMeaning:
          'Struktur daftar indeks terurut yang mempercepat pencarian kesetaraan (=), rentang tanggal, dan ORDER BY.',
      },
      {
        term: 'Partial Index',
        plainMeaning:
          'Index yang hanya mencakup sebagian baris penting, misalnya produk aktif WHERE deleted_at IS NULL.',
      },
      {
        term: 'EXPLAIN ANALYZE',
        plainMeaning:
          'Perintah PostgreSQL untuk menjalankan query dan menampilkan rencana eksekusi asli beserta waktu milidetiknya.',
      },
      {
        term: 'Seq Scan vs Index Scan',
        plainMeaning:
          'Seq Scan membaca seluruh tabel berurutan, sedangkan Index Scan langsung melompat ke baris yang dicari lewat index.',
      },
      {
        term: 'N+1 Query',
        plainMeaning:
          'Masalah performa akibat menjalankan 1 query induk diikuti N query tambahan satu per satu di dalam perulangan.',
      },
    ],
  },
  'f15-m6': {
    plainExplanation:
      'Bayangkan sisa stok ROT-01 tinggal 1 bungkus, lalu Kasir A dan Kasir B menekan Bayar di detik yang sama. Tanpa transaksi ACID dan kunci baris FOR UPDATE, keduanya sama-sama mengira stok masih 1 dan barang terjual dua kali! Transaksi membungkus seluruh langkah checkout agar semua sukses bersama atau batal bersih.',
    reassurance:
      'Coba tekan kedua tombol di Simulator Transaksi ACID agar terlihat jelas beda hasil mode aman vs mode rentan. Untuk mencegah deadlock (saling tunggu mengunci), selalu urutkan SKU dengan ORDER BY sku ASC sebelum FOR UPDATE.',
    glossary: [
      {
        term: 'ACID',
        plainMeaning:
          'Empat jaminan transaksi database andal: Atomicity (utuh), Consistency (aturan terjaga), Isolation (tak saling intip), Durability (permanen).',
      },
      {
        term: 'BEGIN / COMMIT / ROLLBACK',
        plainMeaning:
          'Tiga perintah transaksi: mulai paket pekerjaan, sahkan permanen, atau batalkan seluruh perubahan bila terjadi masalah.',
      },
      {
        term: 'Isolation Level',
        plainMeaning:
          'Aturan seberapa ketat transaksi yang berjalan bersamaan boleh melihat perubahan transaksi lain (default PostgreSQL: READ COMMITTED).',
      },
      {
        term: 'SELECT ... FOR UPDATE',
        plainMeaning:
          'Mengunci baris produk yang dipilih hingga transaksi selesai sehingga kasir lain menunggu giliran sebentar.',
      },
      {
        term: 'Deadlock',
        plainMeaning:
          'Kebuntuan dua transaksi yang saling menunggu kunci dalam urutan terbalik; dicegah dengan ORDER BY sku ASC.',
      },
    ],
  },
  'f15-m7': {
    plainExplanation:
      'Backup adalah sabuk pengaman terakhir saat terjadi salah hapus atau kerusakan disk. PostgreSQL menyediakan pg_dump untuk menyimpan salinan database (baik teks SQL biasa maupun biner terkompresi -Fc) dan pg_restore untuk memulihkannya ke database uji terpisah.',
    reassurance:
      'Hafalkan satu aturan emas Windows PowerShell 5.1: selalu pakai flag "-f nama_file" saat menjalankan pg_dump. Jangan sekali-kali memakai tanda panah ">" karena PowerShell 5.1 mengubah teks menjadi UTF-16 LE BOM yang gagal saat dipulihkan.',
    glossary: [
      {
        term: 'pg_dump',
        plainMeaning:
          'Alat resmi PostgreSQL untuk mengekspor struktur dan seluruh data database ke file cadangan.',
      },
      {
        term: 'Flag -f',
        plainMeaning:
          'Opsi output file resmi agar pg_dump menulis file secara langsung dengan encoding aman bebas redirection shell.',
      },
      {
        term: 'Format Custom (-Fc)',
        plainMeaning:
          'Format backup biner terkompresi yang lebih hemat ruang dan mendukung pemulihan selektif lewat pg_restore.',
      },
      {
        term: 'pg_restore',
        plainMeaning:
          'Alat resmi untuk memulihkan file backup format Custom (.dump) ke dalam database PostgreSQL.',
      },
      {
        term: 'Uji Restore',
        plainMeaning:
          'Kebiasaan memulihkan backup ke database kosong terpisah (tokokarsa_restore) untuk membuktikan file cadangan sehat.',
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
      'Di langkah awal ini kita belum menulis kode. Cukup pahami gambaran besar cara kerja website dan aplikasi web lewat TokoKarsa POS: tampilan depan (Frontend), logika di server (Backend), dan penyimpanan data permanen (Database).',
    reassurance:
      'Belum perlu paham cara membuatnya sekarang; semua lapisan itu dibangun bertahap di fase berikutnya.',
    glossary: [
      {
        term: 'Website',
        plainMeaning:
          'Halaman informasi di internet yang dibuka lewat browser, biasanya statis seperti brosur digital.',
      },
      {
        term: 'Aplikasi Web',
        plainMeaning:
          'Program web yang menerima input, mengolah aturan bisnis, dan menyimpan data (contoh: TokoKarsa POS).',
      },
      {
        term: 'Browser',
        plainMeaning:
          'Aplikasi pembuka halaman web seperti Google Chrome, Microsoft Edge, atau Mozilla Firefox.',
      },
      {
        term: 'Frontend',
        plainMeaning:
          'Bagian tampilan aplikasi web di browser: tombol, teks, warna, tabel, dan tata letak.',
      },
      {
        term: 'Backend',
        plainMeaning:
          'Program di server yang memproses aturan bisnis, mengecek stok dan harga resmi, dan menjaga keamanan data.',
      },
      {
        term: 'Database',
        plainMeaning:
          'Tempat penyimpanan permanen supaya produk dan transaksi tidak hilang walau browser ditutup atau komputer dimatikan.',
      },
      {
        term: 'Server',
        plainMeaning:
          'Komputer yang menyala terus untuk melayani permintaan dari banyak browser.',
      },
    ],
  },
  'f00-m2': {
    plainExplanation:
      'Sub-modul ini memaparkan peta 6 Blok (24 fase) dari nol sampai jadi aplikasi utuh, alasan materi sulit dibagi bertahap, dan cara memakai 5 tab di ruang belajar ini.',
    reassurance:
      'Lupa istilah atau bingung di minggu-minggu awal itu biasa; biasakan saja rutin mencoba latihan kecil.',
    glossary: [
      {
        term: 'Blok Kurikulum',
        plainMeaning:
          'Pengelompokan 24 fase belajar menjadi 6 tahap (Blok A Fondasi sampai Blok F Capstone & Karier).',
      },
      {
        term: 'Kurikulum Spiral',
        plainMeaning:
          'Topik penting dikenalkan versi ringannya dulu, lalu diperdalam di fase berikutnya.',
      },
      {
        term: 'Milestone',
        plainMeaning:
          'Target hasil di akhir fase (contoh: folder belajar-web/ atau Kasir Console) sebagai penanda kemajuan.',
      },
      {
        term: 'Tutorial Hell',
        plainMeaning:
          'Kebiasaan terus baca materi atau nonton video tanpa mengetik dan mencoba latihan sendiri.',
      },
      {
        term: 'Active Recall',
        plainMeaning:
          'Mencoba menjawab atau mengerjakan sendiri sebelum melihat kunci supaya lebih ingat.',
      },
      {
        term: 'Full-Stack',
        plainMeaning:
          'Aplikasi web utuh yang menggabungkan Frontend, server Backend, dan Database.',
      },
    ],
  },
  'f00-m3': {
    plainExplanation:
      'Sebelum menyimpan file kode, biasakan mengatur file dan folder dengan benar. Di sini kamu belajar membaca ekstensi file (dan menampilkannya di Windows), mengenal file pengaturan bertitik di awal, membedakan path absolut dan relatif (./ dan ../), serta aturan penamaan file.',
    reassurance:
      'Kebiasaan ini mencegah banyak error "file tidak ditemukan" di fase-fase berikutnya.',
    glossary: [
      {
        term: 'File & Folder (Direktori)',
        plainMeaning:
          'File adalah satuan dokumen atau kode, sedangkan folder adalah wadah pengelompoknya.',
      },
      {
        term: 'Ekstensi File',
        plainMeaning:
          'Akhiran nama file setelah titik (.html, .css, .js, .txt) yang menandai jenis file.',
      },
      {
        term: 'File Tersembunyi',
        plainMeaning:
          'File pengaturan berawalan titik (contoh: .gitignore, .env) yang sering disembunyikan secara bawaan.',
      },
      {
        term: 'Path Absolut',
        plainMeaning:
          'Alamat lengkap lokasi file dari drive/akar komputer (contoh: C:\\Users\\Budi\\belajar-web\\index.html).',
      },
      {
        term: 'Path Relatif',
        plainMeaning:
          'Alamat file relatif dari posisi folder saat ini memakai ./ (folder ini) atau ../ (naik satu folder).',
      },
      {
        term: 'Subfolder',
        plainMeaning:
          'Folder di dalam folder lain, misalnya catatan/ di dalam belajar-web/.',
      },
    ],
  },
  'f00-m4': {
    plainExplanation:
      'Di sini kita menyiapkan dua alat kerja utama: VS Code sebagai editor kode dan Node.js LTS untuk menjalankan JavaScript di luar browser. Pastikan keduanya terverifikasi dengan node -v karena dipakai mulai Fase 05.',
    reassurance:
      'Untuk awal, tiga ekstensi (Prettier, Live Server, ESLint) dan beberapa shortcut dasar sudah cukup.',
    glossary: [
      {
        term: 'VS Code',
        plainMeaning:
          'Visual Studio Code: editor kode gratis yang umum dipakai developer web.',
      },
      {
        term: 'Node.js',
        plainMeaning:
          'Mesin untuk menjalankan kode JavaScript langsung di terminal tanpa browser.',
      },
      {
        term: 'LTS (Long Term Support)',
        plainMeaning:
          'Versi rilis Node.js yang stabil dan didukung jangka panjang. Pilih versi ini.',
      },
      {
        term: 'npm',
        plainMeaning:
          'Pengelola paket bawaan Node.js (di Windows PowerShell aman dipanggil dengan npm.cmd).',
      },
      {
        term: 'Ekstensi Editor',
        plainMeaning:
          'Alat tambahan di VS Code: Prettier (rapikan format), Live Server (pratinjau HTML), ESLint (penanda kesalahan).',
      },
      {
        term: 'Format on Save',
        plainMeaning:
          'Pengaturan VS Code agar kode otomatis dirapikan tiap kali menekan Ctrl + S.',
      },
      {
        term: 'PATH',
        plainMeaning:
          'Daftar folder tempat sistem mencari program saat kamu mengetik perintah seperti node atau code.',
      },
      {
        term: 'ExecutionPolicy',
        plainMeaning:
          'Aturan keamanan Windows PowerShell yang kadang memblokir npm.ps1 (solusi: pakai npm.cmd).',
      },
    ],
  },
  'f00-m5': {
    plainExplanation:
      'Di Fase 00 kamu cukup mengenal 6 perintah terminal dasar: cek posisi folder, lihat isi folder, buat folder baru, masuk/keluar folder, dan bersihkan layar. Ditambah tombol Tab dan Ctrl + C.',
    reassurance:
      'Perintah pwd dan dir hanya membaca info, tidak mengubah atau menghapus file apa pun.',
    glossary: [
      {
        term: 'Terminal / CLI',
        plainMeaning:
          'Command Line Interface: antarmuka teks untuk memberi perintah ke komputer lewat ketikan.',
      },
      {
        term: 'GUI',
        plainMeaning:
          'Graphical User Interface: tampilan dengan ikon dan jendela yang dioperasikan dengan mouse.',
      },
      {
        term: 'Prompt',
        plainMeaning:
          'Teks di sebelah kiri kursor terminal (misalnya PS C:\\Users\\Budi>) yang menunjukkan folder aktif.',
      },
      {
        term: 'Tab Completion',
        plainMeaning:
          'Menekan Tab setelah beberapa huruf awal agar terminal otomatis melengkapi nama folder atau file.',
      },
      {
        term: 'Ctrl + C',
        plainMeaning:
          'Tombol pintas di terminal untuk menghentikan perintah yang sedang jalan atau macet.',
      },
      {
        term: 'PowerShell',
        plainMeaning:
          'Terminal bawaan Windows. Di versi 5.1, ketik satu perintah per baris tanpa &&.',
      },
    ],
  },
  'f00-m6': {
    plainExplanation:
      'Developer bertemu error hampir tiap hari. Di sub-modul ini kamu belajar membaca inti pesan error dalam tiga langkah, mencari solusi di Google atau MDN tanpa menyertakan path pribadi, dan memakai AI sebagai tutor.',
    reassurance:
      'Mencari solusi di Google atau bertanya ke AI itu normal selama kamu tetap membaca dan memahami penyebabnya.',
    glossary: [
      {
        term: 'Pesan Error',
        plainMeaning:
          'Info dari komputer tentang bagian mana yang tidak cocok dan di mana lokasinya.',
      },
      {
        term: 'MDN Web Docs',
        plainMeaning:
          'Dokumentasi resmi Mozilla untuk referensi HTML, CSS, dan JavaScript.',
      },
      {
        term: 'Prompt AI',
        plainMeaning:
          'Teks pertanyaan atau instruksi yang kamu ketik ke AI (berbeda dari prompt terminal di 00.5).',
      },
      {
        term: 'Tutor AI vs Joki AI',
        plainMeaning:
          'Tutor AI menjelaskan penyebab error supaya kamu paham; Joki AI langsung memberi jawaban akhir.',
      },
      {
        term: 'Path Pribadi',
        plainMeaning:
          'Alamat folder berisi nama pengguna/laptop (contoh: C:\\Users\\Budi) yang sebaiknya dihapus saat mencari di Google.',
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
