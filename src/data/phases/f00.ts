import type { RawPhaseModule } from '../../types';

export const PHASE_F00: RawPhaseModule = {
  id: 0,
  blockId: 'A',
  status: 'ready',
  layer: 'Blok A · Fondasi',
  title: 'Orientasi, Komputer & Alat Kerja',
  shortTitle: 'Orientasi & Alat Kerja',
  subtitle:
    'Mengenal website dan aplikasi web, peta belajar 24 fase, dasar file/folder/path, instalasi VS Code & Node.js LTS, terminal dasar dari nol, serta cara membaca pesan error dan bertanya ke AI sebagai tutor.',
  estimatedMinutes: 420,
  posMilestone:
    'Folder belajar-web/ dibuat lewat terminal + VS Code & Node.js LTS terpasang',
  objectives: [
    'Membedakan website statis dan aplikasi web serta menjelaskan peran Frontend, Backend, dan Database pada alur TokoKarsa POS.',
    'Memahami peta perjalanan 6 blok (24 fase), ekspektasi waktu belajar yang realistis, dan alur 5 tab pada web belajar ini.',
    'Mengelola file, folder, ekstensi file, file tersembunyi, path absolut vs relatif, dan aturan penamaan file yang rapi.',
    'Memasang dan mengonfigurasi VS Code (beserta ekstensi wajib dan Format on Save) serta memasang Node.js LTS lalu memverifikasinya dengan node -v.',
    'Menavigasi folder dan membuat struktur proyek memakai terminal PowerShell dasar.',
    'Membaca pesan error, mencari solusi di internet, dan memakai AI sebagai tutor.',
  ],
  submodules: [
    {
      id: 'f00-m1',
      code: '00.1',
      title: 'Apa Itu Website & Aplikasi Web',
      summary:
        'Setelah sub-modul ini kamu bisa membedakan website statis dengan aplikasi web serta menjelaskan peran Frontend, Backend, dan Database pada alur TokoKarsa POS (sistem kasir).',
      estimatedMinutes: 60,
      paragraphs: [
        'Setiap hari kita membuka halaman di internet lewat browser seperti Chrome, Edge, atau Firefox. Ada dua jenis halaman web yang perlu kamu bedakan: website statis dan aplikasi web. Website statis mirip brosur digital yang isinya sama untuk semua pengunjung, contohnya halaman profil TokoKarsa berisi alamat, jam buka, dan daftar menu. Aplikasi web lebih interaktif karena bisa menerima input pengguna, memproses aturan bisnis, dan menyimpan data agar tidak hilang, contohnya TokoKarsa POS yang mencatat transaksi dan mengurangi stok otomatis.',
        'Supaya mudah dirawat dan aman, aplikasi web biasanya dibagi menjadi tiga bagian. Pertama Frontend, yaitu tampilan yang dilihat dan dipakai pengguna di browser (tombol Bayar, tabel produk, warna, dan tata letak). Kedua Backend, yaitu program di server yang menerima permintaan dari Frontend, mengecek stok dan diskon, lalu menentukan respons. Ketiga Database, yaitu tempat penyimpanan permanen untuk produk, harga, dan struk transaksi agar data tetap ada walau komputer dimatikan.',
        'Browser di laptop atau ponsel pengguna tidak pernah membuka Database langsung. Kalau browser dibiarkan mengakses gudang data tanpa perantara, siapa pun bisa mengubah harga barang sendiri. Jadi semua permintaan selalu lewat Backend dulu. Saat kasir menekan tombol Bayar, Frontend mengirim pesanan ke Backend, Backend mengecek stok dan menghitung total di server, Database menyimpan struk baru, lalu Backend mengirim balasan berhasil ke Frontend untuk ditampilkan.',
        'Coba sendiri: buka satu aplikasi web yang sering kamu pakai, misalnya toko online atau layanan pesan antar. Amati satu aksi seperti memasukkan barang ke keranjang, lalu tebak mana bagian layar (Frontend), aturan yang dicek di belakang (Backend), dan data yang disimpan permanen (Database).',
      ],
      analogy:
        'Anggap TokoKarsa POS seperti restoran. Ruang makan tempat pelanggan melihat menu dan memesan adalah Frontend. Dapur tempat koki memasak dan mengecek stok bahan adalah Backend. Gudang tempat bahan dan catatan disimpan adalah Database. Pelanggan tidak masuk langsung ke gudang.',
      bullets: [
        'Website statis mirip brosur informasi; aplikasi web bisa mengolah input dan menyimpan data pengguna.',
        'Frontend berjalan di browser untuk menampilkan layar dan menangkap klik atau ketikan pengguna.',
        'Backend berjalan di server untuk memproses aturan bisnis, menghitung nilai resmi, dan menjaga keamanan.',
        'Database menyimpan data secara permanen agar transaksi tidak hilang saat halaman di-refresh atau laptop dimatikan.',
        'Kamu tidak perlu menghafal semua istilah hari ini, semua lapisan ini dibahas bertahap dari Blok B sampai Blok D.',
      ],
      table: {
        caption: 'Tabel 0.1 - Tiga Lapisan Utama Aplikasi Web TokoKarsa POS',
        headers: ['Lapisan', 'Analogi Restoran', 'Berjalan Di Mana', 'Contoh Peran di TokoKarsa POS'],
        rows: [
          ['Frontend', 'Ruang Makan', 'Browser pengguna', 'Menampilkan daftar produk, keranjang, dan tombol Bayar'],
          ['Backend', 'Dapur', 'Server (komputer pusat)', 'Memeriksa sisa stok, menghitung diskon, dan memvalidasi bayar'],
          ['Database', 'Gudang Bahan', 'Mesin penyimpanan server', 'Menyimpan permanen data produk, harga, stok, dan riwayat struk'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Alur 5 Langkah Saat Kasir Klik Tombol "Bayar"',
        language: 'text',
        caption:
          'Klik tiap baris untuk melihat perjalanan satu transaksi dari layar kasir sampai tersimpan di gudang data.',
        lines: [
          {
            code: '1. [Frontend] Kasir klik tombol "Bayar" untuk 2 Kopi Arabika',
            syntaxFocus: 'Tindakan pengguna di browser',
            explanation:
              'Frontend menangkap klik pengguna di layar kasir lalu merangkum daftar barang yang hendak dibeli.',
            whyUsed:
              'Menjadi titik masuk interaksi manusia yang ramah dan mudah digunakan.',
          },
          {
            code: '2. [Frontend -> Backend] Kirim permintaan checkout ke server',
            syntaxFocus: 'Komunikasi lewat jaringan internet',
            explanation:
              'Browser membungkus daftar pesanan dan mengirimkannya sebagai pesan ke server Backend.',
            whyUsed:
              'Browser tidak boleh dipercaya menghitung total akhir atau mengubah stok sendirian.',
          },
          {
            code: '3. [Backend -> Database] Cek sisa stok & ambil harga resmi',
            syntaxFocus: 'Pemeriksaan aturan di server',
            explanation:
              'Backend bertanya ke Database apakah stok kopi masih cukup dan mengambil harga terbaru yang sah.',
            whyUsed:
              'Mencegah penjualan barang habis atau manipulasi harga dari sisi browser.',
          },
          {
            code: '4. [Database] Kurangi stok & simpan catatan struk permanen',
            syntaxFocus: 'Penyimpanan jangka panjang',
            explanation:
              'Database menyimpan transaksi baru dan memperbarui sisa stok di dalam penyimpanan permanen.',
            whyUsed:
              'Data laporan penjualan tetap aman meskipun listrik mati atau browser ditutup.',
          },
          {
            code: '5. [Backend -> Frontend] Kirim balasan sukses & tampilkan "Lunas"',
            syntaxFocus: 'Umpan balik ke pengguna',
            explanation:
              'Backend membalas dengan nomor struk dan total resmi, lalu Frontend menampilkan status Lunas di layar.',
            whyUsed:
              'Memberi kepastian visual kepada kasir bahwa transaksi benar-benar selesai.',
          },
        ],
      },
      exercises: [
        {
          id: 'f00-m1-ex1',
          title: 'Cocokkan Analogi Restoran dengan Lapisan Web',
          instruction:
            'Ganti tanda ??? pada tiga baris console.log di bawah dengan salah satu istilah berikut (perhatikan huruf besar awal): Frontend, Backend, atau Database.',
          difficulty: 1,
          starterCode:
            '// Di Fase 00 kamu belum belajar JavaScript.\n// Cukup ganti tulisan ??? di dalam tanda kutip dengan jawabanmu lalu klik Jalankan.\nconsole.log("Ruang Makan:", "???");\nconsole.log("Dapur:", "???");\nconsole.log("Gudang Bahan:", "???");\n',
          expectedOutput: [
            'Ruang Makan: Frontend',
            'Dapur: Backend',
            'Gudang Bahan: Database',
          ],
          hints: [
            'Ruang makan adalah bagian yang dilihat langsung oleh pelanggan (tampilan di browser).',
            'Dapur memproses pesanan dan aturan resep (server), sedangkan Gudang menyimpan bahan jangka panjang.',
          ],
          solution:
            'console.log("Ruang Makan:", "Frontend");\nconsole.log("Dapur:", "Backend");\nconsole.log("Gudang Bahan:", "Database");',
        },
        {
          id: 'f00-m1-ex2',
          title: 'Bedakan Website Statis vs Aplikasi Web',
          instruction:
            'Untuk dua contoh halaman TokoKarsa berikut, ganti ??? dengan: Website Statis atau Aplikasi Web.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan Website Statis atau Aplikasi Web\nconsole.log("Halaman profil jam buka toko:", "???");\nconsole.log("Sistem kasir pencatat stok & struk:", "???");\n',
          expectedOutput: [
            'Halaman profil jam buka toko: Website Statis',
            'Sistem kasir pencatat stok & struk: Aplikasi Web',
          ],
          hints: [
            'Halaman yang hanya menampilkan informasi tetap seperti brosur disebut Website Statis.',
            'Sistem yang mengolah transaksi dan menyimpan data agar tidak hilang disebut Aplikasi Web.',
          ],
          solution:
            'console.log("Halaman profil jam buka toko:", "Website Statis");\nconsole.log("Sistem kasir pencatat stok & struk:", "Aplikasi Web");',
        },
        {
          id: 'f00-m1-ex3',
          title: 'Urutkan Perjalanan Data Saat Kasir Klik Bayar',
          instruction:
            'Lengkapi urutan lapisan saat transaksi berlangsung dari awal sampai akhir. Ganti masing-masing ??? dengan: Frontend, Backend, atau Database.',
          difficulty: 2,
          starterCode:
            '// Ganti ??? sesuai urutan alur pesan transaksi TokoKarsa\nconsole.log("Langkah 1 (klik tombol Bayar):", "???");\nconsole.log("Langkah 2 (cek stok & aturan):", "???");\nconsole.log("Langkah 3 (simpan struk permanen):", "???");\nconsole.log("Langkah 4 (tampilkan status Lunas):", "???");\n',
          expectedOutput: [
            'Langkah 1 (klik tombol Bayar): Frontend',
            'Langkah 2 (cek stok & aturan): Backend',
            'Langkah 3 (simpan struk permanen): Database',
            'Langkah 4 (tampilkan status Lunas): Frontend',
          ],
          hints: [
            'Semua interaksi pengguna dimulai dan diakhiri di layar browser (Frontend).',
            'Pesan selalu singgah dulu ke Backend sebelum menyentuh Database.',
          ],
          solution:
            'console.log("Langkah 1 (klik tombol Bayar):", "Frontend");\nconsole.log("Langkah 2 (cek stok & aturan):", "Backend");\nconsole.log("Langkah 3 (simpan struk permanen):", "Database");\nconsole.log("Langkah 4 (tampilkan status Lunas):", "Frontend");',
        },
      ],
      pitfalls: [
        {
          title: 'Mengira membuat web berarti hanya membuat tampilan visual',
          mistake:
            'Menganggap sebuah aplikasi kasir sudah selesai hanya karena tombol dan tabelnya tampak bagus di browser.',
          industryFix:
            'Tampilan (Frontend) hanyalah satu dari tiga lapisan; aplikasi nyata juga butuh logika di Backend dan penyimpanan di Database.',
        },
        {
          title: 'Mengira browser boleh langsung membuka Database',
          mistake:
            'Membayangkan kode di browser langsung menyimpan password dan mengubah isi tabel Database tanpa perantara.',
          industryFix:
            'Biasakan alur aman sejak awal: Frontend berbicara dengan Backend, lalu hanya Backend yang mengakses Database.',
        },
        {
          title: 'Memaksa hafal semua istilah di hari pertama',
          mistake:
            'Merasa cemas atau ingin berhenti karena belum paham cara kerja teknis server dan database di Fase 00.',
          industryFix:
            'Di tahap ini cukup pahami peran besarnya lewat analogi restoran; detail teknisnya akan dipelajari bertahap saat waktunya tiba.',
        },
      ],
    },
    {
      id: 'f00-m2',
      code: '00.2',
      title: 'Peta Perjalanan & Ekspektasi',
      summary:
        'Setelah sub-modul ini kamu bisa menjelaskan alur 6 blok kurikulum 24 fase, menjaga ekspektasi belajar yang sehat, dan memakai 5 tab web belajar ini dengan efektif.',
      estimatedMinutes: 50,
      paragraphs: [
        'Banyak pemula berhenti di minggu kedua karena salah ekspektasi. Mereka mengira bisa membuat aplikasi full-stack lengkap (tampilan Frontend, server Backend, dan Database) dalam satu akhir pekan. Faktanya, membangun web dari nol sampai online butuh ratusan jam latihan bertahap. Di kurikulum ini perkiraannya sekitar 425 jam termasuk latihan dan proyek mini. Bingung, lupa sintaks, atau kena error kecil itu hal biasa bagi semua developer, termasuk yang sudah bertahun-tahun kerja.',
        'Kurikulum ini dibagi menjadi 6 Blok berisi 24 fase (F00 sampai F23). Kita mulai dari Blok A (Fondasi: komputer, alat kerja, internet) dan Blok B (Frontend Dasar: HTML, CSS, layout, logika JavaScript, DOM, Git, dan deploy statis pertama ke URL publik). Setelah itu baru masuk ke Blok C (React & TypeScript), Blok D (Backend Express & PostgreSQL), Blok E (Produksi & Testing), dan Blok F (Proyek Akhir TokoKarsa POS & Karier).',
        'Pendekatannya spiral: topik sulit tidak langsung dibahas penuh dalam satu hari, tapi dikenalkan versi ringannya dulu lalu diperdalam di fase berikutnya. TokoKarsa POS juga dibangun bertahap, mulai dari folder di terminal, halaman HTML sederhana, halaman responsif, kalkulator kasir di console, aplikasi React, sampai web full-stack.',
        'Coba sendiri: lihat lima tab di atas ruang belajar ini (01 Materi, 02 Latihan Kode, 03 Buat dari Nol, 04 Praktik di Laptop, 05 Kuis & Catatan). Sebelum lanjut, buka Beranda sebentar untuk melihat susunan 6 blok A sampai F.',
      ],
      analogy:
        'Belajar web mirip belajar mengemudi. Kamu tidak langsung masuk jalan tol di jam pertama. Mulai dari kenal pedal di lapangan kosong, jalan pelan di komplek, baru ke jalan raya. Rutin sebentar tiap hari lebih efektif daripada menghafal semuanya sekaligus.',
      bullets: [
        'Target realistis: belajar rutin (misalnya 1 sampai 2 jam per hari) sambil mengetik latihannya.',
        'Kurikulum 24 fase disusun berurutan dari Blok A ke Blok F supaya lompatan materinya wajar.',
        'Setiap fase punya target hasil (milestone) yang bisa langsung kamu lihat hasilnya.',
        'Bingung saat bertemu konsep baru itu normal, biasanya hilang setelah dipakai praktik.',
        'Pakai kolom Catatan di tab 05 Kuis & Catatan untuk menulis ringkasan dengan bahasamu sendiri.',
      ],
      table: {
        caption: 'Tabel 0.2 - Peta 6 Blok Kurikulum TokoKarsa POS (24 Fase)',
        headers: ['Blok', 'Rentang Fase', 'Fokus Belajar', 'Hasil Nyata (Milestone)'],
        rows: [
          ['Blok A · Fondasi', 'F00–F01', 'Alat kerja, terminal, cara kerja internet & browser', 'Folder belajar-web/ & investigasi situs di DevTools'],
          ['Blok B · Frontend Dasar', 'F02–F08', 'HTML, CSS, layout, logika JS I–II, DOM, Git & deploy', 'Website TokoKarsa statis & keranjang JS online pertama'],
          ['Blok C · Frontend Modern', 'F09–F12', 'JS async, TypeScript, React dasar & lanjutan', 'Aplikasi kasir React multi-halaman'],
          ['Blok D · Backend & DB', 'F13–F17', 'HTTP, Express, PostgreSQL, full-stack & keamanan', 'Web manajemen produk TokoKarsa full-stack + login'],
          ['Blok E · Produksi', 'F18–F21', 'Tooling industri, QRIS webhook, testing & deploy', 'Pipeline otomatis, uji kode & aplikasi siap pakai'],
          ['Blok F · Capstone & Karier', 'F22–F23', 'Audit kode AI, proyek akhir penuh & portofolio', 'TokoKarsa POS lengkap + README & portofolio'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Rutinitas Belajar Harian untuk 1 Sub-Modul',
        language: 'text',
        caption:
          'Ikuti urutan 5 langkah ini di setiap sub-modul agar tidak terjebak sekadar membaca tanpa bisa praktik.',
        lines: [
          {
            code: '01. Baca "Pengantar Singkat" & Glosarium istilah baru',
            syntaxFocus: 'Pahami konteks awam',
            explanation:
              'Mengenal gambaran besar dan arti kata teknis sebelum masuk ke penjelasan lebih rinci.',
            whyUsed:
              'Mencegah rasa kewalahan saat bertemu istilah baru di paragraf konsep.',
          },
          {
            code: '02. Pahami konsep inti & klik "Bedah Baris demi Baris"',
            syntaxFocus: 'Pola pikir bertahap',
            explanation:
              'Membaca potongan contoh perlahan satu baris demi satu baris sampai tahu fungsi tiap bagian.',
            whyUsed:
              'Melatih ketelitian membaca kode, bukan sekadar menyalin mentah.',
          },
          {
            code: '03. Kerjakan seluruh Latihan Kecil tanpa langsung lihat solusi',
            syntaxFocus: 'Latihan aktif (active recall)',
            explanation:
              'Mencoba menjawab atau menulis sendiri terlebih dahulu, memakai petunjuk bila buntu.',
            whyUsed:
              'Keterampilan pemrograman terbentuk saat mencoba sendiri dan memperbaiki kesalahan.',
          },
          {
            code: '04. Lanjutkan ke Tantangan Kode, Buat dari Nol & Praktik Laptop',
            syntaxFocus: 'Transfer ke komputer nyata',
            explanation:
              'Menerapkan pemahaman pada file dan terminal di laptopmu.',
            whyUsed:
              'Membiasakan alur kerja menggunakan editor kode dan terminal layaknya seorang developer.',
          },
          {
            code: '05. Uji diri di Kuis & tulis 2 kalimat ringkasan di Catatan',
            syntaxFocus: 'Evaluasi mandiri',
            explanation:
              'Memastikan konsep inti benar-benar menempel sebelum berpindah ke sub-modul berikutnya.',
            whyUsed:
              'Menjelaskan ulang dengan kata sendiri membantu mengecek apakah konsepnya sudah benar-benar dipahami.',
          },
        ],
      },
      exercises: [
        {
          id: 'f00-m2-ex1',
          title: 'Petakan Topik ke Blok Kurikulum',
          instruction:
            'Ganti tanda ??? dengan nama blok yang tepat (tulis persis: Blok A, Blok B, atau Blok D).',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan Blok A, Blok B, atau Blok D\nconsole.log("Terminal dasar & cara kerja internet:", "???");\nconsole.log("HTML, CSS, dan logika JavaScript dasar:", "???");\nconsole.log("Backend Express, SQL, dan PostgreSQL:", "???");\n',
          expectedOutput: [
            'Terminal dasar & cara kerja internet: Blok A',
            'HTML, CSS, dan logika JavaScript dasar: Blok B',
            'Backend Express, SQL, dan PostgreSQL: Blok D',
          ],
          hints: [
            'Blok A (F00–F01) membahas fondasi komputer, alat kerja, dan cara kerja internet.',
            'Blok B (F02–F08) fokus ke Frontend Dasar, sedangkan Blok D (F13–F17) fokus ke Backend & Database.',
          ],
          solution:
            'console.log("Terminal dasar & cara kerja internet:", "Blok A");\nconsole.log("HTML, CSS, dan logika JavaScript dasar:", "Blok B");\nconsole.log("Backend Express, SQL, dan PostgreSQL:", "Blok D");',
        },
        {
          id: 'f00-m2-ex2',
          title: 'Pilih Strategi Belajar yang Realistis',
          instruction:
            'Pilih mana kebiasaan yang lebih efektif untuk pemula. Ganti ??? dengan: Konsisten atau Maraton.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan Konsisten atau Maraton\nconsole.log("Belajar 1 jam sehari + kerjakan latihan:", "???");\nconsole.log("Baca 8 jam sehari tanpa pernah mengetik:", "???");\n',
          expectedOutput: [
            'Belajar 1 jam sehari + kerjakan latihan: Konsisten',
            'Baca 8 jam sehari tanpa pernah mengetik: Maraton',
          ],
          hints: [
            'Belajar rutin dalam durasi pendek sambil praktik disebut belajar Konsisten.',
            'Membaca berjam-jam sekaligus tanpa praktik adalah Maraton yang mudah membuat lelah dan cepat lupa.',
          ],
          solution:
            'console.log("Belajar 1 jam sehari + kerjakan latihan:", "Konsisten");\nconsole.log("Baca 8 jam sehari tanpa pernah mengetik:", "Maraton");',
        },
        {
          id: 'f00-m2-ex3',
          title: 'Urutkan 3 Langkah Siklus Belajar',
          instruction:
            'Lengkapi urutan belajar yang disarankan pada web ini. Ganti ??? dengan: Proyek mini, Paham konsep, atau Latihan kecil.',
          difficulty: 2,
          starterCode:
            '// Susun urutan dari tahap awal sampai penutup fase\nconsole.log("Tahap 1:", "???");\nconsole.log("Tahap 2:", "???");\nconsole.log("Tahap 3:", "???");\n',
          expectedOutput: [
            'Tahap 1: Paham konsep',
            'Tahap 2: Latihan kecil',
            'Tahap 3: Proyek mini',
          ],
          hints: [
            'Selalu mulai dari memahami gambaran konsepnya terlebih dahulu.',
            'Sebelum merakit proyek mini, biasakan tangan lewat latihan kecil yang berulang.',
          ],
          solution:
            'console.log("Tahap 1:", "Paham konsep");\nconsole.log("Tahap 2:", "Latihan kecil");\nconsole.log("Tahap 3:", "Proyek mini");',
        },
      ],
      pitfalls: [
        {
          title: 'Terjebak membaca teori tanpa praktik (tutorial hell)',
          mistake:
            'Terus menonton video atau membaca materi sampai Fase 10, tetapi belum pernah mengetik satu file pun sendiri di laptop.',
          industryFix:
            'Berhenti setiap selesai satu sub-modul dan kerjakan latihan serta praktik laptopnya sendiri tanpa sekadar menyalin.',
        },
        {
          title: 'Melompat langsung ke topik keren di tengah kurikulum',
          mistake:
            'Langsung membuka React atau database PostgreSQL sebelum paham HTML, CSS, dan logika JavaScript dasar.',
          industryFix:
            'Ikuti urutan fase dari Blok A ke Blok F; fondasi yang kuat membuat materi lanjutan jauh lebih mudah dipahami.',
        },
      ],
    },
    {
      id: 'f00-m3',
      code: '00.3',
      title: 'Dasar Komputer untuk Programmer',
      summary:
        'Setelah sub-modul ini kamu bisa memahami struktur folder, membaca ekstensi file (termasuk file tersembunyi), membedakan path absolut dan relatif, serta memberi nama file yang rapi.',
      estimatedMinutes: 80,
      windowsPowerShellNote:
        'Windows secara bawaan menyembunyikan ekstensi file sehingga file bernama kasir.js.txt sering terlihat seperti kasir.js. Di Windows 10 File Explorer: klik tab View lalu centang "File name extensions". Di Windows 11: klik menu View -> Show -> centang "File name extensions" (dan bila perlu "Hidden items").',
      paragraphs: [
        'Sebelum menulis kode, biasakan mengatur file dan folder dengan jelas. Komputer menyusun proyek seperti pohon: ada folder induk (parent), subfolder di dalamnya (child), dan file sebagai isinya. Setiap file punya ekstensi di belakang titik untuk menandai jenis isinya. Misalnya .html untuk struktur halaman web, .css untuk tampilan, .js untuk JavaScript, .txt untuk catatan, dan .png atau .jpg untuk gambar.',
        'Ada juga file tersembunyi yang namanya diawali titik, misalnya .gitignore atau .env. Di proyek pemrograman, file ini biasanya menyimpan pengaturan proyek. Di Fase 00 kamu belum perlu mengeditnya, cukup tahu keberadaannya normal dan jangan asal dihapus.',
        'Untuk menunjuk lokasi file, ada dua jenis alamat (path). Path absolut menulis alamat lengkap dari akar penyimpanan, misalnya C:\\Users\\Budi\\belajar-web\\index.html. Path relatif dihitung dari posisi folder tempat kamu sekarang berada, memakai satu titik (.) untuk folder saat ini dan dua titik (..) untuk naik satu tingkat ke folder induk. Contohnya ./logo.png artinya logo.png ada di folder yang sama, sedangkan ../gambar/logo.png artinya naik satu folder dulu lalu masuk ke folder gambar.',
        'Penamaan file sebaiknya pakai huruf kecil semua, tanpa spasi (ganti dengan tanda hubung -), dan tanpa simbol aneh seperti # atau &. Nama daftar-produk.html jauh lebih aman daripada Daftar Produk #1.html saat dipakai di terminal atau diunggah ke internet. Coba sendiri: buka File Explorer, aktifkan "File name extensions", lalu cek nama asli beberapa file di folder Downloads.',
      ],
      analogy:
        'Anggap saja seperti lemari arsip. Lemari utama adalah folder induk, laci adalah subfolder, kertas di dalamnya adalah file, dan warna map adalah ekstensi. Path absolut seperti alamat lengkap dari kota sampai nomor laci. Path relatif cukup petunjuk dari tempatmu berdiri, misalnya "di laci sebelah".',
      bullets: [
        'Ekstensi file menandai jenis data: .html (kerangka web), .css (gaya), .js (JavaScript), .json (data terstruktur), .txt (catatan).',
        'Nyalakan "File name extensions" di File Explorer Windows agar terhindar dari ekstensi ganda seperti index.html.txt.',
        'File berawalan titik (seperti .gitignore atau .env) adalah file pengaturan proyek, jangan asal dihapus.',
        'Pada path relatif: satu titik (.) berarti folder saat ini, dua titik (..) berarti naik satu tingkat ke folder induk.',
        'Pakai huruf kecil dan tanda hubung (-), tanpa spasi (contoh: laporan-harian.txt).',
      ],
      table: {
        caption: 'Tabel 0.3 - Ekstensi File yang Sering Ditemui Pemula Web',
        headers: ['Ekstensi', 'Jenis File', 'Contoh Nama Rapi', 'Fungsi di TokoKarsa'],
        rows: [
          ['.html', 'Dokumen HTML', 'index.html', 'Kerangka utama halaman web (dibahas di F02)'],
          ['.css', 'Dokumen CSS', 'gaya-utama.css', 'Warna, ukuran huruf, dan tata letak (dibahas di F03–F04)'],
          ['.js', 'Kode JavaScript', 'kasir-console.js', 'Logika perhitungan & interaksi web (dibahas di F05–F09)'],
          ['.json', 'Data / Pengaturan', 'package.json', 'Daftar informasi terstruktur & pengaturan proyek'],
          ['.md / .txt', 'Teks / Catatan', 'catatan-belajar.md', 'Dokumentasi README dan catatan belajar harian'],
          ['.png / .jpg', 'Gambar', 'logo-tokokarsa.png', 'Aset logo dan foto produk di halaman toko'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Struktur Pohon Folder & Penulisan Path Relatif',
        language: 'text',
        caption:
          'Pahami cara membaca diagram folder dan bagaimana path ./ maupun ../ bekerja dari posisi file saat ini.',
        lines: [
          {
            code: 'belajar-web/',
            syntaxFocus: 'Folder induk (root proyek)',
            explanation:
              'Folder utama tempat seluruh file belajar proyek ini disimpan. Tanda garis miring (/) di akhir menandakan ini adalah folder, bukan file.',
            whyUsed:
              'Menjaga semua file proyek berkumpul di satu tempat sehingga mudah dicari dan dipindahkan.',
          },
          {
            code: '├── catatan/rencana-belajar.txt',
            syntaxFocus: 'Subfolder catatan/ & nama file rapi',
            explanation:
              'File rencana-belajar.txt berada di dalam subfolder catatan/. Tidak ada spasi maupun huruf kapital yang rawan error.',
            whyUsed:
              'Memisahkan dokumen catatan dari file gambar atau latihan kode.',
          },
          {
            code: '├── gambar/logo-tokokarsa.png',
            syntaxFocus: 'Subfolder gambar/ & ekstensi .png',
            explanation:
              'Menyimpan aset gambar di folder khusus dengan ekstensi gambar asli.',
            whyUsed:
              'Saat gambar bertambah banyak, folder utama tetap bersih dan mudah dibaca.',
          },
          {
            code: '└── index.html',
            syntaxFocus: 'File utama di akar folder proyek',
            explanation:
              'File index.html berdiri sejajar dengan folder catatan/ dan gambar/.',
            whyUsed:
              'Browser dan server web secara bawaan mencari file bernama index.html sebagai halaman pembuka.',
          },
          {
            code: 'Dari index.html  -> ./gambar/logo-tokokarsa.png',
            syntaxFocus: 'Path relatif (.) = folder saat ini',
            explanation:
              'Mulai dari belajar-web/ (lokasi index.html), masuk ke folder gambar/, lalu pilih logo-tokokarsa.png.',
            whyUsed:
              'Tetap berfungsi normal walaupun seluruh folder belajar-web dipindahkan ke laptop lain.',
          },
          {
            code: 'Dari catatan/    -> ../gambar/logo-tokokarsa.png',
            syntaxFocus: 'Path relatif (..) = naik satu folder',
            explanation:
              'Dari dalam catatan/, simbol .. naik dulu ke folder induk belajar-web/, lalu masuk ke gambar/ untuk menemukan logo-tokokarsa.png.',
            whyUsed:
              'Menghubungkan file antar subfolder yang berbeda tanpa memakai alamat absolut C:\\Users\\...',
          },
        ],
      },
      exercises: [
        {
          id: 'f00-m3-ex1',
          title: 'Tentukan Ekstensi File yang Tepat',
          instruction:
            'Ganti tanda ??? pada tiga baris di bawah dengan ekstensi yang benar (sertakan titiknya): .html, .css, atau .js.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan .html, .css, atau .js\nconsole.log("Kerangka halaman TokoKarsa:", "???");\nconsole.log("Warna dan tata letak halaman:", "???");\nconsole.log("Logika hitung total belanja:", "???");\n',
          expectedOutput: [
            'Kerangka halaman TokoKarsa: .html',
            'Warna dan tata letak halaman: .css',
            'Logika hitung total belanja: .js',
          ],
          hints: [
            'Kerangka halaman memakai HTML, sedangkan gaya warna dan ukuran memakai CSS.',
            'Logika perhitungan program menggunakan JavaScript yang ekstensinya .js.',
          ],
          solution:
            'console.log("Kerangka halaman TokoKarsa:", ".html");\nconsole.log("Warna dan tata letak halaman:", ".css");\nconsole.log("Logika hitung total belanja:", ".js");',
        },
        {
          id: 'f00-m3-ex2',
          title: 'Rapikan Nama File Sesuai Standar Programmer',
          instruction:
            'Ubah dua nama file berantakan berikut menjadi huruf kecil semua dan ganti spasi dengan tanda hubung (-) tanpa mengubah ekstensinya:\n1) "Daftar Produk.html"\n2) "Foto Kopi.png"',
          difficulty: 2,
          starterCode:
            '// Tulis nama file versi rapi (huruf kecil, pakai tanda hubung)\nconsole.log("File 1:", "???");\nconsole.log("File 2:", "???");\n',
          expectedOutput: [
            'File 1: daftar-produk.html',
            'File 2: foto-kopi.png',
          ],
          hints: [
            'Ubah semua huruf besar menjadi huruf kecil (d, p, f, k).',
            'Ganti satu spasi di antara dua kata dengan tanda minus/hubung (-).',
          ],
          solution:
            'console.log("File 1:", "daftar-produk.html");\nconsole.log("File 2:", "foto-kopi.png");',
        },
        {
          id: 'f00-m3-ex3',
          title: 'Tentukan Path Relatif File Logo',
          instruction:
            'Di folder belajar-web/ terdapat file index.html, subfolder catatan/, dan file logo.png di dalam folder belajar-web/. Ganti ??? dengan path relatif untuk memanggil logo.png:\n- Jika sedang berada di folder belajar-web/ (pakai ./)\n- Jika sedang berada di subfolder catatan/ (pakai ../)',
          difficulty: 2,
          starterCode:
            '// Gunakan format ./nama-file atau ../nama-file\nconsole.log("Dari belajar-web/:", "???");\nconsole.log("Dari belajar-web/catatan/:", "???");\n',
          expectedOutput: [
            'Dari belajar-web/: ./logo.png',
            'Dari belajar-web/catatan/: ../logo.png',
          ],
          hints: [
            'Satu titik (./) berarti cari langsung di folder saat ini.',
            'Dua titik (../) berarti naik satu tingkat dulu ke folder induk belajar-web/ baru ambil logo.png.',
          ],
          solution:
            'console.log("Dari belajar-web/:", "./logo.png");\nconsole.log("Dari belajar-web/catatan/:", "../logo.png");',
        },
      ],
      pitfalls: [
        {
          title: 'Jebakan ekstensi file ganda di Windows (.txt tersembunyi)',
          mistake:
            'Menyimpan file bernama kasir.js lewat Notepad saat "File name extensions" mati, sehingga nama aslinya menjadi kasir.js.txt dan gagal dijalankan.',
          industryFix:
            'Nyalakan opsi "File name extensions" di File Explorer Windows dan biasakan membuat file kode langsung dari dalam VS Code.',
        },
        {
          title: 'Menaruh spasi atau simbol aneh di nama file dan folder',
          mistake:
            'Membuat folder bernama Belajar Web #1 atau file Halaman Utama (Final).html.',
          industryFix:
            'Pakai huruf kecil, angka, dan tanda hubung saja, misalnya belajar-web dan halaman-utama.html.',
        },
        {
          title: 'Memakai path absolut C:\\Users\\... di dalam proyek web',
          mistake:
            'Menunjuk gambar dengan alamat lengkap laptop pribadi sehingga gambar langsung rusak saat folder dipindah ke komputer lain atau diunggah online.',
          industryFix:
            'Selalu gunakan path relatif (seperti ./gambar/logo.png atau ../gambar/logo.png) di dalam proyek web.',
        },
      ],
    },
    {
      id: 'f00-m4',
      code: '00.4',
      title: 'Instal & Mengenal VS Code & Node.js LTS',
      summary:
        'Setelah sub-modul ini kamu bisa memasang VS Code beserta ekstensi wajib, mengaktifkan Format on Save, serta memasang Node.js LTS dan memverifikasinya dengan perintah node -v.',
      estimatedMinutes: 80,
      windowsPowerShellNote:
        'Setelah memasang Node.js LTS atau VS Code di Windows, tutup seluruh jendela PowerShell / VS Code yang sudah terbuka lalu buka kembali agar sistem mengenali perintah baru. Jika PowerShell menolak perintah npm -v dengan pesan merah "npm.ps1 cannot be loaded because running scripts is disabled", cukup ganti dengan npm.cmd -v (aman tanpa mengubah pengaturan keamanan Windows).',
      paragraphs: [
        'Ada dua alat kerja utama yang perlu dipasang di laptop. Pertama VS Code (Visual Studio Code), editor kode gratis yang umum dipakai developer web. Saat instalasi di Windows dari code.visualstudio.com, centang "Add to PATH" dan "Add Open with Code" supaya folder proyek gampang dibuka dari terminal. Kedua Node.js, mesin untuk menjalankan JavaScript di luar browser. Node.js wajib sudah terpasang sebelum masuk ke Fase 05 (proyek mini Kasir Console).',
        'Di nodejs.org ada dua pilihan unduhan: LTS (Long Term Support) dan Current. Pilih versi LTS karena lebih stabil dan didukung jangka panjang. Setelah selesai instal, tutup lalu buka ulang terminal (jendela perintah teks, dilatih lebih lanjut di 00.5). Ketik node -v untuk memastikan muncul nomor versi seperti v22.14.0. Kamu juga bisa cek npm (pengelola paket bawaan Node.js) dengan npm -v atau npm.cmd -v di Windows.',
        'Empat bagian utama layar VS Code: Explorer di kiri untuk daftar folder/file, Editor di tengah untuk menulis kode, Terminal bawaan di bawah (Ctrl + `, tombol di bawah Esc sebelah kiri angka 1), dan Extensions (Ctrl + Shift + X). Untuk awal, cukup pasang tiga ekstensi: Prettier (merapikan format kode), Live Server (pratinjau HTML), dan ESLint (penanda kesalahan kode).',
        'Agar tidak perlu merapikan spasi dan indentasi manual, buka Settings (Ctrl + ,), ubah "Default Formatter" ke "Prettier - Code formatter", lalu centang "Format On Save". Perhatikan juga tanda titik putih di sebelah nama file pada tab Editor, itu tanda file belum disimpan. Tekan Ctrl + S tiap selesai mengedit. Coba sendiri: cek apakah VS Code dan Node.js LTS sudah terpasang, lalu ikuti langkah instalasinya di tab 04 Praktik di Laptop.',
      ],
      analogy:
        'VS Code itu meja kerja utama untuk menulis kode. Prettier merapikan susunan kode tiap kali disimpan, Live Server membuka pratinjau halaman web, dan ESLint memberi peringatan kalau ada potensi salah ketik. Node.js LTS sendiri ibarat kompor standar yang stabil untuk menjalankan JavaScript di terminal.',
      bullets: [
        'Unduh VS Code dari code.visualstudio.com dan centang "Add to PATH" saat instalasi di Windows.',
        'Unduh Node.js versi LTS (bukan Current) dari nodejs.org karena dipakai mulai Fase 05.',
        'Cek instalasi di terminal dengan node -v (muncul huruf v dan nomor versi) serta npm.cmd -v (atau npm -v).',
        'Tiga ekstensi awal di VS Code: Prettier, Live Server, dan ESLint.',
        'Aktifkan Format on Save dengan Default Formatter Prettier, lalu tekan Ctrl + S sampai titik putih di tab hilang.',
      ],
      table: {
        caption: 'Tabel 0.4 - Shortcut & Ekstensi Awal VS Code',
        headers: ['Shortcut / Ekstensi', 'Jenis', 'Fungsi Harian', 'Tips Pemula'],
        rows: [
          ['Ctrl + S', 'Shortcut', 'Menyimpan file yang sedang dibuka', 'Cek titik putih di tab; jika hilang berarti sudah tersimpan'],
          ['Ctrl + `', 'Shortcut', 'Membuka/menutup Terminal bawaan VS Code', 'Tombol ` berada di bawah Esc, sebelah kiri angka 1'],
          ['Ctrl + P', 'Shortcut', 'Mencari & membuka file dengan cepat', 'Tidak perlu klik banyak folder saat proyek membesar'],
          ['Ctrl + Z', 'Shortcut', 'Membatalkan perubahan terakhir (Undo)', 'Penyelamat cepat bila tidak sengaja menghapus baris'],
          ['Prettier', 'Ekstensi', 'Merapikan indentasi & tanda kutip otomatis', 'Padukan dengan pengaturan Format on Save aktif'],
          ['Live Server', 'Ekstensi', 'Membuka file HTML & auto-refresh browser', 'Akan langsung dipakai mulai Fase 02'],
          ['ESLint', 'Ekstensi', 'Menandai bug & salah ketik aturan kode', 'Berguna saat mulai menulis JavaScript di Fase 05+'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Perintah Verifikasi VS Code & Node.js LTS di PowerShell',
        language: 'powershell',
        caption:
          'Jalankan satu baris demi satu baris untuk memastikan kedua alat kerja utama siap dipakai.',
        lines: [
          {
            code: 'node -v',
            syntaxFocus: 'Cek versi Node.js terpasang',
            explanation:
              'Meminta Node.js menampilkan nomor versinya. Tanda -v adalah singkatan dari version.',
            whyUsed:
              'Membuktikan mesin penjalan JavaScript siap dipakai untuk proyek mini Fase 05 (Kasir Console) dan seterusnya.',
          },
          {
            code: '# Contoh output: v22.14.0',
            syntaxFocus: 'Contoh hasil output (bukan perintah)',
            explanation:
              'Tanda # di awal adalah komentar, jadi jangan diketik sebagai perintah. Baris ini hanya contoh hasil setelah node -v dijalankan (versi kamu bisa v20.x atau v22.x selama berstatus LTS).',
            whyUsed:
              'Selama muncul huruf v diikuti angka versi tanpa teks merah, instalasi sudah berhasil.',
          },
          {
            code: 'npm -v',
            syntaxFocus: 'Cek versi npm (pengelola paket)',
            explanation:
              'npm ikut terpasang otomatis bersama Node.js. Di macOS/Linux atau terminal lain, perintah ini langsung mencetak angka versi.',
            whyUsed:
              'Di kemudian hari (Blok C & D), npm dipakai untuk memasang paket proyek web seperti React.',
          },
          {
            code: 'npm.cmd -v',
            syntaxFocus: 'Alternatif aman di Windows PowerShell',
            explanation:
              'Jika PowerShell memblokir npm.ps1 karena kebijakan ExecutionPolicy, memanggil npm.cmd menjalankan perintah npm tanpa hambatan.',
            whyUsed:
              'Solusi paling aman untuk pengguna Windows tanpa perlu mengutak-atik izin keamanan sistem.',
          },
          {
            code: 'code -v',
            syntaxFocus: 'Cek perintah VS Code di terminal',
            explanation:
              'Memastikan opsi "Add to PATH" sudah aktif sehingga VS Code bisa dipanggil langsung dari terminal.',
            whyUsed:
              'Memudahkan membuka seluruh folder proyek sekaligus dari posisi terminal.',
          },
          {
            code: 'code .',
            syntaxFocus: 'Buka folder aktif di VS Code',
            explanation:
              'Titik (.) berarti folder saat ini. Perintah ini langsung membuka folder tempat kursor terminal berdiri ke dalam VS Code.',
            whyUsed:
              'Kebiasaan harian programmer agar panel Explorer VS Code langsung menampilkan folder proyek yang tepat.',
          },
        ],
      },
      exercises: [
        {
          id: 'f00-m4-ex1',
          title: 'Pilih Versi Node.js & Perintah Verifikasinya',
          instruction:
            'Ganti tanda ??? pertama dengan pilihan versi yang dianjurkan (LTS atau Current), dan ??? kedua dengan perintah untuk mengecek versi Node.js di terminal.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? sesuai anjuran instalasi Node.js di Fase 00\nconsole.log("Versi Node.js yang stabil:", "???");\nconsole.log("Perintah cek versi:", "???");\n',
          expectedOutput: [
            'Versi Node.js yang stabil: LTS',
            'Perintah cek versi: node -v',
          ],
          hints: [
            'LTS (Long Term Support) adalah versi yang didukung jangka panjang dan direkomendasikan untuk belajar.',
            'Perintah cek versi Node.js adalah nama programnya diikuti spasi dan -v.',
          ],
          solution:
            'console.log("Versi Node.js yang stabil:", "LTS");\nconsole.log("Perintah cek versi:", "node -v");',
        },
        {
          id: 'f00-m4-ex2',
          title: 'Pasangkan Ekstensi Wajib VS Code dengan Fungsinya',
          instruction:
            'Ganti tanda ??? dengan nama ekstensi yang tepat: Prettier, Live Server, atau ESLint.',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan Prettier, Live Server, atau ESLint\nconsole.log("Merapikan format kode otomatis:", "???");\nconsole.log("Membuka HTML dan auto-refresh browser:", "???");\nconsole.log("Menandai potensi error penulisan kode:", "???");\n',
          expectedOutput: [
            'Merapikan format kode otomatis: Prettier',
            'Membuka HTML dan auto-refresh browser: Live Server',
            'Menandai potensi error penulisan kode: ESLint',
          ],
          hints: [
            'Prettier bertugas mempercantik atau merapikan tampilan kode (spasi, baris, kutip).',
            'Live Server menjalankan pratinjau web di browser; ESLint bertindak sebagai pemeriksa aturan kode.',
          ],
          solution:
            'console.log("Merapikan format kode otomatis:", "Prettier");\nconsole.log("Membuka HTML dan auto-refresh browser:", "Live Server");\nconsole.log("Menandai potensi error penulisan kode:", "ESLint");',
        },
        {
          id: 'f00-m4-ex3',
          title: 'Kenali Shortcut Penting VS Code',
          instruction:
            'Ganti tanda ??? dengan kombinasi shortcut VS Code yang benar (tulis persis memakai spasi dan tanda +):\n- Menyimpan file\n- Membuka terminal bawaan (gunakan tanda backtick `)',
          difficulty: 2,
          starterCode:
            '// Contoh penulisan shortcut: Ctrl + Z\nconsole.log("Simpan file:", "???");\nconsole.log("Buka terminal bawaan:", "???");\n',
          expectedOutput: [
            'Simpan file: Ctrl + S',
            'Buka terminal bawaan: Ctrl + `',
          ],
          hints: [
            'Simpan (Save) memakai huruf S: Ctrl + S.',
            'Terminal bawaan memakai tombol backtick (`) yang ada di sebelah kiri angka 1.',
          ],
          solution:
            'console.log("Simpan file:", "Ctrl + S");\nconsole.log("Buka terminal bawaan:", "Ctrl + `");',
        },
      ],
      pitfalls: [
        {
          title: 'Lupa menutup dan membuka ulang terminal setelah instalasi Node.js',
          mistake:
            'Langsung mengetik node -v di jendela PowerShell lama yang sudah terbuka sebelum instalasi, lalu bingung saat muncul pesan node is not recognized.',
          industryFix:
            'Selalu tutup semua jendela PowerShell dan VS Code setelah memasang alat baru, lalu buka kembali agar PATH terbaru terbaca.',
        },
        {
          title: 'Memilih Node.js versi Current yang masih eksperimental',
          mistake:
            'Mengunduh tombol Current hanya karena angkanya terlihat lebih besar dari versi LTS.',
          industryFix:
            'Pilih versi LTS (Long Term Support) dari nodejs.org agar stabil dan cocok dengan seluruh panduan kurikulum.',
        },
        {
          title: 'Lupa menekan Ctrl + S sebelum menguji perubahan',
          mistake:
            'Sudah mengedit kode tetapi masih ada titik putih di tab VS Code, lalu bingung kenapa hasil yang dijalankan masih versi lama.',
          industryFix:
            'Biasakan menekan Ctrl + S setiap selesai mengedit, atau aktifkan Auto Save di menu File VS Code.',
        },
      ],
    },
    {
      id: 'f00-m5',
      code: '00.5',
      title: 'Terminal dari Nol',
      summary:
        'Setelah sub-modul ini kamu bisa memahami teks prompt terminal, berpindah serta membuat folder dengan pwd, dir/ls, mkdir, cd, dan cd .., serta memakai Tab completion dan Ctrl + C.',
      estimatedMinutes: 90,
      windowsPowerShellNote:
        'Pada Windows PowerShell 5.1 bawaan, JANGAN menggabungkan dua perintah memakai tanda && (akan muncul error "The token \'&&\' is not a valid statement separator"). Ketik satu perintah per baris lalu tekan Enter. Untuk menyalin atau menempel teks di Terminal VS Code / Windows Terminal modern, gunakan Ctrl + Shift + C dan Ctrl + Shift + V; sedangkan di jendela Windows PowerShell 5.1 klasik, cukup klik kanan atau tekan Ctrl + V untuk menempel.',
      paragraphs: [
        'Sehari-hari kamu mungkin terbiasa mengklik folder pakai mouse di File Explorer, itu disebut GUI (Graphical User Interface). Developer tetap memakainya, tapi untuk menjalankan Node.js, mengelola proyek, atau memakai Git, kita lebih sering memakai Terminal atau CLI (Command Line Interface): layar teks tempat kita mengetik perintah langsung.',
        'Perhatikan teks di sebelah kiri kursor, itu disebut prompt (misalnya PS C:\\Users\\Budi\\Downloads>). Bagian itu menunjukkan di folder mana kamu sedang berada. Enam perintah dasar yang paling sering dipakai: pwd (cek posisi folder), dir atau ls (lihat isi folder), mkdir nama-folder (buat folder baru), cd nama-folder (masuk ke subfolder), cd .. (naik satu tingkat), dan clear atau cls (bersihkan layar).',
        'Kamu tidak perlu mengetik nama folder panjang huruf demi huruf. Ketik 2-3 huruf awal (misalnya cd bel) lalu tekan Tab supaya terminal melengkapinya otomatis. Pakai panah atas/bawah untuk memanggil ulang perintah sebelumnya. Kalau ada proses yang terus jalan atau macet, tekan Ctrl + C untuk menghentikannya.',
        'Coba sendiri: buka terminal bawaan VS Code dengan Ctrl + `, ketik pwd untuk melihat posisi awal, lalu dir untuk melihat isi folder. Kedua perintah ini hanya membaca info, tidak mengubah atau menghapus file apa pun.',
      ],
      analogy:
        'Pakai File Explorer (GUI) seperti keliling gudang sambil menunjuk kotak satu-satu. Pakai Terminal (CLI) seperti menulis instruksi pendek ke asisten gudang: "buat rak catatan", "masuk ke catatan", "lihat isinya".',
      bullets: [
        'Prompt (misalnya PS C:\\Users\\Budi>) selalu menunjukkan folder aktif saat ini.',
        'Enam perintah dasar: pwd (posisi), dir/ls (lihat isi), mkdir (buat folder), cd (masuk), dan cd .. (naik ke folder induk).',
        'Tekan Tab untuk melengkapi nama folder otomatis agar jarang typo.',
        'Pakai panah atas untuk memanggil ulang perintah lama, dan Ctrl + C untuk menghentikan proses.',
        'Di Windows PowerShell 5.1, ketik satu perintah per baris lalu Enter, jangan pakai &&.',
      ],
      table: {
        caption: 'Tabel 0.5 - Daftar Perintah Terminal Dasar',
        headers: ['Perintah PowerShell', 'Padanan macOS / Linux', 'Arti & Fungsi', 'Contoh Pemakaian'],
        rows: [
          ['pwd', 'pwd', 'Print Working Directory: cetak alamat folder aktif', 'pwd'],
          ['dir (atau ls)', 'ls', 'Lihat daftar file dan subfolder di folder aktif', 'dir'],
          ['mkdir nama', 'mkdir nama', 'Make Directory: buat folder baru', 'mkdir belajar-web'],
          ['cd nama', 'cd nama', 'Change Directory: masuk ke subfolder', 'cd belajar-web'],
          ['cd ..', 'cd ..', 'Naik satu tingkat ke folder induk', 'cd ..'],
          ['cls (atau clear)', 'clear', 'Bersihkan teks lama di layar terminal', 'clear'],
          ['Ctrl + C', 'Ctrl + C', 'Batalkan atau hentikan perintah yang sedang jalan', '(tekan tombol keyboard)'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Perintah Terminal Membangun Struktur belajar-web/',
        language: 'powershell',
        caption:
          'Setiap baris diketik satu per satu lalu tekan Enter agar 100% aman di Windows PowerShell 5.1.',
        lines: [
          {
            code: 'pwd',
            syntaxFocus: 'Cek posisi awal sebelum membuat folder',
            explanation:
              'Menampilkan alamat lengkap folder aktif saat ini agar folder proyekmu nanti tidak nyasar di tempat yang sulit dicari.',
            whyUsed:
              'Kebiasaan profesional pertama sebelum membuat file atau menjalankan perintah instalasi apa pun.',
          },
          {
            code: 'mkdir belajar-web',
            syntaxFocus: 'mkdir + nama folder tanpa spasi',
            explanation:
              'Membuat satu folder induk baru bernama belajar-web di lokasi aktif saat ini.',
            whyUsed:
              'Membuat ruang khusus agar semua latihan tidak bercampur dengan file lain di komputer.',
          },
          {
            code: 'cd belajar-web',
            syntaxFocus: 'cd (masuk ke subfolder)',
            explanation:
              'Memindahkan posisi aktif terminal masuk ke dalam folder belajar-web. Prompt akan berubah menampilkan ...\\belajar-web>.',
            whyUsed:
              'Agar subfolder berikutnya benar-benar terbuat di dalam belajar-web, bukan di luar.',
          },
          {
            code: 'mkdir catatan',
            syntaxFocus: 'Buat subfolder catatan',
            explanation:
              'Membuat subfolder catatan di dalam belajar-web/.',
            whyUsed:
              'Menyediakan tempat rapi khusus rangkuman belajar harian.',
          },
          {
            code: 'mkdir latihan',
            syntaxFocus: 'Buat subfolder latihan',
            explanation:
              'Membuat subfolder latihan di dalam belajar-web/.',
            whyUsed:
              'Memisahkan file percobaan kode dari catatan teks.',
          },
          {
            code: 'dir',
            syntaxFocus: 'Verifikasi daftar isi folder',
            explanation:
              'Menampilkan daftar subfolder (catatan dan latihan) untuk memastikan keduanya benar-benar berhasil dibuat.',
            whyUsed:
              'Membiasakan mengecek hasil setelah menjalankan perintah terminal.',
          },
          {
            code: 'cd ..',
            syntaxFocus: 'Naik satu tingkat ke folder induk',
            explanation:
              'Keluar dari belajar-web kembali ke folder sebelumnya. Perhatikan ada satu spasi antara cd dan dua titik (..).',
            whyUsed:
              'Perlu dikuasai agar bebas bergerak naik-turun antar folder proyek.',
          },
        ],
      },
      exercises: [
        {
          id: 'f00-m5-ex1',
          title: 'Buat Folder belajar-web lalu Masuk ke Dalamnya',
          instruction:
            'Ganti tanda ??? pada baris pertama dengan perintah untuk membuat folder belajar-web, dan pada baris kedua dengan perintah untuk masuk ke dalamnya.',
          difficulty: 1,
          starterCode:
            '// Tulis perintah PowerShell lengkap (tanpa &&)\nconsole.log("Langkah 1 (buat folder):", "???");\nconsole.log("Langkah 2 (masuk folder):", "???");\n',
          expectedOutput: [
            'Langkah 1 (buat folder): mkdir belajar-web',
            'Langkah 2 (masuk folder): cd belajar-web',
          ],
          hints: [
            'Membuat folder baru memakai perintah mkdir diikuti spasi lalu nama folder.',
            'Berpindah masuk ke subfolder memakai perintah cd diikuti spasi lalu nama folder.',
          ],
          solution:
            'console.log("Langkah 1 (buat folder):", "mkdir belajar-web");\nconsole.log("Langkah 2 (masuk folder):", "cd belajar-web");',
        },
        {
          id: 'f00-m5-ex2',
          title: 'Cek Posisi Folder & Naik ke Folder Induk',
          instruction:
            'Ganti tanda ??? dengan perintah terminal yang benar untuk melihat posisi folder saat ini dan naik satu tingkat ke folder induk.',
          difficulty: 1,
          starterCode:
            '// Gunakan perintah dasar terminal\nconsole.log("Cek posisi folder saat ini:", "???");\nconsole.log("Naik satu tingkat ke folder induk:", "???");\n',
          expectedOutput: [
            'Cek posisi folder saat ini: pwd',
            'Naik satu tingkat ke folder induk: cd ..',
          ],
          hints: [
            'Singkatan dari Print Working Directory adalah 3 huruf: pwd.',
            'Perintah naik satu tingkat memakai cd diikuti spasi dan dua titik.',
          ],
          solution:
            'console.log("Cek posisi folder saat ini:", "pwd");\nconsole.log("Naik satu tingkat ke folder induk:", "cd ..");',
        },
        {
          id: 'f00-m5-ex3',
          title: 'Kenali Tombol Penyelamat di Terminal',
          instruction:
            'Ganti tanda ??? dengan nama tombol keyboard yang tepat (tulis persis: Tab atau Ctrl + C).',
          difficulty: 2,
          starterCode:
            '// Ganti ??? dengan Tab atau Ctrl + C\nconsole.log("Melengkapi nama folder otomatis:", "???");\nconsole.log("Menghentikan perintah yang macet:", "???");\n',
          expectedOutput: [
            'Melengkapi nama folder otomatis: Tab',
            'Menghentikan perintah yang macet: Ctrl + C',
          ],
          hints: [
            'Tombol di sebelah kiri huruf Q dipakai untuk melengkapi nama file/folder secara otomatis.',
            'Kombinasi tombol Ctrl + C adalah rem darurat untuk membatalkan proses di terminal.',
          ],
          solution:
            'console.log("Melengkapi nama folder otomatis:", "Tab");\nconsole.log("Menghentikan perintah yang macet:", "Ctrl + C");',
        },
      ],
      pitfalls: [
        {
          title: 'Menjalankan perintah di folder yang salah',
          mistake:
            'Langsung membuat folder atau menjalankan file tanpa mengecek prompt maupun pwd, sehingga muncul error file tidak ditemukan.',
          industryFix:
            'Biasakan selalu melihat alamat di kiri kursor atau mengetik pwd dan dir sebelum menjalankan perintah penting.',
        },
        {
          title: 'Menggabungkan perintah dengan && di PowerShell 5.1',
          mistake:
            'Menyalin perintah seperti mkdir belajar-web && cd belajar-web ke PowerShell bawaan Windows sehingga muncul error syntax.',
          industryFix:
            'Tulis satu perintah per baris lalu tekan Enter satu per satu.',
        },
        {
          title: 'Mengetik nama folder panjang tanpa memakai tombol Tab',
          mistake:
            'Mengetik manual seluruh nama folder panjang lalu gagal karena kurang satu huruf atau salah eja.',
          industryFix:
            'Ketik 2–3 huruf awalnya saja lalu tekan tombol Tab agar terminal melengkapi ejaannya dengan tepat.',
        },
      ],
    },
    {
      id: 'f00-m6',
      code: '00.6',
      title: 'Cara Belajar & Mencari Bantuan',
      summary:
        'Setelah sub-modul ini kamu bisa membaca pesan error, mencari solusi di Google/MDN tanpa menyertakan path pribadi, dan memakai AI sebagai tutor.',
      estimatedMinutes: 60,
      windowsPowerShellNote:
        'Saat menyalin pesan error dari PowerShell untuk dicari di Google atau ditanyakan ke AI, hapus dulu nama pengguna atau folder pribadi (seperti C:\\Users\\Budi) agar privasi tetap terjaga dan hasil pencarian jauh lebih tepat.',
      paragraphs: [
        'Tulisan merah di terminal itu wajar dan bukan berarti laptopmu rusak. Pesan error cuma memberi tahu bagian mana yang tidak cocok. Cara membacanya: (1) cari kalimat inti error-nya (biasanya di baris pertama atau paling akhir), (2) lihat nama perintah atau file yang disebut, dan (3) cek apakah ada typo, salah folder, atau tanda baca yang kurang.',
        'Kalau sudah mencoba 10-15 menit masih buntu, cari di Google atau dokumentasi resmi seperti MDN Web Docs (developer.mozilla.org). Tulis nama alatnya (misalnya powershell atau javascript) lalu tempel inti pesan error dalam bahasa Inggris. Hapus nama folder pribadi seperti C:\\Users\\Budi\\Downloads supaya hasilnya lebih tepat dan privasi terjaga.',
        'AI juga bisa dipakai belajar, tapi bedakan cara joki dan cara tutor. Gaya joki ("kerjakan latihan ini buat saya") memang cepat, tapi bikin kamu tidak paham saat proyek membesar. Gaya tutor lebih berguna: tulis tujuanmu, tempel perintah atau kode plus pesan error-nya, lalu minta AI menjelaskan penyebab salahnya dan petunjuk langkah berikutnya.',
        'Coba sendiri: di langkah 4 tab 04 Praktik di Laptop nanti, kamu akan sengaja mengetik cd folder-khayalan supaya terbiasa membaca teks merah di PowerShell.',
      ],
      analogy:
        'Pesan error itu seperti lampu indikator di dasbor mobil yang menunjukkan bagian mana yang perlu dicek. AI tutor seperti pelatih renang yang mengoreksi gerakanmu dari pinggir kolam. Kalau pelatihnya yang disuruh berenang (joki), kamu tidak akan bisa berenang sendiri.',
      bullets: [
        'Pesan error menunjukkan bagian yang belum cocok, bukan tanda laptop rusak.',
        'Coba baca dan cek sendiri sekitar 10-15 menit sebelum mencari jawaban.',
        'Saat mencari di Google, hapus path pribadi (seperti C:\\Users\\Budi) dan salin inti pesan error plus nama alatnya.',
        'MDN Web Docs adalah rujukan utama untuk HTML, CSS, dan JavaScript.',
        'Pakai AI sebagai tutor: sertakan tujuan, percobaanmu, dan pesan error, lalu minta penjelasan konsepnya.',
      ],
      table: {
        caption: 'Tabel 0.6 - Bertanya ke AI: Gaya Joki vs Gaya Tutor',
        headers: ['Aspek', 'Gaya Joki (Merugikan Pemula)', 'Gaya Tutor (Membuat Cepat Paham)'],
        rows: [
          ['Contoh pertanyaan', '"Buatkan tugas folder belajar-web untuk saya."', '"Saya mau buat folder catatan di dalam belajar-web, tapi muncul Cannot find path. Kenapa ya?"'],
          ['Sertakan percobaan?', 'Tidak ada, langsung minta jawaban akhir', 'Ya, menempel perintah yang dicoba & teks error asli'],
          ['Hasil belajar', 'Cepat selesai tapi lupa & bingung saat error lagi', 'Paham penyebab masalah & bisa memperbaikinya sendiri lain kali'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Anatomi Pesan Error Nyata di Windows PowerShell',
        language: 'text',
        caption:
          'Klik tiap baris untuk belajar memilah mana bagian yang wajib dibaca dan mana yang cukup dilirik sekilas.',
        lines: [
          {
            code: 'PS C:\\Users\\Budi\\belajar-web> cd folder-salah',
            syntaxFocus: 'Prompt + perintah pemicu',
            explanation:
              'Baris ini memperlihatkan posisi folder aktifmu dan perintah persis yang baru saja dijalankan.',
            whyUsed:
              'Langkah pertama saat terjadi error: pastikan kamu sedang berada di folder yang benar dan cek ejaan perintah.',
          },
          {
            code: "cd : Cannot find path 'C:\\Users\\Budi\\belajar-web\\folder-salah'",
            syntaxFocus: 'Inti pesan error',
            explanation:
              'Kalimat paling penting! Artinya PowerShell mencari folder bernama folder-salah di lokasi tersebut tetapi tidak menemukannya.',
            whyUsed:
              'Langsung memberi tahu akar masalahnya: nama folder salah ketik, atau foldernya memang belum dibuat.',
          },
          {
            code: 'because it does not exist.',
            syntaxFocus: 'Penjelasan alasan langsung',
            explanation:
              'Menegaskan bahwa tujuan perintah cd tersebut memang belum ada di lokasi yang dicari.',
            whyUsed:
              'Membantu membedakan antara error tidak punya izin akses versus folder belum ada.',
          },
          {
            code: 'At line:1 char:1',
            syntaxFocus: 'Lokasi baris & kolom kesalahan',
            explanation:
              'Menunjukkan bahwa kesalahan terjadi pada baris ke-1 mulai karakter ke-1 (yaitu perintah cd yang barusan diketik).',
            whyUsed:
              'Sangat berguna saat suatu hari file skrip panjangmu mengalami error di baris ke-25.',
          },
          {
            code: '+ FullyQualifiedErrorId : PathNotFound',
            syntaxFocus: 'Kode kategori error teknis',
            explanation:
              'Label teknis resmi untuk jenis error ini (PathNotFound = jalur/alamat tidak ditemukan).',
            whyUsed:
              'Sangat akurat jika disalin sebagai kata kunci pencarian di Google (misal: powershell PathNotFound).',
          },
        ],
      },
      exercises: [
        {
          id: 'f00-m6-ex1',
          title: 'Bersihkan Kata Kunci Pencarian Google',
          instruction:
            'Kamu mendapat error: node : The term \'node\' is not recognized di laptop C:\\Users\\Siti. Pilih kata kunci pencarian paling bersih (tanpa nama pengguna/path pribadi). Ganti ??? dengan pilihan A atau B:\nA) powershell node is not recognized\nB) laptop siti C:\\Users\\Siti kenapa node merah',
          difficulty: 1,
          starterCode:
            '// Tulis huruf A atau B saja\nconsole.log("Kata kunci terbaik:", "???");\n',
          expectedOutput: ['Kata kunci terbaik: A'],
          hints: [
            'Hasil pencarian Google lebih akurat jika memakai nama alat + inti pesan error bahasa Inggris.',
            'Hapus nama pribadi (Siti) dan alamat folder C:\\Users\\Siti saat mencari solusi.',
          ],
          solution: 'console.log("Kata kunci terbaik:", "A");',
        },
        {
          id: 'f00-m6-ex2',
          title: 'Tentukan Langkah Pertama Saat Error Cannot find path',
          instruction:
            'Ketika menjalankan cd catatan muncul pesan "Cannot find path ... because it does not exist". Apa langkah pertama paling tepat? Ganti ??? dengan pilihan yang persis:\nCek isi folder dengan dir   atau   Instal ulang Windows',
          difficulty: 1,
          starterCode:
            '// Ganti ??? dengan pilihan langkah pertama yang tepat\nconsole.log("Langkah pertama:", "???");\n',
          expectedOutput: ['Langkah pertama: Cek isi folder dengan dir'],
          hints: [
            'Error Cannot find path hampir selalu berarti salah posisi folder, salah eja, atau foldernya belum dibuat.',
            'Perintah dir langsung memperlihatkan apakah subfolder catatan benar-benar ada di lokasi aktifmu.',
          ],
          solution: 'console.log("Langkah pertama:", "Cek isi folder dengan dir");',
        },
        {
          id: 'f00-m6-ex3',
          title: 'Bedakan Prompt AI Gaya Tutor vs Gaya Joki',
          instruction:
            'Catatan: berbeda dengan prompt terminal di 00.5 (alamat folder di kiri kursor), "prompt AI" adalah teks instruksi atau pertanyaan yang kita ketik ke AI. Ganti masing-masing ??? dengan kata: Tutor atau Joki.',
          difficulty: 2,
          starterCode:
            '// Ganti ??? dengan Tutor atau Joki\nconsole.log("Buatkan seluruh jawaban latihan 00.5 tanpa penjelasan:", "???");\nconsole.log("Ini perintah saya & errornya, jelaskan kenapa salah:", "???");\n',
          expectedOutput: [
            'Buatkan seluruh jawaban latihan 00.5 tanpa penjelasan: Joki',
            'Ini perintah saya & errornya, jelaskan kenapa salah: Tutor',
          ],
          hints: [
            'Meminta jawaban jadi tanpa berusaha atau tanpa meminta penjelasan adalah gaya Joki.',
            'Menyertakan percobaan sendiri + error dan meminta penjelasan konsep adalah gaya Tutor.',
          ],
          solution:
            'console.log("Buatkan seluruh jawaban latihan 00.5 tanpa penjelasan:", "Joki");\nconsole.log("Ini perintah saya & errornya, jelaskan kenapa salah:", "Tutor");',
        },
      ],
      pitfalls: [
        {
          title: 'Langsung menutup terminal saat melihat teks merah',
          mistake:
            'Merasa panik dan menutup jendela tanpa sempat membaca inti pesan error di baris pertama.',
          industryFix:
            'Baca pesan error bahasa Inggris pendeknya, lalu cek nama perintah atau file yang disebut.',
        },
        {
          title: 'Bertanya terlalu samar tanpa bukti error',
          mistake:
            'Menulis pertanyaan seperti "laptop saya error, gimana dong?" tanpa menyebutkan perintah apa yang diketik atau pesan merahnya.',
          industryFix:
            'Selalu sertakan tiga hal saat bertanya: apa tujuanmu, apa yang barusan kamu ketik, dan isi pesan error aslinya (tanpa path pribadi).',
        },
        {
          title: 'Menyalin kode dari AI tanpa memahami artinya',
          mistake:
            'Menempel seluruh jawaban jadi dari AI agar latihan cepat centang hijau padahal tidak mengerti satu pun barisnya.',
          industryFix:
            'Minta AI menjelaskan per baris dan cobalah mengetik ulang solusi itu dengan tanganmu sendiri sambil menguji apa yang berubah bila angkanya diganti.',
        },
      ],
    },
  ],
  challenge: {
    title: 'Lengkapi Skrip Setup Folder belajar-web di PowerShell',
    fileName: 'setup-belajar-web.ps1',
    language: 'powershell',
    context:
      'Lengkapi 6 bagian kosong pada urutan perintah Windows PowerShell berikut (satu perintah per baris, tanpa &&) untuk mengecek posisi, membuat folder belajar-web beserta subfolder catatan dan latihan, memeriksa isinya, naik ke folder induk, lalu memverifikasi Node.js LTS.',
    lines: [
      {
        lineNumber: 1,
        parts: [{ type: 'text', value: '# 1. Cek posisi folder aktif saat ini' }],
      },
      {
        lineNumber: 2,
        parts: [{ type: 'blank', blankId: 'b1' }],
      },
      {
        lineNumber: 3,
        parts: [{ type: 'text', value: '# 2. Buat folder induk belajar-web lalu masuk ke dalamnya' }],
      },
      {
        lineNumber: 4,
        parts: [
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: ' belajar-web' },
        ],
      },
      {
        lineNumber: 5,
        parts: [
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: ' belajar-web' },
        ],
      },
      {
        lineNumber: 6,
        parts: [{ type: 'text', value: '# 3. Buat subfolder catatan & latihan lalu cek isinya' }],
      },
      {
        lineNumber: 7,
        parts: [{ type: 'text', value: 'mkdir catatan' }],
      },
      {
        lineNumber: 8,
        parts: [{ type: 'text', value: 'mkdir latihan' }],
      },
      {
        lineNumber: 9,
        parts: [{ type: 'blank', blankId: 'b4' }],
      },
      {
        lineNumber: 10,
        parts: [{ type: 'text', value: '# 4. Naik kembali ke folder induk' }],
      },
      {
        lineNumber: 11,
        parts: [{ type: 'blank', blankId: 'b5' }],
      },
      {
        lineNumber: 12,
        parts: [{ type: 'text', value: '# 5. Verifikasi instalasi Node.js LTS' }],
      },
      {
        lineNumber: 13,
        parts: [{ type: 'blank', blankId: 'b6' }],
      },
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'cek posisi',
        acceptedAnswers: ['pwd'],
        hint: 'Perintah 3 huruf singkatan dari Print Working Directory.',
        widthCh: 12,
      },
      b2: {
        id: 'b2',
        placeholder: 'buat folder',
        acceptedAnswers: ['mkdir'],
        hint: 'Perintah terminal untuk membuat folder baru (Make Directory).',
        widthCh: 13,
      },
      b3: {
        id: 'b3',
        placeholder: 'masuk',
        acceptedAnswers: ['cd'],
        hint: 'Perintah 2 huruf untuk pindah masuk ke subfolder (Change Directory).',
        widthCh: 8,
      },
      b4: {
        id: 'b4',
        placeholder: 'lihat isi',
        acceptedAnswers: ['dir', 'ls'],
        hint: 'Perintah PowerShell untuk menampilkan daftar isi folder aktif (dir atau ls).',
        widthCh: 11,
      },
      b5: {
        id: 'b5',
        placeholder: 'naik 1 folder',
        acceptedAnswers: ['cd ..'],
        hint: 'Ketik cd diikuti satu spasi dan dua titik.',
        widthCh: 15,
      },
      b6: {
        id: 'b6',
        placeholder: 'cek node',
        acceptedAnswers: ['node -v'],
        hint: 'Ketik nama runtime Node.js diikuti spasi dan -v.',
        widthCh: 11,
      },
    },
    expectedOutput: [
      'Posisi folder dicek dengan pwd.',
      'Folder belajar-web/ dibuat dengan subfolder catatan/ dan latihan/.',
      'Daftar isi terverifikasi lewat dir dan kursor kembali ke folder induk (cd ..).',
      'Node.js LTS terverifikasi dengan perintah node -v.',
    ],
  },
  scratchMission: {
    title: 'Rakit Skrip Struktur Folder Proyek belajar-web/ dari Nol',
    milestoneName: 'Milestone 00 · Proyek Mini belajar-web/ lewat Terminal',
    scenario:
      'Susun urutan perintah Windows PowerShell (satu perintah per baris, tanpa &&) untuk membuat folder proyek belajar-web/ lengkap dengan tiga subfolder rapi (catatan, latihan, dan gambar), memeriksa isinya, kembali ke folder induk, serta mengecek versi Node.js LTS.',
    fileName: 'setup-belajar-web.ps1',
    requirements: [
      'Buat folder induk belajar-web memakai mkdir belajar-web.',
      'Masuk ke dalam folder belajar-web memakai cd belajar-web.',
      'Buat tiga subfolder: catatan, latihan, dan gambar.',
      'Periksa daftar isi folder dengan dir (atau ls), kembali satu tingkat ke folder induk memakai cd .., dan cek versi Node.js memakai node -v.',
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Buat & Masuk Folder Induk',
        instruction:
          'Ketik perintah untuk membuat folder belajar-web, lalu pindah masuk ke dalamnya pada baris berikutnya (tanpa &&).',
        whyItMatters:
          'Subfolder proyek harus dibuat di dalam folder induk agar file latihan tidak berantakan.',
        syntaxTip: 'mkdir belajar-web\ncd belajar-web',
        ruleIds: ['r1', 'r2'],
      },
      {
        stepNumber: 2,
        title: 'Buat Tiga Subfolder Rapi',
        instruction:
          'Buat tiga subfolder bernama catatan, latihan, dan gambar masing-masing pada satu baris terpisah.',
        whyItMatters:
          'Memisahkan catatan belajar, kode latihan, dan aset gambar membiasakan struktur proyek bersih sejak hari pertama.',
        syntaxTip: 'mkdir catatan\nmkdir latihan\nmkdir gambar',
        ruleIds: ['r3', 'r4', 'r5'],
      },
      {
        stepNumber: 3,
        title: 'Cek Isi lalu Kembali ke Folder Induk',
        instruction:
          'Tambahkan perintah dir untuk memeriksa hasil, lalu naik kembali satu tingkat memakai cd ..',
        whyItMatters:
          'Memverifikasi hasil dan menguasai cara naik ke folder induk mencegah posisi terminal tersesat.',
        syntaxTip: 'dir\ncd ..',
        ruleIds: ['r8', 'r6'],
      },
      {
        stepNumber: 4,
        title: 'Verifikasi Node.js LTS Siap untuk Fase 05',
        instruction:
          'Tambahkan perintah node -v di baris terakhir untuk memastikan runtime JavaScript terpasang.',
        whyItMatters:
          'Proyek mini Kasir Console pada Fase 05 membutuhkan Node.js LTS yang berjalan di terminal.',
        syntaxTip: 'node -v',
        ruleIds: ['r7'],
      },
    ],
    starterCode:
      '# Misi Fase 00: Susun urutan perintah terminal satu per satu di bawah.\n# Ikuti Langkah 1 sampai 4 pada panel panduan di sebelah kiri.\n',
    solutionCode:
      '# Skrip setup folder belajar-web (Windows PowerShell)\npwd\nmkdir belajar-web\ncd belajar-web\nmkdir catatan\nmkdir latihan\nmkdir gambar\ndir\ncd ..\nnode -v',
    rules: [
      {
        id: 'r1',
        label: 'Membuat folder induk belajar-web (mkdir belajar-web)',
        anyPatterns: ['mkdir belajar-web'],
      },
      {
        id: 'r2',
        label: 'Masuk ke folder belajar-web (cd belajar-web)',
        anyPatterns: ['cd belajar-web'],
      },
      {
        id: 'r3',
        label: 'Membuat subfolder catatan (mkdir catatan)',
        anyPatterns: ['mkdir catatan'],
      },
      {
        id: 'r4',
        label: 'Membuat subfolder latihan (mkdir latihan)',
        anyPatterns: ['mkdir latihan'],
      },
      {
        id: 'r5',
        label: 'Membuat subfolder gambar (mkdir gambar)',
        anyPatterns: ['mkdir gambar'],
      },
      {
        id: 'r6',
        label: 'Naik kembali ke folder induk (cd ..)',
        anyPatterns: ['cd ..'],
      },
      {
        id: 'r7',
        label: 'Memverifikasi Node.js LTS (node -v)',
        anyPatterns: ['node -v'],
      },
      {
        id: 'r8',
        label: 'Memeriksa isi folder belajar-web (dir atau ls)',
        anyPatterns: ['dir', 'ls'],
      },
    ],
    expectedOutput: [
      'Struktur proyek mini siap:',
      'belajar-web/',
      '  ├── catatan/',
      '  ├── gambar/',
      '  └── latihan/',
      'Kembali ke folder induk & Node.js LTS terverifikasi.',
    ],
  },
  quiz: [
    {
      id: 'f00-q1',
      question:
        'Dalam analogi restoran untuk aplikasi TokoKarsa POS, manakah pasangan yang benar?',
      options: [
        'Ruang Makan = Frontend, Dapur = Backend, Gudang Bahan = Database',
        'Ruang Makan = Database, Dapur = Frontend, Gudang Bahan = Backend',
        'Ruang Makan = Backend, Dapur = Database, Gudang Bahan = Frontend',
        'Semuanya berjalan di dalam browser pengguna',
      ],
      correctIndex: 0,
      explanation:
        'Frontend adalah tampilan yang dilihat pengguna (Ruang Makan), Backend adalah pengolah aturan di server (Dapur), dan Database adalah tempat penyimpanan permanen (Gudang Bahan).',
    },
    {
      id: 'f00-q2',
      question:
        'Manakah contoh yang paling tepat menggambarkan sebuah aplikasi web (bukan sekadar website statis)?',
      options: [
        'Halaman brosur berisi alamat toko dan jam operasional tetap',
        'Poster pengumuman promo yang isinya sama untuk semua pengunjung',
        'Sistem kasir TokoKarsa POS yang memproses transaksi dan menyimpan pengurangan stok',
        'Halaman daftar kontak yang hanya berisi nomor telepon toko',
      ],
      correctIndex: 2,
      explanation:
        'Aplikasi web mampu menerima input pengguna, menjalankan aturan bisnis, dan menyimpan data secara permanen di database.',
    },
    {
      id: 'f00-q3',
      question:
        'Pendekatan belajar mana yang paling sehat dan efektif bagi pemula total?',
      options: [
        'Menghafal semua teori sampai Fase 23 dulu baru mulai mencoba mengetik',
        'Belajar konsisten 1–2 jam per hari sambil mengerjakan latihan dan proyek mini',
        'Memaksa menguasai full-stack lengkap (tampilan, server, dan database) dalam satu akhir pekan',
        'Menghindari error dengan menyalin semua jawaban solusi',
      ],
      correctIndex: 1,
      explanation:
        'Keterampilan pemrograman terbentuk lewat latihan kecil yang rutin dan pengalaman memperbaiki error sendiri secara bertahap.',
    },
    {
      id: 'f00-q4',
      question:
        'Mengapa pengguna Windows wajib menyalakan opsi "File name extensions" di File Explorer?',
      options: [
        'Supaya ukuran file menjadi lebih kecil',
        'Agar browser otomatis menerjemahkan kode ke Bahasa Indonesia',
        'Karena VS Code tidak bisa dibuka tanpa opsi tersebut',
        'Agar tidak terjebak ekstensi ganda tersembunyi seperti kasir.js.txt',
      ],
      correctIndex: 3,
      explanation:
        'Jika ekstensi disembunyikan, file teks bisa terlihat bernama kasir.js padahal nama aslinya kasir.js.txt sehingga gagal dijalankan sebagai program.',
    },
    {
      id: 'f00-q5',
      question:
        'Perhatikan struktur folder di bawah. Jika kamu sedang berada di dalam file catatan.txt, path relatif mana yang benar untuk menunjuk ke logo.png?',
      codeSnippet: 'belajar-web/\n├── gambar/\n│   └── logo.png\n└── catatan/\n    └── catatan.txt',
      options: [
        './logo.png',
        './gambar/logo.png',
        '../gambar/logo.png',
        'C:\\Users\\Budi\\logo.png',
      ],
      correctIndex: 2,
      explanation:
        'Dari dalam folder catatan/, simbol .. naik satu tingkat dulu ke belajar-web/, lalu masuk ke folder gambar/ untuk menemukan logo.png.',
    },
    {
      id: 'f00-q6',
      question:
        'Saat mengunduh Node.js dari nodejs.org untuk belajar web ini, versi mana yang wajib dipilih dan perintah apa untuk memverifikasinya?',
      options: [
        'Versi LTS, dicek dengan node -v',
        'Versi Current, dicek dengan node --run',
        'Versi beta, dicek dengan npm start',
        'Tidak perlu dipasang sampai Fase 20',
      ],
      correctIndex: 0,
      explanation:
        'Versi LTS (Long Term Support) stabil dan didukung jangka panjang. Ketik node -v di terminal baru untuk memastikan instalasi terbaca.',
    },
    {
      id: 'f00-q7',
      question:
        'Kamu sudah mengubah isi file di VS Code, tetapi hasil yang dijalankan tidak berubah dan masih tampak titik putih kecil di tab nama file. Apa penyebabnya?',
      options: [
        'Ekstensi Prettier sedang rusak',
        'File belum disimpan, tekan Ctrl + S dulu',
        'Laptop harus di-restart setiap selesai mengetik',
        'Folder proyek harus diberi spasi',
      ],
      correctIndex: 1,
      explanation:
        'Titik putih pada tab VS Code menandakan perubahan masih belum tersimpan ke disk. Tekan Ctrl + S agar perubahan resmi disimpan.',
    },
    {
      id: 'f00-q8',
      question:
        'Mengapa perintah gabungan mkdir belajar-web && cd belajar-web gagal di Windows PowerShell 5.1 bawaan?',
      options: [
        'Karena nama folder tidak boleh memakai tanda hubung (-)',
        'Karena perintah cd hanya ada di Linux',
        'Karena mkdir membutuhkan koneksi internet',
        'Karena PowerShell 5.1 tidak mendukung operator penggabung && sehingga perintah harus ditulis satu baris demi satu baris',
      ],
      correctIndex: 3,
      explanation:
        'Windows PowerShell 5.1 menolak token &&. Ketik satu perintah per baris lalu tekan Enter satu per satu.',
    },
    {
      id: 'f00-q9',
      question:
        'Apa fungsi pasangan tombol Tab dan Ctrl + C saat bekerja di dalam terminal?',
      options: [
        'Tab menghapus seluruh folder, Ctrl + C menyalin file',
        'Tab melengkapi nama folder/file otomatis, Ctrl + C menghentikan perintah yang sedang berjalan/macet',
        'Tab membuka browser, Ctrl + C menutup VS Code',
        'Keduanya hanya berfungsi di aplikasi Notepad',
      ],
      correctIndex: 1,
      explanation:
        'Tab completion mencegah salah eja nama folder panjang, sedangkan Ctrl + C menjadi tombol darurat untuk membatalkan proses di terminal.',
    },
    {
      id: 'f00-q10',
      question:
        'Manakah contoh cara terbaik menggunakan AI sebagai tutor saat bertemu pesan error di terminal?',
      options: [
        'Menulis: "Saya error, tolong kerjakan seluruh proyek saya."',
        'Menghapus pesan error lalu meminta AI menebak masalahnya',
        'Menjelaskan tujuan, menempel perintah yang dicoba plus inti pesan error (tanpa path pribadi), lalu meminta penjelasan kenapa salah',
        'Menyalin jawaban AI secara utuh tanpa membaca penjelasannya',
      ],
      correctIndex: 2,
      explanation:
        'AI membantu belajar paling cepat bila diperlakukan sebagai tutor: beri konteks yang jelas dan pahami penjelasan penyebab errornya.',
    },
  ],
};
