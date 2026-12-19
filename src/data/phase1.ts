import type { RawPhaseModule } from '../types';

export const PHASE_1: RawPhaseModule = {
  id: 1,
  layer: 'Lapisan 01 · Protokol Jaringan & Fondasi Antarmuka',
  title: 'Cara Kerja Web, HTTP & Fondasi HTML/CSS',
  shortTitle: 'Web, HTTP & HTML/CSS',
  subtitle:
    'Membedah tuntas perjalanan satu klik di browser: DNS, TCP, TLS/HTTPS, anatomi HTTP, DOM HTML5 semantik, CSS Box Model, Specificity, Flexbox, CSS Grid, hingga alur kerja Tailwind & DevTools untuk layar kasir TokoKarsa POS.',
  estimatedMinutes: 140,
  posMilestone: 'Cetak Biru Layar Kasir TokoKarsa POS (HTML5 Semantik + Grid 2 Kolom Responsif + Aksesibilitas Keyboard)',
  objectives: [
    'Memahami perjalanan lengkap paket data dari browser kasir ke server melalui DNS, TCP 3-Way Handshake, dan enkripsi TLS/HTTPS.',
    'Membaca dan merancang pesan HTTP Request & Response (Method, URL, Headers, Body, Status Code 2xx/4xx/5xx, dan Caching) secara presisi.',
    'Menulis HTML5 semantik, form, dan tabel yang membentuk DOM Tree aksesibel sehingga kasir dapat bekerja cepat lewat keyboard.',
    'Menguasai CSS Box Model, Cascade, Specificity, unit modern (px/rem/%/fr), Flexbox 1D, CSS Grid 2D, dan utilitas Tailwind CSS tanpa bug overflow.',
  ],
  simulatorTitle: 'Inspektor HTTP & Studio Tata Letak Kasir',
  simulatorSubtitle:
    'Uji 5 skenario HTTP nyata ke server TokoKarsa POS, amati header dan status code-nya, lalu uji responsivitas Grid dan efek box-sizing pada layar kasir.',
  submodules: [
    {
      id: 'p1-m1',
      code: '1.1',
      title: 'Cara Kerja Internet: Client–Server, DNS, TCP & TLS/HTTPS',
      summary:
        'Memahami apa yang sebenarnya terjadi di balik layar dalam 150 milidetik pertama sejak kasir mengetik alamat web hingga halaman muncul.',
      estimatedMinutes: 20,
      paragraphs: [
        'Banyak pemula mengira aplikasi web hanyalah kumpulan file HTML dan tombol di layar. Padahal, di balik setiap klik tombol "Bayar", ada arsitektur komunikasi jarak jauh bernama Client–Server. Browser di komputer kasir adalah Client yang tugasnya menampilkan antarmuka dan mengirim permintaan. Server adalah komputer lain di pusat data (cloud) yang memegang logika bisnis resmi dan berbicara dengan database PostgreSQL. Keduanya dipisahkan oleh jaringan internet publik.',
        'Ketika kasir mengetik https://pos.tokokarsa.id, komputer kasir belum tahu alamat fisik server tersebut. Browser memanggil sistem buku telepon internet bernama DNS (Domain Name System) untuk menerjemahkan nama domain pos.tokokarsa.id menjadi alamat IP numerik seperti 104.21.48.92. Setelah IP ditemukan, browser dan server membuka jalur komunikasi andal bernama TCP melalui proses 3-Way Handshake (SYN → SYN-ACK → ACK) untuk memastikan paket data tidak hilang atau terbalik urutannya.',
        'Langkah ketiga adalah keamanan: karena protokol kita HTTPS (bukan HTTP polos), browser dan server melakukan TLS Handshake. Server menunjukkan sertifikat digital resminya, lalu keduanya menyepakati kunci enkripsi sesi. Mulai detik itu, seluruh data—password kasir, daftar barang, hingga nomor nota—dikirim dalam bentuk sandi terenkripsi yang tidak bisa dibaca penyadap di jaringan Wi-Fi toko yang sama.',
      ],
      analogy:
        'Bayangkan mengirim dokumen penting ke kantor pusat. DNS adalah mencari alamat jalan dari nama gedung di buku telepon. TCP adalah memastikan kurir dan penerima sudah siap berhadapan sehingga paket tidak jatuh di jalan. TLS adalah memasukkan surat ke dalam amplop baja bersegel gembok khusus sebelum diserahkan ke kurir.',
      table: {
        caption: 'Tabel 1.1 — Urutan 4 Tahap Koneksi Awal Web Produksi',
        headers: ['Tahap', 'Protokol / Mekanisme', 'Fungsi Nyata di TokoKarsa POS', 'Jika Tahap Ini Gagal'],
        rows: [
          ['1. Resolusi Alamat', 'DNS (A / AAAA / CNAME)', 'Mengubah pos.tokokarsa.id menjadi IP server.', 'Browser tampilkan ERR_NAME_NOT_RESOLVED.'],
          ['2. Jalur Andal', 'TCP 3-Way Handshake', 'Membuka koneksi port 443 yang menjamin urutan paket.', 'Browser tampilkan ERR_CONNECTION_TIMED_OUT / REFUSED.'],
          ['3. Enkripsi Jalur', 'TLS 1.3 (HTTPS)', 'Memverifikasi identitas server & mengenkripsi payload.', 'Muncul peringatan sertifikat berbahaya / tidak aman.'],
          ['4. Tukar Pesan', 'HTTP/1.1 atau HTTP/2', 'Mengirim Request (GET/POST) & menerima HTML/JSON.', 'Halaman gagal muat atau muncul status 4xx/5xx.'],
        ],
      },
      dissectedCode: {
        title: 'Bedah URL & Perintah Diagnosis Koneksi Nyata (cURL)',
        language: 'bash',
        caption: 'Klik setiap baris untuk memahami anatomi URL dan cara engineer memeriksa koneksi jaringan lewat terminal.',
        lines: [
          {
            code: 'https://pos.tokokarsa.id:443/api/products?category=kopi&page=2#daftar',
            syntaxFocus: 'Struktur Lengkap URL (Skema, Host, Port, Path, Query, Hash)',
            explanation: 'https:// adalah skema terenkripsi; pos.tokokarsa.id adalah host/domain; :443 adalah port default HTTPS; /api/products adalah path resource; ?category=kopi&page=2 adalah query string untuk filter; #daftar adalah fragment lokal di browser.',
            whyUsed: 'Mengetahui bagian URL membuat Anda paham bagian mana yang dikirim ke server (path + query) dan bagian mana yang TIDAK PERNAH dikirim ke server (#hash hanya dibaca browser).',
          },
          {
            code: 'curl.exe -I -v https://pos.tokokarsa.id/api/health',
            syntaxFocus: 'curl.exe, flag -I (HEAD) & -v (Verbose)',
            explanation: 'curl.exe adalah alat baris perintah asli untuk mengirim HTTP request tanpa browser (di Windows PowerShell wajib ditulis curl.exe agar tidak tertukar dengan alias Invoke-WebRequest). -I meminta header saja, sedangkan -v mencetak log lengkap DNS, TLS handshake, dan header.',
            whyUsed: 'Saat debugging produksi, engineer mengetes endpoint dengan curl.exe untuk membuktikan apakah masalah ada di server atau di kode browser.',
          },
          {
            code: '* Connected to pos.tokokarsa.id (104.21.48.92) port 443',
            syntaxFocus: 'Output DNS + Koneksi TCP Port 443',
            explanation: 'Menunjukkan DNS berhasil menerjemahkan domain ke IP 104.21.48.92 dan jalur TCP ke port 443 (HTTPS) terbuka.',
            whyUsed: 'Jika baris ini macet, berarti masalahnya ada di DNS, firewall, atau server mati—bukan bug JavaScript.',
          },
          {
            code: '* SSL connection using TLSv1.3 / TLS_AES_256_GCM_SHA384',
            syntaxFocus: 'Negosiasi Enkripsi TLS 1.3',
            explanation: 'Membuktikan koneksi terenkripsi memakai standar modern TLS 1.3 dengan algoritma enkripsi AES-256.',
            whyUsed: 'Memastikan kredensial login dan cookie HttpOnly kasir aman saat melewati jaringan internet/Wi-Fi publik.',
          },
          {
            code: '< HTTP/2 200',
            syntaxFocus: 'Respons Protokol & Status Code',
            explanation: 'Tanda "<" berarti pesan masuk dari server. Server menjawab memakai HTTP/2 dengan kode 200 (berhasil).',
            whyUsed: 'Konfirmasi objektif dalam 1 detik bahwa server backend hidup dan siap melayani trafik.',
          },
        ],
      },
      pitfalls: [
        {
          title: 'Mengira #hash di URL dikirim ke server backend',
          mistake: 'Menaruh parameter filter atau token di belakang tanda # lalu mencoba membacanya di Express lewat req.query.',
          industryFix: 'Fragment (#) hanya hidup di browser (untuk scroll elemen atau client routing). Data untuk server wajib dikirim via Path (/products/12), Query (?q=kopi), Header, atau Body.',
        },
        {
          title: 'Menjalankan form login pada HTTP polos di jaringan lokal toko',
          mistake: 'Membiarkan kasir login lewat http://192.168.1.50 tanpa TLS karena menganggap "cuma toko sendiri".',
          industryFix: 'Selalu aktifkan HTTPS di produksi (Let’s Encrypt / Reverse Proxy) agar password dan cookie sesi tidak bisa disadap lewat Wi-Fi.',
        },
      ],
    },
    {
      id: 'p1-m2',
      code: '1.2',
      title: 'Anatomi Lengkap HTTP: Method, Headers, Body, Status Code & Caching',
      summary:
        'Menguasai bahasa resmi antara frontend dan backend: kapan memakai GET/POST/PUT/PATCH/DELETE, membaca header penting, dan memilih status code yang jujur.',
      estimatedMinutes: 25,
      paragraphs: [
        'HTTP (HyperText Transfer Protocol) adalah format pesan teks terstruktur yang dipakai browser dan server untuk bercakap-cakap. Setiap percakapan selalu berbentuk sepasang pesan: Client mengirim HTTP Request, Server membalas HTTP Response. Sifat paling penting dari HTTP adalah STATELESS: server tidak menyimpan ingatan otomatis tentang siapa yang mengirim request 1 detik lalu. Karena itu, setiap request terproteksi harus selalu menyertakan identitasnya lewat Header (Authorization atau Cookie).',
        'Setiap HTTP Request terdiri dari 4 bagian: (1) Request Line berisi Method (GET/POST/PATCH/DELETE) dan Path (/api/orders); (2) Headers berisi metadata seperti Content-Type (format isi pesan) dan Authorization (bukti login); (3) Baris kosong pemisah; dan (4) Body berisi muatan data seperti JSON (biasanya ada pada POST/PUT/PATCH, dan TIDAK BOLEH ditaruh pada GET).',
        'Di sisi balasan, Server wajib menjawab dengan Status Code 3 digit yang bermakna: 2xx berarti berhasil (200 OK, 201 Created, 204 No Content), 3xx pengalihan/cache (301/302/304), 4xx berarti kesalahan ada di pihak pengirim/client (400 input salah, 401 belum login, 403 tidak punya izin peran, 404 data tidak ada, 409 konflik aturan bisnis seperti stok habis), dan 5xx berarti server sendiri mengalami crash atau gangguan infrastruktur (500, 502, 503).',
      ],
      table: {
        caption: 'Tabel 1.2 — Peta Lengkap HTTP Method & Sifat Idempotensi',
        headers: ['Method', 'Tujuan Utama', 'Idempoten?', 'Contoh di TokoKarsa POS'],
        rows: [
          ['GET', 'Membaca data tanpa mengubah state server', 'Ya (Aman)', 'GET /api/products?q=kopi'],
          ['POST', 'Membuat resource baru / aksi non-idempoten', 'Tidak', 'POST /api/orders (buat nota penjualan)'],
          ['PUT', 'Mengganti seluruh objek resource secara utuh', 'Ya', 'PUT /api/products/12 (timpa seluruh field)'],
          ['PATCH', 'Memperbarui sebagian field saja', 'Bergantung implementasi', 'PATCH /api/products/12/stock'],
          ['DELETE', 'Menghapus / mengarsipkan resource', 'Ya', 'DELETE /api/drafts/7'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Transaksi HTTP POST Checkout Nyata',
        language: 'http',
        caption: 'Telusuri makna setiap baris dari pesan HTTP mentah saat kasir menekan tombol Bayar.',
        lines: [
          {
            code: 'POST /api/orders HTTP/1.1',
            syntaxFocus: 'Request Line: Method + Path + Versi Protokol',
            explanation: 'POST memberi tahu server bahwa client ingin membuat data transaksi baru di endpoint /api/orders menggunakan protokol HTTP/1.1.',
            whyUsed: 'Pemisahan Method dan Path memungkinkan URL /api/orders yang sama melayani GET (ambil daftar nota) dan POST (buat nota baru).',
          },
          {
            code: 'Content-Type: application/json',
            syntaxFocus: 'Header Content-Type (MIME Type)',
            explanation: 'Memberi tahu server bahwa teks di bagian Body adalah format JSON, bukan teks biasa atau unggahan form HTML.',
            whyUsed: 'Tanpa header ini, middleware express.json() di Node.js tidak akan mem-parsing body sehingga req.body menjadi undefined!',
          },
          {
            code: 'Authorization: Bearer eyJhbGciOiJIUzI1NiIs...',
            syntaxFocus: 'Header Authorization Skema Bearer',
            explanation: 'Membawa token akses kriptografi (JWT) milik kasir yang sudah login agar server bisa memverifikasi identitas pada protokol stateless.',
            whyUsed: 'Menghindari pengiriman password berulang kali di setiap klik; cukup bawa token bertanda tangan.',
          },
          {
            code: '{ "items": [{ "productId": 101, "qty": 2 }], "paymentMethod": "QRIS" }',
            syntaxFocus: 'Request Body JSON Minimal (Tanpa Harga)',
            explanation: 'Muatan data utama yang dikirim ke server. Perhatikan tidak ada properti price atau totalAmount di sini.',
            whyUsed: 'Prinsip Trust Boundary: server hanya menerima ID produk dan jumlah, lalu menghitung harga resmi dari PostgreSQL.',
          },
          {
            code: 'HTTP/1.1 201 Created',
            syntaxFocus: 'Status Line 201 Created',
            explanation: 'Server mengonfirmasi bahwa nota transaksi baru benar-benar tercipta dan tersimpan di database.',
            whyUsed: 'Lebih presisi daripada 200 OK; client dan sistem pemantauan langsung tahu operasi penciptaan resource berhasil.',
          },
          {
            code: 'Cache-Control: no-store',
            syntaxFocus: 'Header Keamanan Cache',
            explanation: 'Memerintahkan browser dan proxy jaringan agar TIDAK menyimpan salinan struk transaksi ini di disk cache.',
            whyUsed: 'Data keuangan dan API sensitif tidak boleh tertinggal di cache komputer bersama; sebaliknya file CSS/JS ber-hash boleh di-cache lama (max-age=31536000, immutable).',
          },
        ],
      },
      includeSimulator: true,
      pitfalls: [
        {
          title: 'Mengembalikan HTTP 200 OK untuk semua error (Anti-Pattern AI)',
          mistake: 'Server membalas 200 OK dengan JSON { "ok": false, "msg": "Stok habis" }. Alat monitoring mengira server 100% sehat padahal banyak checkout gagal.',
          industryFix: 'Gunakan status code semantik: 400 untuk input salah, 401/403 untuk akses, 409 untuk konflik stok, dan 500 untuk crash server.',
        },
      ],
    },
    {
      id: 'p1-m3',
      code: '1.3',
      title: 'HTML5 Semantik, DOM Tree, Form & Aksesibilitas Operasional',
      summary:
        'Memahami bagaimana browser mengubah teks HTML menjadi pohon DOM di memori, serta mengapa tag semantik, form, dan label membuat aplikasi jauh lebih andal.',
      estimatedMinutes: 25,
      paragraphs: [
        'HTML (HyperText Markup Language) bukan bahasa pemrograman yang punya logika if/else, melainkan bahasa penanda struktur dokumen. Begitu browser menerima teks HTML dari server, mesin parser langsung membangun struktur pohon objek di memori RAM bernama DOM (Document Object Model). Setiap tag seperti <header>, <section>, dan <button> menjadi sebuah simpul (node) di pohon DOM tersebut. Nantinya, JavaScript dan React bekerja dengan memodifikasi pohon DOM ini.',
        'Perbedaan paling mencolok antara HTML amatir dan HTML produksi adalah Semantik. Pemula (dan sering kali AI yang buru-buru) membungkus segalanya dengan <div>—disebut "div soup". Engineer profesional memilih tag sesuai perannya: <header> untuk kepala halaman, <nav> untuk navigasi, <main> untuk konten inti (hanya 1 per halaman), <section> untuk pengelompokan tematik, <aside> untuk panel samping seperti struk kasir, <article> untuk kartu produk mandiri, dan <table> untuk data tabular.',
        'Pada aplikasi bisnis seperti TokoKarsa POS, aksesibilitas bukan sekadar teori: kasir yang sibuk lebih cepat menekan Tab, mengetik nominal, lalu menekan Enter daripada terus-menerus menggeser mouse. Menggunakan <form>, <label htmlFor>, <input type="number">, dan <button type="submit"> memberi dukungan keyboard bawaan browser secara gratis dan mencegah bug aneh saat tombol ditekan.',
      ],
      bullets: [
        'Selalu tulis <!DOCTYPE html> di baris paling atas agar browser berjalan dalam Standards Mode (bukan Quirks Mode lama yang mengacaukan CSS).',
        'Sertakan <meta name="viewport" content="width=device-width, initial-scale=1.0" /> agar layar ponsel/tablet tidak mengecilkan tampilan desktop menjadi huruf mikroskopis.',
        'Bedakan <button type="button"> (tombol aksi biasa) dan <button type="submit"> (mengirim form). Di dalam <form>, tombol tanpa atribut type secara bawaan dianggap type="submit" sehingga bisa tidak sengaja me-refresh halaman!',
      ],
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Dokumen HTML5 Semantik & Form Pembayaran',
        language: 'html',
        caption: 'Pelajari makna tepat setiap tag dan atribut penting pada formulir kasir.',
        lines: [
          {
            code: '<!DOCTYPE html>',
            syntaxFocus: 'Deklarasi Doctype HTML5',
            explanation: 'Memberi sinyal ke mesin rendering browser bahwa dokumen ini mematuhi spesifikasi HTML5 modern.',
            whyUsed: 'Tanpa baris ini, browser jatuh ke Quirks Mode yang mengubah cara perhitungan Box Model CSS secara tak terduga.',
          },
          {
            code: '<html lang="id">',
            syntaxFocus: 'Elemen Akar & Atribut Bahasa (lang)',
            explanation: 'Simpul akar (root node) DOM. Atribut lang="id" menandakan bahasa utama halaman adalah Bahasa Indonesia.',
            whyUsed: 'Membantu screen reader melafalkan teks dengan benar, mesin pencari mengindeks bahasa, dan browser mengatur pemenggalan kata.',
          },
          {
            code: '<main class="pos-workspace">',
            syntaxFocus: 'Landmark Semantik <main>',
            explanation: 'Menandai area kerja inti halaman (hanya boleh ada satu <main> aktif per halaman).',
            whyUsed: 'Memisahkan konten inti dari header/footer sehingga navigasi aksesibilitas langsung tahu letak area kerja utama.',
          },
          {
            code: '<form id="checkout-form" novalidate>',
            syntaxFocus: 'Elemen <form> & Atribut novalidate',
            explanation: 'Mengelompokkan input pembayaran agar menekan Enter di kolom angka otomatis memicu event submit.',
            whyUsed: 'novalidate dipakai di aplikasi React modern agar kita bisa menampilkan pesan error validasi kustom yang seragam ketimbang balon popup bawaan browser.',
          },
          {
            code: '<label for="cash-input">Uang Diterima (Rp)</label>',
            syntaxFocus: 'Atribut for (di React: htmlFor)',
            explanation: 'Mengikat teks label ke elemen <input> yang memiliki id="cash-input" persis sama.',
            whyUsed: 'Memperluas area klik: saat kasir mengklik teks label, kursor langsung masuk ke kotak input.',
          },
          {
            code: '<input id="cash-input" name="cash" type="number" min="0" required />',
            syntaxFocus: 'Atribut id, name, type, min & required',
            explanation: 'id untuk ikatan label; name adalah nama kunci saat form dikirim; type="number" memunculkan keypad angka di tablet; min="0" dan required memberi batas dasar.',
            whyUsed: 'Menggabungkan kenyamanan UX input angka dengan struktur data form standar HTML.',
          },
          {
            code: '<button type="submit">Selesaikan Pembayaran</button>',
            syntaxFocus: 'Elemen <button> Asli + type="submit"',
            explanation: 'Tombol interaktif asli yang dapat difokus dengan tombol Tab dan diaktifkan dengan Space/Enter.',
            whyUsed: 'Jauh lebih aman daripada <div onClick> karena aksesibel dan otomatis terhubung ke event onSubmit milik <form>.',
          },
        ],
      },
    },
    {
      id: 'p1-m4',
      code: '1.4',
      title: 'CSS Box Model, Cascade, Specificity, Unit & Custom Properties',
      summary:
        'Membedah hukum fisika CSS agar Anda tidak pernah lagi menebak-nebak kenapa style tidak berubah atau kenapa elemen keluar dari wadahnya.',
      estimatedMinutes: 25,
      paragraphs: [
        'CSS sering terasa "ajaib dan menyebalkan" bagi pemula hanya karena mereka belum mengenal tiga hukum dasarnya: Box Model, Cascade, dan Specificity. Pertama, Box Model: setiap elemen di halaman web adalah kotak persegi panjang dengan 4 lapisan dari dalam ke luar—Content (isi teks/gambar), Padding (ruang bernapas di dalam garis tepi), Border (garis tepi kotak), dan Margin (jarak luar menuju elemen tetangga).',
        'Secara bawaan warisan tahun 1990-an, CSS memakai box-sizing: content-box. Artinya, jika Anda mengatur width: 320px dan padding: 24px, lebar total kotak membengkak menjadi 320 + 24 + 24 = 368px! Satu baris aturan global box-sizing: border-box membalik hukum ini: width: 320px berarti lebar TOTAL termasuk padding dan border terkunci tepat di 320px.',
        'Hukum kedua & ketiga adalah Cascade dan Specificity. Jika dua aturan CSS menarget elemen yang sama (misal warna teks tombol), browser tidak melempar dadu—ia menghitung skor Specificity: Inline style (1,0,0,0) > ID selector #btn (0,1,0,0) > Class/Pseudo-class .btn:hover (0,0,1,0) > Tag selector button (0,0,0,1). Jika skornya seri, aturan yang ditulis PALING BAWAH (Cascade) yang menang. Karena itu, hindari ID selector dan !important dalam CSS; gunakan class tunggal yang konsisten dan CSS Variables (--color-primary) untuk token desain.',
      ],
      table: {
        caption: 'Tabel 1.3 — Panduan Pemilihan Unit CSS Produksi',
        headers: ['Unit', 'Sifat', 'Kapan Dipakai di Proyek Nyata'],
        rows: [
          ['px', 'Absolut (piksel CSS)', 'Garis border tipis (1px), radius sudut (6px), ikon tetap.'],
          ['rem', 'Relatif terhadap ukuran font root (<html> = 16px)', 'Ukuran font (0.875rem = 14px), padding, margin, dan lebar container agar menghormati pengaturan zoom pengguna.'],
          ['% / fr', 'Relatif terhadap induk / ruang sisa Grid', 'Lebar kolom fleksibel, layout 2 kolom, gambar responsif (max-width: 100%).'],
          ['dvh / vw', 'Relatif terhadap tinggi/lebar layar viewport', 'min-height: 100dvh untuk aplikasi layar penuh yang aman dari bilah alamat browser ponsel.'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Fondasi Token CSS & Box Model Produksi',
        language: 'css',
        caption: 'Pahami fungsi setiap selector, variabel, dan aturan reset modern.',
        lines: [
          {
            code: ':root { --navy: #0F2942; --hairline: #E5E7EB; }',
            syntaxFocus: 'Pseudo-class :root & CSS Custom Properties (--nama)',
            explanation: ':root menarget elemen <html> paling atas. Properti berawalan dua tanda hubung (--) mendefinisikan variabel warna global yang diwarisi seluruh halaman.',
            whyUsed: 'Jika warna identitas merek berubah, Anda cukup mengganti 1 baris di :root tanpa mencari ratusan kode hex di puluhan file.',
          },
          {
            code: '*, *::before, *::after { box-sizing: border-box; }',
            syntaxFocus: 'Universal Selector (*), Pseudo-elements & border-box',
            explanation: 'Menerapkan box-sizing: border-box ke seluruh elemen DOM sekaligus elemen semu ::before dan ::after.',
            whyUsed: 'Menghilangkan kejutan kalkulasi lebar kotak akibat padding dan border; standar wajib di setiap proyek web.',
          },
          {
            code: '.btn-pay { padding: 0.625rem 1.25rem; background: var(--navy); }',
            syntaxFocus: 'Class Selector (.), Shorthand Padding & Fungsi var()',
            explanation: 'padding dengan 2 nilai berarti atas-bawah 0.625rem (10px) dan kiri-kanan 1.25rem (20px). var(--navy) mengambil nilai variabel dari :root.',
            whyUsed: 'Rasio padding horizontal ~2× vertikal menciptakan proporsi tombol yang nyaman diklik dan enak dipandang.',
          },
          {
            code: '.btn-pay:focus-visible { outline: 2px solid var(--navy); outline-offset: 2px; }',
            syntaxFocus: 'Pseudo-class :focus-visible',
            explanation: 'Menampilkan cincin fokus yang jelas HANYA saat pengguna bernavigasi memakai keyboard (Tab), tanpa memunculkan garis mengganggu saat diklik mouse.',
            whyUsed: 'Syarat aksesibilitas WCAG AA agar pengguna keyboard selalu tahu tombol mana yang sedang aktif.',
          },
        ],
      },
    },
    {
      id: 'p1-m5',
      code: '1.5',
      title: 'Tata Letak Modern: Flexbox (1D), CSS Grid (2D) & Responsive Design',
      summary:
        'Menguasai dua mesin tata letak paling kuat di CSS modern untuk menyusun layar kasir desktop hingga ponsel tanpa satu pun hack float atau margin aneh.',
      estimatedMinutes: 25,
      paragraphs: [
        'Sebelum tahun 2017, menata posisi elemen di tengah secara vertikal adalah mimpi buruk. Hari ini, seluruh tata letak web modern berdiri di atas dua sistem yang saling melengkapi: Flexbox untuk 1 dimensi (mengatur deretan elemen dalam satu baris ATAU satu kolom) dan CSS Grid untuk 2 dimensi (mengatur baris dan kolom secara bersamaan dalam sebuah kisi terstruktur).',
        'Kunci memahami Flexbox adalah dua sumbu: Main Axis (sumbu utama, default horizontal/row) dikendalikan oleh justify-content (misal space-between untuk mendorong judul ke kiri dan tombol ke kanan), sedangkan Cross Axis (sumbu tegak lurus, default vertikal) dikendalikan oleh align-items (misal center agar teks dan ikon sejajar tepat di tengah vertikal). Tambahkan gap untuk jarak antar item tanpa perlu margin yang berantakan di ujung.',
        'Untuk kerangka halaman seperti TokoKarsa POS (katalog barang lebar di kiri, panel struk tetap 360px di kanan), gunakan CSS Grid. Aturan emas Grid untuk menghindari bug layar meluber ke samping: selalu tulis minmax(0, 1fr) bukan sekadar 1fr! Secara bawaan 1fr berarti minmax(auto, 1fr)—jika ada tabel panjang di dalam kolom, kolom akan menolak menyusut dan mendorong panel struk keluar layar. Dengan pendekatan Mobile-First (@media (min-width: ...)), kita susun 1 kolom rapi di ponsel lalu mekar menjadi 2 kolom di layar lebar.',
      ],
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Grid 2-Kolom Responsif + Baris Flexbox',
        language: 'css',
        caption: 'Bedah cara kerja setiap properti Grid dan Flexbox yang menopang layar kasir.',
        lines: [
          {
            code: '.pos-grid { display: grid; grid-template-columns: 1fr; gap: 1.5rem; }',
            syntaxFocus: 'Mobile-First Grid 1 Kolom & Properti gap',
            explanation: 'Secara default (layar sempit/ponsel), seluruh anak .pos-grid ditumpuk dalam 1 kolom penuh (1fr) dengan jarak 1.5rem (24px) antar bagian.',
            whyUsed: 'Pendekatan Mobile-First membuat CSS lebih ringkas dan memastikan layar kecil tampil rapi bahkan sebelum media query aktif.',
          },
          {
            code: '@media (min-width: 1024px) {',
            syntaxFocus: 'Media Query Breakpoint Desktop (1024px)',
            explanation: 'Aturan di dalam blok ini hanya aktif ketika lebar jendela browser minimal 1024 piksel (laptop/monitor kasir).',
            whyUsed: 'Memungkinkan satu kode HTML yang sama beradaptasi mulus antara tablet kasir dan monitor meja.',
          },
          {
            code: '  .pos-grid { grid-template-columns: minmax(0, 1fr) 360px; }',
            syntaxFocus: 'Fungsi minmax(0, 1fr) + Kolom Tetap 360px',
            explanation: 'Membagi layar menjadi 2 kolom: kolom kanan tepat 360px untuk struk, dan kolom kiri mengambil seluruh sisa ruang namun diizinkan menyusut hingga 0 jika isinya punya overflow-x.',
            whyUsed: 'Mencegah tabel katalog atau blok kode panjang merusak lebar halaman (anti horizontal scrollbar).',
          },
          {
            code: '.cart-row { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; }',
            syntaxFocus: 'Flexbox 1-Dimensi (align-items + justify-content)',
            explanation: 'Menjejerkan nama barang di kiri dan subtotal di kanan dalam satu baris rata tengah vertikal, dengan jarak aman minimum 12px agar teks tidak pernah bertabrakan.',
            whyUsed: 'Pola paling umum di UI web (header, baris keranjang, kartu ringkasan) yang jauh lebih bersih dari float atau position: absolute.',
          },
        ],
      },
    },
    {
      id: 'p1-m6',
      code: '1.6',
      title: 'Alur Kerja Tailwind CSS, Inspeksi DevTools & Blueprint Kasir',
      summary:
        'Memahami bagaimana Tailwind CSS memetakan utilitas langsung ke properti CSS murni serta cara memakai Chrome DevTools Elements & Computed untuk mengaudit tampilan.',
      estimatedMinutes: 25,
      paragraphs: [
        'Di ekosistem React dan Next.js modern, hampir semua tim industri memakai Tailwind CSS. Penting untuk dipahami: Tailwind BUKAN pengganti ilmu CSS—Tailwind adalah lapisan utilitas tipis yang setiap kelasnya memetakan 1-ke-1 ke properti CSS murni yang baru saja Anda pelajari! Misalnya flex items-center justify-between adalah persis display: flex; align-items: center; justify-content: space-between;, dan lg:grid-cols-[minmax(0,1fr)_360px] adalah media query 1024px yang kita bedah di Sub-Modul 1.5.',
        'Mengapa tim industri menyukai Tailwind? Karena Anda tidak perlu bolak-balik antara file komponen dan file .css terpisah, tidak takut merusak halaman lain saat mengubah satu class global (zero side-effect CSS), dan ukuran file CSS produksi sangat kecil karena compiler Tailwind hanya menyertakan class yang benar-benar dipakai di kode Anda.',
        'Terakhir, kuasai senjata harian engineer frontend: Chrome DevTools tab Elements. Klik kanan elemen mana pun → Inspect. Di panel kanan ada dua tab penting: Styles (menunjukkan aturan CSS mana yang menang dan mana yang dicoret karena kalah Specificity) dan Computed (menunjukkan diagram visual Box Model aktual dalam piksel: content, padding, border, margin). Jangan menebak bug tata letak—periksa langsung di diagram Box Model DevTools.',
      ],
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Terjemahan CSS Murni ke Kelas Tailwind Produksi',
        language: 'tsx',
        caption: 'Lihat bagaimana setiap kelas Tailwind sebenarnya adalah properti CSS standar yang sangat terukur.',
        lines: [
          {
            code: '<div className="mx-auto max-w-6xl px-6 py-8">',
            syntaxFocus: 'Container Terpusat (mx-auto, max-w-6xl, px-6, py-8)',
            explanation: 'mx-auto = margin-left/right: auto (memusatkan kotak); max-w-6xl = max-width: 72rem (1152px); px-6 = padding kiri-kanan 24px; py-8 = padding atas-bawah 32px.',
            whyUsed: 'Menjaga konten tidak terlalu melebar di monitor ultrawide sekaligus memberi ruang tepi yang lega di ponsel.',
          },
          {
            code: '  <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">',
            syntaxFocus: 'Prefix Responsif lg: & Nilai Arbitrer [...]',
            explanation: 'Default 1 kolom dengan gap 24px; mulai breakpoint lg (1024px) berubah menjadi 2 kolom kustom minmax(0,1fr) dan 360px.',
            whyUsed: 'Menulis layout responsif presisi tinggi langsung di elemen tanpa membuat file CSS baru.',
          },
          {
            code: '    <section className="min-w-0 border border-gray-200 bg-white p-5">',
            syntaxFocus: 'Kelas Penyelamat min-w-0',
            explanation: 'min-w-0 = min-width: 0px. Dipasang pada anak Grid/Flex agar teks truncate atau tabel scroll-x bisa menyusut dengan benar.',
            whyUsed: 'Trik senior engineer nomor satu untuk membasmi bug layout meluber di dalam container flex/grid.',
          },
          {
            code: '      <p className="font-mono text-sm tabular-nums text-gray-900">Rp 45.000</p>',
            syntaxFocus: 'Tipografi Angka tabular-nums',
            explanation: 'font-variant-numeric: tabular-nums membuat lebar setiap digit angka 0–9 sama persis.',
            whyUsed: 'Pada struk kasir dan tabel keuangan, ribuan dan ratusan akan selalu lurus sejajar vertikal dari atas ke bawah.',
          },
        ],
      },
      pitfalls: [
        {
          title: 'Menulis kelas Tailwind secara dinamis lewat string template (Purge Bug)',
          mistake: 'Menulis className={`bg-${color}-500`} — compiler Tailwind memindai teks mentah saat build sehingga kelas dinamis ini tidak terdeteksi dan hilang di produksi!',
          industryFix: 'Selalu tulis nama kelas Tailwind secara utuh lewat peta objek eksplisit: const styles = { ok: "bg-emerald-50 text-emerald-800", err: "bg-red-50 text-red-800" }.',
        },
      ],
    },
  ],
  challenge: {
    title: 'Lengkapi Struktur HTTP, Semantik HTML5 & Grid Kasir Produksi',
    fileName: 'pos-shell.html',
    language: 'html',
    context:
      'Isi 6 bagian kosong agar kerangka HTML semantik, Box Model, CSS Grid responsif, serta header & status code HTTP checkout memenuhi standar industri.',
    lines: [
      { lineNumber: 1, parts: [{ type: 'text', value: '<!-- 1. Struktur Semantik & Aksesibilitas Kasir -->' }] },
      { lineNumber: 2, parts: [{ type: 'text', value: '<' }, { type: 'blank', blankId: 'b1' }, { type: 'text', value: ' class="pos-layout">' }] },
      { lineNumber: 3, parts: [{ type: 'text', value: '  <section aria-label="Katalog Produk">' }] },
      { lineNumber: 4, parts: [{ type: 'text', value: '    <label for="barcode-input">Scan Barcode</label>' }] },
      { lineNumber: 5, parts: [{ type: 'text', value: '    <input id="barcode-input" type="text" required />' }] },
      { lineNumber: 6, parts: [{ type: 'text', value: '  </section>' }] },
      { lineNumber: 7, parts: [{ type: 'text', value: '  <' }, { type: 'blank', blankId: 'b2' }, { type: 'text', value: ' aria-label="Panel Struk">' }] },
      { lineNumber: 8, parts: [{ type: 'text', value: '    <button type="submit">Bayar Sekarang</button>' }] },
      { lineNumber: 9, parts: [{ type: 'text', value: '  </aside>' }] },
      { lineNumber: 10, parts: [{ type: 'text', value: '</main>' }] },
      { lineNumber: 11, parts: [{ type: 'text', value: '' }] },
      { lineNumber: 12, parts: [{ type: 'text', value: '/* 2. CSS Box Model & Grid 2 Kolom */' }] },
      { lineNumber: 13, parts: [{ type: 'text', value: '* { box-sizing: ' }, { type: 'blank', blankId: 'b3' }, { type: 'text', value: '; }' }] },
      { lineNumber: 14, parts: [{ type: 'text', value: '.pos-layout { display: ' }, { type: 'blank', blankId: 'b4' }, { type: 'text', value: '; grid-template-columns: minmax(0, 1fr) 360px; }' }] },
      { lineNumber: 15, parts: [{ type: 'text', value: '' }] },
      { lineNumber: 16, parts: [{ type: 'text', value: '// 3. Header Wajib Saat Mengirim JSON Checkout' }] },
      { lineNumber: 17, parts: [{ type: 'text', value: 'POST /api/orders HTTP/1.1' }] },
      { lineNumber: 18, parts: [{ type: 'text', value: 'Content-Type: ' }, { type: 'blank', blankId: 'b5' }] },
      { lineNumber: 19, parts: [{ type: 'text', value: '// Status Code Saat Nota Baru Berhasil Dibuat:' }] },
      { lineNumber: 20, parts: [{ type: 'text', value: 'HTTP/1.1 ' }, { type: 'blank', blankId: 'b6' }, { type: 'text', value: ' Created' }] },
    ],
    blanks: {
      b1: { id: 'b1', placeholder: 'tag utama', acceptedAnswers: ['main'], hint: 'Tag HTML5 semantik untuk area kerja inti (ditutup </main> di baris 10).', widthCh: 8 },
      b2: { id: 'b2', placeholder: 'panel samping', acceptedAnswers: ['aside'], hint: 'Tag semantik untuk panel samping/struk (ditutup </aside> di baris 9).', widthCh: 8 },
      b3: { id: 'b3', placeholder: 'box-sizing', acceptedAnswers: ['border-box'], hint: 'Nilai agar padding dan border tidak menambah lebar elemen.', widthCh: 12 },
      b4: { id: 'b4', placeholder: 'layout 2D', acceptedAnswers: ['grid'], hint: 'Nilai display untuk mengaktifkan grid-template-columns.', widthCh: 8 },
      b5: { id: 'b5', placeholder: 'mime type', acceptedAnswers: ['application/json'], hint: 'MIME type standar untuk muatan JSON.', widthCh: 18 },
      b6: { id: 'b6', placeholder: 'kode', acceptedAnswers: ['201'], hint: 'Status code 2xx khusus resource baru berhasil dibuat.', widthCh: 6 },
    },
    expectedOutput: [
      '[DOM] Struktur semantik valid: <main> -> <section> + <aside>',
      '[CSS] box-sizing: border-box aktif | Grid 2 kolom stabil (minmax(0, 1fr) 360px)',
      '[HTTP] POST /api/orders (application/json) -> 201 Created',
    ],
  },
  scratchMission: {
    title: 'Bangun Kerangka Layar Kasir TokoKarsa POS dari Nol',
    milestoneName: 'Milestone 01 · Kerangka HTML5 Semantik & CSS Responsif',
    scenario:
      'Ikuti 4 langkah terarah di sebelah kiri untuk menulis sendiri dokumen HTML & CSS layar kasir TokoKarsa POS yang semantik, aksesibel keyboard, dan responsif di desktop maupun ponsel.',
    fileName: 'tokokarsa-pos.html',
    requirements: [
      'Aktifkan box-sizing: border-box secara global.',
      'Susun CSS Grid 2 kolom (.pos-workspace) dengan @media query 1 kolom untuk layar sempit serta Flexbox untuk baris item.',
      'Tulis struktur semantik lengkap: <header>, <main>, <section> untuk katalog, dan <aside> untuk struk.',
      'Tambahkan <form> pembayaran dengan <label for="..."> terhubung ke <input> dan <button type="submit">.',
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Pasang Reset Box Model Global',
        instruction: 'Di dalam tag <style>, kunci perhitungan ukuran kotak agar padding dan border tidak membuat elemen melebar keluar kolom.',
        whyItMatters: 'Tanpa border-box, panel struk 360px dengan padding 24px akan membengkak menjadi 408px dan merusak layout.',
        syntaxTip: '*, *::before, *::after { box-sizing: border-box; }',
        ruleIds: ['r4'],
      },
      {
        stepNumber: 2,
        title: 'Susun Grid 2-Kolom, Flexbox & Media Query',
        instruction: 'Buat class layout dengan display: grid + grid-template-columns, class baris dengan display: flex, dan tambahkan blok @media agar turun jadi 1 kolom di layar kecil.',
        whyItMatters: 'Grid menangani kerangka 2D (katalog vs struk), sedangkan Flexbox menjejerkan teks kiri–kanan di dalam setiap baris.',
        syntaxTip: '.pos-workspace { display: grid; grid-template-columns: minmax(0, 1fr) 360px; } dan @media (max-width: 900px) { ... }',
        ruleIds: ['r5', 'r6', 'r7'],
      },
      {
        stepNumber: 3,
        title: 'Bangun Kerangka Landmark Semantik',
        instruction: 'Tulis <header> di atas, lalu <main> yang berisi <section> (katalog barang) dan <aside> (panel struk kasir).',
        whyItMatters: 'Struktur landmark semantik jauh lebih mudah dibaca tim, ramah aksesibilitas, dan tidak membingungkan seperti tumpukan <div>.',
        syntaxTip: '<header>...</header> <main class="pos-workspace"><section>...</section><aside>...</aside></main>',
        ruleIds: ['r1', 'r2'],
      },
      {
        stepNumber: 4,
        title: 'Tambahkan Form Pembayaran Aksesibel',
        instruction: 'Di dalam <aside>, tambahkan <form> berisi <label> yang terhubung ke <input> uang tunai serta <button type="submit">.',
        whyItMatters: 'Memungkinkan kasir langsung menekan Enter dari keyboard untuk menyelesaikan pembayaran.',
        syntaxTip: '<form><label for="bayar">Uang</label><input id="bayar" type="number" /><button type="submit">Bayar</button></form>',
        ruleIds: ['r3'],
      },
    ],
    starterCode: `<!-- Milestone 01: Kerangka Layar Kasir TokoKarsa POS -->
<style>
  /* Langkah 1 & 2: Tulis border-box, Grid, Flexbox, dan @media di sini */
</style>

<!-- Langkah 3 & 4: Tulis <header>, <main>, <section>, <aside>, dan <form> di sini -->
`,
    solutionCode: `<style>
  *, *::before, *::after {
    box-sizing: border-box;
  }

  .pos-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 24px;
    border-bottom: 1px solid #e5e7eb;
  }

  .pos-workspace {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 360px;
    gap: 24px;
    padding: 24px;
  }

  .cart-item {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
  }

  @media (max-width: 900px) {
    .pos-workspace {
      grid-template-columns: 1fr;
    }
  }
</style>

<header class="pos-header">
  <h1>TokoKarsa POS</h1>
  <span>Kasir: Shift Pagi</span>
</header>

<main class="pos-workspace">
  <section aria-label="Katalog Produk">
    <h2>Katalog Barang</h2>
    <article>
      <h3>Kopi Arabika 250g</h3>
      <p>Rp 45.000 · Stok: 12</p>
      <button type="button">Tambah ke Keranjang</button>
    </article>
  </section>

  <aside aria-label="Keranjang Belanja">
    <h2>Struk Sementara</h2>
    <div class="cart-item">
      <span>Kopi Arabika x1</span>
      <strong>Rp 45.000</strong>
    </div>
    <form>
      <label for="bayar-tunai">Uang Diterima</label>
      <input id="bayar-tunai" type="number" required />
      <button type="submit">Proses Pembayaran</button>
    </form>
  </aside>
</main>`,
    rules: [
      { id: 'r1', label: 'Struktur semantik <header> dan <main>', anyPatterns: ['<header', '<main'] },
      { id: 'r2', label: 'Pemisahan katalog (<section>) & struk (<aside>)', anyPatterns: ['<section', '<aside'] },
      { id: 'r3', label: 'Form aksesibel dengan <label> & <button', anyPatterns: ['<form', '<label', '<button'] },
      { id: 'r4', label: 'Global box-sizing: border-box', anyPatterns: ['border-box'] },
      { id: 'r5', label: 'Tata letak CSS Grid (display: grid)', anyPatterns: ['display: grid', 'display:grid'] },
      { id: 'r6', label: 'Tata letak Flexbox (display: flex)', anyPatterns: ['display: flex', 'display:flex'] },
      { id: 'r7', label: 'Responsivitas layar sempit lewat @media', anyPatterns: ['@media'] },
    ],
    expectedOutput: [
      '[AUDIT HTML] Hierarki semantik lulus: header -> main -> (section + aside) -> form',
      '[AUDIT CSS] border-box aktif | Grid 2-kolom + Flexbox + @media query terverifikasi',
      '[MILESTONE 01] Kerangka layar TokoKarsa POS siap dihubungkan ke logika JavaScript.',
    ],
  },
  quiz: [
    {
      id: 'p1-q1',
      question:
        'Kasir menekan "Bayar", tetapi stok barang sudah habis di server. HTTP status code mana yang paling jujur dan standar industri?',
      options: [
        '200 OK dengan body { success: false }',
        '409 Conflict (atau 422 Unprocessable Entity) dengan pesan bisnis jelas',
        '404 Not Found karena stoknya nol',
        '500 Internal Server Error karena transaksi gagal',
      ],
      correctIndex: 1,
      explanation:
        '409 Conflict menyatakan permintaan valid secara format tetapi bertabrakan dengan state data terkini (stok habis). 500 khusus crash/bug server.',
    },
    {
      id: 'p1-q2',
      question:
        'Apa perbedaan tegas antara HTTP 401 Unauthorized dan 403 Forbidden?',
      options: [
        '401 error database, 403 error jaringan',
        '401 berarti identitas belum terverifikasi (belum login/token habis); 403 berarti sudah login tapi perannya tidak diizinkan',
        '401 khusus GET, 403 khusus POST',
        'Keduanya identik dan bebas ditukar',
      ],
      correctIndex: 1,
      explanation:
        '401 = "Siapa kamu? Login dulu." 403 = "Aku tahu kamu Kasir, tapi laporan profit hanya untuk Owner."',
    },
    {
      id: 'p1-q3',
      question:
        'Bagian manakah dari URL `https://pos.tokokarsa.id/products?q=kopi#ringkasan` yang TIDAK PERNAH dikirim browser ke server backend?',
      options: [
        'Path /products',
        'Query string ?q=kopi',
        'Fragment #ringkasan',
        'Host pos.tokokarsa.id',
      ],
      correctIndex: 2,
      explanation:
        'Fragment (#ringkasan) hanya diproses di sisi browser untuk lompat ke elemen atau routing client, tidak pernah masuk dalam HTTP Request ke server.',
    },
    {
      id: 'p1-q4',
      question:
        'Mengapa kita selalu menaruh `box-sizing: border-box` secara global pada proyek web produksi?',
      options: [
        'Agar animasi berjalan di GPU',
        'Agar width dan height sudah mencakup padding dan border sehingga ukuran elemen tidak membengkak',
        'Agar semua elemen otomatis menjadi Flexbox',
        'Agar font berubah menjadi monospace',
      ],
      correctIndex: 1,
      explanation:
        'Dengan border-box, kotak width: 360px + padding: 24px tetap tepat 360px lebarnya, tidak melebar menjadi 408px.',
    },
    {
      id: 'p1-q5',
      question:
        'Mengapa `grid-template-columns: minmax(0, 1fr) 360px` jauh lebih aman daripada `1fr 360px`?',
      options: [
        'Karena 1fr tidak didukung Chrome',
        'Karena default 1fr adalah minmax(auto, 1fr), sehingga konten lebar seperti tabel/kode bisa mendorong kolom melebihi viewport',
        'Karena minmax membuat warna teks lebih tajam',
        'Karena 360px berubah menjadi persen',
      ],
      correctIndex: 1,
      explanation:
        'minmax(0, 1fr) mengizinkan track menyusut di bawah ukuran konten intrinsiknya sehingga overflow-x di dalam kolom bekerja dengan benar.',
    },
    {
      id: 'p1-q6',
      question:
        'Sebuah tombol berada di dalam `<form>` tanpa atribut `type` (`<button>Hapus Item</button>`). Apa perilaku bawaan browser saat diklik?',
      options: [
        'Tidak melakukan apa-apa',
        'Dianggap type="submit" sehingga memicu pengiriman form dan bisa me-refresh halaman',
        'Otomatis menghapus elemen induknya',
        'Membuka tab baru',
      ],
      correctIndex: 1,
      explanation:
        'Di dalam <form>, default atribut type untuk <button> adalah "submit". Selalu tulis type="button" secara eksplisit untuk tombol non-submit.',
    },
    {
      id: 'p1-q7',
      question:
        'Mengapa menulis kelas Tailwind dinamis seperti `className={\`bg-\${status}-500\`}` sering gagal tampil di hasil build produksi?',
      options: [
        'Karena JavaScript tidak mendukung backtick',
        'Karena compiler Tailwind memindai string nama kelas utuh secara statis saat build; nama kelas yang dirakit saat runtime tidak ikut dibundel',
        'Karena browser memblokir warna 500',
        'Karena React melarang template literal',
      ],
      correctIndex: 1,
      explanation:
        'Selalu tulis string kelas Tailwind secara lengkap melalui peta kondisi/objek agar compiler menyertakan CSS-nya dalam bundle produksi.',
    },
    {
      id: 'p1-q8',
      question:
        'Dalam urutan CSS Specificity, selector manakah yang memiliki bobot PALING TINGGI (mengalahkan yang lain)?',
      options: [
        'button (tag selector)',
        '.btn-primary (class selector)',
        '#checkout-submit (ID selector)',
        'Semua sama kuat, tergantung urutan alfabet',
      ],
      correctIndex: 2,
      explanation:
        'ID selector (#checkout-submit) bernilai (0,1,0,0), mengalahkan class (0,0,1,0) dan tag (0,0,0,1). Karena sulit ditimpa, praktik terbaik menghindari styling berbasis ID.',
    },
  ],
};
