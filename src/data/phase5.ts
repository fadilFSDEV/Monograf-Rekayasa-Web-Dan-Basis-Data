import type { RawPhaseModule } from '../types';

export const PHASE_5: RawPhaseModule = {
  id: 5,
  layer: 'Basis Data Relasional · PostgreSQL Deep-Dive',
  title: 'Penguasaan Database: Pemodelan SQL, Normalisasi, Index & ACID',
  shortTitle: 'PostgreSQL & ACID',
  subtitle:
    'Menguasai jantung sistem bisnis: merancang ERD relasional yang kokoh, memilih tipe data & constraint PostgreSQL yang anti-bocor, menulis JOIN & CTE analitik, mengoptimasi Index via EXPLAIN ANALYZE, hingga mengamankan stok lewat Transaksi ACID dan Row-Level Lock.',
  estimatedMinutes: 170,
  posMilestone:
    'Skema PostgreSQL TokoKarsa (Tabel products, orders, order_items, stock_movements + Transaksi Checkout ACID Anti Stok Minus)',
  objectives: [
    'Membedakan kapan wajib memakai Relasional SQL (PostgreSQL) dibanding NoSQL serta memodelkan ERD 1:N dan M:N.',
    'Menulis DDL PostgreSQL standar industri: BIGSERIAL, INTEGER rupiah, TIMESTAMPTZ, Foreign Key, CHECK, dan UNIQUE.',
    'Menerapkan Normalisasi 1NF–3NF dan Denormalisasi terkendali (snapshot unit_price_at_sale pada histori struk).',
    'Menyusun query pelaporan bisnis dengan INNER/LEFT JOIN, GROUP BY, HAVING, dan CTE (WITH).',
    'Membaca EXPLAIN ANALYZE untuk membedakan Seq Scan vs Index Scan, mengatasi N+1 Query, serta memahami Connection Pool.',
    'Mengamankan integritas finansial dan stok lewat BEGIN/COMMIT/ROLLBACK, Isolation Levels, dan SELECT ... FOR UPDATE.'
  ],
  simulatorTitle: 'Simulator Transaksi ACID & Konflik Stok Kasir',
  simulatorSubtitle:
    'Simulasikan 2 kasir memindai 1 barang terakhir secara bersamaan — lihat bagaimana SELECT ... FOR UPDATE dan ROLLBACK mencegah stok menjadi minus.',
  submodules: [
    {
      id: 'p5-m1',
      code: '5.1',
      title: 'Relasional SQL vs NoSQL & Pemodelan ERD TokoKarsa (1:N & M:N)',
      summary:
        'Mengapa sistem kasir, inventaris, dan keuangan wajib memakai PostgreSQL, serta cara menerjemahkan realitas toko ke entitas dan relasi tanpa kesalahan desain.',
      estimatedMinutes: 25,
      paragraphs: [
        'Salah satu keputusan arsitektur paling mahal yang sulit diubah di tengah jalan adalah pemilihan dan pemodelan database. Database NoSQL dokumen (seperti MongoDB/Firestore) sangat fleksibel untuk prototipe cepat, katalog konten tak terstruktur, atau feed aktivitas sosial. Namun, begitu aplikasi Anda menyentuh data yang saling terkait ketat dan menuntut akurasi mutlak—seperti transaksi kasir, saldo stok gudang, akuntansi, reservasi tiket, atau ERP—database relasional seperti PostgreSQL adalah standar emas industri.',
        'Mengapa PostgreSQL unggul untuk TokoKarsa POS? Karena PostgreSQL menegakkan integritas data langsung di tingkat mesin database (bukan hanya mengandalkan disiplin kode aplikasi): tipe kolom ketat, relasi Foreign Key (tidak mungkin ada detail struk yang menunjuk ke produk fiktif), aturan CHECK (stok mustahil turun di bawah nol bahkan jika kode backend sedang bug!), serta transaksi ACID multi-tabel yang tangguh menghadapi ratusan kasir serentak.',
        'Dalam pemodelan ERD (Entity-Relationship Diagram), pahami 3 jenis kardinalitas relasi: (1) One-to-One (1:1) — misal satu karyawan punya satu profil pajak; (2) One-to-Many (1:N) — satu kasir (users) memproses banyak transaksi (orders), di mana Foreign Key cashier_id selalu diletakkan di sisi "Banyak" (orders); (3) Many-to-Many (M:N) — satu transaksi (orders) berisi banyak produk (products), DAN satu produk muncul di banyak transaksi. Di SQL, relasi M:N WAJIB dipecah memakai Tabel Perantara (Junction Table) bernama order_items!',
        'Tabel perantara order_items bukan sekadar jembatan ID; ia menyimpan atribut penting milik pertemuan antara struk dan produk tersebut: berapa jumlah yang dibeli (qty) dan berapa harga satuan pada saat transaksi terjadi (unit_price_at_sale).'
      ],
      analogy:
        'Bayangkan database relasional seperti lemari arsip bank dengan nomor referensi silang resmi dan brankas terkunci. Anda tidak boleh menulis nama barang sembarangan di kertas struk—kode barang harus cocok dengan buku induk gudang, dan setiap perubahan stok wajib tercatat sepasang dengan bukti struknya.',
      table: {
        caption: 'Peta Entitas & Relasi ERD Inti TokoKarsa POS',
        headers: ['Tabel', 'Peran Bisnis', 'Relasi Utama', 'Kolom Kunci'],
        rows: [
          ['users', 'Akun kasir, staf gudang & owner', '1:N ke orders', 'id (PK), email (UNIQUE), role'],
          ['products', 'Master katalog & saldo stok saat ini', '1:N ke order_items & stock_movements', 'id (PK), sku (UNIQUE), price, stock'],
          ['orders', 'Header struk transaksi per pembayaran', 'N:1 ke users, 1:N ke order_items', 'id (PK), invoice_no, cashier_id (FK), total_amount'],
          ['order_items', 'Junction table rincian barang per struk', 'N:1 ke orders, N:1 ke products', 'id (PK), order_id (FK), product_id (FK), qty, unit_price_at_sale'],
          ['stock_movements', 'Buku besar audit setiap naik/turun stok', 'N:1 ke products & users', 'id (PK), product_id (FK), delta_qty, reason, created_at']
        ]
      },
      dissectedCode: {
        title: 'Bedah Relasi One-to-Many & Junction Table Many-to-Many',
        language: 'sql',
        caption: 'Perhatikan bagaimana relasi M:N antara orders dan products dipecah menjadi tabel order_items yang membawa qty dan snapshot harga.',
        lines: [
          {
            code: '-- Relasi 1:N — Satu user (kasir) dapat melayani banyak transaksi (orders)',
            syntaxFocus: 'Komentar dokumentasi ERD',
            explanation: 'Dalam relasi 1:N, kolom Foreign Key selalu ditempatkan di tabel sisi "Many" (orders).',
            whyUsed: 'Satu baris di orders cukup menyimpan satu cashier_id, menghindari penyimpanan daftar ID dalam array.'
          },
          {
            code: 'CREATE TABLE orders (',
            syntaxFocus: 'Entitas Header Transaksi',
            explanation: 'Membuat tabel induk yang menyimpan ringkasan setiap struk transaksi toko.',
            whyUsed: 'Memisahkan metadata struk (tanggal, kasir, total) dari daftar rincian barangnya.'
          },
          {
            code: '  id BIGSERIAL PRIMARY KEY,',
            syntaxFocus: 'BIGSERIAL PRIMARY KEY',
            explanation: 'Menghasilkan ID bilangan bulat 64-bit otomatis menaik yang unik untuk setiap transaksi.',
            whyUsed: 'BIGSERIAL menampung hingga 9 kuadriliun baris (jauh lebih aman dari SERIAL 32-bit yang mentok di 2,1 miliar).'
          },
          {
            code: '  cashier_id BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,',
            syntaxFocus: 'REFERENCES users(id) ON DELETE RESTRICT',
            explanation: 'Menghubungkan transaksi ke kasir dan MELARANG penghapusan akun kasir jika sudah punya riwayat struk.',
            whyUsed: 'Menjaga integritas audit keuangan: riwayat transaksi tidak boleh kehilangan jejak siapa kasirnya.'
          },
          {
            code: '  total_amount INTEGER NOT NULL CHECK (total_amount >= 0),',
            syntaxFocus: 'INTEGER untuk Rupiah + CHECK',
            explanation: 'Menyimpan total belanja sebagai bilangan bulat rupiah (BUKAN FLOAT!) dan melarang angka negatif.',
            whyUsed: 'Menghindari bug pembulatan floating-point (0.1 + 0.2 = 0.30000000000000004) pada uang.'
          },
          {
            code: '  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()',
            syntaxFocus: 'TIMESTAMPTZ DEFAULT NOW()',
            explanation: 'Menyimpan stempel waktu lengkap beserta zona waktu (disimpan dalam UTC secara internal).',
            whyUsed: 'Menghindari kekacauan laporan penjualan lintas zona waktu WIB/WITA/WIT atau server cloud UTC.'
          },
          {
            code: ');',
            syntaxFocus: 'Penutup tabel orders',
            explanation: 'Menyelesaikan definisi header transaksi.',
            whyUsed: 'Siap direferensikan oleh tabel anak order_items.'
          },
          {
            code: '-- Junction Table M:N — Memecah hubungan orders <-> products',
            syntaxFocus: 'Tabel Perantara (Junction Table)',
            explanation: 'Menghubungkan satu struk dengan banyak produk sekaligus menyimpan kuantitas dan harga saat beli.',
            whyUsed: 'Mustahil menyimpan banyak produk dalam satu kolom orders secara bersih tanpa melanggar 1NF.'
          },
          {
            code: 'CREATE TABLE order_items (',
            syntaxFocus: 'Entitas Rincian Struk',
            explanation: 'Setiap baris di tabel ini merepresentasikan satu baris item pada struk belanja.',
            whyUsed: 'Memudahkan analitik produk terlaris dengan query GROUP BY product_id.'
          },
          {
            code: '  order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,',
            syntaxFocus: 'ON DELETE CASCADE',
            explanation: 'Mengaitkan baris item ke header struk; jika header struk draft dihapus, baris itemnya otomatis ikut bersih.',
            whyUsed: 'Mencegah terjadinya baris yatim (orphan rows) di tabel order_items.'
          },
          {
            code: '  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,',
            syntaxFocus: 'ON DELETE RESTRICT pada produk',
            explanation: 'Melarang penghapusan keras (hard delete) produk yang sudah pernah terjual; gunakan soft delete is_active = false.',
            whyUsed: 'Melindungi histori laporan omzet tahun lalu agar tidak rusak saat produk berhenti dijual.'
          },
          {
            code: '  qty INTEGER NOT NULL CHECK (qty > 0),',
            syntaxFocus: 'CHECK (qty > 0)',
            explanation: 'Benteng pertahanan terakhir di level database untuk menolak kuantitas 0 atau negatif.',
            whyUsed: 'Sekalipun ada bug di backend Node.js, PostgreSQL tetap menolak menyimpan qty = -5.'
          },
          {
            code: '  unit_price_at_sale INTEGER NOT NULL CHECK (unit_price_at_sale >= 0),',
            syntaxFocus: 'Snapshot Harga Saat Transaksi',
            explanation: 'Merekam salinan harga produk persis pada detik penjualan terjadi.',
            whyUsed: 'Jika bulan depan harga Kopi naik dari Rp28.000 menjadi Rp32.000, laporan omzet bulan lalu tidak ikut berubah!'
          },
          {
            code: '  PRIMARY KEY (order_id, product_id)',
            syntaxFocus: 'Composite Primary Key',
            explanation: 'Menggabungkan order_id + product_id sebagai kunci primer agar satu SKU tidak tercatat dobel di struk yang sama.',
            whyUsed: 'Otomatis membuat Index gabungan dan menjaga kebersihan baris struk.'
          },
          {
            code: ');',
            syntaxFocus: 'Penutup tabel order_items',
            explanation: 'Menyelesaikan struktur relasional inti kasir TokoKarsa.',
            whyUsed: 'Struktur ini siap melayani jutaan transaksi secara akurat.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Menyimpan daftar barang belanjaan sebagai teks koma atau JSON mentah di tabel orders',
          mistake: 'Menulis kolom items_text = "KOPI:2,GULA:1" membuat Anda tidak bisa memasang Foreign Key, tidak bisa melarang hapus produk terpakai, dan sangat lambat saat menghitung produk terlaris.',
          industryFix: 'Pecah relasi M:N menjadi tabel relasional order_items dengan Foreign Key eksplisit.'
        }
      ]
    },
    {
      id: 'p5-m2',
      code: '5.2',
      title: 'DDL PostgreSQL: Tipe Data Tepat, Constraints & Soft Delete',
      summary:
        'Mengapa uang haram memakai FLOAT, perbedaan TIMESTAMP vs TIMESTAMPTZ, kekuatan CHECK/UNIQUE/NOT NULL sebagai benteng terakhir data, dan pola Soft Delete.',
      estimatedMinutes: 25,
      paragraphs: [
        'Memilih tipe data SQL yang tepat bukan soal estetika, melainkan soal keakuratan dan kecepatan. Aturan emas untuk uang di PostgreSQL: JANGAN PERNAH memakai FLOAT, REAL, atau DOUBLE PRECISION! Tipe floating-point biner tidak dapat merepresentasikan pecahan desimal secara eksak (0.1 + 0.2 !== 0.3), yang akan menyebabkan selisih receh pada laporan kas toko. Untuk Rupiah (tanpa sen), gunakan INTEGER atau BIGINT. Untuk mata uang berdesimal (USD/EUR), gunakan NUMERIC(12, 2) atau simpan dalam satuan terkecil (sen) sebagai BIGINT.',
        'Untuk waktu, selalu gunakan TIMESTAMPTZ (timestamp with time zone), BUKAN TIMESTAMP polos. TIMESTAMPTZ menyimpan momen waktu absolut dalam UTC lalu menampilkannya sesuai zona waktu sesi klien—sangat krusial saat server database berada di Singapura (UTC+0) sementara toko buka di Jakarta (WIB/UTC+7). Untuk teks, di PostgreSQL tidak ada penalti performa memakai TEXT dibanding VARCHAR(255), tetapi tambahkan CHECK (char_length(name) <= 150) jika ingin membatasi panjang input.',
        'Database Constraints (NOT NULL, UNIQUE, CHECK, FOREIGN KEY) adalah sabuk pengaman terakhir yang TIDAK BISA ditembus oleh bug backend, skrip migrasi manual, maupun kode buatan AI yang ceroboh. Memasang CHECK (stock >= 0) di tabel products berarti mustahil secara matematis saldo stok di database menjadi -1!',
        'Di aplikasi bisnis nyata, kita jarang menghapus data master (produk, pelanggan, kasir) memakai DELETE FROM products karena akan memutus referensi riwayat struk masa lalu. Standar industri adalah Soft Delete: tambahkan kolom is_active BOOLEAN NOT NULL DEFAULT TRUE (atau deleted_at TIMESTAMPTZ NULL) sehingga produk nonaktif hilang dari layar kasir baru, tetapi tetap utuh terbaca di laporan akuntansi tahun lalu.'
      ],
      table: {
        caption: 'Panduan Pemilihan Tipe Data PostgreSQL Standar Produksi',
        headers: ['Jenis Data', 'Tipe Salah (Hindari)', 'Tipe Benar (PostgreSQL)', 'Alasan Teknis'],
        rows: [
          ['Harga Rupiah / Saldo', 'FLOAT / DOUBLE', 'INTEGER / BIGINT / NUMERIC(12,2)', 'Presisi eksak, bebas error pembulatan biner'],
          ['Waktu Transaksi', 'VARCHAR / TIMESTAMP', 'TIMESTAMPTZ', 'Aman lintas zona waktu server UTC vs toko lokal'],
          ['ID Auto-Increment', 'SERIAL (32-bit)', 'BIGSERIAL / GENERATED ALWAYS AS IDENTITY', 'Tidak mudah mentok batas 2,1 miliar baris'],
          ['Status Terbatas', 'Bebas tanpa batas', 'TEXT + CHECK (status IN (...))', 'Lebih fleksibel dimigrasi daripada Postgres ENUM'],
          ['Kode Unik SKU', 'TEXT tanpa constraint', 'TEXT NOT NULL UNIQUE', 'Mencegah SKU kembar & otomatis menciptakan B-Tree Index']
        ]
      },
      dissectedCode: {
        title: 'Bedah Tabel Master products dengan Benteng Constraint Lengkap',
        language: 'sql',
        caption: 'Setiap constraint pada kolom ini melindungi toko dari data korup bahkan sebelum baris disimpan ke disk.',
        lines: [
          {
            code: 'CREATE TABLE products (',
            syntaxFocus: 'DDL CREATE TABLE',
            explanation: 'Mendefinisikan skema fisik tabel katalog dan inventaris barang TokoKarsa.',
            whyUsed: 'Menjadi sumber kebenaran harga dan ketersediaan stok seluruh sistem.'
          },
          {
            code: '  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,',
            syntaxFocus: 'GENERATED ALWAYS AS IDENTITY',
            explanation: 'Sintaks standar SQL modern di PostgreSQL 10+ (pengganti BIGSERIAL) yang mencegah penyisipan ID manual sembarangan.',
            whyUsed: 'Lebih sesuai standar ANSI SQL dan mencegah konflik urutan sequence.'
          },
          {
            code: '  sku TEXT NOT NULL UNIQUE CHECK (char_length(trim(sku)) >= 3),',
            syntaxFocus: 'NOT NULL + UNIQUE + CHECK',
            explanation: 'Memastikan SKU selalu ada, tidak boleh kembar antar-produk, dan minimal 3 karakter non-spasi.',
            whyUsed: 'UNIQUE juga otomatis membuatkan B-Tree Index sehingga pencarian berdasarkan barcode/SKU sangat cepat.'
          },
          {
            code: '  name TEXT NOT NULL CHECK (char_length(trim(name)) BETWEEN 2 AND 120),',
            syntaxFocus: 'CHECK panjang string',
            explanation: 'Menolak nama produk kosong ("   ") atau teks raksasa 50.000 karakter.',
            whyUsed: 'Menjaga kebersihan tampilan struk thermal dan layar kasir.'
          },
          {
            code: '  price INTEGER NOT NULL CHECK (price >= 0),',
            syntaxFocus: 'Harga integer non-negatif',
            explanation: 'Menyimpan harga jual dalam rupiah utuh dan melarang harga minus.',
            whyUsed: 'Mencegah bug total belanja berkurang gara-gara salah input harga negatif.'
          },
          {
            code: '  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),',
            syntaxFocus: 'Benteng CHECK (stock >= 0)',
            explanation: 'Kunci anti overselling paling kuat: PostgreSQL langsung membatalkan UPDATE jika hasilnya membuat stok < 0.',
            whyUsed: 'Jaminan keras level database walaupun dua request bersaing di waktu bersamaan.'
          },
          {
            code: '  is_active BOOLEAN NOT NULL DEFAULT TRUE,',
            syntaxFocus: 'Kolom Soft Delete',
            explanation: 'Menandai apakah produk masih dijual aktif di layar kasir tanpa menghapus barisnya dari histori.',
            whyUsed: 'Mempertahankan keutuhan Foreign Key pada tabel order_items historis.'
          },
          {
            code: '  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()',
            syntaxFocus: 'Audit timestamp UTC',
            explanation: 'Mencatat kapan terakhir kali data harga atau stok produk diperbarui.',
            whyUsed: 'Membantu investigasi ketika ada perubahan harga mendadak.'
          },
          {
            code: ');',
            syntaxFocus: 'Penutup definisi tabel',
            explanation: 'Menciptakan tabel products beserta seluruh aturan integritasnya di PostgreSQL.',
            whyUsed: 'Tabel siap diisi data awal dan diindeks.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Menyimpan harga memakai tipe FLOAT atau REAL',
          mistake: 'Akumulasi ribuan transaksi menghasilkan selisih pembulatan aneh seperti 149999.99999999997.',
          industryFix: 'Gunakan INTEGER/BIGINT untuk Rupiah atau NUMERIC(p, s) untuk mata uang berdesimal.'
        }
      ]
    },
    {
      id: 'p5-m3',
      code: '5.3',
      title: 'Normalisasi 1NF–3NF vs Denormalisasi Terkendali (Snapshot Historis)',
      summary:
        'Menghilangkan anomali update/insert/delete lewat 3 aturan normalisasi, dan memahami kapan justru WAJIB melanggar normalisasi secara sadar demi akurasi riwayat keuangan.',
      estimatedMinutes: 24,
      paragraphs: [
        'Normalisasi adalah teknik menata tabel agar tidak terjadi duplikasi data yang memicu anomali (ketidakonsistenan). Bayangkan Anda menaruh kolom category_name dan supplier_phone langsung di setiap baris tabel products. Jika nomor telepon supplier berganti, Anda harus memperbarui 400 baris produk—dan jika ada 1 baris terlewat, database Anda kini memiliki 2 nomor telepon yang saling bertentangan untuk supplier yang sama! Itulah Update Anomaly.',
        'Tiga aturan emas yang cukup untuk 95% sistem bisnis: (1) 1NF (First Normal Form): setiap sel hanya berisi 1 nilai atomik (tidak boleh menyimpan daftar "Kopi, Teh, Gula" dalam satu kolom) dan tiap baris punya Primary Key unik; (2) 2NF (Second Normal Form): setiap kolom non-kunci harus bergantung penuh pada keseluruhan Primary Key (relevan untuk Composite PK—misalnya nama produk bergantung hanya pada product_id, bukan pada gabungan order_id + product_id, jadi product_name milik tabel products); (3) 3NF (Third Normal Form): tidak ada kolom non-kunci yang bergantung pada kolom non-kunci lain (misalnya alamat supplier bergantung pada supplier_id, bukan langsung pada product_id -> pisahkan ke tabel suppliers).',
        'Namun, insinyur senior tahu bahwa normalisasi bukanlah dogma buta! Ada kasus kritis di mana kita WAJIB melakukan Denormalisasi Terkendali (Controlled Denormalization): Data Snapshot Historis dan Kolom Ringkasan Kinerja. Pada tabel order_items, kita SENGAJA menyalin unit_price_at_sale (dan kadang product_name_snapshot) padahal kolom price sudah ada di tabel products.',
        'Mengapa? Karena jika tabel order_items tidak menyimpan snapshot harga dan hanya melakukan JOIN ke products.price, maka setiap kali pemilik toko menaikkan harga Kopi hari ini, seluruh laporan pendapatan 12 bulan ke belakang akan ikut berubah secara retroaktif dan laporan pajak menjadi palsu! Begitu juga orders.total_amount disimpan sebagai ringkasan agar dashboard omzet tidak perlu men-JOIN jutaan baris order_items setiap kali dibuka.'
      ],
      table: {
        caption: 'Normalisasi vs Denormalisasi Terkendali di TokoKarsa',
        headers: ['Kolom / Data', 'Keputusan Desain', 'Alasan Bisnis'],
        rows: [
          ['Nama & alamat supplier', 'NORMALISASI (Tabel suppliers terpisah)', 'Jika alamat supplier berubah, cukup ubah di 1 baris'],
          ['Nama kategori produk', 'NORMALISASI (Tabel categories + FK)', 'Mencegah salah ketik "Minuman" vs "minuman"'],
          ['order_items.unit_price_at_sale', 'DENORMALISASI (Snapshot wajib)', 'Harga masa lalu tidak boleh ikut berubah saat harga master naik'],
          ['orders.total_amount', 'DENORMALISASI (Kolom agregat terkendali)', 'Mempercepat baca daftar riwayat transaksi & laporan harian']
        ]
      },
      dissectedCode: {
        title: 'Bedah Pemisahan Tabel 3NF + Penyimpanan Snapshot Harga Saat Checkout',
        language: 'sql',
        caption: 'Menyatukan kebersihan 3NF untuk data master dengan ketepatan snapshot historis untuk transaksi.',
        lines: [
          {
            code: 'CREATE TABLE categories (',
            syntaxFocus: 'Tabel Master 3NF',
            explanation: 'Memisahkan entitas kategori agar nama kategori tidak ditulis berulang-ulang di ratusan baris produk.',
            whyUsed: 'Mengubah nama kategori "Kopi" menjadi "Kopi & Minuman" cukup 1 UPDATE tanpa menyentuh tabel products.'
          },
          {
            code: '  id BIGSERIAL PRIMARY KEY, name TEXT NOT NULL UNIQUE',
            syntaxFocus: 'PK + UNIQUE kategori',
            explanation: 'Menjamin tidak ada kategori ganda dengan nama identik.',
            whyUsed: 'Menjaga konsistensi filter laporan per kategori.'
          },
          {
            code: ');',
            syntaxFocus: 'Penutup tabel categories',
            explanation: 'Selesai membuat tabel referensi kategori.',
            whyUsed: 'Siap dirujuk lewat category_id di tabel products.'
          },
          {
            code: 'ALTER TABLE products ADD COLUMN category_id BIGINT REFERENCES categories(id) ON DELETE SET NULL;',
            syntaxFocus: 'ON DELETE SET NULL',
            explanation: 'Menghubungkan produk ke kategori; jika kategori dihapus, produk tidak ikut terhapus melainkan category_id menjadi NULL.',
            whyUsed: 'Memilih perilaku penghapusan FK yang paling masuk akal secara bisnis.'
          },
          {
            code: '-- Saat transaksi terjadi: salin harga resmi DARI tabel products ke order_items',
            syntaxFocus: 'Snapshot INSERT ... SELECT',
            explanation: 'Alih-alih menerima harga dari frontend, SQL langsung menyalin p.price saat ini ke kolom unit_price_at_sale.',
            whyUsed: 'Menjamin harga pada struk 100% cocok dengan harga resmi detik itu dan terkunci permanen di masa depan.'
          },
          {
            code: 'INSERT INTO order_items (order_id, product_id, qty, unit_price_at_sale)',
            syntaxFocus: 'Target tabel snapshot',
            explanation: 'Menentukan 4 kolom yang akan diisi pada rincian struk.',
            whyUsed: 'Struktur eksplisit tahan terhadap penambahan kolom baru di masa depan.'
          },
          {
            code: 'SELECT $1, p.id, $2, p.price',
            syntaxFocus: 'Mengambil p.price langsung di DB',
            explanation: 'Parameter $1 adalah order_id, $2 adalah qty, sedangkan p.price diambil langsung dari master products.',
            whyUsed: 'Menutup peluang manipulasi harga sekaligus mengunci snapshot historis dalam satu perintah.'
          },
          {
            code: 'FROM products p WHERE p.sku = $3 AND p.is_active = TRUE;',
            syntaxFocus: 'Filter SKU aktif',
            explanation: 'Memastikan hanya produk yang masih aktif dijual yang dapat masuk ke transaksi baru.',
            whyUsed: 'Produk yang sudah di-soft-delete tidak bisa dipesan lagi.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Tidak menyimpan snapshot harga di order_items',
          mistake: 'Mengambil harga dari products.price saat mencetak ulang struk lama membuat total struk berubah saat harga barang naik.',
          industryFix: 'Selalu simpan unit_price_at_sale pada tabel order_items di detik transaksi dibuat.'
        }
      ]
    },
    {
      id: 'p5-m4',
      code: '5.4',
      title: 'Query Analitik: INNER/LEFT JOIN, GROUP BY, HAVING & CTE (WITH)',
      summary:
        'Menguasai urutan eksekusi SQL yang sesungguhnya, membedakan INNER vs LEFT JOIN, meringkas omzet harian dengan GROUP BY/HAVING, dan memecah query rumit dengan CTE.',
      estimatedMinutes: 28,
      paragraphs: [
        'Salah satu rahasia agar Anda langsung jago menulis SQL adalah memahami bahwa urutan EKSEKUSI mesin PostgreSQL berbeda dari urutan PENULISAN! Kita menulis: SELECT ... FROM ... JOIN ... WHERE ... GROUP BY ... HAVING ... ORDER BY ... LIMIT. Namun mesin database mengeksekusinya dalam urutan: (1) FROM & JOIN, (2) WHERE (menyaring baris mentah SEBELUM dikelompokkan), (3) GROUP BY (mengelompokkan baris), (4) HAVING (menyaring hasil kelompok SETELAH fungsi agregat seperti SUM/COUNT dihitung), (5) SELECT, (6) ORDER BY, (7) LIMIT.',
        'Itulah sebabnya Anda TIDAK BISA menulis WHERE SUM(qty) > 10 — karena pada tahap WHERE, pengelompokan dan penjumlahan SUM belum terjadi! Penyaringan terhadap hasil agregat wajib ditulis di klausa HAVING SUM(qty) > 10.',
        'Pahami perbedaan tajam antara INNER JOIN dan LEFT JOIN: INNER JOIN hanya mengembalikan baris yang punya pasangan di KEDUA tabel (contoh: jika ingin melihat daftar produk yang pernah terjual). Sebaliknya, LEFT JOIN mempertahankan SEMUA baris dari tabel kiri meskipun tidak punya pasangan di tabel kanan (nilainya menjadi NULL). Jika pemilik toko bertanya "Produk mana saja yang BELUM LAKU SAMA SEKALI bulan ini?", Anda WAJIB memakai LEFT JOIN products -> order_items lalu memfilter WHERE oi.order_id IS NULL!',
        'Ketika laporan keuangan mulai rumit (misalnya menghitung omzet bersih per kategori lalu mengurutkan 5 besar), jangan menumpuk subquery bertingkat di dalam kurung yang membuat mata pusing. Gunakan CTE (Common Table Expression) dengan kata kunci WITH nama_cte AS (...). CTE bekerja seperti variabel tabel sementara yang dibaca dari atas ke bawah seperti paragraf cerita yang jernih.'
      ],
      table: {
        caption: 'Ringkasan Jenis JOIN untuk Laporan TokoKarsa',
        headers: ['Jenis JOIN', 'Hasil yang Dikembalikan', 'Contoh Kasus POS'],
        rows: [
          ['INNER JOIN', 'Hanya baris yang cocok di tabel kiri & kanan', 'Mencetak rincian barang dari struk yang sudah terjadi'],
          ['LEFT JOIN', 'Semua baris tabel kiri + kecocokan kanan (NULL jika tak ada)', 'Mencari produk stok menumpuk yang 0 penjualan bulan ini'],
          ['COALESCE(val, 0)', 'Mengubah NULL hasil LEFT JOIN menjadi angka 0', 'Menampilkan total terjual = 0 (bukan NULL) pada laporan semua produk']
        ]
      },
      dissectedCode: {
        title: 'Bedah Laporan Produk Terlaris & Produk Belum Laku dengan CTE + LEFT JOIN',
        language: 'sql',
        caption: 'Query analitik siap pakai untuk dashboard pemilik toko TokoKarsa dalam 1 kali eksekusi bersih.',
        lines: [
          {
            code: 'WITH monthly_sales AS (',
            syntaxFocus: 'WITH ... AS (CTE)',
            explanation: 'Membuat tabel sementara bernama monthly_sales untuk memisahkan tahap agregasi penjualan 30 hari terakhir.',
            whyUsed: 'Membuat query panjang jauh lebih modular, terbaca dari atas ke bawah, dan mudah didebug.'
          },
          {
            code: '  SELECT oi.product_id, SUM(oi.qty) AS total_qty, SUM(oi.qty * oi.unit_price_at_sale) AS gross_revenue',
            syntaxFocus: 'Fungsi Agregat SUM() & Alias AS',
            explanation: 'Menjumlahkan total unit terjual dan total omzet menggunakan harga snapshot (bukan harga master saat ini!).',
            whyUsed: 'Menjamin angka omzet 100% akurat sesuai uang kasir yang benar-benar diterima.'
          },
          {
            code: '  FROM order_items oi',
            syntaxFocus: 'Alias tabel (oi)',
            explanation: 'Memberi nama pendek oi untuk order_items agar referensi kolom ringkas dan tidak ambigu.',
            whyUsed: 'Saat men-JOIN banyak tabel, kolom id atau created_at sering punya nama sama; alias mencegah error "column reference is ambiguous".'
          },
          {
            code: '  INNER JOIN orders o ON o.id = oi.order_id',
            syntaxFocus: 'INNER JOIN ke header orders',
            explanation: 'Menggabungkan rincian item dengan header struk untuk membaca tanggal transaksi dan status pembayaran.',
            whyUsed: 'Setiap item pasti punya header order, jadi INNER JOIN paling tepat.'
          },
          {
            code: '  WHERE o.created_at >= NOW() - INTERVAL \'30 days\'',
            syntaxFocus: 'Filter rentang waktu dengan INTERVAL',
            explanation: 'Menyaring transaksi mentah 30 hari terakhir SEBELUM dikelompokkan (tahap WHERE).',
            whyUsed: 'Memangkas drastis jumlah baris yang harus dihitung oleh GROUP BY.'
          },
          {
            code: '  GROUP BY oi.product_id',
            syntaxFocus: 'GROUP BY oi.product_id',
            explanation: 'Menggabungkan seluruh baris item milik produk yang sama menjadi satu baris ringkasan per produk.',
            whyUsed: 'Wajib mencantumkan semua kolom non-agregat yang ada di SELECT.'
          },
          {
            code: ')',
            syntaxFocus: 'Penutup definisi CTE',
            explanation: 'Hasil sementara monthly_sales kini siap digabungkan dengan daftar seluruh produk aktif.',
            whyUsed: 'Langkah berikutnya bisa fokus pada penggabungan ke katalog master.'
          },
          {
            code: 'SELECT p.sku, p.name, COALESCE(ms.total_qty, 0) AS qty_30d, COALESCE(ms.gross_revenue, 0) AS revenue_30d',
            syntaxFocus: 'COALESCE(nilai, 0)',
            explanation: 'Mengganti hasil NULL (untuk produk yang belum laku sama sekali) menjadi angka 0 yang rapi.',
            whyUsed: 'Tanpa COALESCE, operasi matematika dengan NULL menghasilkan NULL dan UI bisa menampilkan kosong.'
          },
          {
            code: 'FROM products p',
            syntaxFocus: 'Tabel utama di sisi kiri',
            explanation: 'Memulai dari seluruh produk aktif agar produk yang belum laku tetap muncul di laporan.',
            whyUsed: 'Pemilik toko justru paling butuh tahu barang mana yang tidak bergerak (dead stock).'
          },
          {
            code: 'LEFT JOIN monthly_sales ms ON ms.product_id = p.id',
            syntaxFocus: 'LEFT JOIN ke CTE',
            explanation: 'Mempertahankan semua baris products walaupun tidak ditemukan pasangan penjualan di monthly_sales.',
            whyUsed: 'Jika memakai INNER JOIN, produk dengan 0 penjualan akan hilang dari laporan!'
          },
          {
            code: 'WHERE p.is_active = TRUE',
            syntaxFocus: 'Filter produk aktif',
            explanation: 'Hanya menampilkan produk yang saat ini sedang dijual di toko.',
            whyUsed: 'Menghindari produk lama yang sudah diarsipkan memenuhi tabel laporan.'
          },
          {
            code: 'ORDER BY revenue_30d DESC, p.name ASC',
            syntaxFocus: 'Pengurutan multi-kolom',
            explanation: 'Mengurutkan dari omzet tertinggi ke terendah; jika omzet seri (sama-sama 0), urutkan abjad A–Z.',
            whyUsed: 'Memberikan urutan deterministik yang stabil untuk pagination.'
          },
          {
            code: 'LIMIT 50;',
            syntaxFocus: 'Batas baris keluar',
            explanation: 'Membatasi hasil maksimal 50 baris untuk mencegah transfer data raksasa.',
            whyUsed: 'Praktik wajib di setiap query endpoint laporan.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Menaruh filter tabel kanan LEFT JOIN di dalam klausa WHERE',
          mistake: 'Menulis LEFT JOIN orders o ON ... WHERE o.status = "PAID" secara diam-diam mengubah LEFT JOIN menjadi INNER JOIN karena baris NULL ikut terbuang!',
          industryFix: 'Taruh syarat filter tabel kanan di dalam klausa ON atau saring terlebih dahulu di dalam CTE.'
        }
      ]
    },
    {
      id: 'p5-m5',
      code: '5.5',
      title: 'Performa DB: B-Tree INDEX, EXPLAIN ANALYZE, N+1 Query & Connection Pool',
      summary:
        'Mengapa aplikasi terasa kilat di laptop (10 baris) lalu lumpuh 15 detik di produksi (500.000 baris), cara membaca rencana eksekusi SQL, dan cara mengelola koneksi database.',
      estimatedMinutes: 30,
      paragraphs: [
        'Bayangkan mencari kata "Transaksi" di dalam kamus setebal 2.000 halaman tanpa daftar indeks abjad: Anda harus membalik halaman 1 sampai halaman 2.000 satu per satu. Di PostgreSQL, itu disebut Sequential Scan (Seq Scan). Saat tabel orders baru berisi 20 baris di laptop Anda, Seq Scan hanya memakan 0,2 milidetik. Tetapi setelah 1 tahun operasional berisi 1 juta transaksi, setiap query pencarian struk tanpa Index akan memaksa database memindai seluruh 1 juta baris dari disk!',
        'Membuat B-Tree Index (CREATE INDEX idx_orders_created_at ON orders(created_at DESC)) menyusun struktur pohon terurut khusus sehingga PostgreSQL cukup melompat 3–4 langkah (Index Scan) untuk menemukan baris dalam < 1 milidetik! Namun ingat: Index bukan sihir gratis. Setiap Index memakan ruang disk tambahan dan sedikit memperlambat operasi INSERT/UPDATE karena pohon index harus ikut diperbarui. Buat Index secara terukur hanya pada kolom yang sering muncul di WHERE, JOIN (kolom Foreign Key!), dan ORDER BY. (Catatan penting: PostgreSQL otomatis mengindeks Primary Key dan UNIQUE, tetapi TIDAK otomatis mengindeks kolom Foreign Key!).',
        'Jangan menebak performa query dengan perasaan—ukur secara ilmiah dengan menjalankan EXPLAIN (ANALYZE, BUFFERS) SELECT ... di PostgreSQL! Ia akan menunjukkan rencana eksekusi aktual: apakah memakai Index Scan atau Seq Scan, berapa estimasi vs baris nyata, serta waktu eksekusi dalam milidetik. Perhatikan juga jebakan fungsi pada kolom terindeks: menulis WHERE LOWER(sku) = $1 membuat B-Tree Index biasa pada sku GAGAL dipakai kecuali Anda membuat Expression Index.',
        'Dua pembunuh performa backend lainnya adalah N+1 Query dan kegagalan Connection Pool. N+1 Query terjadi saat Anda mengambil 50 order (1 query), lalu melakukan for-loop memanggil SELECT * FROM order_items WHERE order_id = $1 sebanyak 50 kali (total 51 bolak-balik jaringan!). Solusinya: ambil semua sekaligus dengan JOIN atau WHERE order_id = ANY($1). Sementara Connection Pool (pg.Pool) menjaga sekelompok koneksi PostgreSQL tetap hangat dan siap pakai ulang (misal max: 15) daripada membuka-tutup koneksi TCP baru di setiap request yang sangat lambat.'
      ],
      table: {
        caption: 'Checklist Diagnosa Performa PostgreSQL',
        headers: ['Gejala Lambat', 'Akar Penyebab Umum', 'Solusi Standar Industri'],
        rows: [
          ['Query laporan makin lambat seiring bulan', 'Seq Scan pada tabel besar tanpa Index', 'Cek EXPLAIN ANALYZE -> pasang B-Tree / Composite Index'],
          ['1 request API memicu puluhan query SQL', 'Masalah N+1 Query di dalam loop JS', 'Ganti loop query dengan JOIN atau WHERE id = ANY($1)'],
          ['Error "too many clients already"', 'Membuat new Client() per request tanpa menutup / pool terlalu besar', 'Gunakan 1 instance singleton pg.Pool dengan max terukur (10–20)'],
          ['Index ada tetapi tidak terpakai', 'Kolom dibungkus fungsi (WHERE EXTRACT(YEAR FROM created_at)=2026)', 'Tulis filter range SARGable: created_at >= ... AND created_at < ...']
        ]
      },
      dissectedCode: {
        title: 'Bedah Pembuatan Composite Index, EXPLAIN ANALYZE & Anti N+1 Query',
        language: 'sql',
        caption: 'Cara profesional mengindeks Foreign Key dan menulis query rentang tanggal yang ramah Index (SARGable).',
        lines: [
          {
            code: '-- 1. Index Foreign Key (PostgreSQL TIDAK membuatnya otomatis!)',
            syntaxFocus: 'Aturan Wajib Index Foreign Key',
            explanation: 'Setiap kolom FK yang sering dipakai JOIN atau filter per kasir sebaiknya memiliki Index eksplisit.',
            whyUsed: 'Mempercepat JOIN orders <-> order_items dan mencegah penguncian tabel saat DELETE/UPDATE induk.'
          },
          {
            code: 'CREATE INDEX idx_orders_cashier_created ON orders (cashier_id, created_at DESC);',
            syntaxFocus: 'Composite Index (urutan kolom sangat penting!)',
            explanation: 'Mengindeks gabungan cashier_id (kolom kesetaraan =) dulu, baru created_at DESC (kolom rentang/urutan).',
            whyUsed: 'Hukum Leftmost Prefix: satu index ini sekaligus mempercepat filter per kasir DAN pengurutan struk terbaru kasir tersebut.'
          },
          {
            code: 'CREATE INDEX idx_products_active_name ON products (name) WHERE is_active = TRUE;',
            syntaxFocus: 'Partial Index (WHERE is_active = TRUE)',
            explanation: 'Hanya mengindeks produk yang masih aktif dijual, mengecualikan ribuan produk lama yang sudah diarsipkan.',
            whyUsed: 'Ukuran index jauh lebih kecil, lebih cepat dimuat di RAM, dan tidak memperlambat data arsip.'
          },
          {
            code: '-- 2. Mengukur performa aktual dengan EXPLAIN ANALYZE',
            syntaxFocus: 'EXPLAIN (ANALYZE, BUFFERS)',
            explanation: 'Menjalankan query sungguhan dan mencetak berapa milidetik & berapa blok memori yang terpakai.',
            whyUsed: 'Satu-satunya cara objektif membuktikan apakah Index Anda benar-benar digunakan oleh Planner PostgreSQL.'
          },
          {
            code: 'EXPLAIN (ANALYZE, BUFFERS)',
            syntaxFocus: 'Opsi ANALYZE & BUFFERS',
            explanation: 'ANALYZE mengukur waktu nyata, BUFFERS menunjukkan berapa halaman data dibaca dari cache RAM vs disk fisik.',
            whyUsed: 'Peringatan: jangan jalankan EXPLAIN ANALYZE pada DELETE/UPDATE di produksi tanpa membungkusnya dengan BEGIN; ... ROLLBACK;!'
          },
          {
            code: 'SELECT id, invoice_no, total_amount FROM orders',
            syntaxFocus: 'Pilih hanya kolom yang dibutuhkan (bukan SELECT *)',
            explanation: 'Menghindari membaca kolom catatan panjang yang tidak dipakai di tabel daftar.',
            whyUsed: 'Memungkinkan Index-Only Scan dan menghemat bandwidth jaringan.'
          },
          {
            code: 'WHERE cashier_id = $1 AND created_at >= $2 AND created_at < $3',
            syntaxFocus: 'Filter SARGable (tanpa fungsi membungkus kolom)',
            explanation: 'Membandingkan kolom created_at langsung dengan batas awal & akhir (bukan DATE(created_at) = ...).',
            whyUsed: 'Jika kolom dibungkus fungsi DATE(created_at), PostgreSQL tidak bisa memakai B-Tree Index!'
          },
          {
            code: 'ORDER BY created_at DESC LIMIT 20;',
            syntaxFocus: 'Urutan cocok dengan arah Index DESC',
            explanation: 'Memanfaatkan urutan terindeks langsung tanpa tahap Sort tambahan di memori.',
            whyUsed: 'Menghasilkan respon sub-milidetik bahkan pada tabel jutaan baris.'
          },
          {
            code: '-- 3. Anti N+1 Query: Ambil banyak item sekaligus dalam 1 query',
            syntaxFocus: 'WHERE order_id = ANY($1::bigint[])',
            explanation: 'Mengirim array ID struk [101, 102, 103] sebagai satu parameter array PostgreSQL.',
            whyUsed: 'Menggantikan 20 query berulang dalam loop menjadi 1 query tunggal yang super efisien.'
          },
          {
            code: 'SELECT order_id, product_id, qty, unit_price_at_sale FROM order_items WHERE order_id = ANY($1::bigint[]);',
            syntaxFocus: 'Parameter Array = ANY($1::bigint[])',
            explanation: 'Sintaks idiomatis PostgreSQL untuk melakukan batch lookup secara aman dan parameterized.',
            whyUsed: 'Mengurangi latency jaringan backend <-> database secara drastis.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Menulis WHERE DATE(created_at) = \'2026-12-18\'',
          mistake: 'Membungkus kolom dengan fungsi DATE() melumpuhkan B-Tree Index pada created_at sehingga memicu Seq Scan penuh.',
          industryFix: 'Gunakan rentang batas bawah dan atas: created_at >= \'2026-12-18 00:00:00+07\' AND created_at < \'2026-12-19 00:00:00+07\'.'
        }
      ]
    },
    {
      id: 'p5-m6',
      code: '5.6',
      title: 'Transaksi ACID, Isolation Levels, SELECT FOR UPDATE & Anti Deadlock',
      summary:
        'Materi penentu kelas insinyur backend: menjaga uang dan stok tetap konsisten 100% saat terjadi mati listrik, error tengah jalan, atau dua kasir memindai barang terakhir di milidetik yang sama.',
      estimatedMinutes: 38,
      includeSimulator: true,
      paragraphs: [
        'Checkout di TokoKarsa bukan satu perintah SQL, melainkan serangkaian 4 langkah tak terpisahkan: (1) mengunci & memeriksa stok di products, (2) membuat header struk di orders, (3) menyimpan rincian barang di order_items, dan (4) memotong saldo stok di products + mencatat buku besar di stock_movements. Bayangkan langkah 2 dan 3 sukses, lalu tepat sebelum langkah 4 server mati lampu! Tanpa Transaksi, uang masuk tercatat tetapi stok tidak pernah berkurang!',
        'Transaksi ACID menjamin 4 sifat sakral: Atomicity (semua langkah sukses bersama via COMMIT, atau semua dibatalkan utuh tanpa bekas via ROLLBACK), Consistency (seluruh aturan CHECK dan FK tetap terjaga sebelum & sesudah transaksi), Isolation (transaksi yang berjalan berbarengan tidak saling mengintip data setengah jadi), dan Durability (begitu COMMIT menjawab sukses, data terjamin tersimpan permanen di disk/WAL walau server crash sedetik kemudian).',
        'Sekarang bayangkan skenario paling nyata di toko sibuk: Stok "Kopi Arabika" tersisa 1 bungkus. Kasir A dan Kasir B menekan tombol Bayar di milidetik yang sama persis! Pada Isolation Level default PostgreSQL (READ COMMITTED), jika keduanya menjalankan SELECT stock biasa, keduanya sama-sama membaca angka "1", keduanya merasa stok cukup, lalu keduanya memotong stok! Inilah Lost Update / Race Condition. Solusi standar industri adalah Pessimistic Row-Level Lock: SELECT id, price, stock FROM products WHERE sku = $1 FOR UPDATE!',
        'Klausa FOR UPDATE mengunci baris produk tersebut khusus untuk Transaksi A sampai ia memanggil COMMIT atau ROLLBACK. Transaksi B otomatis mengantre beberapa milidetik di belakangnya; begitu Transaksi A selesai (stok menjadi 0), Transaksi B membaca nilai segar 0 dan langsung menolak dengan pesan sopan 409 "Stok habis" (atau terhenti oleh CHECK stock >= 0). Terakhir, bagaimana mencegah Deadlock (Kasir A mengunci Kopi lalu menunggu Gula, sementara Kasir B mengunci Gula lalu menunggu Kopi)? Aturannya sederhana namun jenius: SELALU urutkan daftar SKU/ID secara konsisten (ORDER BY id ASC) sebelum melakukan FOR UPDATE agar semua transaksi mengunci baris dalam urutan yang sama!'
      ],
      table: {
        caption: 'Skenario Konkurensi & Mekanisme Perlindungan PostgreSQL',
        headers: ['Masalah Nyata', 'Penyebab', 'Solusi PostgreSQL'],
        rows: [
          ['Struk tercipta tapi stok gagal dipotong', 'Query berjalan terpisah (auto-commit) tanpa BEGIN', 'Bungkus seluruh langkah checkout dalam BEGIN ... COMMIT / ROLLBACK'],
          ['2 kasir menjual 1 barang terakhir serentak', 'SELECT biasa tidak mengunci baris yang dibaca', 'Gunakan SELECT ... FOR UPDATE (atau UPDATE ... WHERE stock >= $qty RETURNING *)'],
          ['Deadlock antar 2 kasir', 'Transaksi A kunci Kopi->Gula; B kunci Gula->Kopi', 'Selalu urutkan array SKU/ID (ORDER BY sku ASC) sebelum mengunci FOR UPDATE'],
          ['Koneksi pool habis saat error transaksi', 'Lupa melepas client.release() saat ROLLBACK', 'Selalu panggil client.release() di dalam blok finally Node.js']
        ]
      },
      dissectedCode: {
        title: 'Bedah Transaksi Checkout ACID Lengkap dengan FOR UPDATE & ROLLBACK',
        language: 'sql',
        caption: 'Pola transaksi standar perbankan dan inventaris yang anti stok minus, anti data setengah jadi, dan anti deadlock.',
        lines: [
          {
            code: 'BEGIN;',
            syntaxFocus: 'BEGIN (Mulai blok transaksi ACID)',
            explanation: 'Membuka transaksi eksplisit; seluruh perubahan di bawahnya bersifat sementara sampai COMMIT dipanggil.',
            whyUsed: 'Menjamin Atomicity: semua 4 langkah checkout dianggap 1 satuan kerja tak terpisahkan.'
          },
          {
            code: '-- Langkah 1: Kunci baris produk secara berurutan (ORDER BY sku ASC mencegah Deadlock!)',
            syntaxFocus: 'Pengurutan Kunci Anti-Deadlock',
            explanation: 'Jika keranjang berisi beberapa barang, mengunci dalam urutan alfabetis SKU memastikan tidak ada 2 transaksi yang saling tunggu melingkar.',
            whyUsed: 'Praktik wajib sistem konkurensi tinggi agar database tidak perlu mematikan salah satu transaksi akibat deadlock.'
          },
          {
            code: 'SELECT id, sku, price, stock FROM products WHERE sku = ANY($1::text[]) ORDER BY sku ASC FOR UPDATE;',
            syntaxFocus: 'SELECT ... FOR UPDATE (Row-Level Lock)',
            explanation: 'Mengunci baris produk yang terlibat secara eksklusif hingga transaksi ini selesai, tanpa mengunci produk lain di toko.',
            whyUsed: 'Kasir lain yang menjual Teh tetap lancar; kasir lain yang menjual Kopi yang sama mengantre rapi beberapa milidetik.'
          },
          {
            code: '-- Langkah 2: Potong stok secara atomik dengan syarat stok cukup',
            syntaxFocus: 'Atomic Conditional UPDATE',
            explanation: 'Mengurangi stok langsung dengan kondisi AND stock >= $qty di dalam perintah UPDATE.',
            whyUsed: 'Memberi perlindungan berlapis bersama FOR UPDATE dan CHECK (stock >= 0).'
          },
          {
            code: 'UPDATE products SET stock = stock - $2, updated_at = NOW() WHERE id = $1 AND stock >= $2 RETURNING stock;',
            syntaxFocus: 'RETURNING stock',
            explanation: 'Langsung mengembalikan sisa stok terbaru dalam 1 perjalanan query; jika 0 baris kembali berarti stok kurang -> picu ROLLBACK!',
            whyUsed: 'Menghindari query SELECT tambahan dan langsung memverifikasi keberhasilan pengurangan stok.'
          },
          {
            code: '-- Langkah 3: Buat header struk dan ambil ID-nya dalam satu langkah',
            syntaxFocus: 'INSERT ... RETURNING id',
            explanation: 'Menyimpan header transaksi di tabel orders dan langsung mengembalikan primary key baru.',
            whyUsed: 'Diperlukan untuk mengisi Foreign Key order_id pada tabel order_items di baris berikutnya.'
          },
          {
            code: 'INSERT INTO orders (invoice_no, cashier_id, total_amount) VALUES ($1, $2, $3) RETURNING id;',
            syntaxFocus: 'Parameterized VALUES ($1, $2, $3)',
            explanation: 'Menggunakan placeholder bernomor milik PostgreSQL untuk menutup 100% celah SQL Injection.',
            whyUsed: 'Data pengguna dipisahkan secara fisik dari struktur perintah SQL.'
          },
          {
            code: '-- Langkah 4: Catat rincian struk (dengan snapshot harga) & buku besar mutasi stok',
            syntaxFocus: 'Audit Trail Inventaris',
            explanation: 'Menyimpan baris item ke order_items dan mencatat perubahan negatif (-qty) ke stock_movements.',
            whyUsed: 'Jika suatu saat stok fisik gudang selisih, pemilik toko punya jejak audit setiap barang keluar/masuk.'
          },
          {
            code: 'INSERT INTO order_items (order_id, product_id, qty, unit_price_at_sale) VALUES ($1, $2, $3, $4);',
            syntaxFocus: 'Persistensi rincian + snapshot harga',
            explanation: 'Mencatat hubungan M:N antara struk dan produk beserta harga sah saat detik transaksi.',
            whyUsed: 'Laporan histori keuangan menjadi kebal terhadap kenaikan harga produk di masa mendatang.'
          },
          {
            code: 'INSERT INTO stock_movements (product_id, delta_qty, reason) VALUES ($1, -$2, \'SALE\');',
            syntaxFocus: 'Ledger delta_qty bertanda negatif',
            explanation: 'Menambahkan entri buku besar stok keluar sebesar -qty dengan alasan SALE.',
            whyUsed: 'Memungkinkan rekonsiliasi stok opname secara penuh layaknya buku kas akuntansi.'
          },
          {
            code: 'COMMIT;',
            syntaxFocus: 'COMMIT (Sahkan permanen & lepas kunci)',
            explanation: 'Menyimpan seluruh perubahan ke disk (Durability) dan langsung melepas kunci FOR UPDATE untuk kasir berikutnya.',
            whyUsed: 'Jika ada 1 error saja sebelum baris ini, kode backend memanggil ROLLBACK; sehingga semua langkah di atas dibatalkan utuh.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Menahan transaksi BEGIN terlalu lama sambil memanggil API eksternal',
          mistake: 'Memanggil payment gateway HTTP (butuh 3 detik) di tengah blok BEGIN ... FOR UPDATE mengunci baris produk bagi seluruh kasir lain dan menghabiskan Connection Pool!',
          industryFix: 'Jaga transaksi database sesingkat mungkin (hitungan milidetik); lakukan panggilan jaringan eksternal di luar transaksi DB.'
        }
      ]
    }
  ],
  challenge: {
    title: 'Amankan Skema & Transaksi Checkout PostgreSQL TokoKarsa',
    fileName: 'checkout_transaction.sql',
    language: 'sql',
    context:
      'Skrip SQL berikut bertugas membuat benteng stok non-negatif dan menjalankan checkout ACID anti race-condition untuk 2 kasir bersamaan. Lengkapi 5 kata kunci PostgreSQL yang hilang.',
    lines: [
      {
        lineNumber: 1,
        parts: [
          { type: 'text', value: 'ALTER TABLE products ADD CONSTRAINT chk_stock_nonneg ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: ' (stock >= 0);' }
        ]
      },
      {
        lineNumber: 2,
        parts: [
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: ';' }
        ]
      },
      {
        lineNumber: 3,
        parts: [
          { type: 'text', value: 'SELECT id, price, stock FROM products WHERE sku = $1 ' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: ';' }
        ]
      },
      {
        lineNumber: 4,
        parts: [
          { type: 'text', value: 'UPDATE products SET stock = stock - $2 WHERE id = $1 AND stock >= $2 ' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: ' stock;' }
        ]
      },
      {
        lineNumber: 5,
        parts: [
          { type: 'text', value: '-- Jika semua langkah valid, sahkan transaksi (atau panggil ' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: ' jika stok kurang):' }
        ]
      },
      {
        lineNumber: 6,
        parts: [{ type: 'text', value: 'COMMIT;' }]
      }
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'constraint',
        acceptedAnswers: ['check'],
        hint: 'Kata kunci constraint SQL untuk menegakkan syarat ekspresi (stock >= 0).',
        widthCh: 9
      },
      b2: {
        id: 'b2',
        placeholder: 'mulai tx',
        acceptedAnswers: ['begin', 'start transaction'],
        hint: 'Perintah untuk memulai blok transaksi ACID di PostgreSQL.',
        widthCh: 10
      },
      b3: {
        id: 'b3',
        placeholder: 'kunci baris',
        acceptedAnswers: ['for update'],
        hint: 'Klausa penguncian baris eksklusif (Row-Level Lock) agar kasir kedua mengantre.',
        widthCh: 13
      },
      b4: {
        id: 'b4',
        placeholder: 'kembalian',
        acceptedAnswers: ['returning'],
        hint: 'Klausa khas PostgreSQL agar UPDATE/INSERT langsung mengembalikan kolom hasil tanpa SELECT ulang.',
        widthCh: 12
      },
      b5: {
        id: 'b5',
        placeholder: 'batal tx',
        acceptedAnswers: ['rollback'],
        hint: 'Perintah untuk membatalkan seluruh perubahan transaksi bila terjadi error atau stok tidak cukup.',
        widthCh: 11
      }
    },
    expectedOutput: [
      '[OK] Benteng CHECK (stock >= 0) terpasang di level mesin PostgreSQL.',
      '[OK] Blok BEGIN ... SELECT ... FOR UPDATE mencegah 2 kasir menjual barang terakhir bersamaan.',
      '[OK] UPDATE ... RETURNING & mekanisme ROLLBACK menjamin transaksi 100% ACID.'
    ]
  },
  scratchMission: {
    title: 'Tulis Skrip Migrasi Skema PostgreSQL Lengkap TokoKarsa dari Nol',
    milestoneName: 'Milestone 05 · Skema PostgreSQL & Transaksi ACID',
    scenario:
      'Tulis file migrasi SQL migrations/001_init_tokokarsa.sql yang menciptakan tabel products, orders, dan order_items dengan tipe data tepat (INTEGER rupiah, TIMESTAMPTZ), constraint anti-bocor (UNIQUE, CHECK stock >= 0, Foreign Key REFERENCES), snapshot unit_price_at_sale, minimal 1 CREATE INDEX pada kolom Foreign Key/tanggal, serta contoh blok transaksi BEGIN ... FOR UPDATE ... COMMIT.',
    fileName: 'migrations/001_init_tokokarsa.sql',
    requirements: [
      'Buat tabel products dengan SKU UNIQUE, price INTEGER (>= 0), dan stock INTEGER CHECK (stock >= 0).',
      'Buat tabel orders dengan total_amount INTEGER dan created_at TIMESTAMPTZ.',
      'Buat junction table order_items dengan Foreign Key REFERENCES ke orders dan products, qty CHECK (qty > 0), serta snapshot unit_price_at_sale.',
      'Buat minimal satu CREATE INDEX untuk mempercepat query Foreign Key atau laporan rentang tanggal.',
      'Tuliskan blok transaksi checkout ACID memakai BEGIN, SELECT ... FOR UPDATE, dan COMMIT.'
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Buat Tabel Master products dengan Benteng Constraint',
        instruction:
          'Tulis CREATE TABLE products yang memiliki id BIGSERIAL PRIMARY KEY, sku TEXT NOT NULL UNIQUE, name TEXT NOT NULL, price INTEGER NOT NULL CHECK (price >= 0), dan stock INTEGER NOT NULL CHECK (stock >= 0).',
        whyItMatters:
          'Memasang CHECK (stock >= 0) dan INTEGER rupiah langsung di database mencegah stok minus dan bug pembulatan float selamanya.',
        syntaxTip: 'CREATE TABLE products (\n  id BIGSERIAL PRIMARY KEY,\n  sku TEXT NOT NULL UNIQUE,\n  price INTEGER NOT NULL CHECK (price >= 0),\n  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0)\n);',
        ruleIds: ['r1', 'r2']
      },
      {
        stepNumber: 2,
        title: 'Buat Tabel Header Transaksi orders dengan TIMESTAMPTZ',
        instruction:
          'Tulis CREATE TABLE orders berisi id BIGSERIAL PRIMARY KEY, invoice_no TEXT NOT NULL UNIQUE, total_amount INTEGER NOT NULL CHECK (total_amount >= 0), dan created_at TIMESTAMPTZ NOT NULL DEFAULT NOW().',
        whyItMatters:
          'TIMESTAMPTZ menyimpan momen waktu mutlak bebas bentrok zona waktu server UTC vs toko lokal.',
        syntaxTip: 'CREATE TABLE orders (\n  id BIGSERIAL PRIMARY KEY,\n  invoice_no TEXT NOT NULL UNIQUE,\n  total_amount INTEGER NOT NULL CHECK (total_amount >= 0),\n  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()\n);',
        ruleIds: ['r3']
      },
      {
        stepNumber: 3,
        title: 'Buat Junction Table order_items (Relasi M:N + Snapshot Harga)',
        instruction:
          'Tulis CREATE TABLE order_items dengan order_id REFERENCES orders(id) ON DELETE CASCADE, product_id REFERENCES products(id) ON DELETE RESTRICT, qty INTEGER CHECK (qty > 0), dan unit_price_at_sale INTEGER NOT NULL.',
        whyItMatters:
          'Memecah relasi Many-to-Many dengan Foreign Key ketat sekaligus mengunci snapshot harga masa lalu agar kebal kenaikan harga.',
        syntaxTip: 'CREATE TABLE order_items (\n  order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,\n  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,\n  qty INTEGER NOT NULL CHECK (qty > 0),\n  unit_price_at_sale INTEGER NOT NULL CHECK (unit_price_at_sale >= 0)\n);',
        ruleIds: ['r4', 'r5']
      },
      {
        stepNumber: 4,
        title: 'Pasang B-Tree Index pada Foreign Key & Tanggal Laporan',
        instruction:
          'Tambahkan perintah CREATE INDEX pada orders(created_at DESC) dan/atau order_items(product_id) agar laporan bulanan tidak terkena Seq Scan.',
        whyItMatters:
          'PostgreSQL tidak otomatis membuat index untuk kolom Foreign Key; index ini menjaga query tetap sub-milidetik saat data tumbuh ratusan ribu baris.',
        syntaxTip: 'CREATE INDEX idx_orders_created_at ON orders (created_at DESC);\nCREATE INDEX idx_order_items_product ON order_items (product_id);',
        ruleIds: ['r6']
      },
      {
        stepNumber: 5,
        title: 'Tulis Blok Transaksi Checkout ACID (BEGIN -> FOR UPDATE -> COMMIT)',
        instruction:
          'Tuliskan blok transaksi BEGIN; yang mengunci produk lewat SELECT ... FOR UPDATE, mengurangi stok lewat UPDATE, lalu mengesahkan dengan COMMIT;.',
        whyItMatters:
          'Melindungi toko dari konflik 2 kasir yang menjual 1 barang terakhir secara bersamaan.',
        syntaxTip: 'BEGIN;\nSELECT id, price, stock FROM products WHERE sku = $1 FOR UPDATE;\nUPDATE products SET stock = stock - $2 WHERE id = $1 AND stock >= $2;\nCOMMIT;',
        ruleIds: ['r7']
      }
    ],
    starterCode: `-- Migrasi 001: Skema Inti PostgreSQL TokoKarsa POS

-- Langkah 1: Tabel products (UNIQUE sku, INTEGER price, CHECK stock >= 0)

-- Langkah 2: Tabel orders (TIMESTAMPTZ created_at)

-- Langkah 3: Junction table order_items (REFERENCES & unit_price_at_sale)

-- Langkah 4: CREATE INDEX performa laporan & Foreign Key

-- Langkah 5: Blok transaksi ACID (BEGIN ... FOR UPDATE ... COMMIT)
`,
    solutionCode: `-- Migrasi 001: Skema Inti PostgreSQL TokoKarsa POS

CREATE TABLE products (
  id BIGSERIAL PRIMARY KEY,
  sku TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  price INTEGER NOT NULL CHECK (price >= 0),
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE orders (
  id BIGSERIAL PRIMARY KEY,
  invoice_no TEXT NOT NULL UNIQUE,
  total_amount INTEGER NOT NULL CHECK (total_amount >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE order_items (
  order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  qty INTEGER NOT NULL CHECK (qty > 0),
  unit_price_at_sale INTEGER NOT NULL CHECK (unit_price_at_sale >= 0),
  PRIMARY KEY (order_id, product_id)
);

CREATE INDEX idx_orders_created_at ON orders (created_at DESC);
CREATE INDEX idx_order_items_product_id ON order_items (product_id);

-- Pola Transaksi Checkout ACID Anti Race-Condition
BEGIN;
  SELECT id, price, stock FROM products WHERE sku = $1 FOR UPDATE;
  UPDATE products SET stock = stock - $2, updated_at = NOW() WHERE id = $1 AND stock >= $2 RETURNING stock;
COMMIT;
`,
    rules: [
      { id: 'r1', label: 'Menciptakan tabel products dengan SKU UNIQUE dan harga INTEGER', anyPatterns: ['create table products', 'unique'] },
      { id: 'r2', label: 'Memasang benteng constraint CHECK (stock >= 0)', anyPatterns: ['check (stock >= 0)', 'check(stock >= 0)'] },
      { id: 'r3', label: 'Menciptakan tabel orders dengan stempel waktu TIMESTAMPTZ', anyPatterns: ['create table orders', 'timestamptz'] },
      { id: 'r4', label: 'Menciptakan junction table order_items dengan Foreign Key REFERENCES', anyPatterns: ['create table order_items', 'references'] },
      { id: 'r5', label: 'Menyimpan snapshot harga historis (unit_price_at_sale)', anyPatterns: ['unit_price_at_sale'] },
      { id: 'r6', label: 'Membuat minimal satu CREATE INDEX untuk optimasi query', anyPatterns: ['create index'] },
      { id: 'r7', label: 'Menulis blok transaksi ACID dengan BEGIN, FOR UPDATE, dan COMMIT', anyPatterns: ['for update', 'commit'] }
    ],
    expectedOutput: [
      '[PASS] Skema relasional 3NF + snapshot historis TokoKarsa valid untuk PostgreSQL.',
      '[PASS] Constraint CHECK (stock >= 0), UNIQUE, dan Foreign Key terpasang kokoh.',
      '[PASS] B-Tree Index dan transaksi ACID SELECT ... FOR UPDATE terverifikasi.'
    ]
  },
  quiz: [
    {
      id: 'p5-q1',
      question: 'Mengapa tipe data FLOAT/DOUBLE dilarang keras untuk menyimpan harga barang dan total uang di PostgreSQL?',
      options: [
        'Karena PostgreSQL tidak mendukung tipe data FLOAT',
        'Karena representasi biner floating-point menimbulkan galat pembulatan desimal sehingga saldo kas bisa selisih',
        'Karena FLOAT membutuhkan ruang disk 100 kali lebih besar dari TEXT',
        'Karena FLOAT tidak bisa diurutkan dengan ORDER BY'
      ],
      correctIndex: 1,
      explanation: 'Gunakan INTEGER/BIGINT (untuk Rupiah utuh atau satuan sen) atau NUMERIC(p, s) agar perhitungan finansial presisi 100% eksak.'
    },
    {
      id: 'p5-q2',
      question: 'Mengapa tabel order_items WAJIB memiliki kolom unit_price_at_sale padahal tabel products sudah memiliki kolom price?',
      options: [
        'Agar ukuran tabel order_items lebih besar',
        'Sebagai snapshot historis sehingga kenaikan harga produk hari ini tidak merusak akurasi laporan omzet bulan lalu',
        'Karena SQL tidak mendukung JOIN antara order_items dan products',
        'Agar kasir bebas mengetik harga sembarangan saat checkout'
      ],
      correctIndex: 1,
      explanation: 'Denormalisasi terkendali berupa snapshot harga menjaga integritas laporan akuntansi historis.'
    },
    {
      id: 'p5-q3',
      question: 'Pemilik toko ingin melihat SEMUA produk aktif termasuk produk yang belum pernah laku terjual sama sekali bulan ini. Jenis JOIN dan fungsi apa yang paling tepat?',
      options: [
        'INNER JOIN products ke order_items',
        'LEFT JOIN products ke agregasi order_items + COALESCE(total_qty, 0)',
        'CROSS JOIN tanpa klausa ON',
        'RIGHT JOIN tanpa WHERE'
      ],
      correctIndex: 1,
      explanation: 'LEFT JOIN mempertahankan seluruh produk dari tabel kiri, dan COALESCE mengubah hasil NULL menjadi 0.'
    },
    {
      id: 'p5-q4',
      question: 'Mengapa query `SELECT product_id, SUM(qty) FROM order_items WHERE SUM(qty) > 50 GROUP BY product_id` ditolak oleh PostgreSQL?',
      options: [
        'Karena SUM tidak boleh dipakai pada kolom INTEGER',
        'Karena WHERE dieksekusi SEBELUM GROUP BY; filter terhadap hasil agregat wajib menggunakan klausa HAVING',
        'Karena kurang klausa LIMIT 10',
        'Karena nama kolom harus ditulis dengan huruf kapital semua'
      ],
      correctIndex: 1,
      explanation: 'Urutan eksekusi SQL: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT.'
    },
    {
      id: 'p5-q5',
      question: 'Dua kasir menjual 1 bungkus kopi terakhir di milidetik yang sama persis. Mekanisme PostgreSQL mana yang mencegah kedua transaksi sama-sama meloloskan pembelian?',
      options: [
        'Menambahkan ORDER BY id DESC pada SELECT',
        'Membungkus checkout dalam transaksi BEGIN dan mengunci baris produk dengan SELECT ... FOR UPDATE (ditambah benteng CHECK stock >= 0)',
        'Mengubah kolom stock menjadi tipe TEXT',
        'Menjalankan dua perintah SELECT berturut-turut di JavaScript'
      ],
      correctIndex: 1,
      explanation: 'Row-Level Lock (FOR UPDATE) memaksa transaksi kedua mengantre sampai transaksi pertama COMMIT/ROLLBACK sehingga membaca stok segar 0.'
    },
    {
      id: 'p5-q6',
      question: 'Mengapa PostgreSQL tetap membutuhkan pembuatan Index manual pada kolom Foreign Key seperti order_items(product_id)?',
      options: [
        'Karena PostgreSQL otomatis membuat index untuk Primary Key dan UNIQUE, tetapi TIDAK otomatis membuat index untuk kolom Foreign Key',
        'Karena tanpa index, perintah JOIN akan menimbulkan syntax error',
        'Karena Foreign Key hanya bekerja pada tipe data VARCHAR',
        'Karena index wajib dibuat ulang setiap pagi'
      ],
      correctIndex: 0,
      explanation: 'Mengindeks kolom Foreign Key secara eksplisit mencegah Seq Scan saat melakukan JOIN atau memeriksa referensi relasi.'
    },
    {
      id: 'p5-q7',
      question: 'Apa yang dimaksud dengan masalah N+1 Query di aplikasi backend?',
      options: [
        'Database memiliki lebih dari 1 tabel',
        'Mengambil N baris induk dalam 1 query, lalu menjalankan N query tambahan di dalam loop untuk mengambil data anak masing-masing',
        'Menggunakan parameter $1 sampai $N dalam satu query',
        'Menambahkan 1 kolom baru ke tabel lama'
      ],
      correctIndex: 1,
      explanation: 'N+1 Query membebani jaringan dan latency secara eksponensial; selesaikan dengan JOIN atau batch lookup WHERE order_id = ANY($1).'
    },
    {
      id: 'p5-q8',
      question: 'Bagaimana cara paling efektif mencegah Deadlock ketika 2 transaksi kasir sama-sama mengunci beberapa baris produk menggunakan FOR UPDATE?',
      options: [
        'Menghapus seluruh constraint Foreign Key di database',
        'Selalu mengunci baris dalam urutan yang konsisten di semua transaksi (misalnya ORDER BY sku ASC sebelum FOR UPDATE)',
        'Mematikan fitur ACID di PostgreSQL',
        'Menjalankan seluruh transaksi tanpa BEGIN'
      ],
      correctIndex: 1,
      explanation: 'Deadlock terjadi akibat siklus tunggu melingkar (A kunci 1 tunggu 2, B kunci 2 tunggu 1). Pengurutan kunci yang konsisten menghilangkan siklus tersebut.'
    }
  ]
};
