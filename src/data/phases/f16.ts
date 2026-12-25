import type { RawPhaseModule } from '../../types';

export const PHASE_F16: RawPhaseModule = {
  id: 16,
  blockId: 'D',
  status: 'ready',
  layer: 'Blok D · Backend & Database',
  title: 'Full-Stack Pertama: Menyambungkan Semuanya',
  shortTitle: 'Full-Stack Pertama',
  subtitle:
    'Menyambungkan seluruh lapisan menjadi aplikasi full-stack nyata TokoKarsa: struktur client/server & 3 proses lokal, koneksi pg Pool & BIGINT, kontrak REST API, validasi manual & error handler, arsitektur berlapis 4 lapis, .env fail-fast + CORS whitelist + Vite proxy, CRUD React ↔ API, pagination/filter/search end-to-end (useSearchParams & AbortController), serta dokumentasi OpenAPI 3.1/Swagger UI di /api/docs dan versioning /api/v1.',
  estimatedMinutes: 1440,
  posMilestone:
    'Aplikasi Manajemen Produk TokoKarsa Full-Stack (React + Express + PostgreSQL + Swagger /api/docs)',
  objectives: [
    'Menata proyek full-stack nyata dalam folder terpisah `client/` (Vite `:5173`) dan `server/` (Express `:4000`) terhubung ke PostgreSQL 16 (`:5432`) serta mendiagnosa error lewat 3 Jendela Bukti.',
    'Menghubungkan Node.js ke PostgreSQL memakai `pg.Pool`, parameterized query `$1/$2`, konversi `BIGINT`/`COUNT(*)` ke `number`, transaksi `try/finally`, serta kontrak REST API dan validasi manual bertipe.',
    'Memisahkan backend ke 4 lapisan bersih (`Route → Controller → Service → Repository`) tanpa mencampur SQL di Controller maupun objek Express di Service.',
    'Menerapkan validasi `.env` *fail-fast* saat startup, membedakan `.env` vs `.env.example` vs `VITE_*`, serta membedakan peran Vite proxy `/api` di development vs CORS whitelist di produksi.',
    'Menyambungkan React ke API Express + PostgreSQL asli untuk CRUD lengkap produk (termasuk soft-delete `deleted_at IS NULL`) sambil menjaga 4 kondisi UI (`loading`/`error`/`empty`/`ready`) dan anti double-submit.',
    'Membangun pagination, filter, dan search end-to-end (`useSearchParams`, `AbortController`, `ILIKE`, whitelist `ORDER BY`, `LIMIT/OFFSET`) serta menayangkan dokumentasi interaktif OpenAPI 3.1 di `/api/docs` untuk API berversi `/api/v1`.',
  ],
  simulatorId: 'local-setup',
  simulatorTitle: 'Simulator Dapur Lokal 3-Proses (:5173 ↔ :4000 ↔ :5432), CORS & Audit .env',
  simulatorSubtitle:
    'Uji sakelar Vite (:5173), Express (:4000), dan PostgreSQL (:5432), bandingkan Vite proxy `/api` vs CORS whitelist, picu validasi fail-fast `DATABASE_URL`, serta audit keamanan `.env`, `.env.example`, dan `VITE_*`.',
  submodules: [
    {
      id: 'f16-m1',
      code: '16.1',
      title: 'Struktur Proyek Full-Stack: client/, server/ & 3 Proses Lokal',
      summary:
        'Setelah ini kamu bisa menata proyek full-stack TokoKarsa dalam folder terpisah client/ dan server/, mengelola dua package.json, serta menjalankan dan mendiagnosa 3 proses lokal (Vite, Express, PostgreSQL).',
      estimatedMinutes: 35,
      architectureBlueprint: {
        whatWeBuild:
          'Satu folder induk repositori Git (`tokokarsa-pos/`) yang memisahkan tegas aplikasi tampilan (`client/`), server API (`server/`), serta layanan database PostgreSQL 16 di port `5432`.',
        whyArchitecturally:
          'Memisahkan `client/` dan `server/` menjaga agar driver database (`pg`) dan kode server (`express`) tidak pernah ikut terbundel ke JavaScript yang diunduh browser pengguna. Arah komunikasi selalu satu jalur resmi: Browser React ↔ HTTP JSON Express `:4000` ↔ TCP SQL PostgreSQL `:5432`.',
        componentsNeeded: [
          {
            component: 'tokokarsa-pos/client/ (Vite + React)',
            purpose:
              'Antarmuka kasir dan manajemen produk yang berjalan di browser melalui dev server Vite pada port lokal `5173`.',
          },
          {
            component: 'tokokarsa-pos/server/ (Express + pg)',
            purpose:
              'Backend Node.js TypeScript pada port lokal `4000` yang menerima HTTP JSON dan mengakses PostgreSQL.',
          },
          {
            component: 'PostgreSQL 16 (:5432)',
            purpose:
              'Mesin database permanen yang menyimpan tabel `categories`, `suppliers`, `products`, `transactions`, dan `transaction_items`.',
          },
          {
            component: '.gitignore di folder induk',
            purpose:
              'Mencegah folder raksasa `node_modules/` dan hasil build `dist/` masuk ke riwayat Git.',
          },
        ],
      },
      windowsPowerShellNote:
        'Di Windows PowerShell 5.1 bawaan, operator penggabung perintah `&&` ditolak dengan error `The token && is not a valid statement separator`. Selalu ketik satu perintah per baris lalu tekan Enter! Gunakan `npm.cmd` agar tidak terbentur kebijakan eksekusi skrip PowerShell. Saat Vite atau Express sedang menyala, tab terminal memang sengaja "terkunci" menjaga proses—klik tombol `+` untuk membuka tab terminal baru.',
      paragraphs: [
        'Pada F11–F12 kamu membangun antarmuka React dengan data dummy/tiruan. Pada F13 kamu membangun API Express dengan array *in-memory*. Pada F14–F15 kamu merancang skema dan query PostgreSQL yang matang (`categories`, `suppliers`, `products`, `transactions`, `transaction_items`). Sekarang di F16, ketiga potongan itu akan dirakit menjadi satu aplikasi full-stack nyata di laptopmu.',
        'Langkah pertama seorang engineer sebelum menulis kode sambungan adalah menata **struktur folder** yang rapi. Kita membuat satu folder induk repositori Git bernama `tokokarsa-pos/`, lalu membelahnya menjadi dua ruangan kerja terpisah: **`client/`** (berisi React + Vite + Tailwind untuk layar pengguna) dan **`server/`** (berisi Express + TypeScript + driver `pg` untuk logika belakang layar). Pemisahan ini bukan sekadar estetika: browser tidak boleh dan secara teknis tidak mampu membuka koneksi TCP mentah ke PostgreSQL `:5432`, apalagi membawa kode server ke dalam file bundle publik.',
        'Konsekuensinya, proyekmu punya **dua file `package.json`** yang berdiri sendiri: satu di `client/package.json` dan satu di `server/package.json`. Di setiap file ada tiga bagian utama: `dependencies` (paket yang dibutuhkan saat aplikasi berjalan, misal `react` di client atau `express` dan `pg` di server), `devDependencies` (alat bantu saat pengembangan seperti `typescript`, `tsx`, dan `@types/*`), serta `scripts` (pintasan seperti `npm.cmd run dev`). Selalu periksa folder kerja aktif (`cwd`) di prompt terminal sebelum menjalankan perintah `npm.cmd`—menjalankan `npm.cmd run dev` di folder induk saat `package.json` ada di `server/` akan memicu error `ENOENT: Could not read package.json`.',
        'Setiap kali kamu menjalankan `npm.cmd install`, npm mengunduh paket ke folder `node_modules/` dan mengunci pohon versinya di `package-lock.json`. Simpan `package.json` dan `package-lock.json` di Git supaya semua laptop memasang versi yang persis sama, tetapi **wajib** masukkan `node_modules/` dan `dist/` ke `.gitignore` di folder induk karena ukurannya sangat besar dan selalu bisa dibangun ulang kapan saja.',
        'Saat mengembangkan aplikasi full-stack secara lokal, selalu ingat bahwa ada **3 proses independen** yang harus sama-sama hidup: (1) **PostgreSQL 16** di `localhost:5432` (berjalan di latar belakang sebagai servis Windows atau layanan sistem), (2) **Express API** di `localhost:4000` (menjaga tab Terminal 1 lewat `tsx watch`), dan (3) **Vite Dev Server** di `localhost:5173` (menjaga tab Terminal 2). Jika satu saja mati, alur end-to-end akan putus. Biasakan pula menyisakan tab Terminal 3 yang bebas untuk perintah Git dan inspeksi.',
        'Ketika muncul error merah, jangan menebak-nebak—gunakan aturan **3 Jendela Bukti**: (1) **DevTools Console** (`F12`) jika layar React putih kosong (*blank screen*) atau ada `TypeError` di browser; (2) **DevTools Network** (filter *Fetch/XHR*) jika tombol diklik tetapi data tidak berubah, untuk melihat status HTTP (`400`, `404`, `409`, `500`) atau `ERR_CONNECTION_REFUSED` bila Express `:4000` belum hidup; dan (3) **Terminal Server Express** jika Network mengembalikan `500`, jika database mati (`ECONNREFUSED 127.0.0.1:5432`), atau jika port `:4000` bentrok (`EADDRINUSE`).',
        'Coba sendiri: kerjakan 3 latihan TypeScript di bawah ini untuk mengaudit penempatan paket `client/` vs `server/`, mendiagnosa kesehatan 3 proses lokal sesuai urutan alur request, serta memilih jendela bukti debugging dan memvalidasi isi `.gitignore`.',
      ],
      analogy:
        'Bayangkan sebuah kedai kopi TokoKarsa modern: **`client/`** adalah meja kasir dan etalase di ruang depan tempat pelanggan melihat menu; **`server/`** adalah dapur belakang tempat barista memeriksa pesanan dan mengambil bahan; **`PostgreSQL`** adalah gudang terkunci di ruang paling belakang. Pelanggan tidak pernah masuk langsung ke gudang (`:5432`), melainkan memesan lewat kasir (`:5173`) yang meneruskan pesanan ke dapur (`:4000`).',
      bullets: [
        'Pisahkan `client/` dan `server/` dalam satu repositori Git `tokokarsa-pos/` agar kode UI dan kode server/database tidak tercampur.',
        'Dua folder berarti dua `package.json` dan dua `node_modules/`—selalu cek posisi folder aktif (`cwd`) sebelum mengetik `npm.cmd`.',
        '3 proses lokal wajib hidup bersamaan: PostgreSQL (`5432`), Express (`4000`), dan Vite (`5173`).',
        'Commit `package.json` dan `package-lock.json` ke Git, tetapi abaikan `node_modules/` dan `dist/` di `.gitignore`.',
        'Gunakan 3 Jendela Bukti saat error: DevTools Console (UI/JS blank), DevTools Network (HTTP gagal/404/409), dan Terminal Server (500/DB mati/port bentrok).',
      ],
      table: {
        caption: 'Peta 3 Proses Lokal & Tanggung Jawab Folder TokoKarsa POS',
        headers: ['Komponen / Folder', 'Proses & Port Lokal', 'Paket Utama', 'Bukti Error Khas'],
        rows: [
          [
            '`tokokarsa-pos/client/`',
            'Vite Dev Server (`localhost:5173`)',
            '`react`, `react-dom`, `vite`',
            'Layar blank / `Uncaught TypeError` di DevTools Console',
          ],
          [
            '`tokokarsa-pos/server/`',
            'Node.js + Express (`localhost:4000`)',
            '`express`, `pg`, `tsx`',
            '`ERR_CONNECTION_REFUSED` di Network / `EADDRINUSE` di Terminal',
          ],
          [
            'Mesin PostgreSQL 16',
            'Servis latar belakang (`localhost:5432`)',
            'Database `tokokarsa_dev`',
            '`ECONNREFUSED 127.0.0.1:5432` di Terminal Server',
          ],
          [
            '`tokokarsa-pos/.gitignore`',
            'Aturan Git (tanpa proses)',
            'Abaikan `node_modules/`, `dist/`',
            'Folder ribuan file paket tidak sengaja masuk `git status`',
          ],
        ],
      },
      dissectedCode: {
        title: 'Bedah Perintah PowerShell 5.1 Menyiapkan Struktur Full-Stack (1 Perintah per Baris)',
        language: 'bash',
        caption:
          'Salin satu per satu baris perintah tanpa operator `&&` agar aman di Windows PowerShell 5.1 maupun macOS/Linux.',
        lines: [
          {
            code: 'mkdir tokokarsa-pos',
            syntaxFocus: 'Buat folder induk repositori',
            explanation: 'Membuat direktori utama tempat `client/` dan `server/` tinggal bersama.',
            whyUsed: 'Menyatukan riwayat perubahan antarmuka dan API dalam satu proyek.',
          },
          {
            code: 'cd tokokarsa-pos',
            syntaxFocus: 'Masuk ke folder induk',
            explanation: 'Memindahkan lokasi kerja aktif (`cwd`) terminal ke dalam `tokokarsa-pos/`.',
            whyUsed: 'Ditulis di baris terpisah tanpa `&&` agar PowerShell 5.1 tidak error sintaks.',
          },
          {
            code: 'git init -b main',
            syntaxFocus: 'Inisialisasi Git cabang main',
            explanation: 'Membuat repositori Git baru langsung pada cabang `main`.',
            whyUsed: 'Menjaga konsistensi nama cabang utama sejak awal proyek.',
          },
          {
            code: 'mkdir server',
            syntaxFocus: 'Buat ruang kerja backend',
            explanation: 'Menyiapkan subfolder khusus Express dan driver PostgreSQL.',
            whyUsed: 'Menghindari pencampuran dependensi server dengan kode UI.',
          },
          {
            code: 'cd server',
            syntaxFocus: 'Masuk ke server/',
            explanation: 'Menggeser `cwd` ke dalam `server/` sebelum memanggil `npm.cmd`.',
            whyUsed: 'Agar `package.json` dan `node_modules/` server terpasang tepat sasaran.',
          },
          {
            code: 'npm.cmd init -y',
            syntaxFocus: 'Buat server/package.json otomatis',
            explanation: 'Menghasilkan file manifest Node.js awal dengan opsi default (`-y`).',
            whyUsed: 'Memakai `npm.cmd` agar aman di PowerShell Windows.',
          },
          {
            code: 'npm.cmd install express pg',
            syntaxFocus: 'Runtime dependencies backend',
            explanation: 'Memasang framework HTTP (`express`) dan driver PostgreSQL (`pg`).',
            whyUsed: 'Dua paket inti untuk menyambungkan API ke database `tokokarsa_dev`.',
          },
          {
            code: 'npm.cmd install -D typescript tsx @types/node @types/express @types/pg',
            syntaxFocus: 'DevDependencies TypeScript',
            explanation: 'Memasang kompiler TS, runner `tsx`, dan definisi tipe resmi untuk pengembangan.',
            whyUsed: 'Flag `-D` menandai paket hanya dipakai saat ngoding, bukan runtime produksi.',
          },
          {
            code: 'cd ..',
            syntaxFocus: 'Kembali ke folder induk',
            explanation: 'Naik satu tingkat dari `server/` kembali ke `tokokarsa-pos/`.',
            whyUsed: 'Jangan sampai `client/` tidak sengaja terbuat di dalam `server/client/`!',
          },
          {
            code: 'npm.cmd create vite@latest client -- --template react-ts',
            syntaxFocus: 'Rakit frontend React + TS',
            explanation: 'Membuat subfolder `client/` berisi proyek Vite + React + TypeScript.',
            whyUsed: 'Vite langsung menyediakan dev server cepat pada port lokal `5173`.',
          },
          {
            code: '# Isi file .gitignore di tokokarsa-pos/:\n# node_modules/\n# dist/',
            syntaxFocus: 'Daftar abaikan Git',
            explanation: 'Buat file `.gitignore` lewat panel kiri VS Code (UTF-8) berisi minimal `node_modules/` dan `dist/`.',
            whyUsed: 'Hindari `echo node_modules/ > .gitignore` di PowerShell 5.1 karena menghasilkan encoding UTF-16 LE BOM.',
          },
        ],
      },
      exercises: [
        {
          id: 'f16-m1-ex1',
          title: 'Audit Penempatan Paket (client/ vs server/)',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `auditPackagePlacement(pkgName: string, folder: PackageFolder): string` untuk memverifikasi apakah sebuah paket diletakkan di folder yang tepat.\n\nAturan kembalian persis (case-insensitive pada `pkgName` setelah `.trim()`):\n- `typescript` -> `"OK"` (di `client` maupun `server`)\n- `pg` di `client` -> `"TOLAK:DATABASE_DI_CLIENT"`; di `server` -> `"OK"`\n- `express` di `client` -> `"TOLAK:SERVER_DI_CLIENT"`; di `server` -> `"OK"`\n- `react`, `react-dom`, atau `react-router-dom` di `server` -> `"TOLAK:UI_DI_SERVER"`; di `client` -> `"OK"`\n- paket selain daftar di atas -> `"TOLAK:TIDAK_DIKENAL"`\n\nOutput yang dicetak oleh kode uji per baris harus persis: `<folder>:<pkgName>=><hasil>`.',
          starterCode: `type PackageFolder = 'client' | 'server';

function auditPackagePlacement(pkgName: string, folder: PackageFolder): string {
  // TODO: normalisasi pkgName (trim + toLowerCase) lalu kembalikan hasil audit persis sesuai instruksi
  return '';
}

const checks: Array<{ pkg: string; folder: PackageFolder }> = [
  { pkg: 'pg', folder: 'client' },
  { pkg: 'pg', folder: 'server' },
  { pkg: 'express', folder: 'client' },
  { pkg: 'react', folder: 'server' },
  { pkg: 'react-router-dom', folder: 'client' },
  { pkg: 'typescript', folder: 'server' },
  { pkg: 'mystery-pkg', folder: 'client' },
];

for (const c of checks) {
  console.log(c.folder + ':' + c.pkg + '=>' + auditPackagePlacement(c.pkg, c.folder));
}`,
          expectedOutput: [
            'client:pg=>TOLAK:DATABASE_DI_CLIENT',
            'server:pg=>OK',
            'client:express=>TOLAK:SERVER_DI_CLIENT',
            'server:react=>TOLAK:UI_DI_SERVER',
            'client:react-router-dom=>OK',
            'server:typescript=>OK',
            'client:mystery-pkg=>TOLAK:TIDAK_DIKENAL',
          ],
          hints: [
            'Normalisasi nama paket dulu dengan `const name = pkgName.trim().toLowerCase();`',
            'Cek paket `typescript` pertama, lalu cabang `pg`, `express`, dan array UI (`react`, `react-dom`, `react-router-dom`).',
            'Jika tidak cocok dengan daftar paket mana pun, kembalikan `"TOLAK:TIDAK_DIKENAL"`.',
          ],
          solution: `type PackageFolder = 'client' | 'server';

function auditPackagePlacement(pkgName: string, folder: PackageFolder): string {
  const name = pkgName.trim().toLowerCase();
  if (name === 'typescript') return 'OK';
  if (name === 'pg') {
    return folder === 'client' ? 'TOLAK:DATABASE_DI_CLIENT' : 'OK';
  }
  if (name === 'express') {
    return folder === 'client' ? 'TOLAK:SERVER_DI_CLIENT' : 'OK';
  }
  if (name === 'react' || name === 'react-dom' || name === 'react-router-dom') {
    return folder === 'server' ? 'TOLAK:UI_DI_SERVER' : 'OK';
  }
  return 'TOLAK:TIDAK_DIKENAL';
}

const checks: Array<{ pkg: string; folder: PackageFolder }> = [
  { pkg: 'pg', folder: 'client' },
  { pkg: 'pg', folder: 'server' },
  { pkg: 'express', folder: 'client' },
  { pkg: 'react', folder: 'server' },
  { pkg: 'react-router-dom', folder: 'client' },
  { pkg: 'typescript', folder: 'server' },
  { pkg: 'mystery-pkg', folder: 'client' },
];

for (const c of checks) {
  console.log(c.folder + ':' + c.pkg + '=>' + auditPackagePlacement(c.pkg, c.folder));
}`,
        },
        {
          id: 'f16-m1-ex2',
          title: 'Diagnosa Kesehatan 3 Proses Lokal (Vite, Express, PostgreSQL)',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `diagnoseLocalStack(status: LocalStackStatus): string` yang memeriksa 3 proses lokal TokoKarsa sesuai urutan prioritas dari depan ke belakang:\n1. Jika `!status.viteRunning` -> `"MATI:VITE_5173->Jalankan npm.cmd run dev di folder client/"`\n2. Jika `!status.expressRunning` -> `"MATI:EXPRESS_4000->Jalankan npm.cmd run dev di folder server/"`\n3. Jika `!status.postgresRunning` -> `"MATI:POSTGRES_5432->Nyalakan servis PostgreSQL 16 di komputer lokal"`\n4. Jika ketiganya hidup -> `"SEHAT:3-PROSES(5173->4000->5432)"`\n\nOutput yang dicetak per baris harus persis: `<label>|<hasil>`.',
          starterCode: `interface LocalStackStatus {
  viteRunning: boolean;
  expressRunning: boolean;
  postgresRunning: boolean;
}

function diagnoseLocalStack(status: LocalStackStatus): string {
  // TODO: cek urutan Vite (5173) -> Express (4000) -> PostgreSQL (5432)
  return '';
}

const scenarios: Array<{ label: string; status: LocalStackStatus }> = [
  { label: 'SEMUA_MATI', status: { viteRunning: false, expressRunning: false, postgresRunning: false } },
  { label: 'DB_MATI', status: { viteRunning: true, expressRunning: true, postgresRunning: false } },
  { label: 'API_MATI', status: { viteRunning: true, expressRunning: false, postgresRunning: true } },
  { label: 'UI_MATI', status: { viteRunning: false, expressRunning: true, postgresRunning: true } },
  { label: 'LENGKAP', status: { viteRunning: true, expressRunning: true, postgresRunning: true } },
];

for (const s of scenarios) {
  console.log(s.label + '|' + diagnoseLocalStack(s.status));
}`,
          expectedOutput: [
            'SEMUA_MATI|MATI:VITE_5173->Jalankan npm.cmd run dev di folder client/',
            'DB_MATI|MATI:POSTGRES_5432->Nyalakan servis PostgreSQL 16 di komputer lokal',
            'API_MATI|MATI:EXPRESS_4000->Jalankan npm.cmd run dev di folder server/',
            'UI_MATI|MATI:VITE_5173->Jalankan npm.cmd run dev di folder client/',
            'LENGKAP|SEHAT:3-PROSES(5173->4000->5432)',
          ],
          hints: [
            'Gunakan 3 `if` berurutan (early return) dari proses paling depan: `viteRunning`, `expressRunning`, lalu `postgresRunning`.',
            'Perhatikan persis ejaan angka port (`5173`, `4000`, `5432`) dan panah `->` tanpa spasi ekstra.',
          ],
          solution: `interface LocalStackStatus {
  viteRunning: boolean;
  expressRunning: boolean;
  postgresRunning: boolean;
}

function diagnoseLocalStack(status: LocalStackStatus): string {
  if (!status.viteRunning) {
    return 'MATI:VITE_5173->Jalankan npm.cmd run dev di folder client/';
  }
  if (!status.expressRunning) {
    return 'MATI:EXPRESS_4000->Jalankan npm.cmd run dev di folder server/';
  }
  if (!status.postgresRunning) {
    return 'MATI:POSTGRES_5432->Nyalakan servis PostgreSQL 16 di komputer lokal';
  }
  return 'SEHAT:3-PROSES(5173->4000->5432)';
}

const scenarios: Array<{ label: string; status: LocalStackStatus }> = [
  { label: 'SEMUA_MATI', status: { viteRunning: false, expressRunning: false, postgresRunning: false } },
  { label: 'DB_MATI', status: { viteRunning: true, expressRunning: true, postgresRunning: false } },
  { label: 'API_MATI', status: { viteRunning: true, expressRunning: false, postgresRunning: true } },
  { label: 'UI_MATI', status: { viteRunning: false, expressRunning: true, postgresRunning: true } },
  { label: 'LENGKAP', status: { viteRunning: true, expressRunning: true, postgresRunning: true } },
];

for (const s of scenarios) {
  console.log(s.label + '|' + diagnoseLocalStack(s.status));
}`,
        },
        {
          id: 'f16-m1-ex3',
          title: 'Router 3 Jendela Bukti & Guard .gitignore',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Lengkapi dua helper diagnosa setup proyek full-stack:\n1. `pickDebugWindow(symptom: DebugSymptom): string` mengembalikan persis:\n   - `"BLANK_UI"` -> `"DEVTOOLS_CONSOLE"`\n   - `"HTTP_404"` -> `"DEVTOOLS_NETWORK"`\n   - `"HTTP_500"` -> `"SERVER_TERMINAL"`\n   - `"PORT_BUSY"` -> `"SERVER_TERMINAL"`\n2. `validateGitignore(lines: readonly string[]): string`:\n   - Abaikan baris kosong dan baris komentar yang diawali `#` (setelah `.trim()`).\n   - Anggap cocok walau ada atau tanpa garis miring `/` di akhir (mis. `node_modules` atau `node_modules/`).\n   - Wajib memuat `node_modules` dan `dist`.\n   - Jika lengkap -> `"VALID"`. Jika kurang -> `"KURANG:" + missing.join(",")` dengan urutan tetap `node_modules`, lalu `dist`.\n\nOutput harus persis 4 baris `<symptom>:<jendela>` lalu 3 baris `<label>:<hasil>`.',
          starterCode: `type DebugSymptom = 'BLANK_UI' | 'HTTP_404' | 'HTTP_500' | 'PORT_BUSY';

function pickDebugWindow(symptom: DebugSymptom): string {
  // TODO: arahkan tiap gejala ke jendela bukti yang tepat
  return '';
}

function validateGitignore(lines: readonly string[]): string {
  // TODO: abaikan komentar #, normalisasi akhiran '/', lalu cek node_modules dan dist
  return '';
}

const symptoms: DebugSymptom[] = ['BLANK_UI', 'HTTP_404', 'HTTP_500', 'PORT_BUSY'];
for (const sym of symptoms) {
  console.log(sym + ':' + pickDebugWindow(sym));
}

console.log('LENGKAP:' + validateGitignore(['node_modules/', 'dist/']));
console.log('KOMENTAR:' + validateGitignore(['# node_modules/', 'dist']));
console.log('KURANG_DIST:' + validateGitignore(['', '  node_modules  ', '# dist/']));`,
          expectedOutput: [
            'BLANK_UI:DEVTOOLS_CONSOLE',
            'HTTP_404:DEVTOOLS_NETWORK',
            'HTTP_500:SERVER_TERMINAL',
            'PORT_BUSY:SERVER_TERMINAL',
            'LENGKAP:VALID',
            'KOMENTAR:KURANG:node_modules',
            'KURANG_DIST:KURANG:dist',
          ],
          hints: [
            'Gunakan `switch (symptom)` agar semua cabang `DebugSymptom` jelas dan mudah dibaca.',
            'Untuk `.gitignore`, `.map((line) => line.trim())`, `.filter((line) => line.length > 0 && !line.startsWith("#"))`, lalu `.replace(/\\/+$/, "")`.',
            'Simpan hasil bersih di `Set<string>`, lalu dorong nama yang hilang ke array `missing` sesuai urutan `node_modules`, kemudian `dist`.',
          ],
          solution: `type DebugSymptom = 'BLANK_UI' | 'HTTP_404' | 'HTTP_500' | 'PORT_BUSY';

function pickDebugWindow(symptom: DebugSymptom): string {
  switch (symptom) {
    case 'BLANK_UI':
      return 'DEVTOOLS_CONSOLE';
    case 'HTTP_404':
      return 'DEVTOOLS_NETWORK';
    case 'HTTP_500':
      return 'SERVER_TERMINAL';
    case 'PORT_BUSY':
      return 'SERVER_TERMINAL';
  }
}

function validateGitignore(lines: readonly string[]): string {
  const entries = new Set(
    lines
      .map((line) => line.trim())
      .filter((line) => line.length > 0 && !line.startsWith('#'))
      .map((line) => line.replace(/\\/+$/, ''))
  );
  const missing: string[] = [];
  if (!entries.has('node_modules')) missing.push('node_modules');
  if (!entries.has('dist')) missing.push('dist');
  return missing.length === 0 ? 'VALID' : 'KURANG:' + missing.join(',');
}

const symptoms: DebugSymptom[] = ['BLANK_UI', 'HTTP_404', 'HTTP_500', 'PORT_BUSY'];
for (const sym of symptoms) {
  console.log(sym + ':' + pickDebugWindow(sym));
}

console.log('LENGKAP:' + validateGitignore(['node_modules/', 'dist/']));
console.log('KOMENTAR:' + validateGitignore(['# node_modules/', 'dist']));
console.log('KURANG_DIST:' + validateGitignore(['', '  node_modules  ', '# dist/']));`,
        },
      ],
      pitfalls: [
        {
          title: 'Menjalankan npm.cmd run dev dari folder induk yang salah',
          mistake:
            'Mengetik `npm.cmd run dev` di `tokokarsa-pos/` padahal `package.json` berada di `tokokarsa-pos/client/` atau `tokokarsa-pos/server/`, sehingga muncul `ENOENT: Could not read package.json`.',
          industryFix:
            'Selalu cek posisi folder aktif di kiri kursor terminal (`pwd`) dan masuk ke subfolder yang tepat sebelum menjalankan perintah npm.',
        },
        {
          title: 'Memasang driver database pg di folder client/',
          mistake:
            'Menginstal `pg` di proyek React dan mencoba menyambungkan browser langsung ke PostgreSQL `:5432`.',
          industryFix:
            'Browser tidak bisa membuka koneksi TCP PostgreSQL dan tidak boleh menyimpan akses database. Hanya `server/` yang boleh memasang `pg`.',
        },
        {
          title: 'Lupa masuk kembali ke folder induk sebelum membuat client/',
          mistake:
            'Menjalankan perintah pembuatan proyek Vite saat masih berdiri di dalam `server/`, sehingga terbentuk struktur bersarang `server/client/`.',
          industryFix:
            'Jalankan `cd ..` terlebih dahulu lalu pastikan prompt kembali berada di `tokokarsa-pos>` sebelum membuat folder `client/`.',
        },
        {
          title: 'Memakai && di Windows PowerShell 5.1 atau menutup tab terminal server',
          mistake:
            'Mengetik `cd server && npm.cmd run dev` di PowerShell 5.1 (gagal sintaks), atau menekan `Ctrl+C` pada Vite saat ingin mengetik perintah Git sehingga aplikasi mendadak mati.',
          industryFix:
            'Jalankan perintah satu per baris dengan Enter, dan buka tab terminal baru (`+`) agar Vite dan Express tetap hidup berdampingan.',
        },
      ],
    },
    {
      id: 'f16-m2',
      code: '16.2',
      title: 'Node.js ke PostgreSQL: pg Pool, Parameter $1, Tipe BIGINT & Transaksi Aman',
      summary:
        'Setelah ini kamu bisa menghubungkan backend Node.js ke PostgreSQL memakai pg.Pool, menulis parameterized query $1/$2 plus whitelist ORDER BY, mengonversi string BIGINT/NUMERIC/COUNT(*) dengan aman, mengelola transaksi multi-query tanpa connection leak lewat try/finally + client.release(), dan menutup pool secara rapi saat shutdown.',
      estimatedMinutes: 40,
      architectureBlueprint: {
        whatWeBuild:
          'Modul akses database backend (`server/src/db.ts`) berbasis `pg.Pool`, mapper baris bertipe `BIGINT` → `number`, helper transaksi `withTransaction`, serta fungsi *graceful shutdown* `pool.end()`.',
        whyArchitecturally:
          'Server web melayani banyak permintaan bersamaan. Pool menjaga sekumpulan koneksi TCP siap pakai ulang agar tidak lambat dan tidak membanjiri PostgreSQL. Pembungkus transaksi `try/catch/finally` menjamin koneksi selalu kembali ke pool meski query gagal.',
        componentsNeeded: [
          {
            component: 'new Pool({ max, idleTimeoutMillis })',
            purpose: 'Mengelola kolam koneksi TCP ke `tokokarsa_dev` untuk seluruh request HTTP.',
          },
          {
            component: 'Parameterized Query ($1, $2)',
            purpose: 'Memisahkan sintaks SQL dari nilai input pengguna untuk mencegah manipulasi query.',
          },
          {
            component: 'Mapper BIGINT/COUNT(*) -> number',
            purpose: 'Mengubah tipe `string` bawaan driver `pg` menjadi `number` agar operasi aritmetika tidak berubah menjadi penggabungan teks.',
          },
          {
            component: 'pool.connect() + try/finally + pool.end()',
            purpose: 'Mengunci satu koneksi untuk transaksi multi-query, mencegah kebocoran koneksi, dan menutup pool dengan rapi saat server berhenti.',
          },
        ],
      },
      paragraphs: [
        'Paket `pg` (`node-postgres`) adalah jembatan TCP resmi antara Node.js dan server PostgreSQL. Kesalahan awal pemula adalah memanggil `new Client()`, `client.connect()`, query, lalu `client.end()` pada setiap request HTTP. Proses jabat tangan TCP ke database itu mahal—ketika puluhan permintaan datang serentak, server melambat drastis atau menolak koneksi. Sebagai gantinya, buat **satu instance `Pool`** untuk seluruh umur server (`max: 10`, `idleTimeoutMillis: 30000`). Untuk query tunggal biasa, cukup panggil `pool.query(sql, values)` karena Pool otomatis meminjam dan mengembalikan koneksi.',
        'Setiap nilai dari pengguna (kata kunci pencarian, SKU, harga) **wajib** dikirim lewat **parameterized query** (`$1`, `$2`, dst.), bukan ditempel ke string SQL dengan `+` atau template literal `` `${sku}` ``. PostgreSQL memisahkan struktur perintah SQL dari data parameter sehingga teks berbahaya seperti `"\'; DROP TABLE products; --"` hanya dianggap teks biasa yang dicari. Perlu diingat: placeholder `$1` **hanya berlaku untuk nilai data**, tidak bisa menggantikan nama kolom atau arah pengurutan `ORDER BY`. Untuk kolom urut dan `ASC`/`DESC`, selalu gunakan **whitelist** eksplisit di TypeScript.',
        'Berikut fakta nyata driver `pg` yang sering menjebak pemula: kolom bertipe **`BIGINT`** (seperti `products.id`, `products.price`, `transactions.total_amount`, `transaction_items.unit_price`), kolom **`NUMERIC`**, serta hasil agregasi **`COUNT(*)`** dikembalikan ke JavaScript sebagai **`string`**, bukan `number`! Alasannya masuk akal: `BIGINT` 64-bit bisa menampung angka jauh lebih besar daripada batas aman `number` JavaScript (`Number.MAX_SAFE_INTEGER`). Bila lupa mengonversi, `"45000" + 5000` menghasilkan **`"450005000"`** (salah hitung fatal!) alih-alih `50000`. Karena itu, pisahkan tipe baris mentah (`ProductDbRow` dengan `string`) dari tipe domain (`Product` dengan `number`) lalu petakan dengan `Number(...)`.',
        'Saat menjalankan **transaksi multi-query** (misal memotong stok di `products` sekaligus mencatat baris baru di `transactions` dan `transaction_items`), **jangan** memanggil `pool.query("BEGIN")` lalu `pool.query("UPDATE ...")`! Setiap panggilan `pool.query()` bebas meminjam koneksi berbeda dari Pool sehingga `BEGIN`, `UPDATE`, dan `COMMIT` bisa terpisah di jalur koneksi yang berbeda. Pola wajibnya adalah meminjam satu koneksi khusus lewat `const client = await pool.connect()`, menjalankan `BEGIN` → seluruh query → `COMMIT` di dalam `try`, menjalankan `ROLLBACK` di `catch` lalu melempar ulang error, dan **selalu** memanggil `client.release()` di blok **`finally`**.',
        'Mengapa `client.release()` wajib berada di `finally`? Jika error stok kurang terjadi di tengah transaksi dan kamu hanya menaruh `client.release()` di akhir blok `try`, koneksi itu **bocor** (*connection leak*)—tidak pernah dikembalikan ke Pool! Setelah 10 error (sebesar `max: 10`), seluruh server akan membeku menunggu slot koneksi kosong selamanya. Terakhir, pasang *graceful shutdown* pada sinyal `SIGINT`/`SIGTERM`: hentikan penerimaan request baru, lalu panggil **`await pool.end()`** agar semua koneksi ditutup sopan tanpa memotong transaksi yang masih berjalan.',
        'Coba sendiri: kerjakan 3 latihan TypeScript di bawah ini untuk memetakan baris mentah `pg` (`BIGINT` & `COUNT(*)`) menjadi angka asli, membangun query berparameter `$1`/`$2` dengan whitelist `ORDER BY`, serta merakit helper `withTransaction` (`pool.connect`, `try/catch/finally`, `client.release`) dan `pool.end()`.',
      ],
      analogy:
        '`pg.Pool` ibarat rak berisi 10 kartu telepon internal dapur ke gudang PostgreSQL. Untuk menanyakan stok satu barang (`pool.query`), staf cukup mengambil satu kartu kosong lalu langsung menaruhnya kembali. Namun untuk transaksi borongan yang harus berurutan (`BEGIN`–`UPDATE`–`INSERT`–`COMMIT`), satu staf wajib memegang satu kartu yang sama (`pool.connect()`) dan meletakkannya kembali ke rak di blok `finally`—sukses ataupun gagal—supaya antrean staf lain tidak macet.',
      bullets: [
        'Gunakan satu `pg.Pool` per aplikasi server, bukan `new Client()` berulang setiap request.',
        'Kirim nilai pengguna lewat `$1, $2` (parameterized query); gunakan whitelist eksplisit untuk kolom & arah `ORDER BY`.',
        'Driver `pg` mengembalikan `BIGINT`, `NUMERIC`, dan `COUNT(*)` sebagai **`string`**—wajib konversi dengan `Number(...)` pada lapisan pemetaan.',
        'Transaksi multi-query wajib memakai `const client = await pool.connect()`, `ROLLBACK` saat gagal, dan `client.release()` di blok `finally`.',
        'Panggil `await pool.end()` saat proses server menerima sinyal berhenti (`SIGINT`/`SIGTERM`) untuk *graceful shutdown*.',
      ],
      table: {
        caption: 'Pemetaan Tipe PostgreSQL → Driver pg → TypeScript Domain',
        headers: ['Tipe Kolom PostgreSQL', 'Contoh Kolom TokoKarsa', 'Tipe Balikan Driver pg', 'Konversi Aman di Mapper TS'],
        rows: [
          ['`BIGINT`', '`products.id`, `products.price`, `total_amount`', '`string` (mis. `"45000"`)', '`Number(row.price)` → `number`'],
          ['`NUMERIC(12, 2)`', 'Nominal presisi desimal', '`string` (mis. `"45000.00"`)', '`Number(row.amount)` (cek rentang aman)'],
          ['`COUNT(*)`', 'Total baris untuk metadata pagination', '`string` (mis. `"4"`)', '`Number(row.total)` → `number`'],
          ['`INTEGER`', '`products.stock`, `transaction_items.qty`', '`number` (mis. `12`)', 'Langsung `number`'],
          ['`TIMESTAMPTZ`', '`created_at`, `deleted_at`', '`Date` (atau `null`)', '`.toISOString()` saat dikirim sebagai JSON'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Pool, Mapper BIGINT, Transaksi try/finally & Graceful Shutdown',
        language: 'ts',
        caption:
          'Pola standar koneksi PostgreSQL di backend Node.js TypeScript agar bebas bug string angka dan bebas connection leak.',
        lines: [
          {
            code: "import { Pool, type PoolClient } from 'pg';",
            syntaxFocus: 'Impor Pool & PoolClient',
            explanation: '`Pool` mengelola kumpulan koneksi siap pakai; `PoolClient` adalah tipe satu koneksi pinjaman untuk transaksi.',
            whyUsed: 'Memberi keamanan tipe ketat pada seluruh fungsi akses database.',
          },
          {
            code: 'export const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 10, idleTimeoutMillis: 30000 });',
            syntaxFocus: 'Konfigurasi ukuran kolam',
            explanation: 'Membuka maksimal 10 koneksi bersamaan dan menutup koneksi menganggur setelah 30 detik.',
            whyUsed: 'Alamat koneksi dibaca dari lingkungan server (pengelolaan file konfigurasi dibahas di 16.6).',
          },
          {
            code: 'export interface ProductDbRow { id: string; sku: string; name: string; price: string; stock: number; deleted_at: Date | null; }',
            syntaxFocus: 'Tipe mentah baris pg',
            explanation: 'Mencerminkan fakta nyata bahwa kolom `BIGINT` (`id`, `price`) tiba sebagai `string` dari driver `pg`.',
            whyUsed: 'Mencegah ilusi bahwa `row.price` sudah bertipe `number` saat kompilasi TypeScript.',
          },
          {
            code: 'export interface Product { id: number; sku: string; name: string; price: number; stock: number; isActive: boolean; }',
            syntaxFocus: 'Tipe domain aplikasi',
            explanation: 'Bentuk objek bersih yang dipakai seluruh lapisan bisnis dan dikirim ke klien.',
            whyUsed: 'Harga dan ID dijamin bertipe `number` asli di seluruh server.',
          },
          {
            code: 'export function mapProductRow(row: ProductDbRow): Product {',
            syntaxFocus: 'Fungsi mapper baris',
            explanation: 'Satu pintu penerjemah dari hasil query PostgreSQL ke objek domain `Product`.',
            whyUsed: 'Tidak perlu menulis `Number(...)` berulang-ulang di banyak file.',
          },
          {
            code: '  return { id: Number(row.id), sku: row.sku, name: row.name, price: Number(row.price), stock: row.stock, isActive: row.deleted_at === null };',
            syntaxFocus: 'Konversi Number(...) BIGINT',
            explanation: 'Mengubah `id` dan `price` dari `string` menjadi `number`, serta menurunkan flag `isActive` dari `deleted_at`.',
            whyUsed: 'Menghilangkan bug fatal `"45000" + 5000 === "450005000"`.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup mapper',
            explanation: 'Mengakhiri penerjemah baris produk.',
            whyUsed: 'Siap dipanggil di semua fungsi `SELECT` tabel `products`.',
          },
          {
            code: 'export async function withTransaction<T>(work: (client: PoolClient) => Promise<T>): Promise<T> {',
            syntaxFocus: 'Helper transaksi generik',
            explanation: 'Membungkus alur `BEGIN`/`COMMIT`/`ROLLBACK` agar pemanggil cukup fokus pada langkah query.',
            whyUsed: 'Menghilangkan risiko lupa `ROLLBACK` atau lupa `release()` di fitur baru.',
          },
          {
            code: '  const client = await pool.connect();',
            syntaxFocus: 'Pinjam 1 koneksi khusus',
            explanation: 'Mengambil satu `PoolClient` tetap untuk seluruh rangkaian transaksi multi-query.',
            whyUsed: 'Menjamin semua query transaksi berjalan pada sesi database yang sama.',
          },
          {
            code: '  try {',
            syntaxFocus: 'Mulai blok aman transaksi',
            explanation: 'Melindungi setiap query transaksi agar kegagalan bisa dibatalkan bersih.',
            whyUsed: 'Wajib sebelum menjalankan `BEGIN`.',
          },
          {
            code: "    await client.query('BEGIN');",
            syntaxFocus: 'Buka transaksi SQL',
            explanation: 'Semua perubahan tabel setelah baris ini bersifat sementara sampai `COMMIT`.',
            whyUsed: 'Menerapkan jaminan atomisitas ACID yang dipelajari pada F15.',
          },
          {
            code: '    const result = await work(client);',
            syntaxFocus: 'Jalankan query bisnis',
            explanation: 'Memanggil seluruh operasi `UPDATE`/`INSERT` memakai `client` pinjaman yang sama.',
            whyUsed: 'Jangan memanggil `pool.query` di dalam callback ini!',
          },
          {
            code: "    await client.query('COMMIT');",
            syntaxFocus: 'Simpan permanen transaksi',
            explanation: 'Mengesahkan seluruh perubahan bila semua query sukses.',
            whyUsed: 'Jika salah satu query gagal sebelumnya, baris ini tidak akan pernah dijalankan.',
          },
          {
            code: '    return result;',
            syntaxFocus: 'Kembalikan hasil transaksi',
            explanation: 'Mengirim nilai kembalian callback `work` ke pemanggil.',
            whyUsed: 'Transaksi tuntas dan `finally` tetap akan jalan sebelum fungsi benar-benar keluar.',
          },
          {
            code: '  } catch (err) {',
            syntaxFocus: 'Tangkap kegagalan transaksi',
            explanation: 'Dipicu bila ada query gagal atau error aturan bisnis dilempar di dalam `work`.',
            whyUsed: 'Memberi kesempatan membatalkan perubahan setengah jalan.',
          },
          {
            code: "    await client.query('ROLLBACK');",
            syntaxFocus: 'Batalkan seluruh perubahan',
            explanation: 'Mengembalikan stok dan tabel ke kondisi utuh sebelum `BEGIN`.',
            whyUsed: 'Mencegah stok terpotong padahal pencatatan `transaction_items` gagal.',
          },
          {
            code: '    throw err;',
            syntaxFocus: 'Lempar ulang error asli',
            explanation: 'Tidak menelan error diam-diam agar error handler (16.4) dapat melaporkannya dengan tepat.',
            whyUsed: 'Kegagalan bisnis tidak boleh menyamar sebagai transaksi sukses.',
          },
          {
            code: '  } finally {',
            syntaxFocus: 'Blok yang pasti berjalan',
            explanation: 'Dijalankan baik ketika transaksi `COMMIT` sukses maupun ketika `ROLLBACK` melempar error.',
            whyUsed: 'Jaring pengaman mutlak terhadap kebocoran koneksi.',
          },
          {
            code: '    client.release();',
            syntaxFocus: 'Kembalikan koneksi ke Pool',
            explanation: 'Melepas `PoolClient` agar bisa dipakai request kasir berikutnya.',
            whyUsed: 'Mencegah Pool habis dan server membeku.',
          },
          {
            code: '  }',
            syntaxFocus: 'Akhir blok finally',
            explanation: 'Menutup pengamanan transaksi.',
            whyUsed: 'Koneksi dijamin selalu kembali.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup withTransaction',
            explanation: 'Mengakhiri helper transaksi PostgreSQL.',
            whyUsed: 'Siap dipakai di Repository untuk checkout dan penyesuaian stok atomik.',
          },
          {
            code: 'export async function shutdownDatabase(): Promise<void> {',
            syntaxFocus: 'Graceful shutdown',
            explanation: 'Menutup seluruh koneksi menganggur dan menunggu query aktif selesai sebelum proses berhenti.',
            whyUsed: 'Dipanggil ketika menerima sinyal `SIGINT` atau `SIGTERM`.',
          },
          {
            code: '  await pool.end();',
            syntaxFocus: 'Tutup Pool secara rapi',
            explanation: 'Menghindari pemutusan koneksi paksa di tengah penulisan data.',
            whyUsed: 'Setelah `pool.end()`, tidak ada koneksi menggantung yang menahan proses Node.js hidup.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup fungsi shutdown',
            explanation: 'Mengakhiri utilitas penutupan koneksi database.',
            whyUsed: 'Siklus hidup Pool lengkap: init → query/tx → end.',
          },
        ],
      },
      exercises: [
        {
          id: 'f16-m2-ex1',
          title: 'Petakan Baris Mentah pg (BIGINT & COUNT(*)) ke Tipe Domain',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Driver `pg` mengembalikan kolom `BIGINT` (`id`, `price`) dan hasil `COUNT(*)` (`total`) sebagai `string`.\n\nLengkapi dua fungsi:\n1. `mapProductRow(row: ProductDbRow): Product` — konversi `id` dan `price` menjadi `number` memakai `Number(...)`, pertahankan `sku`, `name`, `stock`, dan hitung `isActive = row.deleted_at === null`.\n2. `parseTotalCount(row: CountDbRow): number` — konversi `row.total` menjadi `number` memakai `Number(...)`.\n\nOutput yang dicetak kode uji harus persis:\n- `types:<typeof id>|<typeof price>|<typeof total>`\n- `KPI-01|pricePlus5000:<price+5000>|active:<isActive>`\n- `OLD-01|pricePlus5000:<price+5000>|active:<isActive>`\n- `countPlus1:<total+1>`',
          starterCode: `interface ProductDbRow {
  id: string;
  sku: string;
  name: string;
  price: string;
  stock: number;
  deleted_at: string | null;
}

interface Product {
  id: number;
  sku: string;
  name: string;
  price: number;
  stock: number;
  isActive: boolean;
}

interface CountDbRow {
  total: string;
}

function mapProductRow(row: ProductDbRow): Product {
  // TODO: konversi id & price dari string ke number, dan turunkan isActive dari deleted_at === null
  return {
    id: row.id as unknown as number,
    sku: row.sku,
    name: row.name,
    price: row.price as unknown as number,
    stock: row.stock,
    isActive: false,
  };
}

function parseTotalCount(row: CountDbRow): number {
  // TODO: ubah row.total (string) menjadi number
  return row.total as unknown as number;
}

const kpiRow: ProductDbRow = {
  id: '1',
  sku: 'KPI-01',
  name: 'Kopi Arabika 250g',
  price: '45000',
  stock: 12,
  deleted_at: null,
};
const oldRow: ProductDbRow = {
  id: '9',
  sku: 'OLD-01',
  name: 'Produk Arsip',
  price: '10000',
  stock: 0,
  deleted_at: '2026-12-01T08:00:00Z',
};

const kpi = mapProductRow(kpiRow);
const oldItem = mapProductRow(oldRow);
const total = parseTotalCount({ total: '4' });

console.log('types:' + typeof kpi.id + '|' + typeof kpi.price + '|' + typeof total);
console.log(kpi.sku + '|pricePlus5000:' + (kpi.price + 5000) + '|active:' + kpi.isActive);
console.log(oldItem.sku + '|pricePlus5000:' + (oldItem.price + 5000) + '|active:' + oldItem.isActive);
console.log('countPlus1:' + (total + 1));`,
          expectedOutput: [
            'types:number|number|number',
            'KPI-01|pricePlus5000:50000|active:true',
            'OLD-01|pricePlus5000:15000|active:false',
            'countPlus1:5',
          ],
          hints: [
            'Gunakan `Number(row.id)`, `Number(row.price)`, dan `Number(row.total)`.',
            'Untuk `isActive`, cukup tulis `row.deleted_at === null` (bernilai `true` bila belum di-soft-delete).',
          ],
          solution: `interface ProductDbRow {
  id: string;
  sku: string;
  name: string;
  price: string;
  stock: number;
  deleted_at: string | null;
}

interface Product {
  id: number;
  sku: string;
  name: string;
  price: number;
  stock: number;
  isActive: boolean;
}

interface CountDbRow {
  total: string;
}

function mapProductRow(row: ProductDbRow): Product {
  return {
    id: Number(row.id),
    sku: row.sku,
    name: row.name,
    price: Number(row.price),
    stock: row.stock,
    isActive: row.deleted_at === null,
  };
}

function parseTotalCount(row: CountDbRow): number {
  return Number(row.total);
}

const kpiRow: ProductDbRow = {
  id: '1',
  sku: 'KPI-01',
  name: 'Kopi Arabika 250g',
  price: '45000',
  stock: 12,
  deleted_at: null,
};
const oldRow: ProductDbRow = {
  id: '9',
  sku: 'OLD-01',
  name: 'Produk Arsip',
  price: '10000',
  stock: 0,
  deleted_at: '2026-12-01T08:00:00Z',
};

const kpi = mapProductRow(kpiRow);
const oldItem = mapProductRow(oldRow);
const total = parseTotalCount({ total: '4' });

console.log('types:' + typeof kpi.id + '|' + typeof kpi.price + '|' + typeof total);
console.log(kpi.sku + '|pricePlus5000:' + (kpi.price + 5000) + '|active:' + kpi.isActive);
console.log(oldItem.sku + '|pricePlus5000:' + (oldItem.price + 5000) + '|active:' + oldItem.isActive);
console.log('countPlus1:' + (total + 1));`,
        },
        {
          id: 'f16-m2-ex2',
          title: 'Pembangun Parameterized Query ($1, $2) + Whitelist ORDER BY',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Lengkapi `buildProductSearchQuery(filter: ProductFilter): ParameterizedQuery` yang membangun query SQL aman:\n- Mulai dengan `SELECT id, sku, name, price, stock FROM products WHERE deleted_at IS NULL`.\n- Jika `filter.search` (setelah `.trim()`) tidak kosong, tambahkan `AND name ILIKE $N` dan masukkan nilai `"%" + cleanSearch + "%"` ke `values`.\n- Jika `filter.minPrice !== undefined`, tambahkan `AND price >= $N` dan masukkan angka `filter.minPrice` ke `values`.\n- Untuk `ORDER BY`, whitelist kolom hanya: `sku`, `name`, `price`, `stock`, `created_at` (selain itu jatuh aman ke `"sku"`).\n- Untuk arah urut, hanya `"desc"` (case-insensitive) yang menjadi `"DESC"`; selain itu jatuh aman ke `"ASC"`.\n- Akhiri dengan `ORDER BY <sortCol> <sortDir>`.\n\nOutput yang dicetak kode uji per kasus:\n- `<label>|<text>`\n- `<label>|values=<JSON>`',
          starterCode: `interface ProductFilter {
  search?: string;
  minPrice?: number;
  sortBy?: string;
  sortDir?: string;
}

interface ParameterizedQuery {
  text: string;
  values: Array<string | number>;
}

const ALLOWED_SORT_COLUMNS = new Set(['sku', 'name', 'price', 'stock', 'created_at']);

function buildProductSearchQuery(filter: ProductFilter): ParameterizedQuery {
  // TODO: bangun klausa WHERE dengan placeholder $1, $2 dan whitelist ORDER BY
  return { text: '', values: [] };
}

const cases: Array<{ label: string; filter: ProductFilter }> = [
  { label: 'DEFAULT', filter: {} },
  {
    label: 'FILTER',
    filter: { search: '  kopi ', minPrice: 20000, sortBy: 'price', sortDir: 'desc' },
  },
  {
    label: 'INJEKSI',
    filter: {
      search: "'; DROP TABLE products; --",
      minPrice: 10000,
      sortBy: 'price; DROP TABLE products',
      sortDir: 'DESC; --',
    },
  },
];

for (const c of cases) {
  const q = buildProductSearchQuery(c.filter);
  console.log(c.label + '|' + q.text);
  console.log(c.label + '|values=' + JSON.stringify(q.values));
}`,
          expectedOutput: [
            'DEFAULT|SELECT id, sku, name, price, stock FROM products WHERE deleted_at IS NULL ORDER BY sku ASC',
            'DEFAULT|values=[]',
            'FILTER|SELECT id, sku, name, price, stock FROM products WHERE deleted_at IS NULL AND name ILIKE $1 AND price >= $2 ORDER BY price DESC',
            'FILTER|values=["%kopi%",20000]',
            'INJEKSI|SELECT id, sku, name, price, stock FROM products WHERE deleted_at IS NULL AND name ILIKE $1 AND price >= $2 ORDER BY sku ASC',
            'INJEKSI|values=["%\'; DROP TABLE products; --%",10000]',
          ],
          hints: [
            'Dorong nilai dulu ke array `values`, lalu gunakan `values.length` sebagai nomor placeholder (`"$" + values.length`).',
            'Cek `filter.sortBy` lewat `ALLOWED_SORT_COLUMNS.has(...)`; kalau tidak terdaftar, pakai `"sku"`.',
            'Cek arah urut dengan `filter.sortDir?.toLowerCase() === "desc" ? "DESC" : "ASC"`.',
          ],
          solution: `interface ProductFilter {
  search?: string;
  minPrice?: number;
  sortBy?: string;
  sortDir?: string;
}

interface ParameterizedQuery {
  text: string;
  values: Array<string | number>;
}

const ALLOWED_SORT_COLUMNS = new Set(['sku', 'name', 'price', 'stock', 'created_at']);

function buildProductSearchQuery(filter: ProductFilter): ParameterizedQuery {
  const conditions: string[] = ['deleted_at IS NULL'];
  const values: Array<string | number> = [];

  const cleanSearch = filter.search?.trim() ?? '';
  if (cleanSearch.length > 0) {
    values.push('%' + cleanSearch + '%');
    conditions.push('name ILIKE $' + values.length);
  }

  if (filter.minPrice !== undefined) {
    values.push(filter.minPrice);
    conditions.push('price >= $' + values.length);
  }

  const sortCol =
    filter.sortBy && ALLOWED_SORT_COLUMNS.has(filter.sortBy) ? filter.sortBy : 'sku';
  const sortDir = filter.sortDir?.toLowerCase() === 'desc' ? 'DESC' : 'ASC';

  const text =
    'SELECT id, sku, name, price, stock FROM products WHERE ' +
    conditions.join(' AND ') +
    ' ORDER BY ' +
    sortCol +
    ' ' +
    sortDir;

  return { text, values };
}

const cases: Array<{ label: string; filter: ProductFilter }> = [
  { label: 'DEFAULT', filter: {} },
  {
    label: 'FILTER',
    filter: { search: '  kopi ', minPrice: 20000, sortBy: 'price', sortDir: 'desc' },
  },
  {
    label: 'INJEKSI',
    filter: {
      search: "'; DROP TABLE products; --",
      minPrice: 10000,
      sortBy: 'price; DROP TABLE products',
      sortDir: 'DESC; --',
    },
  },
];

for (const c of cases) {
  const q = buildProductSearchQuery(c.filter);
  console.log(c.label + '|' + q.text);
  console.log(c.label + '|values=' + JSON.stringify(q.values));
}`,
        },
        {
          id: 'f16-m2-ex3',
          title: 'Helper Transaksi withTransaction (try/finally + client.release) & pool.end()',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Simulasi `MiniPool` hanya memiliki **`maxConnections = 2`**. Jika kamu lupa memanggil `client.release()` di blok `finally`, setelah 2 transaksi gagal maka transaksi ke-4 akan ditolak dengan `"POOL_EXHAUSTED"`!\n\nLengkapi dua fungsi:\n1. `async function withTransaction<T>(pool: MiniPool, work: (client: MiniClient) => Promise<T>): Promise<T>`:\n   - Pinjam koneksi via `await pool.connect()`.\n   - Di dalam `try`, jalankan `await client.query("BEGIN")`, `const result = await work(client)`, `await client.query("COMMIT")`, lalu `return result`.\n   - Di dalam `catch (err)`, jalankan `await client.query("ROLLBACK")` lalu `throw err`.\n   - Di dalam `finally`, wajib jalankan `client.release()`.\n2. `async function closePoolSafely(pool: MiniPool): Promise<string>`: panggil `await pool.end()` lalu kembalikan `"POOL_CLOSED"`.',
          starterCode: `interface MiniClient {
  query(sql: string): Promise<void>;
  release(): void;
}

interface MiniPool {
  maxConnections: number;
  inUse: number;
  ended: boolean;
  events: string[];
  connect(): Promise<MiniClient>;
  end(): Promise<void>;
}

function createMiniPool(maxConnections: number): MiniPool {
  const pool: MiniPool = {
    maxConnections,
    inUse: 0,
    ended: false,
    events: [],
    async connect(): Promise<MiniClient> {
      if (pool.ended) throw new Error('POOL_ALREADY_ENDED');
      if (pool.inUse >= pool.maxConnections) throw new Error('POOL_EXHAUSTED');
      pool.inUse++;
      let released = false;
      return {
        async query(sql: string): Promise<void> {
          pool.events.push(sql);
        },
        release(): void {
          if (!released) {
            released = true;
            pool.inUse--;
            pool.events.push('RELEASE');
          }
        },
      };
    },
    async end(): Promise<void> {
      pool.ended = true;
      pool.events.push('POOL_END');
    },
  };
  return pool;
}

async function withTransaction<T>(
  pool: MiniPool,
  work: (client: MiniClient) => Promise<T>
): Promise<T> {
  // TODO: implementasikan pool.connect() + BEGIN/COMMIT/ROLLBACK + client.release() di finally
  throw new Error('BELUM_DIIMPLEMENTASIKAN');
}

async function closePoolSafely(pool: MiniPool): Promise<string> {
  // TODO: tutup pool dengan await pool.end() dan kembalikan 'POOL_CLOSED'
  return 'BELUM';
}

const pool = createMiniPool(2);

try {
  const ok1 = await withTransaction(pool, async (c) => {
    await c.query('UPDATE_STOCK_KPI01');
    return 'INV-001';
  });
  console.log('TX1:' + ok1);
} catch (err) {
  console.log('TX1_ERR:' + (err instanceof Error ? err.message : String(err)));
}

for (const label of ['TX2', 'TX3']) {
  try {
    await withTransaction(pool, async (c) => {
      await c.query('UPDATE_STOCK_FAIL');
      throw new Error('STOK_HABIS');
    });
  } catch (err) {
    console.log(label + '_ERR:' + (err instanceof Error ? err.message : String(err)));
  }
}

try {
  const ok4 = await withTransaction(pool, async (c) => {
    await c.query('UPDATE_STOCK_TEH01');
    return 'INV-002';
  });
  console.log('TX4:' + ok4);
} catch (err) {
  console.log('TX4_ERR:' + (err instanceof Error ? err.message : String(err)));
}

console.log('IN_USE:' + pool.inUse);
console.log('CLOSE:' + (await closePoolSafely(pool)));
console.log('ENDED:' + pool.ended);
console.log('LOG:' + pool.events.join('>'));`,
          expectedOutput: [
            'TX1:INV-001',
            'TX2_ERR:STOK_HABIS',
            'TX3_ERR:STOK_HABIS',
            'TX4:INV-002',
            'IN_USE:0',
            'CLOSE:POOL_CLOSED',
            'ENDED:true',
            'LOG:BEGIN>UPDATE_STOCK_KPI01>COMMIT>RELEASE>BEGIN>UPDATE_STOCK_FAIL>ROLLBACK>RELEASE>BEGIN>UPDATE_STOCK_FAIL>ROLLBACK>RELEASE>BEGIN>UPDATE_STOCK_TEH01>COMMIT>RELEASE>POOL_END',
          ],
          hints: [
            'Panggil `const client = await pool.connect();` tepat sebelum blok `try`.',
            'Di dalam `catch (err)`, jalankan `await client.query("ROLLBACK");` lalu `throw err;`.',
            'Di dalam `finally`, panggil `client.release();` agar `pool.inUse` selalu kembali ke `0`.',
          ],
          solution: `interface MiniClient {
  query(sql: string): Promise<void>;
  release(): void;
}

interface MiniPool {
  maxConnections: number;
  inUse: number;
  ended: boolean;
  events: string[];
  connect(): Promise<MiniClient>;
  end(): Promise<void>;
}

function createMiniPool(maxConnections: number): MiniPool {
  const pool: MiniPool = {
    maxConnections,
    inUse: 0,
    ended: false,
    events: [],
    async connect(): Promise<MiniClient> {
      if (pool.ended) throw new Error('POOL_ALREADY_ENDED');
      if (pool.inUse >= pool.maxConnections) throw new Error('POOL_EXHAUSTED');
      pool.inUse++;
      let released = false;
      return {
        async query(sql: string): Promise<void> {
          pool.events.push(sql);
        },
        release(): void {
          if (!released) {
            released = true;
            pool.inUse--;
            pool.events.push('RELEASE');
          }
        },
      };
    },
    async end(): Promise<void> {
      pool.ended = true;
      pool.events.push('POOL_END');
    },
  };
  return pool;
}

async function withTransaction<T>(
  pool: MiniPool,
  work: (client: MiniClient) => Promise<T>
): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await work(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

async function closePoolSafely(pool: MiniPool): Promise<string> {
  await pool.end();
  return 'POOL_CLOSED';
}

const pool = createMiniPool(2);

try {
  const ok1 = await withTransaction(pool, async (c) => {
    await c.query('UPDATE_STOCK_KPI01');
    return 'INV-001';
  });
  console.log('TX1:' + ok1);
} catch (err) {
  console.log('TX1_ERR:' + (err instanceof Error ? err.message : String(err)));
}

for (const label of ['TX2', 'TX3']) {
  try {
    await withTransaction(pool, async (c) => {
      await c.query('UPDATE_STOCK_FAIL');
      throw new Error('STOK_HABIS');
    });
  } catch (err) {
    console.log(label + '_ERR:' + (err instanceof Error ? err.message : String(err)));
  }
}

try {
  const ok4 = await withTransaction(pool, async (c) => {
    await c.query('UPDATE_STOCK_TEH01');
    return 'INV-002';
  });
  console.log('TX4:' + ok4);
} catch (err) {
  console.log('TX4_ERR:' + (err instanceof Error ? err.message : String(err)));
}

console.log('IN_USE:' + pool.inUse);
console.log('CLOSE:' + (await closePoolSafely(pool)));
console.log('ENDED:' + pool.ended);
console.log('LOG:' + pool.events.join('>'));`,
        },
      ],
      pitfalls: [
        {
          title: 'Mengira row.price dari BIGINT sudah bertipe number',
          mistake:
            'Menulis `const total = row.price + 5000` langsung dari hasil `pg`, padahal `row.price` bertipe string `"45000"` sehingga hasilnya `"450005000"`.',
          industryFix:
            'Pisahkan `ProductDbRow` dan `Product`, lalu konversi semua kolom `BIGINT`, `NUMERIC`, dan `COUNT(*)` lewat `Number(...)` di mapper Repository.',
        },
        {
          title: 'Menjalankan BEGIN / UPDATE / COMMIT lewat pool.query()',
          mistake:
            'Mengira semua panggilan `pool.query()` berurutan otomatis memakai satu koneksi yang sama; nyatanya Pool bebas membagi koneksi acak.',
          industryFix:
            'Selalu pinjam satu koneksi lewat `const client = await pool.connect()` dan gunakan `client.query()` untuk seluruh langkah transaksi.',
        },
        {
          title: 'Lupa client.release() di blok finally',
          mistake:
            'Menaruh `client.release()` hanya setelah `COMMIT`; begitu satu transaksi error, slot koneksi bocor hingga seluruh server macet.',
          industryFix:
            'Wajib memanggil `client.release()` di dalam blok `finally` supaya koneksi selalu pulang ke Pool apa pun hasil transaksinya.',
        },
        {
          title: 'Memakai placeholder $1 untuk nama kolom ORDER BY',
          mistake:
            'Menulis `ORDER BY $1` untuk menyortir dinamis—PostgreSQL memperlakukannya sebagai teks konstan sehingga urutan tabel tidak berubah.',
          industryFix:
            'Gunakan whitelist kolom dan arah urut eksplisit (`ALLOWED_SORT_COLUMNS.has(...)`) sebelum menyisipkannya ke SQL.',
        },
      ],
    },
    {
      id: 'f16-m3',
      code: '16.3',
      title: 'Desain Kontrak REST API: Resource, Pagination, Error Schema & Idempotensi Dasar',
      summary:
        'Setelah ini kamu bisa merancang kontrak REST API TokoKarsa yang konsisten menggunakan URL kata benda jamak, pagination aman dengan clamping batas atas, amplop JSON sukses/error seragam, serta idempotensi dasar memakai header Idempotency-Key.',
      estimatedMinutes: 35,
      architectureBlueprint: {
        whatWeBuild:
          'Kontrak komunikasi JSON baku antara `client/` dan `server/`: helper pagination + `meta`, pembangun amplop error semantik, serta mekanisme `Idempotency-Key` pada endpoint pembuatan transaksi.',
        whyArchitecturally:
          'Kontrak API yang seragam membuat kode frontend sederhana (selalu membaca `data`, `meta`, atau `error.message` dari lokasi yang sama), melindungi memori server dari permintaan daftar tanpa batas, dan mencegah transaksi ganda saat Wi-Fi kasir putus-nyambung.',
        componentsNeeded: [
          {
            component: 'Resource Jamak & HTTP Method',
            purpose: 'URL bersih seperti `/api/products` dan `/api/transactions` dipasangkan dengan `GET`, `POST`, `PATCH`, `DELETE`.',
          },
          {
            component: 'parsePagination & meta',
            purpose: 'Membatasi `limit` antara `1..100` dan mengembalikan info `totalItems`, `totalPages`, `hasNext`, `hasPrev`.',
          },
          {
            component: 'Amplop Error Baku',
            purpose: 'Seluruh error memakai bentuk seragam `{ error: { code, message, details? } }` beserta status HTTP tepat.',
          },
          {
            component: 'Header Idempotency-Key',
            purpose: 'Mencegah pencatatan struk ganda ketika request `POST /api/transactions` diulang akibat gangguan jaringan.',
          },
        ],
      },
      paragraphs: [
        'API adalah perjanjian tertulis (**kontrak**) antara bagian depan (`client/`) dan bagian belakang (`server/`). Di gaya **REST**, URL mewakili **kata benda jamak** (*resource*) seperti `/api/products` atau `/api/transactions`, sedangkan kata kerjanya dinyatakan oleh **HTTP Method**: `GET` (ambil), `POST` (buat baru), `PATCH` (ubah sebagian), dan `DELETE` (hapus). Hindari URL campur aduk bergaya kata kerja seperti `/api/createNewProduct` atau `/api/ambil_semua_produk`.',
        'Endpoint daftar seperti `GET /api/products` atau `GET /api/transactions` **tidak boleh** mengembalikan seluruh isi tabel tanpa batas. Hari ini toko mungkin hanya punya 4 produk dan 20 struk, tetapi setahun lagi ada ratusan ribu baris—mengirim semuanya sekaligus akan memboroskan kuota dan membuat RAM server kewalahan. Pasang **pagination** sejak awal dengan `?page=1&limit=20`, pastikan `page` selalu bilangan bulat positif (`>= 1`), **clamp** `limit` di rentang `1..100` (tolak/potong kiriman ekstrem seperti `?limit=999999`), lalu hitung `offset = (page - 1) * limit`.',
        'Supaya kode UI tidak perlu menebak bentuk jawaban tiap endpoint, seragamkan **amplop JSON** di seluruh server. Untuk respons sukses, bungkus hasil di dalam `{ data: ... }` (dan tambahkan `meta: { page, limit, totalItems, totalPages, hasNext, hasPrev }` khusus daftar terpaginasi). Untuk respons gagal, selalu gunakan `{ error: { code, message, details? } }` dipasangkan dengan status HTTP semantik: `400` (input salah), `404` (resource tidak ditemukan), `409` (konflik seperti SKU duplikat atau stok kurang), dan `500` (gangguan tak terduga). Jangan pernah membalas `200 OK` untuk error bisnis!',
        'Sekarang bayangkan skenario nyata di kasir: saat kasir menekan tombol bayar (`POST /api/transactions`), server berhasil menyimpan `INV-001` dan memotong stok, tetapi Wi-Fi toko putus **sebelum** balasan `201 Created` sampai ke browser. Kasir mengira gagal lalu menekan ulang. Tanpa pengaman, pelanggan tercatat membeli dua kali! Di sinilah konsep **idempotensi** berperan: `GET` dan soft `DELETE` umumnya aman diulang, sedangkan `POST` tidak idempoten secara alami.',
        'Cara standar melindungi `POST /api/transactions` adalah header **`Idempotency-Key`**: klien membuat kunci unik untuk satu niat transaksi lalu mengirimkannya pada header. Di server ada 3 jalur keputusan: (1) kunci baru → proses transaksi, simpan hasil, balas **`201 Created`**; (2) kunci sudah ada dengan **payload yang sama persis** → **replay** hasil lama tanpa membuat transaksi baru, balas **`200 OK`** (`replayed: true`); (3) kunci sudah ada tetapi **payload berbeda** → tolak tegas dengan **`409 Conflict` (`IDEMPOTENCY_CONFLICT`)** agar satu kunci tidak disalahgunakan untuk menukar isi belanjaan.',
        'Coba sendiri: kerjakan 3 latihan TypeScript di bawah ini untuk membuat parser pagination aman beserta metadata `meta`, pembangun amplop error seragam dengan status HTTP semantik, serta simulasi `Idempotency-Key` pada `POST /api/transactions`.',
      ],
      analogy:
        '`Idempotency-Key` mirip nomor antrean unik di selembar karcis pesanan makanan. Bila pelanggan bertanya ulang dengan nomor karcis yang sama karena tadi tidak mendengar panggilan, kasir tidak memasak porsi kedua—ia cukup menunjukkan struk dari karcis itu. Namun bila seseorang memakai nomor karcis lama untuk meminta menu yang berbeda, kasir langsung menolak karena terjadi konflik.',
      bullets: [
        'Gunakan URL resource jamak (`/api/products`, `/api/transactions`) dan HTTP Method semantik (`GET`, `POST`, `PATCH`, `DELETE`).',
        'Wajib terapkan pagination aman: validasi integer positif, clamp `limit` pada rentang `1..100`, dan sertakan objek `meta`.',
        'Seragamkan amplop JSON: sukses `{ data, meta? }` dan error `{ error: { code, message, details? } }`.',
        'Jangan pernah mengembalikan status `200 OK` ketika terjadi error bisnis—gunakan `400`, `404`, `409`, atau `500`.',
        'Lindungi `POST /api/transactions` dengan header `Idempotency-Key` (baru → `201`, retry payload sama → replay `200`, payload beda → `409`).',
      ],
      table: {
        caption: 'Kontrak REST API Dasar TokoKarsa POS (Tahap Sebelum Autentikasi)',
        headers: ['Method & Path', 'Tujuan Bisnis', 'Status Sukses', 'Status Error Umum'],
        rows: [
          ['`GET /api/products?q=&page=1&limit=20`', 'Daftar & cari produk aktif terpaginasi', '`200 OK` (`data` + `meta`)', '`400` (parameter tidak valid)'],
          ['`GET /api/products/:sku`', 'Ambil detail satu produk berdasarkan SKU', '`200 OK`', '`404` (`NOT_FOUND`)'],
          ['`POST /api/products`', 'Tambah SKU produk baru (mis. `GUL-01`)', '`201 Created`', '`400`, `409` (`SKU_DUPLICATE`)'],
          ['`PATCH /api/products/:sku/stock`', 'Penyesuaian stok masuk atau keluar', '`200 OK`', '`400`, `404`, `409` (`INSUFFICIENT_STOCK`)'],
          ['`DELETE /api/products/:sku`', 'Soft delete produk (`deleted_at = NOW()`)', '`200 OK` / `204`', '`404` (`NOT_FOUND`)'],
          ['`POST /api/transactions`', 'Buat transaksi + header `Idempotency-Key`', '`201 Created` (`200` replay)', '`400`, `409` (stok / konflik key)'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Helper Pagination Aman, Error Envelope & Guard Idempotency-Key',
        language: 'ts',
        caption: 'Fondasi kontrak REST yang konsisten dipakai ulang di seluruh endpoint produk dan transaksi.',
        lines: [
          {
            code: 'export interface PaginationParams { page: number; limit: number; offset: number; }',
            syntaxFocus: 'Tipe parameter pagination bersih',
            explanation: 'Menyatukan tiga angka turunan yang langsung siap dipakai oleh query SQL `LIMIT $1 OFFSET $2`.',
            whyUsed: 'Menghindari salah hitung `(page - 1) * limit` yang tersebar di banyak endpoint.',
          },
          {
            code: 'export function parsePagination(query: Record<string, unknown>): PaginationParams {',
            syntaxFocus: 'Parsing query string tak dipercaya',
            explanation: 'Semua nilai query string selalu bertipe `string` atau tidak ada (`undefined`).',
            whyUsed: 'Menerima `unknown` agar wajib divalidasi sebelum menjadi angka SQL.',
          },
          {
            code: '  const rawPage = Number(query.page ?? 1);',
            syntaxFocus: 'Nilai bawaan halaman 1',
            explanation: 'Jika klien tidak mengirim `?page=...`, anggap membuka halaman pertama.',
            whyUsed: 'Menjaga API tetap nyaman dipakai dari browser maupun penguji API.',
          },
          {
            code: '  const rawLimit = Number(query.limit ?? 20);',
            syntaxFocus: 'Nilai bawaan 20 baris',
            explanation: 'Membatasi tampilan awal 20 baris per halaman.',
            whyUsed: 'Seimbang antara keterbacaan tabel dan kecepatan jaringan.',
          },
          {
            code: '  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;',
            syntaxFocus: 'Cegah page negatif / NaN',
            explanation: 'Menjatuhkan input seperti `?page=-3`, `?page=1.5`, atau `?page=abc` secara aman ke halaman `1`.',
            whyUsed: 'Mencegah error PostgreSQL `OFFSET must not be negative`.',
          },
          {
            code: '  const limit = Number.isInteger(rawLimit) && rawLimit > 0 ? Math.min(rawLimit, 100) : 20;',
            syntaxFocus: 'Clamping batas atas 100',
            explanation: 'Memaksa `limit` tidak pernah melebihi `100` meski klien meminta `limit=99999`.',
            whyUsed: 'Melindungi server dan database dari pengambilan data raksasa sekaligus.',
          },
          {
            code: '  return { page, limit, offset: (page - 1) * limit };',
            syntaxFocus: 'Hitung OFFSET PostgreSQL',
            explanation: 'Halaman 1 melewati 0 baris, halaman 2 melewati `limit` baris.',
            whyUsed: 'Langsung diteruskan ke placeholder `$1` dan `$2`.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup parsePagination',
            explanation: 'Mengakhiri helper parsing pagination.',
            whyUsed: 'Seluruh endpoint daftar memakai aturan perlindungan yang sama.',
          },
          {
            code: 'export function buildPaginationMeta(page: number, limit: number, totalItems: number) {',
            syntaxFocus: 'Metadata navigasi halaman',
            explanation: 'Menghitung total halaman dan status tombol Sebelumnya/Berikutnya untuk UI.',
            whyUsed: 'Total baris diambil dari `COUNT(*)` yang sudah dikonversi ke `number` (lihat 16.2).',
          },
          {
            code: '  const totalPages = totalItems === 0 ? 0 : Math.ceil(totalItems / limit);',
            syntaxFocus: 'Total halaman aman saat kosong',
            explanation: 'Saat tabel kosong (`0` item), `totalPages` adalah `0`; selain itu dibulatkan ke atas dengan `Math.ceil`.',
            whyUsed: 'Misal 5 produk dengan limit 2 membutuhkan 3 halaman (2 + 2 + 1).',
          },
          {
            code: '  return { page, limit, totalItems, totalPages, hasNext: page < totalPages, hasPrev: page > 1 && totalPages > 0 };',
            syntaxFocus: 'Boolean navigasi UI',
            explanation: 'Memberi tahu antarmuka apakah tombol halaman berikutnya atau sebelumnya aktif.',
            whyUsed: 'Mencegah duplikasi logika navigasi di berbagai halaman frontend.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup buildPaginationMeta',
            explanation: 'Mengakhiri pembangun metadata halaman.',
            whyUsed: 'Dipasangkan dengan `{ data: rows, meta }`.',
          },
          {
            code: 'export function createErrorEnvelope(code: string, message: string, details?: string[]) {',
            syntaxFocus: 'Amplop error seragam',
            explanation: 'Menghasilkan satu bentuk JSON error baku di seluruh backend TokoKarsa.',
            whyUsed: 'Frontend selalu cukup membaca `body.error.message` dan `body.error.code`.',
          },
          {
            code: '  return details && details.length > 0 ? { error: { code, message, details } } : { error: { code, message } };',
            syntaxFocus: 'details opsional bersih',
            explanation: 'Menyertakan properti `details` hanya bila memang ada rincian field yang gagal.',
            whyUsed: 'Menjaga respons JSON tetap ringkas dan tidak dipenuhi array kosong.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup createErrorEnvelope',
            explanation: 'Mengakhiri helper amplop error.',
            whyUsed: 'Dipakai langsung oleh Centralized Error Handler pada sub-modul 16.4.',
          },
        ],
      },
      exercises: [
        {
          id: 'f16-m3-ex1',
          title: 'Parser Pagination Aman & Metadata meta',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Lengkapi dua fungsi kontrak pagination:\n1. `parsePagination(query: { page?: unknown; limit?: unknown }): PaginationParams`:\n   - Default: `page = 1`, `limit = 20`.\n   - `page` harus integer `> 0`; bila tidak valid (negatif, desimal, `0`, `NaN`, string bukan angka), pakai `1`.\n   - `limit` harus integer `> 0`; bila valid, batasi maksimal `100` (`Math.min(rawLimit, 100)`); bila tidak valid (`0`, negatif, desimal, `NaN`), pakai `20`.\n   - `offset = (page - 1) * limit`.\n2. `buildPaginationMeta(page: number, limit: number, totalItems: number): PaginationMeta`:\n   - `totalPages = totalItems === 0 ? 0 : Math.ceil(totalItems / limit)`\n   - `hasNext = page < totalPages`\n   - `hasPrev = page > 1 && totalPages > 0`\n\nOutput per baris yang diharapkan persis seperti cetakan kode uji.',
          starterCode: `interface PaginationParams {
  page: number;
  limit: number;
  offset: number;
}

interface PaginationMeta {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

function parsePagination(query: { page?: unknown; limit?: unknown }): PaginationParams {
  // TODO: parse page & limit dengan default 1/20, validasi integer > 0, dan clamp limit max 100
  return { page: 0, limit: 0, offset: 0 };
}

function buildPaginationMeta(page: number, limit: number, totalItems: number): PaginationMeta {
  // TODO: hitung totalPages, hasNext, dan hasPrev
  return { page, limit, totalItems, totalPages: 0, hasNext: false, hasPrev: false };
}

const p1 = parsePagination({});
const p2 = parsePagination({ page: '-2', limit: '9999' });
const p3 = parsePagination({ page: 'abc', limit: '0' });
const p4 = parsePagination({ page: '2', limit: '2' });

console.log('P1:' + JSON.stringify(p1));
console.log('P2:' + JSON.stringify(p2));
console.log('P3:' + JSON.stringify(p3));
console.log('P4:' + JSON.stringify(p4));
console.log('M4:' + JSON.stringify(buildPaginationMeta(p4.page, p4.limit, 5)));
console.log('M0:' + JSON.stringify(buildPaginationMeta(1, 20, 0)));`,
          expectedOutput: [
            'P1:{"page":1,"limit":20,"offset":0}',
            'P2:{"page":1,"limit":100,"offset":0}',
            'P3:{"page":1,"limit":20,"offset":0}',
            'P4:{"page":2,"limit":2,"offset":2}',
            'M4:{"page":2,"limit":2,"totalItems":5,"totalPages":3,"hasNext":true,"hasPrev":true}',
            'M0:{"page":1,"limit":20,"totalItems":0,"totalPages":0,"hasNext":false,"hasPrev":false}',
          ],
          hints: [
            'Gunakan `Number(query.page ?? 1)` dan `Number(query.limit ?? 20)`.',
            'Cek `Number.isInteger(rawLimit) && rawLimit > 0` sebelum melakukan `Math.min(rawLimit, 100)`.',
            'Saat `totalItems === 0`, pastikan `totalPages` bernilai `0` sehingga `hasNext` dan `hasPrev` bernilai `false`.',
          ],
          solution: `interface PaginationParams {
  page: number;
  limit: number;
  offset: number;
}

interface PaginationMeta {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

function parsePagination(query: { page?: unknown; limit?: unknown }): PaginationParams {
  const rawPage = Number(query.page ?? 1);
  const rawLimit = Number(query.limit ?? 20);
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;
  const limit = Number.isInteger(rawLimit) && rawLimit > 0 ? Math.min(rawLimit, 100) : 20;
  return { page, limit, offset: (page - 1) * limit };
}

function buildPaginationMeta(page: number, limit: number, totalItems: number): PaginationMeta {
  const totalPages = totalItems === 0 ? 0 : Math.ceil(totalItems / limit);
  const hasNext = page < totalPages;
  const hasPrev = page > 1 && totalPages > 0;
  return { page, limit, totalItems, totalPages, hasNext, hasPrev };
}

const p1 = parsePagination({});
const p2 = parsePagination({ page: '-2', limit: '9999' });
const p3 = parsePagination({ page: 'abc', limit: '0' });
const p4 = parsePagination({ page: '2', limit: '2' });

console.log('P1:' + JSON.stringify(p1));
console.log('P2:' + JSON.stringify(p2));
console.log('P3:' + JSON.stringify(p3));
console.log('P4:' + JSON.stringify(p4));
console.log('M4:' + JSON.stringify(buildPaginationMeta(p4.page, p4.limit, 5)));
console.log('M0:' + JSON.stringify(buildPaginationMeta(1, 20, 0)));`,
        },
        {
          id: 'f16-m3-ex2',
          title: 'Amplop JSON Error Seragam & Status HTTP Semantik',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `createErrorResponse(code: ApiErrorCode, message: string, details?: string[]): ApiErrorResponse` yang memetakan kode error mesin ke status HTTP dan amplop JSON seragam:\n- `VALIDATION_ERROR` -> `400`\n- `NOT_FOUND` -> `404`\n- `SKU_DUPLICATE` -> `409`\n- `INSUFFICIENT_STOCK` -> `409`\n- `INTERNAL_ERROR` -> `500`\n\nAturan `body`: `{ error: { code, message } }`. Sertakan properti `details` **hanya jika** `details` ada dan `details.length > 0`.\n\nOutput per baris: `<status>|<JSON body>`.',
          starterCode: `type ApiErrorCode =
  | 'VALIDATION_ERROR'
  | 'NOT_FOUND'
  | 'SKU_DUPLICATE'
  | 'INSUFFICIENT_STOCK'
  | 'INTERNAL_ERROR';

interface ApiErrorBody {
  error: {
    code: ApiErrorCode;
    message: string;
    details?: string[];
  };
}

interface ApiErrorResponse {
  status: number;
  body: ApiErrorBody;
}

function createErrorResponse(
  code: ApiErrorCode,
  message: string,
  details?: string[]
): ApiErrorResponse {
  // TODO: petakan code -> status HTTP semantik dan bangun body tanpa field details jika kosong
  return { status: 200, body: { error: { code, message } } };
}

const samples: ApiErrorResponse[] = [
  createErrorResponse('VALIDATION_ERROR', 'Input produk tidak valid', ['price wajib > 0']),
  createErrorResponse('NOT_FOUND', 'SKU tidak ditemukan', []),
  createErrorResponse('SKU_DUPLICATE', 'SKU KPI-01 sudah terdaftar'),
  createErrorResponse('INSUFFICIENT_STOCK', 'Stok ROT-01 tidak cukup'),
  createErrorResponse('INTERNAL_ERROR', 'Terjadi gangguan pada server.'),
];

for (const res of samples) {
  console.log(res.status + '|' + JSON.stringify(res.body));
}`,
          expectedOutput: [
            '400|{"error":{"code":"VALIDATION_ERROR","message":"Input produk tidak valid","details":["price wajib > 0"]}}',
            '404|{"error":{"code":"NOT_FOUND","message":"SKU tidak ditemukan"}}',
            '409|{"error":{"code":"SKU_DUPLICATE","message":"SKU KPI-01 sudah terdaftar"}}',
            '409|{"error":{"code":"INSUFFICIENT_STOCK","message":"Stok ROT-01 tidak cukup"}}',
            '500|{"error":{"code":"INTERNAL_ERROR","message":"Terjadi gangguan pada server."}}',
          ],
          hints: [
            'Buat `Record<ApiErrorCode, number>` untuk memetakan kelima kode ke status HTTP (`400`, `404`, `409`, `409`, `500`).',
            'Cek `if (details && details.length > 0)` baru tambahkan properti `details` ke objek `error`.',
          ],
          solution: `type ApiErrorCode =
  | 'VALIDATION_ERROR'
  | 'NOT_FOUND'
  | 'SKU_DUPLICATE'
  | 'INSUFFICIENT_STOCK'
  | 'INTERNAL_ERROR';

interface ApiErrorBody {
  error: {
    code: ApiErrorCode;
    message: string;
    details?: string[];
  };
}

interface ApiErrorResponse {
  status: number;
  body: ApiErrorBody;
}

const STATUS_MAP: Record<ApiErrorCode, number> = {
  VALIDATION_ERROR: 400,
  NOT_FOUND: 404,
  SKU_DUPLICATE: 409,
  INSUFFICIENT_STOCK: 409,
  INTERNAL_ERROR: 500,
};

function createErrorResponse(
  code: ApiErrorCode,
  message: string,
  details?: string[]
): ApiErrorResponse {
  const status = STATUS_MAP[code];
  if (details && details.length > 0) {
    return { status, body: { error: { code, message, details } } };
  }
  return { status, body: { error: { code, message } } };
}

const samples: ApiErrorResponse[] = [
  createErrorResponse('VALIDATION_ERROR', 'Input produk tidak valid', ['price wajib > 0']),
  createErrorResponse('NOT_FOUND', 'SKU tidak ditemukan', []),
  createErrorResponse('SKU_DUPLICATE', 'SKU KPI-01 sudah terdaftar'),
  createErrorResponse('INSUFFICIENT_STOCK', 'Stok ROT-01 tidak cukup'),
  createErrorResponse('INTERNAL_ERROR', 'Terjadi gangguan pada server.'),
];

for (const res of samples) {
  console.log(res.status + '|' + JSON.stringify(res.body));
}`,
        },
        {
          id: 'f16-m3-ex3',
          title: 'Simulasi Idempotency-Key untuk POST /api/transactions',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Lengkapi `processIdempotentCheckout(store, rawKey, items, catalog)` untuk melindungi endpoint transaksi dari retry jaringan ganda.\n\nAturan keputusan (hitung `fingerprint` dari `JSON.stringify(items)`):\n1. `key = rawKey.trim()`. Jika kosong -> `{ status: 400, code: "MISSING_IDEMPOTENCY_KEY", replayed: false }`.\n2. Jika `key` **belum ada** di `store`:\n   - Hitung `totalAmount` dari `catalog` (harga resmi server × `qty`).\n   - Buat `invoiceNumber = "INV-" + String(store.size + 1).padStart(3, "0")`.\n   - Simpan `{ fingerprint, invoiceNumber, totalAmount }` ke `store`.\n   - Kembalikan `{ status: 201, code: "CREATED", invoiceNumber, totalAmount, replayed: false }`.\n3. Jika `key` **sudah ada** di `store` dan `existing.fingerprint === fingerprint`:\n   - Kembalikan hasil lama `{ status: 200, code: "OK", invoiceNumber: existing.invoiceNumber, totalAmount: existing.totalAmount, replayed: true }` tanpa menambah isi `store`.\n4. Jika `key` **sudah ada** tetapi `existing.fingerprint !== fingerprint`:\n   - Kembalikan `{ status: 409, code: "IDEMPOTENCY_CONFLICT", replayed: false }`.\n\nOutput harus persis 4 baris hasil plus baris terakhir `STORE_SIZE:<jumlah>`.',
          starterCode: `interface CheckoutItem {
  sku: string;
  qty: number;
}

interface StoredTransaction {
  fingerprint: string;
  invoiceNumber: string;
  totalAmount: number;
}

interface CheckoutOutcome {
  status: number;
  code: string;
  invoiceNumber?: string;
  totalAmount?: number;
  replayed: boolean;
}

function processIdempotentCheckout(
  store: Map<string, StoredTransaction>,
  rawKey: string,
  items: CheckoutItem[],
  catalog: Record<string, number>
): CheckoutOutcome {
  // TODO: implementasikan 4 cabang Idempotency-Key (400, 201 baru, 200 replay, 409 konflik)
  return { status: 500, code: 'BELUM', replayed: false };
}

const catalog: Record<string, number> = {
  'KPI-01': 45000,
  'TEH-01': 22000,
  'ROT-01': 18000,
  'SUS-01': 35000,
};
const store = new Map<string, StoredTransaction>();

const r1 = processIdempotentCheckout(store, '   ', [{ sku: 'KPI-01', qty: 1 }], catalog);
const r2 = processIdempotentCheckout(store, 'key-001', [{ sku: 'KPI-01', qty: 2 }], catalog);
const r3 = processIdempotentCheckout(store, 'key-001', [{ sku: 'KPI-01', qty: 2 }], catalog);
const r4 = processIdempotentCheckout(store, 'key-001', [{ sku: 'TEH-01', qty: 1 }], catalog);

for (const [label, r] of [
  ['NO_KEY', r1],
  ['FIRST', r2],
  ['RETRY', r3],
  ['CONFLICT', r4],
] as const) {
  console.log(
    label +
      ':' +
      r.status +
      '|' +
      r.code +
      '|inv=' +
      (r.invoiceNumber ?? '-') +
      '|total=' +
      (r.totalAmount ?? 0) +
      '|replayed=' +
      r.replayed
  );
}
console.log('STORE_SIZE:' + store.size);`,
          expectedOutput: [
            'NO_KEY:400|MISSING_IDEMPOTENCY_KEY|inv=-|total=0|replayed=false',
            'FIRST:201|CREATED|inv=INV-001|total=90000|replayed=false',
            'RETRY:200|OK|inv=INV-001|total=90000|replayed=true',
            'CONFLICT:409|IDEMPOTENCY_CONFLICT|inv=-|total=0|replayed=false',
            'STORE_SIZE:1',
          ],
          hints: [
            'Trim `rawKey` terlebih dahulu; langsung kembalikan `400` jika kosong.',
            'Cek `const existing = store.get(key);` sebelum membuat nomor invoice baru.',
            'Bandingkan `existing.fingerprint === fingerprint` untuk membedakan replay (`200`) dari konflik (`409`).',
          ],
          solution: `interface CheckoutItem {
  sku: string;
  qty: number;
}

interface StoredTransaction {
  fingerprint: string;
  invoiceNumber: string;
  totalAmount: number;
}

interface CheckoutOutcome {
  status: number;
  code: string;
  invoiceNumber?: string;
  totalAmount?: number;
  replayed: boolean;
}

function processIdempotentCheckout(
  store: Map<string, StoredTransaction>,
  rawKey: string,
  items: CheckoutItem[],
  catalog: Record<string, number>
): CheckoutOutcome {
  const key = rawKey.trim();
  if (key.length === 0) {
    return { status: 400, code: 'MISSING_IDEMPOTENCY_KEY', replayed: false };
  }

  const fingerprint = JSON.stringify(items);
  const existing = store.get(key);
  if (existing) {
    if (existing.fingerprint !== fingerprint) {
      return { status: 409, code: 'IDEMPOTENCY_CONFLICT', replayed: false };
    }
    return {
      status: 200,
      code: 'OK',
      invoiceNumber: existing.invoiceNumber,
      totalAmount: existing.totalAmount,
      replayed: true,
    };
  }

  let totalAmount = 0;
  for (const item of items) {
    totalAmount += (catalog[item.sku] ?? 0) * item.qty;
  }
  const invoiceNumber = 'INV-' + String(store.size + 1).padStart(3, '0');
  store.set(key, { fingerprint, invoiceNumber, totalAmount });
  return {
    status: 201,
    code: 'CREATED',
    invoiceNumber,
    totalAmount,
    replayed: false,
  };
}

const catalog: Record<string, number> = {
  'KPI-01': 45000,
  'TEH-01': 22000,
  'ROT-01': 18000,
  'SUS-01': 35000,
};
const store = new Map<string, StoredTransaction>();

const r1 = processIdempotentCheckout(store, '   ', [{ sku: 'KPI-01', qty: 1 }], catalog);
const r2 = processIdempotentCheckout(store, 'key-001', [{ sku: 'KPI-01', qty: 2 }], catalog);
const r3 = processIdempotentCheckout(store, 'key-001', [{ sku: 'KPI-01', qty: 2 }], catalog);
const r4 = processIdempotentCheckout(store, 'key-001', [{ sku: 'TEH-01', qty: 1 }], catalog);

for (const [label, r] of [
  ['NO_KEY', r1],
  ['FIRST', r2],
  ['RETRY', r3],
  ['CONFLICT', r4],
] as const) {
  console.log(
    label +
      ':' +
      r.status +
      '|' +
      r.code +
      '|inv=' +
      (r.invoiceNumber ?? '-') +
      '|total=' +
      (r.totalAmount ?? 0) +
      '|replayed=' +
      r.replayed
  );
}
console.log('STORE_SIZE:' + store.size);`,
        },
      ],
      pitfalls: [
        {
          title: 'Mengembalikan HTTP 200 OK saat terjadi error bisnis',
          mistake:
            'Membalas `200 OK` dengan isi `{ success: false, msg: "Stok habis" }`, sehingga `res.ok` di frontend bernilai `true` dan alat monitoring tidak sadar ada kegagalan.',
          industryFix:
            'Gunakan status semantik: `400` untuk input salah, `404` tidak ditemukan, `409` konflik/stok kurang, dan `500` error tak terduga.',
        },
        {
          title: 'Membiarkan endpoint daftar tanpa batas limit',
          mistake:
            'Menulis `SELECT ... FROM transactions` tanpa `LIMIT/OFFSET` atau menerima `?limit=1000000` mentah-mentah dari klien.',
          industryFix:
            'Selalu gunakan `parsePagination` dengan nilai bawaan `20` dan batas atas (`Math.min(rawLimit, 100)`).',
        },
        {
          title: 'Memakai ulang Idempotency-Key untuk isi transaksi berbeda tanpa ditolak',
          mistake:
            'Hanya mengecek apakah `key` ada di tabel lalu langsung mengembalikan transaksi lama walau isi keranjang sekarang berbeda.',
          industryFix:
            'Simpan sidik jari payload (`fingerprint`) dan balas `409 IDEMPOTENCY_CONFLICT` jika kunci sama dikirim dengan payload berbeda.',
        },
      ],
    },
    {
      id: 'f16-m4',
      code: '16.4',
      title: 'Validasi Manual Bertipe TypeScript & Centralized Error Handler (Express 4 + PG Error)',
      summary:
        'Setelah ini kamu bisa menulis validator runtime manual bertipe TypeScript tanpa pustaka eksternal, membuat kelas AppError, menutup jebakan async error di Express 4 lewat pola asyncHandler/next(err), serta membangun centralized error handler 4-argumen yang menerjemahkan kode error asli PostgreSQL 23505 (409) dan 23503 (400).',
      estimatedMinutes: 40,
      architectureBlueprint: {
        whatWeBuild:
          'Lapisan penjaga gerbang input dan penanganan error terpusat: validator manual bertipe TypeScript (`validateCreateProduct`), kelas `AppError`, wrapper `asyncHandler`, dan middleware `errorHandler` 4-argumen.',
        whyArchitecturally:
          'TypeScript lenyap saat runtime sehingga casting `req.body as ...` tidak pernah memeriksa data nyata. Sementara itu, Express 4 tidak otomatis menangkap Promise rejected dari fungsi `async`, dan PostgreSQL melempar kode teknis (`23505`, `23503`) yang harus diterjemahkan ke status HTTP yang jujur tanpa membocorkan rahasia server.',
        componentsNeeded: [
          {
            component: 'validateCreateProduct(body: unknown)',
            purpose: 'Memeriksa tipe, format, dan batas nilai nyata pada saat runtime serta membuang properti liar (*whitelisting*).',
          },
          {
            component: 'class AppError extends Error',
            purpose: 'Menandai error bisnis/operasional (`400`, `404`, `409`) yang aman ditampilkan ke klien.',
          },
          {
            component: 'asyncHandler(fn)',
            purpose: 'Meneruskan rejection Promise maupun error sinkron ke `next(err)` pada Express 4.',
          },
          {
            component: 'errorHandler(err, _req, res, _next)',
            purpose: 'Jaring pengaman 4-argumen di baris paling akhir Express yang memetakan `AppError`, PG `23505` → `409`, PG `23503` → `400`, dan error lain → `500` generik.',
          },
        ],
      },
      paragraphs: [
        'Salah satu kesalahpahaman paling berbahaya saat baru memakai TypeScript di backend adalah menulis `const body = req.body as CreateProductInput` lalu menganggap data itu otomatis aman. Tidak! TypeScript mengalami **type erasure**: begitu dikompilasi ke JavaScript dan dijalankan Node.js, seluruh `interface` dan `as` lenyap tak berbekas. Jika klien mengirim `price: -5000`, `stock: "sepuluh"`, atau menyusupkan field liar, JavaScript akan meneruskannya ke database.',
        'Karena kita belum memakai pustaka skema otomatis (baru dipelajari di F18), kamu harus menguasai fondasi **validasi manual bertipe TypeScript** terlebih dahulu. Terima input sebagai **`unknown`** (bukan `any`), pastikan bentuk terluarnya objek biasa (`typeof body === "object" && body !== null && !Array.isArray(body)`), periksa setiap field (`sku`, `name`, `price`, `stock`, `categoryId`), kumpulkan seluruh pesan gagal dalam array `details`, dan kembalikan **objek baru yang hanya berisi field yang diizinkan** (*whitelisting*) agar field liar terbuang otomatis.',
        'Untuk memisahkan error bisnis yang disengaja dari kerusakan sistem, buat kelas kustom **`AppError extends Error`** yang membawa `statusCode`, `code`, `message`, dan `details?`. Di mana pun aturan bisnis dilanggar (misal validasi gagal atau stok kurang), cukup tulis `throw new AppError(409, "INSUFFICIENT_STOCK", "Stok tidak cukup")`.',
        'Waspadai **jebakan terkenal Express 4**: jika sebuah route handler memakai `async (req, res) => { await pool.query(...); }` lalu terjadi error di dalam `await`, **Express 4 tidak otomatis menangkap Promise yang *rejected*!** Akibatnya request menggantung tanpa jawaban dan Node.js bisa melempar `UnhandledPromiseRejection`. Solusi bersihnya adalah membungkus setiap route `async` dengan **`asyncHandler`**: `Promise.resolve(fn(req, res, next)).catch(next)`. Pola ini menangkap baik error asinkron maupun error sinkron dan langsung mengalirkannya ke `next(err)`.',
        'Di baris **paling akhir** file server (`app.use(errorHandler)`), pasang satu **Centralized Error Handler** dengan **tepat 4 argumen**: `(err, _req, res, _next)`. Express hanya mengenali fungsi sebagai penangkap error bila memiliki 4 parameter—jangan hapus `_next` walau tidak dipakai! Di dalam fungsi ini kita menangani 4 kasus: (1) `err instanceof AppError` → kirim status dan pesan operasionalnya; (2) kode error PostgreSQL **`23505`** (*unique violation*, mis. SKU `KPI-01` sudah ada) → terjemahkan ke **`409 Conflict` (`DUPLICATE_RESOURCE`)**; (3) kode error PostgreSQL **`23503`** (*foreign key violation*, mis. `category_id: 999` tidak ada di tabel `categories`) → terjemahkan ke **`400 Bad Request` (`INVALID_REFERENCE`)**; (4) error lainnya → catat detail di log terminal server, lalu balas **`500 INTERNAL_ERROR`** generik tanpa membocorkan nama tabel, query, atau stack trace.',
        'Coba sendiri: kerjakan 3 latihan TypeScript di bawah ini untuk menulis validator manual bertipe TS dengan *whitelisting*, membungkus route dengan `asyncHandler` anti-hang Express 4, serta membangun pemetaan error `AppError` + PG `23505`/`23503` + fallback `500` aman.',
      ],
      analogy:
        'Validator manual adalah satpam di pintu depan yang memeriksa tas setiap tamu sesuai daftar izin sebelum masuk dapur. `asyncHandler` adalah tombol darurat otomatis di setiap meja dapur Express 4 yang langsung meneruskan insiden ke pos keamanan pusat (`errorHandler` 4-argumen), tempat kode sandi gudang (`23505`, `23503`) diterjemahkan menjadi pengumuman yang sopan tanpa membocorkan denah dalam gudang.',
      bullets: [
        'Tipe TypeScript lenyap saat runtime (*type erasure*): selalu terima `body: unknown` dan validasi nilai nyatanya.',
        'Kembalikan objek baru berisi field yang diizinkan saja (*whitelisting*) agar properti liar kiriman klien terbuang.',
        'Di Express 4, selalu bungkus handler `async` dengan `asyncHandler` (`Promise.resolve(...).catch(next)`) agar rejection tidak menggantung.',
        'Centralized Error Handler **wajib** memiliki 4 parameter `(err, _req, res, _next)` dan dipasang setelah seluruh rute.',
        'Terjemahkan kode error asli PostgreSQL: **`23505`** → `409 Conflict`, **`23503`** → `400 Bad Request`; sembunyikan detail error `500` dari klien.',
      ],
      table: {
        caption: 'Pemetaan Error di Centralized Error Handler TokoKarsa',
        headers: ['Sumber Error', 'Kode Asli', 'Status HTTP', 'Kode JSON & Catatan Keamanan'],
        rows: [
          ['Error bisnis/validasi sengaja', '`new AppError(status, code, msg)`', 'Sesuai `statusCode`', 'Aman kirim `code`, `message`, dan `details?`'],
          ['PostgreSQL Unique Violation', '`err.code === "23505"`', '`409 Conflict`', '`DUPLICATE_RESOURCE` (contoh: SKU kembar)'],
          ['PostgreSQL Foreign Key Violation', '`err.code === "23503"`', '`400 Bad Request`', '`INVALID_REFERENCE` (contoh: `category_id` tidak ada)'],
          ['Bug/gangguan DB tak terduga', 'Error lain apa pun', '`500 Internal Server Error`', '`INTERNAL_ERROR` generik; detail hanya di log server'],
        ],
      },
      dissectedCode: {
        title: 'Bedah AppError, asyncHandler, Validator Manual TS & Error Handler 4-Argumen',
        language: 'ts',
        caption: 'Empat komponen inti penanganan input dan error untuk backend Express 4 + PostgreSQL.',
        lines: [
          {
            code: "import type { NextFunction, Request, RequestHandler, Response } from 'express';",
            syntaxFocus: 'Impor tipe Express',
            explanation: 'Mengambil tipe resmi untuk request, response, middleware, dan fungsi `next`.',
            whyUsed: 'Menjaga tanda tangan parameter `errorHandler` tetap 4 argumen secara ketat.',
          },
          {
            code: 'export class AppError extends Error {',
            syntaxFocus: 'Custom class error operasional',
            explanation: 'Membedakan error bisnis yang disengaja dari error tak terduga.',
            whyUsed: 'Memungkinkan `err instanceof AppError` di pusat penanganan error.',
          },
          {
            code: '  readonly statusCode: number;\n  readonly code: string;\n  readonly details?: string[];',
            syntaxFocus: 'Deklarasi properti eksplisit',
            explanation: 'Menyimpan kode HTTP, kode error mesin, dan rincian opsional secara `readonly`.',
            whyUsed: 'Aman dijalankan di `tsc --strict` maupun runner TypeScript ringan.',
          },
          {
            code: '  constructor(statusCode: number, code: string, message: string, details?: string[]) {\n    super(message);\n    this.statusCode = statusCode;\n    this.code = code;\n    this.details = details;\n  }\n}',
            syntaxFocus: 'Konstruktor AppError',
            explanation: 'Memanggil `super(message)` agar properti `message` dan `stack` terbentuk benar.',
            whyUsed: 'Wajib dilakukan pada setiap subclass `Error` di JavaScript/TypeScript.',
          },
          {
            code: 'export function asyncHandler(fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>): RequestHandler {',
            syntaxFocus: 'Pembungkus route async Express 4',
            explanation: 'Menerima fungsi route asinkron dan mengembalikan `RequestHandler` standar Express.',
            whyUsed: 'Menutup kelemahan Express 4 yang tidak menangkap Promise rejected secara otomatis.',
          },
          {
            code: '  return (req, res, next) => {\n    Promise.resolve(fn(req, res, next)).catch(next);\n  };\n}',
            syntaxFocus: 'Promise.resolve(...).catch(next)',
            explanation: 'Menangkap penolakan async sekaligus lemparan error sinkron lalu mengirimkannya ke `next(err)`.',
            whyUsed: 'Mencegah request menggantung tanpa jawaban dan crash `UnhandledPromiseRejection`.',
          },
          {
            code: 'function readPgErrorCode(err: unknown): string | undefined {',
            syntaxFocus: 'Type guard kode error PG',
            explanation: 'Memeriksa secara aman apakah `err` adalah objek yang memiliki properti `code` bertipe `string`.',
            whyUsed: 'Menghindari pemakaian `any` saat menginspeksi error dari driver `pg`.',
          },
          {
            code: "  if (typeof err === 'object' && err !== null && 'code' in err && typeof err.code === 'string') {\n    return err.code;\n  }\n  return undefined;\n}",
            syntaxFocus: 'Narrowing unknown dengan aman',
            explanation: 'Mengembalikan kode SQLSTATE PostgreSQL seperti `"23505"` atau `"23503"` bila tersedia.',
            whyUsed: '100% aman di TypeScript mode `--strict`.',
          },
          {
            code: 'export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {',
            syntaxFocus: 'WAJIB tepat 4 parameter',
            explanation: 'Express hanya mendaftarkan middleware sebagai error handler bila `fn.length === 4`.',
            whyUsed: 'Awalan `_` memberi tahu TypeScript bahwa `_req` dan `_next` sengaja tidak dipanggil.',
          },
          {
            code: '  if (err instanceof AppError) {',
            syntaxFocus: 'Cabang error operasional',
            explanation: 'Jika error berasal dari validasi atau aturan bisnis, kirim status dan pesannya.',
            whyUsed: 'Membantu pengguna memperbaiki input secara jelas.',
          },
          {
            code: '    const body = err.details && err.details.length > 0 ? { error: { code: err.code, message: err.message, details: err.details } } : { error: { code: err.code, message: err.message } };\n    res.status(err.statusCode).json(body);\n    return;\n  }',
            syntaxFocus: 'Kirim amplop error baku',
            explanation: 'Konsisten dengan kontrak REST API dari sub-modul 16.3.',
            whyUsed: 'Sertakan `return` agar eksekusi tidak lanjut ke cabang `500`.',
          },
          {
            code: '  const pgCode = readPgErrorCode(err);',
            syntaxFocus: 'Baca kode SQLSTATE',
            explanation: 'Mengekstrak kode error resmi PostgreSQL tanpa membocorkan teks SQL mentah.',
            whyUsed: 'Menjadi dasar penerjemahan konflik unik dan referensi FK.',
          },
          {
            code: "  if (pgCode === '23505') {\n    res.status(409).json({ error: { code: 'DUPLICATE_RESOURCE', message: 'Data dengan nilai unik tersebut sudah terdaftar.' } });\n    return;\n  }",
            syntaxFocus: 'PG 23505 -> 409 Conflict',
            explanation: 'Menerjemahkan pelanggaran constraint `UNIQUE` (mis. SKU ganda) menjadi status HTTP konflik.',
            whyUsed: 'Klien mendapat pesan ramah, bukan `500` menyesatkan.',
          },
          {
            code: "  if (pgCode === '23503') {\n    res.status(400).json({ error: { code: 'INVALID_REFERENCE', message: 'Referensi data terkait tidak ditemukan.' } });\n    return;\n  }",
            syntaxFocus: 'PG 23503 -> 400 Bad Request',
            explanation: 'Menerjemahkan pelanggaran `FOREIGN KEY` (mis. `category_id` tidak ada di tabel `categories`).',
            whyUsed: 'Menjelaskan bahwa ID referensi kiriman klien tidak valid.',
          },
          {
            code: "  console.error('[UNHANDLED_ERROR]', err);\n  res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Terjadi gangguan pada server.' } });\n}",
            syntaxFocus: 'Log internal & 500 generik',
            explanation: 'Detail teknis dicatat di terminal server, sedangkan klien hanya menerima pesan umum.',
            whyUsed: 'Mencegah kebocoran struktur tabel, path file, atau rahasia koneksi.',
          },
        ],
      },
      exercises: [
        {
          id: 'f16-m4-ex1',
          title: 'Validator Manual Bertipe TypeScript untuk POST /api/products',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Lengkapi `validateCreateProduct(body: unknown): CreateProductInput` tanpa pustaka eksternal.\n\nAturan validasi & normalisasi:\n- Jika `body` bukan objek biasa (`typeof body !== "object" || body === null || Array.isArray(body)`), lempar `new AppError(400, "VALIDATION_ERROR", "Body wajib berupa objek JSON.")`.\n- `sku`: wajib `string` minimal 3 karakter setelah `.trim()`, normalisasi ke huruf kapital (`toUpperCase()`). Pesan detail: `"sku minimal 3 karakter"`.\n- `name`: wajib `string` minimal 3 karakter setelah `.trim()`, simpan hasil `.trim()`. Pesan detail: `"name minimal 3 karakter"`.\n- `price`: wajib `number` integer `> 0`. Pesan detail: `"price wajib bilangan bulat > 0"`.\n- `stock`: wajib `number` integer `>= 0`. Pesan detail: `"stock wajib bilangan bulat >= 0"`.\n- `categoryId`: wajib `number` integer `> 0`. Pesan detail: `"categoryId wajib bilangan bulat > 0"`.\n- Jika ada 1 atau lebih detail gagal, lempar `new AppError(400, "VALIDATION_ERROR", "Data produk tidak valid.", details)`.\n- Jika valid, kembalikan objek baru yang **hanya** berisi 5 field tersebut (buang properti liar seperti `extra`).\n\nOutput harus persis seperti cetakan kode uji.',
          starterCode: `class AppError extends Error {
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

interface CreateProductInput {
  sku: string;
  name: string;
  price: number;
  stock: number;
  categoryId: number;
}

function validateCreateProduct(body: unknown): CreateProductInput {
  // TODO: cek bentuk objek, validasi 5 field, lempar AppError jika gagal, dan whitelist hasil akhir
  return { sku: '', name: '', price: 0, stock: 0, categoryId: 0 };
}

function runCase(label: string, payload: unknown): void {
  try {
    const clean = validateCreateProduct(payload);
    console.log(label + '|OK|' + JSON.stringify(clean));
  } catch (err) {
    if (err instanceof AppError) {
      console.log(label + '|ERR:' + err.statusCode + '|' + err.code + '|' + err.details.join(';'));
      return;
    }
    console.log(label + '|UNEXPECTED');
  }
}

runCase('VALID', {
  sku: ' gul-01 ',
  name: '  Gula Aren 500g ',
  price: 25000,
  stock: 10,
  categoryId: 1,
  extra: 'HARUS_DIBUANG',
});
runCase('ARRAY', []);
runCase('BAD_ALL', { sku: 'a', name: ' ', price: -100, stock: 1.5, categoryId: 0 });`,
          expectedOutput: [
            'VALID|OK|{"sku":"GUL-01","name":"Gula Aren 500g","price":25000,"stock":10,"categoryId":1}',
            'ARRAY|ERR:400|VALIDATION_ERROR|',
            'BAD_ALL|ERR:400|VALIDATION_ERROR|sku minimal 3 karakter;name minimal 3 karakter;price wajib bilangan bulat > 0;stock wajib bilangan bulat >= 0;categoryId wajib bilangan bulat > 0',
          ],
          hints: [
            'Simpan hasil cast terkendali `const record = body as Record<string, unknown>;` hanya **setelah** memastikan `typeof body === "object" && body !== null && !Array.isArray(body)`.',
            'Gunakan `Number.isInteger(...)` untuk mengecek `price`, `stock`, dan `categoryId`.',
            'Jangan lupa mengembalikan objek literal baru berisi 5 field resmi saja (jangan pakai `{ ...record }`).',
          ],
          solution: `class AppError extends Error {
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

interface CreateProductInput {
  sku: string;
  name: string;
  price: number;
  stock: number;
  categoryId: number;
}

function validateCreateProduct(body: unknown): CreateProductInput {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Body wajib berupa objek JSON.');
  }

  const record = body as Record<string, unknown>;
  const details: string[] = [];

  const sku = typeof record.sku === 'string' ? record.sku.trim().toUpperCase() : '';
  if (sku.length < 3) details.push('sku minimal 3 karakter');

  const name = typeof record.name === 'string' ? record.name.trim() : '';
  if (name.length < 3) details.push('name minimal 3 karakter');

  const price = record.price;
  if (typeof price !== 'number' || !Number.isInteger(price) || price <= 0) {
    details.push('price wajib bilangan bulat > 0');
  }

  const stock = record.stock;
  if (typeof stock !== 'number' || !Number.isInteger(stock) || stock < 0) {
    details.push('stock wajib bilangan bulat >= 0');
  }

  const categoryId = record.categoryId;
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

function runCase(label: string, payload: unknown): void {
  try {
    const clean = validateCreateProduct(payload);
    console.log(label + '|OK|' + JSON.stringify(clean));
  } catch (err) {
    if (err instanceof AppError) {
      console.log(label + '|ERR:' + err.statusCode + '|' + err.code + '|' + err.details.join(';'));
      return;
    }
    console.log(label + '|UNEXPECTED');
  }
}

runCase('VALID', {
  sku: ' gul-01 ',
  name: '  Gula Aren 500g ',
  price: 25000,
  stock: 10,
  categoryId: 1,
  extra: 'HARUS_DIBUANG',
});
runCase('ARRAY', []);
runCase('BAD_ALL', { sku: 'a', name: ' ', price: -100, stock: 1.5, categoryId: 0 });`,
        },
        {
          id: 'f16-m4-ex2',
          title: 'Wrapper asyncHandler Anti-Hang Express 4',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Pada Express 4, error yang dilempar dari handler `async` tidak otomatis sampai ke `next(err)`. Lengkapi fungsi `asyncHandler(fn: AsyncRouteFn): SyncHandler` menggunakan pola `Promise.resolve(fn(req, res, next)).catch(next)` agar baik rejection asinkron maupun error sinkron langsung diteruskan ke `next(err)`.\n\nOutput yang dicetak oleh kode uji untuk 3 rute harus persis:\n- `OK_ROUTE|STATUS:200|BODY:OK`\n- `ASYNC_ERR|NEXT:Produk tidak ada`\n- `SYNC_ERR|NEXT:Gagal sinkron`',
          starterCode: `interface MiniReq {
  path: string;
}

interface MiniRes {
  statusCode: number;
  body: string;
  send(status: number, body: string): void;
}

type NextFn = (err?: unknown) => void;
type AsyncRouteFn = (req: MiniReq, res: MiniRes, next: NextFn) => Promise<void>;
type SyncHandler = (req: MiniReq, res: MiniRes, next: NextFn) => void;

function asyncHandler(fn: AsyncRouteFn): SyncHandler {
  // TODO: bungkus pemanggilan fn(req, res, next) dengan Promise.resolve(...).catch(next)
  return (_req: MiniReq, _res: MiniRes, _next: NextFn): void => {
    void fn;
  };
}

async function runMiniRoute(label: string, handler: SyncHandler): Promise<void> {
  const req: MiniReq = { path: '/api/products' };
  const res: MiniRes = {
    statusCode: 0,
    body: '',
    send(status: number, body: string): void {
      res.statusCode = status;
      res.body = body;
    },
  };
  let caughtErr: unknown = undefined;
  const next: NextFn = (err?: unknown) => {
    caughtErr = err;
  };

  try {
    handler(req, res, next);
    await Promise.resolve();
    await Promise.resolve();
  } catch (syncErr) {
    caughtErr = syncErr;
    console.log(label + '|LEAKED_SYNC');
    return;
  }

  if (caughtErr instanceof Error) {
    console.log(label + '|NEXT:' + caughtErr.message);
  } else if (res.statusCode > 0) {
    console.log(label + '|STATUS:' + res.statusCode + '|BODY:' + res.body);
  } else {
    console.log(label + '|HANG');
  }
}

const okRoute = asyncHandler(async (_req, res) => {
  await Promise.resolve();
  res.send(200, 'OK');
});

const asyncErrRoute = asyncHandler(async () => {
  await Promise.resolve();
  throw new Error('Produk tidak ada');
});

const syncErrRoute = asyncHandler((() => {
  throw new Error('Gagal sinkron');
}) as unknown as AsyncRouteFn);

await runMiniRoute('OK_ROUTE', okRoute);
await runMiniRoute('ASYNC_ERR', asyncErrRoute);
await runMiniRoute('SYNC_ERR', syncErrRoute);`,
          expectedOutput: [
            'OK_ROUTE|STATUS:200|BODY:OK',
            'ASYNC_ERR|NEXT:Produk tidak ada',
            'SYNC_ERR|NEXT:Gagal sinkron',
          ],
          hints: [
            'Jika hanya menulis `fn(req, res, next).catch(next)`, error sinkron sebelum `return Promise` akan lolos!',
            'Gunakan `Promise.resolve().then(() => fn(req, res, next)).catch(next);` agar error sinkron **dan** rejection asinkron sama-sama tertangkap.',
          ],
          solution: `interface MiniReq {
  path: string;
}

interface MiniRes {
  statusCode: number;
  body: string;
  send(status: number, body: string): void;
}

type NextFn = (err?: unknown) => void;
type AsyncRouteFn = (req: MiniReq, res: MiniRes, next: NextFn) => Promise<void>;
type SyncHandler = (req: MiniReq, res: MiniRes, next: NextFn) => void;

function asyncHandler(fn: AsyncRouteFn): SyncHandler {
  return (req: MiniReq, res: MiniRes, next: NextFn): void => {
    Promise.resolve()
      .then(() => fn(req, res, next))
      .catch(next);
  };
}

async function runMiniRoute(label: string, handler: SyncHandler): Promise<void> {
  const req: MiniReq = { path: '/api/products' };
  const res: MiniRes = {
    statusCode: 0,
    body: '',
    send(status: number, body: string): void {
      res.statusCode = status;
      res.body = body;
    },
  };
  let caughtErr: unknown = undefined;
  const next: NextFn = (err?: unknown) => {
    caughtErr = err;
  };

  try {
    handler(req, res, next);
    await Promise.resolve();
    await Promise.resolve();
  } catch (syncErr) {
    caughtErr = syncErr;
    console.log(label + '|LEAKED_SYNC');
    return;
  }

  if (caughtErr instanceof Error) {
    console.log(label + '|NEXT:' + caughtErr.message);
  } else if (res.statusCode > 0) {
    console.log(label + '|STATUS:' + res.statusCode + '|BODY:' + res.body);
  } else {
    console.log(label + '|HANG');
  }
}

const okRoute = asyncHandler(async (_req, res) => {
  await Promise.resolve();
  res.send(200, 'OK');
});

const asyncErrRoute = asyncHandler(async () => {
  await Promise.resolve();
  throw new Error('Produk tidak ada');
});

const syncErrRoute = asyncHandler((() => {
  throw new Error('Gagal sinkron');
}) as unknown as AsyncRouteFn);

await runMiniRoute('OK_ROUTE', okRoute);
await runMiniRoute('ASYNC_ERR', asyncErrRoute);
await runMiniRoute('SYNC_ERR', syncErrRoute);`,
        },
        {
          id: 'f16-m4-ex3',
          title: 'Centralized Error Handler & Pemetaan Kode Error PostgreSQL (23505 & 23503)',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `mapErrorToHttp(err: unknown): HttpErrorResult` untuk menerjemahkan 4 jenis error secara aman:\n1. `err instanceof AppError` -> `{ status: err.statusCode, code: err.code, message: err.message }`\n2. Error PostgreSQL berkode `"23505"` (unique violation) -> `{ status: 409, code: "DUPLICATE_RESOURCE", message: "Data dengan nilai unik tersebut sudah terdaftar." }`\n3. Error PostgreSQL berkode `"23503"` (foreign key violation) -> `{ status: 400, code: "INVALID_REFERENCE", message: "Referensi data terkait tidak ditemukan." }`\n4. Error lain apa pun -> `{ status: 500, code: "INTERNAL_ERROR", message: "Terjadi gangguan pada server." }` (**jangan** pernah membocorkan `err.message` asli).\n\nOutput per baris: `<label>|<status>|<code >|<message>`.',
          starterCode: `class AppError extends Error {
  readonly statusCode: number;
  readonly code: string;

  constructor(statusCode: number, code: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

interface HttpErrorResult {
  status: number;
  code: string;
  message: string;
}

function mapErrorToHttp(err: unknown): HttpErrorResult {
  // TODO: tangani AppError, kode PG 23505 -> 409, PG 23503 -> 400, dan fallback 500 aman
  return { status: 0, code: 'UNKNOWN', message: '' };
}

const errors: Array<{ label: string; err: unknown }> = [
  { label: 'APP', err: new AppError(404, 'PRODUCT_NOT_FOUND', 'SKU KPI-99 tidak ada.') },
  { label: 'PG_DUP', err: { code: '23505', detail: 'Key (sku)=(KPI-01) already exists.' } },
  { label: 'PG_FK', err: { code: '23503', detail: 'Key (category_id)=(999) is not present.' } },
  { label: 'SECRET', err: new Error('SELECT password FROM secret_table gagal!') },
];

for (const item of errors) {
  const res = mapErrorToHttp(item.err);
  console.log(item.label + '|' + res.status + '|' + res.code + '|' + res.message);
}`,
          expectedOutput: [
            'APP|404|PRODUCT_NOT_FOUND|SKU KPI-99 tidak ada.',
            'PG_DUP|409|DUPLICATE_RESOURCE|Data dengan nilai unik tersebut sudah terdaftar.',
            'PG_FK|400|INVALID_REFERENCE|Referensi data terkait tidak ditemukan.',
            'SECRET|500|INTERNAL_ERROR|Terjadi gangguan pada server.',
          ],
          hints: [
            'Cek `if (err instanceof AppError)` paling awal.',
            'Untuk error PG, periksa `typeof err === "object" && err !== null && "code" in err && typeof err.code === "string"`.',
            'Pastikan cabang terakhir mengembalikan pesan statis `"Terjadi gangguan pada server."` tanpa menyisipkan `err.message`.',
          ],
          solution: `class AppError extends Error {
  readonly statusCode: number;
  readonly code: string;

  constructor(statusCode: number, code: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

interface HttpErrorResult {
  status: number;
  code: string;
  message: string;
}

function mapErrorToHttp(err: unknown): HttpErrorResult {
  if (err instanceof AppError) {
    return {
      status: err.statusCode,
      code: err.code,
      message: err.message,
    };
  }

  if (typeof err === 'object' && err !== null && 'code' in err && typeof err.code === 'string') {
    if (err.code === '23505') {
      return {
        status: 409,
        code: 'DUPLICATE_RESOURCE',
        message: 'Data dengan nilai unik tersebut sudah terdaftar.',
      };
    }
    if (err.code === '23503') {
      return {
        status: 400,
        code: 'INVALID_REFERENCE',
        message: 'Referensi data terkait tidak ditemukan.',
      };
    }
  }

  return {
    status: 500,
    code: 'INTERNAL_ERROR',
    message: 'Terjadi gangguan pada server.',
  };
}

const errors: Array<{ label: string; err: unknown }> = [
  { label: 'APP', err: new AppError(404, 'PRODUCT_NOT_FOUND', 'SKU KPI-99 tidak ada.') },
  { label: 'PG_DUP', err: { code: '23505', detail: 'Key (sku)=(KPI-01) already exists.' } },
  { label: 'PG_FK', err: { code: '23503', detail: 'Key (category_id)=(999) is not present.' } },
  { label: 'SECRET', err: new Error('SELECT password FROM secret_table gagal!') },
];

for (const item of errors) {
  const res = mapErrorToHttp(item.err);
  console.log(item.label + '|' + res.status + '|' + res.code + '|' + res.message);
}`,
        },
      ],
      pitfalls: [
        {
          title: 'Mengira "req.body as CreateProductInput" sudah memvalidasi data runtime',
          mistake:
            'Tidak menulis pengecekan runtime karena TypeScript tidak memberi garis merah, lalu data negatif atau tipe salah merusak tabel `products`.',
          industryFix:
            'Anggap semua input luar bertipe `unknown` dan wajib jalankan validator manual bertipe TypeScript sebelum masuk ke logika bisnis.',
        },
        {
          title: 'Menghapus parameter _next pada Centralized Error Handler',
          mistake:
            'Merapikan `(err, req, res, next)` menjadi `(err, req, res)`—Express langsung menganggapnya middleware biasa dan tidak pernah memanggilnya saat error.',
          industryFix:
            'Pertahankan tepat 4 parameter dengan awalan underscore (`_req`, `_next`) dan daftarkan paling akhir setelah seluruh rute.',
        },
        {
          title: 'Lupa membungkus async handler di Express 4',
          mistake:
            'Melempar `new AppError(...)` di dalam route `async` tanpa `try/catch` atau `asyncHandler`, membuat permintaan browser menggantung selamanya.',
          industryFix:
            'Bungkus setiap route `async` dengan `asyncHandler` (`Promise.resolve().then(() => fn(...)).catch(next)`).',
        },
        {
          title: 'Mengirim detail SQL atau stack trace error 500 ke browser',
          mistake:
            'Menulis `res.status(500).json({ message: err.message })` sehingga nama tabel, kolom, dan pesan internal PostgreSQL bocor ke publik.',
          industryFix:
            'Terjemahkan kode PG `23505`/`23503` ke pesan ramah, dan untuk error lain cukup catat di terminal server lalu kirim pesan `500` generik.',
        },
      ],
    },
    {
      id: 'f16-m5',
      code: '16.5',
      title: 'Arsitektur Berlapis: Route → Controller → Service → Repository',
      summary:
        'Setelah ini kamu bisa memisahkan kode backend TokoKarsa menjadi 4 lapisan bersih (Route, Controller, Service, Repository) dengan arah ketergantungan searah sehingga logika bisnis bebas Express dan bebas SQL serta mudah dirawat dan diuji.',
      estimatedMinutes: 35,
      architectureBlueprint: {
        whatWeBuild:
          'Pemisahan tanggung jawab 4 lapis untuk fitur produk TokoKarsa (`products.routes.ts` → `products.controller.ts` → `products.service.ts` → `products.repo.ts`).',
        whyArchitecturally:
          'Mencampur routing, validasi, rumus bisnis, dan SQL dalam satu file membuat perubahan kecil berisiko merusak banyak bagian. Pemisahan 4 lapis mengisolasi perubahan dan memungkinkan Service diuji dengan repository tiruan *in-memory* tanpa menghidupkan PostgreSQL atau HTTP.',
        componentsNeeded: [
          {
            component: 'Route (routes/products.routes.ts)',
            purpose: 'Memetakan URL path dan HTTP Method ke Controller lewat `asyncHandler`.',
          },
          {
            component: 'Controller (controllers/products.controller.ts)',
            purpose: 'Penerjemah HTTP: baca `req.params`/`req.body`, panggil validator, kirim hasil ke Service, lalu balas `res.status(...).json(...)`.',
          },
          {
            component: 'Service (services/products.service.ts)',
            purpose: 'Otak aturan bisnis murni (cek stok, normalisasi SKU, lempar `AppError`) tanpa menyentuh `req`/`res` maupun SQL.',
          },
          {
            component: 'Repository (repositories/products.repo.ts)',
            purpose: 'Satu-satunya lapisan yang memegang `pool`, query `$1/$2`, dan mapper baris `BIGINT` → `number`.',
          },
        ],
      },
      paragraphs: [
        'Ketika API baru punya 2–3 endpoint, menulis validasi, perhitungan stok, `pool.query(...)`, dan `res.json(...)` dalam satu fungsi `app.patch(...)` memang terasa cepat. Namun begitu TokoKarsa bertambah fitur—ubah stok, arsip produk, riwayat transaksi, laporan harian—file tunggal itu cepat berubah menjadi *spaghetti code* ratusan baris. Mengubah satu aturan bisnis memaksamu menyisir teks SQL dan kode Express sekaligus.',
        'Standar industri memecah backend menjadi **4 lapisan tipis** dengan alur satu arah **`Route → Controller → Service → Repository`**. **Route** adalah papan penunjuk arah: hanya mendaftarkan URL path, HTTP Method, dan memasang `asyncHandler`. Ia tidak boleh tahu cara memvalidasi angka atau menulis SQL.',
        '**Controller** adalah penerjemah HTTP: membaca `req.params`, `req.query`, dan `req.body`, memanggil validator manual (16.4), menyerahkan data bersih (bukan objek `req`!) ke Service, lalu membungkus hasilnya ke `res.status(...).json({ data })`. Tidak boleh ada query SQL di Controller.',
        '**Service** adalah otak aturan bisnis murni: menormalisasi kode SKU, memeriksa apakah produk aktif (`deleted_at === null`), memastikan stok tidak menjadi negatif (`409 INSUFFICIENT_STOCK`), serta melempar `AppError`. Service **dilarang keras** mengimpor objek `req`/`res` Express atau menulis string SQL. Karena hanya bergantung pada interface **`ProductRepository`**, Service mudah diuji memakai mock array di memori dalam milidetik.',
        '**Repository** adalah satu-satunya lapisan yang berbicara dengan PostgreSQL: memegang `pg.Pool`, menyusun parameterized query `$1/$2`, dan memetakan baris mentah `BIGINT` (`string`) ke tipe domain `Product` (`number`). Repository **tidak boleh** mengembalikan status HTTP `400`/`404` atau menyentuh `res.json()`.',
        'Coba sendiri: kerjakan 3 latihan TypeScript di bawah ini untuk mengaudit batas tanggung jawab 4 lapisan, menulis `adjustStockService` murni yang bebas Express/SQL, serta merakit alur `Controller → Service → Repository` untuk fitur soft delete produk.',
      ],
      analogy:
        'Bayangkan restoran besar: **Route** adalah papan daftar meja dan pintu; **Controller** adalah pramusaji yang menerjemahkan pesanan tamu menjadi tiket standar lalu mengantar hidangan ke meja; **Service** adalah kepala koki yang mengatur resep dan memutuskan apakah pesanan bisa dibuat; **Repository** adalah petugas gudang yang mengambil serta mencatat bahan di rak PostgreSQL. Kepala koki tidak perlu tahu nomor meja tamu (`req`/`res`), dan pramusaji tidak perlu masuk sendiri ke gudang (`pool.query`).',
      bullets: [
        'Alur ketergantungan wajib satu arah: `Route → Controller → Service → Repository`.',
        'Jangan pernah mengirim objek `req` atau `res` Express ke dalam Service maupun Repository.',
        'Jangan menulis string SQL atau memanggil `pool.query` di luar lapisan Repository.',
        'Gunakan kontrak interface (`ProductRepository`) agar Service mudah diuji dengan penyimpanan tiruan tanpa PostgreSQL.',
        'Hindari *over-engineering*: cukup 4 lapisan tipis dan jelas per domain (`products`, `transactions`).',
      ],
      table: {
        caption: 'Batas Tanggung Jawab 4 Lapisan Backend TokoKarsa',
        headers: ['Lapisan', 'Boleh Mengurus', 'Dilarang Mengurus', 'Contoh File'],
        rows: [
          ['Route', 'Path URL, HTTP Method, `asyncHandler`', 'SQL, aturan bisnis, validasi detail', '`routes/products.routes.ts`'],
          ['Controller', '`req`/`res`, validator input, status HTTP', 'Query SQL `SELECT`/`UPDATE`, `pool`', '`controllers/products.controller.ts`'],
          ['Service', 'Aturan bisnis, `AppError`, normalisasi domain', 'Objek `req`/`res`, status `res.json`, SQL', '`services/products.service.ts`'],
          ['Repository', '`pool.query`, `$1/$2`, mapper `BIGINT`', 'Status HTTP, `req`/`res`, format amplop JSON', '`repositories/products.repo.ts`'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Fitur End-to-End PATCH /api/products/:sku/stock Lewat 4 Lapisan',
        language: 'ts',
        caption:
          'Satu alur nyata yang menembus Route → Controller → Service → Repository dengan batas bersih di setiap lapisan.',
        lines: [
          {
            code: '// 1. ROUTE (routes/products.routes.ts)\nexport function registerProductRoutes(router: Router, controller: ProductController): void {\n  router.patch(\'/products/:sku/stock\', asyncHandler((req, res) => controller.adjustStock(req, res)));\n}',
            syntaxFocus: 'Lapisan Route tipis',
            explanation: 'Hanya memetakan method `PATCH` dan path `/products/:sku/stock` ke method Controller lewat `asyncHandler`.',
            whyUsed: 'Satu pandangan langsung menampilkan seluruh peta endpoint produk.',
          },
          {
            code: '// 2. CONTROLLER (controllers/products.controller.ts)\nasync adjustStock(req: Request, res: Response): Promise<void> {',
            syntaxFocus: 'Lapisan penerjemah HTTP',
            explanation: 'Membuka `req.params.sku` dan `req.body` lalu memanggil Service tanpa SQL sedikit pun.',
            whyUsed: 'Panjang Controller ideal cukup 10–15 baris saja.',
          },
          {
            code: "  const rawDelta = (req.body as { delta?: unknown })?.delta;\n  if (typeof rawDelta !== 'number' || !Number.isInteger(rawDelta) || rawDelta === 0) {\n    throw new AppError(400, 'INVALID_DELTA', 'delta wajib bilangan bulat selain 0.');\n  }",
            syntaxFocus: 'Validasi bentuk input HTTP',
            explanation: 'Menolak nilai non-angka, desimal, atau nol di pintu masuk HTTP.',
            whyUsed: 'Menghentikan input cacat sebelum menyentuh aturan bisnis.',
          },
          {
            code: '  const updated = await this.service.adjustStock(String(req.params.sku ?? \'\'), rawDelta);\n  res.status(200).json({ data: updated });\n}',
            syntaxFocus: 'Delegasi ke Service & balas 200',
            explanation: 'Mengirim nilai primitif bersih ke Service dan mengemas hasilnya dalam amplop `{ data }`.',
            whyUsed: 'Service tetap murni tanpa tergantung objek Express.',
          },
          {
            code: '// 3. SERVICE (services/products.service.ts)\nexport interface ProductRepository {\n  findActiveBySku(sku: string): Promise<Product | null>;\n  updateStock(sku: string, newStock: number): Promise<Product>;\n}',
            syntaxFocus: 'Kontrak interface Repository',
            explanation: 'Menentukan operasi data yang dibutuhkan Service tanpa terikat detail driver `pg`.',
            whyUsed: 'Memungkinkan pengujian cepat memakai repository palsu *in-memory*.',
          },
          {
            code: 'async adjustStock(rawSku: string, delta: number): Promise<Product> {\n  const sku = rawSku.trim().toUpperCase();',
            syntaxFocus: 'Otak bisnis bebas HTTP',
            explanation: 'Menormalisasi SKU (`"kpi-01"` → `"KPI-01"`) sesuai aturan toko.',
            whyUsed: 'Tetap jalan walau dipanggil dari REST API maupun skrip CLI.',
          },
          {
            code: "  const product = await this.repo.findActiveBySku(sku);\n  if (!product) throw new AppError(404, 'PRODUCT_NOT_FOUND', 'Produk aktif tidak ditemukan.');",
            syntaxFocus: 'Cek keberadaan produk aktif',
            explanation: 'Menolak perubahan stok pada SKU yang tidak ada atau sudah di-soft-delete.',
            whyUsed: 'Menjaga konsistensi katalog produk.',
          },
          {
            code: "  const nextStock = product.stock + delta;\n  if (nextStock < 0) throw new AppError(409, 'INSUFFICIENT_STOCK', 'Stok tidak boleh menjadi negatif.');",
            syntaxFocus: 'Guard stok tidak boleh negatif',
            explanation: 'Menerapkan aturan bisnis inti sebelum meminta Repository memperbarui database.',
            whyUsed: 'Mengembalikan `409 Conflict` yang jelas bila stok kurang.',
          },
          {
            code: '  return this.repo.updateStock(sku, nextStock);\n}',
            syntaxFocus: 'Delegasi simpan ke Repository',
            explanation: 'Meminta Repository menyimpan nilai stok baru tanpa menulis satu kata SQL pun di sini.',
            whyUsed: 'Pemisahan tanggung jawab terjaga utuh.',
          },
          {
            code: '// 4. REPOSITORY (repositories/products.repo.ts)\nasync findActiveBySku(sku: string): Promise<Product | null> {',
            syntaxFocus: 'Lapisan SQL murni',
            explanation: 'Satu-satunya lapisan yang memegang objek `Pool` dan mengetahui struktur kolom tabel `products`.',
            whyUsed: 'Perubahan nama kolom cukup diedit di satu file ini.',
          },
          {
            code: "  const result = await this.pool.query<ProductDbRow>(\n    'SELECT id, sku, name, price, stock, deleted_at FROM products WHERE sku = $1 AND deleted_at IS NULL',\n    [sku]\n  );\n  return result.rows[0] ? mapProductRow(result.rows[0]) : null;\n}",
            syntaxFocus: 'Parameterized query + mapper BIGINT',
            explanation: 'Menyaring `deleted_at IS NULL` dan langsung memetakan baris `pg` ke domain `Product`.',
            whyUsed: 'Memadukan prinsip sub-modul 16.2 langsung ke dalam arsitektur 16.5.',
          },
          {
            code: "async updateStock(sku: string, newStock: number): Promise<Product> {\n  const result = await this.pool.query<ProductDbRow>(\n    'UPDATE products SET stock = $1 WHERE sku = $2 AND deleted_at IS NULL RETURNING id, sku, name, price, stock, deleted_at',\n    [newStock, sku]\n  );\n  return mapProductRow(result.rows[0]);\n}",
            syntaxFocus: 'UPDATE RETURNING + mapper',
            explanation: 'Memperbarui stok dan langsung mengembalikan baris teranyar yang sudah dipetakan.',
            whyUsed: 'Menghindari query `SELECT` kedua yang tidak perlu.',
          },
        ],
      },
      exercises: [
        {
          id: 'f16-m5-ex1',
          title: 'Audit Batas Tanggung Jawab 4 Lapisan Backend',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `auditLayerRule(layer: LayerName, action: LayerAction): string` untuk menilai apakah sebuah aksi boleh berada di lapisan tersebut.\n\nAturan kembalian persis:\n- `("route", "REGISTER_PATH")` -> `"BOLEH"`\n- `("route", "RUN_SQL")` -> `"LARANG:SQL_DI_ROUTE"`\n- `("controller", "READ_REQ_BODY")` -> `"BOLEH"`\n- `("controller", "RUN_SQL")` -> `"LARANG:SQL_DI_CONTROLLER"`\n- `("service", "CHECK_STOCK")` -> `"BOLEH"`\n- `("service", "SEND_HTTP_RES")` -> `"LARANG:HTTP_DI_SERVICE"`\n- `("repository", "RUN_SQL")` -> `"BOLEH"`\n- `("repository", "SEND_HTTP_RES")` -> `"LARANG:HTTP_DI_REPOSITORY"`\n\nOutput per baris: `<layer>:<action>=><hasil>`.',
          starterCode: `type LayerName = 'route' | 'controller' | 'service' | 'repository';
type LayerAction = 'REGISTER_PATH' | 'READ_REQ_BODY' | 'CHECK_STOCK' | 'RUN_SQL' | 'SEND_HTTP_RES';

function auditLayerRule(layer: LayerName, action: LayerAction): string {
  // TODO: kembalikan 'BOLEH' atau kode larangan persis sesuai tanggung jawab 4 lapis
  return '';
}

const checks: Array<{ layer: LayerName; action: LayerAction }> = [
  { layer: 'route', action: 'REGISTER_PATH' },
  { layer: 'route', action: 'RUN_SQL' },
  { layer: 'controller', action: 'READ_REQ_BODY' },
  { layer: 'controller', action: 'RUN_SQL' },
  { layer: 'service', action: 'CHECK_STOCK' },
  { layer: 'service', action: 'SEND_HTTP_RES' },
  { layer: 'repository', action: 'RUN_SQL' },
  { layer: 'repository', action: 'SEND_HTTP_RES' },
];

for (const c of checks) {
  console.log(c.layer + ':' + c.action + '=>' + auditLayerRule(c.layer, c.action));
}`,
          expectedOutput: [
            'route:REGISTER_PATH=>BOLEH',
            'route:RUN_SQL=>LARANG:SQL_DI_ROUTE',
            'controller:READ_REQ_BODY=>BOLEH',
            'controller:RUN_SQL=>LARANG:SQL_DI_CONTROLLER',
            'service:CHECK_STOCK=>BOLEH',
            'service:SEND_HTTP_RES=>LARANG:HTTP_DI_SERVICE',
            'repository:RUN_SQL=>BOLEH',
            'repository:SEND_HTTP_RES=>LARANG:HTTP_DI_REPOSITORY',
          ],
          hints: [
            'Hanya `repository` yang boleh `RUN_SQL`; selain itu kembalikan `"LARANG:SQL_DI_" + layer.toUpperCase()`.',
            '`service` dan `repository` dilarang `SEND_HTTP_RES`; selain itu kembalikan `"BOLEH"` untuk pasangan valid.',
          ],
          solution: `type LayerName = 'route' | 'controller' | 'service' | 'repository';
type LayerAction = 'REGISTER_PATH' | 'READ_REQ_BODY' | 'CHECK_STOCK' | 'RUN_SQL' | 'SEND_HTTP_RES';

function auditLayerRule(layer: LayerName, action: LayerAction): string {
  if (action === 'RUN_SQL' && layer !== 'repository') {
    return 'LARANG:SQL_DI_' + layer.toUpperCase();
  }
  if (action === 'SEND_HTTP_RES' && (layer === 'service' || layer === 'repository')) {
    return 'LARANG:HTTP_DI_' + layer.toUpperCase();
  }
  return 'BOLEH';
}

const checks: Array<{ layer: LayerName; action: LayerAction }> = [
  { layer: 'route', action: 'REGISTER_PATH' },
  { layer: 'route', action: 'RUN_SQL' },
  { layer: 'controller', action: 'READ_REQ_BODY' },
  { layer: 'controller', action: 'RUN_SQL' },
  { layer: 'service', action: 'CHECK_STOCK' },
  { layer: 'service', action: 'SEND_HTTP_RES' },
  { layer: 'repository', action: 'RUN_SQL' },
  { layer: 'repository', action: 'SEND_HTTP_RES' },
];

for (const c of checks) {
  console.log(c.layer + ':' + c.action + '=>' + auditLayerRule(c.layer, c.action));
}`,
        },
        {
          id: 'f16-m5-ex2',
          title: 'Bangun adjustStockService Murni (Bebas Express & Bebas SQL)',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi bisnis murni `adjustStockService(repo, rawSku, delta)` yang **tidak** menyentuh Express maupun SQL:\n1. Jika `!Number.isInteger(delta) || delta === 0` -> lempar `new AppError(400, "INVALID_DELTA", "delta wajib bilangan bulat selain 0.")`.\n2. Normalisasi `sku = rawSku.trim().toUpperCase()`.\n3. Ambil produk via `await repo.findActiveBySku(sku)`. Jika `null` -> lempar `new AppError(404, "PRODUCT_NOT_FOUND", "Produk aktif tidak ditemukan.")`.\n4. Hitung `nextStock = product.stock + delta`. Jika `nextStock < 0` -> lempar `new AppError(409, "INSUFFICIENT_STOCK", "Stok tidak boleh negatif.")`.\n5. Simpan lewat `return repo.updateStock(sku, nextStock)`.\n\nOutput per baris harus persis seperti cetakan kode uji.',
          starterCode: `class AppError extends Error {
  readonly statusCode: number;
  readonly code: string;

  constructor(statusCode: number, code: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

interface Product {
  sku: string;
  name: string;
  price: number;
  stock: number;
}

interface ProductRepository {
  findActiveBySku(sku: string): Promise<Product | null>;
  updateStock(sku: string, newStock: number): Promise<Product>;
}

async function adjustStockService(
  repo: ProductRepository,
  rawSku: string,
  delta: number
): Promise<Product> {
  // TODO: validasi delta, normalisasi SKU, cek produk aktif, cek stok >= 0, lalu simpan via repo
  throw new AppError(500, 'BELUM', 'Belum diimplementasikan');
}

const memory: Record<string, Product> = {
  'KPI-01': { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 12 },
  'ROT-01': { sku: 'ROT-01', name: 'Roti Gandum', price: 18000, stock: 15 },
};

const mockRepo: ProductRepository = {
  async findActiveBySku(sku: string): Promise<Product | null> {
    return memory[sku] ? { ...memory[sku] } : null;
  },
  async updateStock(sku: string, newStock: number): Promise<Product> {
    memory[sku] = { ...memory[sku], stock: newStock };
    return { ...memory[sku] };
  },
};

async function testAdjust(label: string, sku: string, delta: number): Promise<void> {
  try {
    const updated = await adjustStockService(mockRepo, sku, delta);
    console.log(label + '|OK|' + updated.sku + '|stock=' + updated.stock);
  } catch (err) {
    if (err instanceof AppError) {
      console.log(label + '|ERR:' + err.statusCode + '|' + err.code);
      return;
    }
    console.log(label + '|UNEXPECTED');
  }
}

await testAdjust('TAMBAH', ' kpi-01 ', 5);
await testAdjust('KURANG_LEBIH', 'ROT-01', -20);
await testAdjust('TIDAK_ADA', 'XYZ-99', 2);
await testAdjust('DELTA_NOL', 'KPI-01', 0);`,
          expectedOutput: [
            'TAMBAH|OK|KPI-01|stock=17',
            'KURANG_LEBIH|ERR:409|INSUFFICIENT_STOCK',
            'TIDAK_ADA|ERR:404|PRODUCT_NOT_FOUND',
            'DELTA_NOL|ERR:400|INVALID_DELTA',
          ],
          hints: [
            'Periksa `delta` terlebih dahulu sebelum memanggil Repository.',
            'Pastikan `nextStock < 0` melempar `AppError(409, "INSUFFICIENT_STOCK", ...)` sehingga `memory["ROT-01"].stock` tidak berubah.',
          ],
          solution: `class AppError extends Error {
  readonly statusCode: number;
  readonly code: string;

  constructor(statusCode: number, code: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

interface Product {
  sku: string;
  name: string;
  price: number;
  stock: number;
}

interface ProductRepository {
  findActiveBySku(sku: string): Promise<Product | null>;
  updateStock(sku: string, newStock: number): Promise<Product>;
}

async function adjustStockService(
  repo: ProductRepository,
  rawSku: string,
  delta: number
): Promise<Product> {
  if (!Number.isInteger(delta) || delta === 0) {
    throw new AppError(400, 'INVALID_DELTA', 'delta wajib bilangan bulat selain 0.');
  }

  const sku = rawSku.trim().toUpperCase();
  const product = await repo.findActiveBySku(sku);
  if (!product) {
    throw new AppError(404, 'PRODUCT_NOT_FOUND', 'Produk aktif tidak ditemukan.');
  }

  const nextStock = product.stock + delta;
  if (nextStock < 0) {
    throw new AppError(409, 'INSUFFICIENT_STOCK', 'Stok tidak boleh negatif.');
  }

  return repo.updateStock(sku, nextStock);
}

const memory: Record<string, Product> = {
  'KPI-01': { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 12 },
  'ROT-01': { sku: 'ROT-01', name: 'Roti Gandum', price: 18000, stock: 15 },
};

const mockRepo: ProductRepository = {
  async findActiveBySku(sku: string): Promise<Product | null> {
    return memory[sku] ? { ...memory[sku] } : null;
  },
  async updateStock(sku: string, newStock: number): Promise<Product> {
    memory[sku] = { ...memory[sku], stock: newStock };
    return { ...memory[sku] };
  },
};

async function testAdjust(label: string, sku: string, delta: number): Promise<void> {
  try {
    const updated = await adjustStockService(mockRepo, sku, delta);
    console.log(label + '|OK|' + updated.sku + '|stock=' + updated.stock);
  } catch (err) {
    if (err instanceof AppError) {
      console.log(label + '|ERR:' + err.statusCode + '|' + err.code);
      return;
    }
    console.log(label + '|UNEXPECTED');
  }
}

await testAdjust('TAMBAH', ' kpi-01 ', 5);
await testAdjust('KURANG_LEBIH', 'ROT-01', -20);
await testAdjust('TIDAK_ADA', 'XYZ-99', 2);
await testAdjust('DELTA_NOL', 'KPI-01', 0);`,
        },
        {
          id: 'f16-m5-ex3',
          title: 'Rakit Alur Controller → Service → Repository (Soft Delete Produk)',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Lengkapi alur arsitektur berlapis untuk soft delete produk (`deleted_at` diisi timestamp, **bukan** menghapus baris dari array):\n1. `archiveProductService(repo, rawSku)`:\n   - Normalisasi `sku = rawSku.trim().toUpperCase()`.\n   - Jika kosong, lempar `new AppError(400, "INVALID_SKU", "SKU wajib diisi.")`.\n   - Cari produk aktif via `await repo.findActiveBySku(sku)`; jika `null`, lempar `new AppError(404, "PRODUCT_NOT_FOUND", "Produk aktif tidak ditemukan.")`.\n   - Panggil `return repo.softDelete(sku)`.\n2. `archiveProductController(repo, req)`:\n   - Panggil `await archiveProductService(repo, req.params.sku)` di dalam `try/catch`.\n   - Sukses -> kembalikan `{ status: 200, body: { archived: true, sku: archived.sku } }`.\n   - `AppError` -> kembalikan `{ status: err.statusCode, body: { errorCode: err.code } }`.\n\nOutput yang diharapkan persis 3 baris uji plus baris terakhir `DB|totalRows:4|activeRows:3`.',
          starterCode: `class AppError extends Error {
  readonly statusCode: number;
  readonly code: string;

  constructor(statusCode: number, code: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

interface ProductRecord {
  sku: string;
  name: string;
  price: number;
  stock: number;
  deletedAt: string | null;
}

interface ProductArchiveRepo {
  findActiveBySku(sku: string): Promise<ProductRecord | null>;
  softDelete(sku: string): Promise<ProductRecord>;
}

interface HttpRequest {
  params: { sku: string };
}

interface HttpResponse {
  status: number;
  body: Record<string, unknown>;
}

async function archiveProductService(
  repo: ProductArchiveRepo,
  rawSku: string
): Promise<ProductRecord> {
  // TODO: validasi sku, cek produk aktif, lalu jalankan repo.softDelete(sku)
  throw new AppError(500, 'BELUM', 'Belum diimplementasikan');
}

async function archiveProductController(
  repo: ProductArchiveRepo,
  req: HttpRequest
): Promise<HttpResponse> {
  // TODO: panggil archiveProductService dan terjemahkan hasil / AppError ke HttpResponse
  void repo;
  void req;
  return { status: 500, body: { errorCode: 'BELUM' } };
}

const rows: ProductRecord[] = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 12, deletedAt: null },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, stock: 20, deletedAt: null },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000, stock: 15, deletedAt: null },
  { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000, stock: 8, deletedAt: null },
];

const repo: ProductArchiveRepo = {
  async findActiveBySku(sku: string): Promise<ProductRecord | null> {
    const found = rows.find((r) => r.sku === sku && r.deletedAt === null);
    return found ? { ...found } : null;
  },
  async softDelete(sku: string): Promise<ProductRecord> {
    const found = rows.find((r) => r.sku === sku && r.deletedAt === null);
    if (!found) throw new Error('ROW_NOT_FOUND');
    found.deletedAt = '2026-12-25T10:00:00Z';
    return { ...found };
  },
};

const res1 = await archiveProductController(repo, { params: { sku: ' rot-01 ' } });
const res2 = await archiveProductController(repo, { params: { sku: 'ROT-01' } });
const res3 = await archiveProductController(repo, { params: { sku: '   ' } });

console.log('DELETE_1|' + res1.status + '|' + JSON.stringify(res1.body));
console.log('DELETE_2|' + res2.status + '|' + JSON.stringify(res2.body));
console.log('EMPTY|' + res3.status + '|' + JSON.stringify(res3.body));
const activeRows = rows.filter((r) => r.deletedAt === null).length;
console.log('DB|totalRows:' + rows.length + '|activeRows:' + activeRows);`,
          expectedOutput: [
            'DELETE_1|200|{"archived":true,"sku":"ROT-01"}',
            'DELETE_2|404|{"errorCode":"PRODUCT_NOT_FOUND"}',
            'EMPTY|400|{"errorCode":"INVALID_SKU"}',
            'DB|totalRows:4|activeRows:3',
          ],
          hints: [
            'Di `archiveProductService`, cek `sku.length === 0` terlebih dahulu sebelum memanggil `findActiveBySku`.',
            'Di `archiveProductController`, tangkap `err` lalu cek `if (err instanceof AppError)` untuk mengembalikan status dan `errorCode` yang sesuai.',
          ],
          solution: `class AppError extends Error {
  readonly statusCode: number;
  readonly code: string;

  constructor(statusCode: number, code: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

interface ProductRecord {
  sku: string;
  name: string;
  price: number;
  stock: number;
  deletedAt: string | null;
}

interface ProductArchiveRepo {
  findActiveBySku(sku: string): Promise<ProductRecord | null>;
  softDelete(sku: string): Promise<ProductRecord>;
}

interface HttpRequest {
  params: { sku: string };
}

interface HttpResponse {
  status: number;
  body: Record<string, unknown>;
}

async function archiveProductService(
  repo: ProductArchiveRepo,
  rawSku: string
): Promise<ProductRecord> {
  const sku = rawSku.trim().toUpperCase();
  if (sku.length === 0) {
    throw new AppError(400, 'INVALID_SKU', 'SKU wajib diisi.');
  }
  const existing = await repo.findActiveBySku(sku);
  if (!existing) {
    throw new AppError(404, 'PRODUCT_NOT_FOUND', 'Produk aktif tidak ditemukan.');
  }
  return repo.softDelete(sku);
}

async function archiveProductController(
  repo: ProductArchiveRepo,
  req: HttpRequest
): Promise<HttpResponse> {
  try {
    const archived = await archiveProductService(repo, req.params.sku);
    return { status: 200, body: { archived: true, sku: archived.sku } };
  } catch (err) {
    if (err instanceof AppError) {
      return { status: err.statusCode, body: { errorCode: err.code } };
    }
    return { status: 500, body: { errorCode: 'INTERNAL_ERROR' } };
  }
}

const rows: ProductRecord[] = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 12, deletedAt: null },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, stock: 20, deletedAt: null },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000, stock: 15, deletedAt: null },
  { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000, stock: 8, deletedAt: null },
];

const repo: ProductArchiveRepo = {
  async findActiveBySku(sku: string): Promise<ProductRecord | null> {
    const found = rows.find((r) => r.sku === sku && r.deletedAt === null);
    return found ? { ...found } : null;
  },
  async softDelete(sku: string): Promise<ProductRecord> {
    const found = rows.find((r) => r.sku === sku && r.deletedAt === null);
    if (!found) throw new Error('ROW_NOT_FOUND');
    found.deletedAt = '2026-12-25T10:00:00Z';
    return { ...found };
  },
};

const res1 = await archiveProductController(repo, { params: { sku: ' rot-01 ' } });
const res2 = await archiveProductController(repo, { params: { sku: 'ROT-01' } });
const res3 = await archiveProductController(repo, { params: { sku: '   ' } });

console.log('DELETE_1|' + res1.status + '|' + JSON.stringify(res1.body));
console.log('DELETE_2|' + res2.status + '|' + JSON.stringify(res2.body));
console.log('EMPTY|' + res3.status + '|' + JSON.stringify(res3.body));
const activeRows = rows.filter((r) => r.deletedAt === null).length;
console.log('DB|totalRows:' + rows.length + '|activeRows:' + activeRows);`,
        },
      ],
      pitfalls: [
        {
          title: 'Mengirim objek req atau res ke dalam Service',
          mistake:
            'Menulis `adjustStockService(req, res)` membuat logika bisnis terikat erat ke Express sehingga tidak bisa dipakai ulang atau dites tanpa HTTP palsu.',
          industryFix:
            'Ekstrak data primitif di Controller (`sku`, `delta`), lalu kirim hanya nilai domain murni ke Service.',
        },
        {
          title: 'Menulis pool.query langsung di Controller atau Route',
          mistake:
            'Menyelipkan query `UPDATE products ...` di handler rute karena dianggap lebih singkat, lalu duplikasi SQL menyebar ke belasan file.',
          industryFix:
            'Pusatkan seluruh akses `pool` dan SQL `$1/$2` di lapisan Repository.',
        },
        {
          title: 'Menggunakan hard DELETE di alur arsip produk',
          mistake:
            'Memanggil `DELETE FROM products WHERE sku = $1` sehingga histori `transaction_items` ikut terancam error foreign key `23503`.',
          industryFix:
            'Gunakan pola soft delete (`SET deleted_at = NOW()`) di Repository dan selalu saring `deleted_at IS NULL` untuk data aktif.',
        },
      ],
    },
    {
      id: 'f16-m6',
      code: '16.6',
      title: '.env Fail-Fast, CORS Whitelist & Vite Proxy (/api)',
      summary:
        'Setelah ini kamu bisa mengamankan konfigurasi server dengan validasi .env fail-fast saat startup, membedakan file .env vs .env.example vs variabel VITE_ publik, membedakan peran Vite proxy /api di development dan CORS whitelist di produksi, serta mencetak structured JSON logging tanpa membocorkan rahasia.',
      estimatedMinutes: 35,
      includeSimulator: true,
      architectureBlueprint: {
        whatWeBuild:
          'Lapisan konfigurasi & gerbang lintas-origin TokoKarsa: `server/.env` + `server/.env.example`, validator startup `server/src/config/env.ts`, middleware `cors()` berbasis whitelist, `server.proxy` di `client/vite.config.ts`, dan logger JSON terstruktur.',
        whyArchitecturally:
          'Memisahkan konfigurasi dari kode sumber mencegah password database ikut ter-commit ke Git dan memungkinkan kode yang sama berjalan di laptop maupun server cloud. Validasi *fail-fast* menangkap salah konfigurasi pada detik ke-0 sebelum kasir pertama menemui error misterius.',
        componentsNeeded: [
          {
            component: 'server/.env & server/.env.example',
            purpose:
              '`.env` menyimpan nilai asli lokal (wajib masuk `.gitignore`); `.env.example` menjadi template nama kunci tanpa rahasia yang aman di-commit ke Git.',
          },
          {
            component: 'server/src/config/env.ts (Fail-Fast)',
            purpose:
              'Memeriksa `DATABASE_URL`, `ALLOWED_ORIGIN`, dan `PORT` saat server baru hidup dan langsung berhenti dengan pesan jelas bila tidak valid.',
          },
          {
            component: 'Vite Proxy (/api -> :4000)',
            purpose:
              'Menghilangkan masalah beda origin saat development dengan meneruskan request same-origin dari `localhost:5173/api` ke `localhost:4000/api`.',
          },
          {
            component: 'CORS Whitelist (Produksi)',
            purpose:
              'Menambahkan header `Access-Control-Allow-Origin` khusus untuk domain frontend resmi saat frontend dan backend berada di origin berbeda.',
          },
        ],
      },
      windowsPowerShellNote:
        'Buat `.env`, `.env.example`, dan `.gitignore` langsung dari panel kiri VS Code (klik kanan folder -> New File) agar tersimpan sebagai UTF-8 murni tanpa ekstensi tersembunyi `.txt`. Jangan gunakan `echo DATABASE_URL=... > .env` di PowerShell 5.1 karena menghasilkan file ber-encoding UTF-16 LE BOM yang gagal dibaca `dotenv`!',
      paragraphs: [
        'Salah satu kesalahan paling mahal bagi pemula adalah menulis password database langsung di dalam kode (`const url = "postgresql://tokokarsa:rahasia@..."`) atau tidak sengaja meng-commit file `.env` ke GitHub. Solusi standarnya adalah memisahkan rahasia ke **Environment Variables**: file **`server/.env`** menyimpan nilai asli lokal dan **wajib** tercantum di `.gitignore`, sedangkan file **`server/.env.example`** berisi daftar nama kunci dengan nilai contoh palsu (`USER:PASSWORD`) dan **boleh** di-commit ke Git agar rekan tim tahu kunci apa saja yang harus diisi.',
        'Agar server tidak pernah menyala dalam kondisi pincang, terapkan pola **fail-fast startup validation**: tepat saat Node.js baru dijalankan, modul `server/src/config/env.ts` membaca `process.env` dan langsung melempar error (`[BOOT_FATAL]`) apabila `DATABASE_URL` kosong/bukan URL `postgresql://`, `PORT` tidak valid, atau `ALLOWED_ORIGIN` kosong/memakai wildcard `*`. Lebih baik proses langsung berhenti di detik ke-0 dengan pesan error terang daripada menyala normal lalu meledak di tengah transaksi kasir.',
        'Di sisi frontend Vite, perhatikan aturan ketat awalan **`VITE_`**: setiap variabel yang diawali `VITE_` akan **disalin mentah ke file JavaScript hasil build yang diunduh semua pengunjung browser**. Artinya, `VITE_APP_NAME=TokoKarsa POS` aman, tetapi menaruh `VITE_DATABASE_URL` atau `VITE_DB_PASSWORD` adalah kebocoran fatal! Password database hanya boleh hidup di `server/.env`.',
        'Saat browser di `http://localhost:5173` memanggil API di `http://localhost:4000`, keduanya dianggap berbeda **Origin** (skema + domain + port harus sama). Di sinilah banyak pemula bingung membedakan **Vite proxy** dan **CORS**. **Vite proxy** (`server.proxy` untuk `/api` → `http://localhost:4000`) bekerja khusus di **mode development**: browser cukup memanggil path relatif `/api/products` ke `:5173` (same-origin) lalu dev server Vite yang meneruskannya ke `:4000` di belakang layar sehingga browser tidak memicu pemeriksaan CORS.',
        'Sebaliknya, saat aplikasi sudah tayang di **produksi** (di mana dev server Vite sudah tidak ada), jika situs frontend berada di domain berbeda dari API, kamu wajib memasang middleware **CORS whitelist** di Express dengan daftar origin resmi dari `ALLOWED_ORIGIN` — **bukan** wildcard `*`. Ingat: CORS adalah aturan keamanan **browser** untuk melindungi pengguna web (bukan penghalang `curl` atau Thunder Client). Terakhir, biasakan mencetak **structured JSON logging** (berisi `ts`, `level`, `event`, `method`, `path`, `status`, `durationMs`) tanpa pernah mencetak password atau `DATABASE_URL` utuh.',
        'Coba sendiri: mainkan simulator 3-proses di bawah untuk membandingkan Vite proxy vs CORS whitelist dan uji error fail-fast `.env`, lalu kerjakan 3 latihan TypeScript berikut untuk menulis validator startup `loadServerEnv`, pengecek CORS whitelist `evaluateCorsOrigin`, serta pemilih target request `dev-proxy` vs `prod-direct` dan auditor kunci `VITE_*`.',
      ],
      analogy:
        'Bayangkan **Vite proxy** di development seperti resepsionis lobi yang satu gedung dengan tamu (`:5173`): tamu cukup menyerahkan surat ke meja resepsionis (`/api`), lalu resepsionis yang mengantarnya lewat koridor dalam ke dapur (`:4000`). Di produksi saat ruang makan dan dapur terpisah gedung lintas domain, satpam browser menuntut **CORS whitelist** — yaitu daftar tertulis nama gedung tamu resmi yang diizinkan menerima balasan dari dapur.',
      bullets: [
        '`.env` berisi rahasia asli dan wajib masuk `.gitignore`; `.env.example` hanya berisi placeholder aman dan di-commit ke Git.',
        'Terapkan *fail-fast* saat startup: tolak menyala bila `DATABASE_URL`, `ALLOWED_ORIGIN`, atau `PORT` kosong/cacat.',
        'Jangan pernah memakai awalan `VITE_` untuk password, `DATABASE_URL`, atau rahasia server karena `VITE_*` dibundle ke browser publik.',
        'Gunakan **Vite proxy `/api`** khusus di development agar `fetch` bersifat same-origin; gunakan **CORS whitelist** eksplisit saat frontend dan API beda origin di produksi.',
        'Buat `.env` dan `.env.example` lewat VS Code (UTF-8), hindari `echo ... > .env` di PowerShell 5.1.',
      ],
      table: {
        caption: 'Perbandingan File Konfigurasi & Mekanisme Lintas-Origin F16',
        headers: ['Komponen', 'Di Mana Bekerja', 'Boleh di Git?', 'Catatan Penting Pemula'],
        rows: [
          ['`server/.env`', 'Runtime Node.js (`process.env`)', 'TIDAK (`.gitignore`)', 'Menyimpan `DATABASE_URL` & `ALLOWED_ORIGIN` asli lokal'],
          ['`server/.env.example`', 'Dokumentasi tim', 'YA', 'Berisi nama kunci & contoh placeholder tanpa password'],
          ['`client/.env` (`VITE_*`)', 'Bundle JS browser (`import.meta.env`)', 'Hanya nilai publik', 'Dilarang berisi `DATABASE_URL`, `PASSWORD`, atau rahasia'],
          ['Vite proxy `/api`', 'Development (`vite.config.ts`)', 'YA (kode konfigurasi)', 'Meneruskan `/api` dari `:5173` ke `:4000`; mati di build produksi'],
          ['CORS whitelist', 'Express runtime (`cors()`)', 'YA (daftar dari env)', 'Aktif saat beda origin di produksi; tolak wildcard `*`'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Validasi .env Fail-Fast, CORS Whitelist & Structured JSON Logger',
        language: 'ts',
        caption:
          'Pola konfigurasi server TypeScript bersih yang menolak menyala tanpa variabel wajib dan menjaga log tetap terstruktur.',
        lines: [
          {
            code: 'export interface ServerEnv { port: number; databaseUrl: string; allowedOrigins: string[]; }',
            syntaxFocus: 'Kontrak tipe env',
            explanation: 'Mendefinisikan bentuk konfigurasi server yang sudah terverifikasi sebelum aplikasi lain membacanya.',
            whyUsed: 'Mencegah `process.env.DATABASE_URL` bertipe `string | undefined` menyebar ke banyak file.',
          },
          {
            code: 'function requireNonEmpty(raw: Record<string, string | undefined>, key: string): string {',
            syntaxFocus: 'Helper fail-fast wajib',
            explanation: 'Membaca satu kunci dari lingkungan dan memastikan nilainya benar-benar ada.',
            whyUsed: 'Satu fungsi rapi dipakai ulang oleh `DATABASE_URL` dan `ALLOWED_ORIGIN`.',
          },
          {
            code: "  const value = (raw[key] ?? '').trim();",
            syntaxFocus: 'Normalisasi nilai kosong',
            explanation: 'Mengubah `undefined` menjadi string kosong lalu memangkas spasi tidak sengaja.',
            whyUsed: 'Menangkap kasus `DATABASE_URL=   ` yang sering dianggap terisi padahal kosong.',
          },
          {
            code: '  if (value.length === 0) throw new Error(`[BOOT_FATAL] ${key} wajib diisi.`);',
            syntaxFocus: 'Berhenti cepat di detik ke-0',
            explanation: 'Langsung menghentikan startup server sambil menunjuk nama variabel yang bermasalah.',
            whyUsed: 'Menghemat waktu debugging dibanding error koneksi acak saat runtime.',
          },
          {
            code: '  return value;',
            syntaxFocus: 'Return string terjamin',
            explanation: 'Mengembalikan nilai yang sudah terbukti tak kosong.',
            whyUsed: 'Tipe balikan otomatis berupa `string` murni.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup helper',
            explanation: 'Mengakhiri fungsi `requireNonEmpty`.',
            whyUsed: 'Siap dipanggil oleh `parseServerEnv`.',
          },
          {
            code: 'export function parseServerEnv(raw: Record<string, string | undefined>): ServerEnv {',
            syntaxFocus: 'Parser konfigurasi tunggal',
            explanation: 'Mengubah lingkungan mentah menjadi objek `ServerEnv` bertipe ketat.',
            whyUsed: 'Mudah diuji dengan objek tiruan tanpa mengubah `process.env` asli.',
          },
          {
            code: "  const port = Number((raw.PORT ?? '4000').trim());",
            syntaxFocus: 'Parsing PORT dengan default 4000',
            explanation: 'Menggunakan port `4000` di lokal, atau mengikuti port dari platform hosting.',
            whyUsed: 'Konversi eksplisit `Number(...)` menghindari error tipe string.',
          },
          {
            code: '  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error(\'[BOOT_FATAL] PORT tidak valid.\');',
            syntaxFocus: 'Validasi rentang port TCP',
            explanation: 'Menolak teks seperti `"abc"` atau port di luar `1..65535`.',
            whyUsed: 'Mencegah Express gagal bind port tanpa pesan bisnis yang jelas.',
          },
          {
            code: "  const databaseUrl = requireNonEmpty(raw, 'DATABASE_URL');",
            syntaxFocus: 'Wajib ada DATABASE_URL',
            explanation: 'Memastikan alamat koneksi PostgreSQL tidak pernah kosong.',
            whyUsed: 'Mencegah server hidup tanpa sambungan ke `tokokarsa_dev`.',
          },
          {
            code: "  if (!databaseUrl.startsWith('postgresql://') && !databaseUrl.startsWith('postgres://')) {",
            syntaxFocus: 'Validasi skema protokol DB',
            explanation: 'Menolak URL yang salah ketik seperti `http://localhost:5432`.',
            whyUsed: 'Driver `pg` membutuhkan skema `postgresql://` atau `postgres://`.',
          },
          {
            code: "    throw new Error('[BOOT_FATAL] DATABASE_URL wajib diawali postgresql://');",
            syntaxFocus: 'Tolak format URL salah',
            explanation: 'Langsung memberi tahu format yang diharapkan tanpa mencetak password.',
            whyUsed: 'Aman untuk log terminal bersama.',
          },
          {
            code: '  }',
            syntaxFocus: 'Akhir cek skema DB',
            explanation: 'Menutup validasi protokol database.',
            whyUsed: 'Lanjut memvalidasi whitelist CORS.',
          },
          {
            code: "  const rawOrigins = requireNonEmpty(raw, 'ALLOWED_ORIGIN');",
            syntaxFocus: 'Wajib daftar origin CORS',
            explanation: 'Mendukung satu atau beberapa origin dipisahkan koma (misal `http://localhost:5173`).',
            whyUsed: 'Memastikan tidak ada server yang lupa mengatur izin lintas origin.',
          },
          {
            code: "  const allowedOrigins = rawOrigins.split(',').map((o) => o.trim()).filter(Boolean);",
            syntaxFocus: 'Pecah daftar whitelist',
            explanation: 'Mengubah string berkoma menjadi array origin yang bersih dari spasi.',
            whyUsed: 'Siap dipakai di callback middleware `cors()`.',
          },
          {
            code: "  if (allowedOrigins.length === 0 || allowedOrigins.includes('*')) throw new Error('[BOOT_FATAL] ALLOWED_ORIGIN tidak boleh wildcard.');",
            syntaxFocus: 'Tolak wildcard *',
            explanation: 'Melarang konfigurasi malas `ALLOWED_ORIGIN=*`.',
            whyUsed: 'Menjaga hanya domain frontend resmi yang diizinkan browser.',
          },
          {
            code: '  return { port, databaseUrl, allowedOrigins };',
            syntaxFocus: 'Objek konfigurasi final',
            explanation: 'Seluruh modul server cukup mengimpor objek tervalidasi ini.',
            whyUsed: 'Satu sumber kebenaran konfigurasi.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup parseServerEnv',
            explanation: 'Mengakhiri validasi startup.',
            whyUsed: 'Siap dipanggil tepat saat server dinyalakan.',
          },
          {
            code: 'export function logHttp(method: string, path: string, status: number, durationMs: number): void {',
            syntaxFocus: 'Structured JSON Logger',
            explanation: 'Mencetak satu baris JSON per request berisi informasi operasional aman.',
            whyUsed: 'Tidak pernah mencatat password, query SQL mentah, atau isi `DATABASE_URL`.',
          },
          {
            code: "  console.log(JSON.stringify({ ts: new Date().toISOString(), level: 'INFO', event: 'http_request', method, path, status, durationMs }));",
            syntaxFocus: 'Format JSON seragam',
            explanation: 'Menyatukan timestamp ISO, level log, nama event, dan metrik durasi.',
            whyUsed: 'Jauh lebih mudah dicari dibanding `console.log("ok")`.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup logger',
            explanation: 'Mengakhiri utilitas logging dasar.',
            whyUsed: 'Fondasi pemantauan server lokal.',
          },
        ],
      },
      exercises: [
        {
          id: 'f16-m6-ex1',
          title: 'Validator Fail-Fast .env Saat Server Startup',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `loadServerEnv(raw: RawEnv): ServerEnv` agar menolak menyala (melempar `Error`) dengan pesan error persis berikut:\n1. `DATABASE_URL` kosong atau tidak diawali `"postgresql://"` (maupun `"postgres://"`) -> `throw new Error("BOOT_FATAL:DATABASE_URL_INVALID")`\n2. `PORT` (default `"4000"` bila tidak diisi/kosong) bukan bilangan bulat `1..65535` -> `throw new Error("BOOT_FATAL:PORT_INVALID")`\n3. `ALLOWED_ORIGIN` kosong atau berisi wildcard `"*"` -> `throw new Error("BOOT_FATAL:ALLOWED_ORIGIN_INVALID")`\n4. Bila valid, kembalikan `{ port, databaseUrl, allowedOrigins }` (pecah koma, `.trim()`, buang string kosong).\n\nOutput per baris yang dicetak kode uji:\n- `OK|4000|2|http://localhost:5173,https://tokokarsa.id`\n- `MISSING_DB|BOOT_FATAL:DATABASE_URL_INVALID`\n- `BAD_PORT|BOOT_FATAL:PORT_INVALID`\n- `WILDCARD|BOOT_FATAL:ALLOWED_ORIGIN_INVALID`',
          starterCode: `interface RawEnv {
  PORT?: string;
  DATABASE_URL?: string;
  ALLOWED_ORIGIN?: string;
}

interface ServerEnv {
  port: number;
  databaseUrl: string;
  allowedOrigins: string[];
}

function loadServerEnv(raw: RawEnv): ServerEnv {
  // TODO: terapkan validasi fail-fast DATABASE_URL, PORT, dan ALLOWED_ORIGIN sesuai instruksi
  void raw;
  throw new Error('BELUM_DIIMPLEMENTASIKAN');
}

const cases: Array<{ label: string; env: RawEnv }> = [
  {
    label: 'OK',
    env: {
      DATABASE_URL: 'postgresql://tokokarsa:rahasia@localhost:5432/tokokarsa_dev',
      ALLOWED_ORIGIN: ' http://localhost:5173 , https://tokokarsa.id ',
    },
  },
  {
    label: 'MISSING_DB',
    env: {
      DATABASE_URL: '   ',
      ALLOWED_ORIGIN: 'http://localhost:5173',
    },
  },
  {
    label: 'BAD_PORT',
    env: {
      PORT: '99999',
      DATABASE_URL: 'postgresql://tokokarsa:rahasia@localhost:5432/tokokarsa_dev',
      ALLOWED_ORIGIN: 'http://localhost:5173',
    },
  },
  {
    label: 'WILDCARD',
    env: {
      PORT: '4000',
      DATABASE_URL: 'postgresql://tokokarsa:rahasia@localhost:5432/tokokarsa_dev',
      ALLOWED_ORIGIN: 'http://localhost:5173, *',
    },
  },
];

for (const c of cases) {
  try {
    const parsed = loadServerEnv(c.env);
    console.log(
      c.label +
        '|' +
        parsed.port +
        '|' +
        parsed.allowedOrigins.length +
        '|' +
        parsed.allowedOrigins.join(',')
    );
  } catch (err) {
    console.log(c.label + '|' + (err instanceof Error ? err.message : String(err)));
  }
}`,
          expectedOutput: [
            'OK|4000|2|http://localhost:5173,https://tokokarsa.id',
            'MISSING_DB|BOOT_FATAL:DATABASE_URL_INVALID',
            'BAD_PORT|BOOT_FATAL:PORT_INVALID',
            'WILDCARD|BOOT_FATAL:ALLOWED_ORIGIN_INVALID',
          ],
          hints: [
            'Periksa `databaseUrl` dengan `.startsWith("postgresql://") || .startsWith("postgres://")`.',
            'Gunakan `const portText = (raw.PORT ?? "4000").trim() || "4000";` lalu `Number(portText)` dan cek `Number.isInteger(port) && port >= 1 && port <= 65535`.',
            'Pecah `ALLOWED_ORIGIN` dengan `.split(",").map((s) => s.trim()).filter((s) => s.length > 0)`, lalu tolak bila kosong atau `.includes("*")`.',
          ],
          solution: `interface RawEnv {
  PORT?: string;
  DATABASE_URL?: string;
  ALLOWED_ORIGIN?: string;
}

interface ServerEnv {
  port: number;
  databaseUrl: string;
  allowedOrigins: string[];
}

function loadServerEnv(raw: RawEnv): ServerEnv {
  const databaseUrl = (raw.DATABASE_URL ?? '').trim();
  if (
    databaseUrl.length === 0 ||
    (!databaseUrl.startsWith('postgresql://') && !databaseUrl.startsWith('postgres://'))
  ) {
    throw new Error('BOOT_FATAL:DATABASE_URL_INVALID');
  }

  const portText = (raw.PORT ?? '').trim() || '4000';
  const port = Number(portText);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('BOOT_FATAL:PORT_INVALID');
  }

  const allowedOrigins = (raw.ALLOWED_ORIGIN ?? '')
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
  if (allowedOrigins.length === 0 || allowedOrigins.includes('*')) {
    throw new Error('BOOT_FATAL:ALLOWED_ORIGIN_INVALID');
  }

  return { port, databaseUrl, allowedOrigins };
}

const cases: Array<{ label: string; env: RawEnv }> = [
  {
    label: 'OK',
    env: {
      DATABASE_URL: 'postgresql://tokokarsa:rahasia@localhost:5432/tokokarsa_dev',
      ALLOWED_ORIGIN: ' http://localhost:5173 , https://tokokarsa.id ',
    },
  },
  {
    label: 'MISSING_DB',
    env: {
      DATABASE_URL: '   ',
      ALLOWED_ORIGIN: 'http://localhost:5173',
    },
  },
  {
    label: 'BAD_PORT',
    env: {
      PORT: '99999',
      DATABASE_URL: 'postgresql://tokokarsa:rahasia@localhost:5432/tokokarsa_dev',
      ALLOWED_ORIGIN: 'http://localhost:5173',
    },
  },
  {
    label: 'WILDCARD',
    env: {
      PORT: '4000',
      DATABASE_URL: 'postgresql://tokokarsa:rahasia@localhost:5432/tokokarsa_dev',
      ALLOWED_ORIGIN: 'http://localhost:5173, *',
    },
  },
];

for (const c of cases) {
  try {
    const parsed = loadServerEnv(c.env);
    console.log(
      c.label +
        '|' +
        parsed.port +
        '|' +
        parsed.allowedOrigins.length +
        '|' +
        parsed.allowedOrigins.join(',')
    );
  } catch (err) {
    console.log(c.label + '|' + (err instanceof Error ? err.message : String(err)));
  }
}`,
        },
        {
          id: 'f16-m6-ex2',
          title: 'Evaluator Kebijakan CORS Whitelist (Tanpa Wildcard)',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `evaluateCorsOrigin(origin: string | undefined, allowedOrigins: readonly string[]): CorsDecision`:\n1. Bila `origin` kosong / `undefined` (misal request `curl.exe` atau server-to-server) -> `{ allowed: true, header: null, reason: "NO_ORIGIN_OK" }`.\n2. Bila `origin` (setelah `.trim()`) cocok persis dengan salah satu item di `allowedOrigins` **dan bukan `"*"`** -> `{ allowed: true, header: cleanOrigin, reason: "ORIGIN_WHITELISTED" }`.\n3. Selain itu -> `{ allowed: false, header: null, reason: "CORS_ORIGIN_BLOCKED" }`.\n\nOutput per baris: `<label>|<allowed>|<header atau NONE>|<reason>`.',
          starterCode: `interface CorsDecision {
  allowed: boolean;
  header: string | null;
  reason: 'NO_ORIGIN_OK' | 'ORIGIN_WHITELISTED' | 'CORS_ORIGIN_BLOCKED';
}

function evaluateCorsOrigin(
  origin: string | undefined,
  allowedOrigins: readonly string[]
): CorsDecision {
  // TODO: tangani request tanpa Origin, whitelist persis (tolak '*'), dan blokir sisanya
  void origin;
  void allowedOrigins;
  return { allowed: false, header: null, reason: 'CORS_ORIGIN_BLOCKED' };
}

const whitelist = ['http://localhost:5173', 'https://kasir.tokokarsa.id', '*'];
const tests: Array<{ label: string; origin: string | undefined }> = [
  { label: 'CURL', origin: undefined },
  { label: 'DEV', origin: 'http://localhost:5173' },
  { label: 'PROD', origin: 'https://kasir.tokokarsa.id' },
  { label: 'EVIL', origin: 'https://situs-asing.example' },
  { label: 'STAR', origin: '*' },
];

for (const t of tests) {
  const res = evaluateCorsOrigin(t.origin, whitelist);
  console.log(t.label + '|' + res.allowed + '|' + (res.header ?? 'NONE') + '|' + res.reason);
}`,
          expectedOutput: [
            'CURL|true|NONE|NO_ORIGIN_OK',
            'DEV|true|http://localhost:5173|ORIGIN_WHITELISTED',
            'PROD|true|https://kasir.tokokarsa.id|ORIGIN_WHITELISTED',
            'EVIL|false|NONE|CORS_ORIGIN_BLOCKED',
            'STAR|false|NONE|CORS_ORIGIN_BLOCKED',
          ],
          hints: [
            'Cek `!origin || origin.trim().length === 0` terlebih dahulu untuk kasus `NO_ORIGIN_OK`.',
            'Buang entri `"*"` dari whitelist saat membandingkan, dan tolak jika `cleanOrigin === "*"`.',
          ],
          solution: `interface CorsDecision {
  allowed: boolean;
  header: string | null;
  reason: 'NO_ORIGIN_OK' | 'ORIGIN_WHITELISTED' | 'CORS_ORIGIN_BLOCKED';
}

function evaluateCorsOrigin(
  origin: string | undefined,
  allowedOrigins: readonly string[]
): CorsDecision {
  const cleanOrigin = (origin ?? '').trim();
  if (cleanOrigin.length === 0) {
    return { allowed: true, header: null, reason: 'NO_ORIGIN_OK' };
  }
  if (cleanOrigin === '*') {
    return { allowed: false, header: null, reason: 'CORS_ORIGIN_BLOCKED' };
  }
  const exactAllowed = allowedOrigins
    .map((item) => item.trim())
    .filter((item) => item.length > 0 && item !== '*');
  if (exactAllowed.includes(cleanOrigin)) {
    return { allowed: true, header: cleanOrigin, reason: 'ORIGIN_WHITELISTED' };
  }
  return { allowed: false, header: null, reason: 'CORS_ORIGIN_BLOCKED' };
}

const whitelist = ['http://localhost:5173', 'https://kasir.tokokarsa.id', '*'];
const tests: Array<{ label: string; origin: string | undefined }> = [
  { label: 'CURL', origin: undefined },
  { label: 'DEV', origin: 'http://localhost:5173' },
  { label: 'PROD', origin: 'https://kasir.tokokarsa.id' },
  { label: 'EVIL', origin: 'https://situs-asing.example' },
  { label: 'STAR', origin: '*' },
];

for (const t of tests) {
  const res = evaluateCorsOrigin(t.origin, whitelist);
  console.log(t.label + '|' + res.allowed + '|' + (res.header ?? 'NONE') + '|' + res.reason);
}`,
        },
        {
          id: 'f16-m6-ex3',
          title: 'Resolver Vite Proxy vs Produksi & Auditor Kunci VITE_*',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Lengkapi dua helper arsitektur frontend/backend:\n1. `resolveRequestTarget(mode: "dev-proxy" | "prod-direct", path: string, apiBaseUrl: string): string`:\n   - Jika `mode === "dev-proxy"`:\n     - bila `path` diawali `"/api"` -> `"PROXY->http://localhost:4000" + path`\n     - selain itu -> `"STATIC->" + path`\n   - Jika `mode === "prod-direct"`:\n     - pangkas `/` di akhir `apiBaseUrl`, lalu kembalikan `"DIRECT->" + cleanBase + path`\n2. `auditClientEnvKeys(keys: readonly string[]): string[]`:\n   - Kembalikan daftar kunci berawalan `"VITE_"` yang (setelah `.toUpperCase()`) mengandung kata terlarang `"PASSWORD"`, `"DB_PASS"`, `"SECRET"`, atau `"DATABASE_URL"`. Urutan harus tetap sama seperti input.\n\nOutput harus persis 3 baris rute diikuti 1 baris `LEAK:<daftar dipisah koma>`.',
          starterCode: `type RuntimeMode = 'dev-proxy' | 'prod-direct';

function resolveRequestTarget(mode: RuntimeMode, path: string, apiBaseUrl: string): string {
  // TODO: bedakan routing dev-proxy (/api -> :4000 vs static) dan prod-direct
  void mode;
  void path;
  void apiBaseUrl;
  return '';
}

function auditClientEnvKeys(keys: readonly string[]): string[] {
  // TODO: cari semua kunci VITE_* yang mengandung PASSWORD, DB_PASS, SECRET, atau DATABASE_URL
  void keys;
  return [];
}

console.log(resolveRequestTarget('dev-proxy', '/api/products', 'https://api.tokokarsa.id'));
console.log(resolveRequestTarget('dev-proxy', '/assets/logo.svg', 'https://api.tokokarsa.id'));
console.log(resolveRequestTarget('prod-direct', '/api/products', 'https://api.tokokarsa.id/'));

const leaked = auditClientEnvKeys([
  'VITE_APP_NAME',
  'VITE_DATABASE_URL',
  'DATABASE_URL',
  'VITE_DB_PASSWORD',
  'VITE_API_BASE_URL',
  'VITE_API_SECRET',
]);
console.log('LEAK:' + leaked.join(','));`,
          expectedOutput: [
            'PROXY->http://localhost:4000/api/products',
            'STATIC->/assets/logo.svg',
            'DIRECT->https://api.tokokarsa.id/api/products',
            'LEAK:VITE_DATABASE_URL,VITE_DB_PASSWORD,VITE_API_SECRET',
          ],
          hints: [
            'Pada `prod-direct`, bersihkan slash akhir dengan `apiBaseUrl.replace(/\\/+$/, "")`.',
            'Pada `auditClientEnvKeys`, kunci `DATABASE_URL` tanpa awalan `VITE_` adalah milik server sehingga **tidak** boleh masuk daftar `LEAK`.',
          ],
          solution: `type RuntimeMode = 'dev-proxy' | 'prod-direct';

function resolveRequestTarget(mode: RuntimeMode, path: string, apiBaseUrl: string): string {
  if (mode === 'dev-proxy') {
    if (path.startsWith('/api')) {
      return 'PROXY->http://localhost:4000' + path;
    }
    return 'STATIC->' + path;
  }
  const cleanBase = apiBaseUrl.replace(/\\/+$/, '');
  return 'DIRECT->' + cleanBase + path;
}

function auditClientEnvKeys(keys: readonly string[]): string[] {
  const forbidden = ['PASSWORD', 'DB_PASS', 'SECRET', 'DATABASE_URL'];
  return keys.filter((rawKey) => {
    const upper = rawKey.trim().toUpperCase();
    if (!upper.startsWith('VITE_')) return false;
    return forbidden.some((token) => upper.includes(token));
  });
}

console.log(resolveRequestTarget('dev-proxy', '/api/products', 'https://api.tokokarsa.id'));
console.log(resolveRequestTarget('dev-proxy', '/assets/logo.svg', 'https://api.tokokarsa.id'));
console.log(resolveRequestTarget('prod-direct', '/api/products', 'https://api.tokokarsa.id/'));

const leaked = auditClientEnvKeys([
  'VITE_APP_NAME',
  'VITE_DATABASE_URL',
  'DATABASE_URL',
  'VITE_DB_PASSWORD',
  'VITE_API_BASE_URL',
  'VITE_API_SECRET',
]);
console.log('LEAK:' + leaked.join(','));`,
        },
      ],
      pitfalls: [
        {
          title: 'Membuat .env dengan echo di PowerShell 5.1 atau Explorer Windows',
          mistake:
            'Menjalankan `echo DATABASE_URL=... > server\\.env` (encoding UTF-16 LE BOM membuat `dotenv` gagal membaca kunci) atau membuat Text Document di Explorer yang diam-diam menjadi `.env.txt`.',
          industryFix:
            'Selalu buat `.env`, `.env.example`, dan `.gitignore` lewat panel kiri VS Code (UTF-8 murni), lalu verifikasi nama filenya dengan `dir server`.',
        },
        {
          title: 'Menaruh password database di variabel VITE_* frontend',
          mistake:
            'Menulis `VITE_DATABASE_URL` atau `VITE_DB_PASSWORD` di `client/.env` dengan anggapan aman karena tidak di-commit ke Git.',
          industryFix:
            'Semua `VITE_*` dibundle mentah ke JavaScript browser yang bisa dibaca semua pengunjung. Simpan kredensial hanya di `server/.env`.',
        },
        {
          title: 'Mengira Vite proxy ikut bekerja setelah npm run build di produksi',
          mistake:
            'Mengandalkan `server.proxy` Vite setelah situs di-deploy statis, sehingga seluruh `fetch("/api/...")` malah membalas `404` HTML.',
          industryFix:
            'Vite proxy hanya hidup di dev server lokal. Di produksi, arahkan request ke URL backend resmi dan atur CORS whitelist (atau reverse proxy server).',
        },
      ],
    },
    {
      id: 'f16-m7',
      code: '16.7',
      title: 'React ↔ API: CRUD Lengkap Produk (Tanpa Library Berat)',
      summary:
        'Setelah ini kamu bisa menyambungkan komponen React ke API Express + PostgreSQL asli untuk operasi daftar, tambah, edit, dan soft-delete produk dengan guard res.ok, 4 kondisi UI (loading/error/empty/ready), pembaruan state imutabel, dan perlindungan anti double-submit.',
      estimatedMinutes: 40,
      architectureBlueprint: {
        whatWeBuild:
          'Lapisan klien API bertipe (`client/src/api/productsApi.ts`) dan alur CRUD lengkap produk TokoKarsa (`GET`, `POST`, `PATCH`, `DELETE` soft-delete) yang terhubung ke Express + PostgreSQL asli.',
        whyArchitecturally:
          'Memusatkan seluruh panggilan `fetch` di satu modul klien mencegah duplikasi pengecekan `!res.ok`, parsing JSON amplop error, dan header `Content-Type` di belasan komponen React. Komponen cukup menangani 4 kondisi UI dan state imutabel.',
        componentsNeeded: [
          {
            component: 'requestJson<T>() + ApiClientError',
            purpose:
              'Satu pintu `fetch` yang selalu memeriksa `res.ok`, menerjemahkan status `400`/`404`/`409`/`500` ke `ApiClientError`, dan mengembalikan `payload.data`.',
          },
          {
            component: '4 Kondisi UI',
            purpose:
              'Menampilkan layar berbeda secara jujur saat `loading`, `error`, `empty`, dan `ready` sehingga kasir tidak pernah melihat layar putih kosong.',
          },
          {
            component: 'Pembaruan State Imutabel',
            purpose:
              'Menggunakan spread/map/filter baru agar React mendeteksi perubahan dan langsung menyegarkan daftar produk tanpa reload halaman.',
          },
          {
            component: 'Guard Anti Double-Submit (submitting)',
            purpose:
              'Menolak klik ganda tombol "Simpan" saat `POST` atau `PATCH` sedang berjalan agar tidak tercipta error `409` duplikat SKU atau request rangkap.',
          },
        ],
      },
      paragraphs: [
        'Pada F11–F12 kamu mengolah daftar produk memakai array lokal atau server tiruan. Sekarang kita menyambungkannya ke **Express + PostgreSQL asli**: setiap kali tombol **Tambah Produk** (`POST`), **Simpan Perubahan** (`PATCH`), atau **Arsipkan** (`DELETE` soft-delete) ditekan, data benar-benar masuk dan diperbarui di tabel `products` sehingga tetap aman meski halaman di-refresh atau server dimatikan.',
        'Jebakan klasik pemula saat memakai `fetch()` adalah lupa bahwa **HTTP `400`, `404`, `409`, dan `500` tidak otomatis masuk ke blok `catch`!** `fetch()` hanya melempar error bila jaringan terputus atau dibatalkan. Karena itu, bungkus seluruh panggilan HTTP di satu helper `requestJson<T>()` yang selalu memeriksa **`if (!res.ok)`**, membaca amplop error seragam (`{ error: { code, message } }`), lalu melempar kelas **`ApiClientError`**.',
        'Sebelum melangkah ke library manajemen server-state pada fase berikutnya, pahami dulu mekanisme aslinya secara manual. Setiap layar yang mengambil data jaringan wajib mengelola **4 kondisi UI** dengan urutan prioritas jelas: (1) **`loading`** saat request pertama belum selesai, (2) **`error`** bila ada pesan kegagalan (dilengkapi tombol *Coba Lagi*), (3) **`empty`** bila request sukses tetapi daftar masih kosong (`0` item), dan (4) **`ready`** bila data tersedia untuk dirender.',
        'Untuk mutasi data (`CREATE`, `UPDATE`, `SOFT_DELETE`), selalu jaga **dua prinsip**: pertama, perbarui state React secara **imutabel** (membuat array baru lewat `[created, ...items]`, `.map(...)`, dan `.filter(...)` — jangan pernah `.push()` atau mengubah properti objek lama langsung). Kedua, aktifkan flag **`submitting = true`** selama request masih terbang dan selalu kembalikan `submitting = false` di blok **`finally`** agar tombol tidak bisa diklik dua kali (anti double-submit).',
        'Ingat pula kesepakatan soft-delete dari F14–F16.2: menekan tombol **Arsipkan** di UI memanggil `DELETE /api/products/:sku` yang di backend menjalankan `UPDATE products SET deleted_at = NOW()`. Begitu server membalas sukses (`200`), frontend cukup menyaring SKU tersebut keluar dari array state aktif — sementara histori `transaction_items` di database tetap utuh aman!',
        'Coba sendiri: kerjakan 3 latihan TypeScript murni di bawah ini (tanpa JSX agar berjalan langsung di sandbox) untuk membangun parser `parseApiResponse<T>` dengan guard `res.ok`, reducer pembaruan CRUD imutabel + `deriveUiStatus`, serta guard anti double-submit `submitCreateProduct`.',
      ],
      analogy:
        'Helper `requestJson<T>` ibarat staf penerima barang toko yang selalu memeriksa surat jalan (`res.ok`) sebelum memasukkan paket ke rak etalase. Jika surat jalan bertanda merah (`409` SKU kembar atau `404` tidak ditemukan), ia langsung melapor dengan jelas (`ApiClientError`) dan tidak membiarkan data rusak menyelinap masuk ke layar kasir.',
      bullets: [
        'Bungkus `fetch` dalam satu helper `requestJson<T>` yang memeriksa `!res.ok` dan melempar `ApiClientError(status, code, message)`.',
        'Selalu tangani 4 kondisi UI secara berurutan: `loading` → `error` → `empty` → `ready`.',
        'Perbarui daftar produk React secara imutabel (`spread`, `map`, `filter`) — jangan mutasi array lama dengan `push`/`splice`.',
        'Pasang flag `submitting` (reset di `finally`) untuk mencegah double-submit pada form tambah/edit.',
        'Operasi hapus di TokoKarsa adalah **soft-delete** (`deleted_at = NOW()`), sehingga data tetap aman untuk laporan transaksi lama.',
      ],
      table: {
        caption: 'Pemetaan Operasi CRUD UI React ↔ Endpoint Express ↔ SQL PostgreSQL',
        headers: ['Aksi di UI React', 'HTTP Request', 'Status Sukses / Gagal Khas', 'Pembaruan State Lokal'],
        rows: [
          ['Muat daftar produk', '`GET /api/products`', '`200 OK` / `500`', 'Ganti `items` dari `payload.data`'],
          ['Tambah produk baru', '`POST /api/products`', '`201 Created` / `400`, `409`', '`[created, ...prev]` (urut baru)'],
          ['Edit nama/harga/stok', '`PATCH /api/products/:sku`', '`200 OK` / `400`, `404`', '`prev.map(p => p.sku === sku ? updated : p)`'],
          ['Arsipkan (soft-delete)', '`DELETE /api/products/:sku`', '`200 OK` / `404`', '`prev.filter(p => p.sku !== sku)`'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Helper Client API Bertipe (requestJson<T> + ApiClientError)',
        language: 'ts',
        caption:
          'Pola standar komunikasi React ↔ Express tanpa library tambahan: satu pintu untuk parsing JSON, guard res.ok, dan amplop error.',
        lines: [
          {
            code: 'export interface Product { id: number; sku: string; name: string; price: number; stock: number; categoryId: number; }',
            syntaxFocus: 'Tipe domain produk',
            explanation: 'Mencerminkan data `Product` yang sudah dikonversi `BIGINT -> number` oleh backend.',
            whyUsed: 'Menjaga konsistensi kontrak antara `server/` dan `client/`.',
          },
          {
            code: 'export class ApiClientError extends Error {',
            syntaxFocus: 'Kelas error HTTP klien',
            explanation: 'Menyimpan kode status HTTP dan kode error mesin dari server.',
            whyUsed: 'Memungkinkan UI menampilkan pesan khusus untuk `409` SKU duplikat atau `400` input salah.',
          },
          {
            code: '  readonly status: number; readonly code: string;',
            syntaxFocus: 'Properti readonly',
            explanation: 'Mencegah status dan kode error berubah setelah error dibuat.',
            whyUsed: 'Lebih rapi dan aman daripada melempar string mentah.',
          },
          {
            code: '  constructor(status: number, code: string, message: string) { super(message); this.status = status; this.code = code; }',
            syntaxFocus: 'Konstruktor ApiClientError',
            explanation: 'Meneruskan pesan ramah ke `Error.message` agar mudah dirender di banner merah UI.',
            whyUsed: 'Tetap kompatibel dengan pemeriksaan `err instanceof Error`.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup kelas error',
            explanation: 'Mengakhiri definisi `ApiClientError`.',
            whyUsed: 'Siap dilempar dari `requestJson`.',
          },
          {
            code: 'interface ApiErrorEnvelope { error?: { code?: string; message?: string }; }',
            syntaxFocus: 'Amplop error seragam',
            explanation: 'Menyesuaikan bentuk JSON gagal dari Centralized Error Handler (16.4).',
            whyUsed: 'Fallback aman bila balasan server tidak berbentuk JSON.',
          },
          {
            code: 'export async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {',
            syntaxFocus: 'Helper fetch generik',
            explanation: 'Menerima URL relatif (misal `/api/products`) dan opsi `fetch` standar.',
            whyUsed: 'Satu fungsi melayani `GET`, `POST`, `PATCH`, dan `DELETE`.',
          },
          {
            code: "  const headers = { 'Content-Type': 'application/json', ...(init?.headers ?? {}) };",
            syntaxFocus: 'Default header JSON',
            explanation: 'Memastikan Express `express.json()` selalu mengenali body JSON yang dikirim.',
            whyUsed: 'Menghindari bug `req.body` kosong akibat lupa menulis header.',
          },
          {
            code: '  const res = await fetch(url, { ...init, headers });',
            syntaxFocus: 'Panggil jaringan asli',
            explanation: 'Menjalankan HTTP request ke Express (melalui Vite proxy di development).',
            whyUsed: 'Mendukung `signal` untuk pembatalan request di sub-modul 16.8.',
          },
          {
            code: '  const payload: unknown = await res.json().catch(() => null);',
            syntaxFocus: 'Parse JSON aman',
            explanation: 'Menghindari crash parsing apabila server membalas teks polos atau body kosong.',
            whyUsed: 'Tetap bisa melaporkan status HTTP aslinya.',
          },
          {
            code: '  if (!res.ok) {',
            syntaxFocus: 'Guard wajib !res.ok',
            explanation: 'Menangkap status `400`, `404`, `409`, dan `500` karena `fetch()` tidak melemparnya otomatis.',
            whyUsed: 'Menghindari bug diam-diam menganggap respons error sebagai data produk.',
          },
          {
            code: '    const body = (payload ?? {}) as ApiErrorEnvelope;',
            syntaxFocus: 'Ambil detail amplop error',
            explanation: 'Membaca `error.code` dan `error.message` bila tersedia.',
            whyUsed: 'Mengubah error teknis menjadi pesan yang dipahami pengguna toko.',
          },
          {
            code: "    throw new ApiClientError(res.status, body.error?.code ?? 'HTTP_ERROR', body.error?.message ?? 'Permintaan gagal diproses.');",
            syntaxFocus: 'Lempar ApiClientError',
            explanation: 'Memaksa komponen pemanggil menangani kegagalan lewat blok `catch`.',
            whyUsed: 'Layar UI dapat berpindah rapi ke kondisi `error`.',
          },
          {
            code: '  }',
            syntaxFocus: 'Akhir cek !res.ok',
            explanation: 'Hanya status `2xx` yang boleh lanjut ke baris pengembalian.',
            whyUsed: 'Kontrak data sukses terjamin.',
          },
          {
            code: '  return (payload as { data: T }).data;',
            syntaxFocus: 'Ekstrak payload.data',
            explanation: 'Membuka amplop `{ data }` sehingga komponen langsung menerima tipe `T`.',
            whyUsed: 'Kode di halaman React menjadi ringkas dan bersih.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup requestJson',
            explanation: 'Mengakhiri helper HTTP klien.',
            whyUsed: 'Fondasi seluruh operasi CRUD pada langkah lab.',
          },
        ],
      },
      exercises: [
        {
          id: 'f16-m7-ex1',
          title: 'Parser Respons API Bertipe dengan Guard res.ok',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `parseApiResponse<T>(res: FakeHttpResponse): T`:\n1. Bila `res.ok === true`: kembalikan `(res.body as { data: T }).data`.\n2. Bila `res.ok === false`: ambil `error.code` (default `"HTTP_ERROR"`) dan `error.message` (default `"Permintaan gagal."`) dari `res.body`, lalu **lempar** `new ApiClientError(res.status, code, message)`.\n\nOutput per baris yang dicetak kode uji harus persis:\n- `GET_OK|KPI-01|45000`\n- `DUP_ERR|409|DUPLICATE_RESOURCE|SKU KPI-01 sudah terdaftar.`\n- `RAW_500|500|HTTP_ERROR|Permintaan gagal.`',
          starterCode: `class ApiClientError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

interface FakeHttpResponse {
  ok: boolean;
  status: number;
  body: unknown;
}

interface ProductItem {
  sku: string;
  price: number;
}

function parseApiResponse<T>(res: FakeHttpResponse): T {
  // TODO: periksa res.ok, lempar ApiClientError bila gagal, atau kembalikan body.data bila sukses
  void res;
  throw new ApiClientError(0, 'BELUM', 'Belum diimplementasikan');
}

const okRes: FakeHttpResponse = {
  ok: true,
  status: 200,
  body: { data: { sku: 'KPI-01', price: 45000 } },
};
const dupRes: FakeHttpResponse = {
  ok: false,
  status: 409,
  body: { error: { code: 'DUPLICATE_RESOURCE', message: 'SKU KPI-01 sudah terdaftar.' } },
};
const raw500Res: FakeHttpResponse = {
  ok: false,
  status: 500,
  body: null,
};

try {
  const item = parseApiResponse<ProductItem>(okRes);
  console.log('GET_OK|' + item.sku + '|' + item.price);
} catch (err) {
  console.log('GET_OK_UNEXPECTED|' + String(err));
}

for (const pair of [
  { label: 'DUP_ERR', res: dupRes },
  { label: 'RAW_500', res: raw500Res },
]) {
  try {
    parseApiResponse<ProductItem>(pair.res);
    console.log(pair.label + '|HARUSNYA_GAGAL');
  } catch (err) {
    if (err instanceof ApiClientError) {
      console.log(pair.label + '|' + err.status + '|' + err.code + '|' + err.message);
    } else {
      console.log(pair.label + '|ERROR_LAIN');
    }
  }
}`,
          expectedOutput: [
            'GET_OK|KPI-01|45000',
            'DUP_ERR|409|DUPLICATE_RESOURCE|SKU KPI-01 sudah terdaftar.',
            'RAW_500|500|HTTP_ERROR|Permintaan gagal.',
          ],
          hints: [
            'Cek `if (!res.ok)` terlebih dahulu dan siapkan fallback jika `res.body` bernilai `null`.',
            'Pastikan error yang dilempar adalah instance `ApiClientError`, bukan `Error` biasa.',
          ],
          solution: `class ApiClientError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

interface FakeHttpResponse {
  ok: boolean;
  status: number;
  body: unknown;
}

interface ProductItem {
  sku: string;
  price: number;
}

function parseApiResponse<T>(res: FakeHttpResponse): T {
  if (!res.ok) {
    const obj =
      typeof res.body === 'object' && res.body !== null
        ? (res.body as { error?: { code?: string; message?: string } })
        : {};
    const code = obj.error?.code ?? 'HTTP_ERROR';
    const message = obj.error?.message ?? 'Permintaan gagal.';
    throw new ApiClientError(res.status, code, message);
  }
  return (res.body as { data: T }).data;
}

const okRes: FakeHttpResponse = {
  ok: true,
  status: 200,
  body: { data: { sku: 'KPI-01', price: 45000 } },
};
const dupRes: FakeHttpResponse = {
  ok: false,
  status: 409,
  body: { error: { code: 'DUPLICATE_RESOURCE', message: 'SKU KPI-01 sudah terdaftar.' } },
};
const raw500Res: FakeHttpResponse = {
  ok: false,
  status: 500,
  body: null,
};

try {
  const item = parseApiResponse<ProductItem>(okRes);
  console.log('GET_OK|' + item.sku + '|' + item.price);
} catch (err) {
  console.log('GET_OK_UNEXPECTED|' + String(err));
}

for (const pair of [
  { label: 'DUP_ERR', res: dupRes },
  { label: 'RAW_500', res: raw500Res },
]) {
  try {
    parseApiResponse<ProductItem>(pair.res);
    console.log(pair.label + '|HARUSNYA_GAGAL');
  } catch (err) {
    if (err instanceof ApiClientError) {
      console.log(pair.label + '|' + err.status + '|' + err.code + '|' + err.message);
    } else {
      console.log(pair.label + '|ERROR_LAIN');
    }
  }
}`,
        },
        {
          id: 'f16-m7-ex2',
          title: 'Update State CRUD Imutabel & Derivasi 4 Kondisi UI',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Lengkapi dua fungsi murni untuk layar manajemen produk React:\n1. `applyCrudUpdate(items: readonly Product[], action: CrudAction): Product[]` **tanpa memutasi** `items` asli:\n   - `"CREATE"` -> tambahkan `action.item` di awal array (`[action.item, ...items]`).\n   - `"UPDATE"` -> ganti elemen yang `sku`-nya cocok dengan `action.item`.\n   - `"SOFT_DELETE"` -> buang elemen yang `sku`-nya sama dengan `action.sku`.\n2. `deriveUiStatus(loading: boolean, error: string | null, itemCount: number): UiStatus`:\n   - Urutan prioritas: `"loading"` -> `"error"` (bila `error !== null && error.trim() !== ""`) -> `"empty"` (bila `itemCount === 0`) -> `"ready"`.\n\nOutput per baris harus persis seperti cetakan kode uji (termasuk `immutable:true`).',
          starterCode: `interface Product {
  sku: string;
  name: string;
  price: number;
}

type CrudAction =
  | { type: 'CREATE'; item: Product }
  | { type: 'UPDATE'; item: Product }
  | { type: 'SOFT_DELETE'; sku: string };

type UiStatus = 'loading' | 'error' | 'empty' | 'ready';

function applyCrudUpdate(items: readonly Product[], action: CrudAction): Product[] {
  // TODO: kembalikan array baru secara imutabel sesuai CREATE / UPDATE / SOFT_DELETE
  void action;
  return items as Product[];
}

function deriveUiStatus(loading: boolean, error: string | null, itemCount: number): UiStatus {
  // TODO: urutan loading -> error -> empty -> ready
  void loading;
  void error;
  void itemCount;
  return 'ready';
}

const initial: Product[] = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000 },
];

const afterCreate = applyCrudUpdate(initial, {
  type: 'CREATE',
  item: { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000 },
});
const afterUpdate = applyCrudUpdate(afterCreate, {
  type: 'UPDATE',
  item: { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 48000 },
});
const afterDelete = applyCrudUpdate(afterUpdate, { type: 'SOFT_DELETE', sku: 'TEH-01' });

const immutable =
  afterCreate !== initial &&
  initial.length === 2 &&
  initial[0].price === 45000 &&
  afterDelete.length === 2;

console.log('CREATE:' + afterCreate.map((p) => p.sku).join(','));
console.log('UPDATE:' + afterUpdate.find((p) => p.sku === 'KPI-01')?.price);
console.log('DELETE:' + afterDelete.map((p) => p.sku).join(','));
console.log('immutable:' + immutable);
console.log(
  'UI:' +
    [
      deriveUiStatus(true, 'err', 5),
      deriveUiStatus(false, 'Gagal memuat', 2),
      deriveUiStatus(false, null, 0),
      deriveUiStatus(false, null, 3),
    ].join('|')
);`,
          expectedOutput: [
            'CREATE:SUS-01,KPI-01,TEH-01',
            'UPDATE:48000',
            'DELETE:SUS-01,KPI-01',
            'immutable:true',
            'UI:loading|error|empty|ready',
          ],
          hints: [
            'Gunakan `[action.item, ...items]`, `items.map(...)`, dan `items.filter(...)` agar array `initial` tidak berubah.',
            'Pada `deriveUiStatus`, periksa `if (loading) return "loading";` paling pertama.',
          ],
          solution: `interface Product {
  sku: string;
  name: string;
  price: number;
}

type CrudAction =
  | { type: 'CREATE'; item: Product }
  | { type: 'UPDATE'; item: Product }
  | { type: 'SOFT_DELETE'; sku: string };

type UiStatus = 'loading' | 'error' | 'empty' | 'ready';

function applyCrudUpdate(items: readonly Product[], action: CrudAction): Product[] {
  if (action.type === 'CREATE') {
    return [action.item, ...items];
  }
  if (action.type === 'UPDATE') {
    return items.map((item) => (item.sku === action.item.sku ? action.item : item));
  }
  return items.filter((item) => item.sku !== action.sku);
}

function deriveUiStatus(loading: boolean, error: string | null, itemCount: number): UiStatus {
  if (loading) return 'loading';
  if (error !== null && error.trim().length > 0) return 'error';
  if (itemCount === 0) return 'empty';
  return 'ready';
}

const initial: Product[] = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000 },
];

const afterCreate = applyCrudUpdate(initial, {
  type: 'CREATE',
  item: { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000 },
});
const afterUpdate = applyCrudUpdate(afterCreate, {
  type: 'UPDATE',
  item: { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 48000 },
});
const afterDelete = applyCrudUpdate(afterUpdate, { type: 'SOFT_DELETE', sku: 'TEH-01' });

const immutable =
  afterCreate !== initial &&
  initial.length === 2 &&
  initial[0].price === 45000 &&
  afterDelete.length === 2;

console.log('CREATE:' + afterCreate.map((p) => p.sku).join(','));
console.log('UPDATE:' + afterUpdate.find((p) => p.sku === 'KPI-01')?.price);
console.log('DELETE:' + afterDelete.map((p) => p.sku).join(','));
console.log('immutable:' + immutable);
console.log(
  'UI:' +
    [
      deriveUiStatus(true, 'err', 5),
      deriveUiStatus(false, 'Gagal memuat', 2),
      deriveUiStatus(false, null, 0),
      deriveUiStatus(false, null, 3),
    ].join('|')
);`,
        },
        {
          id: 'f16-m7-ex3',
          title: 'Alur Submit Form Produk Anti Double-Submit',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `async function submitCreateProduct(state, input, apiCreate)`:\n1. Bila `state.submitting === true` -> **jangan** panggil `apiCreate`; langsung kembalikan `{ nextState: state, outcome: "BLOCKED" }`.\n2. Bila belum submitting, jalankan `await apiCreate(input)` di dalam `try/catch`:\n   - Sukses -> kembalikan `{ nextState: { items: [created, ...state.items], submitting: false, formError: null }, outcome: "CREATED" }`.\n   - Gagal -> ambil pesan error (`err instanceof Error ? err.message : "Gagal menyimpan."`), kembalikan `{ nextState: { items: state.items, submitting: false, formError: msg }, outcome: "ERROR" }`.\n\nOutput yang diharapkan persis 3 baris uji dari kode uji.',
          starterCode: `interface Product {
  sku: string;
  name: string;
  price: number;
}

interface FormState {
  items: Product[];
  submitting: boolean;
  formError: string | null;
}

interface SubmitResult {
  nextState: FormState;
  outcome: 'BLOCKED' | 'CREATED' | 'ERROR';
}

async function submitCreateProduct(
  state: FormState,
  input: Product,
  apiCreate: (payload: Product) => Promise<Product>
): Promise<SubmitResult> {
  // TODO: blokir bila submitting === true, tangani sukses/error dan pastikan submitting kembali false
  void input;
  void apiCreate;
  return { nextState: state, outcome: 'ERROR' };
}

let apiCalls = 0;
const baseState: FormState = {
  items: [{ sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000 }],
  submitting: false,
  formError: null,
};

const blocked = await submitCreateProduct(
  { ...baseState, submitting: true },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000 },
  async (p) => {
    apiCalls++;
    return p;
  }
);
console.log('BLOCKED|' + blocked.outcome + '|calls:' + apiCalls);

const created = await submitCreateProduct(
  baseState,
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000 },
  async (p) => {
    apiCalls++;
    return p;
  }
);
console.log(
  'CREATED|' +
    created.outcome +
    '|count:' +
    created.nextState.items.length +
    '|submitting:' +
    created.nextState.submitting +
    '|calls:' +
    apiCalls
);

const failed = await submitCreateProduct(
  created.nextState,
  { sku: 'KPI-01', name: 'Duplikat', price: 45000 },
  async () => {
    apiCalls++;
    throw new Error('SKU sudah terdaftar');
  }
);
console.log(
  'ERR|' +
    failed.outcome +
    '|submitting:' +
    failed.nextState.submitting +
    '|msg:' +
    failed.nextState.formError +
    '|calls:' +
    apiCalls
);`,
          expectedOutput: [
            'BLOCKED|BLOCKED|calls:0',
            'CREATED|CREATED|count:2|submitting:false|calls:1',
            'ERR|ERROR|submitting:false|msg:SKU sudah terdaftar|calls:2',
          ],
          hints: [
            'Pastikan cek `if (state.submitting) return { nextState: state, outcome: "BLOCKED" };` ada di baris pertama.',
            'Gunakan `[created, ...state.items]` agar `baseState.items` tidak ikut termutasi.',
          ],
          solution: `interface Product {
  sku: string;
  name: string;
  price: number;
}

interface FormState {
  items: Product[];
  submitting: boolean;
  formError: string | null;
}

interface SubmitResult {
  nextState: FormState;
  outcome: 'BLOCKED' | 'CREATED' | 'ERROR';
}

async function submitCreateProduct(
  state: FormState,
  input: Product,
  apiCreate: (payload: Product) => Promise<Product>
): Promise<SubmitResult> {
  if (state.submitting) {
    return { nextState: state, outcome: 'BLOCKED' };
  }
  try {
    const created = await apiCreate(input);
    return {
      nextState: {
        items: [created, ...state.items],
        submitting: false,
        formError: null,
      },
      outcome: 'CREATED',
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal menyimpan.';
    return {
      nextState: {
        items: state.items,
        submitting: false,
        formError: message,
      },
      outcome: 'ERROR',
    };
  }
}

let apiCalls = 0;
const baseState: FormState = {
  items: [{ sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000 }],
  submitting: false,
  formError: null,
};

const blocked = await submitCreateProduct(
  { ...baseState, submitting: true },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000 },
  async (p) => {
    apiCalls++;
    return p;
  }
);
console.log('BLOCKED|' + blocked.outcome + '|calls:' + apiCalls);

const created = await submitCreateProduct(
  baseState,
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000 },
  async (p) => {
    apiCalls++;
    return p;
  }
);
console.log(
  'CREATED|' +
    created.outcome +
    '|count:' +
    created.nextState.items.length +
    '|submitting:' +
    created.nextState.submitting +
    '|calls:' +
    apiCalls
);

const failed = await submitCreateProduct(
  created.nextState,
  { sku: 'KPI-01', name: 'Duplikat', price: 45000 },
  async () => {
    apiCalls++;
    throw new Error('SKU sudah terdaftar');
  }
);
console.log(
  'ERR|' +
    failed.outcome +
    '|submitting:' +
    failed.nextState.submitting +
    '|msg:' +
    failed.nextState.formError +
    '|calls:' +
    apiCalls
);`,
        },
      ],
      pitfalls: [
        {
          title: 'Mengira fetch() otomatis masuk catch saat server membalas 400/404/409/500',
          mistake:
            'Menulis `const data = await res.json(); setProducts(data);` tanpa mengecek `if (!res.ok)`, sehingga objek error malah mengosongkan atau merusak tabel produk.',
          industryFix:
            'Selalu periksa `if (!res.ok)` di helper `requestJson<T>` dan lempar `ApiClientError` agar UI pindah ke state `error`.',
        },
        {
          title: 'Lupa mereset flag submitting di blok catch/finally',
          mistake:
            'Hanya menulis `setSubmitting(false)` di akhir `try`, sehingga setelah terjadi error `409` tombol "Simpan" terkunci permanen dan kasir harus me-refresh browser.',
          industryFix:
            'Pastikan `setSubmitting(false)` selalu dijalankan baik saat sukses maupun gagal (blok `finally`).',
        },
        {
          title: 'Mencampur state error dan empty tanpa urutan prioritas',
          mistake:
            'Menampilkan pesan "Belum ada produk" saat server sebenarnya gagal diakses (`500`), membuat pengguna mengira seluruh data toko hilang.',
          industryFix:
            'Terapkan prioritas render tegas: `loading` → `error` → `empty` → `ready`.',
        },
      ],
    },
    {
      id: 'f16-m8',
      code: '16.8',
      title: 'Pagination, Filter & Search End-to-End (useSearchParams & AbortController)',
      summary:
        'Setelah ini kamu bisa menyinkronkan kata kunci pencarian, filter kategori, urutan sortir, dan nomor halaman ke URL lewat useSearchParams, mencegah race condition ketikan cepat memakai AbortController, membangun query PostgreSQL aman (ILIKE, whitelist ORDER BY, LIMIT/OFFSET), dan menampilkan metadata pagination di UI.',
      estimatedMinutes: 40,
      architectureBlueprint: {
        whatWeBuild:
          'Pipa pencarian dan pembagian halaman penuh dari browser hingga PostgreSQL: URL query (`useSearchParams`) → cleanup `AbortController` → `GET /api/v1/products?q=&categoryId=&sort=&order=&page=&limit=` → `COUNT(*)` + `SELECT ... ILIKE ... ORDER BY ... LIMIT $n OFFSET $m`.',
        whyArchitecturally:
          'Menyimpan filter di URL membuat hasil pencarian dapat di-refresh atau dibagikan lewat tautan. `AbortController` menjamin respons lambat dari ketikan lama tidak pernah menimpa ketikan terbaru. Di backend, whitelist `ORDER BY` dan clamping `limit` menjaga keamanan dan performa PostgreSQL.',
        componentsNeeded: [
          {
            component: 'useSearchParams (URL State)',
            purpose:
              'Menyimpan `q`, `categoryId`, `sort`, `order`, dan `page` di query string URL serta otomatis mereset `page=1` setiap filter atau kata kunci berubah.',
          },
          {
            component: 'AbortController + Abaikan AbortError',
            purpose:
              'Membatalkan request HTTP lama saat pengguna mengetik cepat sehingga bebas *race condition* dan bebas banner error palsu.',
          },
          {
            component: 'SQL ILIKE + Whitelist ORDER BY + LIMIT/OFFSET',
            purpose:
              'Menyaring `deleted_at IS NULL` secara aman berparameter `$1/$2`, melarang injeksi kolom urut, dan memotong hasil per halaman.',
          },
          {
            component: 'Meta Pagination (total, totalPages, hasPrev, hasNext)',
            purpose:
              'Menghitung tombol Sebelumnya/Berikutnya secara akurat dari hasil `COUNT(*)` yang sudah dikonversi `Number(...)`.',
          },
        ],
      },
      paragraphs: [
        'Aplikasi manajemen produk nyata tidak boleh memuat ribuan barang sekaligus ke browser. Kita butuh **pagination** (membagi halaman), **filter** (misal per kategori), **search** (kata kunci nama/SKU), dan **sorting** (urutkan harga/nama/stok) yang tersambung mulus dari ujung depan React sampai query PostgreSQL.',
        'Di React Router, gunakan **`useSearchParams`** sebagai satu-satunya sumber kebenaran filter (misal `/ ?q=kopi&categoryId=1&sort=price&order=asc&page=2`). Keuntungannya langsung terasa: ketika halaman di-refresh atau URL dibagikan ke rekan toko, tampilan daftar produk tetap sama persis! Aturan emas yang sering dilupakan pemula: **setiap kali `q`, `categoryId`, `sort`, atau `order` berubah, wajib reset `page` kembali ke `1`**. Jika tidak, pengguna yang sedang berada di halaman `5` lalu mengetik `"teh"` akan menerima daftar kosong palsu.',
        'Jebakan klasik kedua adalah **race condition saat mengetik cepat**. Bayangkan pengguna mengetik `"k"` (server butuh 600 ms menjawab) lalu segera mengetik `"kopi"` (server butuh 80 ms menjawab). Tanpa pembatalan, jawaban `"kopi"` tiba duluan, lalu 520 ms kemudian jawaban lambat `"k"` datang belakangan dan **menimpa layar**! Solusinya: buat `const controller = new AbortController()` di dalam `useEffect`, kirim `{ signal: controller.signal }` ke `fetch`, lalu panggil **`controller.abort()`** di fungsi cleanup `useEffect`. Pastikan di blok `catch` kamu mengabaikan error bernama **`AbortError`** agar tidak memunculkan pesan gagal palsu.',
        'Di sisi backend PostgreSQL, susun query secara dinamis dan aman: selalu mulai dengan syarat **`deleted_at IS NULL`** agar produk arsip tidak ikut tampil. Tambahkan kondisi **`(name ILIKE $1 OR sku ILIKE $1)`** untuk pencarian tanpa membedakan huruf besar/kecil, serta `category_id = $2` bila filter kategori aktif. Untuk pengurutan `ORDER BY`, ingat bahwa placeholder `$1` **tidak bisa** dipakai untuk nama kolom atau `ASC`/`DESC` — selalu terjemahkan parameter `sort` dan `order` lewat **whitelist eksplisit** (default `sku ASC`).',
        'Terakhir, jalankan dua query yang saling konsisten: satu query `SELECT COUNT(*)::int` (atau `COUNT(*)` lalu `Number(...)`) dengan syarat `WHERE` yang persis sama, dan satu query data dengan **`LIMIT $n OFFSET $m`** di mana `limit` di-clamp (`1..50`) dan `offset = (page - 1) * limit`. Kembalikan bersama objek **`meta`** (`page`, `limit`, `total`, `totalPages`, `hasPrev`, `hasNext`) agar tombol navigasi halaman di React selalu tepat sasaran.',
        'Coba sendiri: kerjakan 3 latihan TypeScript di bawah ini untuk membangun helper URL `updateCatalogSearchParams`, penyusun query berparameter `buildCatalogSql` (dengan whitelist `ORDER BY` + clamping `LIMIT`), serta `createSearchFetcher` berbasis `AbortController` asli untuk menghentikan *race condition*.',
      ],
      analogy:
        '`AbortController` ibarat pesan pembatalan ke dapur saat tamu berubah pikiran dari memesan `"k"` (kopi tubruk lama) menjadi `"kopi arabika"`. Begitu pelayan melihat pesanan lama akhirnya matang belakangan, ia tidak boleh menaruhnya di meja tamu karena pesanan lama sudah dicoret.',
      bullets: [
        'Simpan state `q`, `categoryId`, `sort`, `order`, dan `page` di URL (`useSearchParams`), dan hapus parameter kosong agar URL rapi.',
        'Wajib reset `page=1` setiap kali kata kunci pencarian, filter kategori, atau pengurutan berubah.',
        'Batalkan request sebelumnya dengan `AbortController` pada cleanup `useEffect`, lalu abaikan `AbortError` di blok `catch`.',
        'Di PostgreSQL, kombinasikan `deleted_at IS NULL`, `ILIKE $1`, **whitelist `ORDER BY`**, serta `LIMIT $n OFFSET $m` (`limit` di-clamp).',
        'Selalu kirim `meta` pagination (`page`, `limit`, `total`, `totalPages`, `hasPrev`, `hasNext`) dengan `total` bertipe `number`.',
      ],
      table: {
        caption: 'Kontrak Sinkronisasi Parameter End-to-End (URL ↔ API ↔ SQL)',
        headers: ['Query URL', 'Contoh Nilai', 'Aturan Keamanan Backend', 'Pola SQL Aman'],
        rows: [
          ['`q`', '`kopi`', '`.trim()`, dibungkus `%...%`', '`(name ILIKE $1 OR sku ILIKE $1)`'],
          ['`categoryId`', '`1`', 'Harus bilangan bulat `> 0`', '`category_id = $2`'],
          ['`sort` & `order`', '`price` & `desc`', 'Whitelist `sku`/`name`/`price`/`stock` & `ASC`/`DESC`', '`ORDER BY price DESC`'],
          ['`page` & `limit`', '`2` & `10`', '`page >= 1`, `limit` di-clamp `1..50`', '`LIMIT $n OFFSET $m`'],
        ],
      },
      dissectedCode: {
        title: 'Bedah useEffect + AbortController & Builder SQL Whitelist Pagination',
        language: 'ts',
        caption:
          'Pola lengkap bebas race condition di React dan bebas injeksi kolom ORDER BY di Express + PostgreSQL.',
        lines: [
          {
            code: '// --- BAGIAN A: FRONTEND (Anti Race Condition dengan AbortController) ---',
            syntaxFocus: 'Pemisah bagian klien',
            explanation: 'Diletakkan di dalam `useEffect` setiap kali `searchParams` berubah.',
            whyUsed: 'Menjamin hanya respons pencarian terbaru yang boleh memperbarui layar.',
          },
          {
            code: 'const controller = new AbortController();',
            syntaxFocus: 'Buat sinyal pembatal',
            explanation: 'Setiap kali request baru dimulai, ia mendapat `controller` miliknya sendiri.',
            whyUsed: 'Memungkinkan pembatalan request sebelumnya saat pengguna mengetik cepat.',
          },
          {
            code: 'fetch(`/api/v1/products?${params.toString()}`, { signal: controller.signal })',
            syntaxFocus: 'Kaitkan signal ke fetch',
            explanation: 'Memberi izin browser memutus koneksi HTTP lama saat `abort()` dipanggil.',
            whyUsed: 'Menghemat bandwidth sekaligus menutup celah race condition.',
          },
          {
            code: '  .catch((err: unknown) => {',
            syntaxFocus: 'Tangkap error fetch',
            explanation: 'Blok ini ikut terpanggil ketika request dibatalkan secara sengaja.',
            whyUsed: 'Kita harus membedakan pembatalan normal dari error jaringan asli.',
          },
          {
            code: "    if (err instanceof Error && err.name === 'AbortError') return;",
            syntaxFocus: 'Abaikan AbortError',
            explanation: 'Menghentikan handler bila error memang berasal dari `controller.abort()`.',
            whyUsed: 'Mencegah banner merah palsu muncul di layar saat kasir mengetik cepat.',
          },
          {
            code: "    setError(err instanceof Error ? err.message : 'Gagal memuat katalog.');",
            syntaxFocus: 'Error nyata tetap tampil',
            explanation: 'Hanya gangguan jaringan atau status non-2xx yang masuk ke UI kondisi `error`.',
            whyUsed: 'Transparan bagi pengguna tanpa alarm palsu.',
          },
          {
            code: '  });',
            syntaxFocus: 'Penutup catch',
            explanation: 'Akhir penanganan error efek pencarian.',
            whyUsed: 'Alur `fetch` selesai.',
          },
          {
            code: 'return () => controller.abort();',
            syntaxFocus: 'Cleanup useEffect',
            explanation: 'Dijalankan React tepat sebelum efek berikutnya berjalan atau saat halaman ditutup.',
            whyUsed: 'Inilah kunci utama pembatalan request usang.',
          },
          {
            code: '// --- BAGIAN B: BACKEND (Whitelist ORDER BY & LIMIT/OFFSET) ---',
            syntaxFocus: 'Pemisah bagian server',
            explanation: 'Menyusun SQL `products` secara aman di lapisan Repository.',
            whyUsed: 'Mencegah injeksi SQL pada kolom urut sekaligus membatasi ukuran respons.',
          },
          {
            code: 'const SORT_WHITELIST: Record<string, string> = { sku: \'p.sku\', name: \'p.name\', price: \'p.price\', stock: \'p.stock\' };',
            syntaxFocus: 'Peta whitelist kolom urut',
            explanation: 'Menerjemahkan kata kunci URL menjadi nama kolom SQL terverifikasi.',
            whyUsed: 'Placeholder `$1` tidak berlaku untuk nama kolom `ORDER BY`.',
          },
          {
            code: "const sortCol = SORT_WHITELIST[query.sort ?? ''] ?? 'p.sku';",
            syntaxFocus: 'Fallback aman p.sku',
            explanation: 'Nilai liar seperti `"price; DROP TABLE products"` otomatis jatuh ke `p.sku`.',
            whyUsed: 'Mustahil disusupi sintaks SQL jahat.',
          },
          {
            code: "const sortDir = query.order === 'desc' ? 'DESC' : 'ASC';",
            syntaxFocus: 'Whitelist arah urut',
            explanation: 'Hanya mengizinkan dua kata kunci SQL sah: `ASC` atau `DESC`.',
            whyUsed: 'Menjamin keamanan klausul `ORDER BY` secara utuh.',
          },
          {
            code: 'const safeLimit = Math.min(Math.max(Math.trunc(query.limit || 10), 1), 50);',
            syntaxFocus: 'Clamping limit 1..50',
            explanation: 'Membatasi jumlah baris per halaman agar klien nakal tidak bisa meminta `limit=1000000`.',
            whyUsed: 'Melindungi memori Node.js dan PostgreSQL.',
          },
          {
            code: 'const safePage = Math.max(Math.trunc(query.page || 1), 1);',
            syntaxFocus: 'Minimal halaman 1',
            explanation: 'Mencegah nilai `page=0` atau negatif menghasilkan `OFFSET` minus.',
            whyUsed: 'PostgreSQL menolak `OFFSET` negatif dengan error sintaks.',
          },
          {
            code: 'const offset = (safePage - 1) * safeLimit;',
            syntaxFocus: 'Hitung offset SQL',
            explanation: 'Halaman 1 -> offset `0`, halaman 2 (limit 10) -> offset `10`.',
            whyUsed: 'Rumus standar pagination berbasis halaman.',
          },
        ],
      },
      exercises: [
        {
          id: 'f16-m8-ex1',
          title: 'Sinkronisasi Filter & Reset page=1 dengan URLSearchParams',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `updateCatalogSearchParams(currentQuery: string, patch: CatalogPatch): string` memakai `URLSearchParams`:\n1. Bila `patch.q !== undefined`: pangkas spasi; bila kosong hapus `"q"`, bila ada isi set `"q"`. Reset `"page"` ke `"1"`.\n2. Bila `patch.categoryId !== undefined`: bila `null` atau `""` hapus `"categoryId"`, bila ada isi set `"categoryId"`. Reset `"page"` ke `"1"`.\n3. Bila `patch.sort !== undefined`: set `"sort"` lalu reset `"page"` ke `"1"`.\n4. Bila `patch.page !== undefined` **dan tidak ada filter `q`/`categoryId`/`sort` yang ikut berubah**: set `"page"` ke `String(Math.max(1, Math.trunc(patch.page)))`.\n5. Kembalikan `params.toString()`.\n\nOutput per baris harus persis seperti cetakan kode uji.',
          starterCode: `interface CatalogPatch {
  q?: string;
  categoryId?: string | null;
  sort?: 'sku' | 'name' | 'price' | 'stock';
  page?: number;
}

function updateCatalogSearchParams(currentQuery: string, patch: CatalogPatch): string {
  // TODO: kelola URLSearchParams, hapus param kosong, reset page=1 saat filter berubah
  void currentQuery;
  void patch;
  return '';
}

console.log('CHANGE_Q|' + updateCatalogSearchParams('q=teh&page=3&sort=name', { q: '  kopi  ' }));
console.log('CLEAR_Q|' + updateCatalogSearchParams('q=kopi&categoryId=1&page=2', { q: '   ' }));
console.log('CHANGE_CAT|' + updateCatalogSearchParams('page=4&sort=price', { categoryId: '2' }));
console.log('NEXT_PAGE|' + updateCatalogSearchParams('q=kopi&page=1', { page: 2 }));
console.log('CLAMP_PAGE|' + updateCatalogSearchParams('q=kopi&page=2', { page: 0 }));`,
          expectedOutput: [
            'CHANGE_Q|q=kopi&page=1&sort=name',
            'CLEAR_Q|categoryId=1&page=1',
            'CHANGE_CAT|page=1&sort=price&categoryId=2',
            'NEXT_PAGE|q=kopi&page=2',
            'CLAMP_PAGE|q=kopi&page=1',
          ],
          hints: [
            'Buat `const params = new URLSearchParams(currentQuery);` lalu catat boolean `filterChanged = false`.',
            'Setel `filterChanged = true` ketika `patch.q !== undefined`, `patch.categoryId !== undefined`, atau `patch.sort !== undefined`.',
            'Jika `filterChanged`, setel `params.set("page", "1")`. Jika tidak dan `patch.page !== undefined`, clamp minimal `1`.',
          ],
          solution: `interface CatalogPatch {
  q?: string;
  categoryId?: string | null;
  sort?: 'sku' | 'name' | 'price' | 'stock';
  page?: number;
}

function updateCatalogSearchParams(currentQuery: string, patch: CatalogPatch): string {
  const params = new URLSearchParams(currentQuery);
  let filterChanged = false;

  if (patch.q !== undefined) {
    const cleanQ = patch.q.trim();
    if (cleanQ.length === 0) {
      params.delete('q');
    } else {
      params.set('q', cleanQ);
    }
    filterChanged = true;
  }

  if (patch.categoryId !== undefined) {
    if (patch.categoryId === null || patch.categoryId.trim().length === 0) {
      params.delete('categoryId');
    } else {
      params.set('categoryId', patch.categoryId.trim());
    }
    filterChanged = true;
  }

  if (patch.sort !== undefined) {
    params.set('sort', patch.sort);
    filterChanged = true;
  }

  if (filterChanged) {
    params.set('page', '1');
  } else if (patch.page !== undefined) {
    const safePage = Math.max(1, Math.trunc(patch.page));
    params.set('page', String(safePage));
  }

  return params.toString();
}

console.log('CHANGE_Q|' + updateCatalogSearchParams('q=teh&page=3&sort=name', { q: '  kopi  ' }));
console.log('CLEAR_Q|' + updateCatalogSearchParams('q=kopi&categoryId=1&page=2', { q: '   ' }));
console.log('CHANGE_CAT|' + updateCatalogSearchParams('page=4&sort=price', { categoryId: '2' }));
console.log('NEXT_PAGE|' + updateCatalogSearchParams('q=kopi&page=1', { page: 2 }));
console.log('CLAMP_PAGE|' + updateCatalogSearchParams('q=kopi&page=2', { page: 0 }));`,
        },
        {
          id: 'f16-m8-ex2',
          title: 'Builder Query Pagination, ILIKE & Whitelist ORDER BY',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `buildCatalogSql(input: CatalogQueryInput, totalMatching: number): BuiltCatalogQuery`:\n1. Mulai `conditions = ["deleted_at IS NULL"]` dan `filterValues: Array<string | number> = []`.\n2. Bila `input.q` setelah `.trim()` tidak kosong -> dorong `"%" + cleanQ + "%"` ke `filterValues`, lalu tambahkan kondisi `` `(name ILIKE $${idx} OR sku ILIKE $${idx})` ``.\n3. Bila `input.categoryId` ada dan bulat `> 0` -> dorong `input.categoryId`, lalu tambahkan kondisi `` `category_id = $${idx}` ``.\n4. Whitelist `sort`: `sku`, `name`, `price`, `stock` (default `"sku"`); whitelist `order`: `"desc"` -> `"DESC"`, selain itu `"ASC"`.\n5. Clamp `limit` ke `1..50` (default `10`), `page >= 1` (default `1`), `offset = (page - 1) * limit`.\n6. Bentuk `dataSql` diakhiri `ORDER BY <col> <dir> LIMIT $<n> OFFSET $<m>` dan `dataValues = [...filterValues, limit, offset]`.\n7. Hitung `meta`: `{ page, limit, offset, total: totalMatching, totalPages: Math.max(1, Math.ceil(totalMatching / limit)), hasPrev: page > 1, hasNext: page < totalPages }`.\n\nOutput per baris harus persis seperti cetakan kode uji.',
          starterCode: `interface CatalogQueryInput {
  q?: string;
  categoryId?: number;
  sort?: string;
  order?: string;
  page?: number;
  limit?: number;
}

interface PaginationMeta {
  page: number;
  limit: number;
  offset: number;
  total: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
}

interface BuiltCatalogQuery {
  countSql: string;
  dataSql: string;
  countValues: Array<string | number>;
  dataValues: Array<string | number>;
  meta: PaginationMeta;
}

function buildCatalogSql(input: CatalogQueryInput, totalMatching: number): BuiltCatalogQuery {
  // TODO: susun WHERE dinamis berparameter ($1..), whitelist ORDER BY, clamp LIMIT/OFFSET & meta
  void input;
  return {
    countSql: '',
    dataSql: '',
    countValues: [],
    dataValues: [],
    meta: { page: 1, limit: 10, offset: 0, total: totalMatching, totalPages: 1, hasPrev: false, hasNext: false },
  };
}

const q1 = buildCatalogSql(
  { q: ' kopi ', categoryId: 1, sort: 'price', order: 'desc', page: 2, limit: 2 },
  5
);
console.log('Q1_DATA|' + q1.dataSql);
console.log('Q1_VALS|' + JSON.stringify(q1.dataValues));
console.log(
  'Q1_META|' +
    q1.meta.page +
    '|' +
    q1.meta.limit +
    '|' +
    q1.meta.totalPages +
    '|prev:' +
    q1.meta.hasPrev +
    '|next:' +
    q1.meta.hasNext
);

const q2 = buildCatalogSql(
  { sort: 'price; DROP TABLE products', order: 'SIDEWAYS', page: 0, limit: 999 },
  12
);
console.log('Q2_DATA|' + q2.dataSql);
console.log('Q2_VALS|' + JSON.stringify(q2.dataValues));`,
          expectedOutput: [
            'Q1_DATA|SELECT id, sku, name, price, stock FROM products WHERE deleted_at IS NULL AND (name ILIKE $1 OR sku ILIKE $1) AND category_id = $2 ORDER BY price DESC LIMIT $3 OFFSET $4',
            'Q1_VALS|["%kopi%",1,2,2]',
            'Q1_META|2|2|3|prev:true|next:true',
            'Q2_DATA|SELECT id, sku, name, price, stock FROM products WHERE deleted_at IS NULL ORDER BY sku ASC LIMIT $1 OFFSET $2',
            'Q2_VALS|[50,0]',
          ],
          hints: [
            'Simpan daftar kolom urut sah di `const ALLOWED_SORT: Record<string, string> = { sku: "sku", name: "name", price: "price", stock: "stock" };`.',
            'Nomor placeholder untuk `LIMIT` adalah `filterValues.length + 1`, dan `OFFSET` adalah `filterValues.length + 2`.',
          ],
          solution: `interface CatalogQueryInput {
  q?: string;
  categoryId?: number;
  sort?: string;
  order?: string;
  page?: number;
  limit?: number;
}

interface PaginationMeta {
  page: number;
  limit: number;
  offset: number;
  total: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
}

interface BuiltCatalogQuery {
  countSql: string;
  dataSql: string;
  countValues: Array<string | number>;
  dataValues: Array<string | number>;
  meta: PaginationMeta;
}

const ALLOWED_SORT: Record<string, string> = {
  sku: 'sku',
  name: 'name',
  price: 'price',
  stock: 'stock',
};

function buildCatalogSql(input: CatalogQueryInput, totalMatching: number): BuiltCatalogQuery {
  const conditions: string[] = ['deleted_at IS NULL'];
  const filterValues: Array<string | number> = [];

  const cleanQ = (input.q ?? '').trim();
  if (cleanQ.length > 0) {
    filterValues.push('%' + cleanQ + '%');
    const idx = filterValues.length;
    conditions.push('(name ILIKE $' + idx + ' OR sku ILIKE $' + idx + ')');
  }

  if (
    typeof input.categoryId === 'number' &&
    Number.isInteger(input.categoryId) &&
    input.categoryId > 0
  ) {
    filterValues.push(input.categoryId);
    const idx = filterValues.length;
    conditions.push('category_id = $' + idx);
  }

  const sortCol = ALLOWED_SORT[input.sort ?? ''] ?? 'sku';
  const sortDir = input.order === 'desc' ? 'DESC' : 'ASC';
  const rawLimit = typeof input.limit === 'number' && Number.isFinite(input.limit) ? input.limit : 10;
  const limit = Math.min(Math.max(Math.trunc(rawLimit), 1), 50);
  const rawPage = typeof input.page === 'number' && Number.isFinite(input.page) ? input.page : 1;
  const page = Math.max(Math.trunc(rawPage), 1);
  const offset = (page - 1) * limit;

  const whereClause = 'WHERE ' + conditions.join(' AND ');
  const limitIdx = filterValues.length + 1;
  const offsetIdx = filterValues.length + 2;

  const countSql = 'SELECT COUNT(*) AS total FROM products ' + whereClause;
  const dataSql =
    'SELECT id, sku, name, price, stock FROM products ' +
    whereClause +
    ' ORDER BY ' +
    sortCol +
    ' ' +
    sortDir +
    ' LIMIT $' +
    limitIdx +
    ' OFFSET $' +
    offsetIdx;

  const totalPages = Math.max(1, Math.ceil(totalMatching / limit));
  return {
    countSql,
    dataSql,
    countValues: [...filterValues],
    dataValues: [...filterValues, limit, offset],
    meta: {
      page,
      limit,
      offset,
      total: totalMatching,
      totalPages,
      hasPrev: page > 1,
      hasNext: page < totalPages,
    },
  };
}

const q1 = buildCatalogSql(
  { q: ' kopi ', categoryId: 1, sort: 'price', order: 'desc', page: 2, limit: 2 },
  5
);
console.log('Q1_DATA|' + q1.dataSql);
console.log('Q1_VALS|' + JSON.stringify(q1.dataValues));
console.log(
  'Q1_META|' +
    q1.meta.page +
    '|' +
    q1.meta.limit +
    '|' +
    q1.meta.totalPages +
    '|prev:' +
    q1.meta.hasPrev +
    '|next:' +
    q1.meta.hasNext
);

const q2 = buildCatalogSql(
  { sort: 'price; DROP TABLE products', order: 'SIDEWAYS', page: 0, limit: 999 },
  12
);
console.log('Q2_DATA|' + q2.dataSql);
console.log('Q2_VALS|' + JSON.stringify(q2.dataValues));`,
        },
        {
          id: 'f16-m8-ex3',
          title: 'Anti Race Condition Ketikan Cepat dengan AbortController',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `createSearchFetcher(runFetch, onSuccess, onError)` yang menyimpan `activeController: AbortController | null`:\n1. Setiap kali `search(term)` dipanggil, bila ada `activeController` sebelumnya, panggil **`activeController.abort()`**.\n2. Buat `const controller = new AbortController()` baru dan simpan ke `activeController`.\n3. Panggil `await runFetch(term, controller.signal)` di dalam `try/catch`:\n   - Jika sukses **dan** `!controller.signal.aborted`, panggil `onSuccess(term, result)`.\n   - Jika gagal: bila `controller.signal.aborted` atau `(err instanceof Error && err.name === "AbortError")` -> **abaikan** (jangan panggil `onError`); selain itu panggil `onError(term, message)`.\n\nPada simulasi, request `"k"` selesai lambat (`50ms`) sedangkan `"kopi"` selesai cepat (`10ms`). Output yang diharapkan persis:\n- `EVENTS:SUCCESS:kopi=>[KPI-01]`\n- `FINAL:[KPI-01]`\n- `ERRORS:0`',
          starterCode: `type FetchFn = (term: string, signal: AbortSignal) => Promise<string[]>;

function createSearchFetcher(
  runFetch: FetchFn,
  onSuccess: (term: string, items: string[]) => void,
  onError: (term: string, message: string) => void
): (term: string) => Promise<void> {
  let activeController: AbortController | null = null;
  return async (term: string): Promise<void> => {
    // TODO: batalkan controller sebelumnya, buat AbortController baru, abaikan AbortError
    void activeController;
    void runFetch;
    void onSuccess;
    void onError;
    void term;
  };
}

const events: string[] = [];
let finalItems: string[] = [];
let errorCount = 0;

const fakeFetch: FetchFn = (term: string, signal: AbortSignal): Promise<string[]> =>
  new Promise((resolve, reject) => {
    const delay = term === 'k' ? 50 : 10;
    const timer = setTimeout(() => {
      if (signal.aborted) {
        const abortErr = new Error('Dibatalkan');
        abortErr.name = 'AbortError';
        reject(abortErr);
        return;
      }
      resolve(term === 'k' ? ['KPI-01', 'TEH-01', 'ROT-01'] : ['KPI-01']);
    }, delay);

    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      const abortErr = new Error('Dibatalkan');
      abortErr.name = 'AbortError';
      reject(abortErr);
    });
  });

const search = createSearchFetcher(
  fakeFetch,
  (term, items) => {
    events.push('SUCCESS:' + term + '=>[' + items.join(',') + ']');
    finalItems = items;
  },
  (term, msg) => {
    errorCount++;
    events.push('ERROR:' + term + '=>' + msg);
  }
);

const p1 = search('k');
const p2 = search('kopi');
await Promise.all([p1, p2]);

console.log('EVENTS:' + events.join('|'));
console.log('FINAL:[' + finalItems.join(',') + ']');
console.log('ERRORS:' + errorCount);`,
          expectedOutput: [
            'EVENTS:SUCCESS:kopi=>[KPI-01]',
            'FINAL:[KPI-01]',
            'ERRORS:0',
          ],
          hints: [
            'Panggil `if (activeController) activeController.abort();` tepat di awal sebelum membuat `new AbortController()`.',
            'Pastikan pemeriksaan `if (controller.signal.aborted) return;` dilakukan baik sebelum `onSuccess` maupun di blok `catch`.',
          ],
          solution: `type FetchFn = (term: string, signal: AbortSignal) => Promise<string[]>;

function createSearchFetcher(
  runFetch: FetchFn,
  onSuccess: (term: string, items: string[]) => void,
  onError: (term: string, message: string) => void
): (term: string) => Promise<void> {
  let activeController: AbortController | null = null;
  return async (term: string): Promise<void> => {
    if (activeController) {
      activeController.abort();
    }
    const controller = new AbortController();
    activeController = controller;

    try {
      const items = await runFetch(term, controller.signal);
      if (controller.signal.aborted) return;
      onSuccess(term, items);
    } catch (err) {
      if (controller.signal.aborted) return;
      if (err instanceof Error && err.name === 'AbortError') return;
      onError(term, err instanceof Error ? err.message : 'Gagal memuat.');
    }
  };
}

const events: string[] = [];
let finalItems: string[] = [];
let errorCount = 0;

const fakeFetch: FetchFn = (term: string, signal: AbortSignal): Promise<string[]> =>
  new Promise((resolve, reject) => {
    const delay = term === 'k' ? 50 : 10;
    const timer = setTimeout(() => {
      if (signal.aborted) {
        const abortErr = new Error('Dibatalkan');
        abortErr.name = 'AbortError';
        reject(abortErr);
        return;
      }
      resolve(term === 'k' ? ['KPI-01', 'TEH-01', 'ROT-01'] : ['KPI-01']);
    }, delay);

    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      const abortErr = new Error('Dibatalkan');
      abortErr.name = 'AbortError';
      reject(abortErr);
    });
  });

const search = createSearchFetcher(
  fakeFetch,
  (term, items) => {
    events.push('SUCCESS:' + term + '=>[' + items.join(',') + ']');
    finalItems = items;
  },
  (term, msg) => {
    errorCount++;
    events.push('ERROR:' + term + '=>' + msg);
  }
);

const p1 = search('k');
const p2 = search('kopi');
await Promise.all([p1, p2]);

console.log('EVENTS:' + events.join('|'));
console.log('FINAL:[' + finalItems.join(',') + ']');
console.log('ERRORS:' + errorCount);`,
        },
      ],
      pitfalls: [
        {
          title: 'Lupa mereset page ke 1 saat kata kunci pencarian berubah',
          mistake:
            'Pengguna sedang di `page=3`, lalu mengetik `"kopi"` yang hanya punya 1 halaman hasil, sehingga server membalas `data: []` padahal produk kopinya ada.',
          industryFix:
            'Selalu reset `page=1` setiap kali `q`, `categoryId`, atau `sort` berubah.',
        },
        {
          title: 'Menampilkan banner merah error saat AbortController membatalkan request lama',
          mistake:
            'Menaruh `setError(err.message)` di blok `catch` tanpa mengecek `err.name === "AbortError"`.',
          industryFix:
            'Abaikan `AbortError` karena pembatalan request lama memang perilaku normal saat mengetik cepat.',
        },
        {
          title: 'Menyisipkan req.query.sort langsung ke string SQL ORDER BY',
          mistake:
            'Menulis `` `ORDER BY ${req.query.sort}` `` karena merasa placeholder `$1` tidak berfungsi untuk nama kolom.',
          industryFix:
            'Selalu gunakan objek whitelist eksplisit (`ALLOWED_SORT`) dan fallback aman (`sku ASC`).',
        },
      ],
    },
    {
      id: 'f16-m9',
      code: '16.9',
      title: 'Dokumentasi API (OpenAPI 3.1 + Swagger UI /api/docs) & Versioning /api/v1',
      summary:
        'Setelah ini kamu bisa menulis dokumen spesifikasi OpenAPI 3.1 nyata untuk TokoKarsa, menayangkannya secara interaktif di /api/docs lewat Swagger UI, serta menerapkan versioning URL /api/v1 dan membedakan perubahan non-breaking vs breaking change.',
      estimatedMinutes: 35,
      architectureBlueprint: {
        whatWeBuild:
          'Dokumen kontrak OpenAPI 3.1 nyata (`server/src/docs/openapi.ts`), endpoint JSON mentah `GET /api/openapi.json`, antarmuka interaktif Swagger UI di `GET /api/docs`, serta awalan versi konsisten `/api/v1` pada seluruh endpoint bisnis TokoKarsa.',
        whyArchitecturally:
          'Dokumentasi yang terpisah di file catatan cepat usang dan tidak bisa diuji langsung. OpenAPI 3.1 + Swagger UI menjadikan kontrak API hidup di dalam server sendiri, sementara awalan `/api/v1` melindungi aplikasi klien lama agar tidak mendadak rusak ketika bentuk respons perlu dirombak pada `/api/v2`.',
        componentsNeeded: [
          {
            component: 'server/src/docs/openapi.ts (OpenAPI 3.1.0)',
            purpose:
              'Mendefinisikan `info`, `servers`, `paths` (`/api/v1/products`), serta `components.schemas` (`Product`, `CreateProductInput`, `ErrorResponse`).',
          },
          {
            component: 'swagger-ui-express (/api/docs)',
            purpose:
              'Merender halaman web interaktif lengkap dengan tombol "Try it out" untuk mengetes API langsung dari browser.',
          },
          {
            component: 'GET /api/openapi.json',
            purpose:
              'Menyajikan spesifikasi JSON mentah yang dapat diimpor ke Postman, Thunder Client, atau alat generator tipe.',
          },
          {
            component: 'Versioning URL (/api/v1)',
            purpose:
              'Memisahkan kontrak v1 stabil dari perubahan merusak (*breaking change*) yang wajib pindah ke `/api/v2`.',
          },
        ],
      },
      windowsPowerShellNote:
        'Setelah server menyala di `http://localhost:4000`, kamu bisa membuka `http://localhost:4000/api/docs` langsung di Chrome/Edge, atau memeriksa dokumen mentahnya dari PowerShell 5.1 dengan `curl.exe http://localhost:4000/api/openapi.json` (gunakan `curl.exe`, bukan `curl`).',
      paragraphs: [
        'Ketika tim frontend dan backend mulai berkembang — atau kamu kembali membuka proyekmu sendiri tiga bulan kemudian — pertanyaan paling sering muncul adalah: *"Endpoint tambah produk itu field-nya `categoryId` atau `category_id`? Kalau gagal, statusnya `400` atau `409`?"* Menulis catatan di dokumen teks terpisah sering cepat tertinggal dari kode asli.',
        'Standar industri untuk mendokumentasikan REST API adalah **OpenAPI 3.1** — sebuah objek JSON/YAML terstruktur yang berisi: `openapi: "3.1.0"`, `info` (judul & versi API), `servers` (alamat lokal `:4000`), `paths` (daftar endpoint seperti `/api/v1/products` beserta parameter, body, dan kode respons `200`/`201`/`400`/`404`/`409`), serta `components.schemas` (bentuk data `Product`, `CreateProductInput`, dan `ErrorResponse`).',
        'Agar dokumen itu **benar-benar interaktif** (bukan sekadar teori teks), kita memasang paket **`swagger-ui-express`** di server Express. Cukup tambahkan dua baris: sajikan objek spesifikasi mentah di `GET /api/openapi.json`, lalu pasang `app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(openApiSpec))`. Begitu kamu membuka `http://localhost:4000/api/docs`, Swagger UI menampilkan seluruh endpoint rapi lengkap dengan tombol **Try it out** yang langsung menembak database PostgreSQL lokalmu!',
        'Pasangan alami dokumentasi API adalah **URL Versioning** seperti **`/api/v1/products`**. Mengapa harus ada `/v1` sejak hari pertama? Karena suatu saat kebutuhan bisnis berubah. **Non-breaking change** (perubahan aman, tetap di `/api/v1`) mencakup menambah endpoint baru atau menambah field opsional baru di respons JSON. Sebaliknya, **breaking change** (mengganti nama field `price` menjadi `priceRupiah`, menghapus field, atau mengubah tipe `stock` dari `number` menjadi `string`) akan langsung merusak aplikasi frontend yang sedang dipakai kasir!',
        'Ketika *breaking change* tidak terhindarkan, jangan merombak `/api/v1` secara diam-diam: luncurkan versi baru **`/api/v2/products`**, pertahankan `/api/v1` untuk masa transisi, dan sertakan header peringatan standar seperti `Deprecation: true` serta `Sunset: <tanggal>` pada balasan `/api/v1` agar pengguna punya waktu berpindah dengan tenang.',
        'Coba sendiri: kerjakan 3 latihan TypeScript di bawah ini untuk memvalidasi kontrak dokumen OpenAPI 3.1 `/api/v1`, mengklasifikasikan perubahan `NON_BREAKING` vs `BREAKING`, serta membangun auditor tabel rute yang menolak endpoint tanpa versi dan rute duplikat.',
      ],
      analogy:
        '**OpenAPI 3.1** adalah buku menu bergambar lengkap dengan harga, ukuran porsi, dan label alergen; **Swagger UI (`/api/docs`)** adalah tablet interaktif di meja yang membuatmu bisa langsung memencet "Coba Pesan" (*Try it out*). Sementara **versioning `/api/v1`** seperti edisi buku menu tahun 2026: pelanggan tetap masih bisa memesan dari Buku Menu v1 sementara dapur menyiapkan Buku Menu v2 tanpa membuat kasir bingung.',
      bullets: [
        'Tulis dokumen OpenAPI 3.1 nyata (`openapi: "3.1.0"`, `info`, `servers`, `paths`, `components.schemas`) di `server/src/docs/openapi.ts`.',
        'Tayangkan secara interaktif di `/api/docs` memakai `swagger-ui-express` dan sediakan JSON mentahnya di `/api/openapi.json`.',
        'Awali seluruh endpoint bisnis dengan versi **`/api/v1/...`** sejak awal agar kontrak stabil mudah dipelihara.',
        'Perubahan *non-breaking* (field opsional baru / endpoint baru) tetap di `/api/v1`; *breaking change* (ganti nama/hapus field/ubah tipe) wajib naik ke `/api/v2`.',
        'Sertakan header `Deprecation: true` dan `Sunset` saat versi lama mulai dipensiunkan.',
      ],
      table: {
        caption: 'Non-Breaking Change (/api/v1) vs Breaking Change (Wajib /api/v2)',
        headers: ['Jenis Perubahan API', 'Kategori', 'Versi Tujuan', 'Dampak ke Frontend Lama'],
        rows: [
          ['Menambah endpoint `GET /api/v1/categories`', 'Non-breaking', 'Tetap `/api/v1`', 'Aman — klien lama tidak terpengaruh'],
          ['Menambah field opsional `imageUrl` pada `Product`', 'Non-breaking', 'Tetap `/api/v1`', 'Aman — klien lama cukup mengabaikannya'],
          ['Mengubah nama field `price` -> `priceIdr`', 'Breaking', 'Wajib `/api/v2`', 'UI lama menampilkan `NaN` / `undefined`'],
          ['Mengubah tipe `stock` dari `number` -> `string`', 'Breaking', 'Wajib `/api/v2`', 'Logika tambah/kurang stok gagal'],
          ['Menghapus endpoint atau wajibkan field baru', 'Breaking', 'Wajib `/api/v2`', 'Request lama langsung ditolak `400`/`404`'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Dokumen OpenAPI 3.1 Nyata & Pemasangan Swagger UI di /api/docs',
        language: 'ts',
        caption:
          'Cuplikan nyata kontrak `/api/v1/products` yang langsung bisa dirender interaktif oleh `swagger-ui-express`.',
        lines: [
          {
            code: 'export const openApiSpec = {',
            syntaxFocus: 'Awal objek spesifikasi',
            explanation: 'Satu objek TypeScript yang menyimpan kontrak API TokioKarsa dalam format OpenAPI 3.1.',
            whyUsed: 'Dipakai bersama oleh `/api/openapi.json` dan `/api/docs`.',
          },
          {
            code: "  openapi: '3.1.0',",
            syntaxFocus: 'Versi standar OpenAPI',
            explanation: 'Menyatakan dokumen mengikuti spesifikasi resmi OpenAPI 3.1.0.',
            whyUsed: 'Wajib ada di level akar agar Swagger UI dan alat lain mau membacanya.',
          },
          {
            code: "  info: { title: 'TokoKarsa Products API', version: '1.0.0', description: 'API manajemen produk TokoKarsa berversi /api/v1.' },",
            syntaxFocus: 'Identitas API',
            explanation: 'Judul, versi dokumen, dan ringkasan yang muncul di bagian atas halaman `/api/docs`.',
            whyUsed: 'Memudahkan tim mengenali layanan yang sedang dibuka.',
          },
          {
            code: "  servers: [{ url: 'http://localhost:4000', description: 'Server Express Lokal' }],",
            syntaxFocus: 'Daftar server target',
            explanation: 'Menentukan alamat dasar yang ditembak tombol "Try it out" di Swagger UI.',
            whyUsed: 'Membuat pengujian lokal bisa dijalankan satu klik tanpa menyalin URL manual.',
          },
          {
            code: '  paths: {',
            syntaxFocus: 'Peta endpoint berversi',
            explanation: 'Seluruh path bisnis wajib diawali prefix `/api/v1/`.',
            whyUsed: 'Menjaga konsistensi dokumentasi dengan Express Router asli.',
          },
          {
            code: "    '/api/v1/products': {",
            syntaxFocus: 'Path daftar & tambah produk',
            explanation: 'Mendokumentasikan method `GET` (daftar ber-pagination) dan `POST` (tambah produk).',
            whyUsed: 'Satu resource kata benda jamak sesuai kontrak REST 16.3.',
          },
          {
            code: "      get: { summary: 'Daftar produk aktif (pagination, filter, search)', responses: { '200': { description: 'OK' } } },",
            syntaxFocus: 'Operasi GET /api/v1/products',
            explanation: 'Menjelaskan ringkasan dan status sukses `200` (versi lengkap di Lab menyertakan parameter `q`, `page`, `limit`, `sort`, `order`).',
            whyUsed: 'Penguji langsung paham apa yang dikembalikan endpoint ini.',
          },
          {
            code: "      post: { summary: 'Tambah produk baru', responses: { '201': { description: 'Created' }, '400': { description: 'Validasi gagal' }, '409': { description: 'SKU duplikat' } } },",
            syntaxFocus: 'Operasi POST /api/v1/products',
            explanation: 'Mencatat baik skenario sukses `201` maupun skenario gagal `400` dan `409`.',
            whyUsed: 'Frontend tahu persis kode error yang harus ditangani.',
          },
          {
            code: '    },',
            syntaxFocus: 'Penutup path produk',
            explanation: 'Mengakhiri definisi endpoint koleksi produk.',
            whyUsed: 'Struktur `paths` tetap rapi.',
          },
          {
            code: '  },',
            syntaxFocus: 'Penutup paths',
            explanation: 'Lanjut ke definisi model data reusable.',
            whyUsed: 'Menghindari duplikasi bentuk JSON di banyak endpoint.',
          },
          {
            code: '  components: {',
            syntaxFocus: 'Komponen bersama',
            explanation: 'Menyimpan skema `Product` dan `ErrorResponse` agar bisa dirujuk via `$ref`.',
            whyUsed: 'Satu perubahan skema otomatis tercermin di semua endpoint terkait.',
          },
          {
            code: "    schemas: { Product: { type: 'object', required: ['id', 'sku', 'name', 'price', 'stock'] }, ErrorResponse: { type: 'object', required: ['error'] } },",
            syntaxFocus: 'Skema Product & ErrorResponse',
            explanation: 'Menegaskan field wajib baik untuk respons sukses maupun amplop error seragam.',
            whyUsed: 'Menjamin kontrak API tidak berubah-ubah antar-rute.',
          },
          {
            code: '  },',
            syntaxFocus: 'Penutup components',
            explanation: 'Menutup blok skema bersama.',
            whyUsed: 'Spesifikasi selesai.',
          },
          {
            code: '};',
            syntaxFocus: 'Akhir openApiSpec',
            explanation: 'Siap dipasang ke Express.',
            whyUsed: 'Lanjut ke dua baris pemasangan endpoint Swagger UI.',
          },
          {
            code: "app.get('/api/openapi.json', (_req, res) => res.json(openApiSpec));",
            syntaxFocus: 'Endpoint spesifikasi mentah',
            explanation: 'Menyajikan JSON OpenAPI murni untuk diimpor ke alat uji API lain.',
            whyUsed: 'Memudahkan kolaborasi lintas tim.',
          },
          {
            code: "app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(openApiSpec));",
            syntaxFocus: 'Mount Swagger UI interaktif',
            explanation: 'Menayangkan halaman dokumentasi interaktif langsung di `http://localhost:4000/api/docs`.',
            whyUsed: 'Tim cukup membuka satu URL untuk membaca dan mencoba semua endpoint.',
          },
        ],
      },
      exercises: [
        {
          id: 'f16-m9-ex1',
          title: 'Validator Kontrak Spesifikasi OpenAPI 3.1 (/api/v1)',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `validateOpenApiContract(doc: OpenApiDoc): string[]` yang mengembalikan daftar kode pelanggaran (kosong `[]` bila valid):\n1. `!doc.openapi.startsWith("3.1")` -> dorong `"BAD_OPENAPI_VERSION"`.\n2. `!doc.info.title.trim() || !doc.info.version.trim()` -> dorong `"MISSING_INFO"`.\n3. Bila daftar key `doc.paths` kosong -> dorong `"NO_PATHS"`; selain itu bila ada path yang **tidak** diawali `"/api/v1/"` -> dorong `"UNVERSIONED_PATH:" + path`.\n4. Bila `doc.components?.schemas` tidak memiliki `"Product"` atau `"ErrorResponse"` -> dorong `"MISSING_SCHEMA:" + namaSchema`.\n\nOutput per baris: `<label>|<VALID atau daftar kode dipisah koma>`.',
          starterCode: `interface OpenApiDoc {
  openapi: string;
  info: { title: string; version: string };
  paths: Record<string, Record<string, unknown>>;
  components?: {
    schemas?: Record<string, unknown>;
  };
}

function validateOpenApiContract(doc: OpenApiDoc): string[] {
  // TODO: periksa versi 3.1, info, prefix /api/v1/, serta schema Product & ErrorResponse
  void doc;
  return ['BELUM'];
}

const goodDoc: OpenApiDoc = {
  openapi: '3.1.0',
  info: { title: 'TokoKarsa API', version: '1.0.0' },
  paths: {
    '/api/v1/products': { get: {}, post: {} },
    '/api/v1/products/{sku}': { patch: {}, delete: {} },
  },
  components: {
    schemas: { Product: {}, ErrorResponse: {} },
  },
};

const badDoc: OpenApiDoc = {
  openapi: '2.0',
  info: { title: ' ', version: '1.0.0' },
  paths: {
    '/api/products': { get: {} },
  },
  components: {
    schemas: { Product: {} },
  },
};

for (const item of [
  { label: 'GOOD', doc: goodDoc },
  { label: 'BAD', doc: badDoc },
]) {
  const issues = validateOpenApiContract(item.doc);
  console.log(item.label + '|' + (issues.length === 0 ? 'VALID' : issues.join(',')));
}`,
          expectedOutput: [
            'GOOD|VALID',
            'BAD|BAD_OPENAPI_VERSION,MISSING_INFO,UNVERSIONED_PATH:/api/products,MISSING_SCHEMA:ErrorResponse',
          ],
          hints: [
            'Gunakan `Object.keys(doc.paths)` untuk memeriksa seluruh path.',
            'Cek `const schemas = doc.components?.schemas ?? {};` lalu uji `!("Product" in schemas)` dan `!("ErrorResponse" in schemas)`.',
          ],
          solution: `interface OpenApiDoc {
  openapi: string;
  info: { title: string; version: string };
  paths: Record<string, Record<string, unknown>>;
  components?: {
    schemas?: Record<string, unknown>;
  };
}

function validateOpenApiContract(doc: OpenApiDoc): string[] {
  const issues: string[] = [];
  if (!doc.openapi.startsWith('3.1')) {
    issues.push('BAD_OPENAPI_VERSION');
  }
  if (doc.info.title.trim().length === 0 || doc.info.version.trim().length === 0) {
    issues.push('MISSING_INFO');
  }
  const pathKeys = Object.keys(doc.paths);
  if (pathKeys.length === 0) {
    issues.push('NO_PATHS');
  } else {
    for (const p of pathKeys) {
      if (!p.startsWith('/api/v1/')) {
        issues.push('UNVERSIONED_PATH:' + p);
      }
    }
  }
  const schemas = doc.components?.schemas ?? {};
  if (!('Product' in schemas)) {
    issues.push('MISSING_SCHEMA:Product');
  }
  if (!('ErrorResponse' in schemas)) {
    issues.push('MISSING_SCHEMA:ErrorResponse');
  }
  return issues;
}

const goodDoc: OpenApiDoc = {
  openapi: '3.1.0',
  info: { title: 'TokoKarsa API', version: '1.0.0' },
  paths: {
    '/api/v1/products': { get: {}, post: {} },
    '/api/v1/products/{sku}': { patch: {}, delete: {} },
  },
  components: {
    schemas: { Product: {}, ErrorResponse: {} },
  },
};

const badDoc: OpenApiDoc = {
  openapi: '2.0',
  info: { title: ' ', version: '1.0.0' },
  paths: {
    '/api/products': { get: {} },
  },
  components: {
    schemas: { Product: {} },
  },
};

for (const item of [
  { label: 'GOOD', doc: goodDoc },
  { label: 'BAD', doc: badDoc },
]) {
  const issues = validateOpenApiContract(item.doc);
  console.log(item.label + '|' + (issues.length === 0 ? 'VALID' : issues.join(',')));
}`,
        },
        {
          id: 'f16-m9-ex2',
          title: 'Klasifikasi Perubahan Non-Breaking (/api/v1) vs Breaking (/api/v2)',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `classifyApiChange(change: ApiChangeKind): { breaking: boolean; targetVersion: "/api/v1" | "/api/v2" }`:\n- **Non-breaking** (`breaking: false`, `targetVersion: "/api/v1"`):\n  - `"ADD_ENDPOINT"`, `"ADD_OPTIONAL_FIELD"`, `"UPDATE_DESCRIPTION"`\n- **Breaking** (`breaking: true`, `targetVersion: "/api/v2"`):\n  - `"RENAME_FIELD"`, `"REMOVE_FIELD"`, `"CHANGE_FIELD_TYPE"`, `"ADD_REQUIRED_FIELD"`\n\nOutput per baris: `<change>|<BREAKING atau NON_BREAKING>|<targetVersion>`.',
          starterCode: `type ApiChangeKind =
  | 'ADD_ENDPOINT'
  | 'ADD_OPTIONAL_FIELD'
  | 'UPDATE_DESCRIPTION'
  | 'RENAME_FIELD'
  | 'REMOVE_FIELD'
  | 'CHANGE_FIELD_TYPE'
  | 'ADD_REQUIRED_FIELD';

interface ChangeClassification {
  breaking: boolean;
  targetVersion: '/api/v1' | '/api/v2';
}

function classifyApiChange(change: ApiChangeKind): ChangeClassification {
  // TODO: klasifikasikan 3 perubahan non-breaking (/api/v1) dan 4 perubahan breaking (/api/v2)
  void change;
  return { breaking: false, targetVersion: '/api/v1' };
}

const allChanges: ApiChangeKind[] = [
  'ADD_ENDPOINT',
  'ADD_OPTIONAL_FIELD',
  'UPDATE_DESCRIPTION',
  'RENAME_FIELD',
  'REMOVE_FIELD',
  'CHANGE_FIELD_TYPE',
  'ADD_REQUIRED_FIELD',
];

for (const ch of allChanges) {
  const res = classifyApiChange(ch);
  console.log(ch + '|' + (res.breaking ? 'BREAKING' : 'NON_BREAKING') + '|' + res.targetVersion);
}`,
          expectedOutput: [
            'ADD_ENDPOINT|NON_BREAKING|/api/v1',
            'ADD_OPTIONAL_FIELD|NON_BREAKING|/api/v1',
            'UPDATE_DESCRIPTION|NON_BREAKING|/api/v1',
            'RENAME_FIELD|BREAKING|/api/v2',
            'REMOVE_FIELD|BREAKING|/api/v2',
            'CHANGE_FIELD_TYPE|BREAKING|/api/v2',
            'ADD_REQUIRED_FIELD|BREAKING|/api/v2',
          ],
          hints: [
            'Gunakan `switch (change)` untuk memisahkan 3 kasus aman vs 4 kasus yang merusak kontrak lama.',
          ],
          solution: `type ApiChangeKind =
  | 'ADD_ENDPOINT'
  | 'ADD_OPTIONAL_FIELD'
  | 'UPDATE_DESCRIPTION'
  | 'RENAME_FIELD'
  | 'REMOVE_FIELD'
  | 'CHANGE_FIELD_TYPE'
  | 'ADD_REQUIRED_FIELD';

interface ChangeClassification {
  breaking: boolean;
  targetVersion: '/api/v1' | '/api/v2';
}

function classifyApiChange(change: ApiChangeKind): ChangeClassification {
  switch (change) {
    case 'ADD_ENDPOINT':
    case 'ADD_OPTIONAL_FIELD':
    case 'UPDATE_DESCRIPTION':
      return { breaking: false, targetVersion: '/api/v1' };
    case 'RENAME_FIELD':
    case 'REMOVE_FIELD':
    case 'CHANGE_FIELD_TYPE':
    case 'ADD_REQUIRED_FIELD':
      return { breaking: true, targetVersion: '/api/v2' };
  }
}

const allChanges: ApiChangeKind[] = [
  'ADD_ENDPOINT',
  'ADD_OPTIONAL_FIELD',
  'UPDATE_DESCRIPTION',
  'RENAME_FIELD',
  'REMOVE_FIELD',
  'CHANGE_FIELD_TYPE',
  'ADD_REQUIRED_FIELD',
];

for (const ch of allChanges) {
  const res = classifyApiChange(ch);
  console.log(ch + '|' + (res.breaking ? 'BREAKING' : 'NON_BREAKING') + '|' + res.targetVersion);
}`,
        },
        {
          id: 'f16-m9-ex3',
          title: 'Auditor Tabel Rute /api/v1, /api/docs & Deteksi Duplikat',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `buildApiRouteTable(mounts: readonly RouteMount[]): string[]`:\n1. Normalisasi path dengan memangkas slash di akhir (kecuali jika path hanya `"/"`).\n2. Bentuk kunci unik `` `${method.toUpperCase()} ${normalizedPath}` ``.\n3. Jika kunci sudah pernah terlihat -> dorong `key + "=>REJECT_DUPLICATE"`.\n4. Selain itu catat ke `Set` lalu periksa:\n   - Bila `normalizedPath === "/api/docs"` atau `normalizedPath === "/api/openapi.json"` -> `key + "=>DOCS"`.\n   - Bila `normalizedPath.startsWith("/api/v1/")` atau `normalizedPath === "/api/v1"` -> `key + "=>V1_API"`.\n   - Selain itu -> `key + "=>REJECT_UNVERSIONED"`.\n\nOutput per baris harus persis seperti cetakan kode uji.',
          starterCode: `interface RouteMount {
  method: string;
  path: string;
}

function buildApiRouteTable(mounts: readonly RouteMount[]): string[] {
  // TODO: normalisasi path, cegah duplikat, bedakan DOCS, V1_API, dan REJECT_UNVERSIONED
  void mounts;
  return [];
}

const mounts: RouteMount[] = [
  { method: 'get', path: '/api/v1/products/' },
  { method: 'POST', path: '/api/v1/products' },
  { method: 'GET', path: '/api/v1/products' },
  { method: 'GET', path: '/api/docs/' },
  { method: 'GET', path: '/api/openapi.json' },
  { method: 'GET', path: '/api/products' },
];

for (const line of buildApiRouteTable(mounts)) {
  console.log(line);
}`,
          expectedOutput: [
            'GET /api/v1/products=>V1_API',
            'POST /api/v1/products=>V1_API',
            'GET /api/v1/products=>REJECT_DUPLICATE',
            'GET /api/docs=>DOCS',
            'GET /api/openapi.json=>DOCS',
            'GET /api/products=>REJECT_UNVERSIONED',
          ],
          hints: [
            'Normalisasi trailing slash dengan `const normalized = mount.path.length > 1 ? mount.path.replace(/\\/+$/, "") : mount.path;`.',
            'Perhatikan bahwa `GET /api/v1/products/` dan `GET /api/v1/products` menjadi kunci yang sama setelah dinormalisasi sehingga entri ke-3 terdeteksi `REJECT_DUPLICATE`.',
          ],
          solution: `interface RouteMount {
  method: string;
  path: string;
}

function buildApiRouteTable(mounts: readonly RouteMount[]): string[] {
  const seen = new Set<string>();
  const results: string[] = [];

  for (const mount of mounts) {
    const cleanPath = mount.path.trim();
    const normalized = cleanPath.length > 1 ? cleanPath.replace(/\\/+$/, '') : cleanPath;
    const key = mount.method.trim().toUpperCase() + ' ' + normalized;

    if (seen.has(key)) {
      results.push(key + '=>REJECT_DUPLICATE');
      continue;
    }
    seen.add(key);

    if (normalized === '/api/docs' || normalized === '/api/openapi.json') {
      results.push(key + '=>DOCS');
    } else if (normalized === '/api/v1' || normalized.startsWith('/api/v1/')) {
      results.push(key + '=>V1_API');
    } else {
      results.push(key + '=>REJECT_UNVERSIONED');
    }
  }

  return results;
}

const mounts: RouteMount[] = [
  { method: 'get', path: '/api/v1/products/' },
  { method: 'POST', path: '/api/v1/products' },
  { method: 'GET', path: '/api/v1/products' },
  { method: 'GET', path: '/api/docs/' },
  { method: 'GET', path: '/api/openapi.json' },
  { method: 'GET', path: '/api/products' },
];

for (const line of buildApiRouteTable(mounts)) {
  console.log(line);
}`,
        },
      ],
      pitfalls: [
        {
          title: 'Dokumentasi OpenAPI hanya berupa teori teks tanpa /api/docs',
          mistake:
            'Menulis contoh endpoint di README lalu lupa memperbaruinya, sehingga penguji harus menebak payload saat menguji API.',
          industryFix:
            'Sajikan dokumen OpenAPI 3.1 interaktif langsung di `/api/docs` memakai `swagger-ui-express` dan JSON mentahnya di `/api/openapi.json`.',
        },
        {
          title: 'Mengganti nama field di /api/v1 secara diam-diam',
          mistake:
            'Mengubah `price` menjadi `unitPrice` langsung di `/api/v1/products` sehingga aplikasi klien yang sudah dipakai mendadak rusak.',
          industryFix:
            'Pisahkan *breaking change* ke `/api/v2`, beri masa transisi, dan pasang header `Deprecation` + `Sunset` pada `/api/v1`.',
        },
        {
          title: 'Menulis path OpenAPI tanpa awalan versi /api/v1',
          mistake:
            'Mendokumentasikan `/products` padahal server Express memasang `/api/v1/products`, membuat tombol "Try it out" di Swagger UI selalu `404`.',
          industryFix:
            'Pastikan key `paths` di `openApiSpec` cocok persis dengan URL aktual di Express Router (`/api/v1/products`).',
        },
      ],
    },
  ],
  challenge: {
    title: 'Lengkapi Jembatan Full-Stack TokoKarsa: .env, Proxy, Parameter SQL, /api/v1 & Swagger UI',
    fileName: 'fullstack-bootstrap.ts',
    language: 'ts',
    context:
      'Lengkapi 6 bagian kosong agar konfigurasi server memuat .env secara fail-fast, Vite proxy meneruskan request API, query PostgreSQL memakai parameter aman, endpoint berversi /api/v1, dan dokumentasi interaktif Swagger UI aktif di /api/docs.',
    lines: [
      {
        lineNumber: 1,
        parts: [
          { type: 'text', value: 'import "' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: '";' },
        ],
      },
      {
        lineNumber: 2,
        parts: [
          { type: 'text', value: 'if (!process.env.' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: ') throw new Error("BOOT_FATAL: kosong");' },
        ],
      },
      {
        lineNumber: 3,
        parts: [
          { type: 'text', value: 'const viteProxy = { "' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: '": { target: "http://localhost:4000", changeOrigin: true } };' },
        ],
      },
      {
        lineNumber: 4,
        parts: [
          { type: 'text', value: 'await pool.query("SELECT id, sku, price FROM products WHERE sku = ' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: ' AND deleted_at IS NULL", [sku]);' },
        ],
      },
      {
        lineNumber: 5,
        parts: [
          { type: 'text', value: 'app.use("/api/' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: '/products", productRouter);' },
        ],
      },
      {
        lineNumber: 6,
        parts: [
          { type: 'text', value: 'app.use("/api/docs", swaggerUi.serve, swaggerUi.' },
          { type: 'blank', blankId: 'b6' },
          { type: 'text', value: '(openApiSpec));' },
        ],
      },
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'modul pemuat .env',
        acceptedAnswers: ['dotenv/config'],
        hint: 'Impor satu baris dari paket dotenv agar server/.env langsung termuat ke process.env.',
        widthCh: 19,
      },
      b2: {
        id: 'b2',
        placeholder: 'NAMA_ENV_DB',
        acceptedAnswers: ['DATABASE_URL'],
        hint: 'Nama variabel lingkungan wajib untuk alamat koneksi PostgreSQL.',
        widthCh: 15,
      },
      b3: {
        id: 'b3',
        placeholder: 'prefix path',
        acceptedAnswers: ['/api'],
        hint: 'Awalan jalur URL yang diteruskan Vite dev server ke backend port 4000.',
        widthCh: 14,
      },
      b4: {
        id: 'b4',
        placeholder: 'param',
        acceptedAnswers: ['$1'],
        hint: 'Placeholder parameter aman driver pg untuk nilai pertama pada array [sku].',
        widthCh: 8,
      },
      b5: {
        id: 'b5',
        placeholder: 'versi',
        acceptedAnswers: ['v1'],
        hint: 'Label versi pertama pada kontrak URL API TokoKarsa.',
        widthCh: 8,
      },
      b6: {
        id: 'b6',
        placeholder: 'method UI',
        acceptedAnswers: ['setup'],
        hint: 'Method dari swagger-ui-express yang merender objek spesifikasi OpenAPI menjadi halaman web.',
        widthCh: 12,
      },
    },
    expectedOutput: [
      '✓ server/.env termuat dengan pemeriksaan fail-fast DATABASE_URL',
      '✓ Vite proxy meneruskan /api ke Express port 4000',
      '✓ Query pg memakai parameter aman $1 dan filter deleted_at IS NULL',
      '✓ Rute berversi /api/v1/products & Swagger UI /api/docs siap digunakan!',
    ],
  },
  scratchMission: {
    title: 'Rakit Titik Masuk Server Full-Stack TokoKarsa (/api/v1 + OpenAPI Swagger UI)',
    milestoneName: 'Milestone 16 · Entry Server Full-Stack Produk TokoKarsa',
    scenario:
      'Tulis modul server/src/app.ts (Express 4 + pg.Pool) tanpa tipe any yang memuat .env secara fail-fast, memasang CORS whitelist (tanpa wildcard "*"), menyajikan GET /api/v1/products dengan pagination (LIMIT/OFFSET), filter ILIKE $1, deleted_at IS NULL, konversi Number() untuk BIGINT/COUNT(*), dokumentasi Swagger UI di /api/docs, dan Centralized Error Handler 4-argumen.',
    fileName: 'server/src/app.ts',
    runnableInSandbox: false,
    requirements: [
      'Memuat dotenv/config dan melakukan validasi fail-fast DATABASE_URL (lempar Error jika kosong).',
      'Memasang cors() dengan origin whitelist eksplisit (dilarang origin: "*") dan express.json().',
      'Membuat koneksi new Pool({ connectionString: process.env.DATABASE_URL }).',
      'Menjalankan query berparameter ($1), menyaring deleted_at IS NULL, dan mengonversi BIGINT/COUNT(*) memakai Number(...).',
      'Menyediakan endpoint berversi /api/v1/products dengan pagination (LIMIT & OFFSET).',
      'Menayangkan dokumentasi OpenAPI 3.1 interaktif di /api/docs lewat swaggerUi.serve dan swaggerUi.setup(...).',
      'Memasang Centralized Error Handler 4-argumen (err, req, res, next) di baris akhir.',
      'Mendefinisikan interface/type TypeScript bersih tanpa menggunakan tipe any dalam variasi apa pun.',
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Muat .env, Guard Fail-Fast & Koneksi pg.Pool',
        instruction:
          'Impor dotenv/config, express, cors, swaggerUi, serta Pool dari pg. Definisikan interface ProductDbRow & Product, periksa process.env.DATABASE_URL (throw new Error bila kosong), lalu buat instance Pool.',
        whyItMatters:
          'Menangkap salah konfigurasi pada detik ke-0 dan memisahkan tipe baris mentah pg (string) dari tipe domain (number).',
        syntaxTip:
          'import \'dotenv/config\';\nimport { Pool } from \'pg\';\n\nconst databaseUrl = process.env.DATABASE_URL ?? \'\';\nif (!databaseUrl) throw new Error(\'BOOT_FATAL: DATABASE_URL wajib diisi.\');\nconst pool = new Pool({ connectionString: databaseUrl });',
        ruleIds: ['r1', 'r3', 'r8'],
      },
      {
        stepNumber: 2,
        title: 'Pasang CORS Whitelist & Endpoint /api/v1/products',
        instruction:
          'Pasang middleware cors({ origin: allowedOrigin }) tanpa wildcard "*" dan express.json(). Daftarkan rute GET /api/v1/products yang membaca req.query (q, page, limit), memakai ILIKE $1 + deleted_at IS NULL + LIMIT/OFFSET, serta mengonversi BIGINT/COUNT(*) dengan Number(...).',
        whyItMatters:
          'Menghubungkan frontend React ke PostgreSQL secara aman, cepat, dan konsisten dalam kontrak /api/v1.',
        syntaxTip:
          'app.use(cors({ origin: allowedOrigin }));\napp.use(express.json());\n// SELECT ... WHERE deleted_at IS NULL AND name ILIKE $1 LIMIT $2 OFFSET $3',
        ruleIds: ['r2', 'r4', 'r5'],
      },
      {
        stepNumber: 3,
        title: 'Pasang Swagger UI (/api/docs) & Error Handler 4-Argumen',
        instruction:
          'Sajikan spesifikasi OpenAPI 3.1 interaktif di /api/docs dengan swaggerUi.serve dan swaggerUi.setup(openApiSpec), lalu tutup dengan app.use((err, _req, res, _next) => ...) yang membalas JSON error aman (500 generik / 409 untuk 23505).',
        whyItMatters:
          'Membuat kontrak API langsung bisa diuji di browser sekaligus mencegah kebocoran pesan internal server.',
        syntaxTip:
          'app.use(\'/api/docs\', swaggerUi.serve, swaggerUi.setup(openApiSpec));\napp.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {\n  res.status(500).json({ error: { code: \'INTERNAL_ERROR\', message: \'Terjadi gangguan.\' } });\n});',
        ruleIds: ['r6', 'r7'],
      },
    ],
    starterCode: `// Rakit titik masuk server full-stack TokoKarsa (server/src/app.ts)
// Wajib: .env fail-fast, CORS whitelist (tanpa '*'), pg.Pool, /api/v1/products, /api/docs, Error Handler 4-argumen, dan bebas any.
`,
    solutionCode: `import 'dotenv/config';
import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import { Pool } from 'pg';
import swaggerUi from 'swagger-ui-express';

interface ProductDbRow {
  id: string;
  sku: string;
  name: string;
  price: string;
  stock: number;
}

interface Product {
  id: number;
  sku: string;
  name: string;
  price: number;
  stock: number;
}

const databaseUrl = (process.env.DATABASE_URL ?? '').trim();
if (databaseUrl.length === 0) {
  throw new Error('BOOT_FATAL: DATABASE_URL wajib diisi di server/.env.');
}

const allowedOrigin = (process.env.ALLOWED_ORIGIN ?? 'http://localhost:5173').trim();
const pool = new Pool({ connectionString: databaseUrl });

const openApiSpec = {
  openapi: '3.1.0',
  info: { title: 'TokoKarsa API', version: '1.0.0' },
  paths: {
    '/api/v1/products': {
      get: { summary: 'Daftar produk aktif TokoKarsa' },
    },
  },
};

const app = express();
app.use(cors({ origin: allowedOrigin }));
app.use(express.json());

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(openApiSpec));

app.get('/api/v1/products', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    const page = Math.max(1, Number(req.query.page ?? 1) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit ?? 10) || 10));
    const offset = (page - 1) * limit;

    const pattern = '%' + q + '%';
    const countRes = await pool.query<{ total: string }>(
      'SELECT COUNT(*) AS total FROM products WHERE deleted_at IS NULL AND name ILIKE $1',
      [pattern]
    );
    const dataRes = await pool.query<ProductDbRow>(
      'SELECT id, sku, name, price, stock FROM products WHERE deleted_at IS NULL AND name ILIKE $1 ORDER BY sku ASC LIMIT $2 OFFSET $3',
      [pattern, limit, offset]
    );

    const data: Product[] = dataRes.rows.map((row) => ({
      id: Number(row.id),
      sku: row.sku,
      name: row.name,
      price: Number(row.price),
      stock: row.stock,
    }));
    const total = Number(countRes.rows[0]?.total ?? '0');

    res.status(200).json({
      data,
      meta: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
    });
  } catch (err) {
    next(err);
  }
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (typeof err === 'object' && err !== null && 'code' in err && err.code === '23505') {
    res.status(409).json({ error: { code: 'DUPLICATE_RESOURCE', message: 'Data sudah terdaftar.' } });
    return;
  }
  res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Terjadi gangguan pada server.' } });
});

export { app };`,
    rules: [
      {
        id: 'r1',
        label: 'Memuat dotenv & melakukan validasi fail-fast DATABASE_URL',
        anyPatterns: [],
        patternGroups: [
          ['dotenv/config', 'dotenv.config'],
          ['process.env.database_url'],
          ['throw new error'],
        ],
      },
      {
        id: 'r2',
        label: 'Memasang cors() whitelist (tanpa wildcard "*") & express.json()',
        anyPatterns: [],
        allPatterns: ['cors(', 'express.json('],
        allRegexPatterns: [
          '^(?![\\s\\S]*origin\\s*:\\s*[\'"`]\\*[\'"`])',
        ],
        forbiddenPatterns: ["origin: '*'", 'origin: "*"', "origin:'*'", 'origin:"*"'],
      },
      {
        id: 'r3',
        label: 'Membuat koneksi pg Pool memakai DATABASE_URL',
        anyPatterns: [],
        allPatterns: ['new pool('],
        patternGroups: [['database_url', 'databaseurl']],
      },
      {
        id: 'r4',
        label: 'Query parameterized $1, filter deleted_at IS NULL, dan konversi Number(...)',
        anyPatterns: [],
        allPatterns: ['$1', 'deleted_at is null', 'number('],
      },
      {
        id: 'r5',
        label: 'Endpoint berversi /api/v1/products dengan pagination LIMIT/OFFSET',
        anyPatterns: [],
        allPatterns: ['/api/v1/products', 'limit', 'offset'],
      },
      {
        id: 'r6',
        label: 'Menayangkan Swagger UI interaktif di /api/docs',
        anyPatterns: [],
        allPatterns: ['/api/docs', 'swaggerui.serve', 'swaggerui.setup('],
      },
      {
        id: 'r7',
        label: 'Centralized Error Handler 4-argumen membalas status 500 generik',
        anyPatterns: [],
        allRegexPatterns: [
          '(?:app\\.use\\s*\\(\\s*(?:function(?:\\s+\\w+)?\\s*)?\\(\\s*\\w+[^,)]*,\\s*\\w+[^,)]*,\\s*\\w+[^,)]*,\\s*\\w+[^,)]*\\)|function\\s+(\\w+)\\s*\\(\\s*\\w+[^,)]*,\\s*\\w+[^,)]*,\\s*\\w+[^,)]*,\\s*\\w+[^,)]*\\)[\\s\\S]*app\\.use\\s*\\(\\s*\\1\\s*\\)|\\b(?:const|let)\\s+(\\w+)\\s*(?::[^=]+)?=\\s*(?:function\\s*)?\\(\\s*\\w+[^,)]*,\\s*\\w+[^,)]*,\\s*\\w+[^,)]*,\\s*\\w+[^,)]*\\)[\\s\\S]*app\\.use\\s*\\(\\s*\\2\\s*\\)|app\\.use\\s*\\(\\s*(\\w+)\\s*\\)[\\s\\S]*function\\s+\\3\\s*\\(\\s*\\w+[^,)]*,\\s*\\w+[^,)]*,\\s*\\w+[^,)]*,\\s*\\w+[^,)]*\\))',
        ],
        allPatterns: ['status(500)'],
      },
      {
        id: 'r8',
        label: 'Menggunakan interface/type TypeScript bersih tanpa tipe any',
        anyPatterns: [],
        allRegexPatterns: [
          '(?:^|[\\n;])\\s*(?:export\\s+)?(?:interface|type)\\s+\\w+',
          '^(?![\\s\\S]*(?:(?::|\\bas|\\||&|=>|<|,)\\s*any\\b|\\bany\\s*(?:\\[\\]|>|,|\\||&)|\\barray\\s*<\\s*any\\b))',
        ],
        forbiddenPatterns: [
          ': any',
          ':any',
          'as any',
          '<any>',
          '<any,',
          '| any',
          '|any',
          '=> any',
          '=>any',
          ', any>',
          ',any>',
          'any[]',
          'array<any>',
        ],
      },
    ],
    expectedOutput: [
      '[PASS] Fail-fast .env, CORS whitelist (non-wildcard), dan pg.Pool terkonfigurasi.',
      '[PASS] Endpoint /api/v1/products memakai $1, deleted_at IS NULL, LIMIT/OFFSET, dan Number().',
      '[PASS] Swagger UI /api/docs dan Centralized Error Handler 4-argumen siap tanpa tipe any.',
    ],
  },
  quiz: [
    {
      id: 'f16-q1',
      question:
        'Saat mengembangkan TokoKarsa full-stack di laptop, ada 3 proses lokal yang harus aktif bersamaan. Kombinasi mana yang tepat?',
      options: [
        'HTML statis (:8080), Tailwind CLI (:3001), dan localStorage browser (:5432)',
        'Vite dev server (:5173), server Express (:4000), dan PostgreSQL 16 (:5432)',
        'Live Server (:5500), nodemon (:5173), dan file JSON lokal di folder client/',
        'React Native (:4000), Express (:5432), dan pgAdmin desktop (:5173)',
      ],
      correctIndex: 1,
      explanation:
        'Arsitektur 3 proses lokal F16 terdiri dari client Vite di :5173, backend Express di :4000, dan mesin database PostgreSQL 16 di :5432.',
    },
    {
      id: 'f16-q2',
      question:
        'Mengapa driver `pg` mengembalikan kolom `BIGINT` (misal `products.price`) dan `COUNT(*)` sebagai `string` ke JavaScript?',
      options: [
        'Karena PostgreSQL tidak mendukung operasi matematika pada kolom bertipe angka',
        'Karena JSON di Express otomatis mengubah seluruh integer menjadi string pendek',
        'Karena nilai 64-bit dapat melampaui batas aman integer `number` di JavaScript',
        'Karena driver `pg` hanya bisa membaca tipe teks dari tabel relasional toko',
      ],
      correctIndex: 2,
      explanation:
        'BIGINT 64-bit bisa melebihi Number.MAX_SAFE_INTEGER sehingga driver pg mengembalikannya sebagai string agar tidak kehilangan presisi; konversi eksplisit dengan Number(...) di mapper.',
    },
    {
      id: 'f16-q3',
      question:
        'Apa akibat paling fatal bila kita lupa memanggil `client.release()` di blok `finally` pada transaksi `pool.connect()` yang gagal?',
      options: [
        'Koneksi bocor hingga Pool habis dan server membeku menunggu slot kosong',
        'Transaksi gagal otomatis ter-COMMIT permanen ke tabel products di database PostgreSQL',
        'File server/.env terhapus dari disk ketika server mencoba melakukan ROLLBACK',
        'Browser otomatis mengabaikan respons JSON dari endpoint /api/v1/products',
      ],
      correctIndex: 0,
      explanation:
        'Tanpa client.release() di blok finally, koneksi pinjaman tidak pernah kembali ke Pool. Setelah error sebanyak nilai max Pool, permintaan berikutnya akan macet selamanya.',
    },
    {
      id: 'f16-q4',
      question:
        'Kode error PostgreSQL `23505` (duplikat SKU unik) dan `23503` (referensi `category_id` tidak ada) sebaiknya dipetakan oleh Centralized Error Handler ke status HTTP berapa?',
      options: [
        'Keduanya selalu dipetakan ke status 500 beserta detail stack trace SQL lengkap',
        '23505 menjadi 404 Not Found dan 23503 menjadi 409 Conflict di respons JSON',
        '23505 menjadi 200 OK replay dan 23503 menjadi 204 No Content tanpa body JSON',
        '23505 menjadi 409 Conflict dan 23503 menjadi 400 Bad Request berpesan ramah',
      ],
      correctIndex: 3,
      explanation:
        'Pelanggaran UNIQUE (23505) berarti bentrok data sehingga tepat 409 Conflict, sedangkan pelanggaran FOREIGN KEY (23503) berarti rujukan input salah sehingga tepat 400 Bad Request.',
    },
    {
      id: 'f16-q5',
      question:
        'Pada arsitektur berlapis `Route → Controller → Service → Repository`, pernyataan mana yang paling tepat menjaga batas tanggung jawab?',
      options: [
        'Controller menjalankan `pool.query` langsung agar jumlah file backend tetap dua',
        'Service memuat aturan bisnis murni tanpa menyentuh `req`/`res` maupun string SQL',
        'Repository mengirim status HTTP `404` memakai `res.status(404).json(...)`',
        'Route menyimpan seluruh logika validasi harga, diskon, dan transaksi checkout',
      ],
      correctIndex: 1,
      explanation:
        'Service hanya berisi logika bisnis murni dan bergantung pada kontrak interface Repository, sehingga terbebas dari Express maupun driver database.',
    },
    {
      id: 'f16-q6',
      question:
        'Apa perbedaan paling tepat antara Vite proxy `/api` dan middleware CORS whitelist di Express?',
      options: [
        'Vite proxy menggantikan PostgreSQL di laptop, sedangkan CORS menyimpan konfigurasi file `.env`',
        'Keduanya hanya bekerja di production build setelah perintah `npm run build` selesai dijalankan',
        'Vite proxy berjalan di dev (same-origin); CORS whitelist mengatur izin lintas origin',
        'CORS dipakai untuk alat terminal `curl`, sedangkan Vite proxy memblokir Thunder Client di laptop',
      ],
      correctIndex: 2,
      explanation:
        'Vite proxy meneruskan /api dari :5173 ke :4000 saat development sehingga browser melihat satu origin. Saat frontend dan API beda origin di produksi, CORS whitelist di Express yang memberi izin ke browser.',
    },
    {
      id: 'f16-q7',
      question:
        'Mengapa menulis `VITE_DATABASE_URL="postgresql://tokokarsa:rahasia@localhost:5432/tokokarsa_dev"` di `client/.env` sangat berbahaya?',
      options: [
        'Semua variabel berawalan `VITE_` disalin ke JS publik sehingga password DB bocor',
        'Vite otomatis menolak menjalankan `npm.cmd run dev` bila ada huruf garis bawah',
        'PostgreSQL langsung mengganti port 5432 menjadi port acak di komputer Windows',
        'Browser akan menghapus isi tabel `products` setiap kali halaman kasir di-refresh',
      ],
      correctIndex: 0,
      explanation:
        'Awalan VITE_ berarti variabel sengaja diekspos ke bundle browser yang dapat dibaca siapa saja di DevTools. Rahasia database wajib hanya disimpan di server/.env.',
    },
    {
      id: 'f16-q8',
      question:
        'Saat memanggil `fetch("/api/v1/products", { method: "POST", ... })` dan server membalas `409 Conflict`, perilaku `fetch` yang benar adalah...',
      options: [
        'Langsung melompat ke blok `catch` sehingga kita tidak perlu mengecek properti `res.ok`',
        'Otomatis mengulang request POST sebanyak tiga kali sampai server membalas status 201',
        'Mengembalikan array kosong `[]` tanpa memberi tahu status error dari backend Express',
        'Tetap resolve (`res.ok === false`), jadi kode wajib memeriksa `!res.ok` manual',
      ],
      correctIndex: 3,
      explanation:
        'fetch() hanya menolak Promise saat jaringan putus atau dibatalkan. Status HTTP 4xx/5xx tetap resolve dengan res.ok === false, sehingga helper API wajib melempar ApiClientError secara eksplisit.',
    },
    {
      id: 'f16-q9',
      question:
        'Mengapa kita menggabungkan `useSearchParams` (reset `page=1` saat filter berubah) dan `AbortController` pada fitur search end-to-end?',
      options: [
        'Agar query SQL tidak lagi membutuhkan filter `deleted_at IS NULL` di tabel PostgreSQL',
        'Agar filter tersimpan di URL serta respons lama tidak menimpa hasil ketikan baru',
        'Agar browser bisa menjalankan `ORDER BY` langsung tanpa melewati server Express lokal',
        'Agar setiap ketikan huruf langsung memicu reload penuh seluruh dokumen HTML halaman ini',
      ],
      correctIndex: 1,
      explanation:
        'useSearchParams menyinkronkan filter ke URL (plus reset page=1 agar tidak keluar halaman), sementara AbortController membatalkan request lama untuk mencegah race condition.',
    },
    {
      id: 'f16-q10',
      question:
        'Perubahan API TokoKarsa mana yang tergolong *breaking change* sehingga wajib dirilis pada versi `/api/v2` (bukan langsung di `/api/v1`)?',
      options: [
        'Menambahkan endpoint baru `GET /api/v1/categories` untuk dropdown filter UI',
        'Menambahkan properti opsional `imageUrl?: string` pada respons JSON `Product`',
        'Mengganti nama field respons `price` menjadi `priceIdr` dan mengubah `stock` ke string',
        'Memperbaiki teks deskripsi ringkasan endpoint pada dokumen OpenAPI 3.1 `/api/docs`',
      ],
      correctIndex: 2,
      explanation:
        'Mengganti nama field atau mengubah tipe data merusak kode klien lama yang masih mengharapkan `price` dan `stock: number`, sehingga wajib pindah ke `/api/v2`.',
    },
  ],
};
