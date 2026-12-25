import type { RawPhaseModule } from '../../types';

export const PHASE_F15: RawPhaseModule = {
  id: 15,
  blockId: 'D',
  status: 'ready',
  layer: 'Blok D · Backend & Database',
  title: 'Database Lanjutan',
  shortTitle: 'Database Lanjutan',
  subtitle:
    'Mengelola perubahan skema secara aman lewat migrasi & seed berurutan, menyusun analitik bisnis dengan CTE & Window Function, membuat VIEW/UPSERT/TRIGGER audit stok, mempercepat pencarian produk (ILIKE, pg_trgm, Full-Text Search), mengoptimalkan Index & EXPLAIN ANALYZE + konsep N+1 query, mengamankan transaksi checkout ACID & locking (SELECT ... FOR UPDATE, anti-deadlock), serta backup & restore aman dengan pg_dump -f dan pg_restore.',
  estimatedMinutes: 960,
  posMilestone: 'Database TokoKarsa produksi: migrasi berurutan, analitik, pencarian cepat, audit stok, transaksi ACID & backup aman',
  objectives: [
    'Mengelola evolusi tabel PostgreSQL lewat file migrasi SQL bernomor urut, tabel pelacak schema_migrations, dan data seed idempoten.',
    'Menyusun query pelaporan bertingkat yang bersih dengan CTE (WITH) serta menghitung peringkat produk memakai Window Function (ROW_NUMBER, RANK, PARTITION BY).',
    'Membuat VIEW laporan siap pakai, menjalankan UPSERT aman dengan ON CONFLICT ... DO UPDATE (EXCLUDED), dan memasang TRIGGER audit otomatis ke tabel stock_audit_logs.',
    'Membandingkan pencarian produk memakai ILIKE, ekstensi trigram pg_trgm dengan index GIN, dan Full-Text Search PostgreSQL (to_tsvector, plainto_tsquery, operator @@).',
    'Memilih Index B-Tree (termasuk Partial Index & Foreign Key) atau GIN secara terukur, membaca EXPLAIN ANALYZE, serta mengenali dan menghindari pola N+1 query dengan SQL murni.',
    'Menjaga konsistensi stok dan uang menggunakan transaksi ACID (BEGIN, COMMIT, ROLLBACK), Isolation Levels, penguncian baris SELECT ... FOR UPDATE, dan pengurutan SKU anti-deadlock.',
    'Mencadangkan dan memulihkan database memakai pg_dump -f (Plain SQL & Custom -Fc) dan pg_restore secara aman di Windows PowerShell 5.1 maupun macOS/Linux.',
  ],
  simulatorId: 'postgres-acid',
  simulatorTitle: 'Simulator Transaksi ACID, Row Locking & EXPLAIN ANALYZE',
  simulatorSubtitle:
    'Uji 2 kasir memindai ROT-01 terakhir bersamaan dan bandingkan rencana eksekusi Seq Scan vs Index Scan pada skema TokoKarsa.',
  submodules: [
    {
      id: 'f15-m1',
      code: '15.1',
      title: 'Migrasi & Seed: File Migrasi Berurutan & Data Awal Idempoten',
      summary:
        'Setelah ini kamu bisa mengelola perubahan struktur tabel PostgreSQL lewat file migrasi bernomor urut, mencatat histori migrasi di tabel schema_migrations, dan menulis data awal (seed) yang aman dijalankan berulang kali.',
      estimatedMinutes: 35,
      windowsPowerShellNote:
        'Di Windows PowerShell 5.1 selalu buat file migrasi .sql langsung lewat panel kiri VS Code (pastikan encoding UTF-8 di pojok kanan bawah editor). Jangan pernah memakai "echo ... > 001_init.sql" karena PowerShell 5.1 menghasilkan UTF-16 LE BOM yang membuat psql.exe gagal membaca baris pertama file.',
      paragraphs: [
        'Pada F14 kamu membuat 5 tabel TokoKarsa dalam satu file `schema.sql` yang diawali `DROP TABLE IF EXISTS`. Cara itu aman saat masih belajar dari nol, tetapi sangat berbahaya begitu toko sudah buka dan punya ribuan catatan penjualan! Jika kamu menambahkan satu kolom baru dengan `DROP TABLE`, seluruh data transaksi pelanggan akan ikut terhapus selamanya.',
        'Solusi standar di dunia kerja adalah Migrasi SQL berurutan: setiap perubahan struktur tabel disimpan dalam file kecil bernomor urut di dalam folder `migrations/`, misalnya `001_core_schema.sql`, `002_stock_audit_trigger.sql`, dan `003_search_and_indexes.sql`. File migrasi lama tidak pernah dihapus atau diubah setelah dijalankan di database bersama; jika besok butuh kolom `barcode` baru pada `products`, kamu cukup membuat file migrasi berikutnya (`004_add_product_barcode.sql`) berisi `ALTER TABLE products ADD COLUMN IF NOT EXISTS barcode TEXT UNIQUE;`.',
        'Bagaimana cara mengetahui file migrasi mana yang sudah pernah dipasang dan mana yang belum? Kita membuat satu tabel pencatat khusus bernama `schema_migrations` yang menyimpan kolom `filename` (PRIMARY KEY) dan `applied_at` (`TIMESTAMPTZ NOT NULL DEFAULT NOW()`). Setiap kali satu file migrasi selesai dijalankan lewat `psql.exe -f`, kita mencatat nama file tersebut ke dalam `schema_migrations` agar tidak dijalankan dua kali secara tidak sengaja.',
        'Konsep penting kedua adalah Idempotensi—artinya perintah tetap aman dan menghasilkan keadaan yang sama walau tidak sengaja dijalankan dua kali. Untuk DDL, kita menambahkan `IF NOT EXISTS` (`CREATE TABLE IF NOT EXISTS ...`, `ALTER TABLE ... ADD COLUMN IF NOT EXISTS ...`). Untuk data awal (`seed`), kita menambahkan `ON CONFLICT (kolom_unik) DO NOTHING` pada `INSERT` supaya pengisian ulang SKU `KPI-01` atau pencatatan ulang nama file migrasi tidak menimbulkan error duplikat.',
        'Coba sendiri: kerjakan 3 latihan di bawah ini untuk membuat tabel pelacak `schema_migrations`, menambah kolom `barcode` secara idempoten dengan `ALTER TABLE`, serta mencatat histori migrasi dengan `ON CONFLICT (filename) DO NOTHING`.',
      ],
      analogy:
        'Migrasi SQL ibarat buku log renovasi toko. Setiap kali toko menambah rak baru atau memasang mesin kasir kedua, tukang mencatat tanggal dan nomor pekerjaan di lembar terpisah tanpa merobohkan seluruh bangunan lama.',
      bullets: [
        'Jangan memakai `DROP TABLE` untuk memperbarui database yang sudah berisi data transaksi nyata.',
        'Pisahkan perubahan skema ke file migrasi bernomor urut (`001_...sql`, `002_...sql`, `003_...sql`) dan simpan di folder `migrations/` dengan encoding UTF-8.',
        'Tabel `schema_migrations` mencatat file mana saja yang sudah diterapkan beserta stempel waktu `TIMESTAMPTZ`.',
        'Terapkan idempotensi lewat `IF NOT EXISTS` (untuk DDL) dan `ON CONFLICT (...) DO NOTHING` (untuk seed/log).',
        'Di PowerShell 5.1, selalu jalankan file migrasi dengan `psql.exe -f nama_file.sql` satu baris demi satu baris tanpa `&&`.',
      ],
      table: {
        caption: 'Perbandingan Skrip Reset (F14) vs Migrasi Berurutan (F15)',
        headers: ['Aspek', 'schema.sql Reset (F14)', 'Migrasi Berurutan (F15)'],
        rows: [
          ['Perlakuan tabel lama', 'Dihapus (`DROP TABLE`) lalu dibuat ulang', 'Dipertahankan, diubah bertahap (`ALTER TABLE`)'],
          ['Keamanan data transaksi', 'Data hilang saat dijalankan ulang', 'Data lama tetap utuh 100%'],
          ['Pelacakan perubahan', 'Tidak ada catatan histori versi', 'Tercatat rapi di tabel `schema_migrations`'],
          ['Pengulangan seed', 'Error duplikat jika tidak dijaga', 'Aman berkat `ON CONFLICT (...) DO NOTHING`'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Tabel schema_migrations, Migrasi Tambah Kolom & Seed Idempoten',
        language: 'sql',
        caption: 'Tiga blok SQL utama agar perubahan struktur tabel TokoKarsa tetap aman dijalankan berulang kali.',
        lines: [
          {
            code: 'CREATE TABLE IF NOT EXISTS schema_migrations (\n  filename TEXT PRIMARY KEY,\n  applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()\n);',
            syntaxFocus: 'IF NOT EXISTS + TIMESTAMPTZ',
            explanation: 'Membuat tabel pencatat histori migrasi hanya jika tabel tersebut belum ada, lengkap dengan PRIMARY KEY nama file dan waktu penerapan.',
            whyUsed: 'Mencegah error "relation already exists" saat skrip penyiapan dijalankan ulang.',
          },
          {
            code: 'ALTER TABLE products\n  ADD COLUMN IF NOT EXISTS barcode TEXT UNIQUE;',
            syntaxFocus: 'ALTER TABLE ... ADD COLUMN IF NOT EXISTS',
            explanation: 'Menambahkan kolom opsional barcode yang harus unik ke tabel products tanpa menghapus baris KPI-01, TEH-01, ROT-01, atau SUS-01.',
            whyUsed: 'Evolusi skema aman pada database yang sudah berisi data pelanggan.',
          },
          {
            code: "INSERT INTO schema_migrations (filename)\nVALUES ('001_init_tokokarsa.sql')\nON CONFLICT (filename) DO NOTHING;",
            syntaxFocus: 'ON CONFLICT ... DO NOTHING',
            explanation: 'Mencatat nama file migrasi ke tabel pelacak; jika baris sudah ada, PostgreSQL melewatkannya secara diam-diam tanpa error.',
            whyUsed: 'Menjamin seed dan pencatatan migrasi bersifat idempoten.',
          },
        ],
      },
      exercises: [
        {
          id: 'f15-m1-ex1',
          title: 'Buat Tabel Pelacak schema_migrations yang Idempoten',
          difficulty: 1,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` dengan perintah SQL PostgreSQL untuk membuat tabel `schema_migrations` secara idempoten (`IF NOT EXISTS`) dengan 2 kolom:\n- `filename` bertipe `TEXT PRIMARY KEY`\n- `applied_at` bertipe `TIMESTAMPTZ NOT NULL DEFAULT NOW()`\n\nAturan penilaian:\n- Wajib memakai `IF NOT EXISTS`.\n- Wajib memakai `TIMESTAMPTZ` (bukan `TIMESTAMP` polos).\n- Huruf besar/kecil, spasi/baris baru, dan opsional titik koma `;` diterima.\nOutput yang diharapkan: `MIGRATION_TABLE_OK:schema_migrations`.',
          starterCode: `// TODO: buat tabel schema_migrations dengan IF NOT EXISTS, filename TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
const sql = \`

\`;

function checkMigrationTable(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (!/^create\\s+table\\s+if\\s+not\\s+exists\\s+schema_migrations\\s*\\((.+)\\)$/i.exec(clean)) {
    console.log('ERROR: Gunakan CREATE TABLE IF NOT EXISTS schema_migrations (...);');
    return;
  }
  if (/\\btimestamp\\b(?!tz)/i.test(clean) && !/\\btimestamp\\s+with\\s+time\\s+zone\\b/i.test(clean)) {
    console.log('ERROR: Gunakan TIMESTAMPTZ, bukan TIMESTAMP polos');
    return;
  }
  const hasFilename = /\\bfilename\\s+text\\b[^,]*\\bprimary\\s+key\\b/i.test(clean) || /primary\\s+key\\s*\\(\\s*filename\\s*\\)/i.test(clean);
  const hasApplied = /\\bapplied_at\\s+(timestamptz|timestamp\\s+with\\s+time\\s+zone)(?=\\s|,|$)/i.test(clean) && /\\bnot\\s+null\\b/i.test(clean) && /\\bdefault\\s+(?:now\\s*\\(\\s*\\)|current_timestamp\\b)/i.test(clean);
  if (!hasFilename) {
    console.log('ERROR: Kolom filename wajib TEXT PRIMARY KEY');
    return;
  }
  if (!hasApplied) {
    console.log('ERROR: Kolom applied_at wajib TIMESTAMPTZ NOT NULL DEFAULT NOW()');
    return;
  }
  console.log('MIGRATION_TABLE_OK:schema_migrations');
}

checkMigrationTable(sql);`,
          expectedOutput: ['MIGRATION_TABLE_OK:schema_migrations'],
          hints: [
            'Awali dengan `CREATE TABLE IF NOT EXISTS schema_migrations (`',
            'Pastikan kolom waktu memakai `TIMESTAMPTZ NOT NULL DEFAULT NOW()`, bukan `TIMESTAMP`.',
          ],
          solution: `const sql = \`
  CREATE TABLE IF NOT EXISTS schema_migrations (
    filename TEXT PRIMARY KEY,
    applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );
\`;

function checkMigrationTable(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (!/^create\\s+table\\s+if\\s+not\\s+exists\\s+schema_migrations\\s*\\((.+)\\)$/i.exec(clean)) {
    console.log('ERROR: Gunakan CREATE TABLE IF NOT EXISTS schema_migrations (...);');
    return;
  }
  if (/\\btimestamp\\b(?!tz)/i.test(clean) && !/\\btimestamp\\s+with\\s+time\\s+zone\\b/i.test(clean)) {
    console.log('ERROR: Gunakan TIMESTAMPTZ, bukan TIMESTAMP polos');
    return;
  }
  const hasFilename = /\\bfilename\\s+text\\b[^,]*\\bprimary\\s+key\\b/i.test(clean) || /primary\\s+key\\s*\\(\\s*filename\\s*\\)/i.test(clean);
  const hasApplied = /\\bapplied_at\\s+(timestamptz|timestamp\\s+with\\s+time\\s+zone)(?=\\s|,|$)/i.test(clean) && /\\bnot\\s+null\\b/i.test(clean) && /\\bdefault\\s+(?:now\\s*\\(\\s*\\)|current_timestamp\\b)/i.test(clean);
  if (!hasFilename) {
    console.log('ERROR: Kolom filename wajib TEXT PRIMARY KEY');
    return;
  }
  if (!hasApplied) {
    console.log('ERROR: Kolom applied_at wajib TIMESTAMPTZ NOT NULL DEFAULT NOW()');
    return;
  }
  console.log('MIGRATION_TABLE_OK:schema_migrations');
}

checkMigrationTable(sql);`,
        },
        {
          id: 'f15-m1-ex2',
          title: 'Tambah Kolom barcode pada products Tanpa Menghapus Tabel',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` dengan perintah `ALTER TABLE` untuk menambahkan kolom baru `barcode` bertipe `TEXT UNIQUE` pada tabel `products` secara idempoten (`ADD COLUMN IF NOT EXISTS`).\n- Jangan memakai `DROP TABLE`.\n- Huruf besar/kecil, spasi/baris baru, dan opsional `;` diterima.\nOutput yang diharapkan: `ALTER_OK:products.barcode`.',
          starterCode: `// TODO: tambahkan kolom barcode TEXT UNIQUE ke tabel products dengan ADD COLUMN IF NOT EXISTS
const sql = \`

\`;

function checkAlterProduct(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (/\\bdrop\\s+table\\b/i.test(clean)) {
    console.log('ERROR: Jangan menghapus tabel dengan DROP TABLE saat migrasi!');
    return;
  }
  const m = /^alter\\s+table\\s+products\\s+add(?:\\s+column)?\\s+if\\s+not\\s+exists\\s+barcode\\s+text\\s+unique$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Gunakan ALTER TABLE products ADD COLUMN IF NOT EXISTS barcode TEXT UNIQUE;');
    return;
  }
  console.log('ALTER_OK:products.barcode');
}

checkAlterProduct(sql);`,
          expectedOutput: ['ALTER_OK:products.barcode'],
          hints: [
            'Gunakan pola: `ALTER TABLE nama_tabel ADD COLUMN IF NOT EXISTS nama_kolom TIPE UNIQUE;`',
            'Target tabel: `products`, kolom: `barcode`, tipe: `TEXT UNIQUE`.',
          ],
          solution: `const sql = \`
  ALTER TABLE products
  ADD COLUMN IF NOT EXISTS barcode TEXT UNIQUE;
\`;

function checkAlterProduct(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (/\\bdrop\\s+table\\b/i.test(clean)) {
    console.log('ERROR: Jangan menghapus tabel dengan DROP TABLE saat migrasi!');
    return;
  }
  const m = /^alter\\s+table\\s+products\\s+add(?:\\s+column)?\\s+if\\s+not\\s+exists\\s+barcode\\s+text\\s+unique$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Gunakan ALTER TABLE products ADD COLUMN IF NOT EXISTS barcode TEXT UNIQUE;');
    return;
  }
  console.log('ALTER_OK:products.barcode');
}

checkAlterProduct(sql);`,
        },
        {
          id: 'f15-m1-ex3',
          title: 'Catat Migrasi Secara Idempoten (ON CONFLICT DO NOTHING)',
          difficulty: 3,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` dengan perintah `INSERT` untuk mencatat nama file `\'001_init_tokokarsa.sql\'` ke kolom `filename` pada tabel `schema_migrations`, lengkap dengan `ON CONFLICT (filename) DO NOTHING`.\n- Runner akan mensimulasikan perintahmu dijalankan 2 kali berturut-turut.\n- Baris output yang diharapkan:\n  - `RUN1:INSERTED:001_init_tokokarsa.sql`\n  - `RUN2:SKIPPED:001_init_tokokarsa.sql`\n  - `TOTAL_ROWS:1`',
          starterCode: `// TODO: tulis INSERT INTO schema_migrations (filename) VALUES ('001_init_tokokarsa.sql') ON CONFLICT (filename) DO NOTHING;
const sql = \`

\`;

function runIdempotentInsert(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^insert\\s+into\\s+schema_migrations\\s*\\(\\s*filename\\s*\\)\\s*values\\s*\\(\\s*'([^']+)'\\s*\\)(?:\\s+on\\s+conflict(?:\\s*\\(\\s*filename\\s*\\))?\\s+do\\s+nothing)?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Periksa format INSERT INTO schema_migrations (filename) VALUES (...) ON CONFLICT (filename) DO NOTHING');
    return;
  }
  const file = m[1];
  const hasGuard = /on\\s+conflict(?:\\s*\\(\\s*filename\\s*\\))?\\s+do\\s+nothing$/i.test(clean);
  if (file !== '001_init_tokokarsa.sql') {
    console.log('ERROR: Nama file harus 001_init_tokokarsa.sql');
    return;
  }
  const seen = new Set();
  for (let i = 1; i <= 2; i++) {
    if (!seen.has(file)) {
      seen.add(file);
      console.log('RUN' + i + ':INSERTED:' + file);
    } else if (hasGuard) {
      console.log('RUN' + i + ':SKIPPED:' + file);
    } else {
      console.log('ERROR: duplicate key value violates unique constraint schema_migrations_pkey');
      return;
    }
  }
  console.log('TOTAL_ROWS:' + seen.size);
}

runIdempotentInsert(sql);`,
          expectedOutput: [
            'RUN1:INSERTED:001_init_tokokarsa.sql',
            'RUN2:SKIPPED:001_init_tokokarsa.sql',
            'TOTAL_ROWS:1',
          ],
          hints: [
            'Nilai teks di SQL memakai kutip tunggal: `\'001_init_tokokarsa.sql\'`.',
            'Tambahkan `ON CONFLICT (filename) DO NOTHING` tepat sebelum titik koma.',
          ],
          solution: `const sql = \`
  INSERT INTO schema_migrations (filename)
  VALUES ('001_init_tokokarsa.sql')
  ON CONFLICT (filename) DO NOTHING;
\`;

function runIdempotentInsert(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^insert\\s+into\\s+schema_migrations\\s*\\(\\s*filename\\s*\\)\\s*values\\s*\\(\\s*'([^']+)'\\s*\\)(?:\\s+on\\s+conflict(?:\\s*\\(\\s*filename\\s*\\))?\\s+do\\s+nothing)?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Periksa format INSERT INTO schema_migrations (filename) VALUES (...) ON CONFLICT (filename) DO NOTHING');
    return;
  }
  const file = m[1];
  const hasGuard = /on\\s+conflict(?:\\s*\\(\\s*filename\\s*\\))?\\s+do\\s+nothing$/i.test(clean);
  if (file !== '001_init_tokokarsa.sql') {
    console.log('ERROR: Nama file harus 001_init_tokokarsa.sql');
    return;
  }
  const seen = new Set();
  for (let i = 1; i <= 2; i++) {
    if (!seen.has(file)) {
      seen.add(file);
      console.log('RUN' + i + ':INSERTED:' + file);
    } else if (hasGuard) {
      console.log('RUN' + i + ':SKIPPED:' + file);
    } else {
      console.log('ERROR: duplicate key value violates unique constraint schema_migrations_pkey');
      return;
    }
  }
  console.log('TOTAL_ROWS:' + seen.size);
}

runIdempotentInsert(sql);`,
        },
      ],
      pitfalls: [
        {
          title: 'Mengedit file migrasi 001 yang sudah pernah dijalankan',
          mistake: 'Mengubah isi file 001_core_schema.sql setelah database bersama sudah mencatatkan file tersebut di schema_migrations, sehingga komputer rekan setim berbeda struktur tabelnya.',
          industryFix: 'Anggap file migrasi yang sudah dijalankan bersifat terkunci (immutable); buat file baru bernomor urut berikutnya seperti 004_...sql.',
        },
        {
          title: 'Membuat file .sql lewat redirection > di PowerShell 5.1',
          mistake: 'Menjalankan perintah seperti echo "CREATE TABLE..." > 001_init.sql di Windows PowerShell 5.1 yang otomatis menyimpan teks berformat UTF-16 LE BOM.',
          industryFix: 'Selalu buat file migrasi .sql langsung lewat VS Code dengan indikator encoding UTF-8 di pojok kanan bawah.',
        },
      ],
    },
    {
      id: 'f15-m2',
      code: '15.2',
      title: 'CTE (WITH) & Window Function (ROW_NUMBER, RANK & Ranking Produk Terlaris)',
      summary:
        'Setelah ini kamu bisa merapikan query laporan bertingkat memakai CTE (WITH) serta membuat peringkat produk terlaris maupun per kategori dengan Window Function (ROW_NUMBER, RANK, PARTITION BY).',
      estimatedMinutes: 40,
      paragraphs: [
        'Semakin kaya laporan TokoKarsa, semakin panjang pula query SQL-mu. Jika kamu menumpuk subquery di dalam subquery, kode SQL cepat menjadi sulit dibaca. Di sinilah CTE (Common Table Expression) dengan kata kunci `WITH` sangat membantu: kamu memberi nama sementara pada langkah hitung pertama—misalnya `product_sales`—lalu memakai nama tabel sementara itu di query utama tepat di bawahnya.',
        'Ingat prinsip snapshot harga dari F14: saat menghitung omzet historis di dalam CTE `product_sales`, selalu kalikan `ti.qty * ti.unit_price` dari tabel `transaction_items`—bukan `p.price` dari tabel katalog `products`. Setelah total per produk dihitung rapi di CTE, query utama tinggal menggabungkannya dengan `products`, memfilter yang omzetnya mencapai batas tertentu, lalu mengurutkannya.',
        'Terkadang pemilik toko ingin menampilkan peringkat: "Siapa produk terlaris #1, #2, #3?" atau "Produk nomor #1 di setiap kategori apa?". Jika memakai `GROUP BY`, baris produk langsung menyusut dan menyatu. Sebaliknya, Window Function (ditandai klausa `OVER (...)`) menghitung peringkat atau total berjalan tanpa menghilangkan baris detail aslinya!',
        'Dua Window Function yang paling sering dipakai adalah `ROW_NUMBER()` dan `RANK()`. `ROW_NUMBER()` selalu memberi nomor urut unik berurutan (1, 2, 3, 4) meskipun dua produk punya nilai sama—jadi biasakan menambahkan pemecah seri (`ORDER BY total_qty DESC, sku ASC`). Sedangkan `RANK()` memberi nomor kembar untuk nilai yang seri lalu melompati angka berikutnya (1, 1, 3). Jika kamu menambahkan `PARTITION BY category_name` di dalam `OVER (...)`, peringkat akan diulang dari angka 1 untuk setiap kategori secara terpisah.',
        'Coba sendiri: kerjakan 3 latihan berjenjang di bawah ini—mulai dari merakit CTE omzet produk, memberi nomor urut unik `ROW_NUMBER()`, hingga membuat peringkat seri `RANK()` per kategori.',
      ],
      analogy:
        'CTE itu seperti kertas buram rapi yang kamu beri judul "Rekap Sementara" sebelum menulis laporan final. Window Function ibarat panitia lomba yang menempelkan stiker nomor juara di punggung tiap peserta tanpa menggabungkan semua peserta menjadi satu orang.',
      bullets: [
        'CTE (`WITH nama AS (...) SELECT ...`) memecah query laporan kompleks menjadi langkah-langkah yang terbaca dari atas ke bawah.',
        'Untuk laporan omzet historis selalu gunakan `qty * unit_price` dari `transaction_items`, bukan `products.price`.',
        'Window Function memakai kata kunci `OVER (...)` dan mempertahankan seluruh baris asli.',
        '`ROW_NUMBER()` menghasilkan nomor unik (1, 2, 3, 4); `RANK()` memberi angka sama pada nilai seri lalu melompat (1, 1, 3).',
        '`PARTITION BY kategori` mereset perhitungan peringkat dari 1 di setiap kelompok kategori.',
      ],
      table: {
        caption: 'Perbedaan ROW_NUMBER() vs RANK() pada Jumlah Terjual Seri',
        headers: ['SKU', 'total_qty', 'ROW_NUMBER()', 'RANK()'],
        rows: [
          ['TEH-01', '5', '1', '1'],
          ['KPI-01', '3', '2', '2'],
          ['ROT-01', '3', '3', '2'],
          ['SUS-01', '3', '4', '2'],
        ],
      },
      dissectedCode: {
        title: 'Bedah CTE product_sales & Window Function Ranking Per Kategori',
        language: 'sql',
        caption: 'Menggabungkan tabel sementara product_sales dengan RANK() dan PARTITION BY untuk laporan produk terlaris.',
        lines: [
          {
            code: 'WITH product_sales AS (\n  SELECT product_id,\n         SUM(qty * unit_price) AS total_revenue\n  FROM transaction_items\n  GROUP BY product_id\n)',
            syntaxFocus: 'CTE (WITH nama AS (...))',
            explanation: 'Membuat hasil antara bernama product_sales yang merangkum total omzet historis tiap produk memakai snapshot unit_price.',
            whyUsed: 'Membuat query utama lebih pendek, jelas, dan terhindar dari subquery bertumpuk.',
          },
          {
            code: 'SELECT c.name AS category_name,\n       p.sku,\n       ps.total_revenue,\n       RANK() OVER (\n         PARTITION BY c.name\n         ORDER BY ps.total_revenue DESC\n       ) AS category_rank',
            syntaxFocus: 'RANK() OVER (PARTITION BY ... ORDER BY ...)',
            explanation: 'Memberi peringkat produk di dalam masing-masing kategori berdasarkan omzet tertinggi; nilai seri mendapat peringkat sama.',
            whyUsed: 'GROUP BY tidak bisa memberi peringkat di dalam kelompok sekaligus menampilkan rincian SKU.',
          },
          {
            code: 'FROM product_sales ps\nINNER JOIN products p ON p.id = ps.product_id\nINNER JOIN categories c ON c.id = p.category_id\nORDER BY category_name ASC, category_rank ASC;',
            syntaxFocus: 'Penggabungan CTE ke Tabel Master',
            explanation: 'Menarik nama SKU dan kategori setelah agregasi omzet selesai di CTE.',
            whyUsed: 'Menjaga logika penjumlahan dan penyajian laporan terpisah secara bersih.',
          },
        ],
      },
      exercises: [
        {
          id: 'f15-m2-ex1',
          title: 'Rakit CTE product_sales untuk Omzet Produk >= 100.000',
          difficulty: 1,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` memakai CTE bernama `product_sales` yang menghitung `SUM(qty * unit_price) AS total_revenue` dari tabel `transaction_items` (`GROUP BY product_id`).\nLalu di query utama:\n- Gabungkan `product_sales ps` dengan `products p` (`p.id = ps.product_id`)\n- Ambil kolom `p.sku` dan `ps.total_revenue`\n- Filter `WHERE ps.total_revenue >= 100000`\n- Urutkan `ORDER BY ps.total_revenue DESC`\n\nAturan penilaian:\n- Wajib memakai `WITH product_sales AS (...)` dan snapshot `unit_price` (jangan pakai `p.price`).\n- Shorthand `JOIN`, perkalian terbalik `unit_price * qty`, urutan `ON` terbalik, dan tanpa alias `ps`/`p` yang tepat tetap diterima selama memakai alias `ps`/`p` sesuai pola.\nOutput per baris: `<sku>|<total_revenue>`.',
          starterCode: `const products = [
  { id: 1, sku: 'KPI-01' },
  { id: 2, sku: 'TEH-01' },
  { id: 3, sku: 'ROT-01' },
  { id: 4, sku: 'SUS-01' },
];
const transactionItems = [
  { product_id: 1, qty: 2, unit_price: 45000 },
  { product_id: 1, qty: 1, unit_price: 48000 },
  { product_id: 2, qty: 5, unit_price: 22000 },
  { product_id: 3, qty: 3, unit_price: 18000 },
  { product_id: 4, qty: 3, unit_price: 35000 },
];

// TODO: tulis CTE product_sales lalu tampilkan p.sku, ps.total_revenue dengan total_revenue >= 100000 urut DESC
const sql = \`

\`;

function runCteSales(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (!/^with\\s+product_sales\\s+as\\s*\\(/i.test(clean)) {
    console.log('ERROR: Wajib diawali WITH product_sales AS (...)');
    return;
  }
  if (/\\bp\\.price\\b/i.test(clean)) {
    console.log('ERROR: Gunakan snapshot unit_price, bukan p.price');
    return;
  }
  const hasSum = /sum\\s*\\(\\s*(?:(?:ti\\.)?qty\\s*\\*\\s*(?:ti\\.)?unit_price|(?:ti\\.)?unit_price\\s*\\*\\s*(?:ti\\.)?qty)\\s*\\)(?:\\s+as)?\\s+total_revenue/i.test(clean);
  const hasGroup = /from\\s+transaction_items(?:\\s+(?:as\\s+)?ti)?\\s+group\\s+by\\s+(?:ti\\.)?product_id/i.test(clean);
  const hasMainCols = /select\\s+p\\.sku\\s*,\\s*ps\\.total_revenue\\s+from\\s+/i.test(clean);
  const hasJoin = /(?:from\\s+product_sales\\s+(?:as\\s+)?ps\\s+(?:inner\\s+)?join\\s+products\\s+(?:as\\s+)?p|from\\s+products\\s+(?:as\\s+)?p\\s+(?:inner\\s+)?join\\s+product_sales\\s+(?:as\\s+)?ps)\\s+on\\s+(?:p\\.id\\s*=\\s*ps\\.product_id|ps\\.product_id\\s*=\\s*p\\.id)/i.test(clean);
  const hasWhere = /where\\s+ps\\.total_revenue\\s*>=\\s*100000/i.test(clean);
  const hasOrder = /order\\s+by\\s+ps\\.total_revenue\\s+desc$/i.test(clean);
  if (!hasSum || !hasGroup) {
    console.log('ERROR: Di dalam CTE hitung SUM(qty * unit_price) AS total_revenue FROM transaction_items GROUP BY product_id');
    return;
  }
  if (!hasMainCols || !hasJoin || !hasWhere || !hasOrder) {
    console.log('ERROR: Periksa SELECT p.sku, ps.total_revenue FROM product_sales ps INNER JOIN products p ON p.id = ps.product_id WHERE ps.total_revenue >= 100000 ORDER BY ps.total_revenue DESC');
    return;
  }
  const totals = new Map();
  for (const ti of transactionItems) {
    totals.set(ti.product_id, (totals.get(ti.product_id) || 0) + ti.qty * ti.unit_price);
  }
  const result = products
    .map((p) => ({ sku: p.sku, total_revenue: totals.get(p.id) || 0 }))
    .filter((r) => r.total_revenue >= 100000)
    .sort((a, b) => b.total_revenue - a.total_revenue);
  for (const row of result) {
    console.log(row.sku + '|' + row.total_revenue);
  }
}

runCteSales(sql);`,
          expectedOutput: ['KPI-01|138000', 'TEH-01|110000', 'SUS-01|105000'],
          hints: [
            'Bagian CTE: `WITH product_sales AS (SELECT product_id, SUM(qty * unit_price) AS total_revenue FROM transaction_items GROUP BY product_id)`',
            'Bagian utama: `SELECT p.sku, ps.total_revenue FROM product_sales ps INNER JOIN products p ON p.id = ps.product_id WHERE ps.total_revenue >= 100000 ORDER BY ps.total_revenue DESC;`',
          ],
          solution: `const products = [
  { id: 1, sku: 'KPI-01' },
  { id: 2, sku: 'TEH-01' },
  { id: 3, sku: 'ROT-01' },
  { id: 4, sku: 'SUS-01' },
];
const transactionItems = [
  { product_id: 1, qty: 2, unit_price: 45000 },
  { product_id: 1, qty: 1, unit_price: 48000 },
  { product_id: 2, qty: 5, unit_price: 22000 },
  { product_id: 3, qty: 3, unit_price: 18000 },
  { product_id: 4, qty: 3, unit_price: 35000 },
];

const sql = \`
  WITH product_sales AS (
    SELECT product_id, SUM(qty * unit_price) AS total_revenue
    FROM transaction_items
    GROUP BY product_id
  )
  SELECT p.sku, ps.total_revenue
  FROM product_sales ps
  INNER JOIN products p ON p.id = ps.product_id
  WHERE ps.total_revenue >= 100000
  ORDER BY ps.total_revenue DESC;
\`;

function runCteSales(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (!/^with\\s+product_sales\\s+as\\s*\\(/i.test(clean)) {
    console.log('ERROR: Wajib diawali WITH product_sales AS (...)');
    return;
  }
  if (/\\bp\\.price\\b/i.test(clean)) {
    console.log('ERROR: Gunakan snapshot unit_price, bukan p.price');
    return;
  }
  const hasSum = /sum\\s*\\(\\s*(?:(?:ti\\.)?qty\\s*\\*\\s*(?:ti\\.)?unit_price|(?:ti\\.)?unit_price\\s*\\*\\s*(?:ti\\.)?qty)\\s*\\)(?:\\s+as)?\\s+total_revenue/i.test(clean);
  const hasGroup = /from\\s+transaction_items(?:\\s+(?:as\\s+)?ti)?\\s+group\\s+by\\s+(?:ti\\.)?product_id/i.test(clean);
  const hasMainCols = /select\\s+p\\.sku\\s*,\\s*ps\\.total_revenue\\s+from\\s+/i.test(clean);
  const hasJoin = /(?:from\\s+product_sales\\s+(?:as\\s+)?ps\\s+(?:inner\\s+)?join\\s+products\\s+(?:as\\s+)?p|from\\s+products\\s+(?:as\\s+)?p\\s+(?:inner\\s+)?join\\s+product_sales\\s+(?:as\\s+)?ps)\\s+on\\s+(?:p\\.id\\s*=\\s*ps\\.product_id|ps\\.product_id\\s*=\\s*p\\.id)/i.test(clean);
  const hasWhere = /where\\s+ps\\.total_revenue\\s*>=\\s*100000/i.test(clean);
  const hasOrder = /order\\s+by\\s+ps\\.total_revenue\\s+desc$/i.test(clean);
  if (!hasSum || !hasGroup) {
    console.log('ERROR: Di dalam CTE hitung SUM(qty * unit_price) AS total_revenue FROM transaction_items GROUP BY product_id');
    return;
  }
  if (!hasMainCols || !hasJoin || !hasWhere || !hasOrder) {
    console.log('ERROR: Periksa SELECT p.sku, ps.total_revenue FROM product_sales ps INNER JOIN products p ON p.id = ps.product_id WHERE ps.total_revenue >= 100000 ORDER BY ps.total_revenue DESC');
    return;
  }
  const totals = new Map();
  for (const ti of transactionItems) {
    totals.set(ti.product_id, (totals.get(ti.product_id) || 0) + ti.qty * ti.unit_price);
  }
  const result = products
    .map((p) => ({ sku: p.sku, total_revenue: totals.get(p.id) || 0 }))
    .filter((r) => r.total_revenue >= 100000)
    .sort((a, b) => b.total_revenue - a.total_revenue);
  for (const row of result) {
    console.log(row.sku + '|' + row.total_revenue);
  }
}

runCteSales(sql);`,
        },
        {
          id: 'f15-m2-ex2',
          title: 'Ranking Produk Terlaris Unik Memakai ROW_NUMBER()',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Dari tabel ringkasan `product_summary` (kolom: `sku`, `name`, `total_qty`), isi variabel `sql` untuk mengambil:\n- `sku`, `name`, `total_qty`, dan kolom peringkat `ROW_NUMBER() OVER (ORDER BY total_qty DESC, sku ASC) AS sales_rank`\n\nOutput per baris harus berformat `<sales_rank>|<sku>|<total_qty>` (perhatikan 3 produk sama-sama terjual 3 unit tetap dapat nomor urut unik 2, 3, 4 urut abjad SKU).',
          starterCode: `const productSummary = [
  { sku: 'TEH-01', name: 'Teh Hijau 100g', total_qty: 5 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', total_qty: 3 },
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', total_qty: 3 },
  { sku: 'ROT-01', name: 'Roti Gandum', total_qty: 3 },
];

// TODO: tulis SELECT sku, name, total_qty, ROW_NUMBER() OVER (ORDER BY total_qty DESC, sku ASC) AS sales_rank FROM product_summary;
const sql = \`

\`;

function runRowNumber(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^select\\s+sku\\s*,\\s*name\\s*,\\s*total_qty\\s*,\\s*row_number\\s*\\(\\s*\\)\\s+over\\s*\\(\\s*order\\s+by\\s+total_qty\\s+desc\\s*,\\s*sku(?:\\s+asc)?\\s*\\)(?:\\s+as)?\\s+sales_rank\\s+from\\s+product_summary(?:\\s+order\\s+by\\s+sales_rank(?:\\s+asc)?)?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Gunakan ROW_NUMBER() OVER (ORDER BY total_qty DESC, sku ASC) AS sales_rank FROM product_summary');
    return;
  }
  const sorted = productSummary.slice().sort((a, b) => {
    if (b.total_qty !== a.total_qty) return b.total_qty - a.total_qty;
    return a.sku.localeCompare(b.sku);
  });
  sorted.forEach((row, idx) => {
    console.log((idx + 1) + '|' + row.sku + '|' + row.total_qty);
  });
}

runRowNumber(sql);`,
          expectedOutput: [
            '1|TEH-01|5',
            '2|KPI-01|3',
            '3|ROT-01|3',
            '4|SUS-01|3',
          ],
          hints: [
            'Window function selalu berpasangan dengan klausa `OVER (...)`.',
            'Tulis pemecah seri `sku ASC` setelah `total_qty DESC` agar urutan nomor seri stabil.',
          ],
          solution: `const productSummary = [
  { sku: 'TEH-01', name: 'Teh Hijau 100g', total_qty: 5 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', total_qty: 3 },
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', total_qty: 3 },
  { sku: 'ROT-01', name: 'Roti Gandum', total_qty: 3 },
];

const sql = \`
  SELECT sku, name, total_qty,
         ROW_NUMBER() OVER (ORDER BY total_qty DESC, sku ASC) AS sales_rank
  FROM product_summary;
\`;

function runRowNumber(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^select\\s+sku\\s*,\\s*name\\s*,\\s*total_qty\\s*,\\s*row_number\\s*\\(\\s*\\)\\s+over\\s*\\(\\s*order\\s+by\\s+total_qty\\s+desc\\s*,\\s*sku(?:\\s+asc)?\\s*\\)(?:\\s+as)?\\s+sales_rank\\s+from\\s+product_summary(?:\\s+order\\s+by\\s+sales_rank(?:\\s+asc)?)?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Gunakan ROW_NUMBER() OVER (ORDER BY total_qty DESC, sku ASC) AS sales_rank FROM product_summary');
    return;
  }
  const sorted = productSummary.slice().sort((a, b) => {
    if (b.total_qty !== a.total_qty) return b.total_qty - a.total_qty;
    return a.sku.localeCompare(b.sku);
  });
  sorted.forEach((row, idx) => {
    console.log((idx + 1) + '|' + row.sku + '|' + row.total_qty);
  });
}

runRowNumber(sql);`,
        },
        {
          id: 'f15-m2-ex3',
          title: 'Ranking Seri Per Kategori Memakai RANK() & PARTITION BY',
          difficulty: 3,
          language: 'javascript',
          instruction:
            'Dari tabel `category_product_sales` (kolom: `category_name`, `sku`, `total_revenue`), isi variabel `sql` untuk menampilkan:\n- `category_name`, `sku`, `total_revenue`, dan `RANK() OVER (PARTITION BY category_name ORDER BY total_revenue DESC) AS category_rank`\n\nPerhatikan dua produk Minuman sama-sama beromzet `105000` sehingga keduanya dapat `RANK() = 1`, dan produk berikutnya melompat ke `3`!\nOutput per baris: `<category_name>|<sku>|<category_rank>`.',
          starterCode: `const rows = [
  { category_name: 'Minuman', sku: 'KPI-01', total_revenue: 105000 },
  { category_name: 'Minuman', sku: 'TEH-01', total_revenue: 105000 },
  { category_name: 'Minuman', sku: 'SUS-01', total_revenue: 70000 },
  { category_name: 'Makanan', sku: 'ROT-01', total_revenue: 54000 },
];

// TODO: tulis SELECT category_name, sku, total_revenue, RANK() OVER (PARTITION BY category_name ORDER BY total_revenue DESC) AS category_rank FROM category_product_sales;
const sql = \`

\`;

function runRankPartition(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^select\\s+category_name\\s*,\\s*sku\\s*,\\s*total_revenue\\s*,\\s*rank\\s*\\(\\s*\\)\\s+over\\s*\\(\\s*partition\\s+by\\s+category_name\\s+order\\s+by\\s+total_revenue\\s+desc\\s*\\)(?:\\s+as)?\\s+category_rank\\s+from\\s+category_product_sales(?:\\s+order\\s+by\\s+category_name(?:\\s+asc)?\\s*,\\s*category_rank(?:\\s+asc)?)?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Gunakan RANK() OVER (PARTITION BY category_name ORDER BY total_revenue DESC) AS category_rank FROM category_product_sales');
    return;
  }
  const byCat = new Map();
  for (const r of rows) {
    if (!byCat.has(r.category_name)) byCat.set(r.category_name, []);
    byCat.get(r.category_name).push(r);
  }
  const catNames = Array.from(byCat.keys()).sort();
  for (const cat of catNames) {
    const list = byCat.get(cat).slice().sort((a, b) => b.total_revenue - a.total_revenue || a.sku.localeCompare(b.sku));
    let lastRev = null;
    let lastRank = 0;
    list.forEach((item, idx) => {
      const rank = item.total_revenue === lastRev ? lastRank : idx + 1;
      lastRev = item.total_revenue;
      lastRank = rank;
      console.log(cat + '|' + item.sku + '|' + rank);
    });
  }
}

runRankPartition(sql);`,
          expectedOutput: [
            'Makanan|ROT-01|1',
            'Minuman|KPI-01|1',
            'Minuman|TEH-01|1',
            'Minuman|SUS-01|3',
          ],
          hints: [
            'Gunakan `RANK()` (bukan `ROW_NUMBER()`) agar omzet kembar `105000` sama-sama mendapat peringkat `1`.',
            'Masukkan `PARTITION BY category_name` sebelum `ORDER BY total_revenue DESC` di dalam `OVER (...)`.',
          ],
          solution: `const rows = [
  { category_name: 'Minuman', sku: 'KPI-01', total_revenue: 105000 },
  { category_name: 'Minuman', sku: 'TEH-01', total_revenue: 105000 },
  { category_name: 'Minuman', sku: 'SUS-01', total_revenue: 70000 },
  { category_name: 'Makanan', sku: 'ROT-01', total_revenue: 54000 },
];

const sql = \`
  SELECT category_name, sku, total_revenue,
         RANK() OVER (PARTITION BY category_name ORDER BY total_revenue DESC) AS category_rank
  FROM category_product_sales;
\`;

function runRankPartition(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^select\\s+category_name\\s*,\\s*sku\\s*,\\s*total_revenue\\s*,\\s*rank\\s*\\(\\s*\\)\\s+over\\s*\\(\\s*partition\\s+by\\s+category_name\\s+order\\s+by\\s+total_revenue\\s+desc\\s*\\)(?:\\s+as)?\\s+category_rank\\s+from\\s+category_product_sales(?:\\s+order\\s+by\\s+category_name(?:\\s+asc)?\\s*,\\s*category_rank(?:\\s+asc)?)?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Gunakan RANK() OVER (PARTITION BY category_name ORDER BY total_revenue DESC) AS category_rank FROM category_product_sales');
    return;
  }
  const byCat = new Map();
  for (const r of rows) {
    if (!byCat.has(r.category_name)) byCat.set(r.category_name, []);
    byCat.get(r.category_name).push(r);
  }
  const catNames = Array.from(byCat.keys()).sort();
  for (const cat of catNames) {
    const list = byCat.get(cat).slice().sort((a, b) => b.total_revenue - a.total_revenue || a.sku.localeCompare(b.sku));
    let lastRev = null;
    let lastRank = 0;
    list.forEach((item, idx) => {
      const rank = item.total_revenue === lastRev ? lastRank : idx + 1;
      lastRev = item.total_revenue;
      lastRank = rank;
      console.log(cat + '|' + item.sku + '|' + rank);
    });
  }
}

runRankPartition(sql);`,
        },
      ],
      pitfalls: [
        {
          title: 'Mengira ROW_NUMBER() dan RANK() selalu memberi hasil identik',
          mistake: 'Menggunakan ROW_NUMBER() saat laporan menuntut peringkat kembar untuk produk dengan omzet sama persis.',
          industryFix: 'Gunakan RANK() bila nilai seri harus berbagi peringkat (1, 1, 3), dan ROW_NUMBER() bila kamu wajib butuh nomor urut unik dengan pemecah seri.',
        },
        {
          title: 'Memakai products.price di dalam CTE laporan omzet masa lalu',
          mistake: 'Mengalikan ti.qty * p.price sehingga kenaikan harga katalog hari ini mengubah angka omzet bulan lalu.',
          industryFix: 'Selalu hitung omzet historis memakai snapshot ti.unit_price dari tabel transaction_items.',
        },
      ],
    },
    {
      id: 'f15-m3',
      code: '15.3',
      title: 'VIEW, UPSERT (ON CONFLICT) & TRIGGER Audit Stok Otomatis',
      summary:
        'Setelah ini kamu bisa membungkus query laporan ke dalam VIEW, menyinkronkan data produk lewat UPSERT (ON CONFLICT ... DO UPDATE dengan EXCLUDED), dan memasang TRIGGER PostgreSQL yang otomatis mencatat perubahan stok ke tabel stock_audit_logs.',
      estimatedMinutes: 40,
      paragraphs: [
        'Bayangkan setiap hari kamu mengetik ulang filter `WHERE deleted_at IS NULL` saat membaca produk aktif. Jika suatu saat satu laporan lupa menambahkan filter itu, produk arsip `OLD-01` ikut muncul! Dengan `VIEW` (`CREATE OR REPLACE VIEW v_active_products AS ...`), kamu menyimpan query `SELECT` tersebut sebagai "tabel virtual" yang bisa langsung dibaca dengan `SELECT sku, name, price FROM v_active_products;`. VIEW tidak menggandakan data di disk—ia selalu menampilkan data terbaru dari tabel aslinya.',
        'Saat menerima daftar restock dari pemasok, kita sering menghadapi dua kemungkinan sekaligus: barang dengan `sku` itu **belum ada** (harus ditambah dengan `INSERT`), atau **sudah ada** (harganya diperbarui dan stoknya ditambah dengan `UPDATE`). Di PostgreSQL keduanya disatukan menjadi **UPSERT** memakai `INSERT ... ON CONFLICT (sku) DO UPDATE SET ...`. Kata kunci `EXCLUDED` merujuk pada nilai baru yang tadi gagal masuk akibat bentrok `sku`, sehingga `stock = products.stock + EXCLUDED.stock` akan menambahkan stok baru ke stok lama secara presisi.',
        'Sekarang bayangkan stok fisik `KPI-01` di gudang mendadak berkurang 5 bungkus tanpa tahu siapa yang mengubahnya. Untuk menjamin setiap perubahan stok selalu tercatat—meski diubah lewat `psql`, DBeaver, atau skrip impor—kita memasang **TRIGGER** di database! Trigger bekerja dalam 2 bagian: (1) fungsi PL/pgSQL (`RETURNS TRIGGER`) yang berisi kode pencatatan ke tabel `stock_audit_logs` memakai variabel bawaan `OLD.stock` (nilai lama) dan `NEW.stock` (nilai baru), serta (2) perintah `CREATE TRIGGER ... AFTER UPDATE OF stock ON products FOR EACH ROW EXECUTE FUNCTION log_stock_change();`.',
        'Perhatikan penggunaan tanda `$$ ... $$` pada fungsi PL/pgSQL: itu disebut *dollar-quoting* bawaan PostgreSQL untuk membungkus blok kode fungsi agar kamu tidak repot menggandakan tanda kutip tunggal di dalamnya. Ini fitur murni SQL/PL/pgSQL—bukan parameter kode eksternal.',
        'Coba sendiri: kerjakan 3 latihan di bawah ini untuk membuat `VIEW v_active_products`, menulis `UPSERT` restock `KPI-01`, dan memasang `TRIGGER` audit stok pada tabel `products`.',
      ],
      analogy:
        'VIEW seperti jendela display yang sudah disaring hanya menampilkan barang yang masih dijual. UPSERT seperti aturan meja penerimaan barang: "kalau kodenya belum terdaftar buat kartu baru; kalau sudah ada tambahkan jumlah stok ke kartu lama". TRIGGER seperti alarm buku tamu otomatis yang langsung mencatat stok lama dan baru tiap kali angka di rak berubah.',
      bullets: [
        '`VIEW` menyimpan definisi query `SELECT` agar tidak perlu mengetik ulang filter berulang seperti `WHERE deleted_at IS NULL`.',
        '`UPSERT` memakai `ON CONFLICT (kolom_unik) DO UPDATE SET ...` dan kata kunci `EXCLUDED.kolom` untuk membaca data baru yang bertabrakan.',
        'Gunakan `products.stock + EXCLUDED.stock` untuk menambah stok saat restock, bukan menimpa stok lama begitu saja.',
        '`TRIGGER` audit stok membutuhkan tabel `stock_audit_logs`, fungsi `RETURNS TRIGGER` (memakai `OLD` & `NEW`), dan `CREATE TRIGGER ... FOR EACH ROW`.',
        'Tulis `AFTER UPDATE OF stock ON products` agar trigger hanya aktif ketika kolom `stock` berubah.',
      ],
      table: {
        caption: 'Ringkasan 3 Fitur Otomasi PostgreSQL (15.3)',
        headers: ['Fitur', 'Kapan Dipakai', 'Kata Kunci Utama'],
        rows: [
          ['VIEW', 'Menyederhanakan query laporan & filter arsip berulang', 'CREATE OR REPLACE VIEW ... AS SELECT ...'],
          ['UPSERT', 'Impor / restock barang (baru = tambah, lama = perbarui)', 'ON CONFLICT (sku) DO UPDATE SET ... EXCLUDED.'],
          ['TRIGGER', 'Jejak audit otomatis tiap kali stok berubah', 'RETURNS TRIGGER, OLD/NEW, FOR EACH ROW'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Fungsi PL/pgSQL & Trigger Audit Stok pada Tabel products',
        language: 'sql',
        caption: 'Setiap perubahan nilai kolom stock di products otomatis menulis 1 baris histori ke stock_audit_logs.',
        lines: [
          {
            code: 'CREATE TABLE IF NOT EXISTS stock_audit_logs (\n  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,\n  old_stock INTEGER NOT NULL,\n  new_stock INTEGER NOT NULL,\n  delta_stock INTEGER NOT NULL,\n  reason TEXT NOT NULL DEFAULT \'UPDATE\',\n  changed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()\n);',
            syntaxFocus: 'Tabel Histori stock_audit_logs',
            explanation: 'Menyimpan referensi produk, stok sebelum berubah, stok sesudah berubah, selisihnya, alasan, dan waktu perubahan (TIMESTAMPTZ).',
            whyUsed: 'Memberikan jejak audit permanen saat melakukan stok opname bulanan.',
          },
          {
            code: 'CREATE OR REPLACE FUNCTION log_stock_change()\nRETURNS TRIGGER AS $$\nBEGIN\n  IF NEW.stock IS DISTINCT FROM OLD.stock THEN\n    INSERT INTO stock_audit_logs (product_id, old_stock, new_stock, delta_stock)\n    VALUES (NEW.id, OLD.stock, NEW.stock, NEW.stock - OLD.stock);\n  END IF;\n  RETURN NEW;\nEND;\n$$ LANGUAGE plpgsql;',
            syntaxFocus: 'RETURNS TRIGGER + Dollar-Quoting ($$)',
            explanation: 'Memeriksa apakah stok benar-benar berubah, lalu mencatat OLD.stock, NEW.stock, dan selisihnya ke stock_audit_logs.',
            whyUsed: 'Memakai IS DISTINCT FROM menghindari catatan kosong saat hanya nama produk yang berubah.',
          },
          {
            code: 'CREATE TRIGGER trg_audit_product_stock\nAFTER UPDATE OF stock ON products\nFOR EACH ROW\nEXECUTE FUNCTION log_stock_change();',
            syntaxFocus: 'CREATE TRIGGER ... FOR EACH ROW',
            explanation: 'Memanggil fungsi log_stock_change() satu kali untuk setiap baris produk yang stoknya diperbarui.',
            whyUsed: 'Audit berjalan otomatis langsung di mesin PostgreSQL tanpa bisa terlupa.',
          },
        ],
      },
      exercises: [
        {
          id: 'f15-m3-ex1',
          title: 'Buat VIEW v_active_products (Hanya Produk Aktif)',
          difficulty: 1,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` untuk membuat view `v_active_products` (`CREATE OR REPLACE VIEW` atau `CREATE VIEW`) yang memilih kolom eksplisit `sku`, `name`, `price`, `stock` dari tabel `products` dengan syarat `WHERE deleted_at IS NULL`.\n- Jangan gunakan `SELECT *`.\n- Jangan gunakan `deleted_at = NULL`.\nOutput per baris yang diharapkan: `<sku>|<name>|<stock>` (produk arsip `OLD-01` otomatis tersaring).',
          starterCode: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 48000, stock: 12, deleted_at: null },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, stock: 20, deleted_at: null },
  { sku: 'OLD-01', name: 'Biskuit Musiman', price: 12000, stock: 0, deleted_at: '2026-12-01T02:00:00Z' },
];

// TODO: buat VIEW v_active_products berisi sku, name, price, stock dari products WHERE deleted_at IS NULL
const sql = \`

\`;

function runCreateView(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (/select\\s+\\*/i.test(clean)) {
    console.log('ERROR: Jangan gunakan SELECT * di dalam VIEW');
    return;
  }
  if (/deleted_at\\s*=\\s*null/i.test(clean)) {
    console.log('ERROR: Gunakan IS NULL, bukan = NULL');
    return;
  }
  const m = /^create(?:\\s+or\\s+replace)?\\s+view\\s+v_active_products\\s+as\\s+select\\s+sku\\s*,\\s*name\\s*,\\s*price\\s*,\\s*stock\\s+from\\s+products\\s+where\\s+deleted_at\\s+is\\s+null$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Periksa CREATE OR REPLACE VIEW v_active_products AS SELECT sku, name, price, stock FROM products WHERE deleted_at IS NULL;');
    return;
  }
  for (const p of products.filter((row) => row.deleted_at === null)) {
    console.log(p.sku + '|' + p.name + '|' + p.stock);
  }
}

runCreateView(sql);`,
          expectedOutput: [
            'KPI-01|Kopi Arabika 250g|12',
            'TEH-01|Teh Hijau 100g|20',
          ],
          hints: [
            'Pola: `CREATE OR REPLACE VIEW v_active_products AS SELECT ... FROM products WHERE ...;`',
            'Sebutkan 4 kolom eksplisit: `sku, name, price, stock` dan saring `deleted_at IS NULL`.',
          ],
          solution: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 48000, stock: 12, deleted_at: null },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, stock: 20, deleted_at: null },
  { sku: 'OLD-01', name: 'Biskuit Musiman', price: 12000, stock: 0, deleted_at: '2026-12-01T02:00:00Z' },
];

const sql = \`
  CREATE OR REPLACE VIEW v_active_products AS
  SELECT sku, name, price, stock
  FROM products
  WHERE deleted_at IS NULL;
\`;

function runCreateView(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (/select\\s+\\*/i.test(clean)) {
    console.log('ERROR: Jangan gunakan SELECT * di dalam VIEW');
    return;
  }
  if (/deleted_at\\s*=\\s*null/i.test(clean)) {
    console.log('ERROR: Gunakan IS NULL, bukan = NULL');
    return;
  }
  const m = /^create(?:\\s+or\\s+replace)?\\s+view\\s+v_active_products\\s+as\\s+select\\s+sku\\s*,\\s*name\\s*,\\s*price\\s*,\\s*stock\\s+from\\s+products\\s+where\\s+deleted_at\\s+is\\s+null$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Periksa CREATE OR REPLACE VIEW v_active_products AS SELECT sku, name, price, stock FROM products WHERE deleted_at IS NULL;');
    return;
  }
  for (const p of products.filter((row) => row.deleted_at === null)) {
    console.log(p.sku + '|' + p.name + '|' + p.stock);
  }
}

runCreateView(sql);`,
        },
        {
          id: 'f15-m3-ex2',
          title: 'UPSERT Restock Produk KPI-01 Memakai EXCLUDED',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` untuk melakukan `UPSERT` ke tabel `products` (`sku`, `name`, `price`, `stock`) dengan nilai `(\'KPI-01\', \'Kopi Arabika 250g\', 50000, 5)`.\nJika `sku` sudah ada (`ON CONFLICT (sku) DO UPDATE`), perbarui:\n- `price = EXCLUDED.price`\n- `stock = products.stock + EXCLUDED.stock`\n\nOutput yang diharapkan (stok awal `KPI-01` = `12`, harga awal = `48000`):\n- `UPDATED:KPI-01|50000|17`\n- `INSERTED:MDU-01|30000|6`',
          starterCode: `const table = new Map([
  ['KPI-01', { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 48000, stock: 12 }],
]);

// TODO: tulis INSERT INTO products ... ON CONFLICT (sku) DO UPDATE SET price = EXCLUDED.price, stock = products.stock + EXCLUDED.stock;
const sql = \`

\`;

function runUpsert(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const hasInsert = /^insert\\s+into\\s+products\\s*\\(\\s*sku\\s*,\\s*name\\s*,\\s*price\\s*,\\s*stock\\s*\\)\\s*values\\s*\\(\\s*'KPI-01'\\s*,\\s*'Kopi Arabika 250g'\\s*,\\s*50000\\s*,\\s*5\\s*\\)/i.test(clean);
  const hasConflict = /on\\s+conflict\\s*\\(\\s*sku\\s*\\)\\s*do\\s+update\\s+set\\s+/i.test(clean);
  const hasPrice = /price\\s*=\\s*excluded\\.price/i.test(clean);
  const hasStock = /stock\\s*=\\s*(products\\.stock\\s*\\+\\s*excluded\\.stock|excluded\\.stock\\s*\\+\\s*products\\.stock)/i.test(clean);
  if (!hasInsert) {
    console.log('ERROR: Periksa bagian INSERT INTO products (sku, name, price, stock) VALUES (...)');
    return;
  }
  if (!hasConflict || !hasPrice || !hasStock) {
    console.log('ERROR: Wajib pakai ON CONFLICT (sku) DO UPDATE SET price = EXCLUDED.price, stock = products.stock + EXCLUDED.stock');
    return;
  }
  const incoming = [
    { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 50000, stock: 5 },
    { sku: 'MDU-01', name: 'Madu Hutan 250ml', price: 30000, stock: 6 },
  ];
  for (const row of incoming) {
    if (table.has(row.sku)) {
      const old = table.get(row.sku);
      const next = { ...old, price: row.price, stock: old.stock + row.stock };
      table.set(row.sku, next);
      console.log('UPDATED:' + next.sku + '|' + next.price + '|' + next.stock);
    } else {
      table.set(row.sku, row);
      console.log('INSERTED:' + row.sku + '|' + row.price + '|' + row.stock);
    }
  }
}

runUpsert(sql);`,
          expectedOutput: [
            'UPDATED:KPI-01|50000|17',
            'INSERTED:MDU-01|30000|6',
          ],
          hints: [
            'Gunakan `EXCLUDED.price` dan `EXCLUDED.stock` untuk merujuk nilai baru yang dikirim.',
            'Tambahkan stok lama dengan stok masuk: `stock = products.stock + EXCLUDED.stock`.',
          ],
          solution: `const table = new Map([
  ['KPI-01', { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 48000, stock: 12 }],
]);

const sql = \`
  INSERT INTO products (sku, name, price, stock)
  VALUES ('KPI-01', 'Kopi Arabika 250g', 50000, 5)
  ON CONFLICT (sku) DO UPDATE
  SET price = EXCLUDED.price,
      stock = products.stock + EXCLUDED.stock;
\`;

function runUpsert(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const hasInsert = /^insert\\s+into\\s+products\\s*\\(\\s*sku\\s*,\\s*name\\s*,\\s*price\\s*,\\s*stock\\s*\\)\\s*values\\s*\\(\\s*'KPI-01'\\s*,\\s*'Kopi Arabika 250g'\\s*,\\s*50000\\s*,\\s*5\\s*\\)/i.test(clean);
  const hasConflict = /on\\s+conflict\\s*\\(\\s*sku\\s*\\)\\s*do\\s+update\\s+set\\s+/i.test(clean);
  const hasPrice = /price\\s*=\\s*excluded\\.price/i.test(clean);
  const hasStock = /stock\\s*=\\s*(products\\.stock\\s*\\+\\s*excluded\\.stock|excluded\\.stock\\s*\\+\\s*products\\.stock)/i.test(clean);
  if (!hasInsert) {
    console.log('ERROR: Periksa bagian INSERT INTO products (sku, name, price, stock) VALUES (...)');
    return;
  }
  if (!hasConflict || !hasPrice || !hasStock) {
    console.log('ERROR: Wajib pakai ON CONFLICT (sku) DO UPDATE SET price = EXCLUDED.price, stock = products.stock + EXCLUDED.stock');
    return;
  }
  const incoming = [
    { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 50000, stock: 5 },
    { sku: 'MDU-01', name: 'Madu Hutan 250ml', price: 30000, stock: 6 },
  ];
  for (const row of incoming) {
    if (table.has(row.sku)) {
      const old = table.get(row.sku);
      const next = { ...old, price: row.price, stock: old.stock + row.stock };
      table.set(row.sku, next);
      console.log('UPDATED:' + next.sku + '|' + next.price + '|' + next.stock);
    } else {
      table.set(row.sku, row);
      console.log('INSERTED:' + row.sku + '|' + row.price + '|' + row.stock);
    }
  }
}

runUpsert(sql);`,
        },
        {
          id: 'f15-m3-ex3',
          title: 'Pasang TRIGGER Audit Stok pada Tabel products',
          difficulty: 3,
          language: 'javascript',
          instruction:
            'Anggap fungsi `log_stock_change()` sudah dibuat. Isi variabel `sql` dengan perintah `CREATE TRIGGER` bernama `trg_audit_product_stock` yang:\n- Berjalan `AFTER UPDATE OF stock ON products` (juga menerima `AFTER UPDATE ON products`)\n- Berlaku `FOR EACH ROW`\n- Menjalankan `EXECUTE FUNCTION log_stock_change();` (juga menerima `EXECUTE PROCEDURE log_stock_change();`)\n\nOutput yang diharapkan: `TRIGGER_OK:trg_audit_product_stock->log_stock_change`.',
          starterCode: `// TODO: buat trigger trg_audit_product_stock AFTER UPDATE OF stock ON products FOR EACH ROW EXECUTE FUNCTION log_stock_change();
const sql = \`

\`;

function checkTrigger(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^create(?:\\s+or\\s+replace)?\\s+trigger\\s+trg_audit_product_stock\\s+after\\s+update(?:\\s+of\\s+stock)?\\s+on\\s+products\\s+for\\s+each\\s+row\\s+execute\\s+(?:function|procedure)\\s+log_stock_change\\s*\\(\\s*\\)$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Periksa CREATE TRIGGER trg_audit_product_stock AFTER UPDATE OF stock ON products FOR EACH ROW EXECUTE FUNCTION log_stock_change();');
    return;
  }
  console.log('TRIGGER_OK:trg_audit_product_stock->log_stock_change');
}

checkTrigger(sql);`,
          expectedOutput: ['TRIGGER_OK:trg_audit_product_stock->log_stock_change'],
          hints: [
            'Pastikan waktu pemicu adalah `AFTER UPDATE`, bukan `BEFORE DELETE`.',
            'Wajib mencantumkan `FOR EACH ROW` agar setiap produk yang berubah stoknya tercatat satu per satu.',
          ],
          solution: `const sql = \`
  CREATE TRIGGER trg_audit_product_stock
  AFTER UPDATE OF stock ON products
  FOR EACH ROW
  EXECUTE FUNCTION log_stock_change();
\`;

function checkTrigger(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^create(?:\\s+or\\s+replace)?\\s+trigger\\s+trg_audit_product_stock\\s+after\\s+update(?:\\s+of\\s+stock)?\\s+on\\s+products\\s+for\\s+each\\s+row\\s+execute\\s+(?:function|procedure)\\s+log_stock_change\\s*\\(\\s*\\)$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Periksa CREATE TRIGGER trg_audit_product_stock AFTER UPDATE OF stock ON products FOR EACH ROW EXECUTE FUNCTION log_stock_change();');
    return;
  }
  console.log('TRIGGER_OK:trg_audit_product_stock->log_stock_change');
}

checkTrigger(sql);`,
        },
      ],
      pitfalls: [
        {
          title: 'Menimpa stok lama saat UPSERT restock',
          mistake: 'Menulis stock = EXCLUDED.stock ketika barang datang 5 unit, sehingga stok lama 12 malah hilang dan terganti menjadi 5.',
          industryFix: 'Gunakan penjumlahan stock = products.stock + EXCLUDED.stock agar saldo stok bertambah menjadi 17.',
        },
        {
          title: 'Menulis trigger audit tanpa syarat perubahan stok',
          mistake: 'Tidak memakai IF NEW.stock IS DISTINCT FROM OLD.stock di dalam fungsi trigger sehingga edit nama produk pun menambah baris log stok yang tidak berubah.',
          industryFix: 'Selalu gunakan AFTER UPDATE OF stock dan cek IS DISTINCT FROM agar stock_audit_logs hanya berisi perubahan nyata.',
        },
      ],
    },
    {
      id: 'f15-m4',
      code: '15.4',
      title: 'Pencarian Produk: ILIKE, pg_trgm (Trigram) & Full-Text Search',
      summary:
        'Setelah ini kamu bisa memilih metode pencarian produk yang tepat di PostgreSQL: ILIKE untuk pola sederhana, ekstensi pg_trgm dengan index GIN untuk toleransi salah ketik, dan Full-Text Search (tsvector/tsquery) untuk pencarian berbasis kata.',
      estimatedMinutes: 40,
      paragraphs: [
        'Di F14 kamu sudah memakai `WHERE name ILIKE \'%kopi%\'` untuk mencari nama produk tanpa peduli huruf besar/kecil. Untuk toko kecil berisi puluhan barang, `ILIKE` sudah sangat nyaman. Namun begitu katalog membesar hingga puluhan ribu produk, pencarian berawalan `%` (`\'%kopi%\'`) tidak bisa memakai index B-Tree biasa sehingga database harus membaca seluruh tabel dari awal sampai akhir.',
        'Kelemahan kedua `ILIKE` adalah tidak tahan salah ketik (*typo*): kalau kasir terburu-buru mengetik `kopy`, hasil `ILIKE \'%kopy%\'` akan kosong! Di PostgreSQL, solusi bawaannya adalah ekstensi **pg_trgm** (`CREATE EXTENSION IF NOT EXISTS pg_trgm;`). Ekstensi ini memecah teks menjadi potongan 3 huruf (*trigram*). Perhatikan beda dua fungsinya di PostgreSQL 16 nyata: `similarity(name, \'kopy\')` membandingkan **seluruh kalimat**, sehingga `similarity(\'Kopi Arabika 250g\', \'kopy\')` hanya bernilai `3/20 = 0.15` (jika difilter `>= 0.3` hasilnya 0 baris!). Untuk mencari **1 kata salah ketik di dalam nama produk panjang**, gunakan **`word_similarity(\'kopy\', name)`** (kata cari dulu, lalu nama kolom) yang mencocokkan ke kata terdekat (`\'Kopi\'`) dengan skor `3/7 ≈ 0.43 >= 0.3`. Sementara untuk frasa lebih lengkap seperti `\'kopy arabika\'`, `similarity(name, \'kopy arabika\')` bernilai `11/20 = 0.55`.',
        'Hal teknis penting agar pencarian cepat pada puluhan ribu produk: menulis `WHERE similarity(...) >= 0.3` atau `WHERE word_similarity(...) >= 0.3` secara mentah **TIDAK otomatis memakai index `GIN (name gin_trgm_ops)`**. Index `GIN` baru terpakai ketika kamu memakai operator **`%`** (contoh: `WHERE name % \'kopy arabika\'`, ambang default `0.3`), operator **`<%`** (contoh: `WHERE \'kopy\' <% name` setelah menyesuaikan `pg_trgm.word_similarity_threshold`), atau `ILIKE \'%...%\'`.',
        'Untuk pencarian berbasis kalimat/kata—misalnya `"kopi arabika"` meski urutannya dibalik menjadi `"arabika kopi"`—PostgreSQL menyediakan **Full-Text Search (FTS)** bawaan tanpa butuh server pencarian terpisah. Konfigurasi `\'indonesian\'` sudah bawaan sejak **PostgreSQL 12+** (melakukan *stemming* imbuhan kata secara mekanis), sedangkan `\'simple\'` dipakai bila kamu ingin pencocokan kata persis tanpa *stemming*. `to_tsvector(\'indonesian\', name)` mengubah nama produk menjadi kumpulan kata dasar berposisi, `plainto_tsquery(\'indonesian\', \'kopi arabika\')` mengubah teks ketikan pengguna menjadi query kata yang aman, dan operator `@@` memeriksa apakah keduanya cocok.',
        'Aturan praktis memilihnya: gunakan `ILIKE` saat jumlah data kecil dan kata tepat; gunakan `pg_trgm` + `word_similarity()` / operator `%` dan `<%` dengan index `GIN` saat butuh toleransi salah ketik atau pencarian substring `%...%` yang cepat; gunakan Full-Text Search (`to_tsvector` + `plainto_tsquery` + `@@`) saat pengguna mengetik beberapa kata dalam urutan bebas.',
        'Coba sendiri: kerjakan 3 latihan di bawah ini untuk membuat index `GIN` trigram, mencari produk tahan salah ketik `kopy` dengan `word_similarity()`, dan menulis pencarian Full-Text Search dengan operator `@@`.',
      ],
      analogy:
        'ILIKE ibarat Ctrl+F biasa yang harus sama persis ejaannya. pg_trgm seperti teman yang tetap paham maksudmu walau salah satu huruf ("kopy" tetap dikenali sebagai "Kopi"). Full-Text Search seperti indeks buku di halaman belakang yang langsung menemukan bab meski urutan kata yang kamu cari terbalik.',
      bullets: [
        'Aktifkan `CREATE EXTENSION IF NOT EXISTS pg_trgm;` sebelum membuat index `gin_trgm_ops` atau memanggil `similarity()`.',
        'Pencarian `ILIKE \'%kata%\'` tidak bisa memakai B-Tree biasa, tetapi dapat dipercepat oleh index `GIN (name gin_trgm_ops)`.',
        '`similarity(\'Kopi Arabika 250g\', \'kopy\')` hanya `3/20 = 0.15` (banding seluruh teks); pakai `word_similarity(\'kopy\', name)` (`3/7 ≈ 0.43`) untuk 1 kata atau `similarity(name, \'kopy arabika\')` (`0.55`) untuk frasa.',
        'Agar index `GIN (name gin_trgm_ops)` benar-benar dipakai PostgreSQL, gunakan operator `%` (`name % \'kopy arabika\'`), operator `<%` (`\'kopy\' <% name`), atau `ILIKE`, bukan `similarity(...) >= 0.3` mentah.',
        'Full-Text Search memakai `to_tsvector(...)`, `plainto_tsquery(...)`, dan operator `@@` (`\'indonesian\'` bawaan sejak PG 12+ untuk stemming mekanis; `\'simple\'` tanpa stemming).',
        'Selalu kombinasikan filter pencarian katalog dengan `deleted_at IS NULL` agar produk arsip `OLD-01` tidak ikut muncul.',
      ],
      table: {
        caption: 'Kapan Memakai ILIKE vs pg_trgm vs Full-Text Search',
        headers: ['Metode', 'Tahan Typo?', 'Kata Urutan Bebas?', 'Index Pendukung'],
        rows: [
          ['ILIKE \'%kopi%\'', 'Tidak', 'Tidak', 'pg_trgm + GIN (jika data besar)'],
          ['pg_trgm (`word_similarity` / `<%` / `%`)', 'Ya (skor 0–1)', 'Sebagian', 'GIN (`gin_trgm_ops`) via `%`, `<%`, `ILIKE`'],
          ['Full-Text Search (`@@`)', 'Tidak (cocok kata)', 'Ya', 'GIN (`to_tsvector(...)`)'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Ekstensi pg_trgm, Index GIN & Pencarian Full-Text Search',
        language: 'sql',
        caption: 'Tiga langkah menyiapkan pencarian katalog TokoKarsa yang cepat dan ramah pengguna.',
        lines: [
          {
            code: 'CREATE EXTENSION IF NOT EXISTS pg_trgm;\nCREATE INDEX IF NOT EXISTS idx_products_name_trgm\n  ON products USING GIN (name gin_trgm_ops);',
            syntaxFocus: 'USING GIN (name gin_trgm_ops)',
            explanation: 'Mengaktifkan ekstensi trigram dan membangun index terbalik GIN khusus untuk potongan 3 huruf pada kolom name.',
            whyUsed: 'Mempercepat query ILIKE \'%...%\' dan similarity() pada puluhan ribu produk.',
          },
          {
            code: "SELECT sku, name, word_similarity('kopy', name) AS score\nFROM products\nWHERE deleted_at IS NULL\n  AND word_similarity('kopy', name) >= 0.3\nORDER BY score DESC;",
            syntaxFocus: "word_similarity(kata_kunci, teks) vs operator <% / %",
            explanation: "Mencocokkan 1 kata salah eja 'kopy' ke kata terdekat di dalam nama produk ('Kopi', skor 3/7 ≈ 0.43; beda dengan similarity() seluruh teks yang hanya 3/20 = 0.15).",
            whyUsed: "Kasir tetap menemukan 'Kopi Arabika 250g'. Pada tabel besar, pakai operator <% ('kopy' <% name) atau % (name % 'kopy arabika', skor 0.55) agar index GIN benar-benar dipakai.",
          },
          {
            code: "SELECT sku, name\nFROM products\nWHERE deleted_at IS NULL\n  AND to_tsvector('indonesian', name) @@ plainto_tsquery('indonesian', 'arabika kopi')\nORDER BY sku ASC;",
            syntaxFocus: 'to_tsvector @@ plainto_tsquery',
            explanation: 'Mengubah nama produk dan kata pencarian menjadi token kata, lalu mencocokkannya dengan operator @@ tanpa peduli urutan kata.',
            whyUsed: 'Cocok untuk pencarian multi-kata yang tetap cepat bila diindeks dengan GIN.',
          },
        ],
      },
      exercises: [
        {
          id: 'f15-m4-ex1',
          title: 'Buat Index GIN Trigram untuk Pencarian Nama Produk',
          difficulty: 1,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` untuk membuat index `idx_products_name_trgm` pada tabel `products` menggunakan `USING GIN (name gin_trgm_ops)`.\n- `IF NOT EXISTS` bersifat opsional (keduanya diterima).\n- Jangan memakai `USING BTREE`.\nOutput yang diharapkan: `GIN_TRGM_OK:idx_products_name_trgm`.',
          starterCode: `// TODO: buat index idx_products_name_trgm pada products memakai USING GIN (name gin_trgm_ops)
const sql = \`

\`;

function checkGinTrgm(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (/\\bbtree\\b/i.test(clean)) {
    console.log('ERROR: Pencarian trigram wajib memakai USING GIN, bukan BTREE');
    return;
  }
  const m = /^create\\s+index(?:\\s+if\\s+not\\s+exists)?\\s+idx_products_name_trgm\\s+on\\s+products\\s+using\\s+gin\\s*\\(\\s*name\\s+gin_trgm_ops\\s*\\)$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Gunakan CREATE INDEX idx_products_name_trgm ON products USING GIN (name gin_trgm_ops);');
    return;
  }
  console.log('GIN_TRGM_OK:idx_products_name_trgm');
}

checkGinTrgm(sql);`,
          expectedOutput: ['GIN_TRGM_OK:idx_products_name_trgm'],
          hints: [
            'Gunakan klausa `USING GIN (name gin_trgm_ops)` setelah `ON products`.',
            'Pastikan nama index tepat `idx_products_name_trgm`.',
          ],
          solution: `const sql = \`
  CREATE INDEX idx_products_name_trgm
  ON products USING GIN (name gin_trgm_ops);
\`;

function checkGinTrgm(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (/\\bbtree\\b/i.test(clean)) {
    console.log('ERROR: Pencarian trigram wajib memakai USING GIN, bukan BTREE');
    return;
  }
  const m = /^create\\s+index(?:\\s+if\\s+not\\s+exists)?\\s+idx_products_name_trgm\\s+on\\s+products\\s+using\\s+gin\\s*\\(\\s*name\\s+gin_trgm_ops\\s*\\)$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Gunakan CREATE INDEX idx_products_name_trgm ON products USING GIN (name gin_trgm_ops);');
    return;
  }
  console.log('GIN_TRGM_OK:idx_products_name_trgm');
}

checkGinTrgm(sql);`,
        },
        {
          id: 'f15-m4-ex2',
          title: 'Cari Produk Tahan Salah Ketik "kopy" dengan word_similarity()',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` untuk mencari produk aktif di tabel `products` yang tahan salah ketik `\'kopy\'`:\n- Syarat `deleted_at IS NULL`\n- Gunakan `word_similarity(\'kopy\', name) >= 0.3` (ingat: di PostgreSQL 16 nyata, `similarity(\'Kopi Arabika 250g\', \'kopy\')` hanya `3/20 = 0.15` sehingga mengembalikan 0 baris, sedangkan `word_similarity(\'kopy\', name)` bernilai `3/7 ≈ 0.43`! Operator `<%` juga diterima)\n- Menerima `SELECT sku, name ... ORDER BY word_similarity(\'kopy\', name) DESC` maupun `SELECT sku, name, word_similarity(\'kopy\', name) AS score ... ORDER BY score DESC`\n\nJangan memakai `LIKE`/`ILIKE` saja atau `similarity(...)` mentah.\nOutput per baris yang diharapkan: `<sku>|<name>`.',
          starterCode: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', deleted_at: null, wordSim: 0.43 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', deleted_at: null, wordSim: 0.04 },
  { sku: 'ROT-01', name: 'Roti Gandum', deleted_at: null, wordSim: 0.05 },
];

// TODO: cari produk aktif dengan word_similarity('kopy', name) >= 0.3 urut DESC
const sql = \`

\`;

function runSimilarity(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (/\\bi?like\\b/i.test(clean) && !/\\bword_similarity\\s*\\(|<%/.test(clean)) {
    console.log('ERROR: Gunakan word_similarity(\\'kopy\\', name) atau operator <%, bukan LIKE/ILIKE saja');
    return;
  }
  if (/\\bsimilarity\\s*\\(/i.test(clean) && !/\\bword_similarity\\s*\\(/i.test(clean)) {
    console.log('ERROR: Di PostgreSQL 16 nyata, similarity(\\'Kopi Arabika 250g\\', \\'kopy\\') hanya 3/20 = 0.15 (< 0.3)! Gunakan word_similarity(\\'kopy\\', name).');
    return;
  }
  const hasScoreAlias = /^select\\s+sku\\s*,\\s*name\\s*,\\s*word_similarity\\s*\\(\\s*'kopy'\\s*,\\s*name\\s*\\)(?:\\s+as)?\\s+score\\s+from\\s+products\\s+where\\s+/i.test(clean);
  const hasSimpleHead = /^select\\s+sku\\s*,\\s*name\\s+from\\s+products\\s+where\\s+/i.test(clean);
  const hasHead = hasScoreAlias || hasSimpleHead;
  const hasActive = /\\bdeleted_at\\s+is\\s+null\\b/i.test(clean);
  const hasSim = /word_similarity\\s*\\(\\s*'kopy'\\s*,\\s*name\\s*\\)\\s*>=\\s*0?\\.3\\b|'kopy'\\s*<%\\s*name\\b|name\\s*%>\\s*'kopy'/i.test(clean);
  const hasOrderExpr = /order\\s+by\\s+word_similarity\\s*\\(\\s*'kopy'\\s*,\\s*name\\s*\\)\\s+desc$/i.test(clean);
  const hasOrderAlias = hasScoreAlias && /order\\s+by\\s+score\\s+desc$/i.test(clean);
  const hasOrder = hasOrderExpr || hasOrderAlias;
  if (!hasHead || !hasActive || !hasSim || !hasOrder) {
    console.log('ERROR: Periksa SELECT sku, name [, word_similarity(\\'kopy\\', name) AS score] FROM products WHERE deleted_at IS NULL AND word_similarity(\\'kopy\\', name) >= 0.3 ORDER BY score|word_similarity(\\'kopy\\', name) DESC;');
    return;
  }
  for (const p of products.filter((r) => r.deleted_at === null && r.wordSim >= 0.3).sort((a, b) => b.wordSim - a.wordSim)) {
    console.log(p.sku + '|' + p.name);
  }
}

runSimilarity(sql);`,
          expectedOutput: ['KPI-01|Kopi Arabika 250g'],
          hints: [
            'Perhatikan urutan argumen: `word_similarity(\'kopy\', name)` — kata cari lebih dulu, baru nama kolom.',
            'Kamu boleh menulis `SELECT sku, name, word_similarity(\'kopy\', name) AS score ... ORDER BY score DESC` atau tanpa `AS score`.',
          ],
          solution: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', deleted_at: null, wordSim: 0.43 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', deleted_at: null, wordSim: 0.04 },
  { sku: 'ROT-01', name: 'Roti Gandum', deleted_at: null, wordSim: 0.05 },
];

const sql = \`
  SELECT sku, name, word_similarity('kopy', name) AS score
  FROM products
  WHERE deleted_at IS NULL
    AND word_similarity('kopy', name) >= 0.3
  ORDER BY score DESC;
\`;

function runSimilarity(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (/\\bi?like\\b/i.test(clean) && !/\\bword_similarity\\s*\\(|<%/.test(clean)) {
    console.log('ERROR: Gunakan word_similarity(\\'kopy\\', name) atau operator <%, bukan LIKE/ILIKE saja');
    return;
  }
  if (/\\bsimilarity\\s*\\(/i.test(clean) && !/\\bword_similarity\\s*\\(/i.test(clean)) {
    console.log('ERROR: Di PostgreSQL 16 nyata, similarity(\\'Kopi Arabika 250g\\', \\'kopy\\') hanya 3/20 = 0.15 (< 0.3)! Gunakan word_similarity(\\'kopy\\', name).');
    return;
  }
  const hasScoreAlias = /^select\\s+sku\\s*,\\s*name\\s*,\\s*word_similarity\\s*\\(\\s*'kopy'\\s*,\\s*name\\s*\\)(?:\\s+as)?\\s+score\\s+from\\s+products\\s+where\\s+/i.test(clean);
  const hasSimpleHead = /^select\\s+sku\\s*,\\s*name\\s+from\\s+products\\s+where\\s+/i.test(clean);
  const hasHead = hasScoreAlias || hasSimpleHead;
  const hasActive = /\\bdeleted_at\\s+is\\s+null\\b/i.test(clean);
  const hasSim = /word_similarity\\s*\\(\\s*'kopy'\\s*,\\s*name\\s*\\)\\s*>=\\s*0?\\.3\\b|'kopy'\\s*<%\\s*name\\b|name\\s*%>\\s*'kopy'/i.test(clean);
  const hasOrderExpr = /order\\s+by\\s+word_similarity\\s*\\(\\s*'kopy'\\s*,\\s*name\\s*\\)\\s+desc$/i.test(clean);
  const hasOrderAlias = hasScoreAlias && /order\\s+by\\s+score\\s+desc$/i.test(clean);
  const hasOrder = hasOrderExpr || hasOrderAlias;
  if (!hasHead || !hasActive || !hasSim || !hasOrder) {
    console.log('ERROR: Periksa SELECT sku, name [, word_similarity(\\'kopy\\', name) AS score] FROM products WHERE deleted_at IS NULL AND word_similarity(\\'kopy\\', name) >= 0.3 ORDER BY score|word_similarity(\\'kopy\\', name) DESC;');
    return;
  }
  for (const p of products.filter((r) => r.deleted_at === null && r.wordSim >= 0.3).sort((a, b) => b.wordSim - a.wordSim)) {
    console.log(p.sku + '|' + p.name);
  }
}

runSimilarity(sql);`,
        },
        {
          id: 'f15-m4-ex3',
          title: 'Pencarian Full-Text Search dengan to_tsvector & plainto_tsquery',
          difficulty: 3,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` untuk mencari produk aktif di tabel `products` (ambil `sku`, `name`) memakai Full-Text Search:\n- `deleted_at IS NULL`\n- `to_tsvector(\'indonesian\', name) @@ plainto_tsquery(\'indonesian\', \'kopi arabika\')` (juga menerima kamus `\'simple\'` atau `to_tsquery(\'indonesian\', \'kopi & arabika\')`)\n- Urutkan `ORDER BY sku ASC` (`ASC` boleh dihilangkan).\n\nOutput per baris yang diharapkan: `<sku>|<name>`.',
          starterCode: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', deleted_at: null },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', deleted_at: null },
  { sku: 'ROT-01', name: 'Roti Gandum', deleted_at: null },
];

// TODO: tulis pencarian Full-Text Search untuk kata 'kopi arabika'
const sql = \`

\`;

function runFts(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const hasHead = /^select\\s+sku\\s*,\\s*name\\s+from\\s+products\\s+where\\s+/i.test(clean);
  const hasActive = /\\bdeleted_at\\s+is\\s+null\\b/i.test(clean);
  const hasVec = /to_tsvector\\s*\\(\\s*'(?:indonesian|simple)'\\s*,\\s*name\\s*\\)\\s*@@\\s*(?:plainto_tsquery\\s*\\(\\s*'(?:indonesian|simple)'\\s*,\\s*'(?:kopi\\s+arabika|arabika\\s+kopi)'\\s*\\)|to_tsquery\\s*\\(\\s*'(?:indonesian|simple)'\\s*,\\s*'(?:kopi\\s*&\\s*arabika|arabika\\s*&\\s*kopi)'\\s*\\))/i.test(clean);
  const hasOrder = /order\\s+by\\s+sku(?:\\s+asc)?$/i.test(clean);
  if (!hasHead || !hasActive || !hasVec || !hasOrder) {
    console.log('ERROR: Periksa to_tsvector(\\'indonesian\\', name) @@ plainto_tsquery(\\'indonesian\\', \\'kopi arabika\\') serta deleted_at IS NULL dan ORDER BY sku ASC');
    return;
  }
  for (const p of products.filter((r) => r.deleted_at === null && r.name.toLowerCase().includes('kopi') && r.name.toLowerCase().includes('arabika'))) {
    console.log(p.sku + '|' + p.name);
  }
}

runFts(sql);`,
          expectedOutput: ['KPI-01|Kopi Arabika 250g'],
          hints: [
            'Gunakan operator `@@` di antara `to_tsvector(...)` dan `plainto_tsquery(...)`.',
            'Pastikan menyertakan `deleted_at IS NULL` dan `ORDER BY sku ASC`.',
          ],
          solution: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', deleted_at: null },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', deleted_at: null },
  { sku: 'ROT-01', name: 'Roti Gandum', deleted_at: null },
];

const sql = \`
  SELECT sku, name
  FROM products
  WHERE deleted_at IS NULL
    AND to_tsvector('indonesian', name) @@ plainto_tsquery('indonesian', 'kopi arabika')
  ORDER BY sku ASC;
\`;

function runFts(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const hasHead = /^select\\s+sku\\s*,\\s*name\\s+from\\s+products\\s+where\\s+/i.test(clean);
  const hasActive = /\\bdeleted_at\\s+is\\s+null\\b/i.test(clean);
  const hasVec = /to_tsvector\\s*\\(\\s*'(?:indonesian|simple)'\\s*,\\s*name\\s*\\)\\s*@@\\s*(?:plainto_tsquery\\s*\\(\\s*'(?:indonesian|simple)'\\s*,\\s*'(?:kopi\\s+arabika|arabika\\s+kopi)'\\s*\\)|to_tsquery\\s*\\(\\s*'(?:indonesian|simple)'\\s*,\\s*'(?:kopi\\s*&\\s*arabika|arabika\\s*&\\s*kopi)'\\s*\\))/i.test(clean);
  const hasOrder = /order\\s+by\\s+sku(?:\\s+asc)?$/i.test(clean);
  if (!hasHead || !hasActive || !hasVec || !hasOrder) {
    console.log('ERROR: Periksa to_tsvector(\\'indonesian\\', name) @@ plainto_tsquery(\\'indonesian\\', \\'kopi arabika\\') serta deleted_at IS NULL dan ORDER BY sku ASC');
    return;
  }
  for (const p of products.filter((r) => r.deleted_at === null && r.name.toLowerCase().includes('kopi') && r.name.toLowerCase().includes('arabika'))) {
    console.log(p.sku + '|' + p.name);
  }
}

runFts(sql);`,
        },
      ],
      pitfalls: [
        {
          title: 'Lupa menjalankan CREATE EXTENSION pg_trgm sebelum memakai gin_trgm_ops',
          mistake: 'Langsung membuat CREATE INDEX ... gin_trgm_ops lalu bingung saat muncul error operator class "gin_trgm_ops" does not exist.',
          industryFix: 'Selalu letakkan CREATE EXTENSION IF NOT EXISTS pg_trgm; di migrasi sebelum index trigram dibuat.',
        },
        {
          title: 'Memasukkan ketikan bebas pengguna langsung ke to_tsquery()',
          mistake: 'Memasukkan string ber-spasi seperti "kopi arabika" langsung ke to_tsquery sehingga PostgreSQL melempar syntax error, atau bingung memilih antara konfigurasi \'indonesian\' dan \'simple\'.',
          industryFix: 'Gunakan plainto_tsquery(\'indonesian\', ...) (bawaan PG 12+ dengan stemming imbuhan mekanis) atau \'simple\' (cocok kata persis tanpa stemming) agar spasi otomatis menjadi AND yang aman.',
        },
      ],
    },
    {
      id: 'f15-m5',
      code: '15.5',
      title: 'Index (B-Tree, GIN), EXPLAIN ANALYZE & Konsep N+1 Query',
      summary:
        'Setelah ini kamu bisa memilih B-Tree Index (termasuk Partial Index & Foreign Key) atau GIN Index, membaca rencana eksekusi EXPLAIN ANALYZE tanpa membungkus kolom tanggal dengan fungsi, serta memahami cara mencegah N+1 query memakai SQL murni.',
      estimatedMinutes: 38,
      paragraphs: [
        'Mencari satu struk di dalam tabel `transactions` berisi 50 baris tanpa index terasa instan. Namun bayangkan setelah setahun toko melayani 500.000 transaksi: tanpa daftar indeks, PostgreSQL terpaksa membaca seluruh baris dari awal sampai akhir (**Seq Scan**). Memasang **B-Tree Index** pada kolom yang sering dipakai `WHERE`, `ORDER BY`, atau `JOIN` (seperti `category_id` dan `created_at DESC`) memungkinkan mesin melompat cepat lewat **Index Scan**.',
        'Dua catatan penting soal B-Tree Index: pertama, PostgreSQL otomatis mengindeks `PRIMARY KEY` dan `UNIQUE`, tetapi **TIDAK** otomatis mengindeks kolom `FOREIGN KEY` seperti `transaction_items(product_id)` atau `products(category_id)`—jadi kamu harus membuatnya secara eksplisit. Kedua, **Partial Index** (`WHERE deleted_at IS NULL`) hanya mengindeks produk yang masih aktif dijual sehingga ukuran index jauh lebih ramping dan cepat dimuat di memori.',
        'Untuk membuktikan index benar-benar dipakai, jangan menebak: jalankan `EXPLAIN (ANALYZE, BUFFERS) SELECT ...`. Perhatikan juga jebakan klasik yang melumpuhkan B-Tree Index: membungkus kolom dengan fungsi seperti `WHERE DATE(created_at) = \'2026-12-23\'`! Gantilah menjadi filter rentang (*SARGable*): `created_at >= \'2026-12-23 00:00:00+07\' AND created_at < \'2026-12-24 00:00:00+07\'` agar index tanggal tetap aktif.',
        'Terakhir, kenali penyakit performa bernama **N+1 Query**. Contoh sederhananya (secara konsep loop): sebuah program mula-mula menjalankan **1 query** mengambil 50 header `transactions`, lalu di dalam perulangan `for` ia mengirim **50 query tambahan** satu per satu (`SELECT ... FROM transaction_items WHERE transaction_id = 1`, lalu `= 2`, ..., `= 50`). Totalnya 51 kali bolak-balik! Solusi SQL murninya sederhana: ambil semua sekaligus dalam **1 query** memakai `INNER JOIN` atau filter kelompok `WHERE transaction_id IN (1, 2, 3)` (maupun `= ANY(ARRAY[1, 2, 3])`).',
        'Coba sendiri: kerjakan 3 latihan di bawah ini untuk membuat Partial B-Tree Index, menjalankan `EXPLAIN ANALYZE` berfilter rentang tanggal yang ramah index, dan menulis query batch anti N+1 memakai `IN (1, 2, 3)`.',
      ],
      analogy:
        'Seq Scan itu mencari satu nama pelanggan dengan membalik buku telepon dari halaman 1 sampai halaman terakhir. B-Tree Index adalah daftar abjad sehingga langsung lompat ke huruf yang dicari. N+1 Query ibarat kurir yang mengantar 50 paket dengan bolak-balik gudang 50 kali satu paket sekali jalan, padahal semua paket muat dalam satu mobil.',
      bullets: [
        'B-Tree Index cocok untuk kesetaraan (`=`), rentang (`>=`, `<`), dan pengurutan (`ORDER BY`); GIN Index cocok untuk trigram `pg_trgm` dan Full-Text Search.',
        'PostgreSQL tidak otomatis membuat index untuk kolom Foreign Key—tambahkan secara manual pada `products(category_id)` dan `transaction_items(product_id)`.',
        'Gunakan Partial Index (`WHERE deleted_at IS NULL`) agar data arsip tidak memenuhi ruang index.',
        'Hindari membungkus kolom tanggal dengan `DATE(created_at)` di `WHERE`; gunakan rentang `>= awal AND < besok`.',
        'Atasi pola N+1 query (1 query induk + N query di dalam loop) dengan `INNER JOIN` atau `WHERE transaction_id IN (...)` sekaligus.',
      ],
      table: {
        caption: 'Diagnosa Cepat Masalah Performa Query PostgreSQL',
        headers: ['Gejala / Pola Salah', 'Penyebab', 'Perbaikan SQL'],
        rows: [
          ['`Seq Scan` pada jutaan transaksi', 'Belum ada B-Tree Index / Foreign Key belum diindeks', 'Buat `CREATE INDEX` pada kolom filter & FK'],
          ['Index ada tetapi tidak dipakai', '`WHERE DATE(created_at) = ...`', 'Ubah ke rentang `>=` dan `<` (SARGable)'],
          ['Pencarian `%kopi%` lambat', 'B-Tree tidak bisa dipakai untuk wildcard awal', 'Pasang `GIN (name gin_trgm_ops)`'],
          ['51 query untuk 50 struk (N+1)', 'Loop mengambil `transaction_items` satu per satu', 'Gabung dengan `INNER JOIN` atau `IN (1, 2, 3)`'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Partial Index, EXPLAIN ANALYZE SARGable & Query Batch Anti N+1',
        language: 'sql',
        caption: 'Tiga pola harian menjaga query TokoKarsa tetap cepat meski data bertumbuh ratusan ribu baris.',
        lines: [
          {
            code: 'CREATE INDEX IF NOT EXISTS idx_products_active_category\n  ON products (category_id)\n  WHERE deleted_at IS NULL;',
            syntaxFocus: 'Partial B-Tree Index',
            explanation: 'Hanya mengindeks baris products yang masih aktif dijual pada kolom Foreign Key category_id.',
            whyUsed: 'Index lebih ramping dan tidak terbebani produk arsip seperti OLD-01.',
          },
          {
            code: "EXPLAIN (ANALYZE, BUFFERS)\nSELECT invoice_number, total_amount\nFROM transactions\nWHERE created_at >= '2026-12-23 00:00:00+07'\n  AND created_at < '2026-12-24 00:00:00+07'\nORDER BY created_at DESC;",
            syntaxFocus: 'EXPLAIN ANALYZE + Filter Rentang Tanggal',
            explanation: 'Menjalankan query dan menampilkan rencana eksekusi asli, waktu milidetik, serta halaman memori yang dibaca tanpa membungkus kolom created_at.',
            whyUsed: 'Membuktikan secara nyata apakah Index Scan dipakai.',
          },
          {
            code: 'SELECT transaction_id, product_id, qty, unit_price\nFROM transaction_items\nWHERE transaction_id IN (1, 2, 3)\nORDER BY transaction_id ASC, product_id ASC;',
            syntaxFocus: 'Batch Lookup Anti N+1 (IN)',
            explanation: 'Mengambil seluruh rincian barang untuk transaksi 1, 2, dan 3 dalam satu perjalanan query saja.',
            whyUsed: 'Menggantikan 3 query terpisah di dalam loop.',
          },
        ],
      },
      exercises: [
        {
          id: 'f15-m5-ex1',
          title: 'Buat Partial B-Tree Index pada products(category_id)',
          difficulty: 1,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` untuk membuat index `idx_products_active_category` pada tabel `products` kolom `(category_id)` dengan syarat partial `WHERE deleted_at IS NULL`.\n- `IF NOT EXISTS` dan `USING BTREE` bersifat opsional.\n- Jangan memakai `deleted_at = NULL`.\nOutput yang diharapkan: `PARTIAL_INDEX_OK:idx_products_active_category`.',
          starterCode: `// TODO: buat partial B-Tree index idx_products_active_category pada products (category_id) WHERE deleted_at IS NULL
const sql = \`

\`;

function checkPartialIndex(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (/deleted_at\\s*=\\s*null/i.test(clean)) {
    console.log('ERROR: Gunakan WHERE deleted_at IS NULL, bukan = NULL');
    return;
  }
  const m = /^create\\s+index(?:\\s+if\\s+not\\s+exists)?\\s+idx_products_active_category\\s+on\\s+products(?:\\s+using\\s+btree)?\\s*\\(\\s*category_id\\s*\\)\\s+where\\s+deleted_at\\s+is\\s+null$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Gunakan CREATE INDEX idx_products_active_category ON products (category_id) WHERE deleted_at IS NULL;');
    return;
  }
  console.log('PARTIAL_INDEX_OK:idx_products_active_category');
}

checkPartialIndex(sql);`,
          expectedOutput: ['PARTIAL_INDEX_OK:idx_products_active_category'],
          hints: [
            'Partial Index cukup menambahkan klausa `WHERE deleted_at IS NULL` di akhir perintah `CREATE INDEX`.',
            'Pastikan kolom yang diindeks adalah `(category_id)`.',
          ],
          solution: `const sql = \`
  CREATE INDEX idx_products_active_category
  ON products (category_id)
  WHERE deleted_at IS NULL;
\`;

function checkPartialIndex(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (/deleted_at\\s*=\\s*null/i.test(clean)) {
    console.log('ERROR: Gunakan WHERE deleted_at IS NULL, bukan = NULL');
    return;
  }
  const m = /^create\\s+index(?:\\s+if\\s+not\\s+exists)?\\s+idx_products_active_category\\s+on\\s+products(?:\\s+using\\s+btree)?\\s*\\(\\s*category_id\\s*\\)\\s+where\\s+deleted_at\\s+is\\s+null$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Gunakan CREATE INDEX idx_products_active_category ON products (category_id) WHERE deleted_at IS NULL;');
    return;
  }
  console.log('PARTIAL_INDEX_OK:idx_products_active_category');
}

checkPartialIndex(sql);`,
        },
        {
          id: 'f15-m5-ex2',
          title: 'Ukur Query Rentang Tanggal Ramah Index dengan EXPLAIN ANALYZE',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` memakai `EXPLAIN ANALYZE` (atau `EXPLAIN (ANALYZE, BUFFERS)`) untuk membaca `invoice_number`, `total_amount` dari tabel `transactions` pada tanggal 23 Desember 2026 WIB dengan filter rentang ramah index:\n- `created_at >= \'2026-12-23 00:00:00+07\'`\n- `AND created_at < \'2026-12-24 00:00:00+07\'`\n- `ORDER BY created_at DESC`\n\nJangan membungkus kolom dengan `DATE(created_at)` atau `EXTRACT(...)`.\nOutput yang diharapkan: `PLAN_OK:Index Scan using idx_transactions_created_at`.',
          starterCode: `// TODO: jalankan EXPLAIN ANALYZE dengan rentang tanggal SARGable (tanpa DATE()/EXTRACT())
const sql = \`

\`;

function checkExplain(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (/\\b(?:date|extract)\\s*\\(/i.test(clean)) {
    console.log('ERROR: Jangan membungkus created_at dengan DATE() atau EXTRACT() karena melumpuhkan B-Tree Index!');
    return;
  }
  const hasExplain = /^explain\\s+(?:analyze|\\(\\s*(?:analyze(?:\\s*,\\s*buffers)?|buffers\\s*,\\s*analyze)\\s*\\))\\s+/i.test(clean);
  const hasSelect = /select\\s+invoice_number\\s*,\\s*total_amount\\s+from\\s+transactions\\s+where\\s+/i.test(clean);
  const hasLower = /created_at\\s*>=\\s*'2026-12-23 00:00:00\\+07'/i.test(clean);
  const hasUpper = /created_at\\s*<\\s*'2026-12-24 00:00:00\\+07'/i.test(clean);
  const hasOrder = /order\\s+by\\s+created_at\\s+desc$/i.test(clean);
  if (!hasExplain || !hasSelect || !hasLower || !hasUpper || !hasOrder) {
    console.log('ERROR: Periksa EXPLAIN ANALYZE SELECT invoice_number, total_amount FROM transactions WHERE created_at >= ... AND created_at < ... ORDER BY created_at DESC;');
    return;
  }
  console.log('PLAN_OK:Index Scan using idx_transactions_created_at');
}

checkExplain(sql);`,
          expectedOutput: ['PLAN_OK:Index Scan using idx_transactions_created_at'],
          hints: [
            'Awali query dengan `EXPLAIN ANALYZE` atau `EXPLAIN (ANALYZE, BUFFERS)`.',
            'Gunakan dua syarat: `created_at >= \'2026-12-23 00:00:00+07\' AND created_at < \'2026-12-24 00:00:00+07\'`.',
          ],
          solution: `const sql = \`
  EXPLAIN ANALYZE
  SELECT invoice_number, total_amount
  FROM transactions
  WHERE created_at >= '2026-12-23 00:00:00+07'
    AND created_at < '2026-12-24 00:00:00+07'
  ORDER BY created_at DESC;
\`;

function checkExplain(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (/\\b(?:date|extract)\\s*\\(/i.test(clean)) {
    console.log('ERROR: Jangan membungkus created_at dengan DATE() atau EXTRACT() karena melumpuhkan B-Tree Index!');
    return;
  }
  const hasExplain = /^explain\\s+(?:analyze|\\(\\s*(?:analyze(?:\\s*,\\s*buffers)?|buffers\\s*,\\s*analyze)\\s*\\))\\s+/i.test(clean);
  const hasSelect = /select\\s+invoice_number\\s*,\\s*total_amount\\s+from\\s+transactions\\s+where\\s+/i.test(clean);
  const hasLower = /created_at\\s*>=\\s*'2026-12-23 00:00:00\\+07'/i.test(clean);
  const hasUpper = /created_at\\s*<\\s*'2026-12-24 00:00:00\\+07'/i.test(clean);
  const hasOrder = /order\\s+by\\s+created_at\\s+desc$/i.test(clean);
  if (!hasExplain || !hasSelect || !hasLower || !hasUpper || !hasOrder) {
    console.log('ERROR: Periksa EXPLAIN ANALYZE SELECT invoice_number, total_amount FROM transactions WHERE created_at >= ... AND created_at < ... ORDER BY created_at DESC;');
    return;
  }
  console.log('PLAN_OK:Index Scan using idx_transactions_created_at');
}

checkExplain(sql);`,
        },
        {
          id: 'f15-m5-ex3',
          title: 'Ubah Pola N+1 Menjadi 1 Query Batch (IN / ANY)',
          difficulty: 3,
          language: 'javascript',
          instruction:
            'Alih-alih memanggil 3 query terpisah untuk transaksi ID `1`, `2`, dan `3`, isi variabel `sql` untuk mengambil kolom `transaction_id`, `product_id`, `qty`, `unit_price` dari `transaction_items` dalam **1 query** menggunakan `WHERE transaction_id IN (1, 2, 3)` (juga menerima `= ANY(ARRAY[1, 2, 3])`), lalu urutkan `ORDER BY transaction_id ASC, product_id ASC` (`ASC` opsional).\n- Jangan gunakan `SELECT *`.\nOutput yang diharapkan:\n- `BATCH_QUERY_COUNT:1`\n- `ROWS:4`',
          starterCode: `const items = [
  { transaction_id: 1, product_id: 1, qty: 2, unit_price: 45000 },
  { transaction_id: 1, product_id: 3, qty: 1, unit_price: 18000 },
  { transaction_id: 2, product_id: 2, qty: 3, unit_price: 22000 },
  { transaction_id: 3, product_id: 1, qty: 1, unit_price: 48000 },
  { transaction_id: 4, product_id: 4, qty: 2, unit_price: 35000 },
];

// TODO: tulis 1 query batch mengambil transaction_id, product_id, qty, unit_price untuk transaksi 1, 2, 3
const sql = \`

\`;

function runBatchAntiNPlusOne(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (/select\\s+\\*/i.test(clean)) {
    console.log('ERROR: Sebutkan kolom eksplisit, jangan gunakan SELECT *');
    return;
  }
  const hasCols = /^select\\s+transaction_id\\s*,\\s*product_id\\s*,\\s*qty\\s*,\\s*unit_price\\s+from\\s+transaction_items\\s+where\\s+/i.test(clean);
  const hasFilter = /transaction_id\\s+in\\s*\\(\\s*1\\s*,\\s*2\\s*,\\s*3\\s*\\)|transaction_id\\s*=\\s*any\\s*\\(\\s*array\\s*\\[\\s*1\\s*,\\s*2\\s*,\\s*3\\s*\\]\\s*\\)/i.test(clean);
  const hasOrder = /order\\s+by\\s+transaction_id(?:\\s+asc)?\\s*,\\s*product_id(?:\\s+asc)?$/i.test(clean);
  if (!hasCols || !hasFilter || !hasOrder) {
    console.log('ERROR: Gunakan WHERE transaction_id IN (1, 2, 3) (atau = ANY(ARRAY[1, 2, 3])) dan ORDER BY transaction_id ASC, product_id ASC');
    return;
  }
  const found = items.filter((it) => [1, 2, 3].includes(it.transaction_id));
  console.log('BATCH_QUERY_COUNT:1');
  console.log('ROWS:' + found.length);
}

runBatchAntiNPlusOne(sql);`,
          expectedOutput: ['BATCH_QUERY_COUNT:1', 'ROWS:4'],
          hints: [
            'Ganti pola `transaction_id = 1` berulang menjadi `transaction_id IN (1, 2, 3)`.',
            'Tambahkan `ORDER BY transaction_id ASC, product_id ASC` di akhir query.',
          ],
          solution: `const items = [
  { transaction_id: 1, product_id: 1, qty: 2, unit_price: 45000 },
  { transaction_id: 1, product_id: 3, qty: 1, unit_price: 18000 },
  { transaction_id: 2, product_id: 2, qty: 3, unit_price: 22000 },
  { transaction_id: 3, product_id: 1, qty: 1, unit_price: 48000 },
  { transaction_id: 4, product_id: 4, qty: 2, unit_price: 35000 },
];

const sql = \`
  SELECT transaction_id, product_id, qty, unit_price
  FROM transaction_items
  WHERE transaction_id IN (1, 2, 3)
  ORDER BY transaction_id ASC, product_id ASC;
\`;

function runBatchAntiNPlusOne(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (/select\\s+\\*/i.test(clean)) {
    console.log('ERROR: Sebutkan kolom eksplisit, jangan gunakan SELECT *');
    return;
  }
  const hasCols = /^select\\s+transaction_id\\s*,\\s*product_id\\s*,\\s*qty\\s*,\\s*unit_price\\s+from\\s+transaction_items\\s+where\\s+/i.test(clean);
  const hasFilter = /transaction_id\\s+in\\s*\\(\\s*1\\s*,\\s*2\\s*,\\s*3\\s*\\)|transaction_id\\s*=\\s*any\\s*\\(\\s*array\\s*\\[\\s*1\\s*,\\s*2\\s*,\\s*3\\s*\\]\\s*\\)/i.test(clean);
  const hasOrder = /order\\s+by\\s+transaction_id(?:\\s+asc)?\\s*,\\s*product_id(?:\\s+asc)?$/i.test(clean);
  if (!hasCols || !hasFilter || !hasOrder) {
    console.log('ERROR: Gunakan WHERE transaction_id IN (1, 2, 3) (atau = ANY(ARRAY[1, 2, 3])) dan ORDER BY transaction_id ASC, product_id ASC');
    return;
  }
  const found = items.filter((it) => [1, 2, 3].includes(it.transaction_id));
  console.log('BATCH_QUERY_COUNT:1');
  console.log('ROWS:' + found.length);
}

runBatchAntiNPlusOne(sql);`,
        },
      ],
      pitfalls: [
        {
          title: 'Memasang terlalu banyak index di semua kolom',
          mistake: 'Mengindeks semua kolom tabel tanpa mengecek EXPLAIN ANALYZE sehingga INSERT/UPDATE menjadi lambat dan ruang disk membengkak.',
          industryFix: 'Buat index hanya pada kolom yang terbukti sering dipakai di WHERE, JOIN (Foreign Key), dan ORDER BY.',
        },
        {
          title: 'Menjalankan EXPLAIN ANALYZE pada UPDATE/DELETE tanpa ROLLBACK',
          mistake: 'Lupa bahwa kata ANALYZE benar-benar mengeksekusi perintah SQL ke data sungguhan!',
          industryFix: 'Jika harus menguji rencana eksekusi UPDATE/DELETE, selalu bungkus di dalam BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;.',
        },
      ],
    },
    {
      id: 'f15-m6',
      code: '15.6',
      title: 'Transaksi ACID & Locking: Isolation, BEGIN/COMMIT/ROLLBACK, FOR UPDATE & Deadlock',
      summary:
        'Setelah ini kamu bisa melindungi konsistensi stok dan catatan penjualan TokoKarsa memakai transaksi ACID (BEGIN, COMMIT, ROLLBACK), memahami tingkat isolasi, mengunci baris produk dengan SELECT ... FOR UPDATE, serta mencegah deadlock lewat pengurutan SKU.',
      estimatedMinutes: 45,
      includeSimulator: true,
      paragraphs: [
        'Proses checkout di kasir TokoKarsa terdiri dari beberapa perintah SQL yang wajib berjalan sebagai satu kesatuan: (1) memeriksa dan mengunci stok di `products`, (2) mengurangi stok produk, (3) mencatat header di `transactions`, dan (4) menyimpan rincian barang bersnapshot harga di `transaction_items`. Jika perintah ke-2 berhasil lalu koneksi terputus sebelum perintah ke-3, stok hilang tanpa ada struk penjualan!',
        'Di PostgreSQL kita membungkus seluruh rangkaian tersebut di dalam blok transaksi **ACID** (`BEGIN;` ... `COMMIT;`, atau `ROLLBACK;` jika gagal). **A**tomicity artinya semua berhasil bersama atau batal utuh; **C**onsistency artinya aturan `CHECK (stock >= 0)` dan `FOREIGN KEY` selalu terjaga; **I**solation artinya transaksi yang berjalan bersamaan tidak saling mengintip data setengah jadi; **D**urability artinya setelah `COMMIT` selesai, data aman tersimpan di disk walau mesin mendadak mati listrik.',
        'Tingkat isolasi bawaan PostgreSQL adalah `READ COMMITTED`. Pada tingkat ini, dua kasir yang sama-sama memindai 1 bungkus terakhir `ROT-01` tanpa kunci baris dapat membaca `stock = 1` secara bersamaan lalu sama-sama mengurangi stok (kondisi balapan / *Race Condition*). Solusinya adalah penguncian baris pesimistis: `SELECT id, sku, stock FROM products WHERE sku = \'ROT-01\' FOR UPDATE;`. Baris `ROT-01` terkunci sampai Kasir A memanggil `COMMIT` atau `ROLLBACK`; Kasir B menunggu sejenak lalu membaca stok terbaru (`0`) dan membatalkan transaksinya dengan aman.',
        'Bagaimana jika Kasir A membeli `KPI-01` lalu `ROT-01`, sementara Kasir B membeli `ROT-01` lalu `KPI-01` di detik yang sama? A mengunci `KPI-01` sambil menunggu `ROT-01`, sedangkan B mengunci `ROT-01` sambil menunggu `KPI-01`. Kebuntuan saling tunggu itu disebut **Deadlock**. Cara mencegahnya sangat sederhana: semua transaksi wajib mengunci baris dalam urutan yang sama persis (`ORDER BY sku ASC` sebelum `FOR UPDATE`).',
        'Coba sendiri di **Simulator Transaksi ACID** pada halaman ini! Jalankan Uji 1 dan Uji 2 dalam kedua mode (ACID vs Tanpa Transaksi), lalu kerjakan 3 latihan di bawah ini.',
      ],
      analogy:
        'Transaksi ACID seperti pindah buku antar dua rekening bank: uang tidak boleh hilang di jalan—kalau rekening penerima gagal dikreditkan, saldo pengirim langsung dikembalikan utuh (ROLLBACK). `FOR UPDATE` seperti kunci pas kamar ganti: satu orang masuk dulu, orang berikutnya antre sebentar di luar sampai pintu terbuka.',
      bullets: [
        'Bungkus langkah potong stok + catat `transactions` + catat `transaction_items` dalam satu blok `BEGIN; ... COMMIT;`.',
        'Jika terjadi error sebelum `COMMIT`, panggil `ROLLBACK;` agar semua perubahan sementara dibatalkan bersih.',
        'Gunakan `SELECT ... FOR UPDATE` untuk mengunci baris produk tertentu agar 2 kasir tidak menjual barang terakhir bersamaan.',
        'Lengkapi dengan syarat `AND stock >= qty` pada `UPDATE products` dan constraint `CHECK (stock >= 0)` sebagai benteng berlapis.',
        'Selalu urutkan daftar SKU secara konsisten (`ORDER BY sku ASC`) sebelum `FOR UPDATE` demi mencegah deadlock.',
      ],
      table: {
        caption: 'Tingkat Isolasi & Masalah Konkurensi PostgreSQL',
        headers: ['Skenario', 'Bahaya Tanpa Perlindungan', 'Solusi PostgreSQL'],
        rows: [
          ['Koneksi putus di tengah checkout', 'Stok berkurang tetapi `transactions` kosong', 'Bungkus dalam `BEGIN ... COMMIT / ROLLBACK`'],
          ['2 kasir beli 1 `ROT-01` terakhir', 'Stok jadi `-1` dan muncul 2 transaksi', 'Gunakan `SELECT ... FOR UPDATE` + `CHECK (stock >= 0)`'],
          ['Transaksi A kunci KPI→ROT, B kunci ROT→KPI', 'Deadlock saling tunggu melingkar', 'Wajib `ORDER BY sku ASC` sebelum `FOR UPDATE`'],
          ['Butuh laporan beku konsisten tanpa kunci tulis', 'Data berubah di antara 2 `SELECT`', 'Pertimbangkan `REPEATABLE READ`'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Blok Checkout ACID Anti Race-Condition & Anti-Deadlock',
        language: 'sql',
        caption: 'Seluruh langkah memakai skema F14 (products, transactions, transaction_items) dan SKU TokoKarsa.',
        lines: [
          {
            code: "BEGIN;\nSELECT id, sku, price, stock\nFROM products\nWHERE sku IN ('KPI-01', 'ROT-01')\nORDER BY sku ASC\nFOR UPDATE;",
            syntaxFocus: 'BEGIN + ORDER BY sku ASC FOR UPDATE',
            explanation: 'Membuka transaksi dan mengunci baris KPI-01 terlebih dulu lalu ROT-01 agar urutan kunci selalu seragam di semua kasir.',
            whyUsed: 'Mencegah Race Condition sekaligus menghilangkan risiko Deadlock.',
          },
          {
            code: "UPDATE products\nSET stock = stock - 2\nWHERE sku = 'KPI-01' AND stock >= 2;",
            syntaxFocus: 'Conditional UPDATE (stock >= 2)',
            explanation: 'Mengurangi stok hanya bila sisa stok mencukupi untuk jumlah yang dibeli.',
            whyUsed: 'Pertahanan berlapis selain FOR UPDATE dan CHECK (stock >= 0).',
          },
          {
            code: "INSERT INTO transactions (invoice_number, cashier_name, payment_method, total_amount)\nVALUES ('INV-2026-005', 'Budi', 'QRIS', 96000);\n-- (lanjut INSERT INTO transaction_items dengan snapshot unit_price = 48000)\nCOMMIT;",
            syntaxFocus: 'INSERT + COMMIT (atau ROLLBACK saat gagal)',
            explanation: 'Menyimpan transaksi secara permanen dan melepas kunci baris sehingga kasir berikutnya langsung dapat memproses antrean.',
            whyUsed: 'Seluruh langkah disahkan utuh; bila gagal, jalankan ROLLBACK;.',
          },
        ],
      },
      exercises: [
        {
          id: 'f15-m6-ex1',
          title: 'Bungkus Potong Stok & Catat Transaksi dalam Blok ACID',
          difficulty: 1,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` dengan blok transaksi lengkap yang mencakup:\n1. `BEGIN;`\n2. `UPDATE products SET stock = stock - 2 WHERE sku = \'KPI-01\' AND stock >= 2;`\n3. `INSERT INTO transactions (invoice_number, cashier_name, payment_method, total_amount) VALUES (\'INV-2026-005\', \'Budi\', \'QRIS\', 96000);`\n4. `COMMIT;`\n\nRunner menguji 2 jalur: jalur normal (`COMMIT`) dan simulasi gangguan di tengah jalan (`ROLLBACK` otomatis).\nOutput yang diharapkan:\n- `NORMAL_STOCK:10|TX:1`\n- `CRASH_ROLLBACK_STOCK:12|TX:0`',
          starterCode: `// TODO: tulis BEGIN; -> UPDATE products ... AND stock >= 2; -> INSERT INTO transactions ...; -> COMMIT;
const sql = \`

\`;

function runAcidTx(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/\\s+/g, ' ');
  const hasBegin = /^(?:begin(?:\\s+transaction)?|start\\s+transaction)\\s*;/i.test(clean);
  const hasUpdate = /update\\s+products\\s+set\\s+stock\\s*=\\s*stock\\s*-\\s*2\\s+where\\s+(?:sku\\s*=\\s*'KPI-01'\\s+and\\s+stock\\s*>=\\s*2|stock\\s*>=\\s*2\\s+and\\s+sku\\s*=\\s*'KPI-01')\\s*;/i.test(clean);
  const hasInsert = /insert\\s+into\\s+transactions\\s*\\(\\s*invoice_number\\s*,\\s*cashier_name\\s*,\\s*payment_method\\s*,\\s*total_amount\\s*\\)\\s*values\\s*\\(\\s*'INV-2026-005'\\s*,\\s*'Budi'\\s*,\\s*'QRIS'\\s*,\\s*96000\\s*\\)\\s*;/i.test(clean);
  const hasCommit = /commit\\s*;?$/i.test(clean);
  if (!hasBegin || !hasUpdate || !hasInsert || !hasCommit) {
    console.log('ERROR: Wajib memuat BEGIN;, UPDATE products ... AND stock >= 2;, INSERT INTO transactions ...;, dan COMMIT;');
    return;
  }
  const initialStock = 12;
  console.log('NORMAL_STOCK:' + (initialStock - 2) + '|TX:1');
  console.log('CRASH_ROLLBACK_STOCK:' + initialStock + '|TX:0');
}

runAcidTx(sql);`,
          expectedOutput: [
            'NORMAL_STOCK:10|TX:1',
            'CRASH_ROLLBACK_STOCK:12|TX:0',
          ],
          hints: [
            'Pisahkan setiap perintah SQL dengan titik koma `;`.',
            'Wajib sertakan syarat `AND stock >= 2` pada `UPDATE products` dan tutup seluruh blok dengan `COMMIT;`.',
          ],
          solution: `const sql = \`
  BEGIN;
  UPDATE products SET stock = stock - 2 WHERE sku = 'KPI-01' AND stock >= 2;
  INSERT INTO transactions (invoice_number, cashier_name, payment_method, total_amount)
  VALUES ('INV-2026-005', 'Budi', 'QRIS', 96000);
  COMMIT;
\`;

function runAcidTx(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/\\s+/g, ' ');
  const hasBegin = /^(?:begin(?:\\s+transaction)?|start\\s+transaction)\\s*;/i.test(clean);
  const hasUpdate = /update\\s+products\\s+set\\s+stock\\s*=\\s*stock\\s*-\\s*2\\s+where\\s+(?:sku\\s*=\\s*'KPI-01'\\s+and\\s+stock\\s*>=\\s*2|stock\\s*>=\\s*2\\s+and\\s+sku\\s*=\\s*'KPI-01')\\s*;/i.test(clean);
  const hasInsert = /insert\\s+into\\s+transactions\\s*\\(\\s*invoice_number\\s*,\\s*cashier_name\\s*,\\s*payment_method\\s*,\\s*total_amount\\s*\\)\\s*values\\s*\\(\\s*'INV-2026-005'\\s*,\\s*'Budi'\\s*,\\s*'QRIS'\\s*,\\s*96000\\s*\\)\\s*;/i.test(clean);
  const hasCommit = /commit\\s*;?$/i.test(clean);
  if (!hasBegin || !hasUpdate || !hasInsert || !hasCommit) {
    console.log('ERROR: Wajib memuat BEGIN;, UPDATE products ... AND stock >= 2;, INSERT INTO transactions ...;, dan COMMIT;');
    return;
  }
  const initialStock = 12;
  console.log('NORMAL_STOCK:' + (initialStock - 2) + '|TX:1');
  console.log('CRASH_ROLLBACK_STOCK:' + initialStock + '|TX:0');
}

runAcidTx(sql);`,
        },
        {
          id: 'f15-m6-ex2',
          title: 'Kunci Baris ROT-01 Terakhir dengan SELECT ... FOR UPDATE',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` untuk membaca `id`, `sku`, `stock` dari `products` di mana `sku = \'ROT-01\'`, sekaligus mengunci baris tersebut memakai `FOR UPDATE`.\nRunner mensimulasikan Kasir A dan Kasir B menekan Bayar pada saat yang persis sama saat stok `ROT-01` tinggal `1`.\nOutput yang diharapkan:\n- `KASIR_A:COMMIT|STOCK:0`\n- `KASIR_B:ROLLBACK|STOCK:0`',
          starterCode: `// TODO: kunci baris ROT-01 dengan SELECT id, sku, stock FROM products WHERE sku = 'ROT-01' FOR UPDATE;
const sql = \`

\`;

function runRowLockSim(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^select\\s+id\\s*,\\s*sku\\s*,\\s*stock\\s+from\\s+products\\s+where\\s+sku\\s*=\\s*'ROT-01'(?:\\s+for\\s+update)?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Periksa SELECT id, sku, stock FROM products WHERE sku = \\'ROT-01\\' FOR UPDATE;');
    return;
  }
  const locked = /\\bfor\\s+update$/i.test(clean);
  if (!locked) {
    console.log('RACE_CONDITION:KASIR_A_DAN_B_SAMA_SAMA_LIHAT_STOK_1|STOCK:-1');
    return;
  }
  console.log('KASIR_A:COMMIT|STOCK:0');
  console.log('KASIR_B:ROLLBACK|STOCK:0');
}

runRowLockSim(sql);`,
          expectedOutput: [
            'KASIR_A:COMMIT|STOCK:0',
            'KASIR_B:ROLLBACK|STOCK:0',
          ],
          hints: [
            'Tambahkan klausa `FOR UPDATE` di bagian paling akhir perintah `SELECT`.',
            'Urutan kolom: `id, sku, stock` dari tabel `products` untuk `sku = \'ROT-01\'`.',
          ],
          solution: `const sql = \`
  SELECT id, sku, stock
  FROM products
  WHERE sku = 'ROT-01'
  FOR UPDATE;
\`;

function runRowLockSim(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^select\\s+id\\s*,\\s*sku\\s*,\\s*stock\\s+from\\s+products\\s+where\\s+sku\\s*=\\s*'ROT-01'(?:\\s+for\\s+update)?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Periksa SELECT id, sku, stock FROM products WHERE sku = \\'ROT-01\\' FOR UPDATE;');
    return;
  }
  const locked = /\\bfor\\s+update$/i.test(clean);
  if (!locked) {
    console.log('RACE_CONDITION:KASIR_A_DAN_B_SAMA_SAMA_LIHAT_STOK_1|STOCK:-1');
    return;
  }
  console.log('KASIR_A:COMMIT|STOCK:0');
  console.log('KASIR_B:ROLLBACK|STOCK:0');
}

runRowLockSim(sql);`,
        },
        {
          id: 'f15-m6-ex3',
          title: 'Cegah Deadlock dengan Pengurutan SKU Sebelum FOR UPDATE',
          difficulty: 3,
          language: 'javascript',
          instruction:
            'Dua kasir sama-sama membeli `KPI-01` dan `ROT-01` bersamaan. Isi variabel `sql` untuk mengambil `id`, `sku`, `stock` dari `products` dengan syarat `sku IN (\'KPI-01\', \'ROT-01\')` (urutan isi `IN` bebas), **wajib diurutkan** `ORDER BY sku ASC` (`ASC` opsional), lalu dikunci `FOR UPDATE`.\nOutput yang diharapkan:\n- `LOCK_ORDER:KPI-01,ROT-01`\n- `DEADLOCK_RISK:NONE`',
          starterCode: `// TODO: kunci KPI-01 dan ROT-01 secara berurutan (ORDER BY sku ASC FOR UPDATE)
const sql = \`

\`;

function runDeadlockGuard(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const hasSelect = /^select\\s+id\\s*,\\s*sku\\s*,\\s*stock\\s+from\\s+products\\s+where\\s+/i.test(clean);
  const hasIn = /sku\\s+in\\s*\\(\\s*(?:'KPI-01'\\s*,\\s*'ROT-01'|'ROT-01'\\s*,\\s*'KPI-01')\\s*\\)/i.test(clean);
  const hasOrder = /order\\s+by\\s+sku(?:\\s+asc)?\\s+for\\s+update$/i.test(clean);
  if (!hasSelect || !hasIn) {
    console.log('ERROR: Periksa SELECT id, sku, stock FROM products WHERE sku IN (\\'KPI-01\\', \\'ROT-01\\')');
    return;
  }
  if (!hasOrder) {
    console.log('ERROR: Wajib tambahkan ORDER BY sku ASC FOR UPDATE untuk mencegah deadlock!');
    return;
  }
  console.log('LOCK_ORDER:KPI-01,ROT-01');
  console.log('DEADLOCK_RISK:NONE');
}

runDeadlockGuard(sql);`,
          expectedOutput: ['LOCK_ORDER:KPI-01,ROT-01', 'DEADLOCK_RISK:NONE'],
          hints: [
            'Pastikan klausa `ORDER BY sku ASC` diletakkan tepat sebelum `FOR UPDATE`.',
            'Urutan penulisan di dalam `IN (...)` bebas, karena `ORDER BY sku ASC` yang menentukan urutan kunci.',
          ],
          solution: `const sql = \`
  SELECT id, sku, stock
  FROM products
  WHERE sku IN ('KPI-01', 'ROT-01')
  ORDER BY sku ASC
  FOR UPDATE;
\`;

function runDeadlockGuard(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const hasSelect = /^select\\s+id\\s*,\\s*sku\\s*,\\s*stock\\s+from\\s+products\\s+where\\s+/i.test(clean);
  const hasIn = /sku\\s+in\\s*\\(\\s*(?:'KPI-01'\\s*,\\s*'ROT-01'|'ROT-01'\\s*,\\s*'KPI-01')\\s*\\)/i.test(clean);
  const hasOrder = /order\\s+by\\s+sku(?:\\s+asc)?\\s+for\\s+update$/i.test(clean);
  if (!hasSelect || !hasIn) {
    console.log('ERROR: Periksa SELECT id, sku, stock FROM products WHERE sku IN (\\'KPI-01\\', \\'ROT-01\\')');
    return;
  }
  if (!hasOrder) {
    console.log('ERROR: Wajib tambahkan ORDER BY sku ASC FOR UPDATE untuk mencegah deadlock!');
    return;
  }
  console.log('LOCK_ORDER:KPI-01,ROT-01');
  console.log('DEADLOCK_RISK:NONE');
}

runDeadlockGuard(sql);`,
        },
      ],
      pitfalls: [
        {
          title: 'Membiarkan blok BEGIN terbuka terlalu lama',
          mistake: 'Membuka transaksi BEGIN lalu mengetik santai di terminal atau menunggu panggilan lambat di luar database sehingga kasir lain ikut macet menunggu kunci.',
          industryFix: 'Jaga blok transaksi sesingkat mungkin; segera panggil COMMIT atau ROLLBACK begitu operasi SQL selesai.',
        },
        {
          title: 'Mengunci baris tanpa urutan yang konsisten',
          mistake: 'Mengandalkan urutan klik pengguna saat memanggil FOR UPDATE pada beberapa produk sekaligus.',
          industryFix: 'Selalu urutkan baris yang dikunci berdasarkan abjad SKU atau ID (ORDER BY sku ASC FOR UPDATE).',
        },
      ],
    },
    {
      id: 'f15-m7',
      code: '15.7',
      title: 'Backup & Restore Dasar: pg_dump (-f / -Fc) & pg_restore',
      summary:
        'Setelah ini kamu bisa membuat cadangan database PostgreSQL dalam format teks SQL maupun arsip terkompresi Custom (-Fc) memakai flag -f (bebas bug UTF-16 LE BOM PowerShell 5.1) serta menguji pemulihan ke database terpisah memakai pg_restore.',
      estimatedMinutes: 35,
      windowsPowerShellNote:
        'PERINGATAN KRITIS PowerShell 5.1: DILARANG menulis "pg_dump ... > backup.sql"! Di Windows PowerShell 5.1, operator redirection ">" menulis output sebagai UTF-16 LE dengan BOM sehingga file backup gagal saat dipulihkan lewat psql/pg_restore. WAJIB selalu gunakan flag "-f", misalnya "pg_dump.exe -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f backup_tokokarsa.sql".',
      paragraphs: [
        'Sebaik apa pun constraint dan transaksi ACID yang kamu pasang, kerusakan disk atau salah menjalankan perintah `DROP TABLE` tetap bisa terjadi. Karena itu setiap database wajib memiliki cadangan (**backup**) rutin—dan yang tidak kalah penting, cadangan itu harus pernah **diuji restore** ke database terpisah agar kamu yakin filenya benar-benar sehat.',
        'Alat resmi bawaan PostgreSQL untuk mencadangkan database adalah `pg_dump` (di Windows: `pg_dump.exe`). Ada dua format utama yang wajib kamu kuasai: (1) **Plain SQL** (`-f backup_tokokarsa.sql`) yang berisi teks perintah `CREATE TABLE` dan `INSERT`/`COPY` sehingga mudah dibaca manusia dan dipulihkan memakai `psql.exe -f`; serta (2) **Custom Binary Format** (`-Fc -f backup_tokokarsa.dump`) yang otomatis terkompresi lebih kecil, mendukung pemulihan selektif per tabel, dan dipulihkan memakai `pg_restore`.',
        'Perhatikan perbedaan penting bagi pengguna Windows PowerShell 5.1! Banyak tutorial di internet menulis `pg_dump ... > backup.sql`. **JANGAN ikuti pola `>` tersebut di PowerShell 5.1!** Di PowerShell 5.1, operator `>` mengubah teks menjadi encoding **UTF-16 LE BOM** (berbeda dengan UTF-8 yang diharapkan PostgreSQL) sehingga saat di-restore file langsung gagal dibaca. Gunakan selalu flag resmi `-f nama_file` agar `pg_dump` sendiri yang menulis file langsung secara bersih tanpa melewati redirection PowerShell.',
        'Aturan emas saat menguji pemulihan (`restore`): **jangan pernah langsung menimpa database aktif `tokokarsa_dev`!** Buatlah database uji kosong seperti `tokokarsa_restore`, pulihkan file `.dump` ke sana memakai `pg_restore -U tokokarsa -h localhost -p 5432 -d tokokarsa_restore backup_tokokarsa.dump`, lalu periksa jumlah baris `products` dan `transactions`. Jika suatu saat kamu perlu **mengulang restore** ke database uji `tokokarsa_restore` yang sudah terisi tabel lama, tambahkan opsi `--clean --if-exists` agar objek lama dihapus rapi dulu sebelum diisi ulang. Setelah terbukti cocok, barulah kamu yakin cadanganmu dapat diandalkan.',
        'Coba sendiri: kerjakan 3 latihan perintah CLI di bawah ini untuk membuat backup Plain SQL ber-flag `-f`, backup Custom `-Fc`, dan perintah uji `pg_restore` ke database `tokokarsa_restore`.',
      ],
      analogy:
        'Backup tanpa pernah diuji restore ibarat menyimpan kunci cadangan brankas di dalam brankas itu sendiri: terlihat aman sampai suatu hari benar-benar darurat. Flag `-f` memastikan berkas cadangan ditulis rapi langsung oleh mesin PostgreSQL tanpa dirusak oleh kurir PowerShell.',
      bullets: [
        'WAJIB gunakan flag `-f nama_file` pada `pg_dump` — DILARANG memakai redirection `>` di Windows PowerShell 5.1 karena menghasilkan UTF-16 LE BOM yang gagal di-restore.',
        'Format Plain SQL (`-f backup.sql`) mudah dibaca dan dipulihkan dengan `psql -f`; format Custom (`-Fc -f backup.dump`) lebih ringkas dan dipulihkan dengan `pg_restore`.',
        'Selalu uji pemulihan ke database terpisah seperti `tokokarsa_restore`, jangan langsung menimpa `tokokarsa_dev`. Saat mengulang restore ke database uji yang sudah terisi, tambahkan `--clean --if-exists`.',
        'Jika `pg_dump.exe` atau `pg_restore.exe` tidak dikenali di PowerShell, pastikan `C:\\Program Files\\PostgreSQL\\16\\bin` ada di PATH Windows.',
      ],
      table: {
        caption: 'Perbandingan Format Backup PostgreSQL',
        headers: ['Format', 'Perintah Backup (Aman)', 'Alat Restore', 'Kelebihan'],
        rows: [
          ['Plain SQL', '`pg_dump.exe ... -f backup_tokokarsa.sql`', '`psql.exe ... -f backup_tokokarsa.sql`', 'Teks terbaca langsung di VS Code'],
          ['Custom (`-Fc`)', '`pg_dump.exe ... -Fc -f backup_tokokarsa.dump`', '`pg_restore.exe ... -d tokokarsa_restore backup_tokokarsa.dump`', 'Terkompresi kecil, bisa pilih tabel tertentu'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Perintah Aman pg_dump (-f / -Fc) & Uji pg_restore',
        language: 'bash',
        caption: 'Seluruh perintah memakai flag -f sehingga 100% aman di PowerShell 5.1, macOS, maupun Linux.',
        lines: [
          {
            code: 'pg_dump.exe -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f backup_tokokarsa.sql',
            syntaxFocus: 'Backup Plain SQL (-f)',
            explanation: 'Menyimpan struktur dan seluruh isi tabel tokokarsa_dev langsung ke file UTF-8 backup_tokokarsa.sql tanpa memakai operator >.',
            whyUsed: 'Menghindari jebakan UTF-16 LE BOM PowerShell 5.1 yang merusak file backup.',
          },
          {
            code: 'pg_dump.exe -U tokokarsa -h localhost -p 5432 -Fc -d tokokarsa_dev -f backup_tokokarsa.dump',
            syntaxFocus: 'Backup Custom Format (-Fc -f)',
            explanation: 'Menghasilkan arsip biner terkompresi yang siap dipulihkan dengan pg_restore.',
            whyUsed: 'Standar produksi untuk backup efisien dan pemulihan selektif.',
          },
          {
            code: 'pg_restore.exe -U tokokarsa -h localhost -p 5432 -d tokokarsa_restore backup_tokokarsa.dump',
            syntaxFocus: 'Uji Restore ke Database Terpisah',
            explanation: 'Memulihkan isi arsip backup ke database latihan tokokarsa_restore tanpa menyentuh tokokarsa_dev. Jika mengulang restore ke database uji yang sudah terisi, tambahkan opsi --clean --if-exists.',
            whyUsed: 'Membuktikan file cadangan benar-benar utuh dan bisa dipakai saat darurat.',
          },
        ],
      },
      exercises: [
        {
          id: 'f15-m7-ex1',
          title: 'Tulis Perintah Backup Plain SQL Aman (Flag -f)',
          difficulty: 1,
          language: 'javascript',
          instruction:
            'Isi variabel `cmd` dengan perintah `pg_dump` (boleh `pg_dump` atau `pg_dump.exe`) untuk mencadangkan database `tokokarsa_dev` milik user `tokokarsa` di `localhost` port `5432` ke file `backup_tokokarsa.sql` menggunakan flag `-f`.\n- **DILARANG** memakai operator redirection `>` (PowerShell 5.1 UTF-16 LE BOM).\n- Urutan flag `-U`, `-h`, `-p`, `-d`, `-f` bebas.\nOutput yang diharapkan: `BACKUP_PLAIN_OK:backup_tokokarsa.sql`.',
          starterCode: `// TODO: tulis perintah pg_dump memakai flag -f (JANGAN pakai operator >)
const cmd = \`

\`;

function checkPlainDump(input) {
  const clean = input.trim().replace(/\\s+/g, ' ');
  if (/>/.test(clean)) {
    console.log('ERROR: DILARANG memakai > di PowerShell 5.1 karena menghasilkan UTF-16 LE BOM! Gunakan flag -f.');
    return;
  }
  const hasBin = /^(?:pg_dump|pg_dump\\.exe)\\b/i.test(clean);
  const hasUser = /-U\\s+tokokarsa\\b/.test(clean);
  const hasHost = /-h\\s+localhost\\b/i.test(clean);
  const hasPort = /-p\\s+5432\\b/.test(clean);
  const hasDb = /(?:(?:-d\\s+|--dbname=)tokokarsa_dev\\b|(?:^|\\s)tokokarsa_dev(?=\\s|$))/.test(clean) && !/(?:-[UhpfF])\\s+tokokarsa_dev\\b/.test(clean);
  const hasFile = /(?:-f\\s+|--file=)backup_tokokarsa\\.sql(?=\\s|$)/.test(clean);
  if (!hasBin || !hasUser || !hasHost || !hasPort || !hasDb || !hasFile) {
    console.log('ERROR: Pastikan ada pg_dump, -U tokokarsa, -h localhost, -p 5432, -d tokokarsa_dev, dan -f backup_tokokarsa.sql');
    return;
  }
  console.log('BACKUP_PLAIN_OK:backup_tokokarsa.sql');
}

checkPlainDump(cmd);`,
          expectedOutput: ['BACKUP_PLAIN_OK:backup_tokokarsa.sql'],
          hints: [
            'Contoh pola: `pg_dump -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f backup_tokokarsa.sql`',
            'Pastikan memakai `-f backup_tokokarsa.sql`, bukan `> backup_tokokarsa.sql`.',
          ],
          solution: `const cmd = \`pg_dump -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f backup_tokokarsa.sql\`;

function checkPlainDump(input) {
  const clean = input.trim().replace(/\\s+/g, ' ');
  if (/>/.test(clean)) {
    console.log('ERROR: DILARANG memakai > di PowerShell 5.1 karena menghasilkan UTF-16 LE BOM! Gunakan flag -f.');
    return;
  }
  const hasBin = /^(?:pg_dump|pg_dump\\.exe)\\b/i.test(clean);
  const hasUser = /-U\\s+tokokarsa\\b/.test(clean);
  const hasHost = /-h\\s+localhost\\b/i.test(clean);
  const hasPort = /-p\\s+5432\\b/.test(clean);
  const hasDb = /(?:(?:-d\\s+|--dbname=)tokokarsa_dev\\b|(?:^|\\s)tokokarsa_dev(?=\\s|$))/.test(clean) && !/(?:-[UhpfF])\\s+tokokarsa_dev\\b/.test(clean);
  const hasFile = /(?:-f\\s+|--file=)backup_tokokarsa\\.sql(?=\\s|$)/.test(clean);
  if (!hasBin || !hasUser || !hasHost || !hasPort || !hasDb || !hasFile) {
    console.log('ERROR: Pastikan ada pg_dump, -U tokokarsa, -h localhost, -p 5432, -d tokokarsa_dev, dan -f backup_tokokarsa.sql');
    return;
  }
  console.log('BACKUP_PLAIN_OK:backup_tokokarsa.sql');
}

checkPlainDump(cmd);`,
        },
        {
          id: 'f15-m7-ex2',
          title: 'Tulis Perintah Backup Custom Format (-Fc -f)',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Isi variabel `cmd` dengan perintah `pg_dump` (boleh `pg_dump` atau `pg_dump.exe`) dalam format biner terkompresi **Custom** (`-Fc` atau `--format=custom`) untuk mencadangkan `tokokarsa_dev` (`-U tokokarsa`, `-h localhost`, `-p 5432`) ke file `backup_tokokarsa.dump` memakai flag `-f`.\n- **DILARANG** memakai `>`.\nOutput yang diharapkan: `BACKUP_CUSTOM_OK:backup_tokokarsa.dump`.',
          starterCode: `// TODO: tulis perintah pg_dump format Custom (-Fc) memakai flag -f ke backup_tokokarsa.dump
const cmd = \`

\`;

function checkCustomDump(input) {
  const clean = input.trim().replace(/\\s+/g, ' ');
  if (/>/.test(clean)) {
    console.log('ERROR: DILARANG memakai > di PowerShell 5.1 karena menghasilkan UTF-16 LE BOM! Gunakan flag -f.');
    return;
  }
  const hasBin = /^(?:pg_dump|pg_dump\\.exe)\\b/i.test(clean);
  const hasCustom = /(?:-F\\s*c|--format=(?:c|custom))\\b/.test(clean);
  const hasUser = /-U\\s+tokokarsa\\b/.test(clean);
  const hasHost = /-h\\s+localhost\\b/i.test(clean);
  const hasPort = /-p\\s+5432\\b/.test(clean);
  const hasDb = /(?:(?:-d\\s+|--dbname=)tokokarsa_dev\\b|(?:^|\\s)tokokarsa_dev(?=\\s|$))/.test(clean) && !/(?:-[UhpfF])\\s+tokokarsa_dev\\b/.test(clean);
  const hasFile = /(?:-f\\s+|--file=)backup_tokokarsa\\.dump(?=\\s|$)/.test(clean);
  if (!hasBin || !hasCustom || !hasUser || !hasHost || !hasPort || !hasDb || !hasFile) {
    console.log('ERROR: Pastikan menyertakan pg_dump, -Fc, -U tokokarsa, -h localhost, -p 5432, -d tokokarsa_dev, dan -f backup_tokokarsa.dump');
    return;
  }
  console.log('BACKUP_CUSTOM_OK:backup_tokokarsa.dump');
}

checkCustomDump(cmd);`,
          expectedOutput: ['BACKUP_CUSTOM_OK:backup_tokokarsa.dump'],
          hints: [
            'Tambahkan flag `-Fc` (atau `--format=custom`) agar hasil cadangan terkompresi dan cocok untuk `pg_restore`.',
            'Pastikan nama file tujuan tepat `backup_tokokarsa.dump` lewat flag `-f`.',
          ],
          solution: `const cmd = \`pg_dump -U tokokarsa -h localhost -p 5432 -Fc -d tokokarsa_dev -f backup_tokokarsa.dump\`;

function checkCustomDump(input) {
  const clean = input.trim().replace(/\\s+/g, ' ');
  if (/>/.test(clean)) {
    console.log('ERROR: DILARANG memakai > di PowerShell 5.1 karena menghasilkan UTF-16 LE BOM! Gunakan flag -f.');
    return;
  }
  const hasBin = /^(?:pg_dump|pg_dump\\.exe)\\b/i.test(clean);
  const hasCustom = /(?:-F\\s*c|--format=(?:c|custom))\\b/.test(clean);
  const hasUser = /-U\\s+tokokarsa\\b/.test(clean);
  const hasHost = /-h\\s+localhost\\b/i.test(clean);
  const hasPort = /-p\\s+5432\\b/.test(clean);
  const hasDb = /(?:(?:-d\\s+|--dbname=)tokokarsa_dev\\b|(?:^|\\s)tokokarsa_dev(?=\\s|$))/.test(clean) && !/(?:-[UhpfF])\\s+tokokarsa_dev\\b/.test(clean);
  const hasFile = /(?:-f\\s+|--file=)backup_tokokarsa\\.dump(?=\\s|$)/.test(clean);
  if (!hasBin || !hasCustom || !hasUser || !hasHost || !hasPort || !hasDb || !hasFile) {
    console.log('ERROR: Pastikan menyertakan pg_dump, -Fc, -U tokokarsa, -h localhost, -p 5432, -d tokokarsa_dev, dan -f backup_tokokarsa.dump');
    return;
  }
  console.log('BACKUP_CUSTOM_OK:backup_tokokarsa.dump');
}

checkCustomDump(cmd);`,
        },
        {
          id: 'f15-m7-ex3',
          title: 'Tulis Perintah Uji Restore ke Database tokokarsa_restore',
          difficulty: 3,
          language: 'javascript',
          instruction:
            'Isi variabel `cmd` dengan perintah `pg_restore` (boleh `pg_restore` atau `pg_restore.exe`) untuk memulihkan file `backup_tokokarsa.dump` ke database uji terpisah **`tokokarsa_restore`** (`-U tokokarsa`, `-h localhost`, `-p 5432`).\n- Jangan memulihkan langsung ke database aktif `tokokarsa_dev`.\nOutput yang diharapkan: `RESTORE_OK:tokokarsa_restore<-backup_tokokarsa.dump`.',
          starterCode: `// TODO: pulihkan backup_tokokarsa.dump ke database uji tokokarsa_restore memakai pg_restore
const cmd = \`

\`;

function checkRestore(input) {
  const clean = input.trim().replace(/\\s+/g, ' ');
  if (/-d\\s+tokokarsa_dev\\b/.test(clean)) {
    console.log('ERROR: Jangan langsung menimpa database aktif tokokarsa_dev! Uji restore ke tokokarsa_restore.');
    return;
  }
  const hasBin = /^(?:pg_restore|pg_restore\\.exe)\\b/i.test(clean);
  const hasUser = /-U\\s+tokokarsa\\b/.test(clean);
  const hasHost = /-h\\s+localhost\\b/i.test(clean);
  const hasPort = /-p\\s+5432\\b/.test(clean);
  const hasDb = /-d\\s+tokokarsa_restore\\b/.test(clean);
  const hasFile = /\\bbackup_tokokarsa\\.dump\\b/.test(clean);
  if (!hasBin || !hasUser || !hasHost || !hasPort || !hasDb || !hasFile) {
    console.log('ERROR: Periksa pg_restore, -U tokokarsa, -h localhost, -p 5432, -d tokokarsa_restore, dan backup_tokokarsa.dump');
    return;
  }
  console.log('RESTORE_OK:tokokarsa_restore<-backup_tokokarsa.dump');
}

checkRestore(cmd);`,
          expectedOutput: ['RESTORE_OK:tokokarsa_restore<-backup_tokokarsa.dump'],
          hints: [
            'Gunakan `pg_restore` (bukan `pg_dump`) dan arahkan `-d` ke `tokokarsa_restore`.',
            'Cantumkan nama file `backup_tokokarsa.dump` di akhir perintah.',
          ],
          solution: `const cmd = \`pg_restore -U tokokarsa -h localhost -p 5432 -d tokokarsa_restore backup_tokokarsa.dump\`;

function checkRestore(input) {
  const clean = input.trim().replace(/\\s+/g, ' ');
  if (/-d\\s+tokokarsa_dev\\b/.test(clean)) {
    console.log('ERROR: Jangan langsung menimpa database aktif tokokarsa_dev! Uji restore ke tokokarsa_restore.');
    return;
  }
  const hasBin = /^(?:pg_restore|pg_restore\\.exe)\\b/i.test(clean);
  const hasUser = /-U\\s+tokokarsa\\b/.test(clean);
  const hasHost = /-h\\s+localhost\\b/i.test(clean);
  const hasPort = /-p\\s+5432\\b/.test(clean);
  const hasDb = /-d\\s+tokokarsa_restore\\b/.test(clean);
  const hasFile = /\\bbackup_tokokarsa\\.dump\\b/.test(clean);
  if (!hasBin || !hasUser || !hasHost || !hasPort || !hasDb || !hasFile) {
    console.log('ERROR: Periksa pg_restore, -U tokokarsa, -h localhost, -p 5432, -d tokokarsa_restore, dan backup_tokokarsa.dump');
    return;
  }
  console.log('RESTORE_OK:tokokarsa_restore<-backup_tokokarsa.dump');
}

checkRestore(cmd);`,
        },
      ],
      pitfalls: [
        {
          title: 'Memakai pg_dump ... > backup.sql di Windows PowerShell 5.1',
          mistake: 'Mengalihkan keluaran pg_dump dengan operator ">" sehingga PowerShell menyimpannya dalam format UTF-16 LE BOM yang rusak saat di-restore.',
          industryFix: 'Selalu pakai flag resmi -f (pg_dump.exe ... -f backup.sql atau -Fc -f backup.dump) pada PowerShell 5.1, macOS, dan Linux.',
        },
        {
          title: 'Mencoba membuka file .dump memakai psql -f',
          mistake: 'Menjalankan psql.exe -f backup_tokokarsa.dump yang berisi format biner terkompresi sehingga muncul error syntax.',
          industryFix: 'File .sql (Plain) dipulihkan dengan psql -f, sedangkan file .dump (Custom -Fc) dipulihkan dengan pg_restore.',
        },
      ],
    },
  ],
  challenge: {
    title: 'Lengkapi Skrip Database Lanjutan TokoKarsa (CTE, UPSERT, GIN & ACID)',
    fileName: 'tokokarsa_lanjut.sql',
    language: 'sql',
    context:
      'Skrip SQL ini menggabungkan fitur utama F15 pada skema TokoKarsa: CTE ranking produk terlaris, UPSERT restock, index pencarian trigram, serta transaksi checkout anti race-condition. Lengkapi 6 bagian kosong (b1–b6).',
    lines: [
      {
        lineNumber: 1,
        parts: [
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: ' ranked_sales AS (' },
        ],
      },
      {
        lineNumber: 2,
        parts: [
          { type: 'text', value: '  SELECT product_id, SUM(qty * unit_price) AS rev, ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: ' OVER (ORDER BY SUM(qty * unit_price) DESC) AS sales_rank' },
        ],
      },
      {
        lineNumber: 3,
        parts: [{ type: 'text', value: '  FROM transaction_items GROUP BY product_id' }],
      },
      {
        lineNumber: 4,
        parts: [{ type: 'text', value: ') SELECT product_id, rev, sales_rank FROM ranked_sales;' }],
      },
      {
        lineNumber: 5,
        parts: [
          { type: 'text', value: "INSERT INTO products (sku, name, price, stock) VALUES ('KPI-01', 'Kopi Arabika 250g', 50000, 5) " },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: ' (sku) DO UPDATE SET stock = products.stock + EXCLUDED.stock;' },
        ],
      },
      {
        lineNumber: 6,
        parts: [
          { type: 'text', value: 'CREATE INDEX idx_products_name_fts ON products USING ' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: " (to_tsvector('indonesian', name));" },
        ],
      },
      {
        lineNumber: 7,
        parts: [
          { type: 'text', value: "BEGIN; SELECT id, sku, stock FROM products WHERE sku = 'ROT-01' " },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: ';' },
        ],
      },
      {
        lineNumber: 8,
        parts: [
          { type: 'text', value: '-- Jika stok ternyata 0, batalkan seluruh langkah transaksi:' },
        ],
      },
      {
        lineNumber: 9,
        parts: [
          { type: 'blank', blankId: 'b6' },
          { type: 'text', value: ';' },
        ],
      },
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'cte',
        acceptedAnswers: ['with'],
        hint: 'Kata kunci SQL pembuka Common Table Expression (CTE) sebelum nama tabel sementara.',
        widthCh: 8,
      },
      b2: {
        id: 'b2',
        placeholder: 'window fn',
        acceptedAnswers: ['row_number()'],
        hint: 'Window function untuk memberi nomor urut peringkat unik (1, 2, 3, ...).',
        widthCh: 15,
      },
      b3: {
        id: 'b3',
        placeholder: 'upsert',
        acceptedAnswers: ['on conflict'],
        hint: 'Klausa PostgreSQL untuk menangani bentrok SKU pada INSERT (UPSERT).',
        widthCh: 14,
      },
      b4: {
        id: 'b4',
        placeholder: 'index',
        acceptedAnswers: ['gin'],
        hint: 'Jenis index terbalik PostgreSQL yang dipakai bersama Full-Text Search (to_tsvector) maupun trigram.',
        widthCh: 8,
      },
      b5: {
        id: 'b5',
        placeholder: 'row lock',
        acceptedAnswers: ['for update'],
        hint: 'Klausa penguncian baris eksklusif agar 2 kasir tidak menjual barang terakhir bersamaan.',
        widthCh: 13,
      },
      b6: {
        id: 'b6',
        placeholder: 'batal tx',
        acceptedAnswers: ['rollback'],
        hint: 'Perintah untuk membatalkan seluruh perubahan di dalam blok BEGIN saat syarat tidak terpenuhi.',
        widthCh: 11,
      },
    },
    expectedOutput: [
      '[OK] CTE ranked_sales dan ROW_NUMBER() menyusun peringkat produk terlaris TokoKarsa.',
      '[OK] UPSERT ON CONFLICT (sku) dan index GIN Full-Text Search terpasang rapi.',
      '[OK] Blok BEGIN ... SELECT ... FOR UPDATE ... ROLLBACK mencegah stok minus.',
    ],
  },
  scratchMission: {
    title: 'Tulis Skrip Database Lanjutan Lengkap TokoKarsa dari Nol',
    milestoneName: 'Milestone 15 · Migrasi, Analitik, Trigger, Pencarian & ACID',
    scenario:
      'Tulis satu file SQL utuh `f15_tokokarsa_advanced.sql` yang memperluas skema TokoKarsa F14: tabel pelacak `schema_migrations`, tabel audit `stock_audit_logs` (bebas FLOAT/REAL/DOUBLE), query CTE + Window Function memakai snapshot `unit_price`, `VIEW` produk aktif, `UPSERT` restock `KPI-01`, `TRIGGER` audit stok otomatis, index `GIN` pencarian `pg_trgm`/FTS, serta blok transaksi ACID anti-deadlock (`ORDER BY sku ASC FOR UPDATE`).',
    fileName: 'f15_tokokarsa_advanced.sql',
    runnableInSandbox: false,
    requirements: [
      'Buat tabel `schema_migrations` (`IF NOT EXISTS`) dengan kolom waktu `TIMESTAMPTZ`.',
      'Buat tabel `stock_audit_logs` bertipe angka bulat `BIGINT`/`INTEGER` dan `TIMESTAMPTZ` (dilarang `FLOAT`/`REAL`/`DOUBLE`).',
      'Tulis query laporan memakai CTE (`WITH ... AS (`) dan Window Function (`ROW_NUMBER()` atau `RANK()` dengan `OVER (`) memakai snapshot `unit_price`.',
      'Buat `VIEW` (misal `v_active_products`) yang menyaring `deleted_at IS NULL`.',
      'Tulis `UPSERT` pada `products` memakai `ON CONFLICT (sku) DO UPDATE` dan `EXCLUDED.`.',
      'Buat fungsi PL/pgSQL (`RETURNS TRIGGER`) dan `CREATE TRIGGER ... FOR EACH ROW` yang menulis ke `stock_audit_logs`.',
      'Pasang `CREATE INDEX` bertipe `USING GIN` dengan `gin_trgm_ops` atau `to_tsvector`.',
      'Tulis blok transaksi ACID (`BEGIN`, `ORDER BY sku`, `FOR UPDATE`, `COMMIT`) memakai tabel skema F14–F15 (`products`, `transactions`, `transaction_items`), bukan nama tabel lama (`order_items`/`sale_items`).',
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Siapkan Tabel schema_migrations & stock_audit_logs',
        instruction:
          'Buat kedua tabel baru dengan `IF NOT EXISTS`, gunakan `BIGINT`/`INTEGER` untuk angka stok dan `TIMESTAMPTZ` untuk stempel waktu (jangan pernah memakai `FLOAT`/`REAL`/`DOUBLE`).',
        whyItMatters:
          'Fondasi agar perubahan struktur terlacak dan setiap perubahan stok punya buku audit permanen.',
        syntaxTip:
          'CREATE TABLE IF NOT EXISTS schema_migrations (filename TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW());',
        ruleIds: ['r1', 'r2'],
      },
      {
        stepNumber: 2,
        title: 'Tambahkan CTE Ranking, VIEW Aktif & UPSERT Restock',
        instruction:
          'Tulis CTE `WITH ... AS (` dengan `ROW_NUMBER()` atau `RANK()` memakai `unit_price`, buat `VIEW` dengan `deleted_at IS NULL`, serta `INSERT INTO products ... ON CONFLICT (sku) DO UPDATE ... EXCLUDED.`.',
        whyItMatters:
          'Menggabungkan pelaporan omzet historis, penyaringan arsip terpusat, dan restock idempoten.',
        syntaxTip:
          'WITH product_sales AS (...) SELECT ..., ROW_NUMBER() OVER (ORDER BY ...) FROM product_sales;',
        ruleIds: ['r3', 'r4', 'r5'],
      },
      {
        stepNumber: 3,
        title: 'Pasang TRIGGER Audit Stok & Index Pencarian GIN',
        instruction:
          'Buat fungsi `log_stock_change()` (`RETURNS TRIGGER`) yang melakukan `INSERT INTO stock_audit_logs`, ikatkan lewat `CREATE TRIGGER ... FOR EACH ROW`, dan tambahkan `CREATE INDEX ... USING GIN`.',
        whyItMatters:
          'Otomasi jejak audit di mesin database dan pencarian nama produk yang cepat meski data membesar.',
        syntaxTip:
          'CREATE INDEX IF NOT EXISTS idx_products_name_trgm ON products USING GIN (name gin_trgm_ops);',
        ruleIds: ['r6', 'r7'],
      },
      {
        stepNumber: 4,
        title: 'Tulis Blok Transaksi Checkout ACID Anti-Deadlock',
        instruction:
          'Awali `BEGIN;`, kunci produk berurutan dengan `ORDER BY sku ASC FOR UPDATE`, kurangi stok dengan syarat `AND stock >= ...`, lalu tutup dengan `COMMIT;`.',
        whyItMatters:
          'Mencegah stok minus, transaksi gantung, dan deadlock saat 2 kasir bekerja bersamaan.',
        syntaxTip:
          "BEGIN;\nSELECT id, sku, stock FROM products WHERE sku IN ('KPI-01', 'ROT-01') ORDER BY sku ASC FOR UPDATE;\nCOMMIT;",
        ruleIds: ['r8'],
      },
    ],
    starterCode: `-- Skrip Database Lanjutan TokoKarsa POS (F15)

-- 1. Tabel schema_migrations (TIMESTAMPTZ)

-- 2. Tabel stock_audit_logs (BIGINT/INTEGER, TIMESTAMPTZ, bebas FLOAT)

-- 3. CTE + Window Function (unit_price)

-- 4. VIEW produk aktif (deleted_at IS NULL)

-- 5. UPSERT restock KPI-01 (ON CONFLICT (sku) DO UPDATE + EXCLUDED)

-- 6. Fungsi RETURNS TRIGGER + CREATE TRIGGER ke stock_audit_logs

-- 7. CREATE INDEX ... USING GIN (pg_trgm / Full-Text Search)

-- 8. Blok transaksi ACID anti-deadlock (BEGIN ... ORDER BY sku ... FOR UPDATE ... COMMIT)
`,
    solutionCode: `-- Skrip Database Lanjutan TokoKarsa POS (F15)

CREATE TABLE IF NOT EXISTS schema_migrations (
  filename TEXT PRIMARY KEY,
  applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS stock_audit_logs (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  old_stock INTEGER NOT NULL,
  new_stock INTEGER NOT NULL,
  delta_stock INTEGER NOT NULL,
  reason TEXT NOT NULL DEFAULT 'UPDATE',
  changed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

WITH product_sales AS (
  SELECT product_id, SUM(qty * unit_price) AS total_revenue
  FROM transaction_items
  GROUP BY product_id
)
SELECT p.sku,
       p.name,
       ps.total_revenue,
       ROW_NUMBER() OVER (ORDER BY ps.total_revenue DESC, p.sku ASC) AS sales_rank
FROM product_sales ps
INNER JOIN products p ON p.id = ps.product_id;

CREATE OR REPLACE VIEW v_active_products AS
SELECT sku, name, price, stock
FROM products
WHERE deleted_at IS NULL;

INSERT INTO products (sku, name, price, stock, category_id)
VALUES ('KPI-01', 'Kopi Arabika 250g', 50000, 5, 1)
ON CONFLICT (sku) DO UPDATE
SET price = EXCLUDED.price,
    stock = products.stock + EXCLUDED.stock;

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

CREATE TRIGGER trg_audit_product_stock
AFTER UPDATE OF stock ON products
FOR EACH ROW
EXECUTE FUNCTION log_stock_change();

CREATE INDEX IF NOT EXISTS idx_products_name_trgm
  ON products USING GIN (name gin_trgm_ops);

BEGIN;
  SELECT id, sku, stock
  FROM products
  WHERE sku IN ('KPI-01', 'ROT-01')
  ORDER BY sku ASC
  FOR UPDATE;
  UPDATE products
  SET stock = stock - 1
  WHERE sku = 'ROT-01' AND stock >= 1;
COMMIT;
`,
    rules: [
      {
        id: 'r1',
        label: 'Membuat tabel schema_migrations dengan TIMESTAMPTZ',
        anyPatterns: [],
        allRegexPatterns: [
          'create\\s+table\\s+if\\s+not\\s+exists\\s+schema_migrations',
          '(?:\\btimestamptz\\b|\\btimestamp\\s+with\\s+time\\s+zone\\b)',
        ],
      },
      {
        id: 'r2',
        label: 'Membuat tabel stock_audit_logs (BIGINT/INTEGER, TIMESTAMPTZ, bebas FLOAT/REAL/DOUBLE)',
        anyPatterns: [],
        allRegexPatterns: [
          'create\\s+table\\s+(?:if\\s+not\\s+exists\\s+)?stock_audit_logs',
          '\\b(?:bigint|integer)\\b',
          '(?:\\btimestamptz\\b|\\btimestamp\\s+with\\s+time\\s+zone\\b)',
          '^(?![\\s\\S]*\\b(?:float\\d*|real|double)\\b)',
        ],
      },
      {
        id: 'r3',
        label: 'Menulis CTE (WITH) dan Window Function (ROW_NUMBER/RANK + OVER) memakai unit_price',
        anyPatterns: [],
        allRegexPatterns: [
          '\\bwith\\s+[a-z_][a-z0-9_]*\\s+as\\s*\\(',
          '\\b(?:row_number|rank)\\s*\\(\\s*\\)\\s+over\\s*\\(',
          '\\bunit_price\\b',
        ],
      },
      {
        id: 'r4',
        label: 'Membuat VIEW produk aktif yang menyaring deleted_at IS NULL',
        anyPatterns: [],
        allRegexPatterns: [
          'create\\s+(?:or\\s+replace\\s+)?view\\s+[a-z_][a-z0-9_]*\\s+as',
          '\\bdeleted_at\\s+is\\s+null\\b',
        ],
      },
      {
        id: 'r5',
        label: 'Menulis UPSERT products memakai ON CONFLICT (sku) DO UPDATE dan EXCLUDED',
        anyPatterns: [],
        allRegexPatterns: [
          'insert\\s+into\\s+products',
          'on\\s+conflict\\s*\\(\\s*sku\\s*\\)\\s*do\\s+update',
          '\\bexcluded\\.',
        ],
      },
      {
        id: 'r6',
        label: 'Membuat fungsi RETURNS TRIGGER dan CREATE TRIGGER FOR EACH ROW ke stock_audit_logs',
        anyPatterns: [],
        allRegexPatterns: [
          '\\breturns\\s+trigger\\b',
          'create(?:\\s+or\\s+replace)?\\s+trigger\\s+[a-z_][a-z0-9_]*',
          '\\bfor\\s+each\\s+row\\b',
          'insert\\s+into\\s+stock_audit_logs',
        ],
      },
      {
        id: 'r7',
        label: 'Memasang index pencarian USING GIN (gin_trgm_ops atau to_tsvector)',
        anyPatterns: ['gin_trgm_ops', 'to_tsvector'],
        allRegexPatterns: ['create\\s+index', '\\busing\\s+gin\\b'],
      },
      {
        id: 'r8',
        label: 'Menulis blok transaksi ACID anti-deadlock (BEGIN, ORDER BY sku, FOR UPDATE, COMMIT)',
        anyPatterns: [],
        allRegexPatterns: [
          '\\b(?:begin(?:\\s+transaction)?|start\\s+transaction)\\s*;',
          'order\\s+by\\s+sku',
          '\\bfor\\s+update\\b',
          '\\bcommit\\s*;?',
        ],
        forbiddenPatterns: ['$1', 'order_items', 'sale_items'],
      },
    ],
    expectedOutput: [
      '[PASS] Seluruh 8 rubrik Database Lanjutan TokoKarsa (migrasi, audit, CTE, VIEW, UPSERT, TRIGGER, GIN, ACID) terpenuhi.',
      '[PASS] Tidak ada tipe FLOAT/REAL/DOUBLE maupun nama tabel lama di luar skema F14–F15.',
    ],
  },
  quiz: [
    {
      id: 'f15-q1',
      question: 'Mengapa file migrasi SQL bernomor urut lebih aman daripada menjalankan DROP TABLE lalu CREATE TABLE ulang saat menambah kolom baru?',
      options: [
        'Karena data transaksi yang sudah tersimpan tetap utuh saat struktur tabel berubah',
        'Karena file migrasi membuat ukuran penyimpanan PostgreSQL menjadi nol byte',
        'Karena perintah ALTER TABLE tidak memerlukan koneksi ke server database',
        'Karena DROP TABLE hanya bisa dijalankan pada komputer macOS dan Linux',
      ],
      correctIndex: 0,
      explanation: 'Migrasi bertahap memakai ALTER TABLE menjaga data transaksi tetap aman dan tercatat rapi di tabel schema_migrations.',
    },
    {
      id: 'f15-q2',
      question: 'Dua produk minuman (KPI-01 dan TEH-01) sama-sama beromzet Rp 105.000, lalu SUS-01 Rp 70.000. Hasil peringkat dari RANK() OVER (ORDER BY rev DESC) adalah...',
      options: [
        'Peringkat unik berurutan tanpa angka kembar yaitu 1, 2, dan 3',
        'Peringkat seri dengan lompatan angka yaitu 1, 1, dan 3',
        'Peringkat seri rapat tanpa lompatan angka yaitu 1, 1, dan 2',
        'Error karena fungsi RANK() tidak boleh membaca nilai yang sama',
      ],
      correctIndex: 1,
      explanation: 'RANK() memberi nomor kembar untuk nilai seri lalu melompati angka berikutnya (1, 1, 3), berbeda dengan ROW_NUMBER() yang selalu unik (1, 2, 3).',
    },
    {
      id: 'f15-q3',
      question: 'Pada perintah UPSERT restock `ON CONFLICT (sku) DO UPDATE SET stock = ...`, ekspresi mana yang menambah stok masuk ke stok lama dengan benar?',
      options: [
        'stock = EXCLUDED.stock agar nilai stok lama langsung diganti barang baru',
        'stock = OLD.stock + NEW.stock karena keduanya berlaku di luar trigger',
        'stock = products.stock + EXCLUDED.stock untuk menjumlah stok lama dan baru',
        'stock = DEFAULT + EXCLUDED.stock untuk mereset nilai stok kembali ke nol',
      ],
      correctIndex: 2,
      explanation: 'Di dalam ON CONFLICT ... DO UPDATE, tabel tujuan dirujuk dengan nama tabel (products.stock) dan nilai baru yang bentrok dirujuk lewat EXCLUDED.stock.',
    },
    {
      id: 'f15-q4',
      question: 'Apa keuntungan utama membuat VIEW `v_active_products` untuk query katalog yang selalu memakai filter `WHERE deleted_at IS NULL`?',
      options: [
        'VIEW menyalin seluruh tabel ke RAM permanen agar tidak perlu file di disk',
        'VIEW menggantikan seluruh kebutuhan Primary Key dan Foreign Key di tabel',
        'VIEW otomatis membuat backup harian tanpa menjalankan perintah pg_dump',
        'VIEW menyederhanakan pembacaan berulang agar filter arsip tidak terlupa',
      ],
      correctIndex: 3,
      explanation: 'VIEW adalah query tersimpan yang selalu membaca data terkini dari tabel aslinya sehingga aturan filter seperti deleted_at IS NULL konsisten.',
    },
    {
      id: 'f15-q5',
      question: 'Mengapa `CREATE TRIGGER trg_audit_product_stock` untuk audit perubahan stok sebaiknya dipasang `AFTER UPDATE OF stock ON products FOR EACH ROW`?',
      options: [
        'Agar trigger hanya mencatat baris produk yang kolom stock-nya ikut berubah',
        'Agar trigger otomatis menghapus produk yang stoknya menyentuh angka nol',
        'Agar seluruh isi tabel stock_audit_logs terhapus saat transaksi selesai',
        'Agar pengguna bisa mengubah stok tanpa melewati aturan CHECK (stock >= 0)',
      ],
      correctIndex: 0,
      explanation: 'Menargetkan AFTER UPDATE OF stock dan memeriksa IS DISTINCT FROM menjaga log audit hanya merekam perubahan stok yang nyata.',
    },
    {
      id: 'f15-q6',
      question: 'Kasir sering salah ketik "kopy" saat mencari "Kopi Arabika 250g" di katalog berisi puluhan ribu item. Kombinasi fitur PostgreSQL mana yang paling tepat?',
      options: [
        'Operator LIKE biasa dengan tanda persen karena otomatis memperbaiki ejaan',
        'Ekstensi pg_trgm, word_similarity(), operator <% / %, dan index GIN khusus',
        'Constraint UNIQUE pada kolom name supaya pencarian huruf jadi lebih cepat',
        'Index B-Tree pada kolom created_at karena mampu membaca potongan tiga huruf',
      ],
      correctIndex: 1,
      explanation: 'pg_trgm memecah teks menjadi trigram 3 huruf: word_similarity(\'kopy\', name) menemukan kata mirip di nama panjang (skor ~0.43), sementara operator <% / % memungkinkan index GIN (gin_trgm_ops) dipakai.',
    },
    {
      id: 'f15-q7',
      question: 'Mengapa kondisi `WHERE DATE(created_at) = \'2026-12-23\'` sering gagal memanfaatkan B-Tree Index pada kolom `created_at`?',
      options: [
        'Karena tipe TIMESTAMPTZ tidak pernah boleh diindeks memakai struktur B-Tree',
        'Karena PostgreSQL menolak membandingkan tanggal dengan tanda sama dengan',
        'Karena membungkus kolom dengan fungsi memaksa mesin mengevaluasi tiap baris',
        'Karena klausa WHERE selalu berjalan sesudah proses ORDER BY selesai dulu',
      ],
      correctIndex: 2,
      explanation: 'Agar B-Tree Index dipakai (SARGable), tulis rentang langsung pada kolom: created_at >= \'2026-12-23 00:00:00+07\' AND created_at < \'2026-12-24 00:00:00+07\'.',
    },
    {
      id: 'f15-q8',
      question: 'Apa inti masalah N+1 query pada konsep pengambilan data transaksi beserta rincian barangnya?',
      options: [
        'Menghapus seluruh baris transaction_items karena lupa menulis klausa WHERE',
        'Mengambil kolom Foreign Key terlalu banyak di dalam satu perintah JOIN',
        'Memakai dua kolom sekaligus pada perintah ORDER BY di akhir query SQL',
        'Menarik N transaksi lalu memanggil N query tambahan satu per satu di loop',
      ],
      correctIndex: 3,
      explanation: 'Solusi SQL murninya adalah mengambil data sekaligus dalam 1 query memakai INNER JOIN atau filter batch WHERE transaction_id IN (...).',
    },
    {
      id: 'f15-q9',
      question: 'Bagaimana cara mencegah deadlock saat dua transaksi kasir bersamaan mengunci baris `KPI-01` dan `ROT-01` dengan `FOR UPDATE`?',
      options: [
        'Menonaktifkan sementara constraint CHECK (stock >= 0) sebelum transaksi',
        'Mengunci seluruh produk dalam urutan seragam seperti ORDER BY sku ASC',
        'Menghapus perintah BEGIN agar setiap query langsung tersimpan sendiri',
        'Menjalankan perintah SELECT tanpa FOR UPDATE pada transaksi pertama saja',
      ],
      correctIndex: 1,
      explanation: 'Pengurutan kunci yang konsisten menghilangkan siklus tunggu melingkar (A kunci KPI tunggu ROT, B kunci ROT tunggu KPI).',
    },
    {
      id: 'f15-q10',
      question: 'Mengapa pengguna Windows PowerShell 5.1 wajib memakai `pg_dump.exe ... -f backup.sql` dan dilarang memakai `pg_dump.exe ... > backup.sql`?',
      options: [
        'Karena operator > langsung menghapus database sumber sesudah backup jadi',
        'Karena operator > tidak mendukung pembuatan nama file berakhiran .sql',
        'Karena operator > di PowerShell 5.1 menulis UTF-16 LE BOM yang gagal restore',
        'Karena flag -f secara otomatis mengenkripsi password akun superuser postgres',
      ],
      correctIndex: 2,
      explanation: 'Redirection > pada PowerShell 5.1 menghasilkan UTF-16 LE BOM; gunakan selalu flag -f (atau -Fc -f) agar file cadangan bersih dan siap di-restore.',
    },
  ],
};
