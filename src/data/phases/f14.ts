import type { RawPhaseModule } from '../../types';

const TITLE = 'SQL & PostgreSQL dari Nol';

export const PHASE_F14: RawPhaseModule = {
  id: 14,
  blockId: 'D',
  status: 'ready',
  layer: 'Blok D · Backend & Database',
  title: TITLE,
  shortTitle: 'SQL & PostgreSQL',
  subtitle:
    'Belajar database relasional PostgreSQL dari nol: tabel/baris/kolom, instalasi lokal & alat GUI (psql, pgAdmin 4, DBeaver), CREATE TABLE dengan tipe uang eksak & TIMESTAMPTZ, INSERT/SELECT/UPDATE/DELETE & soft delete, agregasi GROUP BY/HAVING, relasi ERD 1:N & M:N, INNER/LEFT JOIN laporan penjualan, hingga constraints, normalisasi 1NF–3NF, dan pola snapshot harga.',
  estimatedMinutes: 1320,
  posMilestone: 'Skema database TokoKarsa + 20 query laporan penjualan',
  objectives: [
    'Memahami konsep database relasional (database, tabel, baris, kolom, skema tetap) serta perbedaan SQL vs NoSQL untuk aplikasi kasir TokoKarsa.',
    'Menyalakan PostgreSQL 16 lokal (Windows Native atau Docker opsional), membuat user dan database khusus, serta mengenal psql, pgAdmin 4, dan DBeaver.',
    'Menulis perintah CREATE TABLE dengan tipe data tepat (BIGINT/NUMERIC untuk uang, bukan FLOAT; TIMESTAMPTZ untuk waktu) serta aturan NOT NULL, UNIQUE, DEFAULT, dan CHECK.',
    'Mengisi dan membaca data dengan INSERT, SELECT, WHERE, ORDER BY, LIMIT, LIKE, dan ILIKE.',
    'Memperbarui dan menghapus data secara aman dengan UPDATE/DELETE ber-WHERE serta menerapkan pola soft delete memakai kolom deleted_at.',
    'Meringkas data penjualan dengan fungsi agregasi (COUNT, SUM, AVG, MIN, MAX), GROUP BY, dan HAVING sesuai urutan eksekusi SQL.',
    'Merancang relasi antar tabel dan ERD (PRIMARY KEY, FOREIGN KEY, 1:N, M:N melalui tabel penghubung transaction_items).',
    'Menggabungkan tabel memakai INNER JOIN dan LEFT JOIN (plus COALESCE) untuk menyusun laporan penjualan dan stok yang belum laku.',
    'Menjaga kebersihan desain dengan constraints, normalisasi 1NF–3NF, serta pola snapshot harga unit_price pada transaction_items.',
  ],
  submodules: [
    {
      id: 'f14-m1',
      code: '14.1',
      title: 'Apa Itu Database Relasional: Tabel, Baris, Kolom & SQL vs NoSQL',
      summary:
        'Setelah ini kamu bisa menjelaskan anatomi database relasional (tabel, baris, kolom, skema tetap), membedakan SQL vs NoSQL untuk TokoKarsa, serta menulis perintah SELECT dasar untuk membaca kolom produk.',
      estimatedMinutes: 35,
      paragraphs: [
        'Pada F13 kamu menyimpan daftar produk TokoKarsa di dalam array JavaScript di memori RAM. Cara itu bagus untuk belajar alur server, tetapi berbahaya untuk toko nyata: begitu server dimatikan atau laptop di-restart, seluruh perubahan harga dan stok langsung lenyap! Karena itu kita membutuhkan Database—program penyimpanan permanen yang menjaga data tetap tersimpan di disk meskipun server mati atau dinyalakan ulang.',
        'Database relasional (seperti PostgreSQL) menata data dalam bentuk Tabel yang rapi, sangat mirip lembar kerja spreadsheet yang punya aturan ketat. Setiap tabel memiliki nama (contoh: products), memiliki Kolom (atribut tetap seperti sku, name, price, stock beserta jenis datanya), dan berisi Baris/Record (satu produk utuh per baris). Berbeda dengan spreadsheet biasa yang bebas diisi huruf di kolom harga, database relasional menegakkan Skema (struktur tetap): kalau kolom price bertipe angka, teks sembarangan otomatis ditolak.',
        'Di industri, ada dua keluarga besar database: SQL (Relasional, contoh: PostgreSQL, MySQL) dan NoSQL (Non-relasional, misalnya dokumen JSON seperti MongoDB atau Firestore). Database NoSQL dokumen cocok untuk catatan fleksibel, feed konten, atau konfigurasi yang bentuk datanya sering berubah-ubah. Sebaliknya, untuk aplikasi kasir dan inventaris seperti TokoKarsa POS—di mana harga, stok, dan catatan penjualan harus seragam dan akurat—database relasional SQL seperti PostgreSQL adalah pilihan utama.',
        'Untuk berbicara dengan PostgreSQL kita memakai bahasa SQL (Structured Query Language). SQL bersifat deklaratif: kita cukup menyebutkan "data apa yang kita mau", lalu mesin database yang mengurus cara mengambilnya dari disk. Bentuk paling sederhana adalah perintah SELECT nama_kolom FROM nama_tabel; — misalnya SELECT sku, name, price FROM products;. Huruf besar pada kata kunci SQL (SELECT, FROM) adalah konvensi agar mudah dibaca, meskipun PostgreSQL juga menerima huruf kecil.',
        'Coba sendiri: bayangkan 4 produk awal TokoKarsa (KPI-01, TEH-01, ROT-01, SUS-01) tersimpan di tabel products. Kerjakan 3 latihan di bawah ini untuk mempraktikkan query SELECT pertamamu, memeriksa skema tetap baris data, dan memilih SQL vs NoSQL untuk beberapa kasus toko.',
      ],
      analogy:
        'Bayangkan database relasional seperti buku kas resmi di meja kasir dengan kolom tercetak permanen: Kode Barang, Nama Barang, Harga, dan Stok. Setiap lembar buku adalah satu Tabel, setiap lajur ke bawah adalah Kolom, dan setiap baris yang ditulis kasir adalah satu Baris (Record). Kasir tidak boleh menaruh nama kota di kolom Harga.',
      bullets: [
        'Data di dalam array memori (F13) hilang saat proses server berhenti; database menyimpan data secara permanen di disk.',
        'Urutan struktur database relasional: Server Database → Database → Tabel → Baris (Record) dan Kolom (Field).',
        'Skema tetap (fixed schema) memastikan setiap baris di satu tabel memiliki kolom dan tipe data yang seragam.',
        'Gunakan SQL (PostgreSQL) untuk data terstruktur dan akurat seperti kasir/stok; NoSQL dokumen untuk data bebas yang bentuknya sering berubah.',
        'Menulis nama kolom eksplisit (SELECT sku, name, price FROM products;) lebih rapi dan aman daripada mengambil seluruh kolom dengan tanda bintang (*).',
      ],
      table: {
        caption: 'Perbandingan Ringkas SQL (Relasional) vs NoSQL (Dokumen) untuk TokoKarsa',
        headers: ['Aspek', 'SQL (PostgreSQL)', 'NoSQL Dokumen (contoh: MongoDB)'],
        rows: [
          ['Bentuk data', 'Tabel rapi berisi baris dan kolom', 'Kumpulan dokumen mirip JSON yang bebas'],
          ['Aturan skema', 'Ketat (ditetapkan sejak awal di tabel)', 'Fleksibel (tiap dokumen boleh beda field)'],
          ['Bahasa perintah', 'SQL standar (SELECT, INSERT, dll.)', 'API / bahasa query khusus tiap produk'],
          ['Contoh cocok', 'Katalog harga, stok barang, catatan kasir', 'Draft artikel, feed komentar, log fleksibel'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Query SQL Pertama: Membaca Katalog Produk TokoKarsa',
        language: 'sql',
        caption: 'Setiap baris SQL dibaca seperti kalimat bahasa Inggris sederhana untuk meminta data dari tabel.',
        lines: [
          {
            code: '-- Contoh isi tabel products: KPI-01, TEH-01, ROT-01, SUS-01',
            syntaxFocus: 'Komentar SQL (--)',
            explanation: 'Dua tanda hubung berturut-turut menandai komentar satu baris yang diabaikan oleh PostgreSQL.',
            whyUsed: 'Membantu memberi catatan penjelasan di dalam file SQL tanpa memengaruhi eksekusi query.',
          },
          {
            code: 'SELECT sku, name, price',
            syntaxFocus: 'Klausa SELECT (daftar kolom)',
            explanation: 'Meminta PostgreSQL menampilkan 3 kolom tertentu saja: sku, name, dan price.',
            whyUsed: 'Lebih hemat data dan jelas daripada SELECT * yang menarik semua kolom yang belum tentu dipakai.',
          },
          {
            code: 'FROM products;',
            syntaxFocus: 'Klausa FROM + titik koma (;)',
            explanation: 'Menyebutkan nama tabel sumber data (products) dan menutup perintah SQL dengan titik koma.',
            whyUsed: 'Titik koma wajib saat menjalankan lebih dari satu perintah SQL berurutan di psql maupun file .sql.',
          },
        ],
      },
      exercises: [
        {
          id: 'f14-m1-ex1',
          title: 'Query SELECT Pertama: Baca 3 Kolom Tabel products',
          difficulty: 1,
          language: 'javascript',
          instruction:
            'Isi variabel `query` dengan perintah SQL untuk mengambil kolom `sku`, `name`, dan `price` (berurutan) dari tabel `products`.\n- Jangan gunakan `SELECT *`.\n- Huruf besar/kecil kata kunci SQL (`SELECT`/`select`), spasi ekstra/baris baru, dan ada/tidaknya titik koma `;` di akhir semuanya diterima.\n\nData dummy di tabel `products` berisi 4 SKU: `KPI-01`, `TEH-01`, `ROT-01`, `SUS-01`.\nOutput yang diharapkan per baris: `<sku>|<name>|<price>`.',
          starterCode: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 12 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, stock: 20 },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000, stock: 15 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000, stock: 8 },
];

// TODO: tulis query SQL untuk membaca kolom sku, name, dan price dari tabel products
const query = \`

\`;

function runSelectBasic(sql, rows) {
  const clean = sql
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^select\\s+(.+?)\\s+from\\s+([a-z_][a-z0-9_]*)$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Format query harus SELECT <kolom> FROM <tabel>');
    return;
  }
  const colsRaw = m[1].trim();
  const tableName = m[2].toLowerCase();
  if (colsRaw === '*') {
    console.log('ERROR: Sebutkan kolom eksplisit, jangan pakai SELECT *');
    return;
  }
  if (tableName !== 'products') {
    console.log('ERROR: Tabel tidak ditemukan: ' + tableName);
    return;
  }
  const cols = colsRaw.split(',').map((c) => {
    const s = c.trim();
    const exp = /^([\\s\\S]+?)\\s+as\\s+[a-z_][a-z0-9_]*$/i.exec(s);
    if (exp) return exp[1].trim().toLowerCase();
    const imp = /^([\\s\\S]*?[a-z0-9_)])\\s+([a-z_][a-z0-9_]*)$/i.exec(s);
    if (imp && !/^(as|and|or|from|where|on|in|is|not|null)$/i.test(imp[2])) return imp[1].trim().toLowerCase();
    return s.toLowerCase();
  });
  const validCols = ['sku', 'name', 'price', 'stock'];
  for (const col of cols) {
    if (!validCols.includes(col)) {
      console.log('ERROR: Kolom tidak ditemukan: ' + col);
      return;
    }
  }
  for (const row of rows) {
    console.log(cols.map((col) => String(row[col])).join('|'));
  }
}

runSelectBasic(query, products);`,
          expectedOutput: [
            'KPI-01|Kopi Arabika 250g|45000',
            'TEH-01|Teh Hijau 100g|22000',
            'ROT-01|Roti Gandum|18000',
            'SUS-01|Susu Oat 1L|35000',
          ],
          hints: [
            'Gunakan pola: `SELECT kolom1, kolom2, kolom3 FROM nama_tabel;`',
            'Tiga kolom yang diminta adalah `sku`, `name`, dan `price` dari tabel `products`.',
          ],
          solution: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 12 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, stock: 20 },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000, stock: 15 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000, stock: 8 },
];

const query = \`
  SELECT sku, name, price
  FROM products;
\`;

function runSelectBasic(sql, rows) {
  const clean = sql
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^select\\s+(.+?)\\s+from\\s+([a-z_][a-z0-9_]*)$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Format query harus SELECT <kolom> FROM <tabel>');
    return;
  }
  const colsRaw = m[1].trim();
  const tableName = m[2].toLowerCase();
  if (colsRaw === '*') {
    console.log('ERROR: Sebutkan kolom eksplisit, jangan pakai SELECT *');
    return;
  }
  if (tableName !== 'products') {
    console.log('ERROR: Tabel tidak ditemukan: ' + tableName);
    return;
  }
  const cols = colsRaw.split(',').map((c) => {
    const s = c.trim();
    const exp = /^([\\s\\S]+?)\\s+as\\s+[a-z_][a-z0-9_]*$/i.exec(s);
    if (exp) return exp[1].trim().toLowerCase();
    const imp = /^([\\s\\S]*?[a-z0-9_)])\\s+([a-z_][a-z0-9_]*)$/i.exec(s);
    if (imp && !/^(as|and|or|from|where|on|in|is|not|null)$/i.test(imp[2])) return imp[1].trim().toLowerCase();
    return s.toLowerCase();
  });
  const validCols = ['sku', 'name', 'price', 'stock'];
  for (const col of cols) {
    if (!validCols.includes(col)) {
      console.log('ERROR: Kolom tidak ditemukan: ' + col);
      return;
    }
  }
  for (const row of rows) {
    console.log(cols.map((col) => String(row[col])).join('|'));
  }
}

runSelectBasic(query, products);`,
        },
        {
          id: 'f14-m1-ex2',
          title: 'Tegakkan Skema Tetap pada Baris Tabel products',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Salah satu keunggulan database relasional adalah menolak baris yang melanggar skema tetap. Lengkapi fungsi `isValidProductRow(row)` agar mengembalikan `true` hanya jika:\n- `sku` bertipe string tidak kosong (setelah `.trim()`)\n- `name` bertipe string tidak kosong (setelah `.trim()`)\n- `price` bertipe number bilangan bulat (`Number.isInteger`) dan `>= 0`\n- `stock` bertipe number bilangan bulat (`Number.isInteger`) dan `>= 0`\n\nOutput kode uji per baris harus berformat: `<sku>:<VALID atau DITOLAK>`.',
          starterCode: `const incomingRows = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 12 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: '22000', stock: 20 },
  { sku: 'ROT-01', name: 'Roti Gandum', stock: 15 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000, stock: -2 },
];

function isValidProductRow(row) {
  // TODO: periksa tipe dan aturan 4 kolom skema tetap tabel products
  return false;
}

for (const row of incomingRows) {
  console.log(row.sku + ':' + (isValidProductRow(row) ? 'VALID' : 'DITOLAK'));
}`,
          expectedOutput: [
            'KPI-01:VALID',
            'TEH-01:DITOLAK',
            'ROT-01:DITOLAK',
            'SUS-01:DITOLAK',
          ],
          hints: [
            'Cek `typeof row.sku === "string" && row.sku.trim().length > 0` dan lakukan hal serupa untuk `row.name`.',
            'Gunakan `Number.isInteger(row.price) && row.price >= 0` agar string `"22000"` atau `undefined` otomatis ditolak.',
          ],
          solution: `const incomingRows = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 12 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: '22000', stock: 20 },
  { sku: 'ROT-01', name: 'Roti Gandum', stock: 15 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000, stock: -2 },
];

function isValidProductRow(row) {
  const skuOk = typeof row.sku === 'string' && row.sku.trim().length > 0;
  const nameOk = typeof row.name === 'string' && row.name.trim().length > 0;
  const priceOk = Number.isInteger(row.price) && row.price >= 0;
  const stockOk = Number.isInteger(row.stock) && row.stock >= 0;
  return skuOk && nameOk && priceOk && stockOk;
}

for (const row of incomingRows) {
  console.log(row.sku + ':' + (isValidProductRow(row) ? 'VALID' : 'DITOLAK'));
}`,
        },
        {
          id: 'f14-m1-ex3',
          title: 'Pilih SQL vs NoSQL dan Baca Stok Produk TokoKarsa',
          difficulty: 3,
          language: 'javascript',
          instruction:
            'Ada 2 tugas:\n1. Isi objek `decisions` dengan nilai tepat `"SQL"` atau `"NOSQL"` untuk 4 kebutuhan aplikasi:\n   - `katalogHarga`: katalog produk dan harga resmi TokoKarsa\n   - `stokGudang`: pencatatan saldo stok barang harian yang wajib seragam\n   - `draftArtikel`: catatan/draft konten promo yang struktur field-nya sering berubah\n   - `logAktivitas`: tumpukan pesan log mentah yang formatnya berbeda-beda\n2. Isi variabel `stockQuery` dengan query SQL untuk membaca kolom `sku` dan `stock` (berurutan) dari tabel `products`.\n\nOutput yang diharapkan:\n- 4 baris keputusan: `<kunci>:<SQL atau NOSQL>`\n- 4 baris stok produk: `<sku>=<stock>` untuk `KPI-01`, `TEH-01`, `ROT-01`, `SUS-01`.',
          starterCode: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 12 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, stock: 20 },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000, stock: 15 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000, stock: 8 },
];

// TODO 1: pilih 'SQL' atau 'NOSQL'
const decisions = {
  katalogHarga: '',
  stokGudang: '',
  draftArtikel: '',
  logAktivitas: '',
};

// TODO 2: tulis query SQL untuk mengambil kolom sku dan stock dari tabel products
const stockQuery = \`

\`;

for (const key of Object.keys(decisions)) {
  console.log(key + ':' + decisions[key]);
}

const clean = stockQuery
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/;+\\s*$/, '')
  .replace(/\\s+/g, ' ');
const m = /^select\\s+(.+?)\\s+from\\s+([a-z_][a-z0-9_]*)$/i.exec(clean);
if (!m || m[2].toLowerCase() !== 'products') {
  console.log('ERROR: Query harus SELECT sku, stock FROM products;');
} else {
  const cols = m[1].split(',').map((c) => c.trim().toLowerCase());
  if (cols.length === 2 && cols[0] === 'sku' && cols[1] === 'stock') {
    for (const row of products) {
      console.log(row.sku + '=' + row.stock);
    }
  } else {
    console.log('ERROR: Kolom harus sku, stock');
  }
}`,
          expectedOutput: [
            'katalogHarga:SQL',
            'stokGudang:SQL',
            'draftArtikel:NOSQL',
            'logAktivitas:NOSQL',
            'KPI-01=12',
            'TEH-01=20',
            'ROT-01=15',
            'SUS-01=8',
          ],
          hints: [
            'Data harga dan stok barang butuh skema tetap yang ketat -> `"SQL"`.',
            'Catatan/draft konten bebas dan log mentah yang berubah-ubah format -> `"NOSQL"`.',
            'Untuk `stockQuery`, tulis `SELECT sku, stock FROM products;`',
          ],
          solution: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 12 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, stock: 20 },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000, stock: 15 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000, stock: 8 },
];

const decisions = {
  katalogHarga: 'SQL',
  stokGudang: 'SQL',
  draftArtikel: 'NOSQL',
  logAktivitas: 'NOSQL',
};

const stockQuery = \`
  SELECT sku, stock
  FROM products;
\`;

for (const key of Object.keys(decisions)) {
  console.log(key + ':' + decisions[key]);
}

const clean = stockQuery
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/;+\\s*$/, '')
  .replace(/\\s+/g, ' ');
const m = /^select\\s+(.+?)\\s+from\\s+([a-z_][a-z0-9_]*)$/i.exec(clean);
if (!m || m[2].toLowerCase() !== 'products') {
  console.log('ERROR: Query harus SELECT sku, stock FROM products;');
} else {
  const cols = m[1].split(',').map((c) => c.trim().toLowerCase());
  if (cols.length === 2 && cols[0] === 'sku' && cols[1] === 'stock') {
    for (const row of products) {
      console.log(row.sku + '=' + row.stock);
    }
  } else {
    console.log('ERROR: Kolom harus sku, stock');
  }
}`,
        },
      ],
      pitfalls: [
        {
          title: 'Mengira PostgreSQL hanya menyimpan data di memori seperti array',
          mistake: 'Menganggap tabel database akan kosong setiap kali komputer di-restart sehingga tetap mencoba menyimpan produk ke variabel array.',
          industryFix: 'Database relasional menyimpan data secara permanen di disk sehingga data tetap aman walau aplikasi dimatikan dan dinyalakan ulang.',
        },
        {
          title: 'Selalu menulis SELECT * tanpa memilih kolom yang dibutuhkan',
          mistake: 'Terbiasa menulis SELECT * FROM products sehingga nanti saat tabel sudah punya belasan kolom besar, data yang tidak perlu ikut dikirim terus-menerus.',
          industryFix: 'Sebutkan nama kolom secara eksplisit sejak awal, misalnya SELECT sku, name, price FROM products;.',
        },
      ],
    },
    {
      id: 'f14-m2',
      code: '14.2',
      title: 'Instal PostgreSQL & Alat GUI: psql, pgAdmin/DBeaver & Docker Opsional',
      summary:
        'Setelah ini kamu bisa memasang PostgreSQL 16 di laptop, mengecek servis port 5432 lewat PowerShell 5.1, membuat akun dan database khusus proyek, serta terhubung lewat psql atau GUI (pgAdmin 4 / DBeaver).',
      estimatedMinutes: 40,
      windowsPowerShellNote:
        'Di Windows PowerShell 5.1, ketik perintah satu baris demi satu baris lalu tekan Enter (jangan memakai "&&"). Untuk mengecek PostgreSQL sudah hidup, jalankan "Get-Service *postgres*" lalu "Test-NetConnection -ComputerName localhost -Port 5432". Saat mengetik password di psql.exe, huruf memang sengaja tidak tampil dan tidak muncul bintang (*)—tetap ketik password sampai selesai lalu tekan Enter.',
      paragraphs: [
        'Untuk belajar SQL secara nyata, kita memasang mesin server PostgreSQL 16 di laptop sendiri. Di Windows ada dua jalur pilihan (cukup pilih salah satu): (1) Jalur Windows Native yang ringan RAM lewat perintah winget install -e --id PostgreSQL.PostgreSQL.16 atau installer resmi dari postgresql.org—jalur ini langsung memasang servis latar belakang PostgreSQL pada port 5432, alat terminal psql.exe, dan aplikasi visual pgAdmin 4. (2) Jalur Docker (opsional) bagi yang sudah memakai Docker Desktop dan ingin database berjalan di dalam kontainer terpisah.',
        'Jangan gunakan akun admin utama (postgres) untuk pekerjaan sehari-hari! Ikuti prinsip Least Privilege (hak akses secukupnya): masuklah sekali sebagai akun admin postgres lewat psql, lalu buat akun khusus bernama tokokarsa dan database khusus bernama tokokarsa_dev yang dimiliki oleh akun tersebut. Dengan begitu, data proyek TokoKarsa terisolasi rapi dari database proyek lain di laptopmu.',
        'Alat pertama untuk mengobrol langsung dengan PostgreSQL adalah psql (aplikasi terminal bawaan). Selain menjalankan perintah SQL (yang diakhiri titik koma ;), psql memiliki perintah pintas khusus bernama meta-command yang diawali garis miring terbalik (\\), tanpa titik koma: \\l untuk melihat daftar database, \\c tokokarsa_dev untuk berpindah masuk ke database, \\dt untuk menampilkan daftar tabel, \\d products untuk melihat susunan kolom tabel, dan \\q untuk keluar.',
        'Kalau lebih nyaman melihat tabel seperti spreadsheet, kamu bisa memakai alat GUI (Graphical User Interface): pgAdmin 4 (bawaan installer resmi Windows) atau DBeaver Community (gratis, ringan, mendukung banyak jenis database). Di kedua aplikasi itu, kamu cukup mengisi 5 kolom koneksi yang sama: Host (localhost), Port (5432), Database (tokokarsa_dev), Username (tokokarsa), dan Password (password akun tokokarsa yang kamu buat).',
        'Coba sendiri di laptop: jalankan pengecekan servis PostgreSQL di PowerShell, masuk ke psql memakai akun tokokarsa, dan uji perintah \\l serta \\dt. Setelah itu kerjakan 3 latihan di bawah ini untuk memastikan perintah pembuatan user, pembuatan database, dan konfigurasi koneksi GUI sudah hafal di luar kepala.',
      ],
      analogy:
        'PostgreSQL ibarat gedung brankas data yang selalu terbuka di pintu (port) nomor 5432 pada komputermu (localhost). psql adalah jendela loket teks untuk mengetik perintah langsung ke penjaga brankas, sedangkan pgAdmin 4 dan DBeaver adalah dashboard visual untuk melihat isi rak tabel dengan mudah.',
      bullets: [
        'Pilih satu jalur instalasi saja: Windows Native (hemat RAM, pakai winget atau installer resmi) atau Docker Compose (opsional).',
        'Port standar PostgreSQL adalah 5432 di host lokal (localhost).',
        'Prinsip Least Privilege: buat akun khusus tokokarsa dan database tokokarsa_dev, jangan bekerja harian memakai superuser postgres.',
        'Meta-command psql diawali backslash (\\) dan tidak membutuhkan titik koma: \\l, \\c, \\dt, \\d, \\q.',
        'Alat GUI seperti pgAdmin 4 dan DBeaver membutuhkan 5 data koneksi: Host, Port, Database, Username, dan Password.',
      ],
      table: {
        caption: 'Perintah Penting PowerShell 5.1 & Meta-Command psql',
        headers: ['Perintah', 'Tempat Menjalankan', 'Fungsi'],
        rows: [
          ['winget install -e --id PostgreSQL.PostgreSQL.16', 'PowerShell 5.1', 'Memasang PostgreSQL 16 + psql + pgAdmin 4'],
          ['Get-Service *postgres*', 'PowerShell 5.1', 'Memastikan layanan PostgreSQL berstatus Running'],
          ['Test-NetConnection -ComputerName localhost -Port 5432', 'PowerShell 5.1', 'Memastikan pintu TCP 5432 siap menerima koneksi'],
          ['\\l', 'Shell psql', 'Melihat seluruh daftar database'],
          ['\\c tokokarsa_dev', 'Shell psql', 'Berpindah koneksi ke database tokokarsa_dev'],
          ['\\dt', 'Shell psql', 'Melihat seluruh tabel di database aktif'],
          ['\\q', 'Shell psql', 'Keluar dari sesi psql'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Penyiapan User Khusus & Database Lokal di psql (Plus Cek Docker Opsional)',
        language: 'sql',
        caption: 'Jalankan baris SQL ini setelah masuk ke psql sebagai admin postgres satu kali saja.',
        lines: [
          {
            code: "CREATE USER tokokarsa WITH PASSWORD 'rahasia_lokal';",
            syntaxFocus: 'CREATE USER ... WITH PASSWORD',
            explanation: 'Membuat akun database baru khusus untuk belajar proyek TokoKarsa beserta kata sandinya.',
            whyUsed: 'Menerapkan Least Privilege agar aplikasi tidak memakai akun superuser postgres.',
          },
          {
            code: 'CREATE DATABASE tokokarsa_dev OWNER tokokarsa;',
            syntaxFocus: 'CREATE DATABASE ... OWNER',
            explanation: 'Membuat ruang database baru bernama tokokarsa_dev dan menetapkan tokokarsa sebagai pemiliknya.',
            whyUsed: 'Akun tokokarsa otomatis berhak membuat dan mengelola tabel di dalam database tokokarsa_dev.',
          },
          {
            code: '\\l',
            syntaxFocus: 'Meta-command \\l (list databases)',
            explanation: 'Menampilkan seluruh database yang tersedia untuk memastikan tokokarsa_dev sudah muncul.',
            whyUsed: 'Memverifikasi langkah pembuatan database berhasil sebelum lanjut bekerja.',
          },
          {
            code: '\\c tokokarsa_dev',
            syntaxFocus: 'Meta-command \\c (connect)',
            explanation: 'Memindahkan sesi psql saat ini agar terhubung ke dalam database tokokarsa_dev.',
            whyUsed: 'Setiap tabel baru yang dibuat setelah ini akan tersimpan di database yang benar.',
          },
          {
            code: '\\dt',
            syntaxFocus: 'Meta-command \\dt (describe tables)',
            explanation: 'Melihat daftar tabel yang ada di database aktif (saat baru dibuat akan tampil "Did not find any relations").',
            whyUsed: 'Cara tercepat memastikan kita sedang berada di database yang tepat.',
          },
          {
            code: '\\q',
            syntaxFocus: 'Meta-command \\q (quit)',
            explanation: 'Menutup sesi interaktif psql dan kembali ke prompt terminal PowerShell.',
            whyUsed: 'Menutup koneksi terminal secara rapi saat selesai bekerja.',
          },
        ],
      },
      exercises: [
        {
          id: 'f14-m2-ex1',
          title: 'Buat User Khusus tokokarsa (Least Privilege)',
          difficulty: 1,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` dengan perintah PostgreSQL untuk membuat user baru bernama `tokokarsa` dengan password `\'rahasia_lokal\'`.\n- Gunakan `CREATE USER tokokarsa WITH PASSWORD \'rahasia_lokal\';` (kata kunci `WITH` boleh ada atau tidak).\n- Huruf besar/kecil kata kunci SQL, spasi ekstra/baris baru, dan ada/tidaknya titik koma `;` di akhir diterima.\n- Jangan memakai akun superuser `postgres`.\n\nOutput yang diharapkan: `USER_OK:tokokarsa`.',
          starterCode: `// TODO: tulis perintah SQL untuk membuat user tokokarsa dengan password 'rahasia_lokal'
const sql = \`

\`;

function checkCreateUser(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (!clean) {
    console.log('ERROR: Perintah SQL masih kosong');
    return;
  }
  const m = /^create\\s+user\\s+([a-z_][a-z0-9_]*)(?:\\s+with)?\\s+password\\s+'([^']+)'$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Gunakan pola CREATE USER <nama> WITH PASSWORD \\'<sandi>\\';');
    return;
  }
  const username = m[1].toLowerCase();
  const pass = m[2];
  if (username === 'postgres') {
    console.log('ERROR: Jangan gunakan nama superuser postgres');
    return;
  }
  if (username !== 'tokokarsa') {
    console.log('ERROR: Nama user harus tokokarsa');
    return;
  }
  if (pass !== 'rahasia_lokal') {
    console.log('ERROR: Password harus rahasia_lokal');
    return;
  }
  console.log('USER_OK:' + username);
}

checkCreateUser(sql);`,
          expectedOutput: ['USER_OK:tokokarsa'],
          hints: [
            'Nilai teks password di SQL wajib diapit tanda kutip tunggal (`\'rahasia_lokal\'`), bukan tanda kutip ganda.',
            'Contoh pola lengkap: `CREATE USER nama_user WITH PASSWORD \'kata_sandi\';`',
          ],
          solution: `const sql = \`
  CREATE USER tokokarsa WITH PASSWORD 'rahasia_lokal';
\`;

function checkCreateUser(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (!clean) {
    console.log('ERROR: Perintah SQL masih kosong');
    return;
  }
  const m = /^create\\s+user\\s+([a-z_][a-z0-9_]*)(?:\\s+with)?\\s+password\\s+'([^']+)'$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Gunakan pola CREATE USER <nama> WITH PASSWORD \\'<sandi>\\';');
    return;
  }
  const username = m[1].toLowerCase();
  const pass = m[2];
  if (username === 'postgres') {
    console.log('ERROR: Jangan gunakan nama superuser postgres');
    return;
  }
  if (username !== 'tokokarsa') {
    console.log('ERROR: Nama user harus tokokarsa');
    return;
  }
  if (pass !== 'rahasia_lokal') {
    console.log('ERROR: Password harus rahasia_lokal');
    return;
  }
  console.log('USER_OK:' + username);
}

checkCreateUser(sql);`,
        },
        {
          id: 'f14-m2-ex2',
          title: 'Buat Database tokokarsa_dev Milik tokokarsa',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` dengan perintah PostgreSQL untuk membuat database bernama `tokokarsa_dev` dengan pemilik (`OWNER`) user `tokokarsa`.\n- Pola yang diterima: `CREATE DATABASE tokokarsa_dev OWNER tokokarsa;` (variasi sah seperti `WITH OWNER` atau `OWNER = tokokarsa`, huruf besar/kecil kata kunci, spasi ekstra, dan ada/tidaknya `;` diterima).\n\nOutput yang diharapkan: `DB_OK:tokokarsa_dev|OWNER:tokokarsa`.',
          starterCode: `// TODO: tulis perintah SQL untuk membuat database tokokarsa_dev milik tokokarsa
const sql = \`

\`;

function checkCreateDatabase(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^create\\s+database\\s+([a-z_][a-z0-9_]*)(?:\\s+with)?\\s+owner\\s*=?\\s*([a-z_][a-z0-9_]*)$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Gunakan pola CREATE DATABASE <nama_db> OWNER <nama_user>;');
    return;
  }
  const dbName = m[1].toLowerCase();
  const owner = m[2].toLowerCase();
  if (dbName !== 'tokokarsa_dev') {
    console.log('ERROR: Nama database harus tokokarsa_dev');
    return;
  }
  if (owner !== 'tokokarsa') {
    console.log('ERROR: Pemilik (OWNER) harus tokokarsa, bukan ' + owner);
    return;
  }
  console.log('DB_OK:' + dbName + '|OWNER:' + owner);
}

checkCreateDatabase(sql);`,
          expectedOutput: ['DB_OK:tokokarsa_dev|OWNER:tokokarsa'],
          hints: [
            'Gunakan kata kunci `CREATE DATABASE`, diikuti nama database, lalu `OWNER`, lalu nama user pemilik.',
            'Nama database yang diminta: `tokokarsa_dev`, pemilik: `tokokarsa`.',
          ],
          solution: `const sql = \`
  CREATE DATABASE tokokarsa_dev OWNER tokokarsa;
\`;

function checkCreateDatabase(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^create\\s+database\\s+([a-z_][a-z0-9_]*)(?:\\s+with)?\\s+owner\\s*=?\\s*([a-z_][a-z0-9_]*)$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Gunakan pola CREATE DATABASE <nama_db> OWNER <nama_user>;');
    return;
  }
  const dbName = m[1].toLowerCase();
  const owner = m[2].toLowerCase();
  if (dbName !== 'tokokarsa_dev') {
    console.log('ERROR: Nama database harus tokokarsa_dev');
    return;
  }
  if (owner !== 'tokokarsa') {
    console.log('ERROR: Pemilik (OWNER) harus tokokarsa, bukan ' + owner);
    return;
  }
  console.log('DB_OK:' + dbName + '|OWNER:' + owner);
}

checkCreateDatabase(sql);`,
        },
        {
          id: 'f14-m2-ex3',
          title: 'Lengkapi Meta-Command psql & Koneksi GUI pgAdmin/DBeaver',
          difficulty: 3,
          language: 'javascript',
          instruction:
            'Ada 2 bagian:\n1. Isi objek `psqlCommands` dengan perintah meta-command psql (perhatikan `\\\\` di string JS menghasilkan 1 garis miring terbalik `\\`):\n   - `listDatabases`: perintah melihat daftar database (`\\l`)\n   - `connectDb`: perintah pindah ke database `tokokarsa_dev` (`\\c tokokarsa_dev`)\n   - `listTables`: perintah melihat daftar tabel (`\\dt`)\n   - `quit`: perintah keluar dari psql (`\\q`)\n2. Isi objek `guiConnection` untuk pgAdmin 4 / DBeaver lokal (jangan gunakan username `postgres`):\n   - `host`: `\'localhost\'`\n   - `port`: `5432`\n   - `database`: `\'tokokarsa_dev\'`\n   - `username`: `\'tokokarsa\'`\n\nOutput yang diharapkan:\n- `PSQL_OK:\\l|\\c tokokarsa_dev|\\dt|\\q`\n- `GUI_OK:localhost:5432/tokokarsa_dev@tokokarsa`',
          starterCode: `// TODO 1: isi meta-command psql (di string JS tulis dua backslash, misal '\\\\l')
const psqlCommands = {
  listDatabases: '',
  connectDb: '',
  listTables: '',
  quit: '',
};

// TODO 2: isi konfigurasi koneksi GUI pgAdmin 4 / DBeaver
const guiConnection = {
  host: '',
  port: 0,
  database: '',
  username: '',
};

const norm = (v) => String(v).trim().replace(/\\s+/g, ' ');
const cmdOk =
  norm(psqlCommands.listDatabases) === '\\\\l' &&
  norm(psqlCommands.connectDb) === '\\\\c tokokarsa_dev' &&
  norm(psqlCommands.listTables) === '\\\\dt' &&
  norm(psqlCommands.quit) === '\\\\q';

if (cmdOk) {
  console.log(
    'PSQL_OK:' +
      [
        norm(psqlCommands.listDatabases),
        norm(psqlCommands.connectDb),
        norm(psqlCommands.listTables),
        norm(psqlCommands.quit),
      ].join('|')
  );
} else {
  console.log('ERROR: Periksa kembali 4 meta-command psql');
}

const guiOk =
  norm(guiConnection.host).toLowerCase() === 'localhost' &&
  guiConnection.port === 5432 &&
  norm(guiConnection.database).toLowerCase() === 'tokokarsa_dev' &&
  norm(guiConnection.username).toLowerCase() === 'tokokarsa';

if (guiOk) {
  console.log(
    'GUI_OK:' +
      norm(guiConnection.host) +
      ':' +
      guiConnection.port +
      '/' +
      norm(guiConnection.database) +
      '@' +
      norm(guiConnection.username)
  );
} else {
  console.log('ERROR: Periksa host, port (5432), database (tokokarsa_dev), dan username (tokokarsa)');
}`,
          expectedOutput: [
            'PSQL_OK:\\l|\\c tokokarsa_dev|\\dt|\\q',
            'GUI_OK:localhost:5432/tokokarsa_dev@tokokarsa',
          ],
          hints: [
            'Di dalam tanda kutip JavaScript, satu karakter backslash `\\` ditulis dobel `\\\\`, misalnya `\'\\\\l\'` dan `\'\\\\c tokokarsa_dev\'`.',
            'Port default PostgreSQL adalah angka `5432`, dan user non-admin yang dipakai adalah `\'tokokarsa\'`.',
          ],
          solution: `const psqlCommands = {
  listDatabases: '\\\\l',
  connectDb: '\\\\c tokokarsa_dev',
  listTables: '\\\\dt',
  quit: '\\\\q',
};

const guiConnection = {
  host: 'localhost',
  port: 5432,
  database: 'tokokarsa_dev',
  username: 'tokokarsa',
};

const norm = (v) => String(v).trim().replace(/\\s+/g, ' ');
const cmdOk =
  norm(psqlCommands.listDatabases) === '\\\\l' &&
  norm(psqlCommands.connectDb) === '\\\\c tokokarsa_dev' &&
  norm(psqlCommands.listTables) === '\\\\dt' &&
  norm(psqlCommands.quit) === '\\\\q';

if (cmdOk) {
  console.log(
    'PSQL_OK:' +
      [
        norm(psqlCommands.listDatabases),
        norm(psqlCommands.connectDb),
        norm(psqlCommands.listTables),
        norm(psqlCommands.quit),
      ].join('|')
  );
} else {
  console.log('ERROR: Periksa kembali 4 meta-command psql');
}

const guiOk =
  norm(guiConnection.host).toLowerCase() === 'localhost' &&
  guiConnection.port === 5432 &&
  norm(guiConnection.database).toLowerCase() === 'tokokarsa_dev' &&
  norm(guiConnection.username).toLowerCase() === 'tokokarsa';

if (guiOk) {
  console.log(
    'GUI_OK:' +
      norm(guiConnection.host) +
      ':' +
      guiConnection.port +
      '/' +
      norm(guiConnection.database) +
      '@' +
      norm(guiConnection.username)
  );
} else {
  console.log('ERROR: Periksa host, port (5432), database (tokokarsa_dev), dan username (tokokarsa)');
}`,
        },
      ],
      pitfalls: [
        {
          title: 'Bentrok port 5432 saat menjalankan PostgreSQL Windows dan Docker bersamaan',
          mistake: 'Menyalakan kontainer Docker PostgreSQL di port 5432 padahal servis PostgreSQL bawaan Windows sudah berjalan di port 5432, sehingga muncul error port already in use.',
          industryFix: 'Gunakan salah satu saja; jika harus berdampingan, arahkan port Docker ke 5433:5432 lalu hubungkan alat GUI ke port 5433.',
        },
        {
          title: 'Menambahkan titik koma di akhir meta-command psql atau panik saat password tak tampil',
          mistake: 'Mengetik \\l; atau mengira keyboard rusak karena password tidak memunculkan tanda bintang di psql.exe.',
          industryFix: 'Meta-command psql tidak memakai titik koma. Saat diminta password, tetap ketik sampai selesai lalu tekan Enter.',
        },
      ],
    },
    {
      id: 'f14-m3',
      code: '14.3',
      title: 'CREATE TABLE & Tipe Data: Uang Eksak (NUMERIC / BIGINT) & TIMESTAMPTZ',
      summary:
        'Setelah ini kamu bisa merancang tabel PostgreSQL memakai CREATE TABLE dengan tipe data tepat (BIGINT atau NUMERIC untuk uang, larangan keras FLOAT untuk uang, TIMESTAMPTZ untuk waktu) serta penjaga NOT NULL, UNIQUE, DEFAULT, dan CHECK.',
      estimatedMinutes: 45,
      paragraphs: [
        'Sebelum bisa mengisi data, kita harus membuat kerangka tabelnya menggunakan perintah CREATE TABLE. Di dalam tanda kurung, setiap kolom ditulis dengan pola: nama_kolom TIPE_DATA aturan_tambahan, dipisahkan tanda koma. Pemilihan tipe data bukan hal sepele—sekali salah memilih tipe uang atau waktu, laporan keuangan bisa meleset.',
        'Aturan keras nomor satu untuk uang di PostgreSQL: JANGAN PERNAH memakai FLOAT, REAL, atau DOUBLE PRECISION untuk menyimpan harga, saldo, atau total belanja! Bilangan pecahan biner tidak bisa mewakili angka desimal secara eksak (ingat masalah 0.1 + 0.2 = 0.30000000000000004 di JavaScript?). Untuk Rupiah utuh tanpa desimal, gunakan BIGINT (atau INTEGER untuk nominal kecil). Untuk mata uang yang punya desimal/sen (misalnya USD atau diskon pecahan presisi), gunakan NUMERIC(12, 2)—maksimal 12 digit total dengan 2 angka di belakang koma.',
        'Aturan kedua untuk waktu: selalu gunakan TIMESTAMPTZ (singkatan dari timestamp with time zone), bukan TIMESTAMP biasa. TIMESTAMPTZ menyimpan titik waktu secara konsisten dalam UTC lalu menampilkannya sesuai zona waktu pembaca (misalnya WIB UTC+7). Kalau kamu memakai TIMESTAMP polos, saat server berada di zona waktu UTC sementara tokomu buka di Bandung, jam transaksi bisa meleset 7 jam!',
        'Agar tidak ada baris cacat yang masuk ke tabel, PostgreSQL menyediakan aturan penjaga (Constraints) langsung pada kolom: PRIMARY KEY (identitas unik tiap baris, biasanya BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY), NOT NULL (kolom wajib diisi), UNIQUE (tidak boleh kembar, cocok untuk sku), DEFAULT (nilai bawaan bila tidak diisi, misal DEFAULT 0 atau DEFAULT TRUE atau DEFAULT NOW()), serta CHECK (syarat logika wajib benar, misal CHECK (price >= 0) agar harga minus langsung ditolak).',
        'Coba sendiri: kerjakan 4 latihan CREATE TABLE bertahap di bawah ini—mulai dari tabel products sederhana, memperbaiki tabel yang salah memakai FLOAT dan TIMESTAMP, menambahkan DEFAULT dan CHECK, hingga merancang tabel shift kasir cashier_shifts.',
      ],
      analogy:
        'Membuat tabel SQL dengan tipe data dan CHECK constraint ibarat membuat formulir cetak di bank dengan kotak khusus: kotak "Nominal Setoran" hanya menerima angka bulat positif, kotak "Kode Unik" menolak nomor yang sudah terdaftar, dan stempel "Waktu Terima" otomatis mencatat jam beserta zona waktunya.',
      bullets: [
        'Uang wajib memakai BIGINT / INTEGER (Rupiah bulat) atau NUMERIC(p, s) (angka presisi berdesimal) — DILARANG memakai FLOAT, REAL, atau DOUBLE PRECISION.',
        'Waktu wajib memakai TIMESTAMPTZ (bukan TIMESTAMP polos) agar tidak meleset antar zona waktu server dan toko.',
        'Gunakan TEXT untuk teks umum di PostgreSQL (tidak lebih lambat dari VARCHAR(255)) dan BOOLEAN untuk nilai true/false.',
        'Pasang NOT NULL, UNIQUE, DEFAULT, dan CHECK (price >= 0) langsung di tabel agar data salah tertolak otomatis.',
      ],
      table: {
        caption: 'Panduan Memilih Tipe Data PostgreSQL untuk TokoKarsa',
        headers: ['Kebutuhan Data', 'Tipe Salah (Hindari)', 'Tipe Benar (PostgreSQL)', 'Alasan'],
        rows: [
          ['Harga Rupiah / kas awal', 'FLOAT / REAL / DOUBLE', 'BIGINT (atau INTEGER)', 'Eksak tanpa pembulatan biner, bebas selisih receh'],
          ['Harga berdesimal (USD/sen)', 'FLOAT / DOUBLE PRECISION', 'NUMERIC(12, 2)', 'Presisi desimal eksak hingga 2 angka di belakang koma'],
          ['Waktu pembuatan / arsip', 'TEXT / TIMESTAMP biasa', 'TIMESTAMPTZ', 'Menjaga titik waktu lintas zona waktu UTC vs WIB'],
          ['ID unik otomatis', 'TEXT acak manual', 'BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY', 'Nomor urut unik otomatis sesuai standar SQL modern'],
          ['Status aktif / tutup shift', 'TEXT ("ya"/"tidak")', 'BOOLEAN', 'Tegas hanya bernilai TRUE atau FALSE'],
        ],
      },
      dissectedCode: {
        title: 'Bedah CREATE TABLE products dengan Tipe Data Aman & Penjaga Kolom',
        language: 'sql',
        caption: 'Perhatikan penggunaan BIGINT/NUMERIC untuk uang, TIMESTAMPTZ untuk waktu, dan CHECK untuk mencegah nilai minus.',
        lines: [
          {
            code: 'CREATE TABLE products (',
            syntaxFocus: 'CREATE TABLE <nama_tabel> (',
            explanation: 'Memulai definisi struktur tabel baru bernama products.',
            whyUsed: 'Nama tabel jamak dan huruf kecil (snake_case) adalah konvensi rapi di PostgreSQL.',
          },
          {
            code: '  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,',
            syntaxFocus: 'Identitas otomatis PRIMARY KEY',
            explanation: 'Membuat nomor identitas unik otomatis 64-bit yang tidak boleh kosong dan tidak boleh kembar.',
            whyUsed: 'Standar PostgreSQL modern untuk memberi setiap baris satu penanda pasti.',
          },
          {
            code: '  sku TEXT NOT NULL UNIQUE,',
            syntaxFocus: 'TEXT + NOT NULL + UNIQUE',
            explanation: 'Kode barang wajib diisi dan tidak boleh sama antar dua produk berbeda.',
            whyUsed: 'Mencegah dua barang berbeda memakai kode barcode/SKU yang kembar.',
          },
          {
            code: '  name TEXT NOT NULL,',
            syntaxFocus: 'TEXT NOT NULL',
            explanation: 'Menyimpan nama produk yang wajib diisi.',
            whyUsed: 'Mencegah tersimpannya baris produk tanpa nama.',
          },
          {
            code: '  price NUMERIC(12, 2) NOT NULL CHECK (price >= 0),',
            syntaxFocus: 'NUMERIC(12, 2) + CHECK',
            explanation: 'Menyimpan harga secara presisi desimal (bukan FLOAT!) dan menolak nilai negatif.',
            whyUsed: 'Menghilangkan bug pembulatan biner sekaligus mencegah salah input harga minus.',
          },
          {
            code: '  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),',
            syntaxFocus: 'DEFAULT 0 + CHECK (stock >= 0)',
            explanation: 'Bila stok tidak disebutkan saat mengisi produk, nilainya otomatis 0 dan tidak pernah boleh minus.',
            whyUsed: 'Melindungi saldo inventaris barang langsung dari tingkat database.',
          },
          {
            code: '  is_active BOOLEAN NOT NULL DEFAULT TRUE,',
            syntaxFocus: 'BOOLEAN DEFAULT TRUE',
            explanation: 'Penanda apakah produk sedang aktif dijual (nilai awal TRUE).',
            whyUsed: 'Menghindari teks bebas seperti "aktif" vs "Aktif" yang rawan salah ketik.',
          },
          {
            code: '  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()',
            syntaxFocus: 'TIMESTAMPTZ DEFAULT NOW()',
            explanation: 'Merekam waktu pembuatan baris lengkap dengan zona waktu secara otomatis.',
            whyUsed: 'Aman bila server cloud dan toko berada di zona waktu yang berbeda.',
          },
          {
            code: ');',
            syntaxFocus: 'Penutup definisi tabel',
            explanation: 'Menutup kurung dan menjalankan pembuatan tabel (perhatikan baris terakhir kolom tidak memakai koma).',
            whyUsed: 'Koma berlebih sebelum ");" akan memicu error sintaks di PostgreSQL.',
          },
        ],
      },
      exercises: [
        {
          id: 'f14-m3-ex1',
          title: 'Buat Tabel products Pertama (Tanpa FLOAT)',
          difficulty: 1,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` dengan perintah `CREATE TABLE products (...)` yang memiliki 5 kolom:\n1. `id`: `BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY`\n2. `sku`: `TEXT NOT NULL UNIQUE`\n3. `name`: `TEXT NOT NULL`\n4. `price`: tipe `BIGINT` atau `INTEGER` atau `NUMERIC(12, 2)` (WAJIB `NOT NULL`, DILARANG `FLOAT`/`REAL`/`DOUBLE`)\n5. `stock`: `INTEGER NOT NULL`\n\nOutput yang diharapkan: `TABLE_OK:products|COLS:5`.',
          starterCode: `// TODO: tulis CREATE TABLE products dengan 5 kolom sesuai instruksi
const sql = \`

\`;

function parseCreateTable(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '');
  const m = /^create\\s+table\\s+([a-z_][a-z0-9_]*)\\s*\\(([\\s\\S]+)\\)$/i.exec(clean);
  if (!m) return null;
  const body = m[2];
  const parts = [];
  let current = '';
  let depth = 0;
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) {
      if (current.trim()) parts.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) parts.push(current.trim());
  const cols = {};
  for (const part of parts) {
    const normalized = part.replace(/\\s+/g, ' ').trim();
    const cm = /^([a-z_][a-z0-9_]*)\\s+([\\s\\S]+)$/i.exec(normalized);
    if (!cm) return null;
    cols[cm[1].toLowerCase()] = cm[2].toLowerCase();
  }
  return { table: m[1].toLowerCase(), cols, count: parts.length };
}

const parsed = parseCreateTable(sql);
if (!parsed || parsed.table !== 'products') {
  console.log('ERROR: Format harus CREATE TABLE products (...);');
} else if (parsed.count !== 5) {
  console.log('ERROR: Jumlah kolom harus 5, terdeteksi ' + parsed.count);
} else {
  const c = parsed.cols;
  const priceDef = c.price || '';
  if (/\\b(float|real|double)\\b/.test(priceDef)) {
    console.log('ERROR: Dilarang memakai FLOAT/REAL/DOUBLE untuk kolom uang price');
  } else if (
    c.id && /\\b(bigint|bigserial)\\b/.test(c.id) && /primary\\s+key/.test(c.id) &&
    c.sku && /^text\\b/.test(c.sku) && /not\\s+null/.test(c.sku) && /\\bunique\\b/.test(c.sku) &&
    c.name && /^text\\b/.test(c.name) && /not\\s+null/.test(c.name) &&
    /^(bigint|integer|int|numeric(\\s*\\(\\s*\\d+\\s*,\\s*\\d+\\s*\\))?)(?=\\s|$)/.test(priceDef) && /not\\s+null/.test(priceDef) &&
    c.stock && /^(integer|int)\\b/.test(c.stock) && /not\\s+null/.test(c.stock)
  ) {
    console.log('TABLE_OK:' + parsed.table + '|COLS:' + parsed.count);
  } else {
    console.log('ERROR: Periksa kembali nama kolom, tipe data, dan aturan NOT NULL/UNIQUE/PRIMARY KEY');
  }
}`,
          expectedOutput: ['TABLE_OK:products|COLS:5'],
          hints: [
            'Pisahkan setiap kolom dengan tanda koma, tetapi jangan beri koma setelah kolom terakhir (`stock`).',
            'Untuk `price`, pakai `BIGINT NOT NULL` atau `NUMERIC(12, 2) NOT NULL`.',
          ],
          solution: `const sql = \`
  CREATE TABLE products (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    sku TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    price BIGINT NOT NULL,
    stock INTEGER NOT NULL
  );
\`;

function parseCreateTable(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '');
  const m = /^create\\s+table\\s+([a-z_][a-z0-9_]*)\\s*\\(([\\s\\S]+)\\)$/i.exec(clean);
  if (!m) return null;
  const body = m[2];
  const parts = [];
  let current = '';
  let depth = 0;
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) {
      if (current.trim()) parts.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) parts.push(current.trim());
  const cols = {};
  for (const part of parts) {
    const normalized = part.replace(/\\s+/g, ' ').trim();
    const cm = /^([a-z_][a-z0-9_]*)\\s+([\\s\\S]+)$/i.exec(normalized);
    if (!cm) return null;
    cols[cm[1].toLowerCase()] = cm[2].toLowerCase();
  }
  return { table: m[1].toLowerCase(), cols, count: parts.length };
}

const parsed = parseCreateTable(sql);
if (!parsed || parsed.table !== 'products') {
  console.log('ERROR: Format harus CREATE TABLE products (...);');
} else if (parsed.count !== 5) {
  console.log('ERROR: Jumlah kolom harus 5, terdeteksi ' + parsed.count);
} else {
  const c = parsed.cols;
  const priceDef = c.price || '';
  if (/\\b(float|real|double)\\b/.test(priceDef)) {
    console.log('ERROR: Dilarang memakai FLOAT/REAL/DOUBLE untuk kolom uang price');
  } else if (
    c.id && /\\b(bigint|bigserial)\\b/.test(c.id) && /primary\\s+key/.test(c.id) &&
    c.sku && /^text\\b/.test(c.sku) && /not\\s+null/.test(c.sku) && /\\bunique\\b/.test(c.sku) &&
    c.name && /^text\\b/.test(c.name) && /not\\s+null/.test(c.name) &&
    /^(bigint|integer|int|numeric(\\s*\\(\\s*\\d+\\s*,\\s*\\d+\\s*\\))?)(?=\\s|$)/.test(priceDef) && /not\\s+null/.test(priceDef) &&
    c.stock && /^(integer|int)\\b/.test(c.stock) && /not\\s+null/.test(c.stock)
  ) {
    console.log('TABLE_OK:' + parsed.table + '|COLS:' + parsed.count);
  } else {
    console.log('ERROR: Periksa kembali nama kolom, tipe data, dan aturan NOT NULL/UNIQUE/PRIMARY KEY');
  }
}`,
        },
        {
          id: 'f14-m3-ex2',
          title: 'Perbaiki Tabel store_prices dari FLOAT & TIMESTAMP',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Tabel `store_prices` di starter kode mengandung 3 kesalahan berbahaya:\n1. `sku` belum memiliki `NOT NULL UNIQUE`.\n2. `price` memakai `FLOAT` (HARAM untuk uang!) — ubah ke `NUMERIC(12, 2)` atau `BIGINT`.\n3. `recorded_at` memakai `TIMESTAMP` biasa — ubah ke `TIMESTAMPTZ`.\n\nPerbaiki definisi SQL di dalam variabel `sql` hingga output mencetak: `FIX_OK:store_prices`.',
          starterCode: `// TODO: perbaiki 3 kesalahan tipe data & constraint pada tabel store_prices
const sql = \`
  CREATE TABLE store_prices (
    sku TEXT,
    price FLOAT NOT NULL,
    recorded_at TIMESTAMP NOT NULL DEFAULT NOW()
  );
\`;

function parseCreateTable(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '');
  const m = /^create\\s+table\\s+([a-z_][a-z0-9_]*)\\s*\\(([\\s\\S]+)\\)$/i.exec(clean);
  if (!m) return null;
  const body = m[2];
  const parts = [];
  let current = '';
  let depth = 0;
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) {
      if (current.trim()) parts.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) parts.push(current.trim());
  const cols = {};
  for (const part of parts) {
    const normalized = part.replace(/\\s+/g, ' ').trim();
    const cm = /^([a-z_][a-z0-9_]*)\\s+([\\s\\S]+)$/i.exec(normalized);
    if (!cm) return null;
    cols[cm[1].toLowerCase()] = cm[2].toLowerCase();
  }
  return { table: m[1].toLowerCase(), cols, count: parts.length };
}

const parsed = parseCreateTable(sql);
if (!parsed || parsed.table !== 'store_prices' || parsed.count !== 3) {
  console.log('ERROR: Pertahankan tabel store_prices dengan 3 kolom');
} else {
  const skuDef = parsed.cols.sku || '';
  const priceDef = parsed.cols.price || '';
  const timeDef = parsed.cols.recorded_at || '';
  if (/\\b(float|real|double)\\b/.test(priceDef)) {
    console.log('ERROR: Kolom price masih memakai tipe floating-point!');
  } else if (!/\\btimestamptz\\b/.test(timeDef) && !/timestamp\\s+with\\s+time\\s+zone/.test(timeDef)) {
    console.log('ERROR: Kolom recorded_at wajib memakai TIMESTAMPTZ');
  } else if (!(/not\\s+null/.test(skuDef) && /\\bunique\\b/.test(skuDef))) {
    console.log('ERROR: Kolom sku wajib memiliki NOT NULL dan UNIQUE');
  } else if (/^(numeric\\s*\\(\\s*\\d+\\s*,\\s*\\d+\\s*\\)|bigint)(?=\\s|$)/.test(priceDef) && /not\\s+null/.test(priceDef)) {
    console.log('FIX_OK:store_prices');
  } else {
    console.log('ERROR: Kolom price harus NUMERIC(12, 2) NOT NULL atau BIGINT NOT NULL');
  }
}`,
          expectedOutput: ['FIX_OK:store_prices'],
          hints: [
            'Ubah `sku TEXT,` menjadi `sku TEXT NOT NULL UNIQUE,`.',
            'Ubah `FLOAT` pada `price` menjadi `NUMERIC(12, 2)` (atau `BIGINT`).',
            'Ubah `TIMESTAMP` pada `recorded_at` menjadi `TIMESTAMPTZ`.',
          ],
          solution: `const sql = \`
  CREATE TABLE store_prices (
    sku TEXT NOT NULL UNIQUE,
    price NUMERIC(12, 2) NOT NULL,
    recorded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );
\`;

function parseCreateTable(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '');
  const m = /^create\\s+table\\s+([a-z_][a-z0-9_]*)\\s*\\(([\\s\\S]+)\\)$/i.exec(clean);
  if (!m) return null;
  const body = m[2];
  const parts = [];
  let current = '';
  let depth = 0;
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) {
      if (current.trim()) parts.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) parts.push(current.trim());
  const cols = {};
  for (const part of parts) {
    const normalized = part.replace(/\\s+/g, ' ').trim();
    const cm = /^([a-z_][a-z0-9_]*)\\s+([\\s\\S]+)$/i.exec(normalized);
    if (!cm) return null;
    cols[cm[1].toLowerCase()] = cm[2].toLowerCase();
  }
  return { table: m[1].toLowerCase(), cols, count: parts.length };
}

const parsed = parseCreateTable(sql);
if (!parsed || parsed.table !== 'store_prices' || parsed.count !== 3) {
  console.log('ERROR: Pertahankan tabel store_prices dengan 3 kolom');
} else {
  const skuDef = parsed.cols.sku || '';
  const priceDef = parsed.cols.price || '';
  const timeDef = parsed.cols.recorded_at || '';
  if (/\\b(float|real|double)\\b/.test(priceDef)) {
    console.log('ERROR: Kolom price masih memakai tipe floating-point!');
  } else if (!/\\btimestamptz\\b/.test(timeDef) && !/timestamp\\s+with\\s+time\\s+zone/.test(timeDef)) {
    console.log('ERROR: Kolom recorded_at wajib memakai TIMESTAMPTZ');
  } else if (!(/not\\s+null/.test(skuDef) && /\\bunique\\b/.test(skuDef))) {
    console.log('ERROR: Kolom sku wajib memiliki NOT NULL dan UNIQUE');
  } else if (/^(numeric\\s*\\(\\s*\\d+\\s*,\\s*\\d+\\s*\\)|bigint)(?=\\s|$)/.test(priceDef) && /not\\s+null/.test(priceDef)) {
    console.log('FIX_OK:store_prices');
  } else {
    console.log('ERROR: Kolom price harus NUMERIC(12, 2) NOT NULL atau BIGINT NOT NULL');
  }
}`,
        },
        {
          id: 'f14-m3-ex3',
          title: 'Pasang DEFAULT & CHECK Guard pada Tabel products',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Lengkapi `CREATE TABLE products` di variabel `sql` dengan 5 kolom penjaga:\n1. `sku`: `TEXT NOT NULL UNIQUE`\n2. `price`: `BIGINT` atau `NUMERIC(12, 2)`, wajib `NOT NULL` dan `CHECK (price >= 0)`\n3. `stock`: `INTEGER`, wajib `NOT NULL`, `DEFAULT 0`, dan `CHECK (stock >= 0)`\n4. `is_active`: `BOOLEAN NOT NULL DEFAULT TRUE`\n5. `created_at`: `TIMESTAMPTZ NOT NULL DEFAULT NOW()`\n\nOutput yang diharapkan: `GUARD_OK:products|CHECK:2`.',
          starterCode: `// TODO: tulis CREATE TABLE products lengkap dengan DEFAULT dan CHECK
const sql = \`

\`;

function parseCreateTable(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '');
  const m = /^create\\s+table\\s+([a-z_][a-z0-9_]*)\\s*\\(([\\s\\S]+)\\)$/i.exec(clean);
  if (!m) return null;
  const body = m[2];
  const parts = [];
  let current = '';
  let depth = 0;
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) {
      if (current.trim()) parts.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) parts.push(current.trim());
  const cols = {};
  for (const part of parts) {
    const normalized = part.replace(/\\s+/g, ' ').trim();
    const cm = /^([a-z_][a-z0-9_]*)\\s+([\\s\\S]+)$/i.exec(normalized);
    if (!cm) return null;
    cols[cm[1].toLowerCase()] = cm[2].toLowerCase();
  }
  return { table: m[1].toLowerCase(), cols, count: parts.length };
}

const parsed = parseCreateTable(sql);
if (!parsed || parsed.table !== 'products' || parsed.count !== 5) {
  console.log('ERROR: Buat CREATE TABLE products dengan 5 kolom sesuai instruksi');
} else {
  const c = parsed.cols;
  const priceDef = c.price || '';
  const stockDef = c.stock || '';
  const activeDef = c.is_active || '';
  const createdDef = c.created_at || '';
  const priceCheck = /check\\s*\\(\\s*price\\s*>=\\s*0\\s*\\)/.test(priceDef);
  const stockCheck = /check\\s*\\(\\s*stock\\s*>=\\s*0\\s*\\)/.test(stockDef);
  const ok =
    !/\\b(float|real|double)\\b/.test(priceDef) &&
    c.sku && /^text\\b/.test(c.sku) && /not\\s+null/.test(c.sku) && /\\bunique\\b/.test(c.sku) &&
    /^(bigint|numeric(\\s*\\(\\s*\\d+\\s*,\\s*\\d+\\s*\\))?)(?=\\s|$)/.test(priceDef) && /not\\s+null/.test(priceDef) && priceCheck &&
    /^(integer|int)\\b/.test(stockDef) && /not\\s+null/.test(stockDef) && /default\\s+0\\b/.test(stockDef) && stockCheck &&
    /^(boolean|bool)\\b/.test(activeDef) && /not\\s+null/.test(activeDef) && /default\\s+true\\b/.test(activeDef) &&
    /\\b(timestamptz|timestamp\\s+with\\s+time\\s+zone)\\b/.test(createdDef) && /not\\s+null/.test(createdDef) && /default\\s+(now\\s*\\(\\s*\\)|current_timestamp)(?=\\s|$)/.test(createdDef);
  if (ok) {
    console.log('GUARD_OK:products|CHECK:2');
  } else {
    console.log('ERROR: Pastikan tipe data, DEFAULT, dan kedua CHECK (price >= 0 / stock >= 0) benar');
  }
}`,
          expectedOutput: ['GUARD_OK:products|CHECK:2'],
          hints: [
            'Urutan modifier seperti `NOT NULL DEFAULT 0` maupun `DEFAULT 0 NOT NULL` sama-sama diterima.',
            'Pastikan `CHECK (price >= 0)` dan `CHECK (stock >= 0)` ditulis dengan tanda `>= 0`.',
          ],
          solution: `const sql = \`
  CREATE TABLE products (
    sku TEXT NOT NULL UNIQUE,
    price BIGINT NOT NULL CHECK (price >= 0),
    stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );
\`;

function parseCreateTable(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '');
  const m = /^create\\s+table\\s+([a-z_][a-z0-9_]*)\\s*\\(([\\s\\S]+)\\)$/i.exec(clean);
  if (!m) return null;
  const body = m[2];
  const parts = [];
  let current = '';
  let depth = 0;
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) {
      if (current.trim()) parts.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) parts.push(current.trim());
  const cols = {};
  for (const part of parts) {
    const normalized = part.replace(/\\s+/g, ' ').trim();
    const cm = /^([a-z_][a-z0-9_]*)\\s+([\\s\\S]+)$/i.exec(normalized);
    if (!cm) return null;
    cols[cm[1].toLowerCase()] = cm[2].toLowerCase();
  }
  return { table: m[1].toLowerCase(), cols, count: parts.length };
}

const parsed = parseCreateTable(sql);
if (!parsed || parsed.table !== 'products' || parsed.count !== 5) {
  console.log('ERROR: Buat CREATE TABLE products dengan 5 kolom sesuai instruksi');
} else {
  const c = parsed.cols;
  const priceDef = c.price || '';
  const stockDef = c.stock || '';
  const activeDef = c.is_active || '';
  const createdDef = c.created_at || '';
  const priceCheck = /check\\s*\\(\\s*price\\s*>=\\s*0\\s*\\)/.test(priceDef);
  const stockCheck = /check\\s*\\(\\s*stock\\s*>=\\s*0\\s*\\)/.test(stockDef);
  const ok =
    !/\\b(float|real|double)\\b/.test(priceDef) &&
    c.sku && /^text\\b/.test(c.sku) && /not\\s+null/.test(c.sku) && /\\bunique\\b/.test(c.sku) &&
    /^(bigint|numeric(\\s*\\(\\s*\\d+\\s*,\\s*\\d+\\s*\\))?)(?=\\s|$)/.test(priceDef) && /not\\s+null/.test(priceDef) && priceCheck &&
    /^(integer|int)\\b/.test(stockDef) && /not\\s+null/.test(stockDef) && /default\\s+0\\b/.test(stockDef) && stockCheck &&
    /^(boolean|bool)\\b/.test(activeDef) && /not\\s+null/.test(activeDef) && /default\\s+true\\b/.test(activeDef) &&
    /\\b(timestamptz|timestamp\\s+with\\s+time\\s+zone)\\b/.test(createdDef) && /not\\s+null/.test(createdDef) && /default\\s+(now\\s*\\(\\s*\\)|current_timestamp)(?=\\s|$)/.test(createdDef);
  if (ok) {
    console.log('GUARD_OK:products|CHECK:2');
  } else {
    console.log('ERROR: Pastikan tipe data, DEFAULT, dan kedua CHECK (price >= 0 / stock >= 0) benar');
  }
}`,
        },
        {
          id: 'f14-m3-ex4',
          title: 'Rancang Tabel Shift Kasir (cashier_shifts)',
          difficulty: 3,
          language: 'javascript',
          instruction:
            'Rancang tabel baru `cashier_shifts` untuk mencatat pembukaan shift kasir TokoKarsa dengan 6 kolom:\n1. `id`: `BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY`\n2. `shift_code`: `TEXT NOT NULL UNIQUE`\n3. `cashier_name`: `TEXT NOT NULL`\n4. `opening_cash`: `BIGINT` atau `NUMERIC(12, 2)`, wajib `NOT NULL`, `DEFAULT 0`, dan `CHECK (opening_cash >= 0)` (dilarang `FLOAT`)\n5. `is_closed`: `BOOLEAN NOT NULL DEFAULT FALSE`\n6. `opened_at`: `TIMESTAMPTZ NOT NULL DEFAULT NOW()`\n\nOutput yang diharapkan: `SHIFT_TABLE_OK:cashier_shifts|COLS:6`.',
          starterCode: `// TODO: buat CREATE TABLE cashier_shifts dengan 6 kolom lengkap
const sql = \`

\`;

function parseCreateTable(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '');
  const m = /^create\\s+table\\s+([a-z_][a-z0-9_]*)\\s*\\(([\\s\\S]+)\\)$/i.exec(clean);
  if (!m) return null;
  const body = m[2];
  const parts = [];
  let current = '';
  let depth = 0;
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) {
      if (current.trim()) parts.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) parts.push(current.trim());
  const cols = {};
  for (const part of parts) {
    const normalized = part.replace(/\\s+/g, ' ').trim();
    const cm = /^([a-z_][a-z0-9_]*)\\s+([\\s\\S]+)$/i.exec(normalized);
    if (!cm) return null;
    cols[cm[1].toLowerCase()] = cm[2].toLowerCase();
  }
  return { table: m[1].toLowerCase(), cols, count: parts.length };
}

const parsed = parseCreateTable(sql);
if (!parsed || parsed.table !== 'cashier_shifts' || parsed.count !== 6) {
  console.log('ERROR: Buat CREATE TABLE cashier_shifts dengan 6 kolom');
} else {
  const c = parsed.cols;
  const cashDef = c.opening_cash || '';
  if (/\\b(float|real|double)\\b/.test(cashDef)) {
    console.log('ERROR: opening_cash dilarang memakai FLOAT/REAL/DOUBLE');
  } else {
    const ok =
      c.id && /\\b(bigint|bigserial)\\b/.test(c.id) && /primary\\s+key/.test(c.id) &&
      c.shift_code && /^text\\b/.test(c.shift_code) && /not\\s+null/.test(c.shift_code) && /\\bunique\\b/.test(c.shift_code) &&
      c.cashier_name && /^text\\b/.test(c.cashier_name) && /not\\s+null/.test(c.cashier_name) &&
      /^(bigint|numeric(\\s*\\(\\s*\\d+\\s*,\\s*\\d+\\s*\\))?)(?=\\s|$)/.test(cashDef) &&
        /not\\s+null/.test(cashDef) &&
        /default\\s+0\\b/.test(cashDef) &&
        /check\\s*\\(\\s*opening_cash\\s*>=\\s*0\\s*\\)/.test(cashDef) &&
      c.is_closed && /^(boolean|bool)\\b/.test(c.is_closed) && /not\\s+null/.test(c.is_closed) && /default\\s+false\\b/.test(c.is_closed) &&
      c.opened_at && /\\b(timestamptz|timestamp\\s+with\\s+time\\s+zone)\\b/.test(c.opened_at) && /not\\s+null/.test(c.opened_at) && /default\\s+(now\\s*\\(\\s*\\)|current_timestamp)(?=\\s|$)/.test(c.opened_at);
    if (ok) {
      console.log('SHIFT_TABLE_OK:cashier_shifts|COLS:6');
    } else {
      console.log('ERROR: Periksa kembali tipe data dan aturan pada ke-6 kolom cashier_shifts');
    }
  }
}`,
          expectedOutput: ['SHIFT_TABLE_OK:cashier_shifts|COLS:6'],
          hints: [
            'Kas awal (`opening_cash`) adalah uang, jadi gunakan `BIGINT` atau `NUMERIC(12, 2)` lengkap dengan `NOT NULL DEFAULT 0 CHECK (opening_cash >= 0)`.',
            'Shift yang baru dibuka belum ditutup, jadi `is_closed BOOLEAN NOT NULL DEFAULT FALSE`.',
          ],
          solution: `const sql = \`
  CREATE TABLE cashier_shifts (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    shift_code TEXT NOT NULL UNIQUE,
    cashier_name TEXT NOT NULL,
    opening_cash NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (opening_cash >= 0),
    is_closed BOOLEAN NOT NULL DEFAULT FALSE,
    opened_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );
\`;

function parseCreateTable(input) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '');
  const m = /^create\\s+table\\s+([a-z_][a-z0-9_]*)\\s*\\(([\\s\\S]+)\\)$/i.exec(clean);
  if (!m) return null;
  const body = m[2];
  const parts = [];
  let current = '';
  let depth = 0;
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) {
      if (current.trim()) parts.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) parts.push(current.trim());
  const cols = {};
  for (const part of parts) {
    const normalized = part.replace(/\\s+/g, ' ').trim();
    const cm = /^([a-z_][a-z0-9_]*)\\s+([\\s\\S]+)$/i.exec(normalized);
    if (!cm) return null;
    cols[cm[1].toLowerCase()] = cm[2].toLowerCase();
  }
  return { table: m[1].toLowerCase(), cols, count: parts.length };
}

const parsed = parseCreateTable(sql);
if (!parsed || parsed.table !== 'cashier_shifts' || parsed.count !== 6) {
  console.log('ERROR: Buat CREATE TABLE cashier_shifts dengan 6 kolom');
} else {
  const c = parsed.cols;
  const cashDef = c.opening_cash || '';
  if (/\\b(float|real|double)\\b/.test(cashDef)) {
    console.log('ERROR: opening_cash dilarang memakai FLOAT/REAL/DOUBLE');
  } else {
    const ok =
      c.id && /\\b(bigint|bigserial)\\b/.test(c.id) && /primary\\s+key/.test(c.id) &&
      c.shift_code && /^text\\b/.test(c.shift_code) && /not\\s+null/.test(c.shift_code) && /\\bunique\\b/.test(c.shift_code) &&
      c.cashier_name && /^text\\b/.test(c.cashier_name) && /not\\s+null/.test(c.cashier_name) &&
      /^(bigint|numeric(\\s*\\(\\s*\\d+\\s*,\\s*\\d+\\s*\\))?)(?=\\s|$)/.test(cashDef) &&
        /not\\s+null/.test(cashDef) &&
        /default\\s+0\\b/.test(cashDef) &&
        /check\\s*\\(\\s*opening_cash\\s*>=\\s*0\\s*\\)/.test(cashDef) &&
      c.is_closed && /^(boolean|bool)\\b/.test(c.is_closed) && /not\\s+null/.test(c.is_closed) && /default\\s+false\\b/.test(c.is_closed) &&
      c.opened_at && /\\b(timestamptz|timestamp\\s+with\\s+time\\s+zone)\\b/.test(c.opened_at) && /not\\s+null/.test(c.opened_at) && /default\\s+(now\\s*\\(\\s*\\)|current_timestamp)(?=\\s|$)/.test(c.opened_at);
    if (ok) {
      console.log('SHIFT_TABLE_OK:cashier_shifts|COLS:6');
    } else {
      console.log('ERROR: Periksa kembali tipe data dan aturan pada ke-6 kolom cashier_shifts');
    }
  }
}`,
        },
      ],
      pitfalls: [
        {
          title: 'Memakai FLOAT / REAL untuk menyimpan harga Rupiah atau nominal uang',
          mistake: 'Memilih price FLOAT terlihat mudah, tetapi perhitungan desimal biner menghasilkan selisih receh seperti 0.30000000000000004 saat laporan dijumlahkan.',
          industryFix: 'Selalu pakai BIGINT/INTEGER untuk Rupiah bulat atau NUMERIC(12, 2) untuk nominal yang memerlukan angka desimal eksak.',
        },
        {
          title: 'Memakai TIMESTAMP biasa dan meninggalkan koma sebelum tutup kurung',
          mistake: 'TIMESTAMP polos tidak menyimpan zona waktu sehingga laporan lintas server UTC dan toko WIB meleset, sedangkan koma berlebih di kolom terakhir langsung memicu syntax error.',
          industryFix: 'Selalu pilih TIMESTAMPTZ dan pastikan kolom terakhir di dalam CREATE TABLE tidak diberi koma di ujungnya.',
        },
      ],
    },
    {
      id: 'f14-m4',
      code: '14.4',
      title: 'INSERT & SELECT Dasar: WHERE, ORDER BY, LIMIT & LIKE / ILIKE',
      summary:
        'Setelah ini kamu bisa memasukkan data produk baru dengan INSERT (satu atau banyak baris) serta menyaring, mengurutkan, membatasi, dan mencari nama produk menggunakan WHERE, ORDER BY, LIMIT, LIKE, dan ILIKE.',
      estimatedMinutes: 45,
      paragraphs: [
        'Setelah tabel berdiri, kita mengisi baris pertamanya memakai perintah INSERT INTO nama_tabel (kolom1, kolom2) VALUES (nilai1, nilai2);. Kamu bisa menyisipkan beberapa baris sekaligus cukup dengan memisahkan setiap tanda kurung VALUES menggunakan koma. Teks wajib dibungkus tanda kutip tunggal (\'Kopi Arabika\'), sedangkan angka ditulis polos tanpa titik pemisah ribuan (45000). Jika ingin langsung melihat baris yang baru masuk, tambahkan RETURNING * di akhir INSERT.',
        'Untuk mencari data secara spesifik, kita menambahkan klausa WHERE setelah FROM. Operator dasar di WHERE meliputi = (sama dengan), <> atau != (tidak sama), >, >=, <, <=, BETWEEN (rentang), IN (salah satu dari daftar), serta penggabung logika AND dan OR. Jika ada kondisi AND dan OR sekaligus, selalu bungkus bagian OR dengan tanda kurung agar prioritasnya tidak keliru.',
        'Secara bawaan, urutan baris hasil SELECT tidak dijamin rapi. Untuk mengurutkannya, tambahkan ORDER BY nama_kolom ASC (dari kecil ke besar / A–Z, default bila tidak ditulis) atau DESC (dari besar ke kecil / Z–A). Kamu juga dapat membatasi jumlah baris keluar memakai LIMIT angka (misalnya LIMIT 2 untuk mengambil 2 produk termahal), dan menambahkan OFFSET angka bila perlu melompati beberapa baris pertama.',
        'Untuk pencarian potongan teks, SQL standar memiliki LIKE dengan wildcard % (nol atau banyak karakter bebas) dan _ (tepat satu karakter bebas). Di PostgreSQL, LIKE bersifat peka huruf besar/kecil: \'%kopi%\' TIDAK cocok dengan \'Kopi Arabika 250g\'. Solusi praktis khas PostgreSQL adalah ILIKE (insensitive LIKE) yang mengabaikan perbedaan huruf besar dan kecil sehingga \'%kopi%\' cocok dengan \'Kopi Arabika\' maupun \'KOPI Robusta\'.',
        'Coba sendiri: ke-4 latihan di bawah ini menjalankan query SQL yang kamu tulis terhadap tabel dummy products TokoKarsa secara nyata—termasuk jebakan produk stok 0 dan perbedaan huruf kapital pada LIKE vs ILIKE.',
      ],
      analogy:
        'Klausa SELECT bekerja seperti petugas gudang: FROM memilih rak produk, WHERE menyaring barang sesuai syarat di kertas catatan, ORDER BY menata urutannya dari yang termahal atau termurah, dan LIMIT menentukan berapa barang paling atas yang boleh dibawa ke meja kasir.',
      bullets: [
        'Teks di dalam SQL selalu memakai kutip tunggal (\'KPI-01\'); kutip ganda dipakai untuk nama kolom/tabel khusus.',
        'Selalu sebutkan daftar kolom secara eksplisit pada INSERT INTO products (sku, name, price, stock) VALUES (...).',
        'Urutan penulisan klausa SELECT yang wajib dipatuhi: SELECT → FROM → WHERE → ORDER BY → LIMIT.',
        'LIKE peka huruf besar/kecil (case-sensitive), sedangkan ILIKE milik PostgreSQL mengabaikan huruf besar/kecil.',
        'Wildcard % berarti nol atau banyak huruf apa pun; wildcard _ berarti tepat satu huruf apa pun.',
      ],
      table: {
        caption: 'Ringkasan Klausa Dasar INSERT & SELECT PostgreSQL',
        headers: ['Klausa / Operator', 'Contoh Penulisan', 'Kegunaan di TokoKarsa'],
        rows: [
          ['INSERT ... VALUES', "INSERT INTO products (sku, name, price, stock) VALUES ('KPI-01', 'Kopi', 45000, 12);", 'Menambah 1 atau banyak produk ke tabel'],
          ['WHERE + AND', 'WHERE price <= 35000 AND stock > 0', 'Menyaring produk terjangkau yang stoknya tersedia'],
          ['ORDER BY ... DESC', 'ORDER BY price DESC', 'Mengurutkan produk dari harga termahal ke termurah'],
          ['LIMIT', 'LIMIT 2', 'Membatasi hasil hanya 2 baris teratas'],
          ['LIKE vs ILIKE', "WHERE name ILIKE '%kopi%'", 'Mencari kata "kopi" tanpa peduli kapital'],
        ],
      },
      dissectedCode: {
        title: 'Bedah INSERT Multi-Baris & SELECT Filter Pencarian Produk',
        language: 'sql',
        caption: 'Gabungan perintah harian yang paling sering dipakai saat mengelola katalog produk TokoKarsa.',
        lines: [
          {
            code: 'INSERT INTO products (sku, name, price, stock)',
            syntaxFocus: 'Header INSERT dengan daftar kolom eksplisit',
            explanation: 'Menentukan tabel tujuan dan urutan 4 kolom yang akan diisi.',
            whyUsed: 'Mencegah salah masuk nilai ketika urutan kolom tabel berubah di masa depan.',
          },
          {
            code: "VALUES ('KPI-01', 'Kopi Arabika 250g', 45000, 12),",
            syntaxFocus: 'Baris data pertama (kutip tunggal teks)',
            explanation: 'Mengisi baris pertama; nilai string pakai kutip tunggal, angka harga tanpa titik.',
            whyUsed: 'Satu perintah INSERT bisa mengisi banyak produk sekaligus agar lebih rapi.',
          },
          {
            code: "       ('TEH-01', 'Teh Hijau 100g', 22000, 20) RETURNING *;",
            syntaxFocus: 'Baris kedua + RETURNING *',
            explanation: 'Menambahkan produk kedua lalu langsung menampilkan kembali baris yang tersimpan.',
            whyUsed: 'Memudahkan memastikan data yang baru masuk benar tanpa perlu mengetik SELECT terpisah.',
          },
          {
            code: 'SELECT sku, name, price',
            syntaxFocus: 'Kolom tampilan hasil',
            explanation: 'Hanya menampilkan sku, name, dan price.',
            whyUsed: 'Menjaga hasil query tetap ringkas dan mudah dibaca.',
          },
          {
            code: 'FROM products',
            syntaxFocus: 'Tabel sumber',
            explanation: 'Membaca baris dari tabel products.',
            whyUsed: 'Sumber utama katalog barang TokoKarsa.',
          },
          {
            code: "WHERE stock > 0 AND name ILIKE '%kopi%'",
            syntaxFocus: 'WHERE + AND + ILIKE',
            explanation: 'Menyaring hanya produk yang stoknya masih ada dan namanya mengandung kata "kopi" tanpa memedulikan huruf besar/kecil.',
            whyUsed: 'Menggabungkan dua syarat agar hasil pencarian relevan bagi kasir.',
          },
          {
            code: 'ORDER BY price DESC',
            syntaxFocus: 'ORDER BY ... DESC',
            explanation: 'Mengurutkan hasil dari harga tertinggi ke terendah.',
            whyUsed: 'Tanpa ORDER BY, urutan baris database boleh berubah-ubah.',
          },
          {
            code: 'LIMIT 2;',
            syntaxFocus: 'LIMIT',
            explanation: 'Membatasi keluaran hanya 2 baris teratas.',
            whyUsed: 'Menghindari menampilkan ribuan baris sekaligus saat hanya butuh beberapa teratas.',
          },
        ],
      },
      exercises: [
        {
          id: 'f14-m4-ex1',
          title: 'INSERT Multi-Baris ke Tabel products',
          difficulty: 1,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` dengan satu perintah `INSERT INTO products (sku, name, price, stock) VALUES ...;` untuk menambahkan 2 produk berikut sekaligus:\n1. SKU `\'ROT-01\'`, name `\'Roti Gandum\'`, price `18000`, stock `15`\n2. SKU `\'SUS-01\'`, name `\'Susu Oat 1L\'`, price `35000`, stock `8`\n\nUrutan kolom di `INSERT` boleh diubah selama nilai di `VALUES` tetap sesuai urutannya.\nOutput yang diharapkan per baris (`KPI-01`, `TEH-01`, lalu 2 baris baru): `<sku>|<name>|<price>|<stock>`.',
          starterCode: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 12 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, stock: 20 },
];

// TODO: tambahkan ROT-01 dan SUS-01 dalam 1 perintah INSERT multi-baris
const sql = \`

\`;

function splitCsvRespectQuotes(str) {
  const out = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === "'" && str[i - 1] !== '\\\\') {
      inQ = !inQ;
      cur += ch;
    } else if (ch === ',' && !inQ) {
      out.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function runInsert(input, table) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '');
  const m = /^insert\\s+into\\s+([a-z_][a-z0-9_]*)\\s*\\(([^)]+)\\)\\s*values\\s*([\\s\\S]+)$/i.exec(clean);
  if (!m || m[1].toLowerCase() !== 'products') {
    console.log('ERROR: Gunakan pola INSERT INTO products (sku, name, price, stock) VALUES (...), (...);');
    return;
  }
  const cols = m[2].split(',').map((c) => c.trim().toLowerCase());
  const required = ['sku', 'name', 'price', 'stock'];
  if (cols.length !== 4 || !required.every((r) => cols.includes(r))) {
    console.log('ERROR: Sebutkan 4 kolom: sku, name, price, stock');
    return;
  }
  const tuples = [];
  const rawVals = m[3];
  let depth = 0;
  let inQ = false;
  let start = -1;
  for (let i = 0; i < rawVals.length; i++) {
    const ch = rawVals[i];
    if (ch === "'" && rawVals[i - 1] !== '\\\\') inQ = !inQ;
    if (inQ) continue;
    if (ch === '(') {
      if (depth === 0) start = i + 1;
      depth++;
    } else if (ch === ')') {
      depth--;
      if (depth === 0 && start >= 0) {
        tuples.push(rawVals.slice(start, i));
        start = -1;
      }
    }
  }
  if (tuples.length !== 2) {
    console.log('ERROR: Masukkan tepat 2 baris dalam 1 perintah INSERT multi-baris');
    return;
  }
  for (const t of tuples) {
    const vals = splitCsvRespectQuotes(t);
    if (vals.length !== 4) {
      console.log('ERROR: Setiap baris harus berisi 4 nilai');
      return;
    }
    const row = {};
    for (let i = 0; i < 4; i++) {
      const col = cols[i];
      const v = vals[i];
      if (col === 'sku' || col === 'name') {
        const sm = /^'([^']*)'$/.exec(v);
        if (!sm) {
          console.log('ERROR: Nilai teks untuk ' + col + ' wajib diapit kutip tunggal');
          return;
        }
        row[col] = sm[1];
      } else {
        if (!/^\\d+$/.test(v)) {
          console.log('ERROR: Nilai angka untuk ' + col + ' harus bilangan bulat tanpa kutip');
          return;
        }
        row[col] = Number(v);
      }
    }
    table.push(row);
  }
  for (const r of table) {
    console.log(r.sku + '|' + r.name + '|' + r.price + '|' + r.stock);
  }
}

runInsert(sql, products);`,
          expectedOutput: [
            'KPI-01|Kopi Arabika 250g|45000|12',
            'TEH-01|Teh Hijau 100g|22000|20',
            'ROT-01|Roti Gandum|18000|15',
            'SUS-01|Susu Oat 1L|35000|8',
          ],
          hints: [
            'Pisahkan 2 baris data di belakang `VALUES` dengan tanda koma: `VALUES (...), (...);`.',
            'Ingat: `\'ROT-01\'` dan `\'Roti Gandum\'` memakai kutip tunggal, sedangkan `18000` dan `15` tanpa kutip.',
          ],
          solution: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 12 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, stock: 20 },
];

const sql = \`
  INSERT INTO products (sku, name, price, stock)
  VALUES ('ROT-01', 'Roti Gandum', 18000, 15),
         ('SUS-01', 'Susu Oat 1L', 35000, 8);
\`;

function splitCsvRespectQuotes(str) {
  const out = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === "'" && str[i - 1] !== '\\\\') {
      inQ = !inQ;
      cur += ch;
    } else if (ch === ',' && !inQ) {
      out.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function runInsert(input, table) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '');
  const m = /^insert\\s+into\\s+([a-z_][a-z0-9_]*)\\s*\\(([^)]+)\\)\\s*values\\s*([\\s\\S]+)$/i.exec(clean);
  if (!m || m[1].toLowerCase() !== 'products') {
    console.log('ERROR: Gunakan pola INSERT INTO products (sku, name, price, stock) VALUES (...), (...);');
    return;
  }
  const cols = m[2].split(',').map((c) => c.trim().toLowerCase());
  const required = ['sku', 'name', 'price', 'stock'];
  if (cols.length !== 4 || !required.every((r) => cols.includes(r))) {
    console.log('ERROR: Sebutkan 4 kolom: sku, name, price, stock');
    return;
  }
  const tuples = [];
  const rawVals = m[3];
  let depth = 0;
  let inQ = false;
  let start = -1;
  for (let i = 0; i < rawVals.length; i++) {
    const ch = rawVals[i];
    if (ch === "'" && rawVals[i - 1] !== '\\\\') inQ = !inQ;
    if (inQ) continue;
    if (ch === '(') {
      if (depth === 0) start = i + 1;
      depth++;
    } else if (ch === ')') {
      depth--;
      if (depth === 0 && start >= 0) {
        tuples.push(rawVals.slice(start, i));
        start = -1;
      }
    }
  }
  if (tuples.length !== 2) {
    console.log('ERROR: Masukkan tepat 2 baris dalam 1 perintah INSERT multi-baris');
    return;
  }
  for (const t of tuples) {
    const vals = splitCsvRespectQuotes(t);
    if (vals.length !== 4) {
      console.log('ERROR: Setiap baris harus berisi 4 nilai');
      return;
    }
    const row = {};
    for (let i = 0; i < 4; i++) {
      const col = cols[i];
      const v = vals[i];
      if (col === 'sku' || col === 'name') {
        const sm = /^'([^']*)'$/.exec(v);
        if (!sm) {
          console.log('ERROR: Nilai teks untuk ' + col + ' wajib diapit kutip tunggal');
          return;
        }
        row[col] = sm[1];
      } else {
        if (!/^\\d+$/.test(v)) {
          console.log('ERROR: Nilai angka untuk ' + col + ' harus bilangan bulat tanpa kutip');
          return;
        }
        row[col] = Number(v);
      }
    }
    table.push(row);
  }
  for (const r of table) {
    console.log(r.sku + '|' + r.name + '|' + r.price + '|' + r.stock);
  }
}

runInsert(sql, products);`,
        },
        {
          id: 'f14-m4-ex2',
          title: 'Filter WHERE + AND + ORDER BY ASC',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` dengan query SQL untuk mengambil kolom `sku`, `name`, dan `price` dari tabel `products` yang memenuhi:\n- `price <= 35000`\n- `stock > 0`\n- Diurutkan dari harga termurah ke termahal (`ORDER BY price ASC` atau `ORDER BY price`).\n\nQuery kamu akan dijalankan pada tabel utama sekaligus dataset uji kedua agar tidak bisa ditebak.\nOutput yang diharapkan per baris: `<sku>|<name>|<price>`.',
          starterCode: `const productsMain = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 12 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, stock: 20 },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000, stock: 15 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000, stock: 8 },
  { sku: 'GUL-01', name: 'Gula Aren 500g', price: 25000, stock: 0 },
];
const productsAlt = [
  { sku: 'TST-01', name: 'Sampel A', price: 30000, stock: 0 },
  { sku: 'TST-02', name: 'Sampel B', price: 36000, stock: 5 },
  { sku: 'TST-03', name: 'Sampel C', price: 35000, stock: 1 },
];

// TODO: tulis query SELECT sku, name, price dari products dengan filter & urutan sesuai instruksi
const sql = \`

\`;

function runQuery(input, rows) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^select\\s+(.+?)\\s+from\\s+products\\s+where\\s+(.+?)\\s+order\\s+by\\s+price(?:\\s+(asc|desc))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Format harus SELECT sku, name, price FROM products WHERE ... ORDER BY price ASC;');
    return null;
  }
  const cols = m[1].split(',').map((c) => c.trim().toLowerCase());
  if (cols.join(',') !== 'sku,name,price') {
    console.log('ERROR: Pilih tepat 3 kolom: sku, name, price');
    return null;
  }
  const unwrapParens = (expr) => {
    let s = expr.trim();
    while (s.startsWith('(') && s.endsWith(')')) {
      let depth = 0;
      let wrapsAll = true;
      for (let i = 0; i < s.length; i++) {
        if (s[i] === '(') depth++;
        else if (s[i] === ')') depth--;
        if (depth === 0 && i < s.length - 1) { wrapsAll = false; break; }
      }
      if (!wrapsAll) break;
      s = s.slice(1, -1).trim();
    }
    return s;
  };
  const conds = unwrapParens(m[2]).split(/\\s+and\\s+/i).map((s) => unwrapParens(s).toLowerCase());
  if (conds.length !== 2) {
    console.log('ERROR: Gunakan tepat 2 syarat yang digabung AND');
    return null;
  }
  const evalCond = (cond, row) => {
    const cm = /^(price|stock)\\s*(<=|>=|<>|!=|<|>|=)\\s*(\\d+)$/.exec(cond);
    if (!cm) return null;
    const val = row[cm[1]];
    const num = Number(cm[3]);
    if (cm[2] === '<=') return val <= num;
    if (cm[2] === '<') return val < num;
    if (cm[2] === '>=') return val >= num;
    if (cm[2] === '>') return val > num;
    if (cm[2] === '<>' || cm[2] === '!=') return val !== num;
    return val === num;
  };
  const filtered = [];
  for (const r of rows) {
    const c1 = evalCond(conds[0], r);
    const c2 = evalCond(conds[1], r);
    if (c1 === null || c2 === null) {
      console.log('ERROR: Kondisi WHERE tidak dikenali');
      return null;
    }
    if (c1 && c2) filtered.push(r);
  }
  const dir = (m[3] || 'asc').toLowerCase();
  filtered.sort((a, b) => (dir === 'desc' ? b.price - a.price : a.price - b.price));
  return filtered.map((r) => r.sku + '|' + r.name + '|' + r.price);
}

const mainRes = runQuery(sql, productsMain);
const altRes = runQuery(sql, productsAlt);
if (mainRes && altRes) {
  if (altRes.length === 1 && altRes[0] === 'TST-03|Sampel C|35000') {
    for (const line of mainRes) console.log(line);
  } else {
    console.log('ERROR: Syarat WHERE atau arah ORDER BY belum tepat pada dataset uji kedua');
  }
}`,
          expectedOutput: [
            'ROT-01|Roti Gandum|18000',
            'TEH-01|Teh Hijau 100g|22000',
            'SUS-01|Susu Oat 1L|35000',
          ],
          hints: [
            'Urutan kondisi `price <= 35000 AND stock > 0` maupun `stock > 0 AND price <= 35000` sama-sama benar.',
            'Hati-hati dengan batas `<=` (termasuk 35000) vs `<` (35000 terbuang).',
          ],
          solution: `const productsMain = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 12 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, stock: 20 },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000, stock: 15 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000, stock: 8 },
  { sku: 'GUL-01', name: 'Gula Aren 500g', price: 25000, stock: 0 },
];
const productsAlt = [
  { sku: 'TST-01', name: 'Sampel A', price: 30000, stock: 0 },
  { sku: 'TST-02', name: 'Sampel B', price: 36000, stock: 5 },
  { sku: 'TST-03', name: 'Sampel C', price: 35000, stock: 1 },
];

const sql = \`
  SELECT sku, name, price
  FROM products
  WHERE price <= 35000 AND stock > 0
  ORDER BY price ASC;
\`;

function runQuery(input, rows) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^select\\s+(.+?)\\s+from\\s+products\\s+where\\s+(.+?)\\s+order\\s+by\\s+price(?:\\s+(asc|desc))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Format harus SELECT sku, name, price FROM products WHERE ... ORDER BY price ASC;');
    return null;
  }
  const cols = m[1].split(',').map((c) => c.trim().toLowerCase());
  if (cols.join(',') !== 'sku,name,price') {
    console.log('ERROR: Pilih tepat 3 kolom: sku, name, price');
    return null;
  }
  const unwrapParens = (expr) => {
    let s = expr.trim();
    while (s.startsWith('(') && s.endsWith(')')) {
      let depth = 0;
      let wrapsAll = true;
      for (let i = 0; i < s.length; i++) {
        if (s[i] === '(') depth++;
        else if (s[i] === ')') depth--;
        if (depth === 0 && i < s.length - 1) { wrapsAll = false; break; }
      }
      if (!wrapsAll) break;
      s = s.slice(1, -1).trim();
    }
    return s;
  };
  const conds = unwrapParens(m[2]).split(/\\s+and\\s+/i).map((s) => unwrapParens(s).toLowerCase());
  if (conds.length !== 2) {
    console.log('ERROR: Gunakan tepat 2 syarat yang digabung AND');
    return null;
  }
  const evalCond = (cond, row) => {
    const cm = /^(price|stock)\\s*(<=|>=|<>|!=|<|>|=)\\s*(\\d+)$/.exec(cond);
    if (!cm) return null;
    const val = row[cm[1]];
    const num = Number(cm[3]);
    if (cm[2] === '<=') return val <= num;
    if (cm[2] === '<') return val < num;
    if (cm[2] === '>=') return val >= num;
    if (cm[2] === '>') return val > num;
    if (cm[2] === '<>' || cm[2] === '!=') return val !== num;
    return val === num;
  };
  const filtered = [];
  for (const r of rows) {
    const c1 = evalCond(conds[0], r);
    const c2 = evalCond(conds[1], r);
    if (c1 === null || c2 === null) {
      console.log('ERROR: Kondisi WHERE tidak dikenali');
      return null;
    }
    if (c1 && c2) filtered.push(r);
  }
  const dir = (m[3] || 'asc').toLowerCase();
  filtered.sort((a, b) => (dir === 'desc' ? b.price - a.price : a.price - b.price));
  return filtered.map((r) => r.sku + '|' + r.name + '|' + r.price);
}

const mainRes = runQuery(sql, productsMain);
const altRes = runQuery(sql, productsAlt);
if (mainRes && altRes) {
  if (altRes.length === 1 && altRes[0] === 'TST-03|Sampel C|35000') {
    for (const line of mainRes) console.log(line);
  } else {
    console.log('ERROR: Syarat WHERE atau arah ORDER BY belum tepat pada dataset uji kedua');
  }
}`,
        },
        {
          id: 'f14-m4-ex3',
          title: 'Pencarian Tidak Peka Kapital dengan ILIKE',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Di tabel `products` ada 2 varian kopi dengan kapitalisasi berbeda (`\'Kopi Arabika 250g\'` dan `\'KOPI Robusta 250g\'`).\nIsi variabel `sql` dengan query SQL untuk mengambil `sku` dan `name` dari tabel `products` yang kolom `name`-nya mengandung kata `kopi` tanpa memedulikan huruf besar/kecil (`ILIKE \'%kopi%\'`), lalu urutkan berdasarkan `sku ASC`.\n\nPerhatikan: memakai `LIKE` biasa akan gagal menemukan keduanya!\nOutput yang diharapkan per baris: `<sku>|<name>`.',
          starterCode: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 12 },
  { sku: 'KPI-02', name: 'KOPI Robusta 250g', price: 38000, stock: 6 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, stock: 20 },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000, stock: 15 },
];

// TODO: cari produk yang namanya mengandung 'kopi' tanpa peka kapital
const sql = \`

\`;

function likeToRegex(pattern, caseInsensitive) {
  const escaped = pattern
    .replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&')
    .replace(/%/g, '.*')
    .replace(/_/g, '.');
  return new RegExp('^' + escaped + '$', caseInsensitive ? 'i' : '');
}

function runLikeSearch(input, rows) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^select\\s+(.+?)\\s+from\\s+products\\s+where\\s+name\\s+(ilike|like)\\s+'([^']*)'\\s+order\\s+by\\s+sku(?:\\s+(asc|desc))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Gunakan pola SELECT sku, name FROM products WHERE name ILIKE \\'%kopi%\\' ORDER BY sku ASC;');
    return;
  }
  const cols = m[1].split(',').map((c) => c.trim().toLowerCase());
  if (cols.join(',') !== 'sku,name') {
    console.log('ERROR: Pilih tepat 2 kolom: sku, name');
    return;
  }
  const op = m[2].toLowerCase();
  const re = likeToRegex(m[3], op === 'ilike');
  const dir = (m[4] || 'asc').toLowerCase();
  const matches = rows.filter((r) => re.test(r.name));
  matches.sort((a, b) =>
    dir === 'desc' ? b.sku.localeCompare(a.sku) : a.sku.localeCompare(b.sku)
  );
  if (matches.length === 0) {
    console.log('HASIL_KOSONG (ingat: LIKE peka huruf besar/kecil!)');
    return;
  }
  for (const r of matches) console.log(r.sku + '|' + r.name);
}

runLikeSearch(sql, products);`,
          expectedOutput: [
            'KPI-01|Kopi Arabika 250g',
            'KPI-02|KOPI Robusta 250g',
          ],
          hints: [
            'Ganti operator `LIKE` menjadi `ILIKE` agar pencarian mengabaikan perbedaan huruf besar dan kecil.',
            'Gunakan tanda `%` di depan dan belakang kata: `\'%kopi%\'`.',
          ],
          solution: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 12 },
  { sku: 'KPI-02', name: 'KOPI Robusta 250g', price: 38000, stock: 6 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, stock: 20 },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000, stock: 15 },
];

const sql = \`
  SELECT sku, name
  FROM products
  WHERE name ILIKE '%kopi%'
  ORDER BY sku ASC;
\`;

function likeToRegex(pattern, caseInsensitive) {
  const escaped = pattern
    .replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&')
    .replace(/%/g, '.*')
    .replace(/_/g, '.');
  return new RegExp('^' + escaped + '$', caseInsensitive ? 'i' : '');
}

function runLikeSearch(input, rows) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^select\\s+(.+?)\\s+from\\s+products\\s+where\\s+name\\s+(ilike|like)\\s+'([^']*)'\\s+order\\s+by\\s+sku(?:\\s+(asc|desc))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Gunakan pola SELECT sku, name FROM products WHERE name ILIKE \\'%kopi%\\' ORDER BY sku ASC;');
    return;
  }
  const cols = m[1].split(',').map((c) => c.trim().toLowerCase());
  if (cols.join(',') !== 'sku,name') {
    console.log('ERROR: Pilih tepat 2 kolom: sku, name');
    return;
  }
  const op = m[2].toLowerCase();
  const re = likeToRegex(m[3], op === 'ilike');
  const dir = (m[4] || 'asc').toLowerCase();
  const matches = rows.filter((r) => re.test(r.name));
  matches.sort((a, b) =>
    dir === 'desc' ? b.sku.localeCompare(a.sku) : a.sku.localeCompare(b.sku)
  );
  if (matches.length === 0) {
    console.log('HASIL_KOSONG (ingat: LIKE peka huruf besar/kecil!)');
    return;
  }
  for (const r of matches) console.log(r.sku + '|' + r.name);
}

runLikeSearch(sql, products);`,
        },
        {
          id: 'f14-m4-ex4',
          title: '2 Produk Tersedia Termahal (WHERE + ORDER BY DESC + LIMIT)',
          difficulty: 3,
          language: 'javascript',
          instruction:
            'Hati-hati jebakan: produk `KPI-02` harganya paling mahal (`52000`), tetapi stoknya `0`!\nIsi variabel `sql` dengan query SQL untuk mengambil kolom `sku`, `name`, dan `price` dari tabel `products` yang masih tersedia (`stock > 0`), diurutkan dari harga termahal ke termurah (`ORDER BY price DESC`), lalu ambil **2 baris teratas saja** (`LIMIT 2`).\n\nOutput yang diharapkan per baris: `<sku>|<name>|<price>`.',
          starterCode: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 12 },
  { sku: 'KPI-02', name: 'Kopi Luwak Spesial', price: 52000, stock: 0 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, stock: 20 },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000, stock: 15 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000, stock: 8 },
];

// TODO: ambil 2 produk termahal yang masih punya stok (> 0)
const sql = \`

\`;

function runTopAvailable(input, rows) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^select\\s+(.+?)\\s+from\\s+products(?:\\s+where\\s+(.+?))?\\s+order\\s+by\\s+price(?:\\s+(asc|desc))?(?:\\s+limit\\s+(\\d+))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Urutan klausa harus SELECT ... FROM products WHERE ... ORDER BY price DESC LIMIT 2;');
    return;
  }
  const cols = m[1].split(',').map((c) => c.trim().toLowerCase());
  if (cols.join(',') !== 'sku,name,price') {
    console.log('ERROR: Pilih tepat 3 kolom: sku, name, price');
    return;
  }
  let filtered = rows.slice();
  if (m[2]) {
    let cond = m[2].trim();
    while (cond.startsWith('(') && cond.endsWith(')')) {
      let depth = 0;
      let wrapsAll = true;
      for (let i = 0; i < cond.length; i++) {
        if (cond[i] === '(') depth++;
        else if (cond[i] === ')') depth--;
        if (depth === 0 && i < cond.length - 1) { wrapsAll = false; break; }
      }
      if (!wrapsAll) break;
      cond = cond.slice(1, -1).trim();
    }
    cond = cond.toLowerCase();
    const cm = /^stock\\s*(>=|<>|!=|>)\\s*(\\d+)$/.exec(cond);
    if (!cm) {
      console.log('ERROR: Syarat WHERE harus memeriksa stock > 0');
      return;
    }
    const num = Number(cm[2]);
    filtered = filtered.filter((r) => (cm[1] === '>' ? r.stock > num : cm[1] === '>=' ? r.stock >= num : r.stock !== num));
  }
  const dir = (m[3] || 'asc').toLowerCase();
  filtered.sort((a, b) => (dir === 'desc' ? b.price - a.price : a.price - b.price));
  if (m[4] !== undefined) {
    filtered = filtered.slice(0, Number(m[4]));
  }
  for (const r of filtered) {
    console.log(r.sku + '|' + r.name + '|' + r.price);
  }
}

runTopAvailable(sql, products);`,
          expectedOutput: [
            'KPI-01|Kopi Arabika 250g|45000',
            'SUS-01|Susu Oat 1L|35000',
          ],
          hints: [
            'Saring produk yang masih ada stoknya dengan `WHERE stock > 0` agar `KPI-02` tidak ikut muncul.',
            'Urutkan dari harga terbesar ke terkecil memakai `ORDER BY price DESC`, lalu batasi `LIMIT 2`.',
          ],
          solution: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 12 },
  { sku: 'KPI-02', name: 'Kopi Luwak Spesial', price: 52000, stock: 0 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, stock: 20 },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000, stock: 15 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000, stock: 8 },
];

const sql = \`
  SELECT sku, name, price
  FROM products
  WHERE stock > 0
  ORDER BY price DESC
  LIMIT 2;
\`;

function runTopAvailable(input, rows) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^select\\s+(.+?)\\s+from\\s+products(?:\\s+where\\s+(.+?))?\\s+order\\s+by\\s+price(?:\\s+(asc|desc))?(?:\\s+limit\\s+(\\d+))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Urutan klausa harus SELECT ... FROM products WHERE ... ORDER BY price DESC LIMIT 2;');
    return;
  }
  const cols = m[1].split(',').map((c) => c.trim().toLowerCase());
  if (cols.join(',') !== 'sku,name,price') {
    console.log('ERROR: Pilih tepat 3 kolom: sku, name, price');
    return;
  }
  let filtered = rows.slice();
  if (m[2]) {
    let cond = m[2].trim();
    while (cond.startsWith('(') && cond.endsWith(')')) {
      let depth = 0;
      let wrapsAll = true;
      for (let i = 0; i < cond.length; i++) {
        if (cond[i] === '(') depth++;
        else if (cond[i] === ')') depth--;
        if (depth === 0 && i < cond.length - 1) { wrapsAll = false; break; }
      }
      if (!wrapsAll) break;
      cond = cond.slice(1, -1).trim();
    }
    cond = cond.toLowerCase();
    const cm = /^stock\\s*(>=|<>|!=|>)\\s*(\\d+)$/.exec(cond);
    if (!cm) {
      console.log('ERROR: Syarat WHERE harus memeriksa stock > 0');
      return;
    }
    const num = Number(cm[2]);
    filtered = filtered.filter((r) => (cm[1] === '>' ? r.stock > num : cm[1] === '>=' ? r.stock >= num : r.stock !== num));
  }
  const dir = (m[3] || 'asc').toLowerCase();
  filtered.sort((a, b) => (dir === 'desc' ? b.price - a.price : a.price - b.price));
  if (m[4] !== undefined) {
    filtered = filtered.slice(0, Number(m[4]));
  }
  for (const r of filtered) {
    console.log(r.sku + '|' + r.name + '|' + r.price);
  }
}

runTopAvailable(sql, products);`,
        },
      ],
      pitfalls: [
        {
          title: 'Memakai LIKE saat berharap pencarian tidak peka huruf besar/kecil',
          mistake: 'Menulis WHERE name LIKE \'%kopi%\' di PostgreSQL lalu bingung karena baris \'Kopi Arabika 250g\' tidak muncul.',
          industryFix: 'Gunakan ILIKE (khas PostgreSQL) untuk pencarian yang mengabaikan huruf besar dan kecil.',
        },
        {
          title: 'Mengira urutan hasil SELECT tanpa ORDER BY selalu stabil',
          mistake: 'Menghapus ORDER BY karena hasilnya kebetulan sudah urut di data percobaan.',
          industryFix: 'Selalu tulis ORDER BY secara eksplisit (dan tambahkan LIMIT saat hanya butuh sebagian data teratas).',
        },
      ],
    },
    {
      id: 'f14-m5',
      code: '14.5',
      title: 'UPDATE & DELETE: Bahaya Tanpa WHERE & Pola Soft Delete (deleted_at)',
      summary:
        'Setelah ini kamu bisa mengubah dan menghapus baris dengan aman memakai UPDATE/DELETE disertai WHERE, serta menerapkan pola soft delete memakai kolom deleted_at agar data produk lama tetap tersimpan rapi untuk diarsipkan atau dipulihkan.',
      estimatedMinutes: 45,
      paragraphs: [
        'Untuk mengubah isi baris yang sudah ada, SQL menyediakan perintah UPDATE nama_tabel SET kolom1 = nilai1, kolom2 = nilai2 WHERE kondisi;. Kamu bahkan bisa memakai nilai lama di kolom yang sama, misalnya SET stock = stock + 5 saat ada pengiriman barang baru ke TokoKarsa. Untuk menghapus baris secara permanen (hard delete), SQL menyediakan DELETE FROM nama_tabel WHERE kondisi;.',
        'Inilah peringatan paling terkenal di seluruh dunia basis data: JANGAN PERNAH menjalankan UPDATE atau DELETE tanpa klausa WHERE, kecuali kamu memang berniat mengubah atau menghapus SELURUH baris di dalam tabel! Sekali saja kamu mengetik UPDATE products SET price = 0; tanpa WHERE, harga semua produk toko langsung menjadi nol dalam hitungan milidetik. Kebiasaan emas para praktisi: selalu tulis dan jalankan SELECT ... FROM products WHERE ... terlebih dahulu untuk memastikan baris yang terkena syarat sudah tepat, baru ubah menjadi UPDATE atau DELETE.',
        'Di aplikasi bisnis nyata seperti TokoKarsa POS, produk yang berhenti dijual jarang dihapus permanen memakai DELETE FROM. Mengapa? Karena data lama sering masih dibutuhkan untuk arsip, pengecekan histori harga, atau jika sewaktu-waktu produk tersebut dijual kembali. Sebagai gantinya, kita memakai pola Soft Delete: tambahkan kolom deleted_at TIMESTAMPTZ (tanpa NOT NULL). Jika nilainya NULL, produk masih aktif; saat diarsipkan, kita mengisi deleted_at dengan waktu sekarang (NOW()) memakai UPDATE.',
        'Saat membaca daftar produk aktif dengan pola soft delete, hati-hati dengan jebakan klasik SQL tentang NULL! Di SQL, NULL artinya "tidak diketahui/kosong", sehingga perbandingan deleted_at = NULL selalu menghasilkan tidak diketahui (0 baris ditemukan). Cara yang benar adalah WHERE deleted_at IS NULL untuk produk aktif, dan WHERE deleted_at IS NOT NULL untuk produk yang sudah diarsipkan. Jika suatu saat produk ingin diaktifkan kembali, cukup jalankan UPDATE products SET deleted_at = NULL WHERE sku = \'ROT-01\';.',
        'Coba sendiri: selesaikan 4 latihan di bawah ini untuk mempraktikkan UPDATE ber-WHERE, DELETE data uji ber-WHERE, soft delete dengan deleted_at = NOW(), serta menyaring produk aktif memakai WHERE deleted_at IS NULL.',
      ],
      analogy:
        'DELETE permanen seperti memasukkan berkas ke mesin penghancur kertas—hilang selamanya. Soft delete dengan deleted_at seperti memindahkan berkas ke map "Arsip" lengkap dengan stempel tanggal masuk arsip: tidak lagi tampil di etalase kasir, tetapi kapan pun bisa dilihat atau dikeluarkan kembali.',
      bullets: [
        'UPDATE dan DELETE tanpa klausa WHERE akan mengubah atau menghapus SELURUH baris di tabel sekaligus.',
        'Kebiasaan aman: uji klausa WHERE memakai SELECT terlebih dahulu sebelum menjalankan UPDATE atau DELETE.',
        'Pola soft delete menyimpan waktu arsip di kolom deleted_at TIMESTAMPTZ (NULL = aktif, terisi = nonaktif/diarsipkan).',
        'Di SQL, wajib gunakan IS NULL atau IS NOT NULL — perbandingan "= NULL" tidak pernah cocok dengan baris mana pun.',
        'Memulihkan data soft delete cukup dilakukan dengan UPDATE products SET deleted_at = NULL WHERE sku = ...;.',
      ],
      table: {
        caption: 'Perbandingan Hard Delete vs Soft Delete (deleted_at)',
        headers: ['Aspek', 'Hard Delete (DELETE FROM)', 'Soft Delete (deleted_at TIMESTAMPTZ)'],
        rows: [
          ['Kondisi baris di tabel', 'Hilang permanen dari disk', 'Tetap tersimpan sebagai arsip'],
          ['Perintah arsip/hapus', "DELETE FROM products WHERE sku = 'TEST-99';", "UPDATE products SET deleted_at = NOW() WHERE sku = 'ROT-01';"],
          ['Bisa dipulihkan?', 'Tidak (kecuali punya cadangan lain)', 'Ya, cukup SET deleted_at = NULL'],
          ['Cara tampilkan yg aktif', 'SELECT ... FROM products;', 'SELECT ... FROM products WHERE deleted_at IS NULL;'],
          ['Cocok untuk', 'Data percobaan / sampah sementara', 'Master produk, akun pengguna, data bisnis penting'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Pola Aman UPDATE, Soft Delete (deleted_at) & Filter IS NULL',
        language: 'sql',
        caption: 'Urutan kerja aman agar tidak pernah salah menghapus seluruh katalog toko.',
        lines: [
          {
            code: "-- 1. Cek dulu dengan SELECT sebelum mengubah/menghapus!",
            syntaxFocus: 'Kebiasaan Audit WHERE',
            explanation: 'Pastikan hanya baris yang memang dituju yang muncul.',
            whyUsed: 'Mencegah tragedi salah mengubah atau menghapus ribuan baris sekaligus.',
          },
          {
            code: "SELECT sku, price, stock FROM products WHERE sku = 'KPI-01';",
            syntaxFocus: 'Uji syarat WHERE',
            explanation: 'Menampilkan tepat 1 baris milik KPI-01.',
            whyUsed: 'Memberi keyakinan 100% sebelum menjalankan perintah pengubah data.',
          },
          {
            code: "UPDATE products SET price = 48000, stock = stock + 5 WHERE sku = 'KPI-01';",
            syntaxFocus: 'UPDATE ... SET ... WHERE',
            explanation: 'Menetapkan harga baru 48000 dan menambah stok lama sebanyak 5 khusus untuk KPI-01.',
            whyUsed: 'Ekspresi stock + 5 memanfaatkan nilai stok terbaru di database.',
          },
          {
            code: "UPDATE products SET deleted_at = NOW() WHERE sku = 'ROT-01' AND deleted_at IS NULL;",
            syntaxFocus: 'Soft Delete dengan deleted_at = NOW()',
            explanation: 'Mengarsipkan ROT-01 dengan mencatat stempel waktu saat ini pada kolom deleted_at.',
            whyUsed: 'Syarat AND deleted_at IS NULL menjaga waktu arsip asli jika perintah tak sengaja terulang.',
          },
          {
            code: 'SELECT sku, name, price FROM products WHERE deleted_at IS NULL ORDER BY sku ASC;',
            syntaxFocus: 'Filter aktif: IS NULL (bukan = NULL!)',
            explanation: 'Mengambil seluruh produk yang belum diarsipkan.',
            whyUsed: 'Menghindari jebakan logika SQL di mana deleted_at = NULL menghasilkan 0 baris.',
          },
        ],
      },
      exercises: [
        {
          id: 'f14-m5-ex1',
          title: 'UPDATE Harga & Tambah Stok dengan WHERE',
          difficulty: 1,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` dengan perintah `UPDATE` pada tabel `products` untuk:\n- Mengubah `price` menjadi `48000`\n- Menambah `stock` sebanyak `5` (`stock = stock + 5`)\n- Khusus untuk produk dengan `sku = \'KPI-01\'`\n\nPeringatan: tanpa `WHERE`, seluruh 4 produk akan ikut berubah!\nOutput yang diharapkan per baris: `<sku>|<price>|<stock>`.',
          starterCode: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 12 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, stock: 20 },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000, stock: 15 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000, stock: 8 },
];

// TODO: naikkan harga KPI-01 ke 48000 dan tambah stoknya sebanyak 5
const sql = \`

\`;

function runUpdate(input, rows) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^update\\s+products\\s+set\\s+(.+?)(?:\\s+where\\s+(.+))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Format harus UPDATE products SET ... WHERE sku = \\'KPI-01\\';');
    return;
  }
  const assignments = m[1].split(',').map((s) => s.trim());
  const ops = [];
  for (const a of assignments) {
    const am = /^([a-z_][a-z0-9_]*)\\s*=\\s*(.+)$/i.exec(a);
    if (!am) {
      console.log('ERROR: Penulisan SET tidak valid: ' + a);
      return;
    }
    ops.push({ col: am[1].toLowerCase(), expr: am[2].trim().toLowerCase() });
  }
  let targetSku = null;
  if (m[2]) {
    const wm = /^sku\\s*=\\s*'([^']+)'$/i.exec(m[2].trim());
    if (!wm) {
      console.log('ERROR: Syarat WHERE harus berbentuk sku = \\'KPI-01\\'');
      return;
    }
    targetSku = wm[1];
  }
  for (const r of rows) {
    if (targetSku !== null && r.sku !== targetSku) continue;
    for (const op of ops) {
      if (op.col === 'price' && /^\\d+$/.test(op.expr)) {
        r.price = Number(op.expr);
      } else if (op.col === 'stock') {
        const inc = /^stock\\s*\\+\\s*(\\d+)$/.exec(op.expr) || /^(\\d+)\\s*\\+\\s*stock$/.exec(op.expr);
        if (inc) r.stock = r.stock + Number(inc[1]);
        else if (/^\\d+$/.test(op.expr)) {
          console.log('ERROR: Gunakan penambahan relatif untuk stock, misalnya stock = stock + 5');
          return;
        } else {
          console.log('ERROR: Ekspresi stock tidak dikenali: ' + op.expr);
          return;
        }
      } else {
        console.log('ERROR: Kolom/ekspresi SET tidak dikenali: ' + op.col + ' = ' + op.expr);
        return;
      }
    }
  }
  if (targetSku === null) {
    console.log('BAHAYA: UPDATE tanpa WHERE mengubah seluruh ' + rows.length + ' baris!');
  }
  for (const r of rows) {
    console.log(r.sku + '|' + r.price + '|' + r.stock);
  }
}

runUpdate(sql, products);`,
          expectedOutput: [
            'KPI-01|48000|17',
            'TEH-01|22000|20',
            'ROT-01|18000|15',
            'SUS-01|35000|8',
          ],
          hints: [
            'Urutan kolom di `SET` bebas: `SET price = 48000, stock = stock + 5` atau sebaliknya.',
            'Jangan lupa `WHERE sku = \'KPI-01\'` di bagian akhir agar `TEH-01`, `ROT-01`, dan `SUS-01` tidak ikut berubah.',
          ],
          solution: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 12 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, stock: 20 },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000, stock: 15 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000, stock: 8 },
];

const sql = \`
  UPDATE products
  SET price = 48000, stock = stock + 5
  WHERE sku = 'KPI-01';
\`;

function runUpdate(input, rows) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^update\\s+products\\s+set\\s+(.+?)(?:\\s+where\\s+(.+))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Format harus UPDATE products SET ... WHERE sku = \\'KPI-01\\';');
    return;
  }
  const assignments = m[1].split(',').map((s) => s.trim());
  const ops = [];
  for (const a of assignments) {
    const am = /^([a-z_][a-z0-9_]*)\\s*=\\s*(.+)$/i.exec(a);
    if (!am) {
      console.log('ERROR: Penulisan SET tidak valid: ' + a);
      return;
    }
    ops.push({ col: am[1].toLowerCase(), expr: am[2].trim().toLowerCase() });
  }
  let targetSku = null;
  if (m[2]) {
    const wm = /^sku\\s*=\\s*'([^']+)'$/i.exec(m[2].trim());
    if (!wm) {
      console.log('ERROR: Syarat WHERE harus berbentuk sku = \\'KPI-01\\'');
      return;
    }
    targetSku = wm[1];
  }
  for (const r of rows) {
    if (targetSku !== null && r.sku !== targetSku) continue;
    for (const op of ops) {
      if (op.col === 'price' && /^\\d+$/.test(op.expr)) {
        r.price = Number(op.expr);
      } else if (op.col === 'stock') {
        const inc = /^stock\\s*\\+\\s*(\\d+)$/.exec(op.expr) || /^(\\d+)\\s*\\+\\s*stock$/.exec(op.expr);
        if (inc) r.stock = r.stock + Number(inc[1]);
        else if (/^\\d+$/.test(op.expr)) {
          console.log('ERROR: Gunakan penambahan relatif untuk stock, misalnya stock = stock + 5');
          return;
        } else {
          console.log('ERROR: Ekspresi stock tidak dikenali: ' + op.expr);
          return;
        }
      } else {
        console.log('ERROR: Kolom/ekspresi SET tidak dikenali: ' + op.col + ' = ' + op.expr);
        return;
      }
    }
  }
  if (targetSku === null) {
    console.log('BAHAYA: UPDATE tanpa WHERE mengubah seluruh ' + rows.length + ' baris!');
  }
  for (const r of rows) {
    console.log(r.sku + '|' + r.price + '|' + r.stock);
  }
}

runUpdate(sql, products);`,
        },
        {
          id: 'f14-m5-ex2',
          title: 'DELETE Data Uji TEST-99 Secara Aman',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Ada satu baris data percobaan `TEST-99` yang tidak pernah dipakai di toko nyata.\nIsi variabel `sql` dengan perintah `DELETE FROM products WHERE sku = \'TEST-99\';`.\n\nPeringatan: tanpa `WHERE`, seluruh 5 baris akan terhapus!\nOutput yang diharapkan: `SISA:KPI-01,TEH-01,ROT-01,SUS-01`.',
          starterCode: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g' },
  { sku: 'TEH-01', name: 'Teh Hijau 100g' },
  { sku: 'ROT-01', name: 'Roti Gandum' },
  { sku: 'SUS-01', name: 'Susu Oat 1L' },
  { sku: 'TEST-99', name: 'Produk Percobaan' },
];

// TODO: hapus permanen hanya baris TEST-99 dari tabel products
const sql = \`

\`;

function runDelete(input, rows) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^delete\\s+from\\s+products(?:\\s+where\\s+(.+?))?(?:\\s+returning\\s+(?:\\*|[a-z_][a-z0-9_]*(?:\\s*,\\s*[a-z_][a-z0-9_]*)*))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Format harus DELETE FROM products WHERE sku = \\'TEST-99\\';');
    return;
  }
  if (!m[1]) {
    console.log('BAHAYA: DELETE tanpa WHERE menghapus seluruh ' + rows.length + ' baris!');
    console.log('SISA:');
    return;
  }
  const wm = /^sku\\s*=\\s*'([^']+)'$/i.exec(m[1].trim());
  if (!wm) {
    console.log('ERROR: Gunakan syarat WHERE sku = \\'TEST-99\\'');
    return;
  }
  const remaining = rows.filter((r) => r.sku !== wm[1]);
  console.log('SISA:' + remaining.map((r) => r.sku).join(','));
}

runDelete(sql, products);`,
          expectedOutput: ['SISA:KPI-01,TEH-01,ROT-01,SUS-01'],
          hints: [
            'Pola dasar: `DELETE FROM nama_tabel WHERE kolom = \'nilai\';`',
            'Pastikan nilai SKU yang ditulis tepat `\'TEST-99\'` memakai tanda kutip tunggal.',
          ],
          solution: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g' },
  { sku: 'TEH-01', name: 'Teh Hijau 100g' },
  { sku: 'ROT-01', name: 'Roti Gandum' },
  { sku: 'SUS-01', name: 'Susu Oat 1L' },
  { sku: 'TEST-99', name: 'Produk Percobaan' },
];

const sql = \`
  DELETE FROM products
  WHERE sku = 'TEST-99';
\`;

function runDelete(input, rows) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^delete\\s+from\\s+products(?:\\s+where\\s+(.+?))?(?:\\s+returning\\s+(?:\\*|[a-z_][a-z0-9_]*(?:\\s*,\\s*[a-z_][a-z0-9_]*)*))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Format harus DELETE FROM products WHERE sku = \\'TEST-99\\';');
    return;
  }
  if (!m[1]) {
    console.log('BAHAYA: DELETE tanpa WHERE menghapus seluruh ' + rows.length + ' baris!');
    console.log('SISA:');
    return;
  }
  const wm = /^sku\\s*=\\s*'([^']+)'$/i.exec(m[1].trim());
  if (!wm) {
    console.log('ERROR: Gunakan syarat WHERE sku = \\'TEST-99\\'');
    return;
  }
  const remaining = rows.filter((r) => r.sku !== wm[1]);
  console.log('SISA:' + remaining.map((r) => r.sku).join(','));
}

runDelete(sql, products);`,
        },
        {
          id: 'f14-m5-ex3',
          title: 'Soft Delete Produk ROT-01 dengan deleted_at',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Produk `ROT-01` berhenti dijual minggu ini, tetapi barisnya **tidak boleh dihapus permanen** dengan `DELETE FROM`.\nIsi variabel `sql` dengan perintah `UPDATE` pada tabel `products` untuk mengisi `deleted_at = NOW()` (atau `CURRENT_TIMESTAMP`) khusus bagi `sku = \'ROT-01\'` (boleh menambahkan `AND deleted_at IS NULL`).\n\nOutput yang diharapkan:\n- `TOTAL_FISIK:4`\n- `AKTIF:KPI-01,TEH-01,SUS-01`\n- `ARSIP:ROT-01`',
          starterCode: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', deleted_at: null },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', deleted_at: null },
  { sku: 'ROT-01', name: 'Roti Gandum', deleted_at: null },
  { sku: 'SUS-01', name: 'Susu Oat 1L', deleted_at: null },
];

// TODO: arsipkan ROT-01 dengan pola soft delete (bukan DELETE FROM!)
const sql = \`

\`;

function runSoftDelete(input, rows) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (/^delete\\b/i.test(clean)) {
    console.log('ERROR: Jangan pakai DELETE FROM! Gunakan UPDATE dengan deleted_at = NOW()');
    return;
  }
  const m = /^update\\s+products\\s+set\\s+deleted_at\\s*=\\s*(now\\s*\\(\\s*\\)|current_timestamp)\\s+where\\s+(.+)$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Gunakan UPDATE products SET deleted_at = NOW() WHERE sku = \\'ROT-01\\';');
    return;
  }
  const whereClean = m[2].trim();
  const w1 = /^sku\\s*=\\s*'([^']+)'(?:\\s+and\\s+deleted_at\\s+is\\s+null)?$/i.exec(whereClean);
  const w2 = /^deleted_at\\s+is\\s+null\\s+and\\s+sku\\s*=\\s*'([^']+)'$/i.exec(whereClean);
  const targetSku = w1 ? w1[1] : w2 ? w2[1] : null;
  if (!targetSku) {
    console.log('ERROR: Syarat WHERE harus menentukan sku = \\'ROT-01\\'');
    return;
  }
  for (const r of rows) {
    if (r.sku === targetSku && r.deleted_at === null) {
      r.deleted_at = '2026-12-25T10:00:00Z';
    }
  }
  const active = rows.filter((r) => r.deleted_at === null).map((r) => r.sku);
  const archived = rows.filter((r) => r.deleted_at !== null).map((r) => r.sku);
  console.log('TOTAL_FISIK:' + rows.length);
  console.log('AKTIF:' + active.join(','));
  console.log('ARSIP:' + archived.join(','));
}

runSoftDelete(sql, products);`,
          expectedOutput: [
            'TOTAL_FISIK:4',
            'AKTIF:KPI-01,TEH-01,SUS-01',
            'ARSIP:ROT-01',
          ],
          hints: [
            'Jangan gunakan `DELETE FROM`; gunakan `UPDATE products SET deleted_at = NOW() WHERE sku = \'ROT-01\';`.',
            'Kamu juga boleh menambahkan `AND deleted_at IS NULL` di bagian `WHERE`.',
          ],
          solution: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', deleted_at: null },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', deleted_at: null },
  { sku: 'ROT-01', name: 'Roti Gandum', deleted_at: null },
  { sku: 'SUS-01', name: 'Susu Oat 1L', deleted_at: null },
];

const sql = \`
  UPDATE products
  SET deleted_at = NOW()
  WHERE sku = 'ROT-01' AND deleted_at IS NULL;
\`;

function runSoftDelete(input, rows) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  if (/^delete\\b/i.test(clean)) {
    console.log('ERROR: Jangan pakai DELETE FROM! Gunakan UPDATE dengan deleted_at = NOW()');
    return;
  }
  const m = /^update\\s+products\\s+set\\s+deleted_at\\s*=\\s*(now\\s*\\(\\s*\\)|current_timestamp)\\s+where\\s+(.+)$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Gunakan UPDATE products SET deleted_at = NOW() WHERE sku = \\'ROT-01\\';');
    return;
  }
  const whereClean = m[2].trim();
  const w1 = /^sku\\s*=\\s*'([^']+)'(?:\\s+and\\s+deleted_at\\s+is\\s+null)?$/i.exec(whereClean);
  const w2 = /^deleted_at\\s+is\\s+null\\s+and\\s+sku\\s*=\\s*'([^']+)'$/i.exec(whereClean);
  const targetSku = w1 ? w1[1] : w2 ? w2[1] : null;
  if (!targetSku) {
    console.log('ERROR: Syarat WHERE harus menentukan sku = \\'ROT-01\\'');
    return;
  }
  for (const r of rows) {
    if (r.sku === targetSku && r.deleted_at === null) {
      r.deleted_at = '2026-12-25T10:00:00Z';
    }
  }
  const active = rows.filter((r) => r.deleted_at === null).map((r) => r.sku);
  const archived = rows.filter((r) => r.deleted_at !== null).map((r) => r.sku);
  console.log('TOTAL_FISIK:' + rows.length);
  console.log('AKTIF:' + active.join(','));
  console.log('ARSIP:' + archived.join(','));
}

runSoftDelete(sql, products);`,
        },
        {
          id: 'f14-m5-ex4',
          title: 'Ambil Produk Aktif dengan WHERE deleted_at IS NULL',
          difficulty: 3,
          language: 'javascript',
          instruction:
            'Di tabel `products`, `ROT-01` sudah diarsipkan (`deleted_at` terisi waktu).\nIsi variabel `sql` dengan query SQL untuk mengambil kolom `sku`, `name`, dan `price` dari tabel `products` yang **masih aktif** (`WHERE deleted_at IS NULL`), lalu urutkan berdasarkan `sku ASC`.\n\nPerhatikan: `WHERE deleted_at = NULL` akan menghasilkan 0 baris karena aturan logika NULL di SQL!\nOutput yang diharapkan per baris: `<sku>|<name>|<price>`.',
          starterCode: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, deleted_at: null },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, deleted_at: null },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000, deleted_at: '2026-12-25T10:00:00Z' },
  { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000, deleted_at: null },
];

// TODO: ambil produk yang masih aktif (deleted_at IS NULL) urut sku ASC
const sql = \`

\`;

function runActiveSelect(input, rows) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^select\\s+(.+?)\\s+from\\s+products\\s+where\\s+(.+?)\\s+order\\s+by\\s+sku(?:\\s+(asc|desc))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Format harus SELECT sku, name, price FROM products WHERE deleted_at IS NULL ORDER BY sku ASC;');
    return;
  }
  const cols = m[1].split(',').map((c) => c.trim().toLowerCase());
  if (cols.join(',') !== 'sku,name,price') {
    console.log('ERROR: Pilih tepat 3 kolom: sku, name, price');
    return;
  }
  const whereExpr = m[2].trim().toLowerCase();
  if (/^deleted_at\\s*=\\s*null$/.test(whereExpr)) {
    console.log('HASIL_KOSONG: "= NULL" selalu bernilai UNKNOWN di SQL, gunakan IS NULL');
    return;
  }
  let filtered;
  if (/^deleted_at\\s+is\\s+null$/.test(whereExpr)) {
    filtered = rows.filter((r) => r.deleted_at === null);
  } else if (/^deleted_at\\s+is\\s+not\\s+null$/.test(whereExpr)) {
    filtered = rows.filter((r) => r.deleted_at !== null);
  } else {
    console.log('ERROR: Syarat WHERE harus memeriksa deleted_at IS NULL');
    return;
  }
  const dir = (m[3] || 'asc').toLowerCase();
  filtered.sort((a, b) =>
    dir === 'desc' ? b.sku.localeCompare(a.sku) : a.sku.localeCompare(b.sku)
  );
  for (const r of filtered) {
    console.log(r.sku + '|' + r.name + '|' + r.price);
  }
}

runActiveSelect(sql, products);`,
          expectedOutput: [
            'KPI-01|Kopi Arabika 250g|45000',
            'SUS-01|Susu Oat 1L|35000',
            'TEH-01|Teh Hijau 100g|22000',
          ],
          hints: [
            'Gunakan `IS NULL` (bukan `= NULL`) untuk mengecek apakah kolom `deleted_at` masih kosong.',
            'Urutan abjad `sku ASC` untuk 3 produk aktif adalah `KPI-01`, `SUS-01`, lalu `TEH-01`.',
          ],
          solution: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, deleted_at: null },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, deleted_at: null },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000, deleted_at: '2026-12-25T10:00:00Z' },
  { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000, deleted_at: null },
];

const sql = \`
  SELECT sku, name, price
  FROM products
  WHERE deleted_at IS NULL
  ORDER BY sku ASC;
\`;

function runActiveSelect(input, rows) {
  const clean = input
    .replace(/--[^\\n]*/g, '')
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .trim()
    .replace(/;+\\s*$/, '')
    .replace(/\\s+/g, ' ');
  const m = /^select\\s+(.+?)\\s+from\\s+products\\s+where\\s+(.+?)\\s+order\\s+by\\s+sku(?:\\s+(asc|desc))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Format harus SELECT sku, name, price FROM products WHERE deleted_at IS NULL ORDER BY sku ASC;');
    return;
  }
  const cols = m[1].split(',').map((c) => c.trim().toLowerCase());
  if (cols.join(',') !== 'sku,name,price') {
    console.log('ERROR: Pilih tepat 3 kolom: sku, name, price');
    return;
  }
  const whereExpr = m[2].trim().toLowerCase();
  if (/^deleted_at\\s*=\\s*null$/.test(whereExpr)) {
    console.log('HASIL_KOSONG: "= NULL" selalu bernilai UNKNOWN di SQL, gunakan IS NULL');
    return;
  }
  let filtered;
  if (/^deleted_at\\s+is\\s+null$/.test(whereExpr)) {
    filtered = rows.filter((r) => r.deleted_at === null);
  } else if (/^deleted_at\\s+is\\s+not\\s+null$/.test(whereExpr)) {
    filtered = rows.filter((r) => r.deleted_at !== null);
  } else {
    console.log('ERROR: Syarat WHERE harus memeriksa deleted_at IS NULL');
    return;
  }
  const dir = (m[3] || 'asc').toLowerCase();
  filtered.sort((a, b) =>
    dir === 'desc' ? b.sku.localeCompare(a.sku) : a.sku.localeCompare(b.sku)
  );
  for (const r of filtered) {
    console.log(r.sku + '|' + r.name + '|' + r.price);
  }
}

runActiveSelect(sql, products);`,
        },
      ],
      pitfalls: [
        {
          title: 'Menjalankan UPDATE atau DELETE tanpa klausa WHERE',
          mistake: 'Langsung menekan Enter pada perintah UPDATE products SET price = 0; atau DELETE FROM products; sehingga seluruh isi tabel ikut terubah atau lenyap.',
          industryFix: 'Selalu cek baris sasaran memakai SELECT dengan WHERE yang sama terlebih dahulu sebelum menjalankan UPDATE atau DELETE.',
        },
        {
          title: 'Menulis WHERE deleted_at = NULL alih-alih WHERE deleted_at IS NULL',
          mistake: 'Mengira NULL bisa dibandingkan dengan tanda sama dengan (=) seperti angka atau teks, padahal hasilnya selalu kosong.',
          industryFix: 'Selalu gunakan operator khusus IS NULL dan IS NOT NULL saat memeriksa nilai kosong di SQL.',
        },
      ],
    },
    {
      id: 'f14-m6',
      code: '14.6',
      title: 'Agregasi: COUNT, SUM, AVG, MIN, MAX, GROUP BY & HAVING',
      summary:
        'Setelah ini kamu bisa merangkum puluhan baris menjadi angka ringkasan toko memakai COUNT, SUM, AVG, MIN, dan MAX, mengelompokkan per kategori dengan GROUP BY, serta menyaring hasil kelompok memakai HAVING.',
      estimatedMinutes: 45,
      paragraphs: [
        'Membaca produk satu per satu berguna saat mengecek katalog. Namun pemilik TokoKarsa sering bertanya pertanyaan ringkasan: "Berapa jumlah produk aktif?", "Berapa total seluruh stok di gudang?", atau "Berapa harga termurah dan termahal di rak minuman?". Untuk pertanyaan seperti ini, SQL menyediakan Fungsi Agregasi yang melipat banyak baris menjadi satu angka ringkasan: COUNT(*) menghitung jumlah baris, SUM(kolom) menjumlahkan angka, AVG(kolom) menghitung rata-rata, MIN(kolom) mencari nilai terkecil, dan MAX(kolom) mencari nilai terbesar.',
        'Jika kamu ingin melihat ringkasan per kelompok—misalnya total stok per kolom teks category (seperti Minuman dan Makanan)—tambahkan klausa GROUP BY category. Aturan wajib di PostgreSQL: setiap kolom biasa (non-agregat) yang muncul di SELECT harus dicantumkan juga di dalam GROUP BY. Kamu juga bisa memberi nama kolom hasil yang rapi dengan kata kunci alias AS, contohnya SUM(stock) AS total_stock.',
        'Salah satu rahasia terbesar SQL adalah bahwa urutan EKSEKUSI mesin PostgreSQL berbeda dari urutan PENULISAN query! Kita menulis: SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT. Tetapi PostgreSQL mengeksekusinya dalam urutan: (1) FROM, (2) WHERE (menyaring baris mentah SEBELUM dikelompokkan), (3) GROUP BY (mengelompokkan baris), (4) HAVING (menyaring kelompok SETELAH fungsi agregasi dihitung), (5) SELECT, (6) ORDER BY, (7) LIMIT.',
        'Itulah sebabnya kamu TIDAK BISA menulis WHERE SUM(stock) >= 20 — pada tahap WHERE, pengelompokan dan penjumlahan SUM belum terjadi sehingga PostgreSQL akan menolak dengan error! Untuk menyaring baris mentah (seperti WHERE deleted_at IS NULL), gunakan WHERE. Untuk menyaring hasil ringkasan kelompok (seperti HAVING SUM(stock) >= 20 atau HAVING COUNT(*) >= 2), wajib gunakan HAVING.',
        'Coba sendiri: pada contoh di bawah ini kita masih memakai satu tabel products dengan kolom category berupa teks biasa agar fokus pada agregasi dulu. Kerjakan 4 latihan SQL di bawah untuk melatih COUNT/SUM/MIN/MAX, GROUP BY, HAVING, serta rata-rata harga dan nilai persediaan per kategori.',
      ],
      analogy:
        'Bayangkan petugas gudang menghitung stok di rak TokoKarsa: WHERE menyuruhnya menyingkirkan barang arsip sebelum dihitung, GROUP BY menyuruhnya menumpuk barang sesuai keranjang kategorinya, COUNT/SUM/AVG menjumlahkan isi tiap keranjang, dan HAVING menyuruhnya hanya melaporkan keranjang yang isinya sudah mencapai batas tertentu.',
      bullets: [
        'Fungsi agregasi utama: COUNT(*) (jumlah baris), SUM() (jumlah total), AVG() (rata-rata), MIN() (terkecil), dan MAX() (terbesar).',
        'Setiap kolom non-agregat di SELECT wajib dicantumkan di GROUP BY.',
        'Urutan eksekusi SQL: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.',
        'WHERE menyaring baris mentah sebelum pengelompokan; HAVING menyaring hasil kelompok setelah agregasi dihitung.',
        'Nilai ROUND(AVG(price)) berguna untuk membulatkan rata-rata harga Rupiah agar mudah dibaca di laporan.',
      ],
      table: {
        caption: 'Ringkasan Fungsi Agregasi & Klausa Pengelompokan SQL',
        headers: ['Klausa / Fungsi', 'Kapan Dijalankan', 'Contoh Penggunaan TokoKarsa'],
        rows: [
          ['COUNT(*)', 'Tahap agregasi', 'Menghitung total jumlah SKU di katalog'],
          ['SUM(stock)', 'Tahap agregasi', 'Menjumlahkan seluruh unit barang tersedia di gudang'],
          ['AVG / MIN / MAX', 'Tahap agregasi', 'Melihat rata-rata, harga termurah, dan harga termahal'],
          ['WHERE', 'SEBELUM GROUP BY', 'Membuang baris arsip (deleted_at IS NULL) sebelum dihitung'],
          ['GROUP BY category', 'Mengelompokkan baris', 'Menyatukan seluruh produk per nama kategori'],
          ['HAVING SUM(stock) >= 20', 'SETELAH GROUP BY', 'Menampilkan hanya kategori dengan total stok minimal 20'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Laporan Ringkasan Stok per Kategori dengan WHERE, GROUP BY & HAVING',
        language: 'sql',
        caption: 'Perhatikan pemisahan tegas antara WHERE (baris mentah) dan HAVING (hasil kelompok).',
        lines: [
          {
            code: 'SELECT category, COUNT(*) AS product_count, SUM(stock) AS total_stock',
            syntaxFocus: 'Kolom kelompok + fungsi agregasi + AS alias',
            explanation: 'Menampilkan nama kategori, jumlah produk dalam kategori itu, dan total unit stoknya.',
            whyUsed: 'Alias AS memberi nama kolom hasil yang jelas bagi pemilik toko.',
          },
          {
            code: 'FROM products',
            syntaxFocus: 'Tabel sumber',
            explanation: 'Membaca baris katalog dari tabel products (dengan kolom teks category sementara).',
            whyUsed: 'Sumber seluruh perhitungan ringkasan stok.',
          },
          {
            code: 'WHERE deleted_at IS NULL',
            syntaxFocus: 'Filter baris mentah (sebelum dikelompokkan)',
            explanation: 'Menyingkirkan produk yang sudah di-soft-delete sebelum dihitung ke dalam grup.',
            whyUsed: 'Produk arsip tidak boleh menggelembungkan laporan stok aktif.',
          },
          {
            code: 'GROUP BY category',
            syntaxFocus: 'Pengelompokan per kategori',
            explanation: 'Menggabungkan baris-baris yang punya nilai category sama menjadi satu baris hasil.',
            whyUsed: 'Wajib ada karena category tampil di SELECT bersama fungsi agregasi.',
          },
          {
            code: 'HAVING SUM(stock) >= 20',
            syntaxFocus: 'Filter kelompok (setelah agregasi)',
            explanation: 'Menyimpan hanya kategori yang total stoknya 20 unit atau lebih.',
            whyUsed: 'Syarat yang memakai SUM() hanya boleh ditulis di HAVING, bukan di WHERE.',
          },
          {
            code: 'ORDER BY total_stock DESC;',
            syntaxFocus: 'Pengurutan hasil akhir',
            explanation: 'Mengurutkan kategori dari total stok terbanyak ke paling sedikit.',
            whyUsed: 'Tahap ORDER BY berjalan setelah SELECT sehingga sudah boleh memakai alias total_stock.',
          },
        ],
      },
      exercises: [
        {
          id: 'f14-m6-ex1',
          title: 'Ringkasan Katalog: COUNT, SUM, MIN & MAX',
          difficulty: 1,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` dengan query SQL untuk menghitung ringkasan seluruh tabel `products` dalam 4 kolom berurutan:\n1. `COUNT(*)` (jumlah baris produk)\n2. `SUM(stock)` (total unit stok)\n3. `MIN(price)` (harga termurah)\n4. `MAX(price)` (harga termahal)\n\nKamu boleh menambahkan alias `AS ...` secara bebas.\nHuruf besar/kecil kata kunci, spasi ekstra/baris baru, dan opsional `;` diterima.\nOutput yang diharapkan: `<jumlah>|<total_stok>|<min_harga>|<max_harga>`.',
          starterCode: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', category: 'Minuman', price: 45000, stock: 12 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', category: 'Minuman', price: 22000, stock: 20 },
  { sku: 'ROT-01', name: 'Roti Gandum', category: 'Makanan', price: 18000, stock: 15 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', category: 'Minuman', price: 35000, stock: 8 },
];

// TODO: tulis query ringkasan COUNT(*), SUM(stock), MIN(price), MAX(price) dari tabel products
const sql = \`

\`;

function stripSqlComments(s) {
  return s.replace(/--[^\\n]*/g, '').replace(/\\/\\*[\\s\\S]*?\\*\\//g, '').trim().replace(/;+\\s*$/, '').replace(/\\s+/g, ' ');
}

function splitTopCommas(s) {
  const out = [];
  let cur = '';
  let depth = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; }
    else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function stripAlias(expr) {
  const s = expr.trim();
  const exp = /^([\\s\\S]+?)\\s+as\\s+[a-z_][a-z0-9_]*$/i.exec(s);
  if (exp) return exp[1].replace(/\\s+/g, '').toLowerCase();
  const imp = /^([\\s\\S]*?[a-z0-9_)])\\s+([a-z_][a-z0-9_]*)$/i.exec(s);
  if (imp && !/^(as|and|or|from|where|on|in|is|not|null)$/i.test(imp[2])) return imp[1].replace(/\\s+/g, '').toLowerCase();
  return s.replace(/\\s+/g, '').toLowerCase();
}

function runSummary(input, rows) {
  const clean = stripSqlComments(input);
  const m = /^select\\s+(.+?)\\s+from\\s+products$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Format harus SELECT COUNT(*), SUM(stock), MIN(price), MAX(price) FROM products;');
    return;
  }
  const cols = splitTopCommas(m[1]).map(stripAlias);
  if (cols.length !== 4 || cols[0] !== 'count(*)' || cols[1] !== 'sum(stock)' || cols[2] !== 'min(price)' || cols[3] !== 'max(price)') {
    console.log('ERROR: Pastikan 4 ekspresi berurutan: COUNT(*), SUM(stock), MIN(price), MAX(price)');
    return;
  }
  const cnt = rows.length;
  const totalStock = rows.reduce((acc, r) => acc + r.stock, 0);
  const minPrice = Math.min(...rows.map((r) => r.price));
  const maxPrice = Math.max(...rows.map((r) => r.price));
  console.log([cnt, totalStock, minPrice, maxPrice].join('|'));
}

runSummary(sql, products);`,
          expectedOutput: ['4|55|18000|45000'],
          hints: [
            'Keempat fungsi ditulis berurutan di antara `SELECT` dan `FROM products;`, dipisahkan koma.',
            'Contoh bentuk: `SELECT COUNT(*), SUM(stock), MIN(price), MAX(price) FROM products;`',
          ],
          solution: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', category: 'Minuman', price: 45000, stock: 12 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', category: 'Minuman', price: 22000, stock: 20 },
  { sku: 'ROT-01', name: 'Roti Gandum', category: 'Makanan', price: 18000, stock: 15 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', category: 'Minuman', price: 35000, stock: 8 },
];

const sql = \`
  SELECT COUNT(*), SUM(stock), MIN(price), MAX(price)
  FROM products;
\`;

function stripSqlComments(s) {
  return s.replace(/--[^\\n]*/g, '').replace(/\\/\\*[\\s\\S]*?\\*\\//g, '').trim().replace(/;+\\s*$/, '').replace(/\\s+/g, ' ');
}

function splitTopCommas(s) {
  const out = [];
  let cur = '';
  let depth = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; }
    else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function stripAlias(expr) {
  const s = expr.trim();
  const exp = /^([\\s\\S]+?)\\s+as\\s+[a-z_][a-z0-9_]*$/i.exec(s);
  if (exp) return exp[1].replace(/\\s+/g, '').toLowerCase();
  const imp = /^([\\s\\S]*?[a-z0-9_)])\\s+([a-z_][a-z0-9_]*)$/i.exec(s);
  if (imp && !/^(as|and|or|from|where|on|in|is|not|null)$/i.test(imp[2])) return imp[1].replace(/\\s+/g, '').toLowerCase();
  return s.replace(/\\s+/g, '').toLowerCase();
}

function runSummary(input, rows) {
  const clean = stripSqlComments(input);
  const m = /^select\\s+(.+?)\\s+from\\s+products$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Format harus SELECT COUNT(*), SUM(stock), MIN(price), MAX(price) FROM products;');
    return;
  }
  const cols = splitTopCommas(m[1]).map(stripAlias);
  if (cols.length !== 4 || cols[0] !== 'count(*)' || cols[1] !== 'sum(stock)' || cols[2] !== 'min(price)' || cols[3] !== 'max(price)') {
    console.log('ERROR: Pastikan 4 ekspresi berurutan: COUNT(*), SUM(stock), MIN(price), MAX(price)');
    return;
  }
  const cnt = rows.length;
  const totalStock = rows.reduce((acc, r) => acc + r.stock, 0);
  const minPrice = Math.min(...rows.map((r) => r.price));
  const maxPrice = Math.max(...rows.map((r) => r.price));
  console.log([cnt, totalStock, minPrice, maxPrice].join('|'));
}

runSummary(sql, products);`,
        },
        {
          id: 'f14-m6-ex2',
          title: 'GROUP BY Kategori: Jumlah SKU & Total Stok',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` dengan query SQL untuk menghitung jumlah SKU (`COUNT(*)`) dan total stok (`SUM(stock)`) per `category` dari tabel `products`.\n- Tampilkan 3 kolom berurutan: `category`, `COUNT(*)`, `SUM(stock)` (alias `AS ...` boleh dipakai secara bebas).\n- Kelompokkan dengan `GROUP BY category`.\n- Urutkan berdasarkan `ORDER BY category ASC` (atau `ORDER BY category`).\n\nOutput yang diharapkan per baris: `<category>|<jumlah_sku>|<total_stock>`.',
          starterCode: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', category: 'Minuman', price: 45000, stock: 12 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', category: 'Minuman', price: 22000, stock: 20 },
  { sku: 'ROT-01', name: 'Roti Gandum', category: 'Makanan', price: 18000, stock: 15 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', category: 'Minuman', price: 35000, stock: 8 },
];

// TODO: kelompokkan produk per category, tampilkan jumlah SKU & total stok, urut category ASC
const sql = \`

\`;

function cleanSql(s) {
  return s.replace(/--[^\\n]*/g, '').replace(/\\/\\*[\\s\\S]*?\\*\\//g, '').trim().replace(/;+\\s*$/, '').replace(/\\s+/g, ' ');
}

function splitTopCommas(s) {
  const out = []; let cur = ''; let depth = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '(') depth++; else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function normExpr(e) {
  const s = e.trim();
  const exp = /^([\\s\\S]+?)\\s+as\\s+[a-z_][a-z0-9_]*$/i.exec(s);
  if (exp) return exp[1].replace(/\\s+/g, '').toLowerCase();
  const imp = /^([\\s\\S]*?[a-z0-9_)])\\s+([a-z_][a-z0-9_]*)$/i.exec(s);
  if (imp && !/^(as|and|or|from|where|on|in|is|not|null)$/i.test(imp[2])) return imp[1].replace(/\\s+/g, '').toLowerCase();
  return s.replace(/\\s+/g, '').toLowerCase();
}

function runGroupBy(input, rows) {
  const clean = cleanSql(input);
  const m = /^select\\s+(.+?)\\s+from\\s+products\\s+group\\s+by\\s+category\\s+order\\s+by\\s+category(?:\\s+(asc|desc))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Format harus SELECT category, COUNT(*), SUM(stock) FROM products GROUP BY category ORDER BY category ASC;');
    return;
  }
  const cols = splitTopCommas(m[1]).map(normExpr);
  if (cols.length !== 3 || cols[0] !== 'category' || cols[1] !== 'count(*)' || cols[2] !== 'sum(stock)') {
    console.log('ERROR: Pastikan 3 kolom berurutan: category, COUNT(*), SUM(stock)');
    return;
  }
  const map = new Map();
  for (const r of rows) {
    const g = map.get(r.category) || { count: 0, stock: 0 };
    g.count += 1;
    g.stock += r.stock;
    map.set(r.category, g);
  }
  const dir = (m[2] || 'asc').toLowerCase();
  const keys = Array.from(map.keys()).sort((a, b) => (dir === 'desc' ? b.localeCompare(a) : a.localeCompare(b)));
  for (const k of keys) {
    const g = map.get(k);
    console.log(k + '|' + g.count + '|' + g.stock);
  }
}

runGroupBy(sql, products);`,
          expectedOutput: [
            'Makanan|1|15',
            'Minuman|3|40',
          ],
          hints: [
            'Karena `category` muncul di `SELECT` bersama fungsi agregasi, wajib tambahkan `GROUP BY category`.',
            'Urutan abjad `ASC`: `Makanan` tampil lebih dulu daripada `Minuman`.',
          ],
          solution: `const products = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', category: 'Minuman', price: 45000, stock: 12 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', category: 'Minuman', price: 22000, stock: 20 },
  { sku: 'ROT-01', name: 'Roti Gandum', category: 'Makanan', price: 18000, stock: 15 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', category: 'Minuman', price: 35000, stock: 8 },
];

const sql = \`
  SELECT category, COUNT(*) AS product_count, SUM(stock) AS total_stock
  FROM products
  GROUP BY category
  ORDER BY category ASC;
\`;

function cleanSql(s) {
  return s.replace(/--[^\\n]*/g, '').replace(/\\/\\*[\\s\\S]*?\\*\\//g, '').trim().replace(/;+\\s*$/, '').replace(/\\s+/g, ' ');
}

function splitTopCommas(s) {
  const out = []; let cur = ''; let depth = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '(') depth++; else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function normExpr(e) {
  const s = e.trim();
  const exp = /^([\\s\\S]+?)\\s+as\\s+[a-z_][a-z0-9_]*$/i.exec(s);
  if (exp) return exp[1].replace(/\\s+/g, '').toLowerCase();
  const imp = /^([\\s\\S]*?[a-z0-9_)])\\s+([a-z_][a-z0-9_]*)$/i.exec(s);
  if (imp && !/^(as|and|or|from|where|on|in|is|not|null)$/i.test(imp[2])) return imp[1].replace(/\\s+/g, '').toLowerCase();
  return s.replace(/\\s+/g, '').toLowerCase();
}

function runGroupBy(input, rows) {
  const clean = cleanSql(input);
  const m = /^select\\s+(.+?)\\s+from\\s+products\\s+group\\s+by\\s+category\\s+order\\s+by\\s+category(?:\\s+(asc|desc))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Format harus SELECT category, COUNT(*), SUM(stock) FROM products GROUP BY category ORDER BY category ASC;');
    return;
  }
  const cols = splitTopCommas(m[1]).map(normExpr);
  if (cols.length !== 3 || cols[0] !== 'category' || cols[1] !== 'count(*)' || cols[2] !== 'sum(stock)') {
    console.log('ERROR: Pastikan 3 kolom berurutan: category, COUNT(*), SUM(stock)');
    return;
  }
  const map = new Map();
  for (const r of rows) {
    const g = map.get(r.category) || { count: 0, stock: 0 };
    g.count += 1;
    g.stock += r.stock;
    map.set(r.category, g);
  }
  const dir = (m[2] || 'asc').toLowerCase();
  const keys = Array.from(map.keys()).sort((a, b) => (dir === 'desc' ? b.localeCompare(a) : a.localeCompare(b)));
  for (const k of keys) {
    const g = map.get(k);
    console.log(k + '|' + g.count + '|' + g.stock);
  }
}

runGroupBy(sql, products);`,
        },
        {
          id: 'f14-m6-ex3',
          title: 'WHERE vs HAVING: Kategori Aktif dengan Stok >= 20',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Hati-hati jebakan: produk `GUL-01` (kategori `Pemanis`, stok `25`) sudah diarsipkan (`deleted_at` terisi) sehingga tidak boleh ikut dihitung!\nIsi variabel `sql` dengan query SQL yang:\n1. Memilih `category` dan `SUM(stock)` (alias `AS total_stock` opsional)\n2. Dari tabel `products`\n3. Menyaring produk aktif dulu dengan `WHERE deleted_at IS NULL`\n4. Mengelompokkan per `GROUP BY category`\n5. Menyaring kelompok yang total stoknya minimal 20 memakai `HAVING SUM(stock) >= 20`\n6. Mengurutkan dari total stok terbesar ke terkecil (`ORDER BY SUM(stock) DESC` atau memakai alias yang kamu buat).\n\nOutput yang diharapkan: `Minuman|40`.',
          starterCode: `const products = [
  { sku: 'KPI-01', category: 'Minuman', stock: 12, deleted_at: null },
  { sku: 'TEH-01', category: 'Minuman', stock: 20, deleted_at: null },
  { sku: 'SUS-01', category: 'Minuman', stock: 8, deleted_at: null },
  { sku: 'ROT-01', category: 'Makanan', stock: 15, deleted_at: null },
  { sku: 'GUL-01', category: 'Pemanis', stock: 25, deleted_at: '2026-12-20T09:00:00Z' },
];

// TODO: filter baris aktif (WHERE), kelompokkan (GROUP BY), filter stok >= 20 (HAVING), urut DESC
const sql = \`

\`;

function cleanSql(s) {
  return s.replace(/--[^\\n]*/g, '').replace(/\\/\\*[\\s\\S]*?\\*\\//g, '').trim().replace(/;+\\s*$/, '').replace(/\\s+/g, ' ');
}

function splitTopCommas(s) {
  const out = []; let cur = ''; let depth = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '(') depth++; else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function runHaving(input, rows) {
  const clean = cleanSql(input);
  if (/\\bwhere\\b[\\s\\S]*\\bsum\\s*\\(/i.test(clean.split(/\\bgroup\\s+by\\b/i)[0] || '')) {
    console.log('ERROR: Fungsi agregasi SUM() tidak boleh ditaruh di dalam WHERE! Gunakan HAVING.');
    return;
  }
  const m = /^select\\s+(.+?)\\s+from\\s+products\\s+where\\s+(.+?)\\s+group\\s+by\\s+category\\s+having\\s+(.+?)\\s+order\\s+by\\s+(.+?)(?:\\s+(asc|desc))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Ikuti urutan SELECT ... FROM products WHERE ... GROUP BY category HAVING ... ORDER BY ... DESC;');
    return;
  }
  const selectParts = splitTopCommas(m[1]);
  if (selectParts.length !== 2) {
    console.log('ERROR: Tampilkan tepat 2 kolom: category dan SUM(stock)');
    return;
  }
  const parseColAndAlias = (raw) => {
    const s = raw.trim();
    const exp = /^([\\s\\S]+?)\\s+as\\s+([a-z_][a-z0-9_]*)$/i.exec(s);
    if (exp) return { base: exp[1].trim(), alias: exp[2].toLowerCase() };
    const imp = /^([\\s\\S]*?[a-z0-9_)])\\s+([a-z_][a-z0-9_]*)$/i.exec(s);
    if (imp && !/^(as|and|or|from|where|on|in|is|not|null)$/i.test(imp[2])) {
      return { base: imp[1].trim(), alias: imp[2].toLowerCase() };
    }
    return { base: s, alias: null };
  };
  const c0 = parseColAndAlias(selectParts[0]);
  const c1 = parseColAndAlias(selectParts[1]);
  const col0 = c0.base.toLowerCase();
  const col1Alias = c1.alias;
  const col1Base = c1.base.replace(/\\s+/g, '').toLowerCase();
  if (col0 !== 'category' || col1Base !== 'sum(stock)') {
    console.log('ERROR: Kolom harus category dan SUM(stock)');
    return;
  }
  if (!/^deleted_at\\s+is\\s+null$/i.test(m[2].trim())) {
    console.log('ERROR: Saring produk aktif dengan WHERE deleted_at IS NULL');
    return;
  }
  const hm = /^sum\\s*\\(\\s*stock\\s*\\)\\s*(>=|>)\\s*(\\d+)$/i.exec(m[3].trim());
  if (!hm) {
    console.log('ERROR: HAVING harus memeriksa SUM(stock) >= 20');
    return;
  }
  const orderExpr = m[4].replace(/\\s+/g, '').toLowerCase();
  const validOrder = orderExpr === 'sum(stock)' || (col1Alias !== null && orderExpr === col1Alias);
  if (!validOrder) {
    console.log('ERROR: Urutkan berdasarkan SUM(stock) atau alias kolomnya');
    return;
  }
  const active = rows.filter((r) => r.deleted_at === null);
  const map = new Map();
  for (const r of active) {
    map.set(r.category, (map.get(r.category) || 0) + r.stock);
  }
  const threshold = Number(hm[2]);
  const filtered = Array.from(map.entries()).filter(([, sum]) =>
    hm[1] === '>=' ? sum >= threshold : sum > threshold
  );
  const dir = (m[5] || 'asc').toLowerCase();
  filtered.sort((a, b) => (dir === 'desc' ? b[1] - a[1] : a[1] - b[1]));
  for (const [cat, sum] of filtered) console.log(cat + '|' + sum);
}

runHaving(sql, products);`,
          expectedOutput: ['Minuman|40'],
          hints: [
            'Saring baris mentah dengan `WHERE deleted_at IS NULL` SEBELUM `GROUP BY category`.',
            'Saring kelompok setelah penjumlahan dengan `HAVING SUM(stock) >= 20`, lalu `ORDER BY SUM(stock) DESC;`.',
          ],
          solution: `const products = [
  { sku: 'KPI-01', category: 'Minuman', stock: 12, deleted_at: null },
  { sku: 'TEH-01', category: 'Minuman', stock: 20, deleted_at: null },
  { sku: 'SUS-01', category: 'Minuman', stock: 8, deleted_at: null },
  { sku: 'ROT-01', category: 'Makanan', stock: 15, deleted_at: null },
  { sku: 'GUL-01', category: 'Pemanis', stock: 25, deleted_at: '2026-12-20T09:00:00Z' },
];

const sql = \`
  SELECT category, SUM(stock) AS total_stock
  FROM products
  WHERE deleted_at IS NULL
  GROUP BY category
  HAVING SUM(stock) >= 20
  ORDER BY total_stock DESC;
\`;

function cleanSql(s) {
  return s.replace(/--[^\\n]*/g, '').replace(/\\/\\*[\\s\\S]*?\\*\\//g, '').trim().replace(/;+\\s*$/, '').replace(/\\s+/g, ' ');
}

function splitTopCommas(s) {
  const out = []; let cur = ''; let depth = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '(') depth++; else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function runHaving(input, rows) {
  const clean = cleanSql(input);
  if (/\\bwhere\\b[\\s\\S]*\\bsum\\s*\\(/i.test(clean.split(/\\bgroup\\s+by\\b/i)[0] || '')) {
    console.log('ERROR: Fungsi agregasi SUM() tidak boleh ditaruh di dalam WHERE! Gunakan HAVING.');
    return;
  }
  const m = /^select\\s+(.+?)\\s+from\\s+products\\s+where\\s+(.+?)\\s+group\\s+by\\s+category\\s+having\\s+(.+?)\\s+order\\s+by\\s+(.+?)(?:\\s+(asc|desc))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Ikuti urutan SELECT ... FROM products WHERE ... GROUP BY category HAVING ... ORDER BY ... DESC;');
    return;
  }
  const selectParts = splitTopCommas(m[1]);
  if (selectParts.length !== 2) {
    console.log('ERROR: Tampilkan tepat 2 kolom: category dan SUM(stock)');
    return;
  }
  const parseColAndAlias = (raw) => {
    const s = raw.trim();
    const exp = /^([\\s\\S]+?)\\s+as\\s+([a-z_][a-z0-9_]*)$/i.exec(s);
    if (exp) return { base: exp[1].trim(), alias: exp[2].toLowerCase() };
    const imp = /^([\\s\\S]*?[a-z0-9_)])\\s+([a-z_][a-z0-9_]*)$/i.exec(s);
    if (imp && !/^(as|and|or|from|where|on|in|is|not|null)$/i.test(imp[2])) {
      return { base: imp[1].trim(), alias: imp[2].toLowerCase() };
    }
    return { base: s, alias: null };
  };
  const c0 = parseColAndAlias(selectParts[0]);
  const c1 = parseColAndAlias(selectParts[1]);
  const col0 = c0.base.toLowerCase();
  const col1Alias = c1.alias;
  const col1Base = c1.base.replace(/\\s+/g, '').toLowerCase();
  if (col0 !== 'category' || col1Base !== 'sum(stock)') {
    console.log('ERROR: Kolom harus category dan SUM(stock)');
    return;
  }
  if (!/^deleted_at\\s+is\\s+null$/i.test(m[2].trim())) {
    console.log('ERROR: Saring produk aktif dengan WHERE deleted_at IS NULL');
    return;
  }
  const hm = /^sum\\s*\\(\\s*stock\\s*\\)\\s*(>=|>)\\s*(\\d+)$/i.exec(m[3].trim());
  if (!hm) {
    console.log('ERROR: HAVING harus memeriksa SUM(stock) >= 20');
    return;
  }
  const orderExpr = m[4].replace(/\\s+/g, '').toLowerCase();
  const validOrder = orderExpr === 'sum(stock)' || (col1Alias !== null && orderExpr === col1Alias);
  if (!validOrder) {
    console.log('ERROR: Urutkan berdasarkan SUM(stock) atau alias kolomnya');
    return;
  }
  const active = rows.filter((r) => r.deleted_at === null);
  const map = new Map();
  for (const r of active) {
    map.set(r.category, (map.get(r.category) || 0) + r.stock);
  }
  const threshold = Number(hm[2]);
  const filtered = Array.from(map.entries()).filter(([, sum]) =>
    hm[1] === '>=' ? sum >= threshold : sum > threshold
  );
  const dir = (m[5] || 'asc').toLowerCase();
  filtered.sort((a, b) => (dir === 'desc' ? b[1] - a[1] : a[1] - b[1]));
  for (const [cat, sum] of filtered) console.log(cat + '|' + sum);
}

runHaving(sql, products);`,
        },
        {
          id: 'f14-m6-ex4',
          title: 'Rata-rata Harga & Nilai Persediaan per Kategori (AVG + HAVING COUNT)',
          difficulty: 3,
          language: 'javascript',
          instruction:
            'Pemilik TokoKarsa ingin melihat rata-rata harga dan total nilai stok (`price * stock`) khusus untuk kategori yang punya minimal **2 SKU**.\nIsi variabel `sql` dengan query SQL yang menampilkan 3 kolom berurutan:\n1. `category`\n2. `ROUND(AVG(price))` (boleh juga `AVG(price)`; runner membulatkan rata-rata ke Rupiah terdekat)\n3. `SUM(price * stock)` (atau `SUM(stock * price)`)\n\nTambahkan `GROUP BY category`, `HAVING COUNT(*) >= 2`, dan `ORDER BY category ASC`.\nOutput yang diharapkan per baris: `<category>|<avg_harga>|<nilai_stok>`.',
          starterCode: `const products = [
  { sku: 'KPI-01', category: 'Minuman', price: 45000, stock: 12 },
  { sku: 'TEH-01', category: 'Minuman', price: 22000, stock: 20 },
  { sku: 'SUS-01', category: 'Minuman', price: 35000, stock: 8 },
  { sku: 'ROT-01', category: 'Makanan', price: 18000, stock: 15 },
  { sku: 'KUE-01', category: 'Makanan', price: 24000, stock: 10 },
  { sku: 'TAS-01', category: 'Kemasan', price: 5000, stock: 50 },
];

// TODO: hitung rata-rata harga dan nilai persediaan (price * stock) untuk kategori >= 2 SKU
const sql = \`

\`;

function cleanSql(s) {
  return s.replace(/--[^\\n]*/g, '').replace(/\\/\\*[\\s\\S]*?\\*\\//g, '').trim().replace(/;+\\s*$/, '').replace(/\\s+/g, ' ');
}

function splitTopCommas(s) {
  const out = []; let cur = ''; let depth = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '(') depth++; else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function normExpr(e) {
  const s = e.trim();
  const exp = /^([\\s\\S]+?)\\s+as\\s+[a-z_][a-z0-9_]*$/i.exec(s);
  if (exp) return exp[1].replace(/\\s+/g, '').toLowerCase();
  const imp = /^([\\s\\S]*?[a-z0-9_)])\\s+([a-z_][a-z0-9_]*)$/i.exec(s);
  if (imp && !/^(as|and|or|from|where|on|in|is|not|null)$/i.test(imp[2])) return imp[1].replace(/\\s+/g, '').toLowerCase();
  return s.replace(/\\s+/g, '').toLowerCase();
}

function runValuation(input, rows) {
  const clean = cleanSql(input);
  const m = /^select\\s+(.+?)\\s+from\\s+products\\s+group\\s+by\\s+category\\s+having\\s+(.+?)\\s+order\\s+by\\s+category(?:\\s+(asc|desc))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Format harus SELECT ... FROM products GROUP BY category HAVING COUNT(*) >= 2 ORDER BY category ASC;');
    return;
  }
  const cols = splitTopCommas(m[1]).map(normExpr);
  const avgOk = cols[1] === 'avg(price)' || cols[1] === 'round(avg(price))';
  const valOk = cols[2] === 'sum(price*stock)' || cols[2] === 'sum(stock*price)';
  if (cols.length !== 3 || cols[0] !== 'category' || !avgOk || !valOk) {
    console.log('ERROR: Kolom harus category, ROUND(AVG(price)), SUM(price * stock)');
    return;
  }
  const hm = /^count\\s*\\(\\s*\\*\\s*\\)\\s*(>=|>)\\s*(\\d+)$/i.exec(m[2].trim());
  if (!hm) {
    console.log('ERROR: HAVING harus memeriksa COUNT(*) >= 2');
    return;
  }
  const map = new Map();
  for (const r of rows) {
    const g = map.get(r.category) || { count: 0, sumPrice: 0, invVal: 0 };
    g.count += 1;
    g.sumPrice += r.price;
    g.invVal += r.price * r.stock;
    map.set(r.category, g);
  }
  const threshold = Number(hm[2]);
  const entries = Array.from(map.entries()).filter(([, g]) =>
    hm[1] === '>=' ? g.count >= threshold : g.count > threshold
  );
  const dir = (m[3] || 'asc').toLowerCase();
  entries.sort((a, b) => (dir === 'desc' ? b[0].localeCompare(a[0]) : a[0].localeCompare(b[0])));
  for (const [cat, g] of entries) {
    console.log(cat + '|' + Math.round(g.sumPrice / g.count) + '|' + g.invVal);
  }
}

runValuation(sql, products);`,
          expectedOutput: [
            'Makanan|21000|510000',
            'Minuman|34000|1260000',
          ],
          hints: [
            'Perkalian langsung di dalam `SUM()` sah di SQL: `SUM(price * stock)`.',
            'Kategori `Kemasan` hanya punya 1 SKU sehingga tersaring keluar oleh `HAVING COUNT(*) >= 2`.',
          ],
          solution: `const products = [
  { sku: 'KPI-01', category: 'Minuman', price: 45000, stock: 12 },
  { sku: 'TEH-01', category: 'Minuman', price: 22000, stock: 20 },
  { sku: 'SUS-01', category: 'Minuman', price: 35000, stock: 8 },
  { sku: 'ROT-01', category: 'Makanan', price: 18000, stock: 15 },
  { sku: 'KUE-01', category: 'Makanan', price: 24000, stock: 10 },
  { sku: 'TAS-01', category: 'Kemasan', price: 5000, stock: 50 },
];

const sql = \`
  SELECT category, ROUND(AVG(price)) AS avg_price, SUM(price * stock) AS inventory_value
  FROM products
  GROUP BY category
  HAVING COUNT(*) >= 2
  ORDER BY category ASC;
\`;

function cleanSql(s) {
  return s.replace(/--[^\\n]*/g, '').replace(/\\/\\*[\\s\\S]*?\\*\\//g, '').trim().replace(/;+\\s*$/, '').replace(/\\s+/g, ' ');
}

function splitTopCommas(s) {
  const out = []; let cur = ''; let depth = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '(') depth++; else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function normExpr(e) {
  const s = e.trim();
  const exp = /^([\\s\\S]+?)\\s+as\\s+[a-z_][a-z0-9_]*$/i.exec(s);
  if (exp) return exp[1].replace(/\\s+/g, '').toLowerCase();
  const imp = /^([\\s\\S]*?[a-z0-9_)])\\s+([a-z_][a-z0-9_]*)$/i.exec(s);
  if (imp && !/^(as|and|or|from|where|on|in|is|not|null)$/i.test(imp[2])) return imp[1].replace(/\\s+/g, '').toLowerCase();
  return s.replace(/\\s+/g, '').toLowerCase();
}

function runValuation(input, rows) {
  const clean = cleanSql(input);
  const m = /^select\\s+(.+?)\\s+from\\s+products\\s+group\\s+by\\s+category\\s+having\\s+(.+?)\\s+order\\s+by\\s+category(?:\\s+(asc|desc))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Format harus SELECT ... FROM products GROUP BY category HAVING COUNT(*) >= 2 ORDER BY category ASC;');
    return;
  }
  const cols = splitTopCommas(m[1]).map(normExpr);
  const avgOk = cols[1] === 'avg(price)' || cols[1] === 'round(avg(price))';
  const valOk = cols[2] === 'sum(price*stock)' || cols[2] === 'sum(stock*price)';
  if (cols.length !== 3 || cols[0] !== 'category' || !avgOk || !valOk) {
    console.log('ERROR: Kolom harus category, ROUND(AVG(price)), SUM(price * stock)');
    return;
  }
  const hm = /^count\\s*\\(\\s*\\*\\s*\\)\\s*(>=|>)\\s*(\\d+)$/i.exec(m[2].trim());
  if (!hm) {
    console.log('ERROR: HAVING harus memeriksa COUNT(*) >= 2');
    return;
  }
  const map = new Map();
  for (const r of rows) {
    const g = map.get(r.category) || { count: 0, sumPrice: 0, invVal: 0 };
    g.count += 1;
    g.sumPrice += r.price;
    g.invVal += r.price * r.stock;
    map.set(r.category, g);
  }
  const threshold = Number(hm[2]);
  const entries = Array.from(map.entries()).filter(([, g]) =>
    hm[1] === '>=' ? g.count >= threshold : g.count > threshold
  );
  const dir = (m[3] || 'asc').toLowerCase();
  entries.sort((a, b) => (dir === 'desc' ? b[0].localeCompare(a[0]) : a[0].localeCompare(b[0])));
  for (const [cat, g] of entries) {
    console.log(cat + '|' + Math.round(g.sumPrice / g.count) + '|' + g.invVal);
  }
}

runValuation(sql, products);`,
        },
      ],
      pitfalls: [
        {
          title: 'Menulis WHERE SUM(stock) >= 20 alih-alih HAVING',
          mistake: 'Mengira semua syarat penyaringan boleh ditaruh di WHERE, padahal agregasi SUM/COUNT baru dihitung setelah GROUP BY.',
          industryFix: 'Gunakan WHERE untuk menyaring baris mentah (misal deleted_at IS NULL), dan HAVING untuk menyaring hasil agregasi kelompok.',
        },
        {
          title: 'Lupa memasukkan kolom non-agregat ke dalam GROUP BY',
          mistake: 'Menulis SELECT category, SUM(stock) FROM products; tanpa GROUP BY category sehingga PostgreSQL memunculkan error "must appear in the GROUP BY clause".',
          industryFix: 'Setiap kolom yang bukan fungsi agregasi di daftar SELECT wajib disebutkan juga di GROUP BY.',
        },
      ],
    },
    {
      id: 'f14-m7',
      code: '14.7',
      title: 'Relasi & ERD: PRIMARY KEY, FOREIGN KEY, Relasi 1:N & M:N',
      summary:
        'Setelah ini kamu bisa merancang hubungan antar tabel PostgreSQL memakai PRIMARY KEY dan FOREIGN KEY, membedakan relasi 1:N vs M:N (dengan tabel penghubung), serta membaca diagram ERD TokoKarsa.',
      estimatedMinutes: 45,
      paragraphs: [
        'Pada 14.6 kita menaruh nama kategori langsung sebagai teks di tabel products. Bayangkan jika suatu hari kategori "Minuman" perlu diubah menjadi "Kopi & Minuman"—kamu harus mengubah ratusan baris satu per satu! Inilah alasan kita memecah data ke beberapa tabel yang saling terhubung lewat kunci. Peta gambar hubungan antar tabel tersebut disebut ERD (Entity Relationship Diagram).',
        'Setiap tabel punya PRIMARY KEY (PK)—identitas unik yang tidak pernah kosong dan tidak pernah kembar (contoh: id di categories, products, dan transactions). Untuk menghubungkan satu tabel ke tabel lain, kita menyimpan salinan ID induknya di kolom khusus bernama FOREIGN KEY (FK) menggunakan sintaks REFERENCES nama_tabel(id). PostgreSQL akan menjaga Referential Integrity: kamu tidak mungkin menambahkan produk dengan category_id = 999 jika kategori 999 belum pernah ada!',
        'Ada dua pola relasi terpenting di aplikasi bisnis: (1) Relasi 1:N (One-to-Many) — satu induk memiliki banyak anak, misalnya satu kategori menaungi banyak produk (categories 1:N products), atau satu struk transaksi punya banyak baris item (transactions 1:N transaction_items). Kunci FK selalu ditaruh di sisi "banyak" (N). (2) Relasi M:N (Many-to-Many) — satu transaksi bisa berisi banyak produk, dan satu produk bisa dibeli di banyak transaksi. Database relasional tidak bisa menyimpan M:N secara langsung dalam satu kolom; solusinya adalah membuat Tabel Penghubung (junction table) bernama transaction_items yang menghubungkan transactions(id) dan products(id).',
        'Saat membuat FOREIGN KEY, kita juga memilih aturan ON DELETE untuk menentukan apa yang terjadi bila baris induk dihapus: ON DELETE RESTRICT (tolak penghapusan induk bila masih dipakai anak—cocok untuk products yang sudah pernah terjual agar histori struk tidak rusak!), ON DELETE CASCADE (bila induk dihapus, baris anak ikut terhapus otomatis—cocok untuk transaction_items bila sebuah draft transaksi dihapus), dan ON DELETE SET NULL (isi kolom FK anak menjadi NULL—cocok bila sebuah kategori dihapus namun produknya tetap ingin disimpan).',
        'Coba sendiri: kerjakan 4 latihan SQL di bawah untuk merancang relasi 1:N products → categories, tabel penghubung transaction_items lengkap dengan ON DELETE, constraint UNIQUE gabungan anti-duplikat SKU dalam satu struk, serta tabel transactions plus peta kardinalitas ERD TokoKarsa.',
      ],
      analogy:
        'PRIMARY KEY adalah nomor KTP resmi setiap data. FOREIGN KEY adalah nomor KTP orang tua yang dicatat di kartu keluarga anak supaya hubungannya sah dan tidak pernah salah orang. Sementara junction table transaction_items seperti lembar rincian struk kertas yang menghubungkan 1 nomor faktur (transactions) dengan daftar barang yang dibeli (products).',
      bullets: [
        'PRIMARY KEY (PK) mengidentifikasi satu baris secara unik; FOREIGN KEY (FK) memastikan rujukan ke tabel induk benar-benar ada.',
        'Pada relasi 1:N (categories → products), kolom FK (category_id) selalu berada di tabel sisi N (products).',
        'Relasi M:N (transactions ↔ products) selalu dipecah memakai tabel penghubung (junction table) seperti transaction_items.',
        'Gunakan ON DELETE RESTRICT untuk melindungi master products yang sudah terpakai transaksi, CASCADE untuk baris rincian draft, dan SET NULL untuk relasi opsional.',
        'Tambahkan UNIQUE (transaction_id, product_id) di transaction_items agar SKU yang sama tidak muncul dua kali sebagai baris terpisah pada satu struk.',
      ],
      table: {
        caption: 'Ringkasan Relasi & Pilihan ON DELETE di Skema TokoKarsa',
        headers: ['Hubungan Tabel', 'Kardinalitas', 'Penempatan FK', 'Aturan ON DELETE Disarankan'],
        rows: [
          ['categories → products', '1:N', 'products.category_id', 'SET NULL atau RESTRICT'],
          ['transactions → transaction_items', '1:N', 'transaction_items.transaction_id', 'CASCADE (ikut induk transaksi)'],
          ['products → transaction_items', '1:N', 'transaction_items.product_id', 'RESTRICT (cegah hapus produk terjual)'],
          ['transactions ↔ products', 'M:N', 'Dipecah lewat transaction_items', 'Diatur oleh kedua FK di atas'],
        ],
      },
      dissectedCode: {
        title: 'Bedah ERD & DDL Tabel Penghubung transaction_items (Relasi M:N)',
        language: 'sql',
        caption: 'Satu baris di transaction_items menyatukan 1 struk transaksi dengan 1 produk beserta jumlah dan harganya.',
        lines: [
          {
            code: 'CREATE TABLE transaction_items (',
            syntaxFocus: 'Junction table (tabel penghubung)',
            explanation: 'Memecah hubungan M:N antara transactions dan products menjadi dua relasi 1:N yang rapi.',
            whyUsed: 'Database relasional tidak boleh menyimpan daftar banyak product_id dalam satu kolom teks.',
          },
          {
            code: '  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,',
            syntaxFocus: 'PRIMARY KEY unik',
            explanation: 'Memberi setiap baris rincian struk satu nomor identitas unik.',
            whyUsed: 'Mempermudah rujukan baris item secara pasti.',
          },
          {
            code: '  transaction_id BIGINT NOT NULL REFERENCES transactions(id) ON DELETE CASCADE,',
            syntaxFocus: 'FOREIGN KEY + ON DELETE CASCADE',
            explanation: 'Merujuk ke id induk di tabel transactions; jika header transaksi dihapus, itemnya ikut terhapus.',
            whyUsed: 'Mencegah munculnya baris rincian yatim tanpa induk struk.',
          },
          {
            code: '  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,',
            syntaxFocus: 'FOREIGN KEY + ON DELETE RESTRICT',
            explanation: 'Merujuk ke id produk; database menolak penghapusan permanen produk yang sudah pernah terjual.',
            whyUsed: 'Melindungi keutuhan histori penjualan TokoKarsa.',
          },
          {
            code: '  qty INTEGER NOT NULL CHECK (qty > 0),',
            syntaxFocus: 'CHECK (qty > 0)',
            explanation: 'Memastikan jumlah barang yang dibeli minimal 1 unit.',
            whyUsed: 'Mencegah tersimpannya item kasir dengan jumlah 0 atau negatif.',
          },
          {
            code: '  unit_price BIGINT NOT NULL CHECK (unit_price >= 0),',
            syntaxFocus: 'Uang eksak BIGINT + CHECK',
            explanation: 'Menyimpan harga satuan dalam Rupiah bulat (bukan FLOAT).',
            whyUsed: 'Perhitungan perkalian qty * unit_price selalu tepat tanpa selisih pecahan biner.',
          },
          {
            code: '  UNIQUE (transaction_id, product_id)',
            syntaxFocus: 'Composite UNIQUE',
            explanation: 'Melarang kombinasi transaksi dan produk yang sama dicatat ganda dalam satu struk.',
            whyUsed: 'Jika pelanggan membeli 2 bungkus KPI-01, cukup 1 baris dengan qty = 2.',
          },
          {
            code: ');',
            syntaxFocus: 'Penutup definisi tabel',
            explanation: 'Menutup pernyataan DDL tanpa koma berlebih di baris terakhir.',
            whyUsed: 'Menjaga sintaks CREATE TABLE valid di PostgreSQL.',
          },
        ],
      },
      exercises: [
        {
          id: 'f14-m7-ex1',
          title: 'Relasi 1:N: Tambahkan FOREIGN KEY category_id pada products',
          difficulty: 1,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` dengan perintah `CREATE TABLE products (...)` yang terhubung ke tabel induk `categories(id)` dengan 4 kolom:\n1. `id`: `BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY`\n2. `sku`: `TEXT NOT NULL UNIQUE`\n3. `price`: `BIGINT` atau `NUMERIC(12, 2)` (wajib `NOT NULL`, dilarang `FLOAT`/`REAL`/`DOUBLE`)\n4. `category_id`: `BIGINT NOT NULL` yang memiliki `REFERENCES categories(id)` (boleh ditulis langsung di kolom atau sebagai baris `FOREIGN KEY (category_id) REFERENCES categories(id)`).\n\nOutput yang diharapkan: `FK_OK:products->categories`.',
          starterCode: `// TODO: buat CREATE TABLE products dengan FK category_id merujuk categories(id)
const sql = \`

\`;

function cleanSql(s) {
  return s.replace(/--[^\\n]*/g, '').replace(/\\/\\*[\\s\\S]*?\\*\\//g, '').trim().replace(/;+\\s*$/, '').replace(/\\s+/g, ' ');
}

const clean = cleanSql(sql).toLowerCase();
const m = /^create\\s+table\\s+products\\s*\\(([\\s\\S]+)\\)$/.exec(clean);
if (!m) {
  console.log('ERROR: Gunakan format CREATE TABLE products (...);');
} else if (/\\b(float|real|double)\\b/.test(m[1])) {
  console.log('ERROR: Kolom uang price dilarang memakai FLOAT/REAL/DOUBLE');
} else {
  const body = m[1];
  const hasId = /\\bid\\s+(bigint|bigserial)\\b[^,]*primary\\s+key/.test(body);
  const hasSku = /\\bsku\\s+text\\b[^,]*not\\s+null[^,]*unique|\\bsku\\s+text\\b[^,]*unique[^,]*not\\s+null/.test(body);
  const hasPrice = /\\bprice\\s+(bigint|integer|int|numeric\\s*\\(\\s*\\d+\\s*,\\s*\\d+\\s*\\))(?=\\s|$)[^,]*not\\s+null/.test(body);
  const inlineFk = /\\bcategory_id\\s+bigint\\b[^,]*not\\s+null[^,]*references\\s+categories\\s*\\(\\s*id\\s*\\)|\\bcategory_id\\s+bigint\\b[^,]*references\\s+categories\\s*\\(\\s*id\\s*\\)[^,]*not\\s+null/.test(body);
  const tableFk = /\\bcategory_id\\s+bigint\\b[^,]*not\\s+null/.test(body) && /foreign\\s+key\\s*\\(\\s*category_id\\s*\\)\\s*references\\s+categories\\s*\\(\\s*id\\s*\\)/.test(body);
  if (hasId && hasSku && hasPrice && (inlineFk || tableFk)) {
    console.log('FK_OK:products->categories');
  } else {
    console.log('ERROR: Periksa PK id, SKU UNIQUE NOT NULL, price NOT NULL, dan FK category_id REFERENCES categories(id)');
  }
}`,
          expectedOutput: ['FK_OK:products->categories'],
          hints: [
            'Kolom FK ditaruh di tabel sisi banyak (`products`), yaitu `category_id BIGINT NOT NULL REFERENCES categories(id)`.',
            'Penulisan terpisah `FOREIGN KEY (category_id) REFERENCES categories(id)` di bagian bawah `CREATE TABLE` juga diterima.',
          ],
          solution: `const sql = \`
  CREATE TABLE products (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    sku TEXT NOT NULL UNIQUE,
    price BIGINT NOT NULL,
    category_id BIGINT NOT NULL REFERENCES categories(id)
  );
\`;

function cleanSql(s) {
  return s.replace(/--[^\\n]*/g, '').replace(/\\/\\*[\\s\\S]*?\\*\\//g, '').trim().replace(/;+\\s*$/, '').replace(/\\s+/g, ' ');
}

const clean = cleanSql(sql).toLowerCase();
const m = /^create\\s+table\\s+products\\s*\\(([\\s\\S]+)\\)$/.exec(clean);
if (!m) {
  console.log('ERROR: Gunakan format CREATE TABLE products (...);');
} else if (/\\b(float|real|double)\\b/.test(m[1])) {
  console.log('ERROR: Kolom uang price dilarang memakai FLOAT/REAL/DOUBLE');
} else {
  const body = m[1];
  const hasId = /\\bid\\s+(bigint|bigserial)\\b[^,]*primary\\s+key/.test(body);
  const hasSku = /\\bsku\\s+text\\b[^,]*not\\s+null[^,]*unique|\\bsku\\s+text\\b[^,]*unique[^,]*not\\s+null/.test(body);
  const hasPrice = /\\bprice\\s+(bigint|integer|int|numeric\\s*\\(\\s*\\d+\\s*,\\s*\\d+\\s*\\))(?=\\s|$)[^,]*not\\s+null/.test(body);
  const inlineFk = /\\bcategory_id\\s+bigint\\b[^,]*not\\s+null[^,]*references\\s+categories\\s*\\(\\s*id\\s*\\)|\\bcategory_id\\s+bigint\\b[^,]*references\\s+categories\\s*\\(\\s*id\\s*\\)[^,]*not\\s+null/.test(body);
  const tableFk = /\\bcategory_id\\s+bigint\\b[^,]*not\\s+null/.test(body) && /foreign\\s+key\\s*\\(\\s*category_id\\s*\\)\\s*references\\s+categories\\s*\\(\\s*id\\s*\\)/.test(body);
  if (hasId && hasSku && hasPrice && (inlineFk || tableFk)) {
    console.log('FK_OK:products->categories');
  } else {
    console.log('ERROR: Periksa PK id, SKU UNIQUE NOT NULL, price NOT NULL, dan FK category_id REFERENCES categories(id)');
  }
}`,
        },
        {
          id: 'f14-m7-ex2',
          title: 'Tabel Penghubung transaction_items dengan ON DELETE CASCADE & RESTRICT',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Buat tabel penghubung `transaction_items` untuk memecah relasi M:N antara `transactions` dan `products`:\n1. `id`: `BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY`\n2. `transaction_id`: `BIGINT NOT NULL REFERENCES transactions(id) ON DELETE CASCADE`\n3. `product_id`: `BIGINT NOT NULL REFERENCES products(id) ON DELETE RESTRICT`\n4. `qty`: `INTEGER NOT NULL CHECK (qty > 0)`\n5. `unit_price`: `BIGINT` atau `NUMERIC(12, 2)`, wajib `NOT NULL CHECK (unit_price >= 0)` (dilarang `FLOAT`)\n\nOutput yang diharapkan: `JUNCTION_OK:CASCADE+RESTRICT`.',
          starterCode: `// TODO: buat CREATE TABLE transaction_items lengkap dengan ON DELETE CASCADE dan RESTRICT
const sql = \`

\`;

const clean = sql
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/;+\\s*$/, '')
  .replace(/\\s+/g, ' ')
  .toLowerCase();

const m = /^create\\s+table\\s+transaction_items\\s*\\(([\\s\\S]+)\\)$/.exec(clean);
if (!m) {
  console.log('ERROR: Gunakan format CREATE TABLE transaction_items (...);');
} else if (/\\b(float|real|double)\\b/.test(m[1])) {
  console.log('ERROR: unit_price dilarang memakai FLOAT/REAL/DOUBLE');
} else {
  const b = m[1];
  const parts = [];
  let cur = '';
  let depth = 0;
  for (let i = 0; i < b.length; i++) {
    const ch = b[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { if (cur.trim()) parts.push(cur.trim()); cur = ''; }
    else cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  const cols = {};
  const tcons = [];
  for (const part of parts) {
    if (/^(foreign\\s+key|primary\\s+key|unique|check|constraint)\\b/.test(part)) {
      tcons.push(part);
    } else {
      const cm = /^([a-z_][a-z0-9_]*)\\s+([\\s\\S]+)$/.exec(part);
      if (cm) cols[cm[1]] = cm[2];
    }
  }
  const allCons = tcons.join(' ; ');
  const idDef = cols.id || '';
  const txDef = cols.transaction_id || '';
  const prDef = cols.product_id || '';
  const qtyDef = cols.qty || '';
  const priceDef = cols.unit_price || '';
  const okId = /^(bigint|bigserial)\\b/.test(idDef) && /primary\\s+key/.test(idDef);
  const okTx =
    /^bigint\\b/.test(txDef) &&
    /not\\s+null/.test(txDef) &&
    (/references\\s+transactions\\s*\\(\\s*id\\s*\\)\\s+on\\s+delete\\s+cascade/.test(txDef) ||
      /foreign\\s+key\\s*\\(\\s*transaction_id\\s*\\)\\s+references\\s+transactions\\s*\\(\\s*id\\s*\\)\\s+on\\s+delete\\s+cascade/.test(allCons));
  const okPr =
    /^bigint\\b/.test(prDef) &&
    /not\\s+null/.test(prDef) &&
    (/references\\s+products\\s*\\(\\s*id\\s*\\)\\s+on\\s+delete\\s+restrict/.test(prDef) ||
      /foreign\\s+key\\s*\\(\\s*product_id\\s*\\)\\s+references\\s+products\\s*\\(\\s*id\\s*\\)\\s+on\\s+delete\\s+restrict/.test(allCons));
  const okQty =
    /^(integer|int)\\b/.test(qtyDef) &&
    /not\\s+null/.test(qtyDef) &&
    /check\\s*\\(\\s*qty\\s*>\\s*0\\s*\\)/.test(qtyDef);
  const okPrice =
    /^(bigint|numeric\\s*\\(\\s*\\d+\\s*,\\s*\\d+\\s*\\))(?=\\s|$)/.test(priceDef) &&
    /not\\s+null/.test(priceDef) &&
    /check\\s*\\(\\s*unit_price\\s*>=\\s*0\\s*\\)/.test(priceDef);
  if (okId && okTx && okPr && okQty && okPrice) {
    console.log('JUNCTION_OK:CASCADE+RESTRICT');
  } else {
    console.log('ERROR: Periksa kembali ON DELETE CASCADE pada transaction_id, ON DELETE RESTRICT pada product_id, dan kedua CHECK');
  }
}`,
          expectedOutput: ['JUNCTION_OK:CASCADE+RESTRICT'],
          hints: [
            'Gunakan `ON DELETE CASCADE` untuk `transaction_id` agar item ikut terhapus jika header transaksi dihapus.',
            'Gunakan `ON DELETE RESTRICT` untuk `product_id` agar produk yang sudah terjual tidak bisa dihapus permanen.',
          ],
          solution: `const sql = \`
  CREATE TABLE transaction_items (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    transaction_id BIGINT NOT NULL REFERENCES transactions(id) ON DELETE CASCADE,
    product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
    qty INTEGER NOT NULL CHECK (qty > 0),
    unit_price BIGINT NOT NULL CHECK (unit_price >= 0)
  );
\`;

const clean = sql
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/;+\\s*$/, '')
  .replace(/\\s+/g, ' ')
  .toLowerCase();

const m = /^create\\s+table\\s+transaction_items\\s*\\(([\\s\\S]+)\\)$/.exec(clean);
if (!m) {
  console.log('ERROR: Gunakan format CREATE TABLE transaction_items (...);');
} else if (/\\b(float|real|double)\\b/.test(m[1])) {
  console.log('ERROR: unit_price dilarang memakai FLOAT/REAL/DOUBLE');
} else {
  const b = m[1];
  const parts = [];
  let cur = '';
  let depth = 0;
  for (let i = 0; i < b.length; i++) {
    const ch = b[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { if (cur.trim()) parts.push(cur.trim()); cur = ''; }
    else cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  const cols = {};
  const tcons = [];
  for (const part of parts) {
    if (/^(foreign\\s+key|primary\\s+key|unique|check|constraint)\\b/.test(part)) {
      tcons.push(part);
    } else {
      const cm = /^([a-z_][a-z0-9_]*)\\s+([\\s\\S]+)$/.exec(part);
      if (cm) cols[cm[1]] = cm[2];
    }
  }
  const allCons = tcons.join(' ; ');
  const idDef = cols.id || '';
  const txDef = cols.transaction_id || '';
  const prDef = cols.product_id || '';
  const qtyDef = cols.qty || '';
  const priceDef = cols.unit_price || '';
  const okId = /^(bigint|bigserial)\\b/.test(idDef) && /primary\\s+key/.test(idDef);
  const okTx =
    /^bigint\\b/.test(txDef) &&
    /not\\s+null/.test(txDef) &&
    (/references\\s+transactions\\s*\\(\\s*id\\s*\\)\\s+on\\s+delete\\s+cascade/.test(txDef) ||
      /foreign\\s+key\\s*\\(\\s*transaction_id\\s*\\)\\s+references\\s+transactions\\s*\\(\\s*id\\s*\\)\\s+on\\s+delete\\s+cascade/.test(allCons));
  const okPr =
    /^bigint\\b/.test(prDef) &&
    /not\\s+null/.test(prDef) &&
    (/references\\s+products\\s*\\(\\s*id\\s*\\)\\s+on\\s+delete\\s+restrict/.test(prDef) ||
      /foreign\\s+key\\s*\\(\\s*product_id\\s*\\)\\s+references\\s+products\\s*\\(\\s*id\\s*\\)\\s+on\\s+delete\\s+restrict/.test(allCons));
  const okQty =
    /^(integer|int)\\b/.test(qtyDef) &&
    /not\\s+null/.test(qtyDef) &&
    /check\\s*\\(\\s*qty\\s*>\\s*0\\s*\\)/.test(qtyDef);
  const okPrice =
    /^(bigint|numeric\\s*\\(\\s*\\d+\\s*,\\s*\\d+\\s*\\))(?=\\s|$)/.test(priceDef) &&
    /not\\s+null/.test(priceDef) &&
    /check\\s*\\(\\s*unit_price\\s*>=\\s*0\\s*\\)/.test(priceDef);
  if (okId && okTx && okPr && okQty && okPrice) {
    console.log('JUNCTION_OK:CASCADE+RESTRICT');
  } else {
    console.log('ERROR: Periksa kembali ON DELETE CASCADE pada transaction_id, ON DELETE RESTRICT pada product_id, dan kedua CHECK');
  }
}`,
        },
        {
          id: 'f14-m7-ex3',
          title: 'Composite UNIQUE: Cegah Produk Kembar di Satu Struk',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Runner akan menguji definisi `CREATE TABLE transaction_items (...)` kamu dengan 4 baris simulasi:\n- Baris 1: transaksi 1 + produk 1 (`KPI-01`) -> wajib `DITERIMA`\n- Baris 2: transaksi 99 (tidak ada!) + produk 1 -> wajib `DITOLAK_FK`\n- Baris 3: transaksi 1 + produk 999 (tidak ada!) -> wajib `DITOLAK_FK`\n- Baris 4: transaksi 1 + produk 1 lagi (duplikat!) -> wajib `DITOLAK_UNIQUE`\n\nTambahkan `UNIQUE (transaction_id, product_id)` di akhir definisi tabel (urutan `(product_id, transaction_id)` juga diterima).\nOutput yang diharapkan per baris:\n`R1:DITERIMA`, `R2:DITOLAK_FK`, `R3:DITOLAK_FK`, `R4:DITOLAK_UNIQUE`.',
          starterCode: `const validTxIds = new Set([1, 2]);
const validProductIds = new Set([1, 2, 3, 4]); // 1=KPI-01, 2=TEH-01, 3=ROT-01, 4=SUS-01

// TODO: lengkapi FK dan UNIQUE (transaction_id, product_id) pada tabel transaction_items
const sql = \`
  CREATE TABLE transaction_items (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    transaction_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    qty INTEGER NOT NULL CHECK (qty > 0),
    unit_price BIGINT NOT NULL CHECK (unit_price >= 0)
  );
\`;

const clean = sql.replace(/--[^\\n]*/g, '').replace(/\\/\\*[\\s\\S]*?\\*\\//g, '').trim().replace(/;+\\s*$/, '').replace(/\\s+/g, ' ').toLowerCase();
const tblMatch = /^create\\s+table\\s+transaction_items\\s*\\(([\\s\\S]+)\\)$/.exec(clean);
const body = tblMatch ? tblMatch[1] : '';
const hasCoreCols =
  tblMatch !== null &&
  /\\bid\\s+/.test(body) &&
  /\\btransaction_id\\s+/.test(body) &&
  /\\bproduct_id\\s+/.test(body) &&
  /\\bqty\\s+/.test(body) &&
  /\\bunit_price\\s+/.test(body);
if (!hasCoreCols) {
  console.log('ERROR: Gunakan definisi utuh CREATE TABLE transaction_items (...) dengan kolom id, transaction_id, product_id, qty, unit_price');
} else {
  const enforceTxFk = /references\\s+transactions\\s*\\(\\s*id\\s*\\)/.test(body);
  const enforcePrFk = /references\\s+products\\s*\\(\\s*id\\s*\\)/.test(body);
  const enforcePairUnique =
    /unique\\s*\\(\\s*transaction_id\\s*,\\s*product_id\\s*\\)/.test(body) ||
    /unique\\s*\\(\\s*product_id\\s*,\\s*transaction_id\\s*\\)/.test(body);

  const testRows = [
    { id: 'R1', tx: 1, pr: 1, qty: 2 },
    { id: 'R2', tx: 99, pr: 1, qty: 1 },
    { id: 'R3', tx: 1, pr: 999, qty: 1 },
    { id: 'R4', tx: 1, pr: 1, qty: 1 },
  ];

  const seen = new Set();
  for (const r of testRows) {
    if (enforceTxFk && !validTxIds.has(r.tx)) {
      console.log(r.id + ':DITOLAK_FK');
    } else if (enforcePrFk && !validProductIds.has(r.pr)) {
      console.log(r.id + ':DITOLAK_FK');
    } else if (enforcePairUnique && seen.has(r.tx + ':' + r.pr)) {
      console.log(r.id + ':DITOLAK_UNIQUE');
    } else {
      seen.add(r.tx + ':' + r.pr);
      console.log(r.id + ':DITERIMA');
    }
  }
}`,
          expectedOutput: [
            'R1:DITERIMA',
            'R2:DITOLAK_FK',
            'R3:DITOLAK_FK',
            'R4:DITOLAK_UNIQUE',
          ],
          hints: [
            'Pasang `REFERENCES transactions(id)` pada `transaction_id` dan `REFERENCES products(id)` pada `product_id`.',
            'Tambahkan koma setelah `unit_price`, lalu tulis baris terakhir: `UNIQUE (transaction_id, product_id)`.',
          ],
          solution: `const validTxIds = new Set([1, 2]);
const validProductIds = new Set([1, 2, 3, 4]); // 1=KPI-01, 2=TEH-01, 3=ROT-01, 4=SUS-01

const sql = \`
  CREATE TABLE transaction_items (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    transaction_id BIGINT NOT NULL REFERENCES transactions(id) ON DELETE CASCADE,
    product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
    qty INTEGER NOT NULL CHECK (qty > 0),
    unit_price BIGINT NOT NULL CHECK (unit_price >= 0),
    UNIQUE (transaction_id, product_id)
  );
\`;

const clean = sql.replace(/--[^\\n]*/g, '').replace(/\\/\\*[\\s\\S]*?\\*\\//g, '').trim().replace(/;+\\s*$/, '').replace(/\\s+/g, ' ').toLowerCase();
const tblMatch = /^create\\s+table\\s+transaction_items\\s*\\(([\\s\\S]+)\\)$/.exec(clean);
const body = tblMatch ? tblMatch[1] : '';
const hasCoreCols =
  tblMatch !== null &&
  /\\bid\\s+/.test(body) &&
  /\\btransaction_id\\s+/.test(body) &&
  /\\bproduct_id\\s+/.test(body) &&
  /\\bqty\\s+/.test(body) &&
  /\\bunit_price\\s+/.test(body);
if (!hasCoreCols) {
  console.log('ERROR: Gunakan definisi utuh CREATE TABLE transaction_items (...) dengan kolom id, transaction_id, product_id, qty, unit_price');
} else {
  const enforceTxFk = /references\\s+transactions\\s*\\(\\s*id\\s*\\)/.test(body);
  const enforcePrFk = /references\\s+products\\s*\\(\\s*id\\s*\\)/.test(body);
  const enforcePairUnique =
    /unique\\s*\\(\\s*transaction_id\\s*,\\s*product_id\\s*\\)/.test(body) ||
    /unique\\s*\\(\\s*product_id\\s*,\\s*transaction_id\\s*\\)/.test(body);

  const testRows = [
    { id: 'R1', tx: 1, pr: 1, qty: 2 },
    { id: 'R2', tx: 99, pr: 1, qty: 1 },
    { id: 'R3', tx: 1, pr: 999, qty: 1 },
    { id: 'R4', tx: 1, pr: 1, qty: 1 },
  ];

  const seen = new Set();
  for (const r of testRows) {
    if (enforceTxFk && !validTxIds.has(r.tx)) {
      console.log(r.id + ':DITOLAK_FK');
    } else if (enforcePrFk && !validProductIds.has(r.pr)) {
      console.log(r.id + ':DITOLAK_FK');
    } else if (enforcePairUnique && seen.has(r.tx + ':' + r.pr)) {
      console.log(r.id + ':DITOLAK_UNIQUE');
    } else {
      seen.add(r.tx + ':' + r.pr);
      console.log(r.id + ':DITERIMA');
    }
  }
}`,
        },
        {
          id: 'f14-m7-ex4',
          title: 'Tabel transactions & Pemetaan Kardinalitas ERD TokoKarsa',
          difficulty: 3,
          language: 'javascript',
          instruction:
            'Ada 2 tugas:\n1. Isi `sql` dengan `CREATE TABLE transactions (...)` berisi 5 kolom:\n   - `id`: `BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY`\n   - `invoice_number`: `TEXT NOT NULL UNIQUE`\n   - `cashier_name`: `TEXT NOT NULL`\n   - `total_amount`: `BIGINT` atau `NUMERIC(12, 2)`, wajib `NOT NULL CHECK (total_amount >= 0)` (dilarang `FLOAT`)\n   - `created_at`: `TIMESTAMPTZ NOT NULL DEFAULT NOW()`\n2. Isi `erdMap` dengan kardinalitas yang tepat (`\'1:N\'` atau `\'M:N\'`) serta nama tabel penghubung:\n   - `categories_to_products`\n   - `transactions_to_products`\n   - `transactions_to_items`\n   - `junction_table`\n\nOutput yang diharapkan:\n`TX_OK:transactions` dan `ERD_OK:1:N|M:N|1:N|transaction_items`.',
          starterCode: `// TODO 1: tulis CREATE TABLE transactions
const sql = \`

\`;

// TODO 2: isi peta kardinalitas ERD TokoKarsa
const erdMap = {
  categories_to_products: '',
  transactions_to_products: '',
  transactions_to_items: '',
  junction_table: '',
};

const clean = sql
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/;+\\s*$/, '')
  .replace(/\\s+/g, ' ')
  .toLowerCase();

const m = /^create\\s+table\\s+transactions\\s*\\(([\\s\\S]+)\\)$/.exec(clean);
if (!m) {
  console.log('ERROR: Buat CREATE TABLE transactions (...);');
} else if (/\\b(float|real|double)\\b/.test(m[1])) {
  console.log('ERROR: total_amount dilarang memakai FLOAT/REAL/DOUBLE');
} else {
  const b = m[1];
  const parts = [];
  let cur = '';
  let depth = 0;
  for (let i = 0; i < b.length; i++) {
    const ch = b[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { if (cur.trim()) parts.push(cur.trim()); cur = ''; }
    else cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  const cols = {};
  for (const part of parts) {
    if (!/^(foreign\\s+key|primary\\s+key|unique|check|constraint)\\b/.test(part)) {
      const cm = /^([a-z_][a-z0-9_]*)\\s+([\\s\\S]+)$/.exec(part);
      if (cm) cols[cm[1]] = cm[2];
    }
  }
  const idDef = cols.id || '';
  const invDef = cols.invoice_number || '';
  const cashDef = cols.cashier_name || '';
  const totalDef = cols.total_amount || '';
  const createdDef = cols.created_at || '';
  const txOk =
    /^(bigint|bigserial)\\b/.test(idDef) && /primary\\s+key/.test(idDef) &&
    /^text\\b/.test(invDef) && /not\\s+null/.test(invDef) && /\\bunique\\b/.test(invDef) &&
    /^text\\b/.test(cashDef) && /not\\s+null/.test(cashDef) &&
    /^(bigint|numeric\\s*\\(\\s*\\d+\\s*,\\s*\\d+\\s*\\))(?=\\s|$)/.test(totalDef) && /not\\s+null/.test(totalDef) && /check\\s*\\(\\s*total_amount\\s*>=\\s*0\\s*\\)/.test(totalDef) &&
    /^(timestamptz|timestamp\\s+with\\s+time\\s+zone)\\b/.test(createdDef) && /not\\s+null/.test(createdDef) && /default\\s+(now\\s*\\(\\s*\\)|current_timestamp)(?=\\s|$)/.test(createdDef);
  console.log(txOk ? 'TX_OK:transactions' : 'ERROR: Periksa kembali 5 kolom tabel transactions');
}

const vals = [
  erdMap.categories_to_products.trim().toUpperCase(),
  erdMap.transactions_to_products.trim().toUpperCase(),
  erdMap.transactions_to_items.trim().toUpperCase(),
  erdMap.junction_table.trim().toLowerCase(),
];
if (vals.join('|') === '1:N|M:N|1:N|transaction_items') {
  console.log('ERD_OK:' + vals.join('|'));
} else {
  console.log('ERROR: Periksa nilai erdMap (gunakan 1:N, M:N, dan nama tabel penghubung)');
}`,
          expectedOutput: [
            'TX_OK:transactions',
            'ERD_OK:1:N|M:N|1:N|transaction_items',
          ],
          hints: [
            'Satu kategori memiliki banyak produk (`1:N`), satu transaksi memuat banyak item (`1:N`), dan transaksi dengan produk terhubung `M:N`.',
            'Nama tabel penghubung yang dipakai di seluruh Fase 14 adalah `transaction_items`.',
          ],
          solution: `const sql = \`
  CREATE TABLE transactions (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    invoice_number TEXT NOT NULL UNIQUE,
    cashier_name TEXT NOT NULL,
    total_amount BIGINT NOT NULL CHECK (total_amount >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );
\`;

const erdMap = {
  categories_to_products: '1:N',
  transactions_to_products: 'M:N',
  transactions_to_items: '1:N',
  junction_table: 'transaction_items',
};

const clean = sql
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/;+\\s*$/, '')
  .replace(/\\s+/g, ' ')
  .toLowerCase();

const m = /^create\\s+table\\s+transactions\\s*\\(([\\s\\S]+)\\)$/.exec(clean);
if (!m) {
  console.log('ERROR: Buat CREATE TABLE transactions (...);');
} else if (/\\b(float|real|double)\\b/.test(m[1])) {
  console.log('ERROR: total_amount dilarang memakai FLOAT/REAL/DOUBLE');
} else {
  const b = m[1];
  const parts = [];
  let cur = '';
  let depth = 0;
  for (let i = 0; i < b.length; i++) {
    const ch = b[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { if (cur.trim()) parts.push(cur.trim()); cur = ''; }
    else cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  const cols = {};
  for (const part of parts) {
    if (!/^(foreign\\s+key|primary\\s+key|unique|check|constraint)\\b/.test(part)) {
      const cm = /^([a-z_][a-z0-9_]*)\\s+([\\s\\S]+)$/.exec(part);
      if (cm) cols[cm[1]] = cm[2];
    }
  }
  const idDef = cols.id || '';
  const invDef = cols.invoice_number || '';
  const cashDef = cols.cashier_name || '';
  const totalDef = cols.total_amount || '';
  const createdDef = cols.created_at || '';
  const txOk =
    /^(bigint|bigserial)\\b/.test(idDef) && /primary\\s+key/.test(idDef) &&
    /^text\\b/.test(invDef) && /not\\s+null/.test(invDef) && /\\bunique\\b/.test(invDef) &&
    /^text\\b/.test(cashDef) && /not\\s+null/.test(cashDef) &&
    /^(bigint|numeric\\s*\\(\\s*\\d+\\s*,\\s*\\d+\\s*\\))(?=\\s|$)/.test(totalDef) && /not\\s+null/.test(totalDef) && /check\\s*\\(\\s*total_amount\\s*>=\\s*0\\s*\\)/.test(totalDef) &&
    /^(timestamptz|timestamp\\s+with\\s+time\\s+zone)\\b/.test(createdDef) && /not\\s+null/.test(createdDef) && /default\\s+(now\\s*\\(\\s*\\)|current_timestamp)(?=\\s|$)/.test(createdDef);
  console.log(txOk ? 'TX_OK:transactions' : 'ERROR: Periksa kembali 5 kolom tabel transactions');
}

const vals = [
  erdMap.categories_to_products.trim().toUpperCase(),
  erdMap.transactions_to_products.trim().toUpperCase(),
  erdMap.transactions_to_items.trim().toUpperCase(),
  erdMap.junction_table.trim().toLowerCase(),
];
if (vals.join('|') === '1:N|M:N|1:N|transaction_items') {
  console.log('ERD_OK:' + vals.join('|'));
} else {
  console.log('ERROR: Periksa nilai erdMap (gunakan 1:N, M:N, dan nama tabel penghubung)');
}`,
        },
      ],
      pitfalls: [
        {
          title: 'Menaruh FOREIGN KEY di sisi tabel yang salah pada relasi 1:N',
          mistake: 'Menambahkan kolom product_id di tabel categories sehingga satu kategori hanya bisa menyimpan satu produk.',
          industryFix: 'Pada relasi 1:N, kunci FK (category_id) selalu diletakkan pada tabel sisi banyak (products).',
        },
        {
          title: 'Memakai ON DELETE CASCADE pada product_id di transaction_items',
          mistake: 'Menghapus satu produk dari katalog ikut menghapus seluruh baris rincian struk penjualan masa lalu.',
          industryFix: 'Gunakan ON DELETE RESTRICT pada product_id dan utamakan soft delete (deleted_at) untuk mengarsipkan produk.',
        },
      ],
    },
    {
      id: 'f14-m8',
      code: '14.8',
      title: 'JOIN: INNER JOIN, LEFT JOIN & Latihan Laporan Penjualan TokoKarsa',
      summary:
        'Setelah ini kamu bisa menggabungkan 2 sampai 3 tabel memakai INNER JOIN dan LEFT JOIN (dengan alias tabel dan COALESCE), menemukan produk yang belum laku sama sekali, serta menyusun laporan penjualan TokoKarsa tanpa jebakan filter WHERE.',
      estimatedMinutes: 50,
      paragraphs: [
        'Pada 14.7 kita memecah data TokoKarsa ke tabel terpisah: categories, products, transactions, dan transaction_items. Lalu bagaimana cara menampilkan nama produk sekaligus nama kategorinya, atau mencetak struk lengkap berisi nomor faktur dan nama barang? Caranya adalah menggabungkan tabel kembali saat membaca data memakai perintah JOIN.',
        'Agar query gabungan ringkas dan tidak membingungkan ketika dua tabel sama-sama punya kolom id atau name, beri alias pendek pada setiap tabel: products p, categories c, transactions t, dan transaction_items ti. Lalu tulis syarat penghubung di belakang kata kunci ON, misalnya ON c.id = p.category_id.',
        'Dua jenis JOIN yang paling sering dipakai sehari-hari adalah INNER JOIN dan LEFT JOIN. INNER JOIN hanya mengembalikan baris yang punya pasangan cocok di KEDUA tabel—cocok untuk mencetak rincian struk atau menampilkan produk yang sudah pernah terjual. Sebaliknya, LEFT JOIN mempertahankan SELURUH baris dari tabel kiri meskipun tidak punya pasangan di tabel kanan (kolom dari tabel kanan bernilai NULL). Jika pemilik toko bertanya "Produk mana yang belum laku sama sekali?", kamu WAJIB memakai LEFT JOIN dari products ke transaction_items lalu menyaring WHERE ti.id IS NULL.',
        'Saat menggabungkan LEFT JOIN dengan fungsi agregasi seperti SUM(ti.qty) untuk laporan seluruh produk, barang yang belum terjual akan menghasilkan NULL. Bungkus dengan COALESCE(SUM(ti.qty), 0) agar NULL berubah rapi menjadi angka 0! Hati-hati juga dengan jebakan klasik LEFT JOIN: jangan menaruh syarat filter milik tabel kanan (misalnya t.payment_method = \'QRIS\') di dalam klausa WHERE—baris NULL dari tabel kanan akan ikut terbuang sehingga LEFT JOIN diam-diam berubah menjadi INNER JOIN. Taruh syarat tabel kanan di dalam klausa ON.',
        'Coba sendiri: kerjakan 4 latihan laporan penjualan nyata di bawah ini—mulai dari INNER JOIN 2 tabel, rincian struk 3 tabel, mencari produk belum laku dengan LEFT JOIN + IS NULL, hingga laporan omzet seluruh katalog dengan LEFT JOIN + COALESCE.',
      ],
      analogy:
        'Bayangkan dua daftar kertas di meja kasir: daftar rak produk (kiri) dan buku penjualan (kanan). INNER JOIN hanya menyalin barang yang tertulis di kedua kertas. LEFT JOIN menyalin seluruh barang dari daftar rak meskipun belum pernah terjual—kolom terjualnya dibiarkan kosong (NULL), lalu COALESCE mengisinya dengan angka 0 agar laporan terlihat bersih.',
      bullets: [
        'Gunakan alias tabel pendek (p, c, t, ti) agar penulisan kolom pada JOIN ringkas dan bebas error "column reference is ambiguous".',
        'INNER JOIN hanya mengembalikan baris yang cocok di kedua tabel; LEFT JOIN menjaga seluruh baris tabel kiri.',
        'Untuk mencari data tanpa pasangan (produk belum laku), pakai LEFT JOIN lalu filter WHERE ti.id IS NULL (bukan = NULL).',
        'Gunakan COALESCE(SUM(ti.qty), 0) agar produk dengan 0 penjualan tampil sebagai 0, bukan NULL.',
        'Jangan menaruh filter tabel kanan LEFT JOIN di klausa WHERE karena akan membuang baris NULL; pindahkan syarat tersebut ke klausa ON.',
      ],
      table: {
        caption: 'Ringkasan INNER JOIN, LEFT JOIN & COALESCE untuk TokoKarsa',
        headers: ['Pola SQL', 'Hasil yang Dikembalikan', 'Contoh Kasus Laporan'],
        rows: [
          ['INNER JOIN', 'Hanya baris yang cocok di kedua tabel', 'Mencetak rincian barang dari struk yang sudah terjadi'],
          ['LEFT JOIN', 'Semua baris tabel kiri + pasangan kanan (NULL jika kosong)', 'Menampilkan semua produk termasuk yang belum terjual'],
          ['LEFT JOIN + IS NULL', 'Baris tabel kiri yang tidak punya pasangan di kanan', 'Mencari produk stok mengendap (0 penjualan)'],
          ['COALESCE(nilai, 0)', 'Mengganti NULL hasil LEFT JOIN menjadi angka 0', 'Menampilkan total terjual 0 & omzet 0 dengan rapi'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Laporan Omzet Seluruh Produk dengan LEFT JOIN & COALESCE',
        language: 'sql',
        caption: 'Menggabungkan katalog products dan rincian transaction_items tanpa menghilangkan produk yang belum laku.',
        lines: [
          {
            code: 'SELECT p.sku, p.name,',
            syntaxFocus: 'Alias tabel (p) pada kolom',
            explanation: 'Mengambil kode SKU dan nama produk dari tabel products yang diberi alias p.',
            whyUsed: 'Mencegah ambiguitas ketika lebih dari satu tabel memiliki kolom bernama name atau id.',
          },
          {
            code: '       COALESCE(SUM(ti.qty), 0) AS total_qty,',
            syntaxFocus: 'COALESCE(SUM(...), 0)',
            explanation: 'Menjumlahkan kuantitas terjual, lalu mengubah hasil NULL menjadi 0 untuk produk yang belum laku.',
            whyUsed: 'Angka 0 jauh lebih jelas daripada sel kosong (NULL) di laporan pemilik toko.',
          },
          {
            code: '       COALESCE(SUM(ti.qty * ti.unit_price), 0) AS total_revenue',
            syntaxFocus: 'Omzet dari snapshot unit_price',
            explanation: 'Menghitung total omzet berdasarkan harga saat transaksi (ti.unit_price), bukan harga master p.price.',
            whyUsed: 'Menjaga laporan keuangan tetap akurat walau harga katalog berubah.',
          },
          {
            code: 'FROM products p',
            syntaxFocus: 'Tabel utama di sisi kiri',
            explanation: 'Menjadikan daftar seluruh produk sebagai tabel kiri.',
            whyUsed: 'Semua baris dari tabel kiri akan tetap tampil berkat LEFT JOIN.',
          },
          {
            code: 'LEFT JOIN transaction_items ti ON ti.product_id = p.id',
            syntaxFocus: 'LEFT JOIN ... ON ...',
            explanation: 'Memasangkan tiap produk dengan baris penjualannya; produk tanpa penjualan tetap hadir dengan nilai NULL di sisi ti.',
            whyUsed: 'Jika memakai INNER JOIN, produk yang belum laku akan hilang dari laporan.',
          },
          {
            code: 'GROUP BY p.id, p.sku, p.name',
            syntaxFocus: 'GROUP BY kolom produk',
            explanation: 'Mengelompokkan baris berdasarkan produk sebelum dihitung oleh SUM().',
            whyUsed: 'Semua kolom non-agregat di SELECT wajib terdaftar di GROUP BY.',
          },
          {
            code: 'ORDER BY total_revenue DESC, p.sku ASC;',
            syntaxFocus: 'Pengurutan multi-kolom',
            explanation: 'Mengurutkan dari omzet tertinggi ke terendah; bila seri (sama-sama 0), urutkan abjad SKU.',
            whyUsed: 'Memberikan urutan laporan yang konsisten setiap kali dijalankan.',
          },
        ],
      },
      exercises: [
        {
          id: 'f14-m8-ex1',
          title: 'INNER JOIN 2 Tabel: Produk & Nama Kategori',
          difficulty: 1,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` dengan query SQL untuk menggabungkan tabel `products` (alias `p`) dan `categories` (alias `c`) memakai `INNER JOIN` (atau `JOIN`) dengan kondisi `ON c.id = p.category_id`.\n- Tampilkan 3 kolom berurutan: `p.sku`, `p.name`, `c.name` (alias `AS ...` boleh ditambahkan).\n- Urutkan berdasarkan `ORDER BY p.sku ASC`.\n\nOutput yang diharapkan per baris: `<sku>|<nama_produk>|<nama_kategori>`.',
          starterCode: `const categories = [
  { id: 1, name: 'Minuman' },
  { id: 2, name: 'Makanan' },
];
const products = [
  { id: 1, sku: 'KPI-01', name: 'Kopi Arabika 250g', category_id: 1 },
  { id: 2, sku: 'TEH-01', name: 'Teh Hijau 100g', category_id: 1 },
  { id: 3, sku: 'ROT-01', name: 'Roti Gandum', category_id: 2 },
  { id: 4, sku: 'SUS-01', name: 'Susu Oat 1L', category_id: 1 },
];

// TODO: gabungkan products p dengan categories c memakai INNER JOIN
const sql = \`

\`;

const clean = sql
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/;+\\s*$/, '')
  .replace(/\\s+/g, ' ');

const m = /^select\\s+(.+?)\\s+from\\s+products\\s+(?:as\\s+)?p\\s+(?:inner\\s+)?join\\s+categories\\s+(?:as\\s+)?c\\s+on\\s+(.+?)\\s+order\\s+by\\s+p\\.sku(?:\\s+(asc|desc))?$/i.exec(clean);
if (!m) {
  console.log('ERROR: Gunakan SELECT p.sku, p.name, c.name FROM products p INNER JOIN categories c ON c.id = p.category_id ORDER BY p.sku ASC;');
} else {
  const cols = m[1].split(',').map((s) => {
    const t = s.trim();
    const exp = /^([\\s\\S]+?)\\s+as\\s+[a-z_][a-z0-9_]*$/i.exec(t);
    if (exp) return exp[1].trim().toLowerCase();
    const imp = /^([\\s\\S]*?[a-z0-9_)])\\s+([a-z_][a-z0-9_]*)$/i.exec(t);
    if (imp && !/^(as|and|or|from|where|on|in|is|not|null)$/i.test(imp[2])) return imp[1].trim().toLowerCase();
    return t.toLowerCase();
  });
  const onClean = m[2].replace(/\\s+/g, '').toLowerCase();
  if (cols.join(',') !== 'p.sku,p.name,c.name') {
    console.log('ERROR: Kolom berurutan harus p.sku, p.name, c.name');
  } else if (onClean !== 'c.id=p.category_id' && onClean !== 'p.category_id=c.id') {
    console.log('ERROR: Syarat ON harus mencocokkan c.id = p.category_id');
  } else {
    const dir = (m[3] || 'asc').toLowerCase();
    const joined = [];
    for (const p of products) {
      const cat = categories.find((c) => c.id === p.category_id);
      if (cat) joined.push({ sku: p.sku, pname: p.name, cname: cat.name });
    }
    joined.sort((a, b) => (dir === 'desc' ? b.sku.localeCompare(a.sku) : a.sku.localeCompare(b.sku)));
    for (const row of joined) console.log(row.sku + '|' + row.pname + '|' + row.cname);
  }
}`,
          expectedOutput: [
            'KPI-01|Kopi Arabika 250g|Minuman',
            'ROT-01|Roti Gandum|Makanan',
            'SUS-01|Susu Oat 1L|Minuman',
            'TEH-01|Teh Hijau 100g|Minuman',
          ],
          hints: [
            'Gunakan pola: `FROM products p INNER JOIN categories c ON c.id = p.category_id`.',
            'Tulis `p.name` dan `c.name` dengan alias tabel agar nama produk tidak tertukar dengan nama kategori.',
          ],
          solution: `const categories = [
  { id: 1, name: 'Minuman' },
  { id: 2, name: 'Makanan' },
];
const products = [
  { id: 1, sku: 'KPI-01', name: 'Kopi Arabika 250g', category_id: 1 },
  { id: 2, sku: 'TEH-01', name: 'Teh Hijau 100g', category_id: 1 },
  { id: 3, sku: 'ROT-01', name: 'Roti Gandum', category_id: 2 },
  { id: 4, sku: 'SUS-01', name: 'Susu Oat 1L', category_id: 1 },
];

const sql = \`
  SELECT p.sku, p.name, c.name AS category_name
  FROM products p
  INNER JOIN categories c ON c.id = p.category_id
  ORDER BY p.sku ASC;
\`;

const clean = sql
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/;+\\s*$/, '')
  .replace(/\\s+/g, ' ');

const m = /^select\\s+(.+?)\\s+from\\s+products\\s+(?:as\\s+)?p\\s+(?:inner\\s+)?join\\s+categories\\s+(?:as\\s+)?c\\s+on\\s+(.+?)\\s+order\\s+by\\s+p\\.sku(?:\\s+(asc|desc))?$/i.exec(clean);
if (!m) {
  console.log('ERROR: Gunakan SELECT p.sku, p.name, c.name FROM products p INNER JOIN categories c ON c.id = p.category_id ORDER BY p.sku ASC;');
} else {
  const cols = m[1].split(',').map((s) => {
    const t = s.trim();
    const exp = /^([\\s\\S]+?)\\s+as\\s+[a-z_][a-z0-9_]*$/i.exec(t);
    if (exp) return exp[1].trim().toLowerCase();
    const imp = /^([\\s\\S]*?[a-z0-9_)])\\s+([a-z_][a-z0-9_]*)$/i.exec(t);
    if (imp && !/^(as|and|or|from|where|on|in|is|not|null)$/i.test(imp[2])) return imp[1].trim().toLowerCase();
    return t.toLowerCase();
  });
  const onClean = m[2].replace(/\\s+/g, '').toLowerCase();
  if (cols.join(',') !== 'p.sku,p.name,c.name') {
    console.log('ERROR: Kolom berurutan harus p.sku, p.name, c.name');
  } else if (onClean !== 'c.id=p.category_id' && onClean !== 'p.category_id=c.id') {
    console.log('ERROR: Syarat ON harus mencocokkan c.id = p.category_id');
  } else {
    const dir = (m[3] || 'asc').toLowerCase();
    const joined = [];
    for (const p of products) {
      const cat = categories.find((c) => c.id === p.category_id);
      if (cat) joined.push({ sku: p.sku, pname: p.name, cname: cat.name });
    }
    joined.sort((a, b) => (dir === 'desc' ? b.sku.localeCompare(a.sku) : a.sku.localeCompare(b.sku)));
    for (const row of joined) console.log(row.sku + '|' + row.pname + '|' + row.cname);
  }
}`,
        },
        {
          id: 'f14-m8-ex2',
          title: 'INNER JOIN 3 Tabel: Cetak Rincian Struk INV-001',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Gabungkan 3 tabel: `transactions t`, `transaction_items ti`, dan `products p` untuk mencetak rincian struk `\'INV-001\'`.\n- Tampilkan 4 kolom berurutan: `t.invoice_number`, `p.sku`, `ti.qty`, `ti.qty * ti.unit_price` (alias `AS subtotal` opsional).\n- Wajib memakai `ti.unit_price` (harga saat transaksi), bukan `p.price`!\n- Saring dengan `WHERE t.invoice_number = \'INV-001\'`.\n- Urutkan dengan `ORDER BY p.sku ASC`.\n\nOutput yang diharapkan per baris: `<invoice_number>|<sku>|<qty>|<subtotal>`.',
          starterCode: `const transactions = [
  { id: 1, invoice_number: 'INV-001' },
  { id: 2, invoice_number: 'INV-002' },
];
const products = [
  { id: 1, sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 50000 }, // harga baru!
  { id: 2, sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000 },
  { id: 3, sku: 'ROT-01', name: 'Roti Gandum', price: 18000 },
];
const items = [
  { transaction_id: 1, product_id: 1, qty: 2, unit_price: 45000 },
  { transaction_id: 1, product_id: 3, qty: 1, unit_price: 18000 },
  { transaction_id: 2, product_id: 2, qty: 3, unit_price: 22000 },
];

// TODO: INNER JOIN transactions t, transaction_items ti, products p untuk INV-001
const sql = \`

\`;

const clean = sql
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/;+\\s*$/, '')
  .replace(/\\s+/g, ' ');

const m = /^select\\s+(.+?)\\s+from\\s+transactions\\s+(?:as\\s+)?t\\s+(?:inner\\s+)?join\\s+transaction_items\\s+(?:as\\s+)?ti\\s+on\\s+(.+?)\\s+(?:inner\\s+)?join\\s+products\\s+(?:as\\s+)?p\\s+on\\s+(.+?)\\s+where\\s+(.+?)\\s+order\\s+by\\s+p\\.sku(?:\\s+(asc|desc))?$/i.exec(clean);
if (!m) {
  console.log('ERROR: Gunakan FROM transactions t INNER JOIN transaction_items ti ON ... INNER JOIN products p ON ... WHERE t.invoice_number = \\'INV-001\\' ORDER BY p.sku ASC;');
} else if (/p\\.price/i.test(m[1])) {
  console.log('ERROR: Gunakan ti.unit_price (snapshot harga transaksi), bukan p.price!');
} else {
  const cols = m[1].split(',').map((s) => {
    const t = s.trim();
    const exp = /^([\\s\\S]+?)\\s+as\\s+[a-z_][a-z0-9_]*$/i.exec(t);
    if (exp) return exp[1].replace(/\\s+/g, '').toLowerCase();
    const imp = /^([\\s\\S]*?[a-z0-9_)])\\s+([a-z_][a-z0-9_]*)$/i.exec(t);
    if (imp && !/^(as|and|or|from|where|on|in|is|not|null)$/i.test(imp[2])) return imp[1].replace(/\\s+/g, '').toLowerCase();
    return t.replace(/\\s+/g, '').toLowerCase();
  });
  const on1 = m[2].replace(/\\s+/g, '').toLowerCase();
  const on2 = m[3].replace(/\\s+/g, '').toLowerCase();
  const on1Ok = on1 === 'ti.transaction_id=t.id' || on1 === 't.id=ti.transaction_id';
  const on2Ok = on2 === 'p.id=ti.product_id' || on2 === 'ti.product_id=p.id';
  const wm = /^t\\.invoice_number\\s*=\\s*'([^']+)'$/i.exec(m[4].trim());
  const subOk = cols[3] === 'ti.qty*ti.unit_price' || cols[3] === 'ti.unit_price*ti.qty';
  if (cols.length !== 4 || cols[0] !== 't.invoice_number' || cols[1] !== 'p.sku' || cols[2] !== 'ti.qty' || !subOk) {
    console.log('ERROR: Pastikan 4 kolom: t.invoice_number, p.sku, ti.qty, ti.qty * ti.unit_price');
  } else if (!on1Ok || !on2Ok) {
    console.log('ERROR: Periksa kembali kondisi ON untuk ti.transaction_id = t.id dan p.id = ti.product_id');
  } else if (!wm) {
    console.log('ERROR: Filter WHERE harus t.invoice_number = \\'INV-001\\'');
  } else {
    const out = [];
    for (const ti of items) {
      const t = transactions.find((x) => x.id === ti.transaction_id);
      const p = products.find((x) => x.id === ti.product_id);
      if (t && p && t.invoice_number === wm[1]) {
        out.push({ inv: t.invoice_number, sku: p.sku, qty: ti.qty, sub: ti.qty * ti.unit_price });
      }
    }
    const dir = (m[5] || 'asc').toLowerCase();
    out.sort((a, b) => (dir === 'desc' ? b.sku.localeCompare(a.sku) : a.sku.localeCompare(b.sku)));
    for (const r of out) console.log(r.inv + '|' + r.sku + '|' + r.qty + '|' + r.sub);
  }
}`,
          expectedOutput: [
            'INV-001|KPI-01|2|90000',
            'INV-001|ROT-01|1|18000',
          ],
          hints: [
            'Sambungkan `transactions t` → `transaction_items ti` lewat `ti.transaction_id = t.id`, lalu ke `products p` lewat `p.id = ti.product_id`.',
            'Hitung subtotal memakai `ti.qty * ti.unit_price` agar KPI-01 tetap dihitung seharga `45000`.',
          ],
          solution: `const transactions = [
  { id: 1, invoice_number: 'INV-001' },
  { id: 2, invoice_number: 'INV-002' },
];
const products = [
  { id: 1, sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 50000 },
  { id: 2, sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000 },
  { id: 3, sku: 'ROT-01', name: 'Roti Gandum', price: 18000 },
];
const items = [
  { transaction_id: 1, product_id: 1, qty: 2, unit_price: 45000 },
  { transaction_id: 1, product_id: 3, qty: 1, unit_price: 18000 },
  { transaction_id: 2, product_id: 2, qty: 3, unit_price: 22000 },
];

const sql = \`
  SELECT t.invoice_number, p.sku, ti.qty, ti.qty * ti.unit_price AS subtotal
  FROM transactions t
  INNER JOIN transaction_items ti ON ti.transaction_id = t.id
  INNER JOIN products p ON p.id = ti.product_id
  WHERE t.invoice_number = 'INV-001'
  ORDER BY p.sku ASC;
\`;

const clean = sql
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/;+\\s*$/, '')
  .replace(/\\s+/g, ' ');

const m = /^select\\s+(.+?)\\s+from\\s+transactions\\s+(?:as\\s+)?t\\s+(?:inner\\s+)?join\\s+transaction_items\\s+(?:as\\s+)?ti\\s+on\\s+(.+?)\\s+(?:inner\\s+)?join\\s+products\\s+(?:as\\s+)?p\\s+on\\s+(.+?)\\s+where\\s+(.+?)\\s+order\\s+by\\s+p\\.sku(?:\\s+(asc|desc))?$/i.exec(clean);
if (!m) {
  console.log('ERROR: Gunakan FROM transactions t INNER JOIN transaction_items ti ON ... INNER JOIN products p ON ... WHERE t.invoice_number = \\'INV-001\\' ORDER BY p.sku ASC;');
} else if (/p\\.price/i.test(m[1])) {
  console.log('ERROR: Gunakan ti.unit_price (snapshot harga transaksi), bukan p.price!');
} else {
  const cols = m[1].split(',').map((s) => {
    const t = s.trim();
    const exp = /^([\\s\\S]+?)\\s+as\\s+[a-z_][a-z0-9_]*$/i.exec(t);
    if (exp) return exp[1].replace(/\\s+/g, '').toLowerCase();
    const imp = /^([\\s\\S]*?[a-z0-9_)])\\s+([a-z_][a-z0-9_]*)$/i.exec(t);
    if (imp && !/^(as|and|or|from|where|on|in|is|not|null)$/i.test(imp[2])) return imp[1].replace(/\\s+/g, '').toLowerCase();
    return t.replace(/\\s+/g, '').toLowerCase();
  });
  const on1 = m[2].replace(/\\s+/g, '').toLowerCase();
  const on2 = m[3].replace(/\\s+/g, '').toLowerCase();
  const on1Ok = on1 === 'ti.transaction_id=t.id' || on1 === 't.id=ti.transaction_id';
  const on2Ok = on2 === 'p.id=ti.product_id' || on2 === 'ti.product_id=p.id';
  const wm = /^t\\.invoice_number\\s*=\\s*'([^']+)'$/i.exec(m[4].trim());
  const subOk = cols[3] === 'ti.qty*ti.unit_price' || cols[3] === 'ti.unit_price*ti.qty';
  if (cols.length !== 4 || cols[0] !== 't.invoice_number' || cols[1] !== 'p.sku' || cols[2] !== 'ti.qty' || !subOk) {
    console.log('ERROR: Pastikan 4 kolom: t.invoice_number, p.sku, ti.qty, ti.qty * ti.unit_price');
  } else if (!on1Ok || !on2Ok) {
    console.log('ERROR: Periksa kembali kondisi ON untuk ti.transaction_id = t.id dan p.id = ti.product_id');
  } else if (!wm) {
    console.log('ERROR: Filter WHERE harus t.invoice_number = \\'INV-001\\'');
  } else {
    const out = [];
    for (const ti of items) {
      const t = transactions.find((x) => x.id === ti.transaction_id);
      const p = products.find((x) => x.id === ti.product_id);
      if (t && p && t.invoice_number === wm[1]) {
        out.push({ inv: t.invoice_number, sku: p.sku, qty: ti.qty, sub: ti.qty * ti.unit_price });
      }
    }
    const dir = (m[5] || 'asc').toLowerCase();
    out.sort((a, b) => (dir === 'desc' ? b.sku.localeCompare(a.sku) : a.sku.localeCompare(b.sku)));
    for (const r of out) console.log(r.inv + '|' + r.sku + '|' + r.qty + '|' + r.sub);
  }
}`,
        },
        {
          id: 'f14-m8-ex3',
          title: 'LEFT JOIN + IS NULL: Temukan Produk Belum Laku',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Pemilik TokoKarsa ingin tahu produk mana saja yang **belum pernah terjual sama sekali**.\nIsi variabel `sql` dengan query SQL:\n- Pilih `p.sku` dan `p.name` dari `products p`\n- Gunakan `LEFT JOIN transaction_items ti ON ti.product_id = p.id` (jangan `INNER JOIN`!)\n- Saring dengan `WHERE ti.id IS NULL` (boleh juga `ti.product_id IS NULL` atau `ti.transaction_id IS NULL`, dilarang `= NULL`)\n- Urutkan dengan `ORDER BY p.sku ASC`.\n\nOutput yang diharapkan per baris: `<sku>|<nama_produk>`.',
          starterCode: `const products = [
  { id: 1, sku: 'KPI-01', name: 'Kopi Arabika 250g' },
  { id: 2, sku: 'TEH-01', name: 'Teh Hijau 100g' },
  { id: 3, sku: 'ROT-01', name: 'Roti Gandum' },
  { id: 4, sku: 'SUS-01', name: 'Susu Oat 1L' },
  { id: 5, sku: 'GUL-01', name: 'Gula Aren 500g' },
];
const items = [
  { id: 10, transaction_id: 1, product_id: 1, qty: 2 },
  { id: 11, transaction_id: 1, product_id: 3, qty: 1 },
  { id: 12, transaction_id: 2, product_id: 2, qty: 3 },
];

// TODO: pakai LEFT JOIN + WHERE ti.id IS NULL untuk menemukan produk 0 penjualan
const sql = \`

\`;

const clean = sql
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/;+\\s*$/, '')
  .replace(/\\s+/g, ' ');

if (/\\binner\\s+join\\b/i.test(clean)) {
  console.log('ERROR: INNER JOIN akan menghilangkan produk yang belum laku! Gunakan LEFT JOIN.');
} else if (/=\\s*null\\b/i.test(clean)) {
  console.log('ERROR: "= NULL" selalu bernilai UNKNOWN di SQL! Gunakan IS NULL.');
} else {
  const m = /^select\\s+(.+?)\\s+from\\s+products\\s+(?:as\\s+)?p\\s+left\\s+(?:outer\\s+)?join\\s+transaction_items\\s+(?:as\\s+)?ti\\s+on\\s+(.+?)\\s+where\\s+(.+?)\\s+order\\s+by\\s+p\\.sku(?:\\s+(asc|desc))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Format harus SELECT p.sku, p.name FROM products p LEFT JOIN transaction_items ti ON ti.product_id = p.id WHERE ti.id IS NULL ORDER BY p.sku ASC;');
  } else {
    const cols = m[1].split(',').map((s) => {
      const t = s.trim();
      const exp = /^([\\s\\S]+?)\\s+as\\s+[a-z_][a-z0-9_]*$/i.exec(t);
      if (exp) return exp[1].trim().toLowerCase();
      const imp = /^([\\s\\S]*?[a-z0-9_)])\\s+([a-z_][a-z0-9_]*)$/i.exec(t);
      if (imp && !/^(as|and|or|from|where|on|in|is|not|null)$/i.test(imp[2])) return imp[1].trim().toLowerCase();
      return t.toLowerCase();
    });
    const onClean = m[2].replace(/\\s+/g, '').toLowerCase();
    const whereOk = /^ti\\.(id|product_id|transaction_id)\\s+is\\s+null$/i.test(m[3].trim());
    if (cols.join(',') !== 'p.sku,p.name') {
      console.log('ERROR: Tampilkan tepat 2 kolom: p.sku, p.name');
    } else if (onClean !== 'ti.product_id=p.id' && onClean !== 'p.id=ti.product_id') {
      console.log('ERROR: Syarat ON harus ti.product_id = p.id');
    } else if (!whereOk) {
      console.log('ERROR: Saring produk belum laku dengan WHERE ti.id IS NULL');
    } else {
      const unsold = products.filter((p) => !items.some((ti) => ti.product_id === p.id));
      const dir = (m[4] || 'asc').toLowerCase();
      unsold.sort((a, b) => (dir === 'desc' ? b.sku.localeCompare(a.sku) : a.sku.localeCompare(b.sku)));
      for (const p of unsold) console.log(p.sku + '|' + p.name);
    }
  }
}`,
          expectedOutput: [
            'GUL-01|Gula Aren 500g',
            'SUS-01|Susu Oat 1L',
          ],
          hints: [
            'Mulai dari `FROM products p` lalu `LEFT JOIN transaction_items ti ON ti.product_id = p.id`.',
            'Tambahkan `WHERE ti.id IS NULL` agar hanya produk tanpa catatan penjualan yang tersisa.',
          ],
          solution: `const products = [
  { id: 1, sku: 'KPI-01', name: 'Kopi Arabika 250g' },
  { id: 2, sku: 'TEH-01', name: 'Teh Hijau 100g' },
  { id: 3, sku: 'ROT-01', name: 'Roti Gandum' },
  { id: 4, sku: 'SUS-01', name: 'Susu Oat 1L' },
  { id: 5, sku: 'GUL-01', name: 'Gula Aren 500g' },
];
const items = [
  { id: 10, transaction_id: 1, product_id: 1, qty: 2 },
  { id: 11, transaction_id: 1, product_id: 3, qty: 1 },
  { id: 12, transaction_id: 2, product_id: 2, qty: 3 },
];

const sql = \`
  SELECT p.sku, p.name
  FROM products p
  LEFT JOIN transaction_items ti ON ti.product_id = p.id
  WHERE ti.id IS NULL
  ORDER BY p.sku ASC;
\`;

const clean = sql
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/;+\\s*$/, '')
  .replace(/\\s+/g, ' ');

if (/\\binner\\s+join\\b/i.test(clean)) {
  console.log('ERROR: INNER JOIN akan menghilangkan produk yang belum laku! Gunakan LEFT JOIN.');
} else if (/=\\s*null\\b/i.test(clean)) {
  console.log('ERROR: "= NULL" selalu bernilai UNKNOWN di SQL! Gunakan IS NULL.');
} else {
  const m = /^select\\s+(.+?)\\s+from\\s+products\\s+(?:as\\s+)?p\\s+left\\s+(?:outer\\s+)?join\\s+transaction_items\\s+(?:as\\s+)?ti\\s+on\\s+(.+?)\\s+where\\s+(.+?)\\s+order\\s+by\\s+p\\.sku(?:\\s+(asc|desc))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Format harus SELECT p.sku, p.name FROM products p LEFT JOIN transaction_items ti ON ti.product_id = p.id WHERE ti.id IS NULL ORDER BY p.sku ASC;');
  } else {
    const cols = m[1].split(',').map((s) => {
      const t = s.trim();
      const exp = /^([\\s\\S]+?)\\s+as\\s+[a-z_][a-z0-9_]*$/i.exec(t);
      if (exp) return exp[1].trim().toLowerCase();
      const imp = /^([\\s\\S]*?[a-z0-9_)])\\s+([a-z_][a-z0-9_]*)$/i.exec(t);
      if (imp && !/^(as|and|or|from|where|on|in|is|not|null)$/i.test(imp[2])) return imp[1].trim().toLowerCase();
      return t.toLowerCase();
    });
    const onClean = m[2].replace(/\\s+/g, '').toLowerCase();
    const whereOk = /^ti\\.(id|product_id|transaction_id)\\s+is\\s+null$/i.test(m[3].trim());
    if (cols.join(',') !== 'p.sku,p.name') {
      console.log('ERROR: Tampilkan tepat 2 kolom: p.sku, p.name');
    } else if (onClean !== 'ti.product_id=p.id' && onClean !== 'p.id=ti.product_id') {
      console.log('ERROR: Syarat ON harus ti.product_id = p.id');
    } else if (!whereOk) {
      console.log('ERROR: Saring produk belum laku dengan WHERE ti.id IS NULL');
    } else {
      const unsold = products.filter((p) => !items.some((ti) => ti.product_id === p.id));
      const dir = (m[4] || 'asc').toLowerCase();
      unsold.sort((a, b) => (dir === 'desc' ? b.sku.localeCompare(a.sku) : a.sku.localeCompare(b.sku)));
      for (const p of unsold) console.log(p.sku + '|' + p.name);
    }
  }
}`,
        },
        {
          id: 'f14-m8-ex4',
          title: 'Laporan Omzet Semua Produk (LEFT JOIN + COALESCE + GROUP BY)',
          difficulty: 3,
          language: 'javascript',
          instruction:
            'Susun laporan omzet seluruh katalog `products` (termasuk produk yang 0 penjualan, tampil sebagai `0` bukan `NULL`!).\nIsi variabel `sql` dengan:\n- `SELECT p.sku, COALESCE(SUM(ti.qty), 0), COALESCE(SUM(ti.qty * ti.unit_price), 0)` (alias `AS ...` bebas; wajib `ti.unit_price`, bukan `p.price`!)\n- `FROM products p LEFT JOIN transaction_items ti ON ti.product_id = p.id`\n- `GROUP BY p.id, p.sku` (atau `GROUP BY p.sku`)\n- `ORDER BY p.sku ASC`.\n\nOutput yang diharapkan per baris: `<sku>|<total_qty>|<total_omzet>`.',
          starterCode: `const products = [
  { id: 1, sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 50000 },
  { id: 2, sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000 },
  { id: 3, sku: 'ROT-01', name: 'Roti Gandum', price: 18000 },
  { id: 4, sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000 },
];
const items = [
  { transaction_id: 1, product_id: 1, qty: 2, unit_price: 45000 },
  { transaction_id: 2, product_id: 1, qty: 1, unit_price: 48000 },
  { transaction_id: 2, product_id: 3, qty: 2, unit_price: 18000 },
];

// TODO: laporan omzet semua produk memakai LEFT JOIN, COALESCE, SUM(ti.qty * ti.unit_price), GROUP BY
const sql = \`

\`;

function splitTopCommas(s) {
  const out = []; let cur = ''; let depth = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '(') depth++; else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

const clean = sql
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/;+\\s*$/, '')
  .replace(/\\s+/g, ' ');

if (/\\binner\\s+join\\b/i.test(clean)) {
  console.log('ERROR: INNER JOIN akan menghilangkan TEH-01 dan SUS-01! Gunakan LEFT JOIN.');
} else if (/p\\.price/i.test(clean)) {
  console.log('ERROR: Omzet historis wajib memakai ti.unit_price, bukan p.price!');
} else {
  const m = /^select\\s+(.+?)\\s+from\\s+products\\s+(?:as\\s+)?p\\s+left\\s+(?:outer\\s+)?join\\s+transaction_items\\s+(?:as\\s+)?ti\\s+on\\s+(.+?)\\s+group\\s+by\\s+(.+?)\\s+order\\s+by\\s+p\\.sku(?:\\s+(asc|desc))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Ikuti pola SELECT ... FROM products p LEFT JOIN transaction_items ti ON ... GROUP BY ... ORDER BY p.sku ASC;');
  } else {
    const cols = splitTopCommas(m[1]).map((s) => {
      const t = s.trim();
      const exp = /^([\\s\\S]+?)\\s+as\\s+[a-z_][a-z0-9_]*$/i.exec(t);
      if (exp) return exp[1].replace(/\\s+/g, '').toLowerCase();
      const imp = /^([\\s\\S]*?[a-z0-9_)])\\s+([a-z_][a-z0-9_]*)$/i.exec(t);
      if (imp && !/^(as|and|or|from|where|on|in|is|not|null)$/i.test(imp[2])) return imp[1].replace(/\\s+/g, '').toLowerCase();
      return t.replace(/\\s+/g, '').toLowerCase();
    });
    const onClean = m[2].replace(/\\s+/g, '').toLowerCase();
    const gbClean = m[3].replace(/\\s+/g, '').toLowerCase();
    const col1Ok = cols[1] === 'coalesce(sum(ti.qty),0)';
    const col2Ok = cols[2] === 'coalesce(sum(ti.qty*ti.unit_price),0)' || cols[2] === 'coalesce(sum(ti.unit_price*ti.qty),0)';
    const gbOk = gbClean === 'p.id,p.sku' || gbClean === 'p.sku,p.id' || gbClean === 'p.sku';
    if (cols.length !== 3 || cols[0] !== 'p.sku' || !col1Ok || !col2Ok) {
      console.log('ERROR: Pastikan 3 kolom memakai COALESCE(SUM(ti.qty), 0) dan COALESCE(SUM(ti.qty * ti.unit_price), 0)');
    } else if (onClean !== 'ti.product_id=p.id' && onClean !== 'p.id=ti.product_id') {
      console.log('ERROR: Kondisi ON harus ti.product_id = p.id');
    } else if (!gbOk) {
      console.log('ERROR: Gunakan GROUP BY p.id, p.sku');
    } else {
      const dir = (m[4] || 'asc').toLowerCase();
      const rows = products.map((p) => {
        const matches = items.filter((ti) => ti.product_id === p.id);
        const qty = matches.reduce((a, b) => a + b.qty, 0);
        const rev = matches.reduce((a, b) => a + b.qty * b.unit_price, 0);
        return { sku: p.sku, qty, rev };
      });
      rows.sort((a, b) => (dir === 'desc' ? b.sku.localeCompare(a.sku) : a.sku.localeCompare(b.sku)));
      for (const r of rows) console.log(r.sku + '|' + r.qty + '|' + r.rev);
    }
  }
}`,
          expectedOutput: [
            'KPI-01|3|138000',
            'ROT-01|2|36000',
            'SUS-01|0|0',
            'TEH-01|0|0',
          ],
          hints: [
            'Bungkus kedua `SUM(...)` dengan `COALESCE(..., 0)` agar `SUS-01` dan `TEH-01` tampil sebagai `0`.',
            'Perhatikan `KPI-01` terjual 2×45000 + 1×48000 = `138000` (bukan 3×50000).',
          ],
          solution: `const products = [
  { id: 1, sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 50000 },
  { id: 2, sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000 },
  { id: 3, sku: 'ROT-01', name: 'Roti Gandum', price: 18000 },
  { id: 4, sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000 },
];
const items = [
  { transaction_id: 1, product_id: 1, qty: 2, unit_price: 45000 },
  { transaction_id: 2, product_id: 1, qty: 1, unit_price: 48000 },
  { transaction_id: 2, product_id: 3, qty: 2, unit_price: 18000 },
];

const sql = \`
  SELECT p.sku,
         COALESCE(SUM(ti.qty), 0) AS total_qty,
         COALESCE(SUM(ti.qty * ti.unit_price), 0) AS total_revenue
  FROM products p
  LEFT JOIN transaction_items ti ON ti.product_id = p.id
  GROUP BY p.id, p.sku
  ORDER BY p.sku ASC;
\`;

function splitTopCommas(s) {
  const out = []; let cur = ''; let depth = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '(') depth++; else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

const clean = sql
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/;+\\s*$/, '')
  .replace(/\\s+/g, ' ');

if (/\\binner\\s+join\\b/i.test(clean)) {
  console.log('ERROR: INNER JOIN akan menghilangkan TEH-01 dan SUS-01! Gunakan LEFT JOIN.');
} else if (/p\\.price/i.test(clean)) {
  console.log('ERROR: Omzet historis wajib memakai ti.unit_price, bukan p.price!');
} else {
  const m = /^select\\s+(.+?)\\s+from\\s+products\\s+(?:as\\s+)?p\\s+left\\s+(?:outer\\s+)?join\\s+transaction_items\\s+(?:as\\s+)?ti\\s+on\\s+(.+?)\\s+group\\s+by\\s+(.+?)\\s+order\\s+by\\s+p\\.sku(?:\\s+(asc|desc))?$/i.exec(clean);
  if (!m) {
    console.log('ERROR: Ikuti pola SELECT ... FROM products p LEFT JOIN transaction_items ti ON ... GROUP BY ... ORDER BY p.sku ASC;');
  } else {
    const cols = splitTopCommas(m[1]).map((s) => {
      const t = s.trim();
      const exp = /^([\\s\\S]+?)\\s+as\\s+[a-z_][a-z0-9_]*$/i.exec(t);
      if (exp) return exp[1].replace(/\\s+/g, '').toLowerCase();
      const imp = /^([\\s\\S]*?[a-z0-9_)])\\s+([a-z_][a-z0-9_]*)$/i.exec(t);
      if (imp && !/^(as|and|or|from|where|on|in|is|not|null)$/i.test(imp[2])) return imp[1].replace(/\\s+/g, '').toLowerCase();
      return t.replace(/\\s+/g, '').toLowerCase();
    });
    const onClean = m[2].replace(/\\s+/g, '').toLowerCase();
    const gbClean = m[3].replace(/\\s+/g, '').toLowerCase();
    const col1Ok = cols[1] === 'coalesce(sum(ti.qty),0)';
    const col2Ok = cols[2] === 'coalesce(sum(ti.qty*ti.unit_price),0)' || cols[2] === 'coalesce(sum(ti.unit_price*ti.qty),0)';
    const gbOk = gbClean === 'p.id,p.sku' || gbClean === 'p.sku,p.id' || gbClean === 'p.sku';
    if (cols.length !== 3 || cols[0] !== 'p.sku' || !col1Ok || !col2Ok) {
      console.log('ERROR: Pastikan 3 kolom memakai COALESCE(SUM(ti.qty), 0) dan COALESCE(SUM(ti.qty * ti.unit_price), 0)');
    } else if (onClean !== 'ti.product_id=p.id' && onClean !== 'p.id=ti.product_id') {
      console.log('ERROR: Kondisi ON harus ti.product_id = p.id');
    } else if (!gbOk) {
      console.log('ERROR: Gunakan GROUP BY p.id, p.sku');
    } else {
      const dir = (m[4] || 'asc').toLowerCase();
      const rows = products.map((p) => {
        const matches = items.filter((ti) => ti.product_id === p.id);
        const qty = matches.reduce((a, b) => a + b.qty, 0);
        const rev = matches.reduce((a, b) => a + b.qty * b.unit_price, 0);
        return { sku: p.sku, qty, rev };
      });
      rows.sort((a, b) => (dir === 'desc' ? b.sku.localeCompare(a.sku) : a.sku.localeCompare(b.sku)));
      for (const r of rows) console.log(r.sku + '|' + r.qty + '|' + r.rev);
    }
  }
}`,
        },
      ],
      pitfalls: [
        {
          title: 'Menaruh filter tabel kanan LEFT JOIN di dalam klausa WHERE',
          mistake: 'Menulis LEFT JOIN transactions t ON t.id = ti.transaction_id WHERE t.payment_method = \'QRIS\' diam-diam membuang semua baris NULL sehingga berubah menjadi INNER JOIN.',
          industryFix: 'Letakkan syarat filter tabel kanan di dalam klausa ON agar seluruh baris tabel kiri tetap dipertahankan.',
        },
        {
          title: 'Memakai kolom p.price saat menghitung laporan omzet transaksi lama',
          mistake: 'Mengalikan ti.qty * p.price membuat seluruh laporan penjualan bulan lalu ikut melonjak ketika harga katalog naik hari ini.',
          industryFix: 'Selalu hitung omzet memakai kolom snapshot harga ti.unit_price yang tersimpan pada transaction_items.',
        },
      ],
    },
    {
      id: 'f14-m9',
      code: '14.9',
      title: 'Constraints & Normalisasi (1NF–3NF) serta Pola Snapshot Harga',
      summary:
        'Setelah ini kamu bisa merangkum 5 penjaga data (NOT NULL, UNIQUE, CHECK, DEFAULT, FOREIGN KEY), merapikan tabel hingga 3NF bebas anomali, dan menerapkan pola snapshot harga unit_price pada transaction_items.',
      estimatedMinutes: 45,
      paragraphs: [
        'Sebelum melangkah ke database lanjutan di fase berikutnya, kita kunci dua fondasi desain terakhir: Constraints (aturan penjaga otomatis di tingkat tabel) dan Normalisasi (cara menata tabel agar bebas duplikasi). Lima constraint utama yang sudah kamu kuasai adalah NOT NULL (wajib isi), UNIQUE (anti duplikat, baik satu kolom seperti invoice_number maupun gabungan dua kolom), CHECK (syarat nilai valid seperti CHECK (payment_method IN (\'CASH\', \'QRIS\', \'DEBIT\')) atau CHECK (total_amount >= 0)), DEFAULT (nilai awal otomatis seperti DEFAULT NOW()), dan FOREIGN KEY (menjaga rujukan antar tabel selalu sah).',
        'Normalisasi adalah aturan merapikan tabel agar satu fakta cukup disimpan di satu tempat sehingga terhindar dari Update Anomaly (data jadi belang karena lupa mengubah salah satu salinan). Tiga tahap normalisasi inti adalah: (1) 1NF (First Normal Form) — setiap kolom hanya menyimpan satu nilai tunggal (jangan menulis \'Kopi, Teh\' di satu sel) dan setiap tabel punya PRIMARY KEY. (2) 2NF (Second Normal Form) — pada tabel ber-kunci gabungan, setiap kolom biasa harus bergantung pada keseluruhan kunci, bukan separuhnya saja (nama produk tidak boleh ditaruh di transaction_items karena hanya bergantung pada product_id). (3) 3NF (Third Normal Form) — tidak boleh ada kolom biasa yang bergantung pada kolom biasa lain (misalnya nomor telepon dan kota pemasok bergantung pada pemasok, bukan pada produk, sehingga dipisahkan ke tabel suppliers).',
        'Namun, perancang database yang baik tidak memperlakukan normalisasi sebagai aturan kaku tanpa nalar! Ada satu pengecualian wajib di aplikasi kasir bernama Denormalisasi Terkendali, yakni Pola Snapshot Harga pada transaction_items. Meskipun kolom price sudah ada di tabel products, kita SENGAJA menyalin nilai harga resmi saat transaksi ke kolom unit_price di tabel transaction_items.',
        'Mengapa? Bayangkan minggu lalu pelanggan membeli 2 bungkus KPI-01 seharga 45000 (total 90000). Hari ini harga katalog KPI-01 naik menjadi 50000. Jika transaction_items hanya menyimpan product_id lalu membaca p.price saat cetak ulang struk, maka struk minggu lalu mendadak berubah menjadi 100000 dan pembukuan toko langsung kacau! Dengan perintah INSERT INTO transaction_items (transaction_id, product_id, qty, unit_price) SELECT 1, p.id, 2, p.price FROM products p WHERE p.sku = \'KPI-01\';, database mengunci harga 45000 detik itu juga sehingga riwayat selamanya akurat.',
        'Coba sendiri: kerjakan 4 latihan penutup F14 di bawah ini—melengkapi constraints CHECK IN pada transactions, menormalisasi tabel suppliers ke 3NF, menguji penyalinan snapshot harga saat INSERT ... SELECT, serta membuktikan laporan historis tetap tepat meskipun harga KPI-01 dinaikkan.',
      ],
      analogy:
        'Normalisasi 3NF seperti buku alamat pemasok terpisah di laci kantor: saat nomor telepon pemasok berganti, cukup ganti di satu kartu saja, tidak perlu mencoret ratusan label barang. Sementara snapshot harga unit_price seperti cetakan struk bertinta permanen yang diserahkan ke pembeli—meski harga di rak toko naik besok, angka pada struk kemarin tidak pernah ikut berubah.',
      bullets: [
        'Lima constraint wajib PostgreSQL: NOT NULL, UNIQUE, CHECK (termasuk IN (...)), DEFAULT, dan FOREIGN KEY.',
        '1NF melarang banyak nilai dalam satu sel; 2NF memisahkan kolom yang hanya bergantung pada sebagian kunci gabungan; 3NF memisahkan kolom yang bergantung pada kolom non-kunci lain (contoh: tabel suppliers).',
        'Pola snapshot harga pada transaction_items (unit_price) adalah denormalisasi terkendali yang WAJIB untuk data keuangan.',
        'Salin harga langsung di dalam database memakai INSERT INTO transaction_items (...) SELECT ..., p.price FROM products p WHERE p.sku = \'KPI-01\';.',
        'Saat menghitung laporan omzet transaksi lama, selalu kalikan ti.qty * ti.unit_price, bukan ti.qty * p.price.',
      ],
      table: {
        caption: 'Keputusan Normalisasi 3NF vs Snapshot Terkendali di TokoKarsa',
        headers: ['Data TokoKarsa', 'Aturan Desain', 'Alasan Praktis'],
        rows: [
          ['Daftar item dalam 1 struk', '1NF (baris terpisah di transaction_items)', 'Tidak menumpuk teks "KPI-01, ROT-01" di satu kolom'],
          ['Nama produk', '2NF (simpan hanya di tabel products)', 'Cukup 1 tempat agar mudah diubah dan dicari'],
          ['Telepon & kota pemasok', '3NF (pisahkan ke tabel suppliers)', 'Ganti nomor telepon cukup ubah 1 baris supplier'],
          ['transaction_items.unit_price', 'Snapshot Terkendali (wajib disalin!)', 'Kenaikan harga katalog tidak boleh merusak struk lama'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Tabel suppliers (3NF) & Snapshot Harga INSERT ... SELECT',
        language: 'sql',
        caption: 'Menggabungkan kebersihan data master 3NF dengan keamanan riwayat harga transaksi.',
        lines: [
          {
            code: 'CREATE TABLE suppliers (',
            syntaxFocus: 'Tabel master 3NF',
            explanation: 'Memisahkan atribut pemasok (nama, telepon, kota) keluar dari tabel products.',
            whyUsed: 'Menghilangkan duplikasi data pemasok dan mencegah update anomaly.',
          },
          {
            code: '  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,',
            syntaxFocus: 'PRIMARY KEY pemasok',
            explanation: 'Memberi identitas unik pada setiap pemasok.',
            whyUsed: 'Dirujuk oleh kolom supplier_id di tabel products.',
          },
          {
            code: '  name TEXT NOT NULL UNIQUE, phone TEXT NOT NULL, city TEXT NOT NULL',
            syntaxFocus: 'Atribut khusus pemasok',
            explanation: 'Menyimpan informasi kontak yang hanya bergantung pada suppliers.id.',
            whyUsed: 'Bila nomor telepon berubah, cukup jalankan 1 perintah UPDATE di tabel suppliers.',
          },
          {
            code: ');',
            syntaxFocus: 'Penutup tabel suppliers',
            explanation: 'Menyelesaikan definisi tabel pemasok.',
            whyUsed: 'Siap dirujuk lewat FOREIGN KEY.',
          },
          {
            code: 'INSERT INTO transaction_items (transaction_id, product_id, qty, unit_price)',
            syntaxFocus: 'Target penyimpanan snapshot',
            explanation: 'Menyebutkan 4 kolom tujuan pada tabel rincian transaksi.',
            whyUsed: 'Menjaga kejelasan urutan pengisian nilai.',
          },
          {
            code: 'SELECT 1, p.id, 2, p.price',
            syntaxFocus: 'INSERT ... SELECT (salin p.price)',
            explanation: 'Menyalin harga resmi saat ini dari products langsung ke kolom unit_price.',
            whyUsed: 'Mengunci nilai harga historis 45000 detik itu juga tanpa input manual yang rawan salah.',
          },
          {
            code: "FROM products p WHERE p.sku = 'KPI-01' AND p.deleted_at IS NULL;",
            syntaxFocus: 'Filter produk aktif berdasarkan SKU',
            explanation: 'Memastikan hanya produk yang belum diarsipkan yang bisa masuk ke transaksi baru.',
            whyUsed: 'Selaras dengan pola soft delete dari sub-modul 14.5.',
          },
        ],
      },
      exercises: [
        {
          id: 'f14-m9-ex1',
          title: 'Constraints CHECK IN pada Tabel transactions',
          difficulty: 1,
          language: 'javascript',
          instruction:
            'Isi variabel `sql` dengan `CREATE TABLE transactions (...)` berisi 5 kolom penjaga:\n1. `id`: `BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY`\n2. `invoice_number`: `TEXT NOT NULL UNIQUE`\n3. `payment_method`: `TEXT NOT NULL CHECK (payment_method IN (\'CASH\', \'QRIS\', \'DEBIT\'))`\n4. `total_amount`: `BIGINT` atau `NUMERIC(12, 2)`, wajib `NOT NULL CHECK (total_amount >= 0)` (dilarang `FLOAT`)\n5. `created_at`: `TIMESTAMPTZ NOT NULL DEFAULT NOW()`\n\nRunner akan menguji 4 baris transaksi terhadap constraint yang kamu tulis:\n`T1:DITERIMA`, `T2:DITOLAK_CHECK` (`CRYPTO`), `T3:DITOLAK_CHECK` (`-500`), `T4:DITOLAK_UNIQUE` (faktur kembar).',
          starterCode: `// TODO: tulis CREATE TABLE transactions lengkap dengan CHECK payment_method IN ('CASH', 'QRIS', 'DEBIT')
const sql = \`

\`;

const clean = sql
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/;+\\s*$/, '')
  .replace(/\\s+/g, ' ')
  .toLowerCase();

const m = /^create\\s+table\\s+transactions\\s*\\(([\\s\\S]+)\\)$/.exec(clean);
if (!m) {
  console.log('ERROR: Buat CREATE TABLE transactions (...);');
} else if (/\\b(float|real|double)\\b/.test(m[1])) {
  console.log('ERROR: total_amount dilarang memakai FLOAT/REAL/DOUBLE');
} else {
  const b = m[1];
  const parts = [];
  let cur = '';
  let depth = 0;
  for (let i = 0; i < b.length; i++) {
    const ch = b[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { if (cur.trim()) parts.push(cur.trim()); cur = ''; }
    else cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  const cols = {};
  const tcons = [];
  for (const part of parts) {
    if (/^(foreign\\s+key|primary\\s+key|unique|check|constraint)\\b/.test(part)) {
      tcons.push(part);
    } else {
      const cm = /^([a-z_][a-z0-9_]*)\\s+([\\s\\S]+)$/.exec(part);
      if (cm) cols[cm[1]] = cm[2];
    }
  }
  const idDef = cols.id || '';
  const invDef = cols.invoice_number || '';
  const payDef = cols.payment_method || '';
  const totalDef = cols.total_amount || '';
  const createdDef = cols.created_at || '';
  const payScope = payDef + ' ' + tcons.join(' ');
  const inMatch = /check\\s*\\(\\s*payment_method\\s+in\\s*\\(([^)]+)\\)\\s*\\)/.exec(payScope);
  const inVals = inMatch ? inMatch[1].split(',').map((v) => v.trim()).sort().join(',') : '';
  const hasPk = /^(bigint|bigserial)\\b/.test(idDef) && /primary\\s+key/.test(idDef);
  const hasInvUnique = /^text\\b/.test(invDef) && /not\\s+null/.test(invDef) && /\\bunique\\b/.test(invDef);
  const hasPayCheck = inVals === "'cash','debit','qris'";
  const hasTotalCheck =
    /^(bigint|numeric\\s*\\(\\s*\\d+\\s*,\\s*\\d+\\s*\\))(?=\\s|$)/.test(totalDef) &&
    /not\\s+null/.test(totalDef) &&
    /check\\s*\\(\\s*total_amount\\s*>=\\s*0\\s*\\)/.test(totalDef);
  const hasCreated =
    /^(timestamptz|timestamp\\s+with\\s+time\\s+zone)\\b/.test(createdDef) &&
    /not\\s+null/.test(createdDef) &&
    /default\\s+(now\\s*\\(\\s*\\)|current_timestamp)(?=\\s|$)/.test(createdDef);

  if (!hasPk || !hasCreated) {
    console.log('ERROR: Pastikan id PRIMARY KEY dan created_at TIMESTAMPTZ NOT NULL DEFAULT NOW() ada');
  } else {
    const samples = [
      { id: 'T1', inv: 'INV-001', method: 'QRIS', total: 90000 },
      { id: 'T2', inv: 'INV-002', method: 'CRYPTO', total: 22000 },
      { id: 'T3', inv: 'INV-003', method: 'CASH', total: -500 },
      { id: 'T4', inv: 'INV-001', method: 'DEBIT', total: 18000 },
    ];
    const seen = new Set();
    for (const s of samples) {
      if (hasInvUnique && seen.has(s.inv)) {
        console.log(s.id + ':DITOLAK_UNIQUE');
      } else if (hasPayCheck && !['CASH', 'QRIS', 'DEBIT'].includes(s.method)) {
        console.log(s.id + ':DITOLAK_CHECK');
      } else if (hasTotalCheck && s.total < 0) {
        console.log(s.id + ':DITOLAK_CHECK');
      } else {
        seen.add(s.inv);
        console.log(s.id + ':DITERIMA');
      }
    }
  }
}`,
          expectedOutput: [
            'T1:DITERIMA',
            'T2:DITOLAK_CHECK',
            'T3:DITOLAK_CHECK',
            'T4:DITOLAK_UNIQUE',
          ],
          hints: [
            'Gunakan `CHECK (payment_method IN (\'CASH\', \'QRIS\', \'DEBIT\'))` dengan tanda kutip tunggal.',
            'Tambahkan `UNIQUE` pada `invoice_number` dan `CHECK (total_amount >= 0)` pada `total_amount`.',
          ],
          solution: `const sql = \`
  CREATE TABLE transactions (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    invoice_number TEXT NOT NULL UNIQUE,
    payment_method TEXT NOT NULL CHECK (payment_method IN ('CASH', 'QRIS', 'DEBIT')),
    total_amount BIGINT NOT NULL CHECK (total_amount >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );
\`;

const clean = sql
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/;+\\s*$/, '')
  .replace(/\\s+/g, ' ')
  .toLowerCase();

const m = /^create\\s+table\\s+transactions\\s*\\(([\\s\\S]+)\\)$/.exec(clean);
if (!m) {
  console.log('ERROR: Buat CREATE TABLE transactions (...);');
} else if (/\\b(float|real|double)\\b/.test(m[1])) {
  console.log('ERROR: total_amount dilarang memakai FLOAT/REAL/DOUBLE');
} else {
  const b = m[1];
  const parts = [];
  let cur = '';
  let depth = 0;
  for (let i = 0; i < b.length; i++) {
    const ch = b[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { if (cur.trim()) parts.push(cur.trim()); cur = ''; }
    else cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  const cols = {};
  const tcons = [];
  for (const part of parts) {
    if (/^(foreign\\s+key|primary\\s+key|unique|check|constraint)\\b/.test(part)) {
      tcons.push(part);
    } else {
      const cm = /^([a-z_][a-z0-9_]*)\\s+([\\s\\S]+)$/.exec(part);
      if (cm) cols[cm[1]] = cm[2];
    }
  }
  const idDef = cols.id || '';
  const invDef = cols.invoice_number || '';
  const payDef = cols.payment_method || '';
  const totalDef = cols.total_amount || '';
  const createdDef = cols.created_at || '';
  const payScope = payDef + ' ' + tcons.join(' ');
  const inMatch = /check\\s*\\(\\s*payment_method\\s+in\\s*\\(([^)]+)\\)\\s*\\)/.exec(payScope);
  const inVals = inMatch ? inMatch[1].split(',').map((v) => v.trim()).sort().join(',') : '';
  const hasPk = /^(bigint|bigserial)\\b/.test(idDef) && /primary\\s+key/.test(idDef);
  const hasInvUnique = /^text\\b/.test(invDef) && /not\\s+null/.test(invDef) && /\\bunique\\b/.test(invDef);
  const hasPayCheck = inVals === "'cash','debit','qris'";
  const hasTotalCheck =
    /^(bigint|numeric\\s*\\(\\s*\\d+\\s*,\\s*\\d+\\s*\\))(?=\\s|$)/.test(totalDef) &&
    /not\\s+null/.test(totalDef) &&
    /check\\s*\\(\\s*total_amount\\s*>=\\s*0\\s*\\)/.test(totalDef);
  const hasCreated =
    /^(timestamptz|timestamp\\s+with\\s+time\\s+zone)\\b/.test(createdDef) &&
    /not\\s+null/.test(createdDef) &&
    /default\\s+(now\\s*\\(\\s*\\)|current_timestamp)(?=\\s|$)/.test(createdDef);

  if (!hasPk || !hasCreated) {
    console.log('ERROR: Pastikan id PRIMARY KEY dan created_at TIMESTAMPTZ NOT NULL DEFAULT NOW() ada');
  } else {
    const samples = [
      { id: 'T1', inv: 'INV-001', method: 'QRIS', total: 90000 },
      { id: 'T2', inv: 'INV-002', method: 'CRYPTO', total: 22000 },
      { id: 'T3', inv: 'INV-003', method: 'CASH', total: -500 },
      { id: 'T4', inv: 'INV-001', method: 'DEBIT', total: 18000 },
    ];
    const seen = new Set();
    for (const s of samples) {
      if (hasInvUnique && seen.has(s.inv)) {
        console.log(s.id + ':DITOLAK_UNIQUE');
      } else if (hasPayCheck && !['CASH', 'QRIS', 'DEBIT'].includes(s.method)) {
        console.log(s.id + ':DITOLAK_CHECK');
      } else if (hasTotalCheck && s.total < 0) {
        console.log(s.id + ':DITOLAK_CHECK');
      } else {
        seen.add(s.inv);
        console.log(s.id + ':DITERIMA');
      }
    }
  }
}`,
        },
        {
          id: 'f14-m9-ex2',
          title: 'Normalisasi 3NF: Pisahkan Tabel suppliers dari products',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Tabel awal masih melanggar 3NF karena `supplier_phone` dan `supplier_city` menempel di dalam `products`.\nTulis **2 perintah `CREATE TABLE`** di variabel `sql`:\n1. `CREATE TABLE suppliers` dengan kolom `id`, `name` (`TEXT NOT NULL UNIQUE`), `phone` (`TEXT NOT NULL`), `city` (`TEXT NOT NULL`).\n2. `CREATE TABLE products` dengan kolom `id`, `sku` (`TEXT NOT NULL UNIQUE`), `name` (`TEXT NOT NULL`), `price` (`BIGINT` atau `NUMERIC(12, 2)`, bukan `FLOAT`), dan `supplier_id BIGINT REFERENCES suppliers(id) ON DELETE SET NULL`.\n\nPastikan `supplier_phone` dan `supplier_city` **sudah tidak ada** di tabel `products`!\nOutput yang diharapkan: `3NF_OK:suppliers+products`.',
          starterCode: `// TODO: pisahkan tabel suppliers agar bebas pelanggaran 3NF di products
const sql = \`
  CREATE TABLE products (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    sku TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    price BIGINT NOT NULL,
    supplier_phone TEXT NOT NULL,
    supplier_city TEXT NOT NULL
  );
\`;

const clean = sql
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/\\s+/g, ' ')
  .toLowerCase();

const supMatch = /create\\s+table\\s+suppliers\\s*\\(([^;]+?)\\)\\s*;/.exec(clean);
const prdMatch = /create\\s+table\\s+products\\s*\\(([^;]+?)\\)(?:\\s*;|$)/.exec(clean);

if (!supMatch || !prdMatch) {
  console.log('ERROR: Buat 2 perintah CREATE TABLE (suppliers lalu products) yang dipisahkan titik koma');
} else {
  const sb = supMatch[1];
  const pb = prdMatch[1];
  if (/\\b(float|real|double)\\b/.test(pb)) {
    console.log('ERROR: Kolom uang price dilarang memakai FLOAT/REAL/DOUBLE');
  } else if (/supplier_phone|supplier_city/.test(pb)) {
    console.log('ERROR: Pelanggaran 3NF! Hapus supplier_phone dan supplier_city dari tabel products');
  } else {
    const supOk =
      /\\bid\\s+(bigint|bigserial)\\b[^,]*primary\\s+key/.test(sb) &&
      /\\bname\\s+text\\b[^,]*not\\s+null/.test(sb) &&
      /\\bphone\\s+text\\b[^,]*not\\s+null/.test(sb) &&
      /\\bcity\\s+text\\b[^,]*not\\s+null/.test(sb);
    const prdFk =
      /\\bsupplier_id\\s+bigint\\b[^,]*references\\s+suppliers\\s*\\(\\s*id\\s*\\)\\s+on\\s+delete\\s+set\\s+null/.test(pb);
    const prdBase =
      /\\bid\\s+(bigint|bigserial)\\b[^,]*primary\\s+key/.test(pb) &&
      /\\bsku\\s+text\\b[^,]*not\\s+null/.test(pb) &&
      /\\bprice\\s+(bigint|numeric\\s*\\(\\s*\\d+\\s*,\\s*\\d+\\s*\\))(?=\\s|$)[^,]*not\\s+null/.test(pb);
    if (supOk && prdBase && prdFk) {
      console.log('3NF_OK:suppliers+products');
    } else {
      console.log('ERROR: Pastikan kolom suppliers dan FK supplier_id ON DELETE SET NULL pada products sudah lengkap');
    }
  }
}`,
          expectedOutput: ['3NF_OK:suppliers+products'],
          hints: [
            'Buat `CREATE TABLE suppliers (...);` lebih dulu agar tabel `products` bisa merujuk `REFERENCES suppliers(id)`.',
            'Di `products`, ganti `supplier_phone` & `supplier_city` dengan satu kolom `supplier_id BIGINT REFERENCES suppliers(id) ON DELETE SET NULL`.',
          ],
          solution: `const sql = \`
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
    price BIGINT NOT NULL,
    supplier_id BIGINT REFERENCES suppliers(id) ON DELETE SET NULL
  );
\`;

const clean = sql
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/\\s+/g, ' ')
  .toLowerCase();

const supMatch = /create\\s+table\\s+suppliers\\s*\\(([^;]+?)\\)\\s*;/.exec(clean);
const prdMatch = /create\\s+table\\s+products\\s*\\(([^;]+?)\\)(?:\\s*;|$)/.exec(clean);

if (!supMatch || !prdMatch) {
  console.log('ERROR: Buat 2 perintah CREATE TABLE (suppliers lalu products) yang dipisahkan titik koma');
} else {
  const sb = supMatch[1];
  const pb = prdMatch[1];
  if (/\\b(float|real|double)\\b/.test(pb)) {
    console.log('ERROR: Kolom uang price dilarang memakai FLOAT/REAL/DOUBLE');
  } else if (/supplier_phone|supplier_city/.test(pb)) {
    console.log('ERROR: Pelanggaran 3NF! Hapus supplier_phone dan supplier_city dari tabel products');
  } else {
    const supOk =
      /\\bid\\s+(bigint|bigserial)\\b[^,]*primary\\s+key/.test(sb) &&
      /\\bname\\s+text\\b[^,]*not\\s+null/.test(sb) &&
      /\\bphone\\s+text\\b[^,]*not\\s+null/.test(sb) &&
      /\\bcity\\s+text\\b[^,]*not\\s+null/.test(sb);
    const prdFk =
      /\\bsupplier_id\\s+bigint\\b[^,]*references\\s+suppliers\\s*\\(\\s*id\\s*\\)\\s+on\\s+delete\\s+set\\s+null/.test(pb);
    const prdBase =
      /\\bid\\s+(bigint|bigserial)\\b[^,]*primary\\s+key/.test(pb) &&
      /\\bsku\\s+text\\b[^,]*not\\s+null/.test(pb) &&
      /\\bprice\\s+(bigint|numeric\\s*\\(\\s*\\d+\\s*,\\s*\\d+\\s*\\))(?=\\s|$)[^,]*not\\s+null/.test(pb);
    if (supOk && prdBase && prdFk) {
      console.log('3NF_OK:suppliers+products');
    } else {
      console.log('ERROR: Pastikan kolom suppliers dan FK supplier_id ON DELETE SET NULL pada products sudah lengkap');
    }
  }
}`,
        },
        {
          id: 'f14-m9-ex3',
          title: 'Pola Snapshot Harga dengan INSERT ... SELECT',
          difficulty: 2,
          language: 'javascript',
          instruction:
            'Saat menyimpan transaksi nomor `1` untuk pembelian `2` unit `\'KPI-01\'`, salin harga resmi langsung dari tabel `products` ke kolom `unit_price` di `transaction_items`!\nIsi variabel `sql` dengan pola:\n`INSERT INTO transaction_items (transaction_id, product_id, qty, unit_price) SELECT 1, p.id, 2, p.price FROM products p WHERE p.sku = \'KPI-01\';`\n\nSetelah query dijalankan, runner akan menaikkan harga master `KPI-01` menjadi `50000` untuk membuktikan nilai snapshot tidak ikut berubah.\nOutput yang diharapkan:\n- `SNAPSHOT_UNIT_PRICE:45000`\n- `MASTER_PRICE_NOW:50000`',
          starterCode: `const products = [
  { id: 1, sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000 },
  { id: 2, sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000 },
];
const transactionItems = [];

// TODO: salin harga KPI-01 ke transaction_items memakai INSERT ... SELECT
const sql = \`

\`;

const clean = sql
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/;+\\s*$/, '')
  .replace(/\\s+/g, ' ');

const m = /^insert\\s+into\\s+transaction_items\\s*\\(([^)]+)\\)\\s*select\\s+([^,]+),\\s*([^,]+),\\s*([^,]+),\\s*([^\\s]+)\\s+from\\s+products(?:\\s+(?:as\\s+)?([a-z_][a-z0-9_]*))?\\s+where\\s+([a-z0-9_.]+)\\s*=\\s*'([^']+)'$/i.exec(clean);
if (!m) {
  console.log('ERROR: Gunakan pola INSERT INTO transaction_items (transaction_id, product_id, qty, unit_price) SELECT 1, p.id, 2, p.price FROM products p WHERE p.sku = \\'KPI-01\\';');
} else {
  const cols = m[1].split(',').map((s) => s.trim().toLowerCase());
  const okCols = cols.join(',') === 'transaction_id,product_id,qty,unit_price';
  const alias = m[6] ? m[6].toLowerCase() : null;
  const selId = m[3].trim().toLowerCase();
  const selPrice = m[5].trim().toLowerCase();
  const whereCol = m[7].trim().toLowerCase();
  const okId = alias ? (selId === alias + '.id' || selId === 'id') : (selId === 'id' || selId === 'products.id');
  const okPrice = alias ? (selPrice === alias + '.price' || selPrice === 'price') : (selPrice === 'price' || selPrice === 'products.price');
  const okWhereCol = alias ? (whereCol === alias + '.sku' || whereCol === 'sku') : (whereCol === 'sku' || whereCol === 'products.sku');
  const okSel = m[2].trim() === '1' && okId && m[4].trim() === '2' && okPrice && okWhereCol;
  if (!okCols || !okSel) {
    console.log('ERROR: Pastikan kolom dan nilai SELECT adalah 1, p.id, 2, p.price (atau id, price tanpa alias)');
  } else {
    const p = products.find((x) => x.sku === m[8]);
    if (!p) {
      console.log('ERROR: SKU tidak ditemukan: ' + m[8]);
    } else {
      transactionItems.push({ transaction_id: 1, product_id: p.id, qty: 2, unit_price: p.price });
      // Simulasi kenaikan harga besok hari
      p.price = 50000;
      console.log('SNAPSHOT_UNIT_PRICE:' + transactionItems[0].unit_price);
      console.log('MASTER_PRICE_NOW:' + p.price);
    }
  }
}`,
          expectedOutput: [
            'SNAPSHOT_UNIT_PRICE:45000',
            'MASTER_PRICE_NOW:50000',
          ],
          hints: [
            'Jangan menulis angka `45000` secara manual di `SELECT`; ambil langsung dari `p.price`!',
            'Pastikan memakai alias `FROM products p WHERE p.sku = \'KPI-01\'`.',
          ],
          solution: `const products = [
  { id: 1, sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000 },
  { id: 2, sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000 },
];
const transactionItems = [];

const sql = \`
  INSERT INTO transaction_items (transaction_id, product_id, qty, unit_price)
  SELECT 1, p.id, 2, p.price
  FROM products p
  WHERE p.sku = 'KPI-01';
\`;

const clean = sql
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/;+\\s*$/, '')
  .replace(/\\s+/g, ' ');

const m = /^insert\\s+into\\s+transaction_items\\s*\\(([^)]+)\\)\\s*select\\s+([^,]+),\\s*([^,]+),\\s*([^,]+),\\s*([^\\s]+)\\s+from\\s+products(?:\\s+(?:as\\s+)?([a-z_][a-z0-9_]*))?\\s+where\\s+([a-z0-9_.]+)\\s*=\\s*'([^']+)'$/i.exec(clean);
if (!m) {
  console.log('ERROR: Gunakan pola INSERT INTO transaction_items (transaction_id, product_id, qty, unit_price) SELECT 1, p.id, 2, p.price FROM products p WHERE p.sku = \\'KPI-01\\';');
} else {
  const cols = m[1].split(',').map((s) => s.trim().toLowerCase());
  const okCols = cols.join(',') === 'transaction_id,product_id,qty,unit_price';
  const alias = m[6] ? m[6].toLowerCase() : null;
  const selId = m[3].trim().toLowerCase();
  const selPrice = m[5].trim().toLowerCase();
  const whereCol = m[7].trim().toLowerCase();
  const okId = alias ? (selId === alias + '.id' || selId === 'id') : (selId === 'id' || selId === 'products.id');
  const okPrice = alias ? (selPrice === alias + '.price' || selPrice === 'price') : (selPrice === 'price' || selPrice === 'products.price');
  const okWhereCol = alias ? (whereCol === alias + '.sku' || whereCol === 'sku') : (whereCol === 'sku' || whereCol === 'products.sku');
  const okSel = m[2].trim() === '1' && okId && m[4].trim() === '2' && okPrice && okWhereCol;
  if (!okCols || !okSel) {
    console.log('ERROR: Pastikan kolom dan nilai SELECT adalah 1, p.id, 2, p.price (atau id, price tanpa alias)');
  } else {
    const p = products.find((x) => x.sku === m[8]);
    if (!p) {
      console.log('ERROR: SKU tidak ditemukan: ' + m[8]);
    } else {
      transactionItems.push({ transaction_id: 1, product_id: p.id, qty: 2, unit_price: p.price });
      p.price = 50000;
      console.log('SNAPSHOT_UNIT_PRICE:' + transactionItems[0].unit_price);
      console.log('MASTER_PRICE_NOW:' + p.price);
    }
  }
}`,
        },
        {
          id: 'f14-m9-ex4',
          title: 'Audit Omzet Historis: Wajib unit_price Bukan p.price',
          difficulty: 3,
          language: 'javascript',
          instruction:
            'Harga master `KPI-01` baru saja naik dari `45000` menjadi `50000`, tetapi transaksi kemarin dilakukan saat harga masih `45000`!\nIsi variabel `sql` dengan query audit omzet akurat per SKU:\n- `SELECT p.sku, SUM(ti.qty * ti.unit_price)` (alias `AS ...` bebas; dilarang memakai `p.price`!)\n- `FROM transaction_items ti INNER JOIN products p ON p.id = ti.product_id`\n- `GROUP BY p.sku`\n- `ORDER BY p.sku ASC`.\n\nOutput yang diharapkan per baris: `<sku>|<omzet_historis>`.',
          starterCode: `const products = [
  { id: 1, sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 50000 }, // naik hari ini!
  { id: 2, sku: 'TEH-01', name: 'Teh Hijau 100g', price: 25000 }, // naik hari ini!
  { id: 3, sku: 'ROT-01', name: 'Roti Gandum', price: 18000 },
];
const transactionItems = [
  { product_id: 1, qty: 2, unit_price: 45000 },
  { product_id: 2, qty: 3, unit_price: 22000 },
  { product_id: 3, qty: 1, unit_price: 18000 },
];

// TODO: tulis query audit omzet historis memakai snapshot ti.unit_price
const sql = \`

\`;

const clean = sql
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/;+\\s*$/, '')
  .replace(/\\s+/g, ' ');

if (/p\\.price/i.test(clean)) {
  console.log('ERROR: BUG KEUANGAN! Jangan memakai p.price untuk laporan masa lalu, gunakan ti.unit_price!');
} else {
  const m1 = /^select\\s+(.+?)\\s+from\\s+transaction_items\\s+(?:as\\s+)?ti\\s+(?:inner\\s+)?join\\s+products\\s+(?:as\\s+)?p\\s+on\\s+(.+?)\\s+group\\s+by\\s+(.+?)\\s+order\\s+by\\s+p\\.sku(?:\\s+(asc|desc))?$/i.exec(clean);
  const m2 = /^select\\s+(.+?)\\s+from\\s+products\\s+(?:as\\s+)?p\\s+(?:inner\\s+)?join\\s+transaction_items\\s+(?:as\\s+)?ti\\s+on\\s+(.+?)\\s+group\\s+by\\s+(.+?)\\s+order\\s+by\\s+p\\.sku(?:\\s+(asc|desc))?$/i.exec(clean);
  const m = m1 || m2;
  if (!m) {
    console.log('ERROR: Gunakan SELECT p.sku, SUM(ti.qty * ti.unit_price) FROM transaction_items ti INNER JOIN products p ON p.id = ti.product_id GROUP BY p.sku ORDER BY p.sku ASC;');
  } else {
    const cols = m[1].split(',').map((s) => {
      const t = s.trim();
      const exp = /^([\\s\\S]+?)\\s+as\\s+[a-z_][a-z0-9_]*$/i.exec(t);
      if (exp) return exp[1].replace(/\\s+/g, '').toLowerCase();
      const imp = /^([\\s\\S]*?[a-z0-9_)])\\s+([a-z_][a-z0-9_]*)$/i.exec(t);
      if (imp && !/^(as|and|or|from|where|on|in|is|not|null)$/i.test(imp[2])) return imp[1].replace(/\\s+/g, '').toLowerCase();
      return t.replace(/\\s+/g, '').toLowerCase();
    });
    const onClean = m[2].replace(/\\s+/g, '').toLowerCase();
    const gbClean = m[3].replace(/\\s+/g, '').toLowerCase();
    const sumOk = cols[1] === 'sum(ti.qty*ti.unit_price)' || cols[1] === 'sum(ti.unit_price*ti.qty)';
    const gbOk = gbClean === 'p.sku' || gbClean === 'p.id,p.sku' || gbClean === 'p.sku,p.id';
    if (cols.length !== 2 || cols[0] !== 'p.sku' || !sumOk) {
      console.log('ERROR: Pastikan kolomnya p.sku dan SUM(ti.qty * ti.unit_price)');
    } else if (onClean !== 'p.id=ti.product_id' && onClean !== 'ti.product_id=p.id') {
      console.log('ERROR: Kondisi ON harus mencocokkan p.id = ti.product_id');
    } else if (!gbOk) {
      console.log('ERROR: Gunakan GROUP BY p.sku atau GROUP BY p.id, p.sku');
    } else {
      const map = new Map();
      for (const ti of transactionItems) {
        const p = products.find((x) => x.id === ti.product_id);
        if (p) map.set(p.sku, (map.get(p.sku) || 0) + ti.qty * ti.unit_price);
      }
      const dir = (m[4] || 'asc').toLowerCase();
      const entries = Array.from(map.entries()).sort((a, b) =>
        dir === 'desc' ? b[0].localeCompare(a[0]) : a[0].localeCompare(b[0])
      );
      for (const [sku, rev] of entries) console.log(sku + '|' + rev);
    }
  }
}`,
          expectedOutput: [
            'KPI-01|90000',
            'ROT-01|18000',
            'TEH-01|66000',
          ],
          hints: [
            'Jika kamu memakai `p.price`, omzet `KPI-01` akan salah menjadi `100000` dan `TEH-01` menjadi `75000`.',
            'Gunakan `SUM(ti.qty * ti.unit_price)` agar laporan sesuai uang yang benar-benar diterima kasir.',
          ],
          solution: `const products = [
  { id: 1, sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 50000 },
  { id: 2, sku: 'TEH-01', name: 'Teh Hijau 100g', price: 25000 },
  { id: 3, sku: 'ROT-01', name: 'Roti Gandum', price: 18000 },
];
const transactionItems = [
  { product_id: 1, qty: 2, unit_price: 45000 },
  { product_id: 2, qty: 3, unit_price: 22000 },
  { product_id: 3, qty: 1, unit_price: 18000 },
];

const sql = \`
  SELECT p.sku, SUM(ti.qty * ti.unit_price) AS historical_revenue
  FROM transaction_items ti
  INNER JOIN products p ON p.id = ti.product_id
  GROUP BY p.sku
  ORDER BY p.sku ASC;
\`;

const clean = sql
  .replace(/--[^\\n]*/g, '')
  .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
  .trim()
  .replace(/;+\\s*$/, '')
  .replace(/\\s+/g, ' ');

if (/p\\.price/i.test(clean)) {
  console.log('ERROR: BUG KEUANGAN! Jangan memakai p.price untuk laporan masa lalu, gunakan ti.unit_price!');
} else {
  const m1 = /^select\\s+(.+?)\\s+from\\s+transaction_items\\s+(?:as\\s+)?ti\\s+(?:inner\\s+)?join\\s+products\\s+(?:as\\s+)?p\\s+on\\s+(.+?)\\s+group\\s+by\\s+(.+?)\\s+order\\s+by\\s+p\\.sku(?:\\s+(asc|desc))?$/i.exec(clean);
  const m2 = /^select\\s+(.+?)\\s+from\\s+products\\s+(?:as\\s+)?p\\s+(?:inner\\s+)?join\\s+transaction_items\\s+(?:as\\s+)?ti\\s+on\\s+(.+?)\\s+group\\s+by\\s+(.+?)\\s+order\\s+by\\s+p\\.sku(?:\\s+(asc|desc))?$/i.exec(clean);
  const m = m1 || m2;
  if (!m) {
    console.log('ERROR: Gunakan SELECT p.sku, SUM(ti.qty * ti.unit_price) FROM transaction_items ti INNER JOIN products p ON p.id = ti.product_id GROUP BY p.sku ORDER BY p.sku ASC;');
  } else {
    const cols = m[1].split(',').map((s) => {
      const t = s.trim();
      const exp = /^([\\s\\S]+?)\\s+as\\s+[a-z_][a-z0-9_]*$/i.exec(t);
      if (exp) return exp[1].replace(/\\s+/g, '').toLowerCase();
      const imp = /^([\\s\\S]*?[a-z0-9_)])\\s+([a-z_][a-z0-9_]*)$/i.exec(t);
      if (imp && !/^(as|and|or|from|where|on|in|is|not|null)$/i.test(imp[2])) return imp[1].replace(/\\s+/g, '').toLowerCase();
      return t.replace(/\\s+/g, '').toLowerCase();
    });
    const onClean = m[2].replace(/\\s+/g, '').toLowerCase();
    const gbClean = m[3].replace(/\\s+/g, '').toLowerCase();
    const sumOk = cols[1] === 'sum(ti.qty*ti.unit_price)' || cols[1] === 'sum(ti.unit_price*ti.qty)';
    const gbOk = gbClean === 'p.sku' || gbClean === 'p.id,p.sku' || gbClean === 'p.sku,p.id';
    if (cols.length !== 2 || cols[0] !== 'p.sku' || !sumOk) {
      console.log('ERROR: Pastikan kolomnya p.sku dan SUM(ti.qty * ti.unit_price)');
    } else if (onClean !== 'p.id=ti.product_id' && onClean !== 'ti.product_id=p.id') {
      console.log('ERROR: Kondisi ON harus mencocokkan p.id = ti.product_id');
    } else if (!gbOk) {
      console.log('ERROR: Gunakan GROUP BY p.sku atau GROUP BY p.id, p.sku');
    } else {
      const map = new Map();
      for (const ti of transactionItems) {
        const p = products.find((x) => x.id === ti.product_id);
        if (p) map.set(p.sku, (map.get(p.sku) || 0) + ti.qty * ti.unit_price);
      }
      const dir = (m[4] || 'asc').toLowerCase();
      const entries = Array.from(map.entries()).sort((a, b) =>
        dir === 'desc' ? b[0].localeCompare(a[0]) : a[0].localeCompare(b[0])
      );
      for (const [sku, rev] of entries) console.log(sku + '|' + rev);
    }
  }
}`,
        },
      ],
      pitfalls: [
        {
          title: 'Menumpuk atribut pemasok langsung di dalam tabel products',
          mistake: 'Menyimpan supplier_phone dan supplier_city di setiap baris produk sehingga ketika nomor telepon berganti, ratusan baris harus diubah satu per satu.',
          industryFix: 'Terapkan 3NF dengan memisahkan tabel suppliers lalu simpan hanya supplier_id sebagai FOREIGN KEY di tabel products.',
        },
        {
          title: 'Menganggap semua duplikasi kolom pasti salah termasuk unit_price',
          mistake: 'Menghapus unit_price dari transaction_items demi normalisasi murni sehingga laporan omzet lama berubah setiap kali harga katalog naik.',
          industryFix: 'Pertahankan snapshot historis unit_price di transaction_items sebagai denormalisasi terkendali yang wajib untuk akurasi keuangan.',
        },
      ],
    },
  ],
  challenge: {
    title: 'Lengkapi Skema Snapshot & Laporan Penjualan TokoKarsa',
    fileName: 'laporan_tokokarsa.sql',
    language: 'sql',
    context:
      'Lengkapi 6 bagian kosong (`b1`–`b6`) pada cuplikan DDL `transaction_items` dan dua query laporan TokoKarsa agar tipe uang eksak, relasi FK terjaga, produk belum laku tertangkap, dan agregasi memakai klausa yang benar.',
    lines: [
      {
        lineNumber: 1,
        parts: [{ type: 'text', value: 'CREATE TABLE transaction_items (' }],
      },
      {
        lineNumber: 2,
        parts: [
          { type: 'text', value: '  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,' },
        ],
      },
      {
        lineNumber: 3,
        parts: [
          { type: 'text', value: '  unit_price ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: ' NOT NULL CHECK (unit_price >= 0),' },
        ],
      },
      {
        lineNumber: 4,
        parts: [
          { type: 'text', value: '  product_id BIGINT NOT NULL ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: ' ON DELETE RESTRICT' },
        ],
      },
      {
        lineNumber: 5,
        parts: [{ type: 'text', value: ');' }],
      },
      {
        lineNumber: 6,
        parts: [{ type: 'text', value: '' }],
      },
      {
        lineNumber: 7,
        parts: [{ type: 'text', value: 'SELECT p.sku, p.name FROM products p' }],
      },
      {
        lineNumber: 8,
        parts: [
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: ' transaction_items ti ON ti.product_id = p.id' },
        ],
      },
      {
        lineNumber: 9,
        parts: [
          { type: 'text', value: 'WHERE ti.id ' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: ';' },
        ],
      },
      {
        lineNumber: 10,
        parts: [{ type: 'text', value: '' }],
      },
      {
        lineNumber: 11,
        parts: [
          { type: 'text', value: 'SELECT p.sku, SUM(ti.qty * ti.unit_price) AS revenue' },
        ],
      },
      {
        lineNumber: 12,
        parts: [
          { type: 'text', value: 'FROM transaction_items ti INNER JOIN products p ON p.id = ti.product_id' },
        ],
      },
      {
        lineNumber: 13,
        parts: [
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: ' p.sku' },
        ],
      },
      {
        lineNumber: 14,
        parts: [
          { type: 'blank', blankId: 'b6' },
          { type: 'text', value: ' SUM(ti.qty) >= 2;' },
        ],
      },
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'tipe uang eksak',
        acceptedAnswers: ['BIGINT', 'NUMERIC(12, 2)', 'NUMERIC(12,2)', 'INTEGER'],
        hint: 'Gunakan tipe angka eksak untuk uang di PostgreSQL (bukan FLOAT), misalnya BIGINT atau NUMERIC(12, 2).',
        widthCh: 20,
      },
      b2: {
        id: 'b2',
        placeholder: 'rujukan FK ke products',
        acceptedAnswers: ['REFERENCES products(id)', 'REFERENCES products (id)'],
        hint: 'Kata kunci Foreign Key inline diikuti nama tabel induk dan kolom id-nya.',
        widthCh: 28,
      },
      b3: {
        id: 'b3',
        placeholder: 'jenis join',
        acceptedAnswers: ['LEFT JOIN', 'LEFT OUTER JOIN'],
        hint: 'Agar produk tanpa penjualan tetap muncul di hasil dengan nilai NULL di sisi ti.',
        widthCh: 18,
      },
      b4: {
        id: 'b4',
        placeholder: 'operator kosong',
        acceptedAnswers: ['IS NULL'],
        hint: 'Di SQL, perbandingan nilai kosong tidak boleh memakai tanda =.',
        widthCh: 19,
      },
      b5: {
        id: 'b5',
        placeholder: 'klausa grup',
        acceptedAnswers: ['GROUP BY'],
        hint: 'Klausa untuk mengelompokkan baris sebelum SUM() dihitung.',
        widthCh: 16,
      },
      b6: {
        id: 'b6',
        placeholder: 'filter agregat',
        acceptedAnswers: ['HAVING'],
        hint: 'Syarat yang mengandung SUM() tidak boleh ditaruh di WHERE.',
        widthCh: 18,
      },
    },
    expectedOutput: [
      'CREATE TABLE transaction_items aman dengan BIGINT/NUMERIC & FK ON DELETE RESTRICT',
      'Query produk belum laku memakai LEFT JOIN + IS NULL',
      'Query omzet kelompok memakai GROUP BY + HAVING SUM(ti.qty) >= 2',
    ],
  },
  scratchMission: {
    title: 'Misi SQL dari Nol: Skema TokoKarsa & 2 Laporan Penjualan',
    milestoneName: 'tokokarsa_schema_reports.sql',
    scenario:
      'Tulis satu file SQL PostgreSQL murni berisi 4 tabel inti TokoKarsa (`categories`, `products`, `transactions`, `transaction_items`), data awal 4 SKU seragam (`KPI-01`, `TEH-01`, `ROT-01`, `SUS-01`), serta dua query laporan utama (omzet terlaris dan produk belum laku). File ini dijalankan langsung di PostgreSQL (`psql` / pgAdmin 4 / DBeaver).',
    fileName: 'tokokarsa_schema_reports.sql',
    runnableInSandbox: false,
    requirements: [
      'Buat tabel categories dan products dengan PRIMARY KEY otomatis.',
      'Gunakan tipe uang eksak BIGINT atau NUMERIC(12, 2) dan waktu TIMESTAMPTZ (DILARANG FLOAT/REAL/DOUBLE).',
      'Pasang constraints NOT NULL, UNIQUE, serta CHECK (>= 0 untuk harga/stok/total dan > 0 untuk qty).',
      'Hubungkan relasi FOREIGN KEY (REFERENCES) beserta aturan ON DELETE.',
      'Buat tabel transactions (kolom wajib invoice_number) dan transaction_items ber-snapshot unit_price (gunakan penamaan modern, bukan nama kolom lama).',
      'Isi data awal (seed) ke tabel products memuat keempat SKU: KPI-01, TEH-01, ROT-01, SUS-01.',
      'Tulis 1 laporan agregasi penjualan memakai INNER JOIN (atau JOIN), GROUP BY, SUM(), dan HAVING.',
      'Tulis 1 laporan produk belum laku memakai LEFT JOIN, COALESCE(), dan IS NULL.',
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Buat tabel master categories & products',
        instruction:
          'Definisikan tabel categories (id, name UNIQUE) dan products (id, sku UNIQUE, name, price eksak, stock DEFAULT 0 CHECK, category_id FK, deleted_at TIMESTAMPTZ).',
        whyItMatters:
          'Tabel induk harus berdiri terlebih dahulu sebelum dirujuk oleh FOREIGN KEY.',
        syntaxTip: 'Gunakan BIGINT atau NUMERIC(12, 2) untuk price — jangan pernah FLOAT.',
        ruleIds: ['r1', 'r2', 'r3'],
      },
      {
        stepNumber: 2,
        title: 'Buat transactions & transaction_items ber-snapshot',
        instruction:
          'Definisikan tabel transactions (invoice_number UNIQUE, payment_method CHECK IN, total_amount, created_at TIMESTAMPTZ) dan transaction_items (FK transaction_id ON DELETE CASCADE, FK product_id ON DELETE RESTRICT, qty > 0, unit_price >= 0).',
        whyItMatters:
          'Menjaga relasi M:N tetap bersih sekaligus membekukan harga masa lalu di unit_price.',
        syntaxTip: 'Pasang UNIQUE (transaction_id, product_id) agar tidak ada SKU kembar di satu struk.',
        ruleIds: ['r4', 'r5'],
      },
      {
        stepNumber: 3,
        title: 'Masukkan data awal 4 SKU TokoKarsa',
        instruction:
          'Tambahkan INSERT INTO products berisi KPI-01, TEH-01, ROT-01, dan SUS-01.',
        whyItMatters:
          'Data contoh nyata memudahkan pengujian langsung kedua query laporan.',
        syntaxTip: 'Pisahkan beberapa baris VALUES dengan tanda koma dan kutip tunggal untuk teks.',
        ruleIds: ['r6'],
      },
      {
        stepNumber: 4,
        title: 'Tulis laporan agregasi & produk belum laku',
        instruction:
          'Buat query 1 (INNER JOIN + SUM + GROUP BY + HAVING) dan query 2 (LEFT JOIN + COALESCE + IS NULL).',
        whyItMatters:
          'Dua pola laporan ini adalah kebutuhan paling umum pemilik toko setiap hari.',
        syntaxTip: 'Hitung omzet memakai ti.unit_price, bukan p.price.',
        ruleIds: ['r7', 'r8'],
      },
    ],
    starterCode: `-- Tulis skema SQL TokoKarsa + seed 4 SKU + 2 query laporan di bawah ini.
-- Komentar seperti baris ini tidak dihitung sebagai jawaban oleh rubrik!
/* Komentar blok juga diabaikan otomatis saat dinilai. */

-- TODO 1: CREATE TABLE categories dan products (uang BIGINT/NUMERIC, waktu TIMESTAMPTZ)
-- TODO 2: CREATE TABLE transactions (invoice_number) dan transaction_items (unit_price, FK ON DELETE)
-- TODO 3: INSERT INTO products untuk KPI-01, TEH-01, ROT-01, SUS-01
-- TODO 4: Query omzet (INNER JOIN + GROUP BY + SUM + HAVING)
-- TODO 5: Query produk belum laku (LEFT JOIN + COALESCE + IS NULL)
`,
    solutionCode: `CREATE TABLE categories (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE products (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  sku TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  price BIGINT NOT NULL CHECK (price >= 0),
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  category_id BIGINT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  deleted_at TIMESTAMPTZ
);

CREATE TABLE transactions (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  invoice_number TEXT NOT NULL UNIQUE,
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

INSERT INTO categories (name)
VALUES ('Minuman'), ('Makanan');

INSERT INTO products (sku, name, price, stock, category_id)
VALUES ('KPI-01', 'Kopi Arabika 250g', 45000, 12, 1),
       ('TEH-01', 'Teh Hijau 100g', 22000, 20, 1),
       ('ROT-01', 'Roti Gandum', 18000, 15, 2),
       ('SUS-01', 'Susu Oat 1L', 35000, 8, 1);

-- Laporan 1: Produk terlaris dengan omzet minimal 30.000
SELECT p.sku, p.name, SUM(ti.qty) AS total_qty, SUM(ti.qty * ti.unit_price) AS total_revenue
FROM transaction_items ti
INNER JOIN products p ON p.id = ti.product_id
GROUP BY p.id, p.sku, p.name
HAVING SUM(ti.qty * ti.unit_price) >= 30000
ORDER BY total_revenue DESC;

-- Laporan 2: Produk aktif yang belum terjual sama sekali
SELECT p.sku, p.name, COALESCE(SUM(ti.qty), 0) AS qty_sold
FROM products p
LEFT JOIN transaction_items ti ON ti.product_id = p.id
WHERE p.deleted_at IS NULL AND ti.id IS NULL
GROUP BY p.id, p.sku, p.name
ORDER BY p.sku ASC;
`,
    rules: [
      {
        id: 'r1',
        label: 'Membuat tabel categories dan products dengan PRIMARY KEY',
        anyPatterns: [],
        allRegexPatterns: [
          'create\\s+table\\s+categories\\b',
          'create\\s+table\\s+products\\b',
          'primary\\s+key',
        ],
      },
      {
        id: 'r2',
        label: 'Tipe uang eksak (BIGINT/NUMERIC/DECIMAL) & waktu TIMESTAMPTZ tanpa FLOAT/REAL/DOUBLE',
        anyPatterns: [],
        patternGroups: [['timestamptz', 'timestamp with time zone']],
        allRegexPatterns: [
          '\\b(?:bigint|numeric|decimal)\\b',
          '^(?![\\s\\S]*\\b(?:float|real|double)\\b)',
        ],
        forbiddenPatterns: [' float ', ' real ', ' double '],
      },
      {
        id: 'r3',
        label: 'Constraints NOT NULL, UNIQUE, dan CHECK (>= 0 / > 0)',
        anyPatterns: [],
        allPatterns: ['not null', 'unique', 'check'],
        allRegexPatterns: ['check\\s*\\([^)]*>=\\s*0', 'check\\s*\\([^)]*>\\s*0'],
      },
      {
        id: 'r4',
        label: 'Relasi FOREIGN KEY (REFERENCES) beserta aturan ON DELETE',
        anyPatterns: [],
        allPatterns: ['references', 'on delete'],
        patternGroups: [['on delete restrict', 'on delete cascade', 'on delete set null']],
      },
      {
        id: 'r5',
        label: 'Tabel transactions (invoice_number) & transaction_items (snapshot unit_price)',
        anyPatterns: [],
        allRegexPatterns: [
          'create\\s+table\\s+transactions\\b',
          'create\\s+table\\s+transaction_items\\b',
        ],
        allPatterns: ['invoice_number', 'unit_price'],
        forbiddenPatterns: ['unit_price_' + 'at_sale', 'invoice_' + 'no'],
      },
      {
        id: 'r6',
        label: 'Seed INSERT INTO products memuat KPI-01, TEH-01, ROT-01, SUS-01',
        anyPatterns: [],
        allRegexPatterns: ['insert\\s+into\\s+products\\b'],
        allPatterns: ['kpi-01', 'teh-01', 'rot-01', 'sus-01'],
      },
      {
        id: 'r7',
        label: 'Laporan agregasi penjualan memakai JOIN, GROUP BY, SUM(), dan HAVING',
        anyPatterns: [],
        allRegexPatterns: ['\\bjoin\\b', 'group\\s+by', 'sum\\s*\\(', '\\bhaving\\b'],
      },
      {
        id: 'r8',
        label: 'Laporan produk belum laku memakai LEFT JOIN, COALESCE(), dan IS NULL',
        anyPatterns: [],
        allRegexPatterns: ['left\\s+(?:outer\\s+)?join\\b', 'coalesce\\s*\\(', '\\bis\\s+null\\b'],
      },
    ],
    expectedOutput: [
      '4 tabel relasional TokoKarsa berhasil dibuat tanpa FLOAT',
      'Seed 4 SKU seragam tersimpan (KPI-01, TEH-01, ROT-01, SUS-01)',
      'Laporan agregasi & produk belum laku siap dijalankan di psql / pgAdmin 4 / DBeaver',
    ],
  },
  quiz: [
    {
      id: 'f14-q1',
      question:
        'Apa perbedaan utama antara perintah SQL biasa dan meta-command di dalam terminal psql?',
      options: [
        'Meta-command diawali backslash (\\) tanpa titik koma, sedangkan SQL diakhiri titik koma (;)',
        'Meta-command selalu ditulis huruf kapital penuh, sedangkan perintah SQL wajib huruf kecil',
        'Meta-command dipakai khusus untuk menghapus tabel, sedangkan SQL hanya membaca data katalog',
        'Meta-command hanya bisa berjalan di pgAdmin 4, sedangkan SQL hanya aktif di terminal psql',
      ],
      correctIndex: 0,
      explanation:
        'Meta-command psql seperti \\l, \\c tokokarsa_dev, \\dt, dan \\q adalah perintah pintas milik psql sehingga tidak membutuhkan titik koma di akhir baris.',
    },
    {
      id: 'f14-q2',
      question:
        'Kombinasi tipe data PostgreSQL mana yang paling tepat untuk kolom harga Rupiah dan waktu pembuatan transaksi?',
      options: [
        'FLOAT untuk kolom harga Rupiah dan TIMESTAMP polos untuk waktu transaksi lokal',
        'BIGINT atau NUMERIC(12, 2) untuk harga dan TIMESTAMPTZ untuk waktu transaksi',
        'DOUBLE PRECISION untuk harga dan TEXT berformat DD-MM-YYYY untuk waktu transaksi',
        'REAL untuk harga Rupiah dan INTEGER untuk menyimpan jam serta menit transaksi',
      ],
      correctIndex: 1,
      explanation:
        'Tipe pecahan biner (FLOAT/REAL/DOUBLE) menimbulkan selisih pembulatan pada uang. Gunakan BIGINT atau NUMERIC(12, 2) untuk uang serta TIMESTAMPTZ agar zona waktu selalu aman.',
    },
    {
      id: 'f14-q3',
      question:
        'Mengapa pencarian WHERE name LIKE \'%kopi%\' di PostgreSQL bisa gagal menemukan baris \'Kopi Arabika 250g\'?',
      options: [
        'Karena tanda persen (%) di PostgreSQL hanya cocok dengan angka bukan huruf alfabet',
        'Karena kolom name wajib memakai tipe NUMERIC agar bisa dicari memakai operator LIKE',
        'Karena LIKE di PostgreSQL peka huruf besar/kecil sehingga lebih tepat memakai ILIKE',
        'Karena perintah pencarian teks wajib selalu didahului klausa GROUP BY terlebih dahulu',
      ],
      correctIndex: 2,
      explanation:
        'Operator LIKE di PostgreSQL bersifat case-sensitive. Gunakan ILIKE untuk pencarian potongan teks yang mengabaikan perbedaan huruf kapital.',
    },
    {
      id: 'f14-q4',
      question:
        'Pada pola soft delete dengan kolom deleted_at TIMESTAMPTZ, query mana yang benar untuk membaca seluruh produk yang masih aktif?',
      options: [
        'DELETE FROM products WHERE deleted_at = NULL;',
        'SELECT sku, name FROM products WHERE deleted_at = NULL;',
        'UPDATE products SET deleted_at = NOW() ORDER BY sku ASC;',
        'SELECT sku, name FROM products WHERE deleted_at IS NULL;',
      ],
      correctIndex: 3,
      explanation:
        'Di SQL, nilai kosong (NULL) tidak pernah cocok dengan tanda sama dengan (=). Gunakan IS NULL untuk produk aktif dan IS NOT NULL untuk produk yang sudah diarsipkan.',
    },
    {
      id: 'f14-q5',
      question:
        'Mengapa query SELECT category, SUM(stock) FROM products WHERE SUM(stock) >= 20 GROUP BY category; ditolak PostgreSQL?',
      options: [
        'Karena fungsi SUM() hanya menerima kolom bertipe TEXT pada mesin database PostgreSQL',
        'Karena WHERE jalan sebelum GROUP BY sehingga filter agregat wajib memakai HAVING',
        'Karena klausa GROUP BY dilarang dipakai bersamaan dengan kolom bernama category',
        'Karena kata kunci ORDER BY harus selalu ditulis di antara WHERE dan GROUP BY',
      ],
      correctIndex: 1,
      explanation:
        'Urutan eksekusi PostgreSQL adalah FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY. Pada tahap WHERE, penjumlahan kelompok belum ada sehingga syarat SUM() wajib ditulis di HAVING.',
    },
    {
      id: 'f14-q6',
      question:
        'Bagaimana cara yang benar memodelkan relasi Many-to-Many (M:N) antara tabel transactions dan tabel products?',
      options: [
        'Menyimpan daftar SKU dipisahkan koma di satu kolom teks pada tabel transactions',
        'Menambahkan kolom transaction_id tunggal di dalam tabel master products',
        'Membuat tabel penghubung transaction_items yang menyimpan kedua FOREIGN KEY tersebut',
        'Menggabungkan seluruh kolom transactions dan products menjadi satu tabel besar',
      ],
      correctIndex: 2,
      explanation:
        'Relasi M:N dipecah menjadi dua relasi 1:N lewat tabel penghubung (junction table) seperti transaction_items yang merujuk ke transactions(id) dan products(id).',
    },
    {
      id: 'f14-q7',
      question:
        'Aturan ON DELETE mana yang paling aman untuk FOREIGN KEY product_id di tabel transaction_items agar riwayat struk tetap utuh?',
      options: [
        'ON DELETE RESTRICT agar produk yang sudah terjual tidak terhapus permanen',
        'ON DELETE CASCADE agar seluruh riwayat item struk ikut terhapus saat produk dibuang',
        'Menghapus seluruh FOREIGN KEY supaya produk lama bisa dibersihkan tanpa peringatan',
        'Memakai tipe TEXT tanpa relasi tabel agar transaksi tidak terhubung ke produk',
      ],
      correctIndex: 0,
      explanation:
        'ON DELETE RESTRICT menolak penghapusan permanen produk yang masih dirujuk oleh transaction_items sehingga laporan penjualan masa lalu tetap utuh.',
    },
    {
      id: 'f14-q8',
      question:
        'Pemilik toko meminta laporan SEMUA produk aktif beserta total unit terjualnya (tampil 0 bila belum pernah laku). Kombinasi apa yang wajib dipakai?',
      options: [
        'INNER JOIN dengan syarat WHERE ti.qty > 0 agar baris kosong tidak tampil',
        'CROSS JOIN antara semua tabel katalog tanpa menyertakan kondisi ON',
        'SELECT * FROM transaction_items tanpa menggabungkan tabel products',
        'LEFT JOIN dari products ke transaction_items ditambah COALESCE(SUM(ti.qty), 0)',
      ],
      correctIndex: 3,
      explanation:
        'LEFT JOIN mempertahankan seluruh produk termasuk yang belum laku (sisi ti bernilai NULL), lalu COALESCE mengubah hasil SUM yang NULL menjadi angka 0 yang rapi.',
    },
    {
      id: 'f14-q9',
      question:
        'Apa akibatnya jika kamu menaruh filter milik tabel kanan (misal t.payment_method = \'QRIS\') di klausa WHERE saat memakai LEFT JOIN?',
      options: [
        'PostgreSQL otomatis mengurutkan hasil dari nilai transaksi terbesar ke terkecil',
        'Baris NULL dari tabel kanan ikut terbuang sehingga LEFT JOIN berubah jadi INNER JOIN',
        'Semua kolom angka di tabel products berubah menjadi tipe pecahan FLOAT',
        'Klausa GROUP BY diabaikan dan seluruh produk dijumlahkan menjadi satu baris',
      ],
      correctIndex: 1,
      explanation:
        'Saat filter tabel kanan ditulis di WHERE, baris tanpa pasangan (yang nilainya NULL) gagal lolos syarat tersebut. Taruh syarat tabel kanan di dalam klausa ON bila ingin tetap menjaga semua baris kiri.',
    },
    {
      id: 'f14-q10',
      question:
        'Mengapa kita sengaja menyalin harga resmi ke kolom unit_price di tabel transaction_items meskipun kolom price sudah ada di tabel products?',
      options: [
        'Karena SQL melarang perkalian kolom yang berasal dari dua tabel berbeda saat JOIN',
        'Karena normalisasi 1NF mewajibkan setiap kolom angka disalin minimal ke dua tabel',
        'Agar laporan struk masa lalu tetap sama walau harga master di products naik',
        'Agar kolom price di tabel products bisa dihapus setelah transaksi pertama selesai',
      ],
      correctIndex: 2,
      explanation:
        'Menyimpan snapshot unit_price pada transaction_items adalah denormalisasi terkendali yang wajib untuk akurasi histori keuangan dan pembukuan kasir.',
    },
  ],
};
