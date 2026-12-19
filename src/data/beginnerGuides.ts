import type { BeginnerSubmoduleGuide } from '../types';

export const BEGINNER_SUBMODULE_GUIDES: Record<string, BeginnerSubmoduleGuide> = {
  // ============================================================================
  // FASE 00 — PERSIAPAN DAPUR LOKAL & FONDASI BROWSER
  // ============================================================================
  'p0-m1': {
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
  'p0-m2': {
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
  'p0-m3': {
    plainExplanation:
      'Karena kita memisahkan ruang tampilan kasir (React di pintu nomor 3000) dan ruang dapur server (Express di pintu nomor 4000), browser otomatis curiga saat tampilan pintu 3000 mencoba meminta data ke pintu 4000. Fitur satpam bawaan browser ini bernama CORS. Di sini kita belajar cara memberi "surat izin resmi" di sisi server Express serta memasang jalur terowongan (Vite Proxy) supaya keduanya bisa mengobrol lancar tanpa pesan merah di browser.',
    reassurance:
      'Jika suatu hari Anda melihat tulisan merah "Blocked by CORS policy" di browser, jangan panik dan jangan merasa kode tampilan Anda rusak. Itu hampir selalu berarti server belakang Anda lupa memberi izin port, atau server belakangnya belum dinyalakan.',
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
  'p0-m4': {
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
  'p0-m5': {
    plainExplanation:
      'Sebelum memakai kerangka modern seperti React, kita wajib kenal dulu bagaimana browser membaca halaman web aslinya. Browser mengubah tag HTML (<form>, <input>, <button>) menjadi struktur pohon hidup di memori bernama DOM. Di sub-bab ini kita belajar bagaimana browser menangkap ketukan tombol keyboard atau alat pemindai barcode USB, serta kenapa halaman web suka me-refresh sendiri saat tombol Enter ditekan di dalam formulir.',
    reassurance:
      'Alat scanner barcode kasir sungguhan di minimarket ternyata tidak butuh ilmu sihir: begitu ditembakkan ke kemasan barang, alat itu cuma mengetik huruf kode barang super cepat lalu menekan tombol Enter, persis seperti keyboard biasa!',
    glossary: [
      {
        term: 'DOM (Document Object Model)',
        plainMeaning:
          'Pohon objek hidup di dalam memori browser yang mewakili setiap kotak, tulisan, dan tombol HTML di layar.',
      },
      {
        term: 'Browser Event',
        plainMeaning:
          'Sinyal kejadian di layar ketika pengguna melakukan sesuatu, misalnya klik mouse (click), mengetik (keydown), atau mengirim form (submit).',
      },
      {
        term: 'event.preventDefault()',
        plainMeaning:
          'Perintah penting untuk menahan kebiasaan kuno browser yang suka me-refresh seluruh layar saat formulir dikirim, agar isi keranjang belanja tidak hilang.',
      },
      {
        term: 'Event Bubbling',
        plainMeaning:
          'Sifat klik yang merambat naik dari tombol kecil di dalam ke kotak pembungkus di luarnya, seperti gelembung air naik ke permukaan.',
      },
    ],
  },
  'p0-m6': {
    plainExplanation:
      'Aplikasi web utuh bukanlah satu program tunggal, melainkan tiga mesin yang harus menyala bersamaan seperti orkestra: gudang PostgreSQL di port 5432, dapur Express di port 4000, dan layar kasir Vite di port 3000. Di penutup Fase 00 ini kita berlatih menyalakan ketiganya di tab terminal terpisah, memahami kenapa terminal yang menyalakan server sengaja "terkunci" berjaga, dan cara membaca pesan error tanpa panik.',
    reassurance:
      'Saat Anda mengetik npm run dev lalu kursor terminal berhenti berkedip di bawah tulisan "ready in 250 ms" atau "listening on 4000", itu BUKAN hang atau macet! Artinya server sedang aktif berjaga. Jangan tekan Ctrl+C kecuali ingin mematikan server; cukup klik ikon "+" di panel terminal editor untuk membuka tab terminal kedua dan ketiga.',
    glossary: [
      {
        term: 'Proses Latar / Dev Server',
        plainMeaning:
          'Program yang terus menyala menunggu permintaan masuk. Selama ia hidup, tab terminal tempat ia dinyalakan tidak bisa dipakai mengetik perintah lain.',
      },
      {
        term: 'Browser DevTools (F12)',
        plainMeaning:
          'Ruang rontgen bawaan Chrome/Edge (buka dengan tombol F12) untuk mengintip error JavaScript di tab Console dan lalu lintas data di tab Network.',
      },
      {
        term: 'ECONNREFUSED',
        plainMeaning:
          'Singkatan dari Connection Refused (pintu ditolak): artinya Anda mencoba menghubungi nomor port yang mesin servernya belum dinyalakan.',
      },
      {
        term: 'EADDRINUSE',
        plainMeaning:
          'Singkatan dari Address Already in Use: artinya nomor port tersebut sudah dipakai oleh tab terminal lain yang masih menyala.',
      },
    ],
  },

  // ============================================================================
  // FASE 01 — PROTOKOL WEB, HTML SEMANTIK & ARSITEKTUR CSS MODERN
  // ============================================================================
  'p1-m1': {
    plainExplanation:
      'Apa yang sebenarnya terjadi dalam sepersekian detik sejak kasir mengetik alamat website sampai layar aplikasi terbuka? Browser harus mencari nomor alamat IP server di buku telepon internet (DNS), mengetuk pintu sambungan kabel virtual (TCP), lalu memasang gembok sandi rahasia (TLS/HTTPS) supaya data harga dan password tidak bisa disadap orang di jaringan Wi-Fi yang sama.',
    reassurance:
      'Anda tidak perlu menghafal rumus matematika enkripsi jaringan. Yang penting Anda paham urutan besarnya: cari alamat dulu (DNS) -> sambung jalur telepon (TCP) -> pasang gembok pengaman (HTTPS) -> baru kirim surat permintaan data (HTTP).',
    glossary: [
      {
        term: 'Client vs Server',
        plainMeaning:
          'Client adalah pihak peminta layanan (browser di laptop kasir), sedangkan Server adalah mesin pelayan yang menyiapkan data dan memvalidasi aturan.',
      },
      {
        term: 'DNS (Domain Name System)',
        plainMeaning:
          'Buku kontak internet yang menerjemahkan nama manusia (tokokarsa.id) menjadi nomor alamat komputer (misal 203.0.113.10).',
      },
      {
        term: 'TCP Handshake',
        plainMeaning:
          'Salam pembuka 3 langkah antara browser dan server untuk memastikan jalur kabel internet tersambung utuh sebelum mengirim data.',
      },
      {
        term: 'TLS / HTTPS',
        plainMeaning:
          'Gembok pengacak pesan di jalur internet agar isi paket data tidak bisa diintip oleh penyedia Wi-Fi publik atau peretas.',
      },
    ],
  },
  'p1-m2': {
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
  'p1-m3': {
    plainExplanation:
      'HTML bukan sekadar menumpuk kotak <div> tanpa makna. HTML5 menyediakan tag bermakna (Semantik) seperti <header> untuk kepala halaman, <main> untuk area utama, <button> untuk tombol aksi, dan <label> untuk keterangan kotak isian. Memakai tag yang tepat membuat aplikasi kasir langsung ramah keyboard (bisa pindah kotak dengan tombol Tab) dan mudah diakses.',
    reassurance:
      'Saat di Lab Fase 01 nanti kita menulis tag HTML di dalam file berekstensi .tsx (komponen React), jangan bingung jika atribut class ditulis menjadi className. Itu aturan kecil React yang akan kita kupas lengkap di Fase 03, tapi cara kerja tag HTML dan CSS-nya 100% sama.',
    glossary: [
      {
        term: 'HTML Semantik',
        plainMeaning:
          'Penggunaan nama tag HTML sesuai arti aslinya (<nav>, <main>, <aside>, <button>) alih-alih memakai <div> untuk segalanya.',
      },
      {
        term: 'Atribut label htmlFor / for',
        plainMeaning:
          'Pengait antara tulisan keterangan dengan kotak <input>, sehingga saat tulisannya diklik, kursor otomatis masuk ke kotak input.',
      },
      {
        term: 'Focus Ring',
        plainMeaning:
          'Garis tepi berwarna yang muncul saat pengguna berpindah tombol menggunakan tombol Tab di keyboard.',
      },
      {
        term: 'aria-live',
        plainMeaning:
          'Penanda aksesibilitas agar pengumuman penting (seperti perubahan total tagihan atau pesan gagal) langsung disadari teknologi pembaca layar.',
      },
    ],
  },
  'p1-m4': {
    plainExplanation:
      'Di mata CSS, setiap elemen di layar web sebenarnya adalah sebuah kotak persegi panjang berlapis empat (Box Model): Isi terdalam (Content), Bantalan dalam (Padding), Garis tepi (Border), dan Jarak luar antar-kotak (Margin). Kita juga mengenal Variabel CSS (--color-surface) yang memungkinkan seluruh warna aplikasi diganti dari satu tempat terpusat.',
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
          'Aturan wajib CSS modern agar ukuran lebar kotak sudah menghitung padding dan garis tepi, sehingga kotak tidak meluber pecah.',
      },
      {
        term: 'Specificity (Prioritas CSS)',
        plainMeaning:
          'Sistem skor penentu aturan warna mana yang menang kalau satu tombol terkena dua aturan CSS yang saling bertabrakan.',
      },
      {
        term: 'CSS Custom Properties (--variabel)',
        plainMeaning:
          'Variabel penyimpan kode warna atau ukuran terpusat di CSS supaya tema terang/gelap bisa diubah tanpa mengedit ratusan baris.',
      },
    ],
  },
  'p1-m5': {
    plainExplanation:
      'Untuk menyusun layar aplikasi kasir profesional (katalog produk berjajar rapi di kiri, kertas struk belanja terkunci di kanan), CSS modern punya dua senjata utama: Flexbox untuk menyusun barang satu baris/satu kolom lurus (1 dimensi), dan CSS Grid untuk membagi ruangan besar menjadi baris sekaligus kolom (2 dimensi) yang otomatis menyesuaikan ukuran layar tablet maupun monitor lebar.',
    reassurance:
      'Kapan pakai Flex, kapan pakai Grid? Aturan praktisnya sangat mudah: kalau cuma merapikan deretan tombol atau ikon sebaris dengan teks, pakai Flexbox. Kalau membagi blok halaman besar atau membuat daftar kartu produk beberapa kolom, pakai CSS Grid!',
    glossary: [
      {
        term: 'Flexbox (1 Dimensi)',
        plainMeaning:
          'Mode susun berbaris searah (mendatar saja atau menurun saja), sangat cocok untuk bilah navigasi atas atau baris harga di struk.',
      },
      {
        term: 'CSS Grid (2 Dimensi)',
        plainMeaning:
          'Mode petak keramik berbaris-dan-berkolom untuk membagi tata letak halaman utama dan katalog produk secara presisi.',
      },
      {
        term: 'Responsive Breakpoint',
        plainMeaning:
          'Titik batas lebar layar (misal layar HP vs layar laptop lg:) di mana susunan kolom otomatis berubah agar tetap nyaman dibaca.',
      },
      {
        term: 'gap',
        plainMeaning:
          'Pengatur jarak sela seragam antar-kotak di dalam Flex atau Grid tanpa perlu pusing menghitung margin kanan-kiri satu per satu.',
      },
    ],
  },
  'p1-m6': {
    plainExplanation:
      'Daripada bolak-balik berpindah antara file HTML dan file .css terpisah sambil memikirkan nama class baru terus-menerus, industri modern banyak memakai Tailwind CSS. Tailwind menyediakan kelas-kelas kecil siap rangkai langsung di elemen (seperti flex, gap-4, p-4, rounded-xl) sehingga kita bisa merakit kerangka visual kasir TokoKarsa POS dengan cepat dan konsisten.',
    reassurance:
      'Jangan berusaha menghafal semua kelas Tailwind di kepala! Bahkan engineer senior pun hanya memakai ~25 kelas harian yang itu-itu saja (p-4, flex, items-center, justify-between, grid, gap-4, text-sm, font-semibold, rounded-lg, border). Sisanya tinggal lihat pola.',
    glossary: [
      {
        term: 'Utility-First CSS (Tailwind)',
        plainMeaning:
          'Gaya mendesain tampilan dengan merangkai kelas-kelas fungsi kecil langsung pada elemen HTML/JSX.',
      },
      {
        term: 'tabular-nums',
        plainMeaning:
          'Pengaturan huruf angka agar lebar angka 1 sama persis dengan angka 8, sehingga deretan nominal Rupiah di struk kasir lurus sejajar ke bawah.',
      },
      {
        term: 'Layout Shift',
        plainMeaning:
          'Gejala tombol atau teks bergeser loncat-loncat saat angka bertambah panjang—dicegah dengan lebar kolom tetap dan tabular-nums.',
      },
    ],
  },

  // ============================================================================
  // FASE 02 — JAVASCRIPT MODERN, ASINKRONI & TYPESCRIPT KETAT
  // ============================================================================
  'p2-m1': {
    plainExplanation:
      'Sekarang kita menghidupkan otak logika aplikasi dengan JavaScript & TypeScript. Di sub-bab pertama ini kita belajar cara komputer menyimpan data di ingatan (variabel const dan let), serta perbedaan krusial antara menyalin nilai sederhana (angka/teks) versus menyalin benda kompleks (objek/daftar keranjang) yang sering membuat data berubah tanpa sengaja.',
    reassurance:
      'Biasakan selalu memakai const setiap kali membuat variabel baru. Barulah kalau variabel itu memang angka penghitung yang nilainya harus ditimpa ulang, ganti menjadi let. Anda tidak pernah lagi membutuhkan kata kunci kuno var.',
    glossary: [
      {
        term: 'const vs let',
        plainMeaning:
          'const mengunci label variabel agar tidak bisa diarahkan ke benda lain; let mengizinkan label variabel diganti isinya nanti.',
      },
      {
        term: 'Tipe Primitif vs Referensi',
        plainMeaning:
          'Angka & teks (primitif) disalin utuh nilainya; sedangkan Objek & Array (referensi) cuma menyalin "alamat lokasinya" sehingga kalau diubah langsung, aslinya ikut berubah.',
      },
      {
        term: 'Scope (Ruang Lingkup)',
        plainMeaning:
          'Batas kurung kurawal { ... } tempat sebuah variabel dikenal. Variabel di dalam kamar tidak bisa diintip dari luar kamar.',
      },
      {
        term: 'Closure',
        plainMeaning:
          'Kemampuan sebuah fungsi dalam mengingat variabel dari fungsi induk tempat ia dilahirkan, walaupun fungsi induknya sudah selesai jalan.',
      },
    ],
  },
  'p2-m2': {
    plainExplanation:
      'Kode JavaScript modern punya banyak singkatan elegan (ES6+) yang pasti Anda temui setiap hari di proyek nyata maupun kode React: fungsi panah (=>), membongkar isi objek cepat (Destructuring), menyalin objek bersih dengan titik tiga (...Spread), serta pengaman tanda tanya (?.) agar layar aplikasi tidak mendadak mati putih saat suatu data bernilai kosong.',
    reassurance:
      'Jangan terintimidasi simbol tanda tanya ganda (??) atau titik tiga (...). Semuanya diciptakan justru untuk meringkas kode if-else yang tadinya panjang 8 baris menjadi 1 baris yang jauh lebih aman dibaca.',
    glossary: [
      {
        term: 'Arrow Function ( => )',
        plainMeaning:
          'Cara ringkas menulis fungsi di JavaScript modern, misalnya (harga, qty) => harga * qty.',
      },
      {
        term: 'Destructuring',
        plainMeaning:
          'Mengambil properti langsung dari dalam objek memakai kurung kurawal, misal const { sku, price } = product.',
      },
      {
        term: 'Spread Operator ( ... )',
        plainMeaning:
          'Menyalin seluruh isi daftar/objek lama ke dalam wadah baru supaya data lama tidak rusak termutasi.',
      },
      {
        term: 'Optional Chaining (?.) & Nullish Coalescing (??)',
        plainMeaning:
          '?. berhenti aman tanpa crash kalau data kosong; ?? memberi nilai cadangan khusus saat nilai kiri benar-benar kosong (null/undefined).',
      },
    ],
  },
  'p2-m3': {
    plainExplanation:
      'Hampir seluruh pekerjaan aplikasi kasir adalah mengolah daftar barang (Array): mengubah daftar produk menjadi kartu tampilan (.map), menyaring barang sesuai kata pencarian (.filter), mencari satu barang berdasarkan SKU (.find), dan menjumlahkan total tagihan Rupiah (.reduce) — semuanya dilakukan TANPA merusak daftar aslinya (Imutabel).',
    reassurance:
      'Empat jurus Array ini (.map, .filter, .find, .reduce) adalah modal paling berharga sebelum masuk React di Fase 03. Kalau Anda paham bahwa keempatnya menghasilkan data baru tanpa mengacak-acak array lama, Anda sudah menguasai separuh logika React!',
    glossary: [
      {
        term: 'Immutability (Imutabel)',
        plainMeaning:
          'Disiplin pantang mengubah isi array/objek lama secara langsung—selalu buat salinan baru yang sudah diperbarui.',
      },
      {
        term: 'Array.map()',
        plainMeaning:
          'Mengubah setiap isi daftar menjadi bentuk baru satu-lawan-satu (10 data barang masuk -> 10 baris tampilan keluar).',
      },
      {
        term: 'Array.filter() & Array.find()',
        plainMeaning:
          'filter menyaring semua barang yang lolos syarat menjadi daftar baru; find mengambil satu barang pertama yang cocok saja.',
      },
      {
        term: 'Array.reduce()',
        plainMeaning:
          'Menggulung seluruh daftar barang menjadi satu angka kesimpulan akhir, misalnya menjumlahkan subtotal seluruh isi keranjang.',
      },
    ],
  },
  'p2-m4': {
    plainExplanation:
      'Otak JavaScript sebenarnya cuma punya SATU tangan pekerja utama (Single-Threaded). Lalu kenapa saat aplikasi sedang menunggu jawaban server internet selama 2 detik, layar kasir tidak ikut membeku macet? Rahasianya adalah mekanisme Event Loop dan Promise ("surat janji" bahwa hasil dari internet akan diantar kembali begitu siap).',
    reassurance:
      'Bayangkan kasir kopi: setelah mencatat pesanan pelanggan A, kasir menyerahkan kertas pesanan ke barista belakang (Web API) dan memberi nomor antrean (Promise), sehingga kasir langsung bebas melayani pelanggan B tanpa bengong menunggu kopi matang!',
    glossary: [
      {
        term: 'Single-Threaded (Call Stack)',
        plainMeaning:
          'JavaScript mengeksekusi kode baris demi baris di satu meja kerja utama dalam satu waktu.',
      },
      {
        term: 'Asynchronous (Asinkron)',
        plainMeaning:
          'Tugas yang butuh waktu tunggu (seperti panggil API atau query database) sehingga didelegasikan ke latar belakang agar layar tidak macet.',
      },
      {
        term: 'Promise',
        plainMeaning:
          'Objek tanda terima tugas masa depan yang punya 3 status: sedang jalan (Pending), berhasil (Fulfilled), atau gagal (Rejected).',
      },
      {
        term: 'Event Loop',
        plainMeaning:
          'Pengatur lalu lintas yang memasukkan hasil Promise yang sudah selesai kembali ke meja kerja utama saat meja sedang lowong.',
      },
    ],
  },
  'p2-m5': {
    plainExplanation:
      'Inilah jawaban atas kata kunci async dan await yang sempat Anda lihat sekilas di Fase 00! async/await adalah cara modern menulis kode Promise agar terbaca rapi dari atas ke bawah seperti langkah resep biasa. Kita memakainya bersama fungsi fetch() untuk mengambil data dari server Express, lengkap dengan jaring pengaman try/catch agar error internet tertangkap rapi.',
    reassurance:
      'Satu jebakan unik fungsi fetch() bawaan browser: kalau server membalas error 404 atau 500, fetch() TIDAK otomatis lompat ke blok catch! Kita wajib selalu memeriksa if (!res.ok) secara manual sebelum membuka datanya.',
    glossary: [
      {
        term: 'async & await',
        plainMeaning:
          'Pasangan kata kunci: async menandai fungsi yang punya tugas tunggu, sedangkan await menyuruh baris itu menunggu sampai Promise selesai.',
      },
      {
        term: 'fetch()',
        plainMeaning:
          'Fungsi resmi bawaan browser dan Node.js modern untuk mengirim surat permintaan HTTP ke alamat API server.',
      },
      {
        term: 'res.ok',
        plainMeaning:
          'Penanda bernilai true hanya jika kode balasan server sukses (200–299). Wajib dicek agar balasan gagal 400/500 tidak dianggap sukses.',
      },
      {
        term: 'try / catch / finally',
        plainMeaning:
          'Blok jaring pengaman: jalankan tugas di try, tangkap pesan gagal di catch, dan matikan animasi loading di finally.',
      },
    ],
  },
  'p2-m6': {
    plainExplanation:
      'Di JavaScript biasa, salah ketik product.prize (padahal harusnya product.price) baru ketahuan meledak saat aplikasi dipakai pelanggan. TypeScript menambahkan "pemeriksa ejaan dan bentuk data otomatis" saat Anda masih mengetik di editor! Di sini kita belajar membuat kontrak bentuk data (interface), pilihan status terbatas (Union Type), dan wadah fleksibel aman bernama Generics (<T>).',
    reassurance:
      'Anggap garis keriting merah dari TypeScript di editor bukan sebagai musuh yang cerewet, melainkan asisten pribadi yang menyelamatkan Anda dari bug memalukan sebelum kode sempat dijalankan. Dan ingat aturan emas kita: pantang memakai tipe any karena any mematikan asisten penyelamat tersebut!',
    glossary: [
      {
        term: 'Interface / Type Alias',
        plainMeaning:
          'Cetakan kontrak bentuk objek—misalnya mewajibkan setiap Product harus punya id angka, sku teks, dan price angka.',
      },
      {
        term: 'Union Type ( "IDLE" | "LOADING" | "ERROR" )',
        plainMeaning:
          'Membatasi isi variabel agar hanya boleh bernilai salah satu dari daftar pilihan resmi, menolak salah ketik.',
      },
      {
        term: 'Type Narrowing',
        plainMeaning:
          'Mengecek jenis data terlebih dulu (misal dengan if) supaya TypeScript yakin 100% data tersebut aman dipakai.',
      },
      {
        term: 'Generics ( <T> )',
        plainMeaning:
          'Cetakan fungsi luwes dengan "lubang label tipe" <T>, misalnya fungsi pembungkus fetchJson<Product[]>() yang otomatis tahu hasil kembaliannya berupa daftar produk.',
      },
    ],
  },

  // ============================================================================
  // FASE 03 — REKAYASA FRONTEND REACT & ARSITEKTUR STATE
  // ============================================================================
  'p3-m1': {
    plainExplanation:
      'Kalau memakai DOM manual (Fase 00.5), setiap kali 1 barang masuk keranjang kita harus repot mencari dan mengubah teks HTML di 5 tempat berbeda secara manual. React membalik cara kerja itu: Anda cukup mendeklarasikan rumus "kalau datanya (state) begini, bentuk tampilannya begini", lalu React otomatis memperbarui bagian layar yang berubah saja!',
    reassurance:
      'Sintaks tag HTML di dalam file TypeScript React (.tsx) disebut JSX. Jangan kaget melihat HTML bercampur kurung kurawal {product.name}—kurung kurawal itu hanyalah jendela kecil untuk menyisipkan nilai variabel JavaScript ke tengah tampilan.',
    glossary: [
      {
        term: 'Komponen React',
        plainMeaning:
          'Potongan Lego antarmuka berupa fungsi TypeScript (diawali huruf besar, misal PosLayout) yang mengembalikan tampilan JSX.',
      },
      {
        term: 'JSX (.tsx)',
        plainMeaning:
          'Penulisan mirip HTML di dalam kode TypeScript. Memakai className (bukan class) dan kurung kurawal { } untuk menampilkan data dinamis.',
      },
      {
        term: 'Props (Properties)',
        plainMeaning:
          'Data atau fungsi titipan yang dikirim searah dari komponen Induk (App) turun ke komponen Anak (PosLayout).',
      },
      {
        term: 'Reconciliation',
        plainMeaning:
          'Kecerdasan React membandingkan tampilan lama vs tampilan baru di memori, lalu hanya mengecat ulang bagian DOM yang benar-benar berubah.',
      },
    ],
  },
  'p3-m2': {
    plainExplanation:
      'Variabel biasa di dalam komponen React akan terhapus kembali ke awal setiap kali layar digambar ulang. Agar React mengingat perubahan data (seperti isi keranjang belanja atau kata pencarian saat ini) sekaligus memicu layar ikut ter-update, kita wajib menyimpannya di dalam ingatan khusus React bernama useState.',
    reassurance:
      'Jika dua komponen berdampingan sama-sama butuh data keranjang yang sama (misal Katalog di kiri menambah barang, Struk di kanan menampilkan daftarnya), simpanlah useState-nya di komponen Induk bersama mereka (App.tsx), lalu bagikan turun lewat Props!',
    glossary: [
      {
        term: 'State (useState)',
        plainMeaning:
          'Ingatan hidup milik komponen React. Setiap kali diubah lewat fungsi setter-nya (setCart), React otomatis menggambar ulang tampilan.',
      },
      {
        term: 'Updater Function ( prev => ... )',
        plainMeaning:
          'Cara teraman mengubah state berdasarkan nilai terakhirnya, misal setCart(prev => addItemToCart(prev, product)).',
      },
      {
        term: 'State Batching',
        plainMeaning:
          'Efisiensi React menggabungkan beberapa perubahan state sekaligus dalam satu klik menjadi satu kali gambar ulang layar saja.',
      },
      {
        term: 'Lifting State Up',
        plainMeaning:
          'Memindahkan lokasi useState naik ke komponen Induk terdekat agar dua komponen Anak bisa berbagi sumber kebenaran data yang sama.',
      },
    ],
  },
  'p3-m3': {
    plainExplanation:
      'Kesalahan pemula paling sering di React adalah membuat terlalu banyak useState untuk hal yang sebenarnya bisa dihitung langsung! Misalnya: kalau sudah punya state cart (daftar isi keranjang), jangan buat useState lagi untuk totalHarga atau jumlahBarang—cukup hitung langsung dari cart di setiap render (Derived State) supaya angkanya mustahil selisih.',
    reassurance:
      'Saat menampilkan daftar barang dengan .map() di React, selalu pasang atribut key={item.sku} atau key={item.id} memakai kode unik asli barangnya (jangan pakai nomor urut index 0, 1, 2) agar React tidak salah mengenali baris saat ada barang yang dihapus atau difilter.',
    glossary: [
      {
        term: 'Derived State (State Turunan)',
        plainMeaning:
          'Nilai yang dihitung langsung dari state utama saat render (seperti hasil filter pencarian atau subtotal keranjang) tanpa perlu useState tambahan.',
      },
      {
        term: 'Prop key pada List',
        plainMeaning:
          'Label KTP unik di tiap baris hasil .map() supaya React tahu persis baris mana yang bertambah, pindah, atau dihapus.',
      },
      {
        term: 'Controlled Input',
        plainMeaning:
          'Kotak input HTML yang nilai tampilannya (value) dan aksi ketiknya (onChange) dikendalikan penuh oleh state React.',
      },
    ],
  },
  'p3-m4': {
    plainExplanation:
      'Tugas utama komponen React adalah menghitung tampilan secara murni. Namun kadang komponen perlu menyentuh "dunia luar" di luar JSX—misalnya memasang pendengar tombol keyboard F2 di window browser atau memanggil data awal dari server. Pintu khusus untuk berinteraksi dengan dunia luar setelah layar tergambar itulah yang disebut useEffect.',
    reassurance:
      'Ingat selalu pasangan bersih-bersih (Cleanup): kalau di dalam useEffect Anda memasang pendengar tombol keyboard (addEventListener), wajib kembalikan fungsi pencabutnya (removeEventListener) supaya pendengarnya tidak menumpuk ganda!',
    glossary: [
      {
        term: 'Side Effect (useEffect)',
        plainMeaning:
          'Kode penghubung ke sistem luar React (seperti event keyboard window, timer, atau jaringan) yang dijalankan seusai komponen tampil di layar.',
      },
      {
        term: 'Dependency Array [ ... ]',
        plainMeaning:
          'Daftar pemicu di argumen kedua useEffect; efek hanya dijalankan ulang jika nilai di dalam daftar kurung siku itu berubah.',
      },
      {
        term: 'Cleanup Function',
        plainMeaning:
          'Fungsi pembersih yang dikembalikan oleh useEffect untuk mencabut listener atau membatalkan timer saat komponen ditutup.',
      },
      {
        term: 'useRef',
        plainMeaning:
          'Pengait langsung ke elemen HTML asli di layar (misal kotak input barcode) agar kita bisa memanggil inputRef.current?.focus().',
      },
      {
        term: 'Custom Hook (use...)',
        plainMeaning:
          'Fungsi buatan sendiri berawalan kata "use" (seperti useBarcodeShortcut) untuk merapikan logika useEffect agar komponen utama tetap bersih.',
      },
    ],
  },
  'p3-m5': {
    plainExplanation:
      'Di aplikasi mainan, orang sering cuma memikirkan tampilan saat data berhasil muncul. Di aplikasi kasir sungguhan ketika Wi-Fi toko melambat, ada 4 kondisi layar yang wajib ditangani jelas: Sedang Memuat (Loading), Gagal Jaringan (Error + tombol Coba Lagi), Data Kosong (Empty), dan Data Siap (Success) — plus mengunci tombol "Bayar Sekarang" saat sedang memproses agar kasir yang panik menekan 2 kali tidak menagih pelanggan dua kali!',
    reassurance:
      'Mengunci tombol dengan atribut disabled={isSubmitting} terlihat sepele, tapi di industri finansial dan kasir, satu baris kecil ini mencegah kerugian nyata akibat transaksi ganda.',
    glossary: [
      {
        term: '4 UI States (Loading, Error, Empty, Success)',
        plainMeaning:
          'Empat wajah wajib setiap komponen pemanggil data agar pengguna tidak pernah menatap layar putih kosong tanpa kepastian.',
      },
      {
        term: 'Double-Submit Guard',
        plainMeaning:
          'Penguncian tombol kirim selama permintaan ke server masih berjalan agar klik beruntun tidak mengirim pesanan berkali-kali.',
      },
    ],
  },
  'p3-m6': {
    plainExplanation:
      'Saat aplikasi membesar punya banyak halaman (Kasir, Laporan Owner, Pengaturan), bagaimana browser berpindah halaman secara instan tanpa berkedip putih? Kita mengenal Client-Side Routing, kapan benar-benar butuh penyimpanan global (Context/Zustand), serta perbandingan jujur kapan memakai React Vite (SPA) seperti proyek kasir kita versus memakai Next.js.',
    reassurance:
      'Untuk aplikasi operasional internal seperti dashboard admin dan mesin kasir POS yang tidak butuh dicari lewat Google Search (SEO), arsitektur React Vite + Express terpisah yang sedang Anda rakit ini justru sangat ideal, ringan, dan tegas batas tanggung jawabnya.',
    glossary: [
      {
        term: 'SPA (Single-Page Application)',
        plainMeaning:
          'Aplikasi web (seperti rakitan React Vite kita) yang memuat satu kerangka halaman di awal, lalu berganti tampilan mulus lewat JavaScript tanpa reload penuh.',
      },
      {
        term: 'Prop Drilling vs React Context',
        plainMeaning:
          'Prop Drilling adalah mengoper props melewati banyak lapisan komponen; Context memungkinkan data seperti profil user login diakses langsung oleh komponen dalam.',
      },
      {
        term: 'SSR (Server-Side Rendering / Next.js)',
        plainMeaning:
          'Merakit HTML penuh di server sebelum dikirim ke browser—penting untuk portal berita atau toko online publik yang mengandalkan pencarian Google.',
      },
    ],
  },

  // ============================================================================
  // FASE 04 — BACKEND NODE.JS, EXPRESS & KONTRAK REST API
  // ============================================================================
  'p4-m1': {
    plainExplanation:
      'Mulai Fase 04 kita masuk ke ruang dapur belakang (server/). Pelajaran mental nomor satu seorang engineer backend adalah: JANGAN PERNAH PERCAYA DATA DARI BROWSER (Never Trust the Client)! Siapa pun pengguna nakal bisa menekan F12 di browsernya lalu memalsukan harga kopi dari Rp18.000 menjadi Rp1. Karena itu, browser hanya boleh mengirim kode barang dan jumlah beli, sedangkan harga resmi WAJIB dihitung ulang oleh server!',
    reassurance:
      'Inilah alasan kenapa aplikasi profesional selalu punya validasi di dua sisi: validasi di React untuk kenyamanan pengguna baik-baik, dan validasi keras di Express sebagai benteng hukum terakhir yang tak bisa ditembus F12.',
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
  'p4-m2': {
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
  'p4-m3': {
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
  'p4-m4': {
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
  'p4-m5': {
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
  'p4-m6': {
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
  'p5-m1': {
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
  'p5-m2': {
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
  'p5-m3': {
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
  'p5-m4': {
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
  'p5-m5': {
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
  'p5-m6': {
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
  'p6-m1': {
    plainExplanation:
      'Mulai Fase 06 kita memasang pintu keamanan pegawai pada TokoKarsa POS. Pertama, bedakan dulu Autentikasi ("Siapa kamu?" — dibuktikan lewat Login email & password) dengan Otorisasi ("Kamu boleh ngapain aja?" — Kasir boleh jual barang, tapi cuma Owner yang boleh lihat laporan laba atau hapus produk). Dan aturan mutlak industri: password pengguna DILARANG KERAS disimpan apa adanya dalam bentuk teks terbaca di database—wajib digiling satu arah dengan algoritma lambat khusus password bernama bcrypt atau Argon2id!',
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
  'p6-m2': {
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
  'p6-m3': {
    plainExplanation:
      'Pernah melihat tombol "Masuk dengan Akun Google" di berbagai aplikasi? Itulah protokol OAuth 2.0. Alih-alih aplikasi kita ikut mengurus password Google milik pengguna, browser diarahkan sebentar ke halaman resmi Google, lalu kembali membawa kode tukar sekali pakai yang diverifikasi secara aman dari server-ke-server.',
    reassurance:
      'Di proyek kasir lokal kita, kita fokus merakit login email + password + Cookie HttpOnly mandiri terlebih dulu supaya Anda benar-benar menguasai mesin intinya dari nol tanpa ketergantungan layanan pihak ketiga.',
    glossary: [
      {
        term: 'OAuth 2.0 / OIDC',
        plainMeaning:
          'Standar industri untuk mendelegasikan proses login secara aman ke penyedia identitas tepercaya seperti Google atau Microsoft.',
      },
      {
        term: 'State Parameter & PKCE',
        plainMeaning:
          'Kode pengaman acak saat redirect OAuth agar sesi balasan login tidak bisa dibajak atau dipalsukan di tengah jalan.',
      },
    ],
  },
  'p6-m4': {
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
  'p6-m5': {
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
  'p6-m6': {
    plainExplanation:
      'Untuk melengkapi benteng keamanan backend, kita mempelajari empat pertahanan pelengkap: mencegah situs jebakan menyuruh browser mengirim aksi diam-diam (CSRF), memilih hanya kolom yang diizinkan saja dari kiriman user (mencegah user nakal menyelundupkan role: "OWNER" saat daftar akun / Mass Assignment), membatasi percobaan tebak password maksimal beberapa kali per menit (Rate Limiting), dan memasang helm pengaman header HTTP.',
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
  'p7-m1': {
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
  'p7-m2': {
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
  'p7-m3': {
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
  'p7-m4': {
    plainExplanation:
      'Bagaimana cara menyimpan foto produk kopi di aplikasi produksi? Pemula sering menyimpan file gambarnya langsung di dalam folder hardisk server Express—padahal kalau servernya di-deploy ulang di Cloud, semua file di folder sementara itu ikut terhapus! Arsitektur standar industri menyimpan file media di layanan gudang objek terpisah (seperti AWS S3 atau Cloudflare R2) memakai tiket unggah sementara bernama Presigned URL.',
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
  'p7-m5': {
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
  'p7-m6': {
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
  // FASE 08 — PENGUJIAN OTOMATIS, DOCKER, CI/CD & DEPLOY PRODUKSI
  // ============================================================================
  'p8-m1': {
    plainExplanation:
      'Pernahkah kode Anda yang tadinya sudah jalan bagus tiba-tiba rusak total setelah diubah-ubah (apalagi setelah meminta bantuan AI), lalu Anda lupa bagian mana saja yang tadi berubah? Disiplin memakai cabang kerja (Git Branch) dan menyimpan titik aman kecil-kecil (Atomic Commit) adalah sabuk pengaman terbaik supaya Anda selalu bebas bereksperimen tanpa takut kehilangan kode yang sudah sehat.',
    reassurance:
      'Biasakan selalu mengetik git status dan git diff sebelum menyimpan commit—dua perintah ringan ini membuat Anda sadar 100% baris mana saja yang bertambah atau terhapus.',
    glossary: [
      {
        term: 'Feature Branch',
        plainMeaning:
          'Cabang kerja terpisah di Git untuk mengerjakan fitur baru sehingga cabang utama (main) selalu bersih dan siap jalan.',
      },
      {
        term: 'git diff',
        plainMeaning:
          'Perintah untuk menampilkan perbandingan baris demi baris antara kode lama dengan perubahan yang baru saja Anda ketik.',
      },
      {
        term: 'Atomic Commit',
        plainMeaning:
          'Kebiasaan menyimpan satu perubahan fokus yang sudah lolos tes dalam satu commit berpesan jelas, bukan menumpuk 50 file acak sekaligus.',
      },
    ],
  },
  'p8-m2': {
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
  'p8-m3': {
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
  'p8-m4': {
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
  'p8-m5': {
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
  'p8-m6': {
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
  'p9-m1': {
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
  'p9-m2': {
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
  'p9-m3': {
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
  'p9-m4': {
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
  'p9-m5': {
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
  'p9-m6': {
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
};
