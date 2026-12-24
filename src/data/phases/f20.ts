import type { RawPhaseModule } from '../../types';
import {
  createDraftChallenge,
  createDraftHandsOnLab,
  createDraftQuiz,
  createDraftScratchMission,
} from './draftPlaceholder';

const TITLE = "Testing & Debugging";

export const PHASE_F20: RawPhaseModule = {
  id: 20,
  blockId: "E",
  status: 'partial',
  layer: "Blok E · Produksi",
  title: TITLE,
  shortTitle: "Testing & Debugging",
  subtitle: "Metodologi debugging end-to-end, unit test, integration test, component test, dan E2E. Saat ini berisi materi awal hasil pemindahan dari kurikulum lama.",
  estimatedMinutes: 960,
  posMilestone: "Rangkaian pengujian otomatis fitur checkout TokoKarsa",
  objectives: [
    "Materi awal hasil pemindahan sudah tersedia. Sub-modul baru, latihan kode, praktik laptop, dan kuis lengkap akan dilengkapi pada sesi S23.",
  ],
  submodules: [
  {
    "id": "f20-m1",
    "code": "20.1",
    "title": "Metodologi Debugging End-to-End (Tanpa Menebak-nebak)",
    "summary": "Protokol investigasi insiden 4 langkah dari layar kasir hingga baris SQL PostgreSQL — cara insinyur senior menemukan akar masalah dalam 3 menit alih-alih 3 jam.",
    "estimatedMinutes": 25,
    "paragraphs": [
      "Perbedaan paling nyata antara pemula dan insinyur berpengalaman terlihat saat aplikasi error. Pemula langsung panik menebak-nebak, mengubah kode acak, lalu menyalin pesan \"error bang\" ke AI tanpa bukti. Sebaliknya, insinyur senior memperlakukan bug layaknya detektif forensik: mereka mengisolasi DI LAPISAN MANA rantai data terputus menggunakan 4 pos pemeriksaan berurutan.",
      "Pos 1 — Reproduksi Konsisten & Tab Network DevTools: Sebelum menyentuh kode, temukan langkah pasti yang memicu bug. Buka tab Network di DevTools browser, klik tombol yang bermasalah, dan periksa 3 hal: (a) Apakah request benar-benar terkirim ke URL & Method yang tepat? (b) Bagaimana isi Request Payload yang dikirim browser? (c) Apa Status Code dan Response Body dari server? Jika statusnya 400, masalah ada di payload frontend atau validator. Jika 401/403, masalah di cookie/sesi/peran. Jika 500, masalah pasti ada di server backend atau database!",
      "Pos 2 — Console & React State (Khusus Bug Frontend): Jika Network mengembalikan 200 OK dengan data JSON yang benar tetapi layar kosong/salah angka, artinya backend sehat 100% dan bug murni ada di kode React/TypeScript (misalnya salah nama properti `res.data` vs `res.items`, atau mutasi state langsung).",
      "Pos 3 & 4 — Structured Server Logs & Query PostgreSQL Langsung: Untuk error 500, baca baris stack trace PERTAMA yang menunjuk file proyek Anda (bukan isi `node_modules`) dan kode error PostgreSQL (misalnya `23505` = pelanggaran UNIQUE, `23514` = pelanggaran CHECK stock >= 0, `23503` = Foreign Key tidak ditemukan, `40P01` = Deadlock). Jika Anda meneruskan pesan error yang terisolasi ini ke AI (\"Error PG 23514 chk_stock_nonneg saat UPDATE di orderRepo.ts baris 48\"), AI bisa membantu menyelesaikan dengan presisi 10x lebih tinggi!"
    ],
    "table": {
      "caption": "Kamus Cepat Kode Error PostgreSQL & Status HTTP Saat Debugging",
      "headers": [
        "Bukti / Kode Error",
        "Lapisan Bermasalah",
        "Makna & Langkah Pertama"
      ],
      "rows": [
        [
          "HTTP 400 Bad Request",
          "Payload Frontend / Validator",
          "Bandingkan Request Payload di Network tab dengan aturan validator backend"
        ],
        [
          "HTTP 401 / 403",
          "Cookie Sesi / Middleware RBAC",
          "Cek apakah Cookie terkirim (credentials: \"include\") dan cek req.user.role"
        ],
        [
          "PG 23505 (unique_violation)",
          "Database Constraint",
          "Mencoba INSERT SKU atau invoice_number yang sudah ada -> ubah jadi 409 Conflict"
        ],
        [
          "PG 23514 (check_violation)",
          "Database Constraint",
          "Mencoba simpan qty <= 0 atau stock < 0 -> cek logika pengurangan stok"
        ],
        [
          "PG 23503 (foreign_key_violation)",
          "Relasi Database",
          "ID produk/kasir yang dirujuk tidak ada di tabel induknya"
        ]
      ]
    },
    "dissectedCode": {
      "title": "Bedah Penerjemahan Kode Error PostgreSQL ke Error Operasional yang Jelas",
      "language": "ts",
      "caption": "Mengubah kode error mentah database (23505, 23514) menjadi status HTTP 409/400 yang bermakna bagi kasir dan mudah didebug.",
      "lines": [
        {
          "code": "export function mapPostgresError(err: unknown): AppError | null {",
          "syntaxFocus": "Mapper Error Database Terpusat",
          "explanation": "Fungsi pembantu yang memeriksa apakah error berasal dari driver pg PostgreSQL dan menerjemahkannya ke AppError.",
          "whyUsed": "Mencegah pelanggaran constraint bisnis (seperti SKU duplikat atau stok habis) bocor sebagai 500 Internal Server Error."
        },
        {
          "code": "  if (!err || typeof err !== \"object\" || !(\"code\" in err)) return null;",
          "syntaxFocus": "Type Guard Properti \"code\"",
          "explanation": "Memastikan objek error memiliki properti .code standar milik protokol PostgreSQL (SQLSTATE 5 karakter).",
          "whyUsed": "Menghindari crash saat menangani error JavaScript biasa yang bukan dari PostgreSQL."
        },
        {
          "code": "  const pgCode = String((err as { code?: unknown }).code);",
          "syntaxFocus": "Kode SQLSTATE 5 Karakter",
          "explanation": "Membaca kode resmi PostgreSQL seperti \"23505\", \"23514\", atau \"40P01\".",
          "whyUsed": "Kode SQLSTATE jauh lebih stabil dan andal dibandingkan mencocokkan string pesan bahasa Inggris."
        },
        {
          "code": "  if (pgCode === \"23505\") return new AppError(409, \"DUPLICATE_ENTRY\", \"Data dengan kode unik tersebut sudah terdaftar.\");",
          "syntaxFocus": "23505 -> 409 Conflict",
          "explanation": "Menangani tabrakan UNIQUE (misal SKU kembar atau Idempotency-Key ganda) secara elegan.",
          "whyUsed": "Frontend langsung mendapat pesan manusiawi dan kode 409 yang tepat."
        },
        {
          "code": "  if (pgCode === \"23514\") return new AppError(409, \"CONSTRAINT_VIOLATION\", \"Operasi melanggar batas integritas data (misal stok tidak cukup).\");",
          "syntaxFocus": "23514 -> Pelanggaran CHECK",
          "explanation": "Menangkap benteng CHECK (stock >= 0) atau CHECK (qty > 0) dari PostgreSQL.",
          "whyUsed": "Bukti bahwa pertahanan level database dan backend bekerja selaras."
        },
        {
          "code": "  if (pgCode === \"23503\") return new AppError(400, \"INVALID_REFERENCE\", \"Referensi data induk tidak ditemukan atau masih dipakai transaksi.\");",
          "syntaxFocus": "23503 -> Pelanggaran Foreign Key",
          "explanation": "Menangkap percobaan merujuk ID tak ada atau percobaan menghapus produk yang terikat ON DELETE RESTRICT.",
          "whyUsed": "Memberi penjelasan jelas mengapa produk yang sudah pernah terjual tidak boleh dihapus keras."
        },
        {
          "code": "  return null;",
          "syntaxFocus": "Error DB lain tetap jadi 500",
          "explanation": "Error tak terduga (misalnya koneksi DB mati 08006) dikembalikan null agar ditangani sebagai 500 dan dicatat di log.",
          "whyUsed": "Tetap melindungi detail infrastruktur dari pengguna publik."
        },
        {
          "code": "}",
          "syntaxFocus": "Penutup mapper",
          "explanation": "Mengakhiri fungsi pemetaan SQLSTATE PostgreSQL.",
          "whyUsed": "Dipanggil di dalam Centralized Error Handler sebelum fallback 500."
        }
      ]
    },
    "pitfalls": [
      {
        "title": "Mengubah 5 bagian kode sekaligus saat sedang mencari penyebab bug",
        "mistake": "Anda tidak lagi tahu perubahan mana yang memperbaiki atau malah memunculkan bug baru.",
        "industryFix": "Ubah 1 hipotesis pada satu waktu, verifikasi di Network/Log, baru lanjut."
      }
    ]
  },
  {
    "id": "f20-m2",
    "code": "20.2",
    "title": "Pengujian Otomatis: Unit Test Domain & Integration Test API",
    "summary": "Mengapa klik manual di browser tidak cukup seiring aplikasi membesar, pola Arrange-Act-Assert, serta cara menguji kalkulasi uang dan skenario error kritis secara otomatis.",
    "estimatedMinutes": 26,
    "paragraphs": [
      "Saat TokoKarsa baru punya 2 tombol, menguji manual dengan klik-klik di browser terasa mudah. Tetapi setelah memiliki 25 fitur—diskon bertingkat, pajak PPN, retur stok, RBAC 3 peran, dan 15 endpoint API—mustahil Anda mengeklik semuanya setiap kali AI mengubah 1 file! Tanpa pengujian otomatis, memperbaiki fitur diskon hari ini sering diam-diam merusak perhitungan pajak kemarin (disebut Regression Bug).",
      "Dalam Piramida Pengujian yang pragmatis (tidak berlebihan, langsung berdampak tinggi), fokuskan energi pada dua lapisan utama: (1) Unit Test (super cepat, hitungan milidetik, tanpa database) — menguji fungsi bisnis murni seperti `calculateOrderTotals`, validasi qty negatif, pembulatan pajak, dan pengecekan izin Anti-IDOR; (2) Integration Test — menjalankan endpoint API sungguhan (misalnya POST /api/orders) dengan database tes untuk memastikan validasi, middleware RBAC, transaksi ACID, dan kode status HTTP 201/400/403/409 benar-benar bekerja padu.",
      "Setiap kasus pengujian yang jernih mengikuti struktur 3 bagian AAA (Arrange – Act – Assert): Arrange (siapkan data masukan dan skenario), Act (jalankan fungsi atau kirim request), dan Assert (verifikasi hasil keluaran persis sesuai harapan).",
      "Aturan emas menulis tes yang benar-benar berguna: JANGAN hanya mengetes \"Happy Path\" (semua serba benar). Tes yang paling menyelamatkan uang toko justru adalah Edge Cases & Sad Paths: keranjang kosong, qty = 0, qty = -5, stok sisa 1 dibeli 2, kasir mencoba mengakses laporan Owner (harus 403), dan input SKU mengandung tanda kutip SQL Injection."
    ],
    "dissectedCode": {
      "title": "Bedah Unit Test Kalkulasi Checkout & Edge Cases (Vitest / Jest)",
      "language": "ts",
      "caption": "Struktur Arrange-Act-Assert yang memverifikasi baik jalur sukses maupun jalur penolakan kritis.",
      "lines": [
        {
          "code": "import { describe, expect, it } from \"vitest\";",
          "syntaxFocus": "Test Runner Modern (Vitest)",
          "explanation": "Mengimpor blok pengelompokan tes (describe), definisi kasus uji (it), dan fungsi asersi (expect).",
          "whyUsed": "Vitest terintegrasi mulus dengan Vite & TypeScript dan berjalan sangat cepat."
        },
        {
          "code": "import { calculateCheckout } from \"../server/services/checkoutMath\";",
          "syntaxFocus": "Menguji fungsi domain murni",
          "explanation": "Mengimpor fungsi bisnis terisolasi (berkat arsitektur berlapis di Fase 4) tanpa perlu menyalakan Express.",
          "whyUsed": "Satu buah tes berjalan dalam < 1 milidetik sehingga bisa dijalankan setiap kali menyimpan file."
        },
        {
          "code": "describe(\"calculateCheckout — Aturan Bisnis Kasir TokoKarsa\", () => {",
          "syntaxFocus": "Suite Pengelompokan Tes",
          "explanation": "Mengelompokkan seluruh skenario yang menguji fungsi perhitungan checkout.",
          "whyUsed": "Membuat laporan terminal hasil tes terbaca seperti dokumentasi spesifikasi bisnis."
        },
        {
          "code": "  it(\"menghitung subtotal & pajak 11% dengan harga resmi katalog\", () => {",
          "syntaxFocus": "Kasus Happy Path",
          "explanation": "Mendeskripsikan perilaku normal yang diharapkan dalam kalimat yang jelas.",
          "whyUsed": "Jika suatu saat rumus pajak tak sengaja rusak oleh perubahan kode AI, tes ini langsung menyala merah."
        },
        {
          "code": "    // ARRANGE: Siapkan katalog resmi & isi keranjang",
          "syntaxFocus": "Tahap Arrange",
          "explanation": "Menyiapkan data input deterministik yang tidak bergantung pada waktu sekarang atau data acak.",
          "whyUsed": "Menghindari Flaky Test (tes yang kadang lulus, kadang gagal tanpa alasan)."
        },
        {
          "code": "    const catalog = [{ sku: \"KOPI-01\", price: 20000, stock: 5 }];",
          "syntaxFocus": "Data master katalog terkontrol",
          "explanation": "Menyediakan harga resmi Rp20.000 dan stok 5 untuk pengujian.",
          "whyUsed": "Isolasi penuh dari kondisi database luar."
        },
        {
          "code": "    // ACT: Jalankan fungsi yang diuji",
          "syntaxFocus": "Tahap Act",
          "explanation": "Mengeksekusi perhitungan untuk pembelian 2 bungkus kopi.",
          "whyUsed": "Satu aksi spesifik per kasus tes agar jelas apa yang diuji."
        },
        {
          "code": "    const result = calculateCheckout([{ sku: \"KOPI-01\", qty: 2 }], catalog);",
          "syntaxFocus": "Pemanggilan fungsi domain",
          "explanation": "Menghasilkan objek subtotal, tax, dan grandTotal.",
          "whyUsed": "Input hanya SKU dan qty sesuai prinsip Trust Boundary."
        },
        {
          "code": "    // ASSERT: Verifikasi keluaran eksak",
          "syntaxFocus": "Tahap Assert",
          "explanation": "Memastikan angka rupiah cocok 100%: subtotal 40.000, PPN 11% = 4.400, total = 44.400.",
          "whyUsed": "Mendeteksi kesalahan pembulatan sekecil Rp1 sekalipun."
        },
        {
          "code": "    expect(result).toEqual({ subtotal: 40000, tax: 4400, grandTotal: 44400 });",
          "syntaxFocus": "expect(...).toEqual(...)",
          "explanation": "Membandingkan seluruh properti objek hasil secara mendalam (deep equality).",
          "whyUsed": "Langsung mengonfirmasi seluruh komponen angka sekaligus."
        },
        {
          "code": "  });",
          "syntaxFocus": "Penutup kasus Happy Path",
          "explanation": "Satu perilaku normal terverifikasi.",
          "whyUsed": "Sekarang wajib menguji skenario kegagalan (Sad Path)."
        },
        {
          "code": "  it(\"menolak transaksi jika kuantitas melebihi stok tersedia\", () => {",
          "syntaxFocus": "Kasus Edge Case / Sad Path",
          "explanation": "Memastikan sistem secara tegas melempar error saat stok 1 diminta beli 3.",
          "whyUsed": "Melindungi aturan bisnis paling kritis terhadap overselling."
        },
        {
          "code": "    const catalog = [{ sku: \"KOPI-01\", price: 20000, stock: 1 }];",
          "syntaxFocus": "Kondisi batas stok = 1",
          "explanation": "Mensimulasikan barang hampir habis.",
          "whyUsed": "Bug paling sering bersembunyi di nilai batas (0, 1, negatif)."
        },
        {
          "code": "    expect(() => calculateCheckout([{ sku: \"KOPI-01\", qty: 3 }], catalog)).toThrow(/stok/i);",
          "syntaxFocus": "expect(() => ...).toThrow()",
          "explanation": "Membungkus pemanggilan di dalam arrow function agar Vitest dapat menangkap dan memverifikasi error yang dilempar.",
          "whyUsed": "Jika fungsi lupa melempar error, tes ini GAGAL dan langsung memperingatkan developer."
        },
        {
          "code": "  });",
          "syntaxFocus": "Penutup kasus Sad Path",
          "explanation": "Menyelesaikan pengujian skenario stok kurang.",
          "whyUsed": "Tambahkan pula tes untuk qty <= 0 dan keranjang kosong."
        },
        {
          "code": "});",
          "syntaxFocus": "Penutup describe suite",
          "explanation": "Seluruh suite dijalankan otomatis di CI sebelum kode boleh di-deploy ke produksi.",
          "whyUsed": "Memberi rasa tenang setiap kali melakukan refactor besar."
        }
      ]
    },
    "pitfalls": [
      {
        "title": "Hanya mengetes jalur sukses dan tidak pernah menguji error/edge case",
        "mistake": "Semua tes hijau, tetapi di produksi aplikasi jebol begitu ada user mengirim keranjang kosong atau qty -1.",
        "industryFix": "Untuk setiap fungsi kritis, tulis minimal 1 tes Happy Path + 2 tes Edge Case / penolakan error."
      }
    ]
  }
],
  challenge: createDraftChallenge(20, TITLE),
  scratchMission: createDraftScratchMission(20, TITLE),
  handsOnLab: createDraftHandsOnLab(20, TITLE),
  quiz: createDraftQuiz(20, TITLE),
};
