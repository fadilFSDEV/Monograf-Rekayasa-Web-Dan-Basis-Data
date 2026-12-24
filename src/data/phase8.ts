import type { RawPhaseModule } from '../types';

export const PHASE_8: RawPhaseModule = {
  id: 8,
  blockId: 'E',
  layer: 'Rekayasa Produksi · Git, Debugging, Testing & Deployment',
  title: 'Menuju Produksi: Git, Testing, Docker, CI/CD & Deploy',
  shortTitle: 'Testing, Docker & Deploy',
  subtitle:
    'Mengubah kode yang hanya berjalan di localhost menjadi layanan produksi yang tangguh: menguasai Git, metodologi debugging sistematis, unit & integration testing, kontainerisasi Docker, pipeline CI/CD GitHub Actions, hingga migrasi database zero-downtime.',
  estimatedMinutes: 150,
  posMilestone:
    'Rangkaian Pengujian Checkout TokoKarsa, Endpoint /api/health, Strategi Deploy & Rencana Migrasi Database Aman',
  objectives: [
    'Menguasai alur kerja Git harian (branch, diff, commit atomik, stash, revert) sebagai sabuk pengaman saat memakai AI.',
    'Menjalankan debugging end-to-end secara ilmiah (Network -> Console -> Structured Logs -> SQL) tanpa menebak-nebak.',
    'Menulis Unit Test logika domain dan Integration Test endpoint API untuk mencegah regresi diam-diam.',
    'Memahami proses build produksi, asset hashing/caching HTTP, dan topologi deploy modern (CDN + Node + Managed PostgreSQL).',
    'Merancang migrasi skema database zero-downtime (Expand-Migrate-Contract), backup otomatis, serta endpoint health check.'
  ],
  simulatorId: 'debug-deploy',
  simulatorTitle: 'Simulator Investigasi Bug End-to-End & Deploy Pipeline',
  simulatorSubtitle:
    'Lacak insiden nyata "Kasir gagal checkout 500" dari DevTools Network -> Log Server -> Error PostgreSQL hingga lulus verifikasi tes dan health check.',
  submodules: [
    {
      id: 'p8-m1',
      code: '8.1',
      title: 'Git Workflow Harian sebagai Sabuk Pengaman Kerja Bersama AI',
      summary:
        'Mengapa Git jauh lebih penting di era AI daripada sebelumnya: branch fitur terisolasi, membaca git diff sebelum commit, commit atomik, stash, dan penyelamatan dengan git revert.',
      estimatedMinutes: 23,
      paragraphs: [
        'Banyak pemula menganggap Git hanya sekadar tempat mengunggah kode ke GitHub. Padahal, di era AI coding, Git adalah SABUK PENGAMAN NOMOR SATU Anda! AI bisa sangat cepat mengubah 12 file sekaligus, dan kadang-kadang "perbaikan" AI di satu fitur secara diam-diam merusak 3 fitur lama yang kemarin sudah jalan sempurna. Tanpa Git commit kecil sebelum memberi prompt baru, Anda akan kehilangan titik kembali yang bersih.',
        'Aturan emas kerja profesional: JANGAN PERNAH mengedit langsung di branch main untuk eksperimen besar. Buat branch fitur terpisah (`git checkout -b feat/pos-discount`), lakukan perubahan kecil, lalu WAJIB jalankan `git status` dan `git diff` untuk membaca baris demi baris apa saja yang benar-benar berubah sebelum menjalankan `git commit`. Jika hasil eksperimen AI kacau total, cukup satu perintah `git checkout -- .` (atau `git reset --hard HEAD`) untuk kembali ke kondisi suci 5 menit lalu dalam 1 detik!',
        'Biasakan menulis Commit Atomik: satu commit mewakili satu perubahan logis yang utuh (misalnya `feat(orders): add idempotency key validation` atau `fix(stock): lock product rows with FOR UPDATE`). Jangan membuat satu commit raksasa berjudul `"update banyak"` berisi 45 file yang mustahil dilacak ketika muncul bug seminggu kemudian.',
        'Pahami juga perbedaan vital antara `git revert` vs `git reset --hard`: pada branch bersama (seperti `main` yang sudah di-push ke server), JANGAN gunakan `git reset --hard` + force push karena akan merusak riwayat tim. Gunakan `git revert <commit-hash>` yang menciptakan commit baru berisi kebalikan dari commit bermasalah secara aman dan tercatat di audit.'
      ],
      table: {
        caption: 'Perintah Git Harian yang Wajib Dikuasai Insinyur Web',
        headers: ['Perintah Git', 'Fungsi Nyata', 'Kapan Dipakai'],
        rows: [
          ['git checkout -b feat/nama', 'Membuat & pindah ke branch fitur baru', 'Sebelum memulai fitur baru atau sesi prompt AI besar'],
          ['git status & git diff', 'Melihat file berubah & bedah baris tambah/hapus', 'WAJIB sebelum setiap git add / git commit'],
          ['git commit -m "feat: ..."', 'Menyimpan titik simpan (checkpoint) permanen', 'Setiap 1 tugas kecil selesai dan terverifikasi'],
          ['git stash / git stash pop', 'Menyimpan sementara pekerjaan setengah jadi', 'Saat harus mendadak pindah branch untuk perbaikan darurat'],
          ['git revert <hash>', 'Membatalkan commit bermasalah tanpa menghapus sejarah', 'Rollback aman jika deploy produksi membawa bug']
        ]
      },
      dissectedCode: {
        title: 'Bedah Siklus Git Aman Sebelum & Sesudah Menerima Kode AI',
        language: 'bash',
        caption: 'Urutan 8 perintah yang menyelamatkan proyek Anda dari kerusakan tak terduga saat iterasi cepat.',
        lines: [
          {
            code: 'git status',
            syntaxFocus: 'Cek kebersihan workspace',
            explanation: 'Memastikan tidak ada perubahan lama yang belum tersimpan sebelum memulai eksperimen baru.',
            whyUsed: 'Mencegah perubahan fitur baru tercampur aduk dengan file eksperimen kemarin.'
          },
          {
            code: 'git checkout -b feat/pos-stock-lock',
            syntaxFocus: 'Isolasi Branch Fitur',
            explanation: 'Membuat cabang baru dari main sehingga branch main tetap selalu dalam keadaan stabil siap deploy.',
            whyUsed: 'Jika eksperimen gagal total, tinggal hapus branch tanpa menyentuh kode produksi.'
          },
          {
            code: '# ... Minta AI / tulis kode fitur penguncian stok di branch ini ...',
            syntaxFocus: 'Zona Eksperimen Terkendali',
            explanation: 'Seluruh modifikasi terjadi aman di dalam branch fitur.',
            whyUsed: 'Memberi kebebasan bereksperimen tanpa rasa takut menghancurkan proyek.'
          },
          {
            code: 'git diff --stat',
            syntaxFocus: 'Audit Daftar File Tersentuh',
            explanation: 'Menampilkan ringkasan file mana saja yang diubah dan berapa baris ditambah/dihapus.',
            whyUsed: 'Langsung ketahuan jika AI diam-diam menyentuh file keamanan atau package.json yang tidak diminta!'
          },
          {
            code: 'git diff server/services/checkout.ts',
            syntaxFocus: 'Review Baris demi Baris',
            explanation: 'Menampilkan tanda + (hijau) dan - (merah) untuk setiap baris perubahan pada file kritis.',
            whyUsed: 'Anda tetap menjadi arsitek yang memverifikasi setiap baris sebelum disahkan.'
          },
          {
            code: 'npm test\nnpm run build',
            syntaxFocus: 'Gerbang Verifikasi Otomatis (Per Baris Aman PowerShell)',
            explanation: 'Menjalankan seluruh tes otomatis lalu memastikan proyek dapat dikompilasi tanpa error TypeScript sebelum di-commit (ditulis dua baris tanpa "&&" agar jalan mulus di Windows PowerShell 5.1).',
            whyUsed: 'Menghindari commit kode rusak yang membuat rekan setim atau server deploy gagal.'
          },
          {
            code: 'git add server/services/checkout.ts tests/checkout.test.ts',
            syntaxFocus: 'Staging Selektif (Bukan git add . buta)',
            explanation: 'Memilih secara sadar hanya file yang memang milik fitur ini agar file sementara/.env tidak ikut terbawa.',
            whyUsed: 'Mencegah kebocoran rahasia atau file sampah masuk ke riwayat Git.'
          },
          {
            code: 'git commit -m "fix(pos): lock product rows with FOR UPDATE during checkout"',
            syntaxFocus: 'Conventional Commit Atomik',
            explanation: 'Menyimpan checkpoint dengan judul jelas: tipe(lingkup): penjelasan ringkas alasan perubahan.',
            whyUsed: 'Memudahkan pencarian riwayat bug 6 bulan kemudian lewat git log.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Menjalankan git add . tanpa memeriksa git status terlebih dahulu',
          mistake: 'File .env berisi password database atau file sementara raksasa ikut ter-commit ke repositori.',
          industryFix: 'Selalu cek git status dan pastikan .env serta node_modules tercatat di .gitignore.'
        }
      ]
    },
    {
      id: 'p8-m2',
      code: '8.2',
      title: 'Metodologi Debugging End-to-End (Tanpa Menebak-nebak)',
      summary:
        'Protokol investigasi insiden 4 langkah dari layar kasir hingga baris SQL PostgreSQL — cara insinyur senior menemukan akar masalah dalam 3 menit alih-alih 3 jam.',
      estimatedMinutes: 25,
      includeSimulator: true,
      paragraphs: [
        'Perbedaan paling nyata antara pemula dan insinyur berpengalaman terlihat saat aplikasi error. Pemula langsung panik menebak-nebak, mengubah kode acak, lalu menyalin pesan "error bang" ke AI tanpa bukti. Sebaliknya, insinyur senior memperlakukan bug layaknya detektif forensik: mereka mengisolasi DI LAPISAN MANA rantai data terputus menggunakan 4 pos pemeriksaan berurutan.',
        'Pos 1 — Reproduksi Konsisten & Tab Network DevTools: Sebelum menyentuh kode, temukan langkah pasti yang memicu bug. Buka tab Network di DevTools browser, klik tombol yang bermasalah, dan periksa 3 hal: (a) Apakah request benar-benar terkirim ke URL & Method yang tepat? (b) Bagaimana isi Request Payload yang dikirim browser? (c) Apa Status Code dan Response Body dari server? Jika statusnya 400, masalah ada di payload frontend atau validator. Jika 401/403, masalah di cookie/sesi/peran. Jika 500, masalah pasti ada di server backend atau database!',
        'Pos 2 — Console & React State (Khusus Bug Frontend): Jika Network mengembalikan 200 OK dengan data JSON yang benar tetapi layar kosong/salah angka, artinya backend sehat 100% dan bug murni ada di kode React/TypeScript (misalnya salah nama properti `res.data` vs `res.items`, atau mutasi state langsung).',
        'Pos 3 & 4 — Structured Server Logs & Query PostgreSQL Langsung: Untuk error 500, baca baris stack trace PERTAMA yang menunjuk file proyek Anda (bukan isi `node_modules`) dan kode error PostgreSQL (misalnya `23505` = pelanggaran UNIQUE, `23514` = pelanggaran CHECK stock >= 0, `23503` = Foreign Key tidak ditemukan, `40P01` = Deadlock). Jika Anda meneruskan pesan error yang terisolasi ini ke AI ("Error PG 23514 chk_stock_nonneg saat UPDATE di orderRepo.ts baris 48"), AI bisa membantu menyelesaikan dengan presisi 10x lebih tinggi!'
      ],
      table: {
        caption: 'Kamus Cepat Kode Error PostgreSQL & Status HTTP Saat Debugging',
        headers: ['Bukti / Kode Error', 'Lapisan Bermasalah', 'Makna & Langkah Pertama'],
        rows: [
          ['HTTP 400 Bad Request', 'Payload Frontend / Validator', 'Bandingkan Request Payload di Network tab dengan aturan validator backend'],
          ['HTTP 401 / 403', 'Cookie Sesi / Middleware RBAC', 'Cek apakah Cookie terkirim (credentials: "include") dan cek req.user.role'],
          ['PG 23505 (unique_violation)', 'Database Constraint', 'Mencoba INSERT SKU atau invoice_number yang sudah ada -> ubah jadi 409 Conflict'],
          ['PG 23514 (check_violation)', 'Database Constraint', 'Mencoba simpan qty <= 0 atau stock < 0 -> cek logika pengurangan stok'],
          ['PG 23503 (foreign_key_violation)', 'Relasi Database', 'ID produk/kasir yang dirujuk tidak ada di tabel induknya']
        ]
      },
      dissectedCode: {
        title: 'Bedah Penerjemahan Kode Error PostgreSQL ke Error Operasional yang Jelas',
        language: 'ts',
        caption: 'Mengubah kode error mentah database (23505, 23514) menjadi status HTTP 409/400 yang bermakna bagi kasir dan mudah didebug.',
        lines: [
          {
            code: 'export function mapPostgresError(err: unknown): AppError | null {',
            syntaxFocus: 'Mapper Error Database Terpusat',
            explanation: 'Fungsi pembantu yang memeriksa apakah error berasal dari driver pg PostgreSQL dan menerjemahkannya ke AppError.',
            whyUsed: 'Mencegah pelanggaran constraint bisnis (seperti SKU duplikat atau stok habis) bocor sebagai 500 Internal Server Error.'
          },
          {
            code: '  if (!err || typeof err !== "object" || !("code" in err)) return null;',
            syntaxFocus: 'Type Guard Properti "code"',
            explanation: 'Memastikan objek error memiliki properti .code standar milik protokol PostgreSQL (SQLSTATE 5 karakter).',
            whyUsed: 'Menghindari crash saat menangani error JavaScript biasa yang bukan dari PostgreSQL.'
          },
          {
            code: '  const pgCode = String((err as { code?: unknown }).code);',
            syntaxFocus: 'Kode SQLSTATE 5 Karakter',
            explanation: 'Membaca kode resmi PostgreSQL seperti "23505", "23514", atau "40P01".',
            whyUsed: 'Kode SQLSTATE jauh lebih stabil dan andal dibandingkan mencocokkan string pesan bahasa Inggris.'
          },
          {
            code: '  if (pgCode === "23505") return new AppError(409, "DUPLICATE_ENTRY", "Data dengan kode unik tersebut sudah terdaftar.");',
            syntaxFocus: '23505 -> 409 Conflict',
            explanation: 'Menangani tabrakan UNIQUE (misal SKU kembar atau Idempotency-Key ganda) secara elegan.',
            whyUsed: 'Frontend langsung mendapat pesan manusiawi dan kode 409 yang tepat.'
          },
          {
            code: '  if (pgCode === "23514") return new AppError(409, "CONSTRAINT_VIOLATION", "Operasi melanggar batas integritas data (misal stok tidak cukup).");',
            syntaxFocus: '23514 -> Pelanggaran CHECK',
            explanation: 'Menangkap benteng CHECK (stock >= 0) atau CHECK (qty > 0) dari PostgreSQL.',
            whyUsed: 'Bukti bahwa pertahanan level database dan backend bekerja selaras.'
          },
          {
            code: '  if (pgCode === "23503") return new AppError(400, "INVALID_REFERENCE", "Referensi data induk tidak ditemukan atau masih dipakai transaksi.");',
            syntaxFocus: '23503 -> Pelanggaran Foreign Key',
            explanation: 'Menangkap percobaan merujuk ID tak ada atau percobaan menghapus produk yang terikat ON DELETE RESTRICT.',
            whyUsed: 'Memberi penjelasan jelas mengapa produk yang sudah pernah terjual tidak boleh dihapus keras.'
          },
          {
            code: '  return null;',
            syntaxFocus: 'Error DB lain tetap jadi 500',
            explanation: 'Error tak terduga (misalnya koneksi DB mati 08006) dikembalikan null agar ditangani sebagai 500 dan dicatat di log.',
            whyUsed: 'Tetap melindungi detail infrastruktur dari pengguna publik.'
          },
          {
            code: '}',
            syntaxFocus: 'Penutup mapper',
            explanation: 'Mengakhiri fungsi pemetaan SQLSTATE PostgreSQL.',
            whyUsed: 'Dipanggil di dalam Centralized Error Handler sebelum fallback 500.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Mengubah 5 bagian kode sekaligus saat sedang mencari penyebab bug',
          mistake: 'Anda tidak lagi tahu perubahan mana yang memperbaiki atau malah memunculkan bug baru.',
          industryFix: 'Ubah 1 hipotesis pada satu waktu, verifikasi di Network/Log, baru lanjut.'
        }
      ]
    },
    {
      id: 'p8-m3',
      code: '8.3',
      title: 'Pengujian Otomatis: Unit Test Domain & Integration Test API',
      summary:
        'Mengapa klik manual di browser tidak cukup seiring aplikasi membesar, pola Arrange-Act-Assert, serta cara menguji kalkulasi uang dan skenario error kritis secara otomatis.',
      estimatedMinutes: 26,
      paragraphs: [
        'Saat TokoKarsa baru punya 2 tombol, menguji manual dengan klik-klik di browser terasa mudah. Tetapi setelah memiliki 25 fitur—diskon bertingkat, pajak PPN, retur stok, RBAC 3 peran, dan 15 endpoint API—mustahil Anda mengeklik semuanya setiap kali AI mengubah 1 file! Tanpa pengujian otomatis, memperbaiki fitur diskon hari ini sering diam-diam merusak perhitungan pajak kemarin (disebut Regression Bug).',
        'Dalam Piramida Pengujian yang pragmatis (tidak berlebihan, langsung berdampak tinggi), fokuskan energi pada dua lapisan utama: (1) Unit Test (super cepat, hitungan milidetik, tanpa database) — menguji fungsi bisnis murni seperti `calculateOrderTotals`, validasi qty negatif, pembulatan pajak, dan pengecekan izin Anti-IDOR; (2) Integration Test — menjalankan endpoint API sungguhan (misalnya POST /api/orders) dengan database tes untuk memastikan validasi, middleware RBAC, transaksi ACID, dan kode status HTTP 201/400/403/409 benar-benar bekerja padu.',
        'Setiap kasus pengujian yang jernih mengikuti struktur 3 bagian AAA (Arrange – Act – Assert): Arrange (siapkan data masukan dan skenario), Act (jalankan fungsi atau kirim request), dan Assert (verifikasi hasil keluaran persis sesuai harapan).',
        'Aturan emas menulis tes yang benar-benar berguna: JANGAN hanya mengetes "Happy Path" (semua serba benar). Tes yang paling menyelamatkan uang toko justru adalah Edge Cases & Sad Paths: keranjang kosong, qty = 0, qty = -5, stok sisa 1 dibeli 2, kasir mencoba mengakses laporan Owner (harus 403), dan input SKU mengandung tanda kutip SQL Injection.'
      ],
      dissectedCode: {
        title: 'Bedah Unit Test Kalkulasi Checkout & Edge Cases (Vitest / Jest)',
        language: 'ts',
        caption: 'Struktur Arrange-Act-Assert yang memverifikasi baik jalur sukses maupun jalur penolakan kritis.',
        lines: [
          {
            code: 'import { describe, expect, it } from "vitest";',
            syntaxFocus: 'Test Runner Modern (Vitest)',
            explanation: 'Mengimpor blok pengelompokan tes (describe), definisi kasus uji (it), dan fungsi asersi (expect).',
            whyUsed: 'Vitest terintegrasi mulus dengan Vite & TypeScript dan berjalan sangat cepat.'
          },
          {
            code: 'import { calculateCheckout } from "../server/services/checkoutMath";',
            syntaxFocus: 'Menguji fungsi domain murni',
            explanation: 'Mengimpor fungsi bisnis terisolasi (berkat arsitektur berlapis di Fase 4) tanpa perlu menyalakan Express.',
            whyUsed: 'Satu buah tes berjalan dalam < 1 milidetik sehingga bisa dijalankan setiap kali menyimpan file.'
          },
          {
            code: 'describe("calculateCheckout — Aturan Bisnis Kasir TokoKarsa", () => {',
            syntaxFocus: 'Suite Pengelompokan Tes',
            explanation: 'Mengelompokkan seluruh skenario yang menguji fungsi perhitungan checkout.',
            whyUsed: 'Membuat laporan terminal hasil tes terbaca seperti dokumentasi spesifikasi bisnis.'
          },
          {
            code: '  it("menghitung subtotal & pajak 11% dengan harga resmi katalog", () => {',
            syntaxFocus: 'Kasus Happy Path',
            explanation: 'Mendeskripsikan perilaku normal yang diharapkan dalam kalimat yang jelas.',
            whyUsed: 'Jika suatu saat rumus pajak tak sengaja rusak oleh perubahan kode AI, tes ini langsung menyala merah.'
          },
          {
            code: '    // ARRANGE: Siapkan katalog resmi & isi keranjang',
            syntaxFocus: 'Tahap Arrange',
            explanation: 'Menyiapkan data input deterministik yang tidak bergantung pada waktu sekarang atau data acak.',
            whyUsed: 'Menghindari Flaky Test (tes yang kadang lulus, kadang gagal tanpa alasan).'
          },
          {
            code: '    const catalog = [{ sku: "KOPI-01", price: 20000, stock: 5 }];',
            syntaxFocus: 'Data master katalog terkontrol',
            explanation: 'Menyediakan harga resmi Rp20.000 dan stok 5 untuk pengujian.',
            whyUsed: 'Isolasi penuh dari kondisi database luar.'
          },
          {
            code: '    // ACT: Jalankan fungsi yang diuji',
            syntaxFocus: 'Tahap Act',
            explanation: 'Mengeksekusi perhitungan untuk pembelian 2 bungkus kopi.',
            whyUsed: 'Satu aksi spesifik per kasus tes agar jelas apa yang diuji.'
          },
          {
            code: '    const result = calculateCheckout([{ sku: "KOPI-01", qty: 2 }], catalog);',
            syntaxFocus: 'Pemanggilan fungsi domain',
            explanation: 'Menghasilkan objek subtotal, tax, dan grandTotal.',
            whyUsed: 'Input hanya SKU dan qty sesuai prinsip Trust Boundary.'
          },
          {
            code: '    // ASSERT: Verifikasi keluaran eksak',
            syntaxFocus: 'Tahap Assert',
            explanation: 'Memastikan angka rupiah cocok 100%: subtotal 40.000, PPN 11% = 4.400, total = 44.400.',
            whyUsed: 'Mendeteksi kesalahan pembulatan sekecil Rp1 sekalipun.'
          },
          {
            code: '    expect(result).toEqual({ subtotal: 40000, tax: 4400, grandTotal: 44400 });',
            syntaxFocus: 'expect(...).toEqual(...)',
            explanation: 'Membandingkan seluruh properti objek hasil secara mendalam (deep equality).',
            whyUsed: 'Langsung mengonfirmasi seluruh komponen angka sekaligus.'
          },
          {
            code: '  });',
            syntaxFocus: 'Penutup kasus Happy Path',
            explanation: 'Satu perilaku normal terverifikasi.',
            whyUsed: 'Sekarang wajib menguji skenario kegagalan (Sad Path).'
          },
          {
            code: '  it("menolak transaksi jika kuantitas melebihi stok tersedia", () => {',
            syntaxFocus: 'Kasus Edge Case / Sad Path',
            explanation: 'Memastikan sistem secara tegas melempar error saat stok 1 diminta beli 3.',
            whyUsed: 'Melindungi aturan bisnis paling kritis terhadap overselling.'
          },
          {
            code: '    const catalog = [{ sku: "KOPI-01", price: 20000, stock: 1 }];',
            syntaxFocus: 'Kondisi batas stok = 1',
            explanation: 'Mensimulasikan barang hampir habis.',
            whyUsed: 'Bug paling sering bersembunyi di nilai batas (0, 1, negatif).'
          },
          {
            code: '    expect(() => calculateCheckout([{ sku: "KOPI-01", qty: 3 }], catalog)).toThrow(/stok/i);',
            syntaxFocus: 'expect(() => ...).toThrow()',
            explanation: 'Membungkus pemanggilan di dalam arrow function agar Vitest dapat menangkap dan memverifikasi error yang dilempar.',
            whyUsed: 'Jika fungsi lupa melempar error, tes ini GAGAL dan langsung memperingatkan developer.'
          },
          {
            code: '  });',
            syntaxFocus: 'Penutup kasus Sad Path',
            explanation: 'Menyelesaikan pengujian skenario stok kurang.',
            whyUsed: 'Tambahkan pula tes untuk qty <= 0 dan keranjang kosong.'
          },
          {
            code: '});',
            syntaxFocus: 'Penutup describe suite',
            explanation: 'Seluruh suite dijalankan otomatis di CI sebelum kode boleh di-deploy ke produksi.',
            whyUsed: 'Memberi rasa tenang setiap kali melakukan refactor besar.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Hanya mengetes jalur sukses dan tidak pernah menguji error/edge case',
          mistake: 'Semua tes hijau, tetapi di produksi aplikasi jebol begitu ada user mengirim keranjang kosong atau qty -1.',
          industryFix: 'Untuk setiap fungsi kritis, tulis minimal 1 tes Happy Path + 2 tes Edge Case / penolakan error.'
        }
      ]
    },
    {
      id: 'p8-m4',
      code: '8.4',
      title: 'Build Produksi, Bundling, Caching HTTP & Optimasi Aset',
      summary:
        'Apa yang sebenarnya dilakukan perintah npm run build (TypeScript stripping, Tree-Shaking, Minification, Content Hashing), serta cara mengatur Cache-Control tanpa membuat user terjebak versi lama.',
      estimatedMinutes: 22,
      paragraphs: [
        'Di mode pengembangan (`npm run dev`), Vite menyajikan puluhan file TypeScript secara mentah agar perubahan terlihat cepat. Namun di server produksi, browser TIDAK mengerti TypeScript/JSX dan sangat lambat jika harus mengunduh 150 file kecil terpisah. Di sinilah perintah `npm run build` bekerja: ia menjalankan 4 transformasi krusial — (1) Transpiling mengubah TS/JSX ke JavaScript standar, (2) Bundling menggabungkan modul-modul menjadi beberapa paket efisien, (3) Tree-Shaking membuang fungsi dari library yang tidak pernah Anda impor, dan (4) Minification memperkecil ukuran file hingga 70%+ dengan menghapus spasi serta menyingkat nama variabel lokal.',
        'Perhatikan nama file di folder `dist/assets/` setelah build: `index-8f3a9c21.js` dan `index-4b1d7e09.css`. Kode acak 8 karakter tersebut adalah Content Hash (sidik jari isi file). Selama isi kode tidak berubah, hash-nya tetap sama; begitu Anda mengubah 1 huruf saja, hash berubah menjadi nama file baru. Mekanisme jenius ini memungkinkan strategi Caching HTTP terbaik di dunia web!',
        'Aturan Caching Produksi: Untuk file aset ber-hash di `/assets/*`, pasang header `Cache-Control: public, max-age=31536000, immutable` (simpan di cache browser selama 1 tahun penuh sehingga kunjungan kedua memuat seketika 0ms!). SEBALIKNYA, untuk file `index.html`, WAJIB pasang `Cache-Control: no-cache` agar setiap kali Anda merilis versi baru TokoKarsa, browser selalu mengambil `index.html` segar yang menunjuk ke nama file JS hash terbaru—pengguna tidak akan pernah terjebak versi lama!',
        'Selain itu, aktifkan kompresi Gzip/Brotli di Reverse Proxy atau CDN serta lakukan Code Splitting (lazy loading halaman berat seperti halaman Grafik Laporan dengan `React.lazy`) agar layar Kasir utama memuat super cepat pada komputer kasir berspesifikasi rendah.'
      ],
      dissectedCode: {
        title: 'Bedah Penyajian Build Produksi & Header Cache-Control yang Tepat di Express',
        language: 'ts',
        caption: 'Menyajikan SPA React + API Express dalam satu server produksi dengan strategi caching tanpa bug versi basi.',
        lines: [
          {
            code: 'import path from "node:path";',
            syntaxFocus: 'Modul path lintas-OS',
            explanation: 'Menggabungkan jalur direktori secara aman di Linux (/) maupun Windows (\\).',
            whyUsed: 'Menghindari bug jalur file gagal ditemukan saat pindah dari laptop Windows ke server cloud Linux.'
          },
          {
            code: 'const distDir = path.resolve(process.cwd(), "dist");',
            syntaxFocus: 'Direktori hasil npm run build',
            explanation: 'Menunjuk secara absolut ke folder keluaran Vite berisi index.html dan folder assets/.',
            whyUsed: 'Memastikan server tetap menemukan aset statis dari direktori kerja mana pun ia dijalankan.'
          },
          {
            code: 'app.use("/assets", express.static(path.join(distDir, "assets"), {',
            syntaxFocus: 'Penyajian aset statis ber-hash',
            explanation: 'Melayani file JS/CSS hasil build yang namanya sudah mengandung content hash unik.',
            whyUsed: 'Aset statis tidak perlu masuk ke logika rute API atau database.'
          },
          {
            code: '  maxAge: "1y", immutable: true,',
            syntaxFocus: 'Cache Agresif 1 Tahun (Immutable)',
            explanation: 'Mengirim header Cache-Control: public, max-age=31536000, immutable agar browser menyimpan aset permanen.',
            whyUsed: 'Kunjungan ulang kasir nyaris instan tanpa mengunduh ulang bundle React.'
          },
          {
            code: '}));',
            syntaxFocus: 'Penutup static assets',
            explanation: 'Mengakhiri konfigurasi folder /assets.',
            whyUsed: 'Selanjutnya kita tangani index.html dengan kebijakan cache berlawanan.'
          },
          {
            code: 'app.get("*", (req, res, next) => {',
            syntaxFocus: 'SPA Fallback Route',
            explanation: 'Menangkap seluruh navigasi halaman frontend (seperti /pos, /inventory) agar tidak 404 saat di-refresh browser.',
            whyUsed: 'Client-side router React membutuhkan index.html pada semua URL non-API.'
          },
          {
            code: '  if (req.path.startsWith("/api/")) return next();',
            syntaxFocus: 'Jangan tangkap rute /api/*',
            explanation: 'Membiarkan endpoint API yang salah ketik tetap jatuh ke handler 404 JSON, BUKAN mengembalikan halaman HTML!',
            whyUsed: 'Mencegah bug membingungkan di mana fetch("/api/typo") mendapat HTML 200 lalu crash saat res.json().'
          },
          {
            code: '  res.setHeader("Cache-Control", "no-cache");',
            syntaxFocus: 'Cache-Control: no-cache untuk index.html',
            explanation: 'Memaksa browser selalu memvalidasi versi terbaru index.html ke server sebelum merender.',
            whyUsed: 'Begitu deploy versi baru selesai, semua kasir otomatis langsung mendapat versi terbaru!'
          },
          {
            code: '  return res.sendFile(path.join(distDir, "index.html"));',
            syntaxFocus: 'Kirim entry point SPA',
            explanation: 'Mengirimkan file HTML utama yang memuat skrip JS dengan hash rilis terkini.',
            whyUsed: 'Menyempurnakan integrasi full-stack produksi.'
          },
          {
            code: '});',
            syntaxFocus: 'Penutup SPA fallback',
            explanation: 'Dipasang setelah semua rute /api/* dan sebelum error handler.',
            whyUsed: 'Arsitektur serving produksi standar industri.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Memberi Cache-Control 1 tahun pada index.html',
          mistake: 'Setelah Anda merilis perbaikan bug penting, browser kasir tetap menampilkan versi rusak dari minggu lalu sampai mereka menekan Hard Refresh!',
          industryFix: 'Cache 1 tahun HANYA untuk file ber-hash di /assets/*; selalu setel no-cache pada index.html.'
        }
      ]
    },
    {
      id: 'p8-m5',
      code: '8.5',
      title: 'Docker Multi-Stage, CI/CD GitHub Actions, Topologi Deploy & Health Check',
      summary:
        'Membungkus aplikasi dengan Dockerfile multi-stage yang ringan, mengotomasi pemeriksaan kode lewat GitHub Actions CI/CD, serta menyiapkan /api/health dan Graceful Shutdown di produksi.',
      estimatedMinutes: 30,
      paragraphs: [
        'Agar aplikasi tidak pernah mengalami sindrom "di laptop saya jalan, tapi di server gagal", industri membungkus aplikasi menggunakan Docker. Dengan Multi-Stage Dockerfile, tahap pertama (builder) memasang seluruh devDependencies untuk mengompilasi TypeScript dan Vite, sedangkan tahap kedua (runner) hanya menyalin hasil kompilasi bersih (`dist/`) dan menjalankan proses sebagai user non-root (`USER node`) sehingga ukuran image ramping dan permukaan serangan keamanan sangat kecil.',
        'Sebelum image Docker di-deploy, setiap git push atau Pull Request wajib melewati gerbang penjaga otomatis bernama CI/CD (Continuous Integration / Continuous Deployment) seperti GitHub Actions (.github/workflows/ci.yml). Pipeline CI menyalakan kontainer PostgreSQL uji sementara, menjalankan `npm ci` (instalasi deterministik sesuai package-lock.json), `npm run typecheck`, `npm test`, dan `npm run build`. Jika satu saja tes gagal, tombol Merge/Deploy otomatis terkunci sehingga kode rusak tidak pernah bocor ke server kasir!',
        'Ketika aplikasi hidup di domain produksi (`https://kasir.tokokarsa.id`), empat komponen bekerja sama: DNS -> Reverse Proxy HTTPS (Cloudflare/Nginx/Load Balancer) -> Kontainer Node.js -> Managed PostgreSQL terpisah. Pastikan layanan menyediakan endpoint Health Check (`GET /api/health` yang menjalankan `SELECT 1`) serta menangani sinyal `SIGTERM` (Graceful Shutdown) agar saat terjadi rolling deploy, server menunggu transaksi kasir aktif selesai dulu sebelum menutup `pool.end()`.'
      ],
      table: {
        caption: 'Pipa Rilis & Topologi Produksi TokoKarsa POS',
        headers: ['Komponen', 'Peran di Produksi', 'Catatan Kritis'],
        rows: [
          ['GitHub Actions CI', 'Otomatis jalankan npm ci, typecheck, test, build di tiap PR', 'Gunakan npm ci (bukan npm install) agar versi lockfile eksak'],
          ['Multi-Stage Dockerfile', 'Memisahkan tahap build TS/Vite dari image runtime ramping', 'Jalankan dengan USER node (jangan root) & sertakan .dockerignore'],
          ['DNS + Reverse Proxy (HTTPS)', 'Menerima trafik port 443, TLS otomatis, meneruskan ke kontainer', 'Aktifkan app.set("trust proxy", 1) di Express'],
          ['GET /api/health + SIGTERM', 'Readiness check Load Balancer & penutupan koneksi halus', 'SELECT 1 -> 200/503; server.close() + pool.end() saat redeploy']
        ]
      },
      dissectedCode: {
        title: 'Bedah Endpoint /api/health & Graceful Shutdown (SIGTERM) Produksi',
        language: 'ts',
        caption: 'Dua mekanisme krusial agar proses redeploy tidak pernah memutus transaksi kasir yang sedang berlangsung.',
        lines: [
          {
            code: 'app.get("/api/health", async (_req, res) => {',
            syntaxFocus: 'Endpoint Health Check (Readiness)',
            explanation: 'Dipanggil secara berkala oleh load balancer / orchestrator untuk memantau kesehatan layanan.',
            whyUsed: 'Jika versi deploy baru salah DATABASE_URL, load balancer menahan trafik agar tetap di versi lama yang sehat.'
          },
          {
            code: '  try {',
            syntaxFocus: 'Uji koneksi database nyata',
            explanation: 'Memastikan bukan hanya proses Node.js yang hidup, tetapi saluran ke PostgreSQL juga aktif.',
            whyUsed: 'Mendeteksi gangguan database seketika dalam hitungan detik.'
          },
          {
            code: '    await pool.query("SELECT 1");',
            syntaxFocus: 'Query ping teringan PostgreSQL',
            explanation: 'Menjalankan ekspresi konstan tanpa menyentuh tabel mana pun (< 1ms).',
            whyUsed: 'Tidak membebani CPU database walaupun dipanggil setiap 10 detik.'
          },
          {
            code: '    return res.status(200).json({ status: "ok", db: "connected", uptimeSec: Math.round(process.uptime()) });',
            syntaxFocus: '200 OK — Siap Menerima Trafik',
            explanation: 'Memberi sinyal hijau bagi load balancer dan tim operasional.',
            whyUsed: 'Jangan bocorkan versi OS atau kredensial pada respons publik /api/health.'
          },
          {
            code: '  } catch {',
            syntaxFocus: 'Tangkap kegagalan koneksi DB',
            explanation: 'Jika PostgreSQL tak terjangkau, jangan biarkan endpoint ini menjawab 200 OK.',
            whyUsed: 'Memberi tahu platform cloud untuk memicu alarm atau restart otomatis.'
          },
          {
            code: '    return res.status(503).json({ status: "degraded", db: "disconnected" });',
            syntaxFocus: 'HTTP 503 Service Unavailable',
            explanation: 'Kode status resmi bahwa layanan sedang tidak siap melayani permintaan.',
            whyUsed: 'Load balancer otomatis berhenti mengirim request baru ke instance yang bermasalah.'
          },
          {
            code: '  }',
            syntaxFocus: 'Akhir blok health check',
            explanation: 'Menutup try-catch pemeriksaan kesehatan.',
            whyUsed: 'Sekarang perhatikan pola penutupan tertib server di bawah ini.'
          },
          {
            code: '});',
            syntaxFocus: 'Penutup rute /api/health',
            explanation: 'Endpoint monitoring siap dipakai.',
            whyUsed: 'Wajib ada di setiap layanan web profesional.'
          },
          {
            code: 'function shutdown(signal: string) {',
            syntaxFocus: 'Graceful Shutdown Handler',
            explanation: 'Menutup server HTTP dan pool database secara halus saat menerima sinyal berhenti dari sistem operasi.',
            whyUsed: 'Mencegah transaksi kasir terpotong di tengah jalan saat proses deploy update baru.'
          },
          {
            code: '  console.log(JSON.stringify({ event: "SHUTDOWN_START", signal }));',
            syntaxFocus: 'Log terstruktur penutupan',
            explanation: 'Mencatat alasan penutupan server (SIGTERM dari deploy vs SIGINT dari Ctrl+C).',
            whyUsed: 'Membedakan restart normal karena deploy vs crash tak terduga.'
          },
          {
            code: '  server.close(async () => { await pool.end(); process.exit(0); });',
            syntaxFocus: 'server.close() + pool.end()',
            explanation: 'Menunggu seluruh request HTTP yang sedang berjalan selesai dulu, baru menutup koneksi PostgreSQL lalu keluar.',
            whyUsed: 'Menjamin tidak ada koneksi database menggantung (connection leak) saat rolling deployment.'
          },
          {
            code: '}',
            syntaxFocus: 'Penutup shutdown',
            explanation: 'Didaftarkan pada process.on("SIGTERM", ...) dan process.on("SIGINT", ...).',
            whyUsed: 'Standar emas aplikasi Node.js di Cloud Run, Kubernetes, Railway, maupun VPS.'
          },
          {
            code: 'process.on("SIGTERM", () => shutdown("SIGTERM"));',
            syntaxFocus: 'Listener Sinyal SIGTERM Cloud',
            explanation: 'Menangkap sinyal penghentian lembut yang dikirim oleh Docker/Cloud sebelum mematikan kontainer.',
            whyUsed: 'Memberikan waktu bagi transaksi aktif untuk menyelesaikan COMMIT dengan aman.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Menyimpan gambar struk/upload di folder lokal disk kontainer',
          mistake: 'Pada platform cloud/PaaS modern, filesystem kontainer bersifat sementara (ephemeral): setiap kali redeploy, semua file yang disimpan di disk lokal terhapus bersih!',
          industryFix: 'Simpan data terstruktur di Managed PostgreSQL dan file/gambar biner di Object Storage (S3 / Cloud Storage / R2).'
        }
      ]
    },
    {
      id: 'p8-m6',
      code: '8.6',
      title: 'Migrasi Database Zero-Downtime, Backup Otomatis & Observabilitas',
      summary:
        'Cara mengubah struktur tabel PostgreSQL yang sudah berisi data pelanggan tanpa mematikan toko (pola Expand-Migrate-Contract), serta aturan emas backup yang wajib diuji pulih.',
      estimatedMinutes: 28,
      paragraphs: [
        'Mengubah struktur tabel saat aplikasi masih kosong di laptop sangat mudah: tinggal `DROP TABLE` lalu buat ulang. Namun di produksi saat TokoKarsa sudah menyimpan 200.000 struk penjualan, satu perintah migrasi yang ceroboh (seperti langsung `ALTER TABLE products RENAME COLUMN price TO sell_price` atau `DROP COLUMN`) akan seketika membuat aplikasi yang sedang berjalan meledak 500 di depan kasir!',
        'Semua perubahan skema database WAJIB tercatat sebagai file migrasi bernomor urut di Git (`001_init.sql`, `002_add_barcode.sql`, `003_add_indexes.sql`) yang dijalankan otomatis oleh migration tool—JANGAN mengklik ubah kolom manual di GUI produksi tanpa catatan migrasi!',
        'Untuk perubahan besar tanpa menghentikan toko (Zero-Downtime), gunakan pola industri Expand – Migrate – Contract dalam 3 rilis terpisah: (1) EXPAND: tambahkan kolom baru yang nullable terlebih dahulu (`ADD COLUMN sell_price INTEGER`), lalu deploy kode aplikasi yang menulis ke kolom lama DAN baru; (2) MIGRATE (Backfill): salin data lama ke kolom baru secara bertahap per batch kecil (misal 1.000 baris per batch agar tidak mengunci tabel), lalu deploy aplikasi yang membaca dari kolom baru; (3) CONTRACT: setelah yakin stabil dan tidak ada kode lama yang memakai kolom lama, barulah hapus kolom lama di rilis berikutnya. Selain itu, saat menambah index pada tabel produksi besar di PostgreSQL, gunakan `CREATE INDEX CONCURRENTLY` agar tidak memblokir kasir yang sedang melakukan INSERT/UPDATE!',
        'Terakhir, ingat pepatah pahit rekayasa infrastruktur: "Backup yang belum pernah diuji restore sama saja dengan TIDAK PUNYA BACKUP." Aktifkan backup harian otomatis + Point-in-Time Recovery (PITR) pada Managed PostgreSQL, dan jadwalkan uji pemulihan berkala ke database staging. Lengkapi dengan Observabilitas dasar: alert otomatis saat rasio error 5xx melonjak atau waktu respons p95 melambat.'
      ],
      dissectedCode: {
        title: 'Bedah Migrasi Zero-Downtime (Expand-Migrate-Contract & CONCURRENTLY)',
        language: 'sql',
        caption: 'Cara profesional memodifikasi tabel produksi yang sedang aktif melayani ratusan transaksi per menit.',
        lines: [
          {
            code: '-- FASE 1 (EXPAND): Tambah kolom baru secara aman tanpa memutus versi aplikasi lama',
            syntaxFocus: 'Backward-Compatible DDL',
            explanation: 'Menambahkan kolom baru dengan DEFAULT atau NULL agar aplikasi versi lama yang belum tahu kolom ini tetap berjalan normal.',
            whyUsed: 'Pada PostgreSQL 11+, ADD COLUMN ... DEFAULT konstanta berjalan instan (metadata-only) tanpa menulis ulang seluruh tabel!'
          },
          {
            code: 'ALTER TABLE products ADD COLUMN IF NOT EXISTS min_stock_alert INTEGER NOT NULL DEFAULT 5 CHECK (min_stock_alert >= 0);',
            syntaxFocus: 'ADD COLUMN IF NOT EXISTS + DEFAULT',
            explanation: 'Idempoten (aman dijalankan ulang) dan langsung memberi batas peringatan stok menipis default 5 untuk seluruh produk.',
            whyUsed: 'Tidak menyebabkan downtime ataupun error pada query INSERT lama.'
          },
          {
            code: '-- Menambah Index di produksi tanpa mengunci transaksi kasir:',
            syntaxFocus: 'CREATE INDEX CONCURRENTLY',
            explanation: 'Membangun B-Tree Index di latar belakang sementara kasir tetap bebas melakukan INSERT/UPDATE pada tabel orders.',
            whyUsed: 'CREATE INDEX biasa menahan table write lock yang bisa membekukan seluruh kasir selama beberapa menit pada tabel jutaan baris!'
          },
          {
            code: 'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_orders_invoice_number ON orders (invoice_number);',
            syntaxFocus: 'CONCURRENTLY IF NOT EXISTS',
            explanation: 'Membuat index pencarian nomor struk secara aman di jam operasional toko (catatan: harus dijalankan di luar blok BEGIN).',
            whyUsed: 'Menghindari insiden downtime tak terduga saat optimasi performa di produksi.'
          },
          {
            code: '-- FASE 2 (MIGRATE): Backfill data historis secara bertahap (hindari UPDATE 1 juta baris sekaligus!)',
            syntaxFocus: 'Batched Backfill Anti-Lock',
            explanation: 'Memperbarui baris lama dalam potongan kecil (misalnya 1.000 baris per eksekusi) agar tidak memicu table bloat & lock panjang.',
            whyUsed: 'Menjaga performa database tetap stabil untuk pelanggan aktif selama migrasi.'
          },
          {
            code: 'UPDATE products SET min_stock_alert = 10 WHERE id IN (SELECT id FROM products WHERE min_stock_alert = 5 AND category_id = 1 LIMIT 1000);',
            syntaxFocus: 'LIMIT 1000 per batch',
            explanation: 'Membatasi jumlah baris yang dikunci pada setiap iterasi migrasi data.',
            whyUsed: 'Pola standar migrasi data berskala besar di PostgreSQL.'
          },
          {
            code: '-- FASE 3 (CONTRACT): Hapus kolom lama HANYA SETELAH seluruh server sudah memakai kolom baru',
            syntaxFocus: 'Penghapusan Terakhir yang Aman',
            explanation: 'Memastikan tidak ada satu pun query aktif yang masih merujuk kolom lama sebelum dihapus permanen.',
            whyUsed: 'Menjamin nol error 500 selama masa transisi rolling deployment.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Menjalankan ALTER TABLE ... RENAME COLUMN langsung pada produksi aktif',
          mistake: 'Begitu kolom berganti nama, semua instance server yang masih menjalankan kode versi lama langsung gagal query 500 seketika!',
          industryFix: 'Gunakan pola 3 tahap Expand -> Migrate -> Contract dan simpan setiap langkah sebagai file migrasi bernomor di Git.'
        }
      ]
    }
  ],
  challenge: {
    title: 'Lengkapi Unit Test Checkout & Endpoint /api/health Produksi TokoKarsa',
    fileName: 'checkout.test.ts',
    language: 'ts',
    context:
      'Lengkapi 5 bagian kosong pada rangkaian pengujian Vitest dan konfigurasi health check produksi berikut agar seluruh regresi bisnis dan kesiapan server terverifikasi otomatis.',
    lines: [
      {
        lineNumber: 1,
        parts: [
          { type: 'text', value: 'it("menolak qty negatif atau nol", () => {' }
        ]
      },
      {
        lineNumber: 2,
        parts: [
          { type: 'text', value: '  ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: '(() => validateQty(-2)).' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: '();' }
        ]
      },
      {
        lineNumber: 3,
        parts: [{ type: 'text', value: '});' }]
      },
      {
        lineNumber: 4,
        parts: [
          { type: 'text', value: '// Health check produksi memverifikasi PostgreSQL:' }
        ]
      },
      {
        lineNumber: 5,
        parts: [
          { type: 'text', value: 'app.get("/api/' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: '", async (_req, res) => {' }
        ]
      },
      {
        lineNumber: 6,
        parts: [
          { type: 'text', value: '  try { await pool.query("SELECT 1"); return res.status(200).json({ status: "ok" }); }' }
        ]
      },
      {
        lineNumber: 7,
        parts: [
          { type: 'text', value: '  catch { return res.status(' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: ').json({ status: "degraded" }); }' }
        ]
      },
      {
        lineNumber: 8,
        parts: [{ type: 'text', value: '});' }]
      },
      {
        lineNumber: 9,
        parts: [
          { type: 'text', value: '// Index produksi tanpa memblokir transaksi kasir:' }
        ]
      },
      {
        lineNumber: 10,
        parts: [
          { type: 'text', value: 'CREATE INDEX ' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: ' idx_orders_created ON orders (created_at DESC);' }
        ]
      }
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'fungsi uji',
        acceptedAnswers: ['expect'],
        hint: 'Fungsi asersi utama pada Vitest/Jest untuk memeriksa nilai atau error.',
        widthCh: 9
      },
      b2: {
        id: 'b2',
        placeholder: 'matcher error',
        acceptedAnswers: ['tothrow', 'toThrow'],
        hint: 'Matcher Vitest/Jest untuk memastikan fungsi melempar pengecualian (exception).',
        widthCh: 11
      },
      b3: {
        id: 'b3',
        placeholder: 'path',
        acceptedAnswers: ['health'],
        hint: 'Nama standar endpoint pemeriksaan kesiapan layanan untuk Load Balancer.',
        widthCh: 9
      },
      b4: {
        id: 'b4',
        placeholder: 'kode',
        acceptedAnswers: ['503'],
        hint: 'Kode status HTTP saat database terputus / layanan tidak siap (Service Unavailable).',
        widthCh: 6
      },
      b5: {
        id: 'b5',
        placeholder: 'opsi PG',
        acceptedAnswers: ['concurrently'],
        hint: 'Kata kunci PostgreSQL agar pembuatan index tidak mengunci transaksi INSERT/UPDATE aktif.',
        widthCh: 15
      }
    },
    expectedOutput: [
      '[OK] Pengujian asersi expect(() => ...).toThrow() lulus memverifikasi penolakan qty negatif.',
      '[OK] Endpoint /api/health memeriksa SELECT 1 dan membalas 503 saat DB terputus.',
      '[OK] Pembuatan index memakai CONCURRENTLY agar aman di jam sibuk toko.'
    ]
  },
  scratchMission: {
    title: 'Bangun Suite Tes Otomatis & Health Check Produksi TokoKarsa dari Nol',
    milestoneName: 'Milestone 07 · Pengujian Otomatis & Kesiapan Deploy',
    scenario:
      'Tulis file tests/posProduction.test.ts yang mencakup: (1) blok describe & minimal 2 kasus uji it() (Happy Path perhitungan subtotal + Sad Path penolakan stok kurang/qty negatif memakai expect & toThrow), serta (2) implementasi ringkas handler /api/health yang mengecek SELECT 1 dan membalas 200 / 503 beserta penanganan sinyal SIGTERM.',
    fileName: 'tests/posProduction.test.ts',
    requirements: [
      'Gunakan struktur describe dan minimal dua blok it() mengikuti pola Arrange-Act-Assert.',
      'Uji skenario Happy Path perhitungan total belanja memakai expect(...).toBe(...) atau toEqual(...).',
      'Uji skenario Sad Path (stok tidak cukup atau qty <= 0) memakai expect(() => ...).toThrow().',
      'Sertakan fungsi cek kesiapan /api/health yang menjalankan SELECT 1 dan mengembalikan status 200 atau 503.',
      'Sertakan mekanisme penutupan lembut (SIGTERM + pool.end()).'
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Siapkan Blok describe & Kasus Happy Path (AAA)',
        instruction:
          'Impor describe, it, expect dari "vitest", buat blok describe("Checkout TokoKarsa", ...) lalu tulis kasus it() pertama untuk memverifikasi perhitungan total belanja normal dengan expect(...).toBe(...).',
        whyItMatters:
          'Menjamin rumus perhitungan uang kasir tidak diam-diam rusak ketika kode di-refactor di masa depan.',
        syntaxTip: 'describe("Checkout TokoKarsa", () => {\n  it("menghitung total belanja normal", () => {\n    expect(calcTotal([{ price: 20000, qty: 2 }])).toBe(40000);\n  });\n});',
        ruleIds: ['r1', 'r2']
      },
      {
        stepNumber: 2,
        title: 'Tambahkan Kasus Sad Path (Penolakan Stok Kurang / Qty Negatif)',
        instruction:
          'Tambahkan blok it() kedua yang memastikan input qty <= 0 atau melebihi stok melempar error menggunakan expect(() => ...).toThrow().',
        whyItMatters:
          'Edge case & sad path adalah tempat bug finansial paling sering bersembunyi.',
        syntaxTip: 'it("menolak qty negatif", () => {\n  expect(() => calcTotal([{ price: 20000, qty: -1 }])).toThrow();\n});',
        ruleIds: ['r3']
      },
      {
        stepNumber: 3,
        title: 'Tulis Handler Health Check Produksi (SELECT 1 -> 200 / 503)',
        instruction:
          'Buat fungsi async checkHealth(pool) atau rute /api/health yang menjalankan await pool.query("SELECT 1"), mengembalikan status 200 jika sehat dan 503 jika gagal.',
        whyItMatters:
          'Memungkinkan platform cloud dan load balancer mendeteksi gangguan database secara otomatis sebelum mengarahkan kasir ke server rusak.',
        syntaxTip: 'try { await pool.query("SELECT 1"); return { status: 200 }; } catch { return { status: 503 }; }',
        ruleIds: ['r4']
      },
      {
        stepNumber: 4,
        title: 'Tambahkan Graceful Shutdown (SIGTERM + pool.end)',
        instruction:
          'Daftarkan penanganan sinyal SIGTERM yang menutup server dan memanggil await pool.end() sebelum proses berakhir.',
        whyItMatters:
          'Mencegah transaksi kasir terpotong di tengah jalan saat server di-redeploy.',
        syntaxTip: 'process.on("SIGTERM", async () => { await pool.end(); process.exit(0); });',
        ruleIds: ['r5']
      }
    ],
    starterCode: `import { describe, expect, it } from 'vitest';

function calcTotal(items: Array<{ price: number; qty: number; stock: number }>): number {
  let total = 0;
  for (const item of items) {
    if (!Number.isInteger(item.qty) || item.qty <= 0) throw new Error('Qty tidak valid');
    if (item.qty > item.stock) throw new Error('Stok tidak cukup');
    total += item.price * item.qty;
  }
  return total;
}

// Langkah 1 & 2: Tulis describe + it() Happy Path & Sad Path (expect / toThrow)

// Langkah 3: Fungsi health check (/api/health dengan SELECT 1 -> 200 / 503)

// Langkah 4: Graceful shutdown SIGTERM + pool.end()
`,
    solutionCode: `import { describe, expect, it } from 'vitest';

function calcTotal(items: Array<{ price: number; qty: number; stock: number }>): number {
  let total = 0;
  for (const item of items) {
    if (!Number.isInteger(item.qty) || item.qty <= 0) throw new Error('Qty tidak valid');
    if (item.qty > item.stock) throw new Error('Stok tidak cukup');
    total += item.price * item.qty;
  }
  return total;
}

describe('Checkout TokoKarsa — Verifikasi Bisnis', () => {
  it('menghitung total belanja normal secara presisi', () => {
    const total = calcTotal([
      { price: 28000, qty: 2, stock: 10 },
      { price: 15000, qty: 1, stock: 5 },
    ]);
    expect(total).toBe(71000);
  });

  it('menolak transaksi saat kuantitas melebihi stok atau negatif', () => {
    expect(() => calcTotal([{ price: 28000, qty: 5, stock: 2 }])).toThrow(/stok/i);
    expect(() => calcTotal([{ price: 28000, qty: -1, stock: 10 }])).toThrow(/qty/i);
  });
});

export async function handleHealthCheck(pool: { query: (sql: string) => Promise<unknown> }) {
  try {
    await pool.query('SELECT 1');
    return { statusCode: 200, body: { status: 'ok', db: 'connected' } };
  } catch {
    return { statusCode: 503, body: { status: 'degraded', db: 'disconnected' } };
  }
}

export function registerGracefulShutdown(pool: { end: () => Promise<void> }) {
  process.on('SIGTERM', async () => {
    await pool.end();
    process.exit(0);
  });
}
`,
    rules: [
      { id: 'r1', label: 'Menggunakan blok describe() dan it() untuk pengelompokan tes', anyPatterns: ['describe(', 'it('] },
      { id: 'r2', label: 'Menguji skenario Happy Path dengan expect(...).toBe/toEqual', anyPatterns: ['.tobe(', '.toequal('] },
      { id: 'r3', label: 'Menguji skenario Sad Path / penolakan error dengan .toThrow', anyPatterns: ['.tothrow('] },
      { id: 'r4', label: 'Health check memverifikasi SELECT 1 dan menangani status 200 / 503', anyPatterns: ['select 1', '503'] },
      { id: 'r5', label: 'Menerapkan Graceful Shutdown menangkap SIGTERM dan memanggil pool.end()', anyPatterns: ['sigterm', 'pool.end('] }
    ],
    expectedOutput: [
      '[PASS] Suite Vitest menguji jalur sukses sekaligus jalur penolakan stok/qty.',
      '[PASS] Health check aktif memvalidasi koneksi PostgreSQL (200 / 503).',
      '[PASS] Graceful shutdown SIGTERM melindungi transaksi aktif saat redeploy.'
    ]
  },
  quiz: [
    {
      id: 'p8-q1',
      question: 'Mengapa bekerja di branch Git terpisah dan rutin menjalankan git diff sangat penting ketika menggunakan bantuan AI coding?',
      options: [
        'Karena AI tidak bisa berjalan tanpa koneksi GitHub',
        'Agar branch main tetap stabil dan Anda dapat memeriksa baris demi baris serta membatalkan perubahan dengan aman jika AI merusak fitur lain',
        'Agar ukuran bundel JavaScript otomatis mengecil',
        'Karena Git otomatis menulis seluruh kode backend'
      ],
      correctIndex: 1,
      explanation: 'Branch fitur + git diff + commit atomik memberi kendali penuh dan jaring pengaman instan terhadap perubahan AI yang tak diinginkan.'
    },
    {
      id: 'p8-q2',
      question: 'Kasir melapor tombol Bayar gagal. Di DevTools Network Anda melihat POST /api/orders mengembalikan 500, sementara di log server muncul kode PostgreSQL 23514. Apa langkah diagnosa yang paling tepat?',
      options: [
        'Mengubah warna tombol CSS di React',
        'Memeriksa pelanggaran CHECK constraint PostgreSQL (misal stock >= 0 atau qty > 0) pada query checkout',
        'Menghapus seluruh tabel orders di produksi',
        'Meminta kasir mengganti browser ke Firefox'
      ],
      correctIndex: 1,
      explanation: 'Kode SQLSTATE 23514 menandakan check_violation pada database — investigasi langsung terfokus ke validasi & operasi stok.'
    },
    {
      id: 'p8-q3',
      question: 'Apa perbedaan aman antara `git revert` dan `git reset --hard` ketika ingin membatalkan rilis bug yang sudah ter-push ke branch main?',
      options: [
        'Keduanya identik 100%',
        'git revert membuat commit baru berisi kebalikan perubahan tanpa menulis ulang sejarah publik, sehingga aman untuk branch main bersama',
        'git reset --hard lebih disarankan untuk branch produksi bersama',
        'git revert menghapus seluruh repositori secara permanen'
      ],
      correctIndex: 1,
      explanation: 'git revert menjaga integritas sejarah commit publik dan dapat diaudit, sedangkan reset --hard pada branch bersama berisiko menghancurkan pekerjaan tim.'
    },
    {
      id: 'p8-q4',
      question: 'Mengapa file `index.html` hasil build SPA harus diberi header `Cache-Control: no-cache`, sementara file `/assets/index-8f3a9c.js` diberi `max-age=31536000, immutable`?',
      options: [
        'Karena browser tidak bisa men-cache file .js',
        'Agar aset ber-hash dimuat instan dari cache lokal, namun browser selalu mengecek index.html terbaru setiap kali ada rilis baru',
        'Agar server menghabiskan bandwidth lebih banyak',
        'Karena index.html ukurannya lebih besar dari file JS'
      ],
      correctIndex: 1,
      explanation: 'Content hashing + no-cache pada index.html menggabungkan kecepatan cache 1 tahun dengan pembaruan rilis instan bebas versi basi.'
    },
    {
      id: 'p8-q5',
      question: 'Apa tujuan utama endpoint `GET /api/health` yang menjalankan `SELECT 1` ke PostgreSQL?',
      options: [
        'Untuk menampilkan jumlah penjualan bulanan ke publik',
        'Memberi sinyal kesiapan real-time (200 OK / 503) ke Load Balancer agar trafik hanya diarahkan ke server yang sehat dan terhubung DB',
        'Untuk menghapus sesi kasir yang sudah kadaluarsa',
        'Untuk mengompresi file CSS secara otomatis'
      ],
      correctIndex: 1,
      explanation: 'Health check yang memeriksa dependensi inti (DB) mencegah load balancer mengirim pelanggan ke instance rusak saat deploy.'
    },
    {
      id: 'p8-q6',
      question: 'Mengapa perintah `CREATE INDEX CONCURRENTLY` wajib dipilih saat menambahkan index baru pada tabel `orders` produksi yang sedang sibuk?',
      options: [
        'Karena sintaksnya lebih pendek',
        'Karena membangun index di latar belakang tanpa mengunci transaksi INSERT/UPDATE kasir yang sedang berjalan',
        'Karena tidak memakan ruang disk sama sekali',
        'Karena otomatis menghapus duplikat data di tabel'
      ],
      correctIndex: 1,
      explanation: 'CREATE INDEX biasa memasang write lock yang bisa menghentikan seluruh kasir selama proses indeksing berlangsung.'
    },
    {
      id: 'p8-q7',
      question: 'Bagaimana pola migrasi database Zero-Downtime `Expand – Migrate – Contract` mengganti nama/struktur kolom secara aman?',
      options: [
        'Langsung RENAME COLUMN di jam sibuk lalu restart server',
        'Tambah kolom baru dulu (Expand), salin & tulis ganda data bertahap (Migrate), lalu hapus kolom lama setelah semua server pindah (Contract)',
        'Matikan toko selama 3 hari dan ketik ulang semua struk',
        'Hapus seluruh database dan mulai dari 0'
      ],
      correctIndex: 1,
      explanation: 'Memecah perubahan skema menjadi 3 langkah backward-compatible menjamin nol error 500 selama rolling deployment.'
    },
    {
      id: 'p8-q8',
      question: 'Mengapa menangkap sinyal `SIGTERM` (Graceful Shutdown) penting bagi server Node.js di produksi?',
      options: [
        'Untuk memaksa server restart setiap 5 menit',
        'Agar saat redeploy server menunggu transaksi HTTP aktif selesai dan menutup pool PostgreSQL dengan rapi sebelum mati',
        'Untuk memblokir semua akses dari jaringan lokal',
        'Untuk menggantikan kebutuhan unit testing'
      ],
      correctIndex: 1,
      explanation: 'Graceful shutdown mencegah transaksi kasir terputus mendadak di tengah proses COMMIT saat platform cloud mengganti kontainer.'
    }
  ]
};
