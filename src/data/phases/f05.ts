import type { RawPhaseModule } from '../../types';

export const PHASE_F05: RawPhaseModule = {
  id: 5,
  blockId: 'B',
  status: 'ready',
  layer: 'Blok B · Frontend Dasar',
  title: 'Logika Pemrograman I: Dasar JavaScript',
  shortTitle: 'Logika JS I',
  subtitle:
    'Variabel, tipe data, operator, string & number, percabangan if/switch/ternary, perulangan loop, dan debugging dasar dengan 30 latihan kecil.',
  estimatedMinutes: 1080,
  posMilestone:
    'Kasir Console: hitung total belanja, diskon, dan kembalian di console',
  objectives: [
    'Menjalankan kode JavaScript pertama kali di console browser maupun Node.js menggunakan console.log() dan komentar.',
    'Menyimpan serta memperbarui data secara aman memakai const dan let, lalu membedakan tipe data string, number, boolean, null, dan undefined.',
    'Menghitung subtotal, sisa bagi, perbandingan ketat (===), serta aturan logika gabungan (&&, ||, !).',
    'Mengolah teks (template literal, trim, ubah huruf besar/kecil, includes) dan angka Rupiah bulat (Number, Math.round, toFixed) serta memahami jebakan 0.1 + 0.2.',
    'Mengendalikan alur keputusan kasir memakai if / else if / else, switch, ternary, dan memahami nilai truthy/falsy.',
    'Mengotomatiskan pekerjaan berulang dengan for, while, do...while, break, dan continue tanpa terjebak infinite loop.',
    'Membaca pesan error (SyntaxError, ReferenceError, TypeError) dan melacak bug logika secara sistematis dengan console.log serta breakpoint DevTools.',
  ],
  submodules: [
    {
      id: 'f05-m1',
      code: '05.1',
      title: 'Apa Itu Program & Menjalankan JavaScript Pertama Kali',
      summary:
        'Setelah sub-modul ini kamu bisa menjelaskan apa itu program, menjalankan perintah JavaScript di console atau Node.js, mencetak pesan dengan console.log(), serta menulis catatan komentar.',
      estimatedMinutes: 120,
      paragraphs: [
        'Program komputer sebenarnya hanyalah daftar instruksi berurutan yang dibaca komputer dari baris paling atas ke baris paling bawah. Komputer tidak bisa menebak maksud kita; ia menjalankan perintah persis seperti yang tertulis. Bahasa JavaScript adalah bahasa yang paling dekat dengan web karena browser langsung memahaminya, dan di laptop kita juga bisa menjalankannya memakai Node.js.',
        'Cara paling sederhana melihat apakah instruksi kita berhasil adalah mencetak pesan ke layar teks bernama console. Di JavaScript kita memakai perintah console.log(...). Teks yang ingin dicetak harus dibungkus tanda kutip (boleh kutip ganda "..." atau kutip tunggal \'...\'), sedangkan angka boleh ditulis langsung tanpa tanda kutip.',
        'Kadang kita ingin menulis catatan manusia di dalam file kode—misalnya penjelasan singkat atau sementara mematikan satu baris kode tanpa menghapusnya. Untuk itu kita memakai komentar dengan dua garis miring (//). Semua tulisan setelah // pada baris yang sama akan diabaikan oleh komputer.',
        'Coba sendiri: buka console browser dengan menekan F12 lalu klik tab Console (atau buat file latihan.js di VS Code lalu jalankan perintah node latihan.js di terminal). Ketik ulang contoh di bawah, ubah nama produk atau angkanya, lalu perhatikan bagaimana urutan baris yang tercetak selalu mengikuti urutan dari atas ke bawah.',
      ],
      analogy:
        'Bayangkan program seperti resep kasir di atas kertas. Komputer adalah kasir baru yang sangat patuh: ia mengerjakan langkah 1, baru langkah 2, lalu langkah 3. Perintah console.log() ibarat kasir membacakan hasilnya keras-keras agar kamu tahu apakah langkahnya sudah benar, sedangkan komentar (//) ibarat catatan pensil di pinggir kertas yang tidak perlu dibacakan.',
      bullets: [
        'Komputer membaca dan menjalankan instruksi JavaScript berurutan dari atas ke bawah.',
        'Gunakan console.log("teks") untuk mencetak teks ke console; teks wajib dibungkus tanda kutip.',
        'Angka seperti 15000 bisa langsung dicetak atau dihitung di dalam console.log(15000 * 2).',
        'Komentar satu baris diawali // dan dilewati sepenuhnya oleh komputer.',
        'JavaScript membedakan huruf besar dan kecil (case-sensitive): console.log benar, Console.Log akan error.',
      ],
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Instruksi JavaScript Pertama TokoKarsa',
        language: 'javascript',
        caption:
          'Klik tiap baris untuk memahami fungsi komentar, teks, angka, dan beberapa argumen pada console.log.',
        lines: [
          {
            code: '// Program cetak header struk TokoKarsa POS',
            syntaxFocus: 'Komentar satu baris (//)',
            explanation:
              'Tanda // menandai bahwa seluruh teks di sisa baris ini adalah catatan manusia, bukan perintah untuk komputer.',
            whyUsed:
              'Membantu diri sendiri dan rekan kerja memahami tujuan bagian kode saat dibaca ulang nanti.',
          },
          {
            code: 'console.log("=== TOKOKARSA POS ===");',
            syntaxFocus: 'console.log("teks")',
            explanation:
              'Perintah bawaan JavaScript untuk menampilkan teks di dalam tanda kutip ke layar console.',
            whyUsed:
              'Cara tercepat melihat hasil kerja program dan memastikan baris kode benar-benar berjalan.',
          },
          {
            code: 'console.log("Kasir:", "Budi");',
            syntaxFocus: 'Beberapa argumen (nilai dalam kurung) dipisah koma (,)',
            explanation:
              'Satu console.log dapat menerima beberapa nilai—disebut argumen—yang dipisahkan koma; hasilnya dicetak sejajar dipisahkan spasi.',
            whyUsed:
              'Memudahkan menggabungkan label singkat dengan nilai yang ingin diperiksa.',
          },
          {
            code: 'console.log("Total 2 kopi:", 18000 * 2);',
            syntaxFocus: 'Angka dan perhitungan langsung',
            explanation:
              'JavaScript menghitung 18000 * 2 terlebih dahulu menjadi 36000, lalu mencetaknya setelah teks "Total 2 kopi:".',
            whyUsed:
              'Menunjukkan bahwa teks di dalam kutip dicetak apa adanya, sedangkan angka di luar kutip dihitung oleh mesin.',
          },
          {
            code: 'console.log("Terima kasih sudah berbelanja");',
            syntaxFocus: 'Baris penutup struk + titik koma (;)',
            explanation:
              'Mencetak kalimat terakhir di urutan paling bawah. Titik koma di akhir baris menandai batas akhir satu perintah.',
            whyUsed:
              'Membiasakan kerapian penulisan perintah agar mudah dibaca dan bebas ambiguitas.',
          },
        ],
      },
      exercises: [
        {
          id: 'f05-m1-ex1',
          title: 'Cetak Pesan Sambutan Kasir',
          instruction:
            'Ubah perintah console.log di bawah agar mencetak persis kalimat: Selamat datang di TokoKarsa POS',
          difficulty: 1,
          starterCode: '// Ubah teks di dalam tanda kutip agar sesuai perintah\nconsole.log("Halo dunia");\n',
          expectedOutput: ['Selamat datang di TokoKarsa POS'],
          hints: [
            'Perhatikan huruf besar dan kecil: "TokoKarsa POS" memakai huruf kapital T, K, dan POS.',
            'Tulis persis: console.log("Selamat datang di TokoKarsa POS");',
          ],
          solution: 'console.log("Selamat datang di TokoKarsa POS");',
        },
        {
          id: 'f05-m1-ex2',
          title: 'Cetak 3 Baris Header Struk',
          instruction:
            'Tambahkan dua baris console.log lagi sehingga tercetak 3 baris berurutan:\nBaris 1: TokoKarsa POS\nBaris 2: Jl. Merdeka No. 10\nBaris 3: ------------------',
          difficulty: 1,
          starterCode: 'console.log("TokoKarsa POS");\n// Tambahkan baris alamat dan garis pemisah di bawah\n',
          expectedOutput: [
            'TokoKarsa POS',
            'Jl. Merdeka No. 10',
            '------------------',
          ],
          hints: [
            'Setiap panggilan console.log(...) otomatis membuat baris baru di output.',
            'Salin pola baris pertama untuk alamat "Jl. Merdeka No. 10" dan 18 tanda minus "------------------".',
          ],
          solution:
            'console.log("TokoKarsa POS");\nconsole.log("Jl. Merdeka No. 10");\nconsole.log("------------------");',
        },
        {
          id: 'f05-m1-ex3',
          title: 'Aktifkan Baris & Matikan Catatan Uji Coba',
          instruction:
            'Pada kode di bawah, baris "Menu siap" masih dimatikan komentar (//) sedangkan baris "DEBUG sementara" masih aktif. Perbaiki komentarnya agar output yang tercetak hanya "Toko buka" lalu "Menu siap".',
          difficulty: 2,
          starterCode:
            'console.log("Toko buka");\nconsole.log("DEBUG sementara");\n// console.log("Menu siap");\n',
          expectedOutput: ['Toko buka', 'Menu siap'],
          hints: [
            'Tambahkan // di depan baris console.log("DEBUG sementara"); agar tidak dijalankan.',
            'Hapus // di depan baris console.log("Menu siap"); agar kembali aktif.',
          ],
          solution:
            'console.log("Toko buka");\n// console.log("DEBUG sementara");\nconsole.log("Menu siap");',
        },
        {
          id: 'f05-m1-ex4',
          title: 'Cetak Label & Hitungan Langsung',
          instruction:
            'Di satu baris console.log gunakan dua argumen (dipisah koma) untuk mencetak label "Total Teh:" diikuti hasil 12000 * 3, dan di baris kedua cetak label "Kembalian:" diikuti hasil 50000 - 36000.',
          difficulty: 2,
          starterCode:
            '// Lengkapi angka perhitungan setelah tanda koma\nconsole.log("Total Teh:", 0);\nconsole.log("Kembalian:", 0);\n',
          expectedOutput: ['Total Teh: 36000', 'Kembalian: 14000'],
          hints: [
            'Ganti angka 0 pertama dengan 12000 * 3 (tanpa tanda kutip).',
            'Ganti angka 0 kedua dengan 50000 - 36000 (tanpa tanda kutip).',
          ],
          solution:
            'console.log("Total Teh:", 12000 * 3);\nconsole.log("Kembalian:", 50000 - 36000);',
        },
      ],
      pitfalls: [
        {
          title: 'Lupa tanda kutip saat mencetak teks',
          mistake:
            'Menulis console.log(TokoKarsa) tanpa kutip sehingga komputer mengira TokoKarsa adalah nama variabel yang belum dibuat dan memunculkan ReferenceError (error karena nama tidak dikenal).',
          industryFix:
            'Selalu bungkus teks biasa dengan tanda kutip ganda "..." atau kutip tunggal \'...\'.',
        },
        {
          title: 'Salah huruf besar/kecil pada perintah bawaan',
          mistake:
            'Menulis Console.log("Halo") atau console.Log("Halo") karena terbiasa dengan huruf kapital di awal kalimat.',
          industryFix:
            'Tulis seluruh perintah bawaan JavaScript persis sesuai ejaannya: console.log(...) semuanya huruf kecil.',
        },
        {
          title: 'Membungkus perhitungan angka dengan tanda kutip',
          mistake:
            'Menulis console.log("12000 * 3") yang akhirnya mencetak tulisan mentah 12000 * 3 bukan hasil 36000.',
          industryFix:
            'Keluarkan perhitungan dari tanda kutip: console.log(12000 * 3).',
        },
      ],
    },
    {
      id: 'f05-m2',
      code: '05.2',
      title: 'Variabel (const & let) serta Tipe Data Dasar',
      summary:
        'Setelah sub-modul ini kamu bisa menyimpan data memakai const dan let, mengubah nilai let, serta membedakan tipe data string, number, boolean, null, dan undefined menggunakan typeof.',
      estimatedMinutes: 150,
      paragraphs: [
        'Di aplikasi kasir, kita tidak mungkin menulis ulang angka 18000 di sepuluh baris berbeda. Jika harga kopi naik, kita harus mengedit semuanya satu per satu. Untuk itu kita menyimpan nilai di dalam variabel—kotak berlabel di memori komputer.',
        'JavaScript modern memiliki dua kata kunci utama untuk membuat variabel: const untuk nilai yang tidak akan diganti isinya (seperti nama toko atau harga satuan pada satu struk), dan let untuk nilai yang memang akan berubah (seperti sisa stok atau jumlah barang di keranjang). Kata kunci lama var sebaiknya dihindari karena perilakunya mudah membingungkan pemula.',
        'Setiap nilai punya tipe data. Lima tipe dasar yang wajib kamu kenal pertama kali adalah string (teks di dalam kutip), number (angka bulat maupun desimal), boolean (hanya bernilai true atau false untuk status ya/tidak), null (nilai kosong yang sengaja kita isi), dan undefined (variabel sudah dibuat tetapi belum diberi nilai sama sekali).',
        'Untuk mengecek tipe data sebuah variabel, kita bisa memakai operator typeof di depan nama variabel. Ada satu keunikan sejarah JavaScript yang penting diingat: typeof null akan mencetak "object" meskipun null sebenarnya bukan objek biasa. Coba sendiri: ubah nilai variabel di contoh kode bawah dan jalankan di console atau Node.js untuk melihat hasil typeof masing-masing.',
      ],
      analogy:
        'Bayangkan variabel seperti stoples berlabel di rak gudang TokoKarsa. const adalah stoples yang isinya dikunci tetap (label dan isinya tidak diganti selama program berjalan), sedangkan let adalah stoples yang isinya boleh kamu tukar atau kurangi kapan saja. Sementara tipe data adalah jenis barangnya: tulisan label (string), angka stok (number), sakelar lampu buka/tutup (boolean), rak sengaja dikosongkan (null), atau stoples baru tanpa isi (undefined).',
      bullets: [
        'Biasakan memakai const secara bawaan; gunakan let hanya jika nilainya memang akan diubah lagi.',
        'Jangan menuliskan let atau const ulang saat hanya ingin mengganti isi variabel let (cukup stok = stok - 2;).',
        'Beri nama variabel yang jelas dengan gaya camelCase (tanpa spasi: huruf awal kecil, awal kata berikutnya kapital), misalnya hargaKopi, sisaStok, sudahLunas.',
        'null berarti "sengaja kosong", sedangkan undefined berarti "belum pernah diisi".',
        'Gunakan typeof namaVariabel untuk memeriksa jenis datanya (ingat: typeof null menghasilkan "object").',
      ],
      table: {
        caption: 'Tabel 5.1 — Tipe Data Dasar di JavaScript & Contohnya di TokoKarsa',
        headers: ['Tipe Data', 'Contoh Nilai', 'Hasil typeof', 'Kegunaan di TokoKarsa POS'],
        rows: [
          ['string', '"Kopi Arabika"', '"string"', 'Nama produk, nama kasir, kode SKU (kode unik barang)'],
          ['number', '45000', '"number"', 'Harga Rupiah, jumlah beli, sisa stok'],
          ['boolean', 'true / false', '"boolean"', 'Status member aktif, toko buka/tutup'],
          ['null', 'null', '"object" (unik)', 'Kode voucher sengaja belum dipasang'],
          ['undefined', 'let catatan;', '"undefined"', 'Variabel sudah dibuat tapi belum diisi'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Menyimpan Data Produk TokoKarsa',
        language: 'javascript',
        caption:
          'Perhatikan kapan memakai const, kapan memakai let, serta perbedaan null dan undefined.',
        lines: [
          {
            code: 'const namaProduk = "Kopi Arabika";',
            syntaxFocus: 'const + tipe string',
            explanation:
              'Membuat kotak bernama namaProduk berisi teks "Kopi Arabika". Karena memakai const, isinya tidak boleh diganti ulang.',
            whyUsed:
              'Mencegah perubahan nama produk secara tidak sengaja di tengah perhitungan struk.',
          },
          {
            code: 'const hargaSatuan = 45000;',
            syntaxFocus: 'const + tipe number (bilangan bulat)',
            explanation:
              'Menyimpan harga 45000 sebagai angka murni tanpa tanda kutip dan tanpa titik pemisah ribuan.',
            whyUsed:
              'Di JavaScript titik dipakai untuk koma desimal; menulis 45.000 akan dibaca sebagai angka 45.',
          },
          {
            code: 'let sisaStok = 10;',
            syntaxFocus: 'let untuk nilai yang berubah',
            explanation:
              'Menyimpan stok awal 10 dengan let karena stok akan berkurang setelah ada pembeli.',
            whyUsed:
              'Jika memakai const di sini, baris pengurangan stok berikutnya akan melempar TypeError (error karena operasi tidak cocok dengan aturan const/tipe data).',
          },
          {
            code: 'sisaStok = 8;',
            syntaxFocus: 'Mengubah isi variabel let',
            explanation:
              'Mengganti isi kotak sisaStok dari 10 menjadi 8 tanpa menuliskan kata kunci let lagi.',
            whyUsed:
              'Menuliskan let sisaStok = 8 lagi di ruang yang sama akan menyebabkan error karena nama sudah terpakai.',
          },
          {
            code: 'const kodeVoucher = null;',
            syntaxFocus: 'null (sengaja kosong)',
            explanation:
              'Menandakan pelanggan saat ini sengaja tidak memakai kode voucher.',
            whyUsed:
              'Jelas bagi pembaca kode bahwa nilai kosong ini memang disengaja oleh logika kasir.',
          },
          {
            code: 'let catatanPembeli;',
            syntaxFocus: 'undefined (belum diisi)',
            explanation:
              'Variabel sudah dipesan tempatnya tetapi belum diberi nilai, sehingga isinya otomatis undefined.',
            whyUsed:
              'Memahami perbedaan ini membantu mendeteksi data yang lupa diisi saat debugging.',
          },
          {
            code: 'console.log(namaProduk, hargaSatuan, sisaStok);',
            syntaxFocus: 'Menampilkan isi beberapa variabel',
            explanation:
              'Mencetak isi ketiga variabel secara berurutan ke console.',
            whyUsed:
              'Memverifikasi nilai akhir yang tersimpan sebelum dipakai di langkah berikutnya.',
          },
          {
            code: 'console.log(typeof namaProduk, typeof hargaSatuan, typeof kodeVoucher, typeof catatanPembeli);',
            syntaxFocus: 'Operator typeof',
            explanation:
              'Memeriksa tipe data masing-masing nilai: mencetak "string number object undefined".',
            whyUsed:
              'Membantu memastikan sebuah nilai benar-benar angka atau teks ketika hasil perhitungan terasa aneh.',
          },
        ],
      },
      exercises: [
        {
          id: 'f05-m2-ex1',
          title: 'Simpan Nama & Harga Produk dengan const',
          instruction:
            'Ubah nilai variabel namaProduk menjadi "Teh Melati" dan hargaProduk menjadi 12000 agar output tercetak persis:\nTeh Melati\n12000',
          difficulty: 1,
          starterCode:
            'const namaProduk = "Produk";\nconst hargaProduk = 0;\n\nconsole.log(namaProduk);\nconsole.log(hargaProduk);\n',
          expectedOutput: ['Teh Melati', '12000'],
          hints: [
            'Pastikan "Teh Melati" tetap memakai tanda kutip karena bertipe string.',
            'Angka 12000 ditulis tanpa kutip dan tanpa titik ribuan.',
          ],
          solution:
            'const namaProduk = "Teh Melati";\nconst hargaProduk = 12000;\n\nconsole.log(namaProduk);\nconsole.log(hargaProduk);',
        },
        {
          id: 'f05-m2-ex2',
          title: 'Perbarui Stok Memakai let',
          instruction:
            'Buat variabel let stokRoti bernilai awal 12. Cetak stok awal, lalu ubah nilainya menjadi 9 (setelah 3 roti terjual), dan cetak stok terbaru sehingga output menjadi:\nStok awal: 12\nStok akhir: 9',
          difficulty: 1,
          starterCode:
            'let stokRoti = 12;\nconsole.log("Stok awal:", stokRoti);\n// Kurangi atau ubah nilai stokRoti menjadi 9 di bawah ini\n\nconsole.log("Stok akhir:", stokRoti);\n',
          expectedOutput: ['Stok awal: 12', 'Stok akhir: 9'],
          hints: [
            'Jangan tulis kata let lagi saat mengubah isi variabel yang sudah ada.',
            'Tulis: stokRoti = stokRoti - 3; atau stokRoti = 9;',
          ],
          solution:
            'let stokRoti = 12;\nconsole.log("Stok awal:", stokRoti);\nstokRoti = stokRoti - 3;\nconsole.log("Stok akhir:", stokRoti);',
        },
        {
          id: 'f05-m2-ex3',
          title: 'Periksa Tipe Data dengan typeof',
          instruction:
            'Cetak hasil typeof untuk variabel produk, harga, dan memberAktif masing-masing satu baris sehingga tercetak:\nstring\nnumber\nboolean',
          difficulty: 2,
          starterCode:
            'const produk = "Susu UHT";\nconst harga = 18000;\nconst memberAktif = true;\n\n// Cetak tipe data masing-masing memakai typeof\nconsole.log(produk);\nconsole.log(harga);\nconsole.log(memberAktif);\n',
          expectedOutput: ['string', 'number', 'boolean'],
          hints: [
            'Tambahkan kata kunci typeof di depan nama variabel di dalam console.log(...).',
            'Contoh baris pertama: console.log(typeof produk);',
          ],
          solution:
            'const produk = "Susu UHT";\nconst harga = 18000;\nconst memberAktif = true;\n\nconsole.log(typeof produk);\nconsole.log(typeof harga);\nconsole.log(typeof memberAktif);',
        },
        {
          id: 'f05-m2-ex4',
          title: 'Bedakan null dan undefined',
          instruction:
            'Siapkan variabel kodePromo berisi null (sengaja tanpa promo) dan variabel namaPelanggan tanpa isi (undefined). Cetak nilai dan hasil typeof-nya sehingga output persis 4 baris:\nnull\nobject\nundefined\nundefined',
          difficulty: 3,
          starterCode:
            'const kodePromo = "";\nlet namaPelanggan = "";\n\nconsole.log(kodePromo);\nconsole.log(typeof kodePromo);\nconsole.log(namaPelanggan);\nconsole.log(typeof namaPelanggan);\n',
          expectedOutput: ['null', 'object', 'undefined', 'undefined'],
          hints: [
            'Isi kodePromo dengan nilai null (tanpa tanda kutip).',
            'Hapus = "" pada baris let namaPelanggan; sehingga bernilai undefined.',
          ],
          solution:
            'const kodePromo = null;\nlet namaPelanggan;\n\nconsole.log(kodePromo);\nconsole.log(typeof kodePromo);\nconsole.log(namaPelanggan);\nconsole.log(typeof namaPelanggan);',
        },
      ],
      pitfalls: [
        {
          title: 'Menulis titik ribuan pada harga Rupiah',
          mistake:
            'Menulis const harga = 45.000; dengan maksud empat puluh lima ribu rupiah, padahal JavaScript membacanya sebagai angka 45.',
          industryFix:
            'Selalu tulis angka tanpa pemisah ribuan di kode: const harga = 45000; (di JavaScript modern juga boleh 45_000 — garis bawah hanya pemisah visual agar mudah dibaca, tidak mengubah nilainya).',
        },
        {
          title: 'Memakai let untuk semua variabel atau mengubah const',
          mistake:
            'Mencoba mengubah isi variabel const (misal const stok = 10; stok = 8;) yang langsung menghentikan program dengan TypeError (error aturan tipe/const).',
          industryFix:
            'Gunakan const untuk data tetap dan ganti menjadi let hanya untuk nilai yang memang akan diperbarui.',
        },
        {
          title: 'Menulis kata let dua kali untuk variabel yang sama',
          mistake:
            'Menulis let stok = 10; lalu di bawahnya let stok = 8; sehingga muncul SyntaxError (error tata bahasa penulisan kode) karena nama stok sudah dideklarasikan.',
          industryFix:
            'Saat mengubah isi variabel, panggil namanya saja tanpa let: stok = 8;.',
        },
      ],
    },
    {
      id: 'f05-m3',
      code: '05.3',
      title: 'Operator Aritmetika, Perbandingan (===) & Logika (&&, ||, !)',
      summary:
        'Setelah sub-modul ini kamu bisa menghitung dengan operator aritmetika (+ - * / %), membandingkan nilai secara ketat (=== dan !==), serta menggabungkan syarat dengan &&, ||, dan !.',
      estimatedMinutes: 160,
      paragraphs: [
        'Setelah data tersimpan di variabel, komputer bisa mengolahnya memakai operator. Kelompok pertama adalah operator aritmetika untuk berhitung: tambah (+), kurang (-), kali (*), bagi (/), dan sisa bagi atau modulo (%). Operator % mungkin terasa baru, tetapi sangat berguna—misalnya mengecek apakah sebuah nomor antrean genap atau ganjil (sisa bagi 2 bernilai 0 berarti genap).',
        'Aturan prioritas perhitungan di JavaScript sama seperti matematika sekolah: perkalian dan pembagian dikerjakan lebih dulu daripada penjumlahan dan pengurangan. Bila kamu ingin penjumlahan dikerjakan lebih dulu—misalnya menghitung total dua barang sebelum diberi pajak—bungkus dengan tanda kurung (...).',
        'Kelompok kedua adalah operator perbandingan yang selalu menghasilkan nilai boolean (true atau false): sama ketat (===), tidak sama ketat (!==), lebih besar (>), lebih kecil (<), lebih besar atau sama (>=), dan lebih kecil atau sama (<=). Biasakan SELALU memakai === dan !== daripada == dan !=. Operator == suka mengubah tipe data diam-diam sehingga "5" == 5 bernilai true, sedangkan "5" === 5 bernilai false karena teks dan angka berbeda jenis.',
        'Kelompok ketiga adalah operator logika untuk menggabungkan beberapa syarat boolean: DAN (&&) bernilai true hanya bila SEMUA syarat benar; ATAU (||) bernilai true bila MINIMAL SATU syarat benar; dan BUKAN (!) membalikkan true menjadi false atau sebaliknya. Coba sendiri: ubah nilai variabel di contoh kode bawah menjadi false atau angka lain lalu amati perubahan output boolean-nya.',
      ],
      analogy:
        'Anggap operator perbandingan seperti satpam yang menjawab ya/tidak di pintu masuk promo TokoKarsa. Operator && adalah syarat ketat: "Kamu HARUS member aktif DAN belanja minimal Rp100.000". Operator || lebih longgar: "Kamu cukup punya voucher ATAU belanja di hari Jumat". Sedangkan ! membalik status: "Jika toko TIDAK buka, tampilkan tutup".',
      bullets: [
        'Gunakan % (modulo) untuk mengetahui sisa pembagian; angka % 2 === 0 menandakan angka genap.',
        'Gunakan tanda kurung () untuk memperjelas urutan perhitungan: (hargaA + hargaB) * jumlah.',
        'Bedakan = (mengisi nilai ke variabel), === (membandingkan nilai & tipe sama persis).',
        'Hindari == karena bisa menganggap angka 0 sama dengan teks kosong "" atau "10" sama dengan 10.',
        '&& menuntut kedua sisi true; || cukup salah satu sisi true; ! membalik nilai boolean.',
      ],
      table: {
        caption: 'Tabel 5.2 — Ringkasan Operator Dasar JavaScript',
        headers: ['Kelompok', 'Operator', 'Contoh', 'Hasil'],
        rows: [
          ['Aritmetika', '+, -, *, /, %', '10 % 3', '1 (sisa bagi 10 dibagi 3)'],
          ['Pengisian (Assignment)', '=', 'let x = 5;', 'Menyimpan 5 ke x (bukan membandingkan)'],
          ['Perbandingan Ketat', '===, !==', '"10" === 10', 'false (string vs number)'],
          ['Perbandingan Angka', '>, <, >=, <=', '100000 >= 100000', 'true'],
          ['Logika DAN', '&&', 'true && false', 'false'],
          ['Logika ATAU', '||', 'true || false', 'true'],
          ['Logika BUKAN', '!', '!false', 'true'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Hitungan & Syarat Promo TokoKarsa',
        language: 'javascript',
        caption:
          'Lihat bagaimana operator aritmetika, perbandingan ketat, dan logika bekerja bersama menghasilkan true/false.',
        lines: [
          {
            code: 'const hargaKopi = 20000;',
            syntaxFocus: 'Harga satuan',
            explanation: 'Harga satu bungkus kopi sebesar 20000 Rupiah.',
            whyUsed: 'Menjadi dasar perhitungan subtotal.',
          },
          {
            code: 'const qty = 6;',
            syntaxFocus: 'Jumlah barang',
            explanation: 'Pelanggan membeli 6 bungkus kopi.',
            whyUsed: 'Akan dikalikan dengan harga satuan.',
          },
          {
            code: 'const subtotal = hargaKopi * qty;',
            syntaxFocus: 'Operator kali (*)',
            explanation: 'Mengalikan 20000 dan 6 menjadi 120000.',
            whyUsed: 'Menghitung total sebelum diskon atau kembalian.',
          },
          {
            code: 'const isGenap = qty % 2 === 0;',
            syntaxFocus: 'Modulo (%) + strict equal (===)',
            explanation:
              'Sisa bagi 6 dibagi 2 adalah 0, lalu 0 === 0 menghasilkan true.',
            whyUsed:
              'Berguna untuk mengecek pola ganjil/genap atau beli-1-gratis-1.',
          },
          {
            code: 'const isMember = true;',
            syntaxFocus: 'Status member (boolean)',
            explanation: 'Menandakan pembeli memiliki kartu member TokoKarsa.',
            whyUsed: 'Salah satu syarat untuk promo khusus member.',
          },
          {
            code: 'const dapatPromo = isMember && subtotal >= 100000;',
            syntaxFocus: 'Operator logika DAN (&&) + >=',
            explanation:
              'Kedua syarat dicek: isMember bernilai true DAN 120000 >= 100000 bernilai true, sehingga hasil akhirnya true.',
            whyUsed:
              'Memastikan diskon hanya berlaku saat semua aturan terpenuhi sekaligus.',
          },
          {
            code: 'const cekKetat = "120000" === subtotal;',
            syntaxFocus: 'Perbedaan string vs number pada ===',
            explanation:
              'Teks "120000" tidak sama ketatnya dengan angka 120000, sehingga menghasilkan false.',
            whyUsed:
              'Melindungi kasir dari kesalahan membandingkan input teks dengan angka harga.',
          },
          {
            code: 'console.log(subtotal, isGenap, dapatPromo, cekKetat);',
            syntaxFocus: 'Cetak semua hasil',
            explanation: 'Mencetak: 120000 true true false.',
            whyUsed:
              'Memastikan setiap rumus dan syarat logika menghasilkan nilai yang diharapkan.',
          },
        ],
      },
      exercises: [
        {
          id: 'f05-m3-ex1',
          title: 'Hitung Subtotal & Kembalian',
          instruction:
            'Lengkapi rumus subtotal (harga * jumlah) dan kembalian (uangBayar - subtotal) agar output tercetak:\nSubtotal: 54000\nKembalian: 46000',
          difficulty: 1,
          starterCode:
            'const harga = 18000;\nconst jumlah = 3;\nconst uangBayar = 100000;\n\nconst subtotal = 0;\nconst kembalian = 0;\n\nconsole.log("Subtotal:", subtotal);\nconsole.log("Kembalian:", kembalian);\n',
          expectedOutput: ['Subtotal: 54000', 'Kembalian: 46000'],
          hints: [
            'Subtotal dihitung dengan mengalikan harga dan jumlah menggunakan *.',
            'Kembalian dihitung dengan uangBayar - subtotal.',
          ],
          solution:
            'const harga = 18000;\nconst jumlah = 3;\nconst uangBayar = 100000;\n\nconst subtotal = harga * jumlah;\nconst kembalian = uangBayar - subtotal;\n\nconsole.log("Subtotal:", subtotal);\nconsole.log("Kembalian:", kembalian);',
        },
        {
          id: 'f05-m3-ex2',
          title: 'Cek Nomor Antrean Genap atau Ganjil',
          instruction:
            'Gunakan operator sisa bagi (%) dan === untuk mengecek apakah antreanPertama (14) dan antreanKedua (9) termasuk angka genap. Output harus:\ntrue\nfalse',
          difficulty: 1,
          starterCode:
            'const antreanPertama = 14;\nconst antreanKedua = 9;\n\nconst pertamaGenap = false;\nconst keduaGenap = true;\n\nconsole.log(pertamaGenap);\nconsole.log(keduaGenap);\n',
          expectedOutput: ['true', 'false'],
          hints: [
            'Sebuah angka genap apabila sisa baginya dengan 2 sama dengan 0.',
            'Tulis: antreanPertama % 2 === 0 dan antreanKedua % 2 === 0.',
          ],
          solution:
            'const antreanPertama = 14;\nconst antreanKedua = 9;\n\nconst pertamaGenap = antreanPertama % 2 === 0;\nconst keduaGenap = antreanKedua % 2 === 0;\n\nconsole.log(pertamaGenap);\nconsole.log(keduaGenap);',
        },
        {
          id: 'f05-m3-ex3',
          title: 'Bandingkan Ketat dengan === dan !==',
          instruction:
            'Periksa apakah inputKode ("101") sama ketat dengan kodeAngka (101), dan apakah keduanya tidak sama ketat. Output harus:\nSama ketat: false\nBerbeda ketat: true',
          difficulty: 2,
          starterCode:
            'const inputKode = "101";\nconst kodeAngka = 101;\n\nconst samaKetat = inputKode == kodeAngka;\nconst berbedaKetat = inputKode != kodeAngka;\n\nconsole.log("Sama ketat:", samaKetat);\nconsole.log("Berbeda ketat:", berbedaKetat);\n',
          expectedOutput: ['Sama ketat: false', 'Berbeda ketat: true'],
          hints: [
            'Operator == dan != terlalu longgar sehingga menganggap "101" dan 101 sama.',
            'Ganti == menjadi === dan ganti != menjadi !==.',
          ],
          solution:
            'const inputKode = "101";\nconst kodeAngka = 101;\n\nconst samaKetat = inputKode === kodeAngka;\nconst berbedaKetat = inputKode !== kodeAngka;\n\nconsole.log("Sama ketat:", samaKetat);\nconsole.log("Berbeda ketat:", berbedaKetat);',
        },
        {
          id: 'f05-m3-ex4',
          title: 'Syarat Diskon Member Memakai &&',
          instruction:
            'Pelanggan mendapat diskon jika ia member aktif (isMember) DAN total belanja minimal 100000 (belanja >= 100000). Lengkapi kedua variabel dengan operator && agar output:\nKasus 1: true\nKasus 2: false',
          difficulty: 2,
          starterCode:
            'const member1 = true;\nconst belanja1 = 100000;\nconst member2 = true;\nconst belanja2 = 85000;\n\nconst diskon1 = false;\nconst diskon2 = true;\n\nconsole.log("Kasus 1:", diskon1);\nconsole.log("Kasus 2:", diskon2);\n',
          expectedOutput: ['Kasus 1: true', 'Kasus 2: false'],
          hints: [
            'Perhatikan kata "minimal 100000": gunakan >= agar angka tepat 100000 tetap ikut true.',
            'Tulis: member1 && belanja1 >= 100000 (dan pola yang sama untuk kasus 2).',
          ],
          solution:
            'const member1 = true;\nconst belanja1 = 100000;\nconst member2 = true;\nconst belanja2 = 85000;\n\nconst diskon1 = member1 && belanja1 >= 100000;\nconst diskon2 = member2 && belanja2 >= 100000;\n\nconsole.log("Kasus 1:", diskon1);\nconsole.log("Kasus 2:", diskon2);',
        },
        {
          id: 'f05-m3-ex5',
          title: 'Peringatan Kasir Memakai || dan !',
          instruction:
            'Tampilkan peringatan (true) jika stok habis (stok === 0) ATAU toko sedang tidak buka (!tokoBuka). Hitung nilai perluPeringatan agar output:\nPeringatan: true\nBisa transaksi: false',
          difficulty: 3,
          starterCode:
            'const stok = 0;\nconst tokoBuka = true;\n\nconst perluPeringatan = false;\nconst bisaTransaksi = true;\n\nconsole.log("Peringatan:", perluPeringatan);\nconsole.log("Bisa transaksi:", bisaTransaksi);\n',
          expectedOutput: ['Peringatan: true', 'Bisa transaksi: false'],
          hints: [
            'Untuk perluPeringatan, gabungkan stok === 0 dan !tokoBuka dengan operator ||.',
            'Untuk bisaTransaksi, nilainya kebalikan dari perluPeringatan (gunakan !perluPeringatan).',
          ],
          solution:
            'const stok = 0;\nconst tokoBuka = true;\n\nconst perluPeringatan = stok === 0 || !tokoBuka;\nconst bisaTransaksi = !perluPeringatan;\n\nconsole.log("Peringatan:", perluPeringatan);\nconsole.log("Bisa transaksi:", bisaTransaksi);',
        },
      ],
      pitfalls: [
        {
          title: 'Tertukar antara = dan ===',
          mistake:
            'Menulis perbandingan memakai satu tanda sama dengan (=) yang sebenarnya bertujuan mengisi nilai ke variabel.',
          industryFix:
            'Ingat: = untuk mengisi nilai, === untuk membandingkan apakah nilai dan tipe datanya sama persis.',
        },
        {
          title: 'Memakai == sehingga "5" dianggap sama dengan 5',
          mistake:
            'Membandingkan input teks "5" == 5 lalu heran mengapa nilainya true dan merusak validasi kode produk.',
          industryFix:
            'Biasakan selalu memakai perbandingan ketat === dan !== di seluruh kode JavaScript.',
        },
        {
          title: 'Lupa tanda kurung pada rumus gabungan',
          mistake:
            'Menulis hargaA + hargaB * 2 padahal maksudnya kedua harga dijumlahkan dulu baru dikali 2.',
          industryFix:
            'Tambahkan tanda kurung: (hargaA + hargaB) * 2 agar urutan perhitungan jelas dan benar.',
        },
      ],
    },
    {
      id: 'f05-m4',
      code: '05.4',
      title: 'Mengolah Teks (String), Angka (Number) & Format Rupiah',
      summary:
        'Setelah sub-modul ini kamu bisa merangkai kalimat rapi dengan template literal, membersihkan teks dengan method string bawaan, mengonversi teks menjadi angka, dan membulatkan hitungan uang dengan aman.',
      estimatedMinutes: 150,
      paragraphs: [
        'Hampir semua data yang diketik pengguna lewat formulir web datang sebagai teks (string). Misalnya, spasi berlebih di pinggir kode SKU (Stock Keeping Unit — kode unik pengenal barang di toko, contohnya "  kpi-01  ") atau angka harga yang terbungkus kutip ("25000"). Kalau kita langsung menjumlahkan "25000" + 5000, JavaScript tidak menjumlahkannya menjadi 30000 melainkan menempelkannya menjadi "250005000"!',
        'Untuk menyusun teks dengan rapi tanpa banyak tanda tambah (+), kita memakai template literal yang dibungkus tanda backtick (` — tombol di sebelah kiri angka 1 di keyboard). Di dalam backtick, kita bisa menyisipkan variabel atau hitungan memakai ${...}, misalnya `${nama} - Rp ${harga}`.',
        'JavaScript juga menyediakan alat bantu (method) bawaan langsung pada string: .length untuk menghitung jumlah karakter, .trim() untuk membuang spasi di awal dan akhir, .toUpperCase() dan .toLowerCase() untuk menyeragamkan huruf besar/kecil, serta .includes("kata") untuk mengecek apakah teks mengandung kata tertentu.',
        'Untuk angka dan uang, ada satu rahasia klasik komputer: 0.1 + 0.2 di JavaScript menghasilkan 0.30000000000000004 karena komputer menyimpan pecahan desimal (sering disebut float) dalam bilangan biner (sistem angka 0 dan 1)! Karena itu, di TokoKarsa POS kita selalu menyimpan harga Rupiah sebagai bilangan bulat (sering disebut integer, tanpa desimal). Saat menghitung persen pajak atau diskon, bulatkan hasilnya dengan Math.round() (pembulatan terdekat), Math.floor() (ke bawah), atau Math.ceil() (ke atas). Untuk tampilan desimal tetap (misal rasio atau berat), pakai .toFixed(2). Coba sendiri: ketik console.log(0.1 + 0.2) di console browser untuk melihat langsung hasilnya.',
      ],
      analogy:
        'Template literal ibarat formulir cetak struk yang sudah punya titik-titik kosong (${nama}, ${harga}) untuk langsung diisi. Sementara Math.round() ibarat aturan pembulatan kasir agar tagihan tidak berujung pecahan sen seperti Rp 11.100,000000000002.',
      bullets: [
        'Gunakan backtick (`) dan ${variabel} untuk menyusun kalimat dengan rapi.',
        'Bersihkan input pengguna dengan .trim() lalu seragamkan hurufnya memakai .toLowerCase() atau .toUpperCase().',
        'Ubah teks angka menjadi number sungguhan dengan Number("25000") sebelum berhitung.',
        '0.1 + 0.2 tidak persis 0.3 karena representasi biner (0 dan 1); untuk uang Rupiah selalu gunakan bilangan bulat (integer) dan Math.round().',
        'Untuk menampilkan angka dengan format titik ribuan Indonesia di aplikasi nyata, nanti kamu juga bisa mengenal angka.toLocaleString("id-ID"), misalnya (45000).toLocaleString("id-ID") menghasilkan teks "45.000".',
      ],
      table: {
        caption: 'Tabel 5.3 — Method String & Pembantu Angka yang Paling Sering Dipakai',
        headers: ['Perintah', 'Contoh', 'Hasil', 'Kegunaan di TokoKarsa'],
        rows: [
          ['.length', '"KPI-01".length', '6', 'Cek panjang kode SKU atau PIN'],
          ['.trim()', '"  kopi  ".trim()', '"kopi"', 'Hapus spasi tak sengaja di pinggir input'],
          ['.toUpperCase()', '"kpi-01".toUpperCase()', '"KPI-01"', 'Seragamkan format kode SKU'],
          ['.toLowerCase()', '"Kopi".toLowerCase()', '"kopi"', 'Pencarian tidak peka huruf besar/kecil'],
          ['.includes()', '"kopi susu".includes("kopi")', 'true', 'Cari kata kunci di nama produk'],
          ['Number()', 'Number("25000")', '25000', 'Ubah input teks menjadi angka'],
          ['Math.round()', 'Math.round(9999.6)', '10000', 'Bulatkan PPN/diskon ke Rupiah terdekat'],
          ['.toFixed(2)', '(0.1 + 0.2).toFixed(2)', '"0.30"', 'Tampilkan 2 angka desimal (hasil berupa string)'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Merapikan SKU, Harga & PPN 11%',
        language: 'javascript',
        caption:
          'Lihat cara menggabungkan trim, toUpperCase, Number, Math.round, dan template literal.',
        lines: [
          {
            code: 'const rawSku = "  kpi-01  ";',
            syntaxFocus: 'Input teks dengan spasi berlebih',
            explanation:
              'Menyimulasikan kode SKU yang diketik kasir dengan spasi tidak sengaja di depan dan belakang.',
            whyUsed:
              'Masalah ini sangat sering terjadi saat kasir menempelkan (paste) kode dari catatan.',
          },
          {
            code: 'const skuBersih = rawSku.trim().toUpperCase();',
            syntaxFocus: 'Method chaining (.trim().toUpperCase())',
            explanation:
              'Method chaining berarti menjalankan beberapa method berurutan dengan tanda titik: pertama spasi pinggir dibuang menjadi "kpi-01", lalu langsung diubah menjadi huruf kapital "KPI-01".',
            whyUsed:
              'Memastikan kode SKU selalu konsisten dan mudah dicocokkan.',
          },
          {
            code: 'const inputHarga = "45450";',
            syntaxFocus: 'Angka yang masih berbentuk string',
            explanation:
              'Nilai 45450 masih dibungkus tanda kutip sehingga belum aman dipakai untuk penjumlahan.',
            whyUsed:
              'Mewakili data teks yang berasal dari kotak input pengguna.',
          },
          {
            code: 'const harga = Number(inputHarga);',
            syntaxFocus: 'Konversi Number(...)',
            explanation:
              'Mengubah string "45450" menjadi bilangan number 45450.',
            whyUsed:
              'Menghindari bug penempelan teks saat harga dijumlahkan dengan pajak.',
          },
          {
            code: 'const ppn = Math.round(harga * 0.11);',
            syntaxFocus: 'Math.round() untuk PPN 11%',
            explanation:
              'Perkalian 45450 * 0.11 menghasilkan 4999.5 (angka pecahan/float); Math.round() membulatkannya ke bilangan bulat (integer) Rupiah terdekat yaitu 5000.',
            whyUsed:
              'Mencegah angka pecahan desimal aneh akibat perkalian float di JavaScript.',
          },
          {
            code: 'const total = harga + ppn;',
            syntaxFocus: 'Penjumlahan angka bulat',
            explanation: 'Menjumlahkan 45450 + 5000 menjadi 50450.',
            whyUsed: 'Karena keduanya sudah bertipe number, tanda + benar-benar menjumlahkan.',
          },
          {
            code: 'console.log(`${skuBersih}: Rp ${total}`);',
            syntaxFocus: 'Template literal (`...${...}`)',
            explanation:
              'Menyisipkan skuBersih dan total ke dalam teks memakai backtick sehingga tercetak "KPI-01: Rp 50450".',
            whyUsed:
              'Jauh lebih ringkas dan mudah dibaca daripada merangkai banyak tanda +.',
          },
        ],
      },
      exercises: [
        {
          id: 'f05-m4-ex1',
          title: 'Rakit Label Harga dengan Template Literal',
          instruction:
            'Ubah baris console.log agar memakai template literal (backtick `...`) sehingga output tercetak persis:\nKopi Arabika - Rp 45000',
          difficulty: 1,
          starterCode:
            'const nama = "Kopi Arabika";\nconst harga = 45000;\n\n// Ganti teks di bawah memakai backtick (`) dan ${...}\nconsole.log("nama - Rp harga");\n',
          expectedOutput: ['Kopi Arabika - Rp 45000'],
          hints: [
            'Ganti tanda kutip ganda " menjadi backtick ` (sebelah kiri angka 1).',
            'Tulis: console.log(`${nama} - Rp ${harga}`);',
          ],
          solution:
            'const nama = "Kopi Arabika";\nconst harga = 45000;\n\nconsole.log(`${nama} - Rp ${harga}`);',
        },
        {
          id: 'f05-m4-ex2',
          title: 'Bersihkan Input SKU & Cek Panjangnya',
          instruction:
            'Rapikan inputSku ("  kpi-01  ") dengan membuang spasi pinggir (.trim()) dan mengubah ke huruf kapital (.toUpperCase()). Cetak SKU bersih dan panjang karakternya sehingga output:\nSKU: KPI-01\nPanjang: 6',
          difficulty: 2,
          starterCode:
            'const inputSku = "  kpi-01  ";\n\nconst skuBersih = inputSku;\nconst panjangSku = skuBersih.length;\n\nconsole.log(`SKU: ${skuBersih}`);\nconsole.log(`Panjang: ${panjangSku}`);\n',
          expectedOutput: ['SKU: KPI-01', 'Panjang: 6'],
          hints: [
            'Gunakan .trim() untuk menghapus spasi di awal dan akhir string.',
            'Rangkai dengan .toUpperCase(): const skuBersih = inputSku.trim().toUpperCase();',
          ],
          solution:
            'const inputSku = "  kpi-01  ";\n\nconst skuBersih = inputSku.trim().toUpperCase();\nconst panjangSku = skuBersih.length;\n\nconsole.log(`SKU: ${skuBersih}`);\nconsole.log(`Panjang: ${panjangSku}`);',
        },
        {
          id: 'f05-m4-ex3',
          title: 'Bulatkan PPN 11% & Rapikan 0.1 + 0.2',
          instruction:
            'Hitung PPN 11% dari harga 15550 (hasil mentahnya 1710.5) lalu bulatkan ke Rupiah terdekat memakai Math.round(). Selain itu rapikan hasil 0.1 + 0.2 menjadi 2 angka desimal dengan .toFixed(2). Output harus:\nPPN: 1711\nDesimal rapi: 0.30',
          difficulty: 2,
          starterCode:
            'const harga = 15550;\n\nconst ppn = harga * 0.11;\nconst desimalRapi = 0.1 + 0.2;\n\nconsole.log(`PPN: ${ppn}`);\nconsole.log(`Desimal rapi: ${desimalRapi}`);\n',
          expectedOutput: ['PPN: 1711', 'Desimal rapi: 0.30'],
          hints: [
            'Tanpa Math.round(), 15550 * 0.11 menghasilkan 1710.5 (belum bulat). Bungkus dengan Math.round(harga * 0.11).',
            'Bungkus penjumlahan desimal dalam kurung sebelum .toFixed(2): (0.1 + 0.2).toFixed(2).',
          ],
          solution:
            'const harga = 15550;\n\nconst ppn = Math.round(harga * 0.11);\nconst desimalRapi = (0.1 + 0.2).toFixed(2);\n\nconsole.log(`PPN: ${ppn}`);\nconsole.log(`Desimal rapi: ${desimalRapi}`);',
        },
        {
          id: 'f05-m4-ex4',
          title: 'Konversi Harga Teks & Cek Kata Kunci Produk',
          instruction:
            'Ubah teksHarga ("25000") menjadi angka memakai Number(...), tambahkan biayaOngkir (5000), lalu cek apakah namaProduk ("Es Kopi Susu") mengandung kata "kopi" tanpa memedulikan huruf besar/kecil. Output harus:\nTotal: Rp 30000\nAda kopi: true',
          difficulty: 3,
          starterCode:
            'const teksHarga = "25000";\nconst biayaOngkir = 5000;\nconst namaProduk = "Es Kopi Susu";\n\nconst total = teksHarga + biayaOngkir;\nconst adaKopi = namaProduk.includes("kopi");\n\nconsole.log(`Total: Rp ${total}`);\nconsole.log(`Ada kopi: ${adaKopi}`);\n',
          expectedOutput: ['Total: Rp 30000', 'Ada kopi: true'],
          hints: [
            'Ubah teksHarga memakai Number(teksHarga) sebelum ditambah biayaOngkir.',
            'Ubah namaProduk ke huruf kecil dulu: namaProduk.toLowerCase().includes("kopi").',
          ],
          solution:
            'const teksHarga = "25000";\nconst biayaOngkir = 5000;\nconst namaProduk = "Es Kopi Susu";\n\nconst total = Number(teksHarga) + biayaOngkir;\nconst adaKopi = namaProduk.toLowerCase().includes("kopi");\n\nconsole.log(`Total: Rp ${total}`);\nconsole.log(`Ada kopi: ${adaKopi}`);',
        },
      ],
      pitfalls: [
        {
          title: 'Memakai kutip biasa untuk template literal',
          mistake:
            'Menulis console.log("Rp ${harga}") sehingga yang muncul justru tulisan mentah Rp ${harga}.',
          industryFix:
            'Pastikan memakai tanda backtick (`) di awal dan akhir teks bila ingin menyisipkan ${...}.',
        },
        {
          title: 'Menjumlahkan string angka dengan number',
          mistake:
            'Menulis "25000" + 5000 yang menghasilkan teks "250005000" bukannya angka 30000.',
          industryFix:
            'Selalu konversi teks menjadi angka terlebih dahulu memakai Number(teksHarga) sebelum penjumlahan.',
        },
        {
          title: 'Mengira hasil .toFixed(2) adalah angka',
          mistake:
            'Memanggil (10.5).toFixed(2) + 1 yang malah mencetak "10.501" karena .toFixed() mengembalikan string.',
          industryFix:
            'Gunakan .toFixed() hanya saat menampilkan hasil akhir ke layar; untuk hitungan uang pakai Math.round().',
        },
      ],
    },
    {
      id: 'f05-m5',
      code: '05.5',
      title: 'Percabangan: if / else, switch, Ternary & Truthy/Falsy',
      summary:
        'Setelah sub-modul ini kamu bisa membuat keputusan otomatis di program menggunakan if / else if / else, switch, operator ternary, serta menghindari jebakan nilai truthy dan falsy.',
      estimatedMinutes: 180,
      paragraphs: [
        'Tanpa percabangan, semua baris kode dijalankan secara kaku tanpa memandang kondisi. Di dunia nyata, kasir harus mengambil keputusan: kalau uang pelanggan cukup, cetak kembalian; kalau kurang, tampilkan peringatan kekurangan uang. Di JavaScript kita memakai if, else if, dan else.',
        'Jika kamu memeriksa banyak pilihan nilai yang pasti dari satu variabel yang sama—misalnya kode metode bayar "TUNAI", "QRIS", atau "DEBIT"—struktur switch bisa membuat kode lebih rapi. Jangan lupa menulis break di akhir tiap case agar program tidak terus meluncur menjalankan case di bawahnya (istilahnya fall-through), serta sediakan default sebagai penjaga bila nilainya tidak dikenal.',
        'Untuk keputusan dua cabang yang sangat singkat (misalnya menentukan teks "Tersedia" atau "Habis"), ada bentuk ringkas bernama operator ternary: kondisi ? nilaiJikaTrue : nilaiJikaFalse. Gunakan ternary hanya untuk pilihan pendek agar kode tetap mudah dibaca.',
        'Hal penting terakhir adalah konsep truthy dan falsy. Saat diletakkan di dalam if (nilai), JavaScript memiliki enam nilai falsy yang paling sering ditemui yang otomatis dinilai sebagai false: false, 0, "" (teks kosong), null, undefined, dan NaN (singkatan dari Not a Number — hasil operasi angka yang gagal, misalnya Number("kopi")). Selain keenam nilai ini (dan bentuk angka khusus seperti -0 serta 0n), nilai lainnya umumnya dianggap true (truthy). Hati-hati: karena angka 0 bersifat falsy, memeriksa if (diskon) akan mengira diskon 0 tidak ada! Untuk angka, selalu bandingkan secara eksplisit seperti diskon >= 0 atau catatan === "". Coba sendiri: ubah nilai belanja dan metode bayar di contoh kode di bawah untuk menguji semua cabang.',
      ],
      analogy:
        'Percabangan seperti persimpangan lampu lalu lintas di meja kasir. Setiap transaksi tiba di persimpangan dan membaca rambu syarat (if): kalau belanjanya besar, belok ke jalur diskon 15%; kalau sedang, belok ke jalur 10%; kalau kecil, lurus saja ke jalur tanpa diskon.',
      bullets: [
        'Pada if / else if / else, hanya SATU cabang pertama yang bernilai true yang akan dijalankan.',
        'Urutkan syarat angka dari yang paling besar ke kecil (cek >= 200000 dulu sebelum >= 100000).',
        'Selalu tambahkan break di setiap case pada switch agar tidak terjadi fall-through (meluncur ke case berikutnya).',
        'Enam nilai falsy yang paling umum: false, 0, "", null, undefined, dan NaN (selain angka khusus -0 dan 0n).',
        'Jangan mengandalkan if (angka) bila 0 adalah nilai yang sah; tulis perbandingan eksplisit seperti stok > 0.',
      ],
      table: {
        caption: 'Tabel 5.4 — Kapan Memakai if/else, switch, atau Ternary',
        headers: ['Struktur', 'Cocok Dipakai Saat', 'Contoh Kasus Kasir'],
        rows: [
          ['if / else if / else', 'Cek rentang angka atau banyak syarat && / ||', 'Diskon bertingkat >= 200000 dan >= 100000'],
          ['switch / case', 'Membandingkan 1 variabel ke daftar pilihan tetap', 'Label metode bayar TUNAI / QRIS / DEBIT'],
          ['Ternary (? :)', 'Pilihan 2 hasil yang pendek dalam satu baris', 'stok > 0 ? "Tersedia" : "Habis"'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Diskon Bertingkat & Metode Bayar',
        language: 'javascript',
        caption:
          'Perhatikan urutan syarat dari besar ke kecil serta penggunaan break pada switch.',
        lines: [
          {
            code: 'const belanja = 150000;',
            syntaxFocus: 'Nilai yang diuji',
            explanation: 'Total belanja pelanggan saat ini sebesar 150000 Rupiah.',
            whyUsed: 'Akan menentukan besaran persentase diskon.',
          },
          {
            code: 'let persenDiskon = 0;',
            syntaxFocus: 'Variabel penampung hasil',
            explanation:
              'Disiapkan dengan nilai awal 0 dan memakai let karena isinya akan diisi sesuai cabang yang cocok.',
            whyUsed:
              'Memastikan variabel tetap bernilai aman (0) meski tidak ada syarat diskon yang terpenuhi.',
          },
          {
            code: 'if (belanja >= 200000) {',
            syntaxFocus: 'if (syarat tertinggi dulu)',
            explanation:
              'Memeriksa batas tertinggi terlebih dahulu. Untuk 150000, hasilnya false sehingga dilewati.',
            whyUsed:
              'Jika >= 100000 ditaruh di atas, belanja 250000 akan berhenti di cabang 10% dan tidak pernah mencapai 15%.',
          },
          {
            code: '  persenDiskon = 15;',
            syntaxFocus: 'Blok cabang pertama',
            explanation: 'Hanya dijalankan jika belanja >= 200000.',
            whyUsed: 'Menetapkan diskon 15%.',
          },
          {
            code: '} else if (belanja >= 100000) {',
            syntaxFocus: 'else if (cabang kedua)',
            explanation:
              'Karena 150000 >= 100000 bernilai true, cabang ini dijalankan dan cabang else dilewati.',
            whyUsed: 'Menangani rentang belanja menengah.',
          },
          {
            code: '  persenDiskon = 10;',
            syntaxFocus: 'Isi diskon 10%',
            explanation: 'Mengubah persenDiskon menjadi 10.',
            whyUsed: 'Memberikan potongan sesuai aturan TokoKarsa.',
          },
          {
            code: '} else {',
            syntaxFocus: 'else (cabang cadangan)',
            explanation: 'Dijalankan hanya bila semua syarat di atas false.',
            whyUsed: 'Menjaga alur tetap tertangani untuk nominal kecil.',
          },
          {
            code: '  persenDiskon = 0;',
            syntaxFocus: 'Tanpa diskon',
            explanation: 'Memastikan diskon tetap 0.',
            whyUsed: 'Memperjelas maksud bisnis kepada pembaca kode.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup blok if',
            explanation: 'Menutup seluruh rangkaian if / else if / else.',
            whyUsed: 'Wajib ada pasangan kurung kurawal tutup.',
          },
          {
            code: 'const metode = "QRIS";',
            syntaxFocus: 'Variabel metode bayar',
            explanation: 'Menyimpan pilihan metode pembayaran pelanggan.',
            whyUsed: 'Akan dicocokkan dengan struktur switch di bawahnya.',
          },
          {
            code: 'switch (metode) {',
            syntaxFocus: 'switch (nilai)',
            explanation:
              'Membandingkan isi metode secara ketat (===) terhadap setiap case di dalamnya.',
            whyUsed: 'Lebih rapi dibaca dibanding banyak else if untuk satu variabel.',
          },
          {
            code: '  case "TUNAI":',
            syntaxFocus: 'case "TUNAI"',
            explanation: 'Tidak cocok dengan "QRIS", sehingga dilewati.',
            whyUsed: 'Menangani pembayaran uang kertas.',
          },
          {
            code: '    console.log("Bayar di laci kasir");',
            syntaxFocus: 'Aksi TUNAI',
            explanation: 'Instruksi bila metode bernilai "TUNAI".',
            whyUsed: 'Memberi panduan singkat ke kasir.',
          },
          {
            code: '    break;',
            syntaxFocus: 'break wajib',
            explanation: 'Menghentikan switch segera setelah case yang cocok selesai.',
            whyUsed: 'Mencegah baris case di bawahnya ikut tercetak.',
          },
          {
            code: '  case "QRIS":',
            syntaxFocus: 'case "QRIS" (cocok)',
            explanation: 'Cocok dengan variabel metode sehingga baris di dalamnya dijalankan.',
            whyUsed: 'Menangani pembayaran non-tunai QRIS.',
          },
          {
            code: '    console.log("Scan QR di layar");',
            syntaxFocus: 'Aksi QRIS',
            explanation: 'Mencetak instruksi untuk pembayaran QRIS.',
            whyUsed: 'Output yang diharapkan untuk transaksi ini.',
          },
          {
            code: '    break;',
            syntaxFocus: 'break penutup QRIS',
            explanation: 'Keluar dari blok switch agar default tidak dijalankan.',
            whyUsed: 'Menjaga hanya satu instruksi metode bayar yang keluar.',
          },
          {
            code: '  default:',
            syntaxFocus: 'default (cabang cadangan)',
            explanation: 'Dijalankan bila tidak ada satu pun case yang cocok.',
            whyUsed: 'Menangkap nilai metode bayar yang tidak dikenal.',
          },
          {
            code: '    console.log("Metode belum didukung");',
            syntaxFocus: 'Pesan cadangan',
            explanation: 'Memberi informasi jelas bila metode tidak valid.',
            whyUsed: 'Mencegah transaksi diproses diam-diam tanpa status.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup switch',
            explanation: 'Menutup struktur switch.',
            whyUsed: 'Program berlanjut ke baris setelah switch.',
          },
          {
            code: 'const potongan = Math.round(belanja * (persenDiskon / 100));',
            syntaxFocus: 'Hitung potongan bulat',
            explanation: 'Menghitung 10% dari 150000 menjadi 15000.',
            whyUsed: 'Memastikan nilai potongan berupa bilangan bulat Rupiah.',
          },
          {
            code: 'console.log(`Diskon ${persenDiskon}%: Rp ${potongan}`);',
            syntaxFocus: 'Cetak hasil diskon',
            explanation: 'Mencetak: Diskon 10%: Rp 15000.',
            whyUsed: 'Menampilkan hasil akhir keputusan percabangan.',
          },
        ],
      },
      exercises: [
        {
          id: 'f05-m5-ex1',
          title: 'Cek Uang Tunai Cukup atau Kurang',
          instruction:
            'Gunakan if / else: jika uangBayar >= total, cetak "Lunas" dan "Kembalian: Rp <selisih>". Jika kurang, cetak "Uang kurang" dan "Kurang: Rp <kekurangan>". Output untuk total 35000 dan uangBayar 50000 harus:\nLunas\nKembalian: Rp 15000',
          difficulty: 1,
          starterCode:
            'const total = 35000;\nconst uangBayar = 50000;\n\n// Ubah syarat dan isi blok if / else di bawah\nif (false) {\n  console.log("Lunas");\n  console.log(`Kembalian: Rp ${uangBayar - total}`);\n} else {\n  console.log("Uang kurang");\n  console.log(`Kurang: Rp ${total - uangBayar}`);\n}\n',
          expectedOutput: ['Lunas', 'Kembalian: Rp 15000'],
          hints: [
            'Ganti false di dalam if (...) dengan kondisi perbandingan yang benar.',
            'Tulis: if (uangBayar >= total) { ... }',
          ],
          solution:
            'const total = 35000;\nconst uangBayar = 50000;\n\nif (uangBayar >= total) {\n  console.log("Lunas");\n  console.log(`Kembalian: Rp ${uangBayar - total}`);\n} else {\n  console.log("Uang kurang");\n  console.log(`Kurang: Rp ${total - uangBayar}`);\n}',
        },
        {
          id: 'f05-m5-ex2',
          title: 'Diskon Bertingkat TokoKarsa',
          instruction:
            'Lengkapi percabangan if / else if / else: belanja >= 200000 dapat 15%, belanja >= 100000 dapat 10%, lainnya 0%. Urutkan syarat dari terbesar ke terkecil! Untuk belanja 240000, output harus:\nPersen diskon: 15%\nPotongan: Rp 36000',
          difficulty: 2,
          starterCode:
            'const belanja = 240000;\nlet persen = 0;\n\n// Hati-hati urutan syarat diskon!\nif (belanja >= 100000) {\n  persen = 10;\n} else if (belanja >= 200000) {\n  persen = 15;\n} else {\n  persen = 0;\n}\n\nconst potongan = Math.round(belanja * (persen / 100));\nconsole.log(`Persen diskon: ${persen}%`);\nconsole.log(`Potongan: Rp ${potongan}`);\n',
          expectedOutput: ['Persen diskon: 15%', 'Potongan: Rp 36000'],
          hints: [
            'Di kode awal, belanja 240000 langsung lolos syarat >= 100000 dan berhenti di 10%.',
            'Tukar posisi cabang: cek belanja >= 200000 (15) dulu, baru belanja >= 100000 (10).',
          ],
          solution:
            'const belanja = 240000;\nlet persen = 0;\n\nif (belanja >= 200000) {\n  persen = 15;\n} else if (belanja >= 100000) {\n  persen = 10;\n} else {\n  persen = 0;\n}\n\nconst potongan = Math.round(belanja * (persen / 100));\nconsole.log(`Persen diskon: ${persen}%`);\nconsole.log(`Potongan: Rp ${potongan}`);',
        },
        {
          id: 'f05-m5-ex3',
          title: 'Label Metode Bayar dengan switch',
          instruction:
            'Perbaiki switch di bawah (tambahkan break yang kurang) agar untuk metode "QRIS", hanya tercetak satu baris: Scan kode QRIS',
          difficulty: 2,
          starterCode:
            'const metode = "QRIS";\n\nswitch (metode) {\n  case "TUNAI":\n    console.log("Terima uang tunai");\n    break;\n  case "QRIS":\n    console.log("Scan kode QRIS");\n  case "DEBIT":\n    console.log("Gesek kartu debit");\n    break;\n  default:\n    console.log("Metode tidak dikenal");\n}\n',
          expectedOutput: ['Scan kode QRIS'],
          hints: [
            'Di case "QRIS", tidak ada break sehingga program lanjut mencetak baris case "DEBIT".',
            'Tambahkan baris break; tepat setelah console.log("Scan kode QRIS");',
          ],
          solution:
            'const metode = "QRIS";\n\nswitch (metode) {\n  case "TUNAI":\n    console.log("Terima uang tunai");\n    break;\n  case "QRIS":\n    console.log("Scan kode QRIS");\n    break;\n  case "DEBIT":\n    console.log("Gesek kartu debit");\n    break;\n  default:\n    console.log("Metode tidak dikenal");\n}',
        },
        {
          id: 'f05-m5-ex4',
          title: 'Status Stok Ringkas Memakai Ternary',
          instruction:
            'Gunakan operator ternary (? :) untuk mengisi statusA ("Tersedia" jika stokA > 0, else "Habis") dan statusB dengan aturan yang sama. Untuk stokA = 5 dan stokB = 0, output harus:\nKopi: Tersedia\nRoti: Habis',
          difficulty: 2,
          starterCode:
            'const stokA = 5;\nconst stokB = 0;\n\nconst statusA = "Belum dicek";\nconst statusB = "Belum dicek";\n\nconsole.log(`Kopi: ${statusA}`);\nconsole.log(`Roti: ${statusB}`);\n',
          expectedOutput: ['Kopi: Tersedia', 'Roti: Habis'],
          hints: [
            'Format ternary: kondisi ? nilaiJikaBenar : nilaiJikaSalah.',
            'Tulis: const statusA = stokA > 0 ? "Tersedia" : "Habis"; (dan serupa untuk stokB).',
          ],
          solution:
            'const stokA = 5;\nconst stokB = 0;\n\nconst statusA = stokA > 0 ? "Tersedia" : "Habis";\nconst statusB = stokB > 0 ? "Tersedia" : "Habis";\n\nconsole.log(`Kopi: ${statusA}`);\nconsole.log(`Roti: ${statusB}`);',
        },
        {
          id: 'f05-m5-ex5',
          title: 'Hati-Hati Truthy/Falsy pada Diskon 0 dan Catatan Kosong',
          instruction:
            'Pada kode di bawah, diskon 0 dianggap tidak valid karena 0 adalah nilai falsy! Perbaiki pengecekan agar:\n- Bila catatan === "" cetak "Catatan: Tidak ada"\n- Bila diskon !== null && diskon !== undefined cetak "Diskon tercatat: 0%"',
          difficulty: 3,
          starterCode:
            'const catatan = "";\nconst diskon = 0;\n\nif (catatan) {\n  console.log(`Catatan: ${catatan}`);\n} else {\n  console.log("Catatan: Tidak ada");\n}\n\nif (diskon) {\n  console.log(`Diskon tercatat: ${diskon}%`);\n} else {\n  console.log("Diskon belum diisi");\n}\n',
          expectedOutput: ['Catatan: Tidak ada', 'Diskon tercatat: 0%'],
          hints: [
            'Variabel diskon bernilai 0, dan if (0) dinilai false oleh JavaScript.',
            'Ubah if (diskon) menjadi if (diskon !== null && diskon !== undefined).',
          ],
          solution:
            'const catatan = "";\nconst diskon = 0;\n\nif (catatan) {\n  console.log(`Catatan: ${catatan}`);\n} else {\n  console.log("Catatan: Tidak ada");\n}\n\nif (diskon !== null && diskon !== undefined) {\n  console.log(`Diskon tercatat: ${diskon}%`);\n} else {\n  console.log("Diskon belum diisi");\n}',
        },
      ],
      pitfalls: [
        {
          title: 'Urutan else if terbalik',
          mistake:
            'Menulis if (belanja >= 100000) di atas else if (belanja >= 200000) sehingga pelanggan belanja besar tidak pernah mendapat diskon tertinggi.',
          industryFix:
            'Selalu urutkan kondisi rentang angka dari batas paling tinggi ke paling rendah.',
        },
        {
          title: 'Lupa break pada switch',
          mistake:
            'Tidak menulis break di akhir case sehingga semua case di bawahnya ikut dijalankan sampai bertemu break berikutnya.',
          industryFix:
            'Biasakan langsung menulis break; setiap kali selesai membuat satu blok case.',
        },
        {
          title: 'Tertipu angka 0 yang falsy',
          mistake:
            'Memeriksa if (diskon) atau if (stok) sehingga nilai sah 0 dianggap "kosong / belum ada data".',
          industryFix:
            'Periksa secara eksplisit: diskon !== null && diskon !== undefined (atau stok >= 0).',
        },
      ],
    },
    {
      id: 'f05-m6',
      code: '05.6',
      title: 'Perulangan: for, while, do...while, break & continue',
      summary:
        'Setelah sub-modul ini kamu bisa mengulang perintah memakai for, while, dan do...while, mengakumulasi total belanja di variabel penampung, serta mengontrol alur loop dengan break dan continue.',
      estimatedMinutes: 180,
      paragraphs: [
        'Bayangkan kamu harus mencetak nomor antrean 1 sampai 50. Menulis 50 baris console.log sangat melelahkan dan rawan salah. Di sinilah perulangan (loop) bekerja: kamu cukup menulis satu blok instruksi lalu menyuruh komputer mengulanginya sesuai syarat yang diberikan.',
        'Perulangan for paling cocok ketika kamu sudah tahu berapa kali harus mengulang. Bagian kepalanya punya tiga unsur yang dipisah titik koma: nilai awal (let i = 1), syarat lanjut (i <= 5), dan perubahan tiap putaran (i++ yang berarti tambah 1). Kita juga bisa menyiapkan variabel penampung di luar loop (misalnya let total = 0;) untuk menjumlahkan nilai sedikit demi sedikit di setiap putaran.',
        'Perulangan while cocok ketika jumlah putarannya belum pasti dan bergantung pada suatu kondisi (misalnya kurangi stok selama stok > 0). Ada pula do...while dengan bentuk do { ... } while (syarat); yang menjalankan blok perintahnya MINIMAL SATU KALI dulu, baru memeriksa kondisi di akhir.',
        'Di dalam loop, kata kunci continue melompati sisa kode pada putaran (iterasi) saat ini lalu lanjut ke putaran berikutnya (misalnya melewati barang rusak). Sementara break langsung menghentikan seluruh perulangan seketika. Pastikan kondisi while atau for selalu mendekati titik berhenti agar tidak terjadi infinite loop (perulangan tak pernah berhenti yang membuat browser atau terminal macet). Coba sendiri: pelajari contoh for, continue, break, while, dan do...while pada bedah kode di bawah, lalu ubah angka batasnya untuk melihat perubahan output.',
      ],
      analogy:
        'Loop seperti kasir yang memindai 5 barang di keranjang satu per satu. Variabel total adalah layar subtotal yang dimulai dari Rp 0; setiap kali satu barang lewat bunyi "bip", harga barang itu ditambahkan ke total. Kalau ada barang rusak, kasir melompatinya (continue); kalau pembeli bilang sudah cukup, kasir langsung berhenti (break).',
      bullets: [
        'Gunakan for bila jumlah putaran jelas (misal 1 sampai 5).',
        'i++ adalah singkatan rapi dari i = i + 1.',
        'Gunakan while bila berhenti berdasarkan kondisi (pastikan variabel kondisi diubah di dalam loop!).',
        'do...while selalu dijalankan minimal 1 kali sebelum mengecek kondisi.',
        'continue melewati 1 putaran; break menghentikan seluruh perulangan.',
      ],
      table: {
        caption: 'Tabel 5.5 — Jenis Perulangan & Pengendali Loop',
        headers: ['Perintah', 'Ciri Utama', 'Contoh Penggunaan TokoKarsa'],
        rows: [
          ['for', 'Tahu pasti batas awal, syarat & langkah', 'Cetak antrean #1 sampai #5'],
          ['while', 'Cek syarat dulu sebelum tiap putaran', 'Proses pengurangan stok selama stok > 0'],
          ['do...while', 'Jalan minimal 1x lalu cek syarat', 'Tampilkan menu kasir minimal sekali'],
          ['continue', 'Lewati sisa baris putaran ini', 'Abaikan item nomor tertentu yang rusak'],
          ['break', 'Hentikan seluruh loop sekarang juga', 'Berhenti saat kuota promo tercapai'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: for, continue, break, while & do...while',
        language: 'javascript',
        caption:
          'Satu contoh utuh yang memperlihatkan semua jenis perulangan dasar sebelum kamu masuk ke latihan.',
        lines: [
          {
            code: 'const hargaPerItem = 15000;',
            syntaxFocus: 'Harga tetap per item',
            explanation: 'Harga satu item kopi sebesar 15000 Rupiah.',
            whyUsed: 'Akan ditambahkan ke total pada setiap putaran (iterasi) yang tidak dilewati.',
          },
          {
            code: 'let total = 0;',
            syntaxFocus: 'Variabel accumulator di luar loop',
            explanation:
              'Dimulai dari 0 dan memakai let karena nilainya terus bertambah tiap putaran.',
            whyUsed:
              'Jika ditaruh di dalam loop, total akan kembali ke 0 di setiap putaran.',
          },
          {
            code: 'for (let i = 1; i <= 5; i++) {',
            syntaxFocus: 'for (awal; syarat; langkah)',
            explanation:
              'Mulai dari i = 1, ulangi selama i <= 5, dan naikkan i sebesar 1 setiap selesai satu iterasi.',
            whyUsed: 'Cocok saat jumlah batas putaran sudah diketahui sejak awal.',
          },
          {
            code: '  if (i === 2) { continue; }',
            syntaxFocus: 'continue (lewati 1 iterasi)',
            explanation:
              'Saat i bernilai 2, sisa baris di dalam loop dilewati sehingga item #2 tidak ditambahkan ke total.',
            whyUsed: 'Berguna untuk melewati satu item rusak tanpa menghentikan seluruh loop.',
          },
          {
            code: '  if (i === 4) { break; }',
            syntaxFocus: 'break (hentikan seluruh loop)',
            explanation:
              'Saat i bernilai 4, seluruh perulangan for langsung berhenti seketika (item #4 dan #5 tidak diproses).',
            whyUsed: 'Berguna saat kuota sudah tercapai atau batas berhenti mendadak terpenuhi.',
          },
          {
            code: '  total = total + hargaPerItem;',
            syntaxFocus: 'Akumulasi bertahap',
            explanation:
              'Menambahkan 15000 untuk item #1 (15000) dan item #3 (30000).',
            whyUsed: 'Pola dasar menghitung jumlah total belanja maupun stok.',
          },
          {
            code: '  console.log(`Item #${i} -> Total: Rp ${total}`);',
            syntaxFocus: 'Jejak tiap iterasi',
            explanation:
              'Menampilkan perkembangan total belanja hanya untuk item yang benar-benar diproses (#1 dan #3).',
            whyUsed: 'Memudahkan melihat efek continue dan break saat kode dijalankan.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup blok loop for',
            explanation: 'Menandai akhir blok instruksi yang diulang oleh for.',
            whyUsed: 'Program lanjut ke bagian while di bawah.',
          },
          {
            code: 'let stok = 2;',
            syntaxFocus: 'Nilai awal untuk while',
            explanation: 'Menyimulasikan sisa stok 2 buah.',
            whyUsed: 'while akan menguji syarat stok > 0 sebelum setiap putaran.',
          },
          {
            code: 'while (stok > 0) {',
            syntaxFocus: 'while (syarat)',
            explanation:
              'Selama stok masih lebih besar dari 0, blok kode di dalamnya terus diulang.',
            whyUsed: 'Cocok ketika jumlah putaran bergantung pada kondisi yang berubah.',
          },
          {
            code: '  stok = stok - 1;',
            syntaxFocus: 'Perubahan syarat (wajib!)',
            explanation: 'Mengurangi stok 1 setiap putaran agar akhirnya mencapai 0.',
            whyUsed: 'Mencegah infinite loop (perulangan yang tidak pernah berhenti).',
          },
          {
            code: '  console.log(`Sisa stok: ${stok}`);',
            syntaxFocus: 'Cetak sisa stok',
            explanation: 'Mencetak "Sisa stok: 1" lalu "Sisa stok: 0".',
            whyUsed: 'Menunjukkan proses pengurangan bertahap hingga berhenti.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup blok while',
            explanation: 'Saat stok menjadi 0, syarat stok > 0 bernilai false dan loop selesai.',
            whyUsed: 'Program lanjut ke contoh do...while.',
          },
          {
            code: 'let coba = 0;',
            syntaxFocus: 'Nilai awal do...while',
            explanation: 'Menghitung berapa kali menu kasir sempat ditampilkan.',
            whyUsed: 'Membuktikan blok do dijalankan minimal satu kali.',
          },
          {
            code: 'do {',
            syntaxFocus: 'Awal blok do...while',
            explanation: 'Blok di dalam do selalu dijalankan dulu tanpa mengecek syarat di awal.',
            whyUsed: 'Cocok untuk aksi yang pasti harus tampil minimal sekali (misal menu kasir).',
          },
          {
            code: '  coba = coba + 1;',
            syntaxFocus: 'Ubah penghitung di dalam do',
            explanation: 'Menambah nilai coba dari 0 menjadi 1.',
            whyUsed: 'Agar syarat di akhir bisa berhenti setelah satu kali jalan.',
          },
          {
            code: '  console.log(`Menu tampil ke-${coba}`);',
            syntaxFocus: 'Output minimal 1 kali',
            explanation: 'Mencetak "Menu tampil ke-1" meskipun syarat coba < 1 nanti bernilai false.',
            whyUsed: 'Menunjukkan perbedaan utama do...while dibandingkan while biasa.',
          },
          {
            code: '} while (coba < 1);',
            syntaxFocus: 'Pengecekan syarat di akhir (;)',
            explanation: 'Mengecek 1 < 1 (false), sehingga loop langsung berhenti setelah putaran pertama.',
            whyUsed: 'Perhatikan tanda titik koma (;) di akhir baris while pada do...while.',
          },
        ],
      },
      exercises: [
        {
          id: 'f05-m6-ex1',
          title: 'Cetak Nomor Antrean #1 sampai #5',
          instruction:
            'Ubah kondisi loop for agar mencetak 5 baris:\nAntrean #1\nAntrean #2\nAntrean #3\nAntrean #4\nAntrean #5',
          difficulty: 1,
          starterCode:
            '// Perbaiki nilai akhir syarat pada loop di bawah\nfor (let i = 1; i <= 3; i++) {\n  console.log(`Antrean #${i}`);\n}\n',
          expectedOutput: [
            'Antrean #1',
            'Antrean #2',
            'Antrean #3',
            'Antrean #4',
            'Antrean #5',
          ],
          hints: [
            'Loop saat ini berhenti di angka 3 karena syaratnya i <= 3.',
            'Ubah i <= 3 menjadi i <= 5.',
          ],
          solution:
            'for (let i = 1; i <= 5; i++) {\n  console.log(`Antrean #${i}`);\n}',
        },
        {
          id: 'f05-m6-ex2',
          title: 'Akumulasi Total Belanja 4 Kopi',
          instruction:
            'Hitung total belanja 4 bungkus kopi seharga Rp15000 memakai loop for dan variabel penampung let total = 0 di luar loop. Output harus:\nTotal belanja: Rp 60000',
          difficulty: 2,
          starterCode:
            'const hargaKopi = 15000;\nlet total = 0;\n\nfor (let i = 1; i <= 4; i++) {\n  // Tambahkan hargaKopi ke total pada setiap putaran\n}\n\nconsole.log(`Total belanja: Rp ${total}`);\n',
          expectedOutput: ['Total belanja: Rp 60000'],
          hints: [
            'Di dalam kurung kurawal for, perbarui nilai variabel total.',
            'Tulis: total = total + hargaKopi;',
          ],
          solution:
            'const hargaKopi = 15000;\nlet total = 0;\n\nfor (let i = 1; i <= 4; i++) {\n  total = total + hargaKopi;\n}\n\nconsole.log(`Total belanja: Rp ${total}`);',
        },
        {
          id: 'f05-m6-ex3',
          title: 'Kurangi Stok Sampai Habis dengan while',
          instruction:
            'Gunakan loop while untuk menyimulasikan penjualan stok dari 5 sampai 0. Pada setiap putaran kurangi stok sebanyak 1, lalu cetak sisa stoknya. Akhiri di luar loop dengan "Stok habis". Output:\nSisa stok: 4\nSisa stok: 3\nSisa stok: 2\nSisa stok: 1\nSisa stok: 0\nStok habis',
          difficulty: 2,
          starterCode:
            'let stok = 5;\n\n// Ubah syarat dan kurangi stok di dalam loop while\nwhile (false) {\n  stok = stok - 1;\n  console.log(`Sisa stok: ${stok}`);\n}\n\nconsole.log("Stok habis");\n',
          expectedOutput: [
            'Sisa stok: 4',
            'Sisa stok: 3',
            'Sisa stok: 2',
            'Sisa stok: 1',
            'Sisa stok: 0',
            'Stok habis',
          ],
          hints: [
            'Loop harus terus berjalan selama stok masih lebih besar dari 0.',
            'Ubah while (false) menjadi while (stok > 0).',
          ],
          solution:
            'let stok = 5;\n\nwhile (stok > 0) {\n  stok = stok - 1;\n  console.log(`Sisa stok: ${stok}`);\n}\n\nconsole.log("Stok habis");',
        },
        {
          id: 'f05-m6-ex4',
          title: 'Lewati Item Rusak (continue) & Berhenti Dini (break)',
          instruction:
            'Pada loop 1 sampai 7: lewati item nomor 3 (jangan dicetak) memakai continue, dan berhenti sebelum mencetak item nomor 5 memakai break. Output harus:\nProses item #1\nProses item #2\nProses item #4',
          difficulty: 3,
          starterCode:
            'for (let i = 1; i <= 7; i++) {\n  // Tambahkan if untuk continue saat i === 3 dan break saat i === 5\n  console.log(`Proses item #${i}`);\n}\n',
          expectedOutput: ['Proses item #1', 'Proses item #2', 'Proses item #4'],
          hints: [
            'Tulis if (i === 3) { continue; } sebelum console.log.',
            'Tulis if (i === 5) { break; } sebelum console.log.',
          ],
          solution:
            'for (let i = 1; i <= 7; i++) {\n  if (i === 3) {\n    continue;\n  }\n  if (i === 5) {\n    break;\n  }\n  console.log(`Proses item #${i}`);\n}',
        },
        {
          id: 'f05-m6-ex5',
          title: 'FizzBuzz Versi TokoKarsa (1–15)',
          instruction:
            'Loop nomor transaksi dari 1 sampai 15. Jika kelipatan 3 DAN 5 cetak "Kupon Spesial", jika kelipatan 3 cetak "Diskon", jika kelipatan 5 cetak "Bonus", selainnya cetak angkanya.',
          difficulty: 3,
          starterCode:
            'for (let i = 1; i <= 15; i++) {\n  // Lengkapi aturan kelipatan 3 & 5, 3, lalu 5\n  console.log(i);\n}\n',
          expectedOutput: [
            '1',
            '2',
            'Diskon',
            '4',
            'Bonus',
            'Diskon',
            '7',
            '8',
            'Diskon',
            'Bonus',
            '11',
            'Diskon',
            '13',
            '14',
            'Kupon Spesial',
          ],
          hints: [
            'Cek syarat gabungan i % 3 === 0 && i % 5 === 0 PALING ATAS agar angka 15 tidak berhenti di "Diskon".',
            'Gunakan urutan: if (i % 3 === 0 && i % 5 === 0) ... else if (i % 3 === 0) ... else if (i % 5 === 0) ... else ...',
          ],
          solution:
            'for (let i = 1; i <= 15; i++) {\n  if (i % 3 === 0 && i % 5 === 0) {\n    console.log("Kupon Spesial");\n  } else if (i % 3 === 0) {\n    console.log("Diskon");\n  } else if (i % 5 === 0) {\n    console.log("Bonus");\n  } else {\n    console.log(i);\n  }\n}',
        },
      ],
      pitfalls: [
        {
          title: 'Infinite loop di perulangan while',
          mistake:
            'Menulis while (stok > 0) tetapi lupa mengurangi stok di dalam loop sehingga program berjalan selamanya dan macet.',
          industryFix:
            'Selalu pastikan variabel yang diuji pada syarat while berubah mendekati batas berhenti di setiap putaran.',
        },
        {
          title: 'Bug off-by-one (< vs <=)',
          mistake:
            'Menulis for (let i = 1; i < 5; i++) padahal ingin mencetak angka 1 sampai 5, sehingga angka 5 tertinggal.',
          industryFix:
            'Periksa batas akhir dengan teliti: gunakan <= 5 jika angka 5 ikut diproses, atau < 5 jika mulai dari 0.',
        },
        {
          title: 'Menaruh let total = 0 di dalam loop',
          mistake:
            'Mendeklarasikan let total = 0 di dalam kurung kurawal for sehingga nilainya selalu direset setiap putaran.',
          industryFix:
            'Deklarasikan variabel penampung di luar (sebelum) blok perulangan.',
        },
      ],
    },
    {
      id: 'f05-m7',
      code: '05.7',
      title: 'Debugging Dasar: Membaca Error, console.log Strategis & DevTools',
      summary:
        'Setelah sub-modul ini kamu bisa membaca jenis dan nomor baris pesan error, melacak bug logika memakai console.log berlabel, serta mengenal langkah memasang breakpoint di DevTools.',
      estimatedMinutes: 140,
      paragraphs: [
        'Mendapat error bukanlah tanda kamu gagal belajar ngoding—bahkan programmer senior pun melihat error setiap hari. Error justru adalah petunjuk paling jujur dari komputer. Saat pesan error muncul, selalu baca tiga bagiannya: (1) jenis error (misalnya ReferenceError), (2) alasan singkatnya (misal "hargaa is not defined"), dan (3) nomor baris tempat masalah terdeteksi.',
        'Tiga error klasik yang paling sering ditemui pemula adalah SyntaxError (salah tulis tata bahasa seperti lupa menutup tanda kurung atau kutip), ReferenceError (memanggil nama variabel yang belum dibuat atau salah ketik huruf besar/kecil), dan TypeError (melakukan hal yang tidak sesuai tipe data, misalnya mencoba mengubah nilai variabel const atau memanggil method pada null/undefined).',
        'Yang lebih menipu adalah bug logika: program berjalan tanpa pesan error merah, tetapi angkanya salah! Untuk melacaknya, pasang console.log berlabel di titik sebelum dan sesudah perhitungan penting—misalnya console.log("DEBUG subtotal:", subtotal, typeof subtotal);—supaya kamu bisa membandingkan dugaanmu dengan isi variabel yang sebenarnya.',
        'Coba sendiri di F05: ada dua cara yang langsung bisa kamu pakai sekarang. Pertama, di browser tekan F12 lalu buka tab Console, ketik perintah debugger; di antara baris kode percobaanmu agar eksekusi berhenti sementara di sana. Kedua, saat mengerjakan kasir.js di VS Code (Node.js), klik sebelah kiri nomor baris untuk memasang titik merah (breakpoint) lalu jalankan lewat menu Run and Debug untuk mengintip isi seluruh variabel satu per satu. Nanti saat kita mulai menyambungkan file .js ke HTML di Fase 07, kamu juga bisa memasang breakpoint langsung pada file .js sendiri di tab Sources browser.',
      ],
      analogy:
        'Debugging itu seperti kerja teknisi listrik di toko. Error merah ibarat sekring putus yang langsung menunjukkan ruang mana yang bermasalah. Bug logika lebih mirip kabel tertukar: lampu tetap menyala tapi salah sakelar—sehingga kita memasang alat ukur (console.log / breakpoint) di beberapa titik kabel sampai sumber masalahnya ketemu.',
      bullets: [
        'Saat melihat error merah, jangan panik: baca jenis error, pesan singkat, dan nomor barisnya dari atas ke bawah.',
        'Bila program tidak error tetapi hasilnya salah, cetak isi variabel DAN typeof-nya di titik sebelum rumus dijalankan.',
        'Perbaiki satu bug pada satu waktu, lalu jalankan ulang untuk memastikan perbaikannya benar.',
        'Hapus console.log("DEBUG ...") sementara setelah masalah selesai dipecahkan agar kode kembali bersih.',
      ],
      table: {
        caption: 'Tabel 5.6 — Tiga Error Klasik & Bug Logika yang Sering Terjadi',
        headers: ['Gejala / Error', 'Arti Singkat', 'Langkah Pertama yang Dicek'],
        rows: [
          ['SyntaxError', 'Salah tata bahasa penulisan kode', 'Cek tanda kurung (), {}, tanda kutip, atau koma yang kurang'],
          ['ReferenceError', 'Nama variabel tidak ditemukan', 'Cek salah eja nama variabel atau huruf besar/kecil'],
          ['TypeError', 'Operasi tidak cocok dengan tipe data', 'Cek apakah mengubah const atau mengakses nilai null/undefined'],
          ['Bug Logika', 'Tidak ada error merah, tapi hasil salah', 'Pasang console.log nilai + typeof sebelum & sesudah rumus'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Melacak Bug Logika dengan console.log Berlabel',
        language: 'javascript',
        caption:
          'Contoh bersih hasil debugging: diskon dikurangkan (bukan ditambahkan) dan input dikonversi ke number.',
        lines: [
          {
            code: 'const inputSubtotal = "50000";',
            syntaxFocus: 'Sumber data awal (masih string)',
            explanation:
              'Menggambarkan nilai awal yang masih berbentuk teks sehingga rawan memicu bug saat ditambah.',
            whyUsed:
              'Di aplikasi nyata, nilai dari input formulir atau alamat URL sering datang berupa teks.',
          },
          {
            code: 'const subtotal = Number(inputSubtotal);',
            syntaxFocus: 'Konversi eksplisit ke number',
            explanation:
              'Mengubah "50000" menjadi angka 50000 sebelum dipakai dalam rumus.',
            whyUsed: 'Menghilangkan bug tersembunyi akibat pencampuran tipe string dan number.',
          },
          {
            code: 'const diskon = 5000;',
            syntaxFocus: 'Nilai potongan harga',
            explanation: 'Potongan sebesar 5000 Rupiah.',
            whyUsed: 'Harus mengurangi subtotal, bukan menambahnya.',
          },
          {
            code: 'const setelahDiskon = subtotal - diskon;',
            syntaxFocus: 'Rumus yang sudah diperbaiki (-)',
            explanation: 'Menghitung 50000 - 5000 = 45000.',
            whyUsed: 'Memperbaiki bug logika klasik bila sebelumnya salah memakai tanda +.',
          },
          {
            code: 'console.log("Cek tipe subtotal:", typeof subtotal);',
            syntaxFocus: 'console.log diagnostik berlabel',
            explanation:
              'Menampilkan label jelas beserta hasil typeof untuk membuktikan subtotal benar-benar "number".',
            whyUsed:
              'Label membuat kita tidak bingung angka mana yang sedang dicetak ketika ada banyak log.',
          },
          {
            code: 'console.log(`Total bayar: Rp ${setelahDiskon}`);',
            syntaxFocus: 'Verifikasi hasil akhir',
            explanation: 'Mencetak "Total bayar: Rp 45000".',
            whyUsed:
              'Memastikan hasil cocok dengan hitungan manual (50000 - 5000 = 45000).',
          },
        ],
      },
      exercises: [
        {
          id: 'f05-m7-ex1',
          title: 'Perbaiki Bug Logika Potongan Diskon',
          instruction:
            'Program di bawah tidak error, tetapi tagihan akhirnya malah bertambah Rp10.000 bukan berkurang! Temukan kesalahan operatornya dan perbaiki agar output menjadi:\nTagihan akhir: Rp 65000',
          difficulty: 1,
          starterCode:
            'const subtotal = 75000;\nconst diskon = 10000;\n\nconst tagihanAkhir = subtotal + diskon;\nconsole.log(`Tagihan akhir: Rp ${tagihanAkhir}`);\n',
          expectedOutput: ['Tagihan akhir: Rp 65000'],
          hints: [
            'Bandingkan hitungan manual: 75000 dikurangi diskon 10000 seharusnya 65000.',
            'Ubah tanda + menjadi - pada baris perhitungan tagihanAkhir.',
          ],
          solution:
            'const subtotal = 75000;\nconst diskon = 10000;\n\nconst tagihanAkhir = subtotal - diskon;\nconsole.log(`Tagihan akhir: Rp ${tagihanAkhir}`);',
        },
        {
          id: 'f05-m7-ex2',
          title: 'Perbaiki Bug Penempelan String "150005000"',
          instruction:
            'Kasir heran mengapa total belanja Roti (15000) + Air (5000) malah tercetak "Rp 150005000"! Cek tipe variabelnya dan perbaiki agar output menjadi:\nTotal: Rp 20000',
          difficulty: 2,
          starterCode:
            'const hargaRoti = "15000";\nconst hargaAir = 5000;\n\nconst total = hargaRoti + hargaAir;\nconsole.log(`Total: Rp ${total}`);\n',
          expectedOutput: ['Total: Rp 20000'],
          hints: [
            'Variabel hargaRoti dibungkus tanda kutip sehingga bertipe string.',
            'Konversi memakai Number(hargaRoti) sebelum dijumlahkan dengan hargaAir.',
          ],
          solution:
            'const hargaRoti = "15000";\nconst hargaAir = 5000;\n\nconst total = Number(hargaRoti) + hargaAir;\nconsole.log(`Total: Rp ${total}`);',
        },
        {
          id: 'f05-m7-ex3',
          title: 'Perbaiki Dua Bug Sekaligus (Off-by-One & Batas Diskon)',
          instruction:
            'Program di bawah harus menjumlahkan 3 bungkus kopi (i = 1, 2, 3) seharga 20000 per bungkus sehingga subtotal tepat 60000, dan jika subtotal >= 60000 pelanggan mendapat diskon 5000. Temukan dan perbaiki kedua bug agar output:\nSubtotal: Rp 60000\nTotal bayar: Rp 55000',
          difficulty: 3,
          starterCode:
            'const hargaSatuan = 20000;\nlet subtotal = 0;\n\nfor (let i = 1; i < 3; i++) {\n  subtotal = subtotal + hargaSatuan;\n}\n\nlet diskon = 0;\nif (subtotal > 60000) {\n  diskon = 5000;\n}\n\nconst totalBayar = subtotal - diskon;\nconsole.log(`Subtotal: Rp ${subtotal}`);\nconsole.log(`Total bayar: Rp ${totalBayar}`);\n',
          expectedOutput: ['Subtotal: Rp 60000', 'Total bayar: Rp 55000'],
          hints: [
            'Bug pertama: i < 3 hanya berputar 2 kali (1 dan 2). Ubah menjadi i <= 3.',
            'Bug kedua: subtotal > 60000 tidak cocok saat subtotal tepat 60000. Ubah menjadi subtotal >= 60000.',
          ],
          solution:
            'const hargaSatuan = 20000;\nlet subtotal = 0;\n\nfor (let i = 1; i <= 3; i++) {\n  subtotal = subtotal + hargaSatuan;\n}\n\nlet diskon = 0;\nif (subtotal >= 60000) {\n  diskon = 5000;\n}\n\nconst totalBayar = subtotal - diskon;\nconsole.log(`Subtotal: Rp ${subtotal}`);\nconsole.log(`Total bayar: Rp ${totalBayar}`);',
        },
      ],
      pitfalls: [
        {
          title: 'Menebak perbaikan secara acak tanpa memeriksa isi variabel',
          mistake:
            'Mengubah beberapa baris sekaligus karena panik melihat output salah, sehingga malah memunculkan bug baru.',
          industryFix:
            'Tambahkan console.log berlabel beserta typeof sebelum rumus, temukan sumber pasti, lalu perbaiki satu hal per langkah.',
        },
        {
          title: 'Mengabaikan nomor baris pada pesan error',
          mistake:
            'Mencari-cari kesalahan di seluruh file padahal terminal sudah menyebut baris tempat error terjadi.',
          industryFix:
            'Lihat nomor baris yang ditunjuk error, lalu periksa baris tersebut beserta 1–2 baris tepat di atasnya.',
        },
      ],
    },
  ],
  challenge: {
    title: 'Lengkapi Mesin Hitung Diskon & Struk Kasir Dasar',
    fileName: 'kasir-dasar.js',
    language: 'javascript',
    context:
      'Lengkapi 6 bagian kosong pada skrip kasir dasar TokoKarsa POS di bawah ini memakai const/let, perhitungan subtotal, perbandingan ketat ===, else if, pembulatan Math.round(), dan perulangan for.',
    lines: [
      {
        lineNumber: 1,
        parts: [
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: ' hargaKopi = 25000;' },
        ],
      },
      {
        lineNumber: 2,
        parts: [
          { type: 'text', value: 'let total = 0;' },
        ],
      },
      {
        lineNumber: 3,
        parts: [
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: ' (let i = 1; i <= 4; i++) {' },
        ],
      },
      {
        lineNumber: 4,
        parts: [
          { type: 'text', value: '  total = total + hargaKopi;' },
        ],
      },
      {
        lineNumber: 5,
        parts: [{ type: 'text', value: '}' }],
      },
      {
        lineNumber: 6,
        parts: [
          { type: 'text', value: 'const kodePromo = "HEMAT";' },
        ],
      },
      {
        lineNumber: 7,
        parts: [
          { type: 'text', value: 'let persenDiskon = 0;' },
        ],
      },
      {
        lineNumber: 8,
        parts: [
          { type: 'text', value: 'if (kodePromo ' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: ' "VIP") {' },
        ],
      },
      {
        lineNumber: 9,
        parts: [
          { type: 'text', value: '  persenDiskon = 20;' },
        ],
      },
      {
        lineNumber: 10,
        parts: [
          { type: 'text', value: '} ' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: ' (total >= 100000) {' },
        ],
      },
      {
        lineNumber: 11,
        parts: [
          { type: 'text', value: '  persenDiskon = 10;' },
        ],
      },
      {
        lineNumber: 12,
        parts: [{ type: 'text', value: '}' }],
      },
      {
        lineNumber: 13,
        parts: [
          { type: 'text', value: 'const potongan = ' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: '(total * (persenDiskon / 100));' },
        ],
      },
      {
        lineNumber: 14,
        parts: [
          { type: 'text', value: 'const sisaMod = total ' },
          { type: 'blank', blankId: 'b6' },
          { type: 'text', value: ' 2;' },
        ],
      },
      {
        lineNumber: 15,
        parts: [
          {
            type: 'text',
            value: 'console.log(`Bayar: Rp ${total - potongan}, sisa bagi: ${sisaMod}`);',
          },
        ],
      },
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'keyword',
        acceptedAnswers: ['const'],
        hint: 'Kata kunci untuk nilai tetap yang tidak akan diubah lagi.',
        widthCh: 10,
      },
      b2: {
        id: 'b2',
        placeholder: 'loop',
        acceptedAnswers: ['for'],
        hint: 'Jenis perulangan ketika jumlah putaran sudah diketahui (1 sampai 4).',
        widthCh: 6,
      },
      b3: {
        id: 'b3',
        placeholder: 'operator',
        acceptedAnswers: ['==='],
        hint: 'Operator perbandingan sama ketat (nilai dan tipe harus sama).',
        widthCh: 11,
      },
      b4: {
        id: 'b4',
        placeholder: 'cabang',
        acceptedAnswers: ['else if'],
        hint: 'Dua kata untuk mengecek syarat kedua bila syarat if pertama bernilai false.',
        widthCh: 10,
      },
      b5: {
        id: 'b5',
        placeholder: 'pembulatan',
        acceptedAnswers: ['Math.round'],
        hint: 'Pembulatan angka ke bilangan bulat terdekat agar uang Rupiah rapi.',
        widthCh: 14,
      },
      b6: {
        id: 'b6',
        placeholder: 'sisa bagi',
        acceptedAnswers: ['%'],
        hint: 'Operator modulo untuk mencari sisa pembagian dengan 2.',
        widthCh: 12,
      },
    },
    expectedOutput: ['Bayar: Rp 90000, sisa bagi: 0'],
  },
  scratchMission: {
    title: 'Bangun Proyek Mini Kasir Console TokoKarsa dari Nol',
    milestoneName: 'Milestone 05 · Kasir Console (Total, Diskon, PPN & Kembalian)',
    scenario:
      'Susun program kasir console lengkap memakai hanya konsep dasar JavaScript Fase 05 (const/let, loop for, if/else, Math.round, dan template literal). Jalankan langsung di tombol "Jalankan di Sandbox" untuk memeriksa hasilnya.',
    fileName: 'kasir-console.js',
    requirements: [
      'Tetapkan hargaKopi = 20000, jumlah = 5, isMember = true, uangBayar = 120000 memakai const.',
      'Gunakan variabel let subtotal = 0 dan loop for (1 sampai jumlah) untuk menjumlahkan hargaKopi ke subtotal.',
      'Gunakan percabangan if / else: jika isMember && subtotal >= 100000 maka persenDiskon = 10, selainnya 0.',
      'Hitung potongan dan ppn (11% dari nilai setelah diskon) dengan Math.round().',
      'Hitung totalAkhir dan cek dengan if / else apakah uangBayar >= totalAkhir untuk mencetak status Lunas & Kembalian.',
      'Cetak semua baris memakai template literal backtick (`...${...}`).',
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Siapkan Data Transaksi',
        instruction:
          'Deklarasikan const hargaKopi = 20000, const jumlah = 5, const isMember = true, dan const uangBayar = 120000.',
        whyItMatters:
          'Data tetap sebaiknya memakai const agar nilainya aman selama perhitungan struk berlangsung.',
        syntaxTip: 'const hargaKopi = 20000;\nconst jumlah = 5;',
        ruleIds: ['r1'],
      },
      {
        stepNumber: 2,
        title: 'Hitung Subtotal Memakai Loop for',
        instruction:
          'Buat let subtotal = 0; lalu gunakan loop for dari 1 sampai jumlah untuk menambahkan hargaKopi ke subtotal.',
        whyItMatters:
          'Melatih pola variabel penampung (accumulator) di luar loop untuk menghitung total bertahap.',
        syntaxTip:
          'let subtotal = 0;\nfor (let i = 1; i <= jumlah; i++) {\n  subtotal = subtotal + hargaKopi;\n}',
        ruleIds: ['r2'],
      },
      {
        stepNumber: 3,
        title: 'Tentukan Diskon Member & PPN 11% Bulat',
        instruction:
          'Gunakan if (isMember && subtotal >= 100000) untuk memberi diskon 10%, lalu hitung potongan dan ppn memakai Math.round().',
        whyItMatters:
          'Pembulatan Math.round() menjaga uang Rupiah tetap berupa bilangan bulat tanpa pecahan desimal.',
        syntaxTip:
          'const potongan = Math.round(subtotal * (persenDiskon / 100));\nconst setelahDiskon = subtotal - potongan;\nconst ppn = Math.round(setelahDiskon * 0.11);',
        ruleIds: ['r3', 'r4'],
      },
      {
        stepNumber: 4,
        title: 'Cek Uang Bayar & Cetak Struk',
        instruction:
          'Hitung totalAkhir = setelahDiskon + ppn, cetak ringkasan memakai template literal, dan gunakan if (uangBayar >= totalAkhir) untuk mencetak status Lunas beserta Kembalian.',
        whyItMatters:
          'Menggabungkan perhitungan, kondisi keputusan, dan tampilan output rapi dalam satu program utuh.',
        syntaxTip:
          'console.log(`Total akhir: Rp ${totalAkhir}`);\nif (uangBayar >= totalAkhir) {\n  console.log(`Kembalian: Rp ${uangBayar - totalAkhir}`);\n}',
        ruleIds: ['r5', 'r6', 'r7'],
      },
    ],
    starterCode:
      '// Milestone 05: Kasir Console TokoKarsa\n// Ikuti Langkah 1 sampai 4 pada panel panduan di sebelah kiri.\n',
    solutionCode:
      'const hargaKopi = 20000;\nconst jumlah = 5;\nconst isMember = true;\nconst uangBayar = 120000;\n\nlet subtotal = 0;\nfor (let i = 1; i <= jumlah; i++) {\n  subtotal = subtotal + hargaKopi;\n}\n\nlet persenDiskon = 0;\nif (isMember && subtotal >= 100000) {\n  persenDiskon = 10;\n} else {\n  persenDiskon = 0;\n}\n\nconst potongan = Math.round(subtotal * (persenDiskon / 100));\nconst setelahDiskon = subtotal - potongan;\nconst ppn = Math.round(setelahDiskon * 0.11);\nconst totalAkhir = setelahDiskon + ppn;\n\nconsole.log("=== STRUK TOKOKARSA ===");\nconsole.log(`Subtotal: Rp ${subtotal}`);\nconsole.log(`Diskon: Rp ${potongan}`);\nconsole.log(`PPN 11%: Rp ${ppn}`);\nconsole.log(`Total akhir: Rp ${totalAkhir}`);\n\nif (uangBayar >= totalAkhir) {\n  console.log("Status: Lunas");\n  console.log(`Kembalian: Rp ${uangBayar - totalAkhir}`);\n} else {\n  console.log("Status: Kurang");\n  console.log(`Kekurangan: Rp ${totalAkhir - uangBayar}`);\n}',
    rules: [
      {
        id: 'r1',
        label: 'Mendeklarasikan data transaksi dengan const',
        anyPatterns: ['const hargakopi', 'const jumlah'],
      },
      {
        id: 'r2',
        label: 'Menghitung subtotal bertahap memakai loop for',
        anyPatterns: ['for (', 'for('],
      },
      {
        id: 'r3',
        label: 'Memakai percabangan if / else dengan syarat &&',
        anyPatterns: ['if (', 'if('],
        allPatterns: ['&&', 'else'],
      },
      {
        id: 'r4',
        label: 'Membulatkan potongan atau PPN dengan Math.round()',
        anyPatterns: ['math.round('],
      },
      {
        id: 'r5',
        label: 'Mengecek kecukupan uang tunai (uangBayar >= atau uangBayar <)',
        anyPatterns: ['uangbayar >=', 'uangbayar>=', 'uangbayar <', 'uangbayar<'],
      },
      {
        id: 'r6',
        label: 'Membungkus teks struk console.log memakai tanda backtick (`)',
        anyPatterns: ['`'],
        allPatterns: ['console.log(', '`'],
      },
      {
        id: 'r7',
        label: 'Menyisipkan variabel dengan ${...} di template literal console.log',
        anyPatterns: ['${'],
        allPatterns: ['console.log(', '`', '${'],
      },
    ],
    expectedOutput: [
      '=== STRUK TOKOKARSA ===',
      'Subtotal: Rp 100000',
      'Diskon: Rp 10000',
      'PPN 11%: Rp 9900',
      'Total akhir: Rp 99900',
      'Status: Lunas',
      'Kembalian: Rp 20100',
    ],
  },
  quiz: [
    {
      id: 'f05-q1',
      question:
        'Manakah pilihan kata kunci variabel yang paling tepat untuk menyimpan nama toko yang tidak pernah berubah dan jumlah stok yang terus berkurang?',
      options: [
        'const untuk nama toko, let untuk stok',
        'let untuk nama toko, const untuk stok',
        'var untuk keduanya',
        'const untuk keduanya lalu tetap diubah stoknya',
      ],
      correctIndex: 0,
      explanation:
        'Gunakan const untuk nilai tetap (nama toko) dan let untuk nilai yang akan diperbarui (stok). Mengubah isi variabel const akan melempar TypeError.',
    },
    {
      id: 'f05-q2',
      question: 'Apa output dari potongan kode berikut?',
      codeSnippet: 'const voucher = null;\nlet catatan;\nconsole.log(typeof voucher, typeof catatan);',
      options: [
        'null undefined',
        'object undefined',
        'string null',
        'object null',
      ],
      correctIndex: 1,
      explanation:
        'Variabel yang belum diisi otomatis bertipe undefined. Sedangkan typeof null di JavaScript memiliki keunikan sejarah sehingga mengembalikan "object".',
    },
    {
      id: 'f05-q3',
      question:
        'Mengapa di JavaScript kita disarankan memakai === daripada == saat membandingkan kode atau angka?',
      options: [
        'Karena === lebih cepat mengetiknya',
        'Karena == tidak bisa membandingkan angka',
        'Karena == mengubah tipe data secara diam-diam sehingga "10" == 10 bernilai true',
        'Karena === otomatis membulatkan desimal',
      ],
      correctIndex: 2,
      explanation:
        'Operator ketat === memeriksa nilai DAN tipe datanya sekaligus, sehingga mencegah bug seperti teks "10" dianggap sama dengan angka 10.',
    },
    {
      id: 'f05-q4',
      question: 'Apa output dari potongan kode berikut?',
      codeSnippet: 'console.log("25000" + 5000);',
      options: ['30000', 'SyntaxError', 'NaN', '"250005000"'],
      correctIndex: 3,
      explanation:
        'Jika salah satu sisi tanda + adalah string, JavaScript menempelkannya sebagai teks. Ubah dulu memakai Number("25000") + 5000 agar hasilnya 30000.',
    },
    {
      id: 'f05-q5',
      question:
        'Mengapa harga Rupiah di TokoKarsa disimpan sebagai bilangan bulat dan hasil PPN dibulatkan dengan Math.round()?',
      options: [
        'Karena pecahan biner seperti 0.1 + 0.2 bisa menghasilkan 0.30000000000000004',
        'Karena JavaScript tidak mendukung angka desimal',
        'Karena console.log hanya bisa mencetak bilangan bulat',
        'Karena Math.round() otomatis menambahkan tulisan "Rp"',
      ],
      correctIndex: 0,
      explanation:
        'Perhitungan float biner di komputer dapat menghasilkan kelebihan angka desimal sangat kecil. Menyimpan Rupiah sebagai integer dan membulatkan PPN menjaga hitungan akurat.',
    },
    {
      id: 'f05-q6',
      question: 'Manakah hasil dari ekspresi berikut?',
      codeSnippet: '"  kpi-01  ".trim().toUpperCase()',
      options: ['"  KPI-01  "', '"kpi-01"', '"KPI-01"', '6'],
      correctIndex: 2,
      explanation:
        '.trim() membuang spasi di awal dan akhir teks, lalu .toUpperCase() mengubah seluruh hurufnya menjadi kapital.',
    },
    {
      id: 'f05-q7',
      question:
        'Pada diskon bertingkat (belanja >= 200000 dapat 15%, belanja >= 100000 dapat 10%), apa akibatnya bila syarat >= 100000 ditulis paling atas?',
      options: [
        'Program mengalami SyntaxError',
        'Belanja 250000 tetap hanya mendapat diskon 10% karena berhenti di cabang pertama yang true',
        'Belanja 250000 mendapat diskon gabungan 25%',
        'Tidak ada pengaruhnya sama sekali',
      ],
      correctIndex: 1,
      explanation:
        'Di rantai if / else if, hanya SATU cabang pertama yang bernilai true yang dieksekusi. Selalu urutkan rentang angka dari batas terbesar ke terkecil.',
    },
    {
      id: 'f05-q8',
      question: 'Manakah dari nilai berikut yang termasuk FALSY di JavaScript?',
      options: ['"0"', '1', '0', '"false"'],
      correctIndex: 2,
      explanation:
        'Enam nilai falsy yang paling sering ditemui adalah false, 0, "", null, undefined, dan NaN (selain angka khusus seperti -0 dan 0n). Teks tidak kosong seperti "0" dan "false" justru bernilai truthy.',
    },
    {
      id: 'f05-q9',
      question: 'Apa perbedaan utama antara break dan continue di dalam perulangan for?',
      options: [
        'break melewati 1 putaran, continue menghentikan seluruh loop',
        'continue hanya boleh dipakai di dalam switch',
        'Keduanya menghentikan seluruh program',
        'break menghentikan seluruh loop seketika, continue melewati sisa baris pada putaran saat ini lalu lanjut ke putaran berikutnya',
      ],
      correctIndex: 3,
      explanation:
        'Gunakan continue untuk melewati satu item tertentu (misal barang rusak) dan break untuk keluar sepenuhnya dari perulangan.',
    },
    {
      id: 'f05-q10',
      question:
        'Jika terminal memunculkan pesan error berikut, apa penyebab paling mungkinnya?',
      codeSnippet: 'ReferenceError: hargaa is not defined',
      options: [
        'Ada tanda kurung yang lupa ditutup',
        'Variabel hargaa belum dibuat atau salah ketik ejaan/huruf besar-kecilnya',
        'Aplikasi mengalami infinite loop',
        'Nilai harga terlalu besar untuk ditampung number',
      ],
      correctIndex: 1,
      explanation:
        'ReferenceError menandakan JavaScript tidak mengenali nama variabel yang dipanggil — biasanya karena salah ketik atau lupa mendeklarasikannya.',
    },
  ],
};
