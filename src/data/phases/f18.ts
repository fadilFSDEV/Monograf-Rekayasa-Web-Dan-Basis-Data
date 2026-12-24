import type { RawPhaseModule } from '../../types';
import {
  createDraftChallenge,
  createDraftHandsOnLab,
  createDraftQuiz,
  createDraftScratchMission,
} from './draftPlaceholder';

const TITLE = "Tooling Industri (Zod, TanStack Query, ORM & S3)";

export const PHASE_F18: RawPhaseModule = {
  id: 18,
  blockId: "E",
  status: 'partial',
  layer: "Blok E · Produksi",
  title: TITLE,
  shortTitle: "Tooling Industri",
  subtitle: "Validasi skema Zod, server-state TanStack Query, Raw SQL vs ORM, dan upload file S3/R2. Saat ini berisi materi awal hasil pemindahan dari kurikulum lama.",
  estimatedMinutes: 960,
  posMilestone: "Integrasi Zod, TanStack Query & upload foto produk aman",
  objectives: [
    "Materi awal hasil pemindahan sudah tersedia. Sub-modul baru, latihan kode, praktik laptop, dan kuis lengkap akan dilengkapi pada sesi S22.",
  ],
  submodules: [
  {
    "id": "f18-m1",
    "code": "18.1",
    "title": "Validasi Skema End-to-End & Type Inference Otomatis dengan Zod",
    "summary": "Mengapa engineer modern tidak lagi menulis puluhan baris if (typeof x !== \"string\") sekaligus menulis interface TypeScript terpisah yang mudah tidak sinkron.",
    "estimatedMinutes": 26,
    "paragraphs": [
      "Di Fase 02 dan Fase 04 kita belajar fakta penting: TypeScript hilang seluruhnya saat dikompilasi ke JavaScript, sehingga server tetap wajib memvalidasi `req.body` pada saat *runtime*. Masalahnya, jika Anda menulis `interface CreateOrderDto` di TypeScript LALU menulis fungsi manual `if (typeof body.sku !== \"string\") ...` secara terpisah, cepat atau lambat keduanya akan tidak sinkron saat ada penambahan kolom baru!",
      "**Zod** menyelesaikan masalah duplikasi tersebut menjadi **Satu Sumber Kebenaran Tunggal (Single Source of Truth)**. Anda cukup mendefinisikan aturan validasi runtime dalam satu objek skema—misalnya `z.object({ sku: z.string().trim().min(2), qty: z.number().int().positive().max(999) })`—lalu mengekstrak tipe TypeScript-nya secara otomatis hanya dengan satu baris `type CreateOrderInput = z.infer<typeof CreateOrderSchema>`!",
      "Di proyek produksi, Zod dipakai di **tiga gerbang kritis sekaligus**: (1) di `server/src/env.ts` saat aplikasi baru menyala untuk memvalidasi seluruh isi `process.env` secara *fail-fast*, (2) di middleware Express `validateBody(schema)` menggunakan `.safeParse(req.body)` yang mengembalikan daftar field error rapi dengan status `400 Bad Request` tanpa menjatuhkan server, dan (3) di frontend untuk memvalidasi form kompleks serta memastikan respons JSON dari API eksternal sesuai kontrak."
    ],
    "table": {
      "caption": "Perbandingan Validasi Manual vs Skema Deklaratif Zod",
      "headers": [
        "Aspek",
        "If-Else Manual + Interface Terpisah",
        "Skema Zod + z.infer"
      ],
      "rows": [
        [
          "Sinkronisasi Tipe TS",
          "Rawan melenceng saat aturan berubah",
          "100% otomatis sinkron dari satu definisi skema"
        ],
        [
          "Pesan Error per Field",
          "Harus merangkai array error satu per satu",
          "Otomatis menghasilkan path field & pesan terstruktur"
        ],
        [
          "Transformasi Aman",
          "Harus trim() / toUpperCase() terpisah",
          "Bawaan rantai .trim().toUpperCase() atau z.coerce.number()"
        ],
        [
          "Keamanan Mass Assignment",
          "Harus pilih properti manual",
          "Secara default Zod membuang (strip) field asing tak dikenal!"
        ]
      ]
    },
    "dissectedCode": {
      "title": "Bedah Skema Zod Checkout & Middleware Validasi Express Produksi",
      "language": "ts",
      "caption": "Perhatikan bagaimana Zod memvalidasi runtime, membuang properti penyusup, dan menurunkan tipe TypeScript sekaligus.",
      "lines": [
        {
          "code": "import { z } from \"zod\";\nimport type { Request, Response, NextFunction } from \"express\";",
          "syntaxFocus": "Import Zod & Tipe Middleware Express",
          "explanation": "Mengimpor pustaka skema deklaratif Zod yang ringan dan tanpa dependensi eksternal.",
          "whyUsed": "Standar de-facto ekosistem TypeScript modern untuk validasi batas sistem (system boundaries)."
        },
        {
          "code": "export const CheckoutSchema = z.object({\n  paymentMethod: z.enum([\"CASH\", \"QRIS\", \"DEBIT\"]),\n  items: z.array(z.object({\n    sku: z.string().trim().min(2).max(32),\n    qty: z.number().int().min(1).max(500),\n  })).min(1, \"Keranjang tidak boleh kosong\"),\n});",
          "syntaxFocus": "Aturan Invarian Bisnis Ketat & Strip Properti Asing",
          "explanation": "Menolak keranjang kosong, memaksa qty bilangan bulat >= 1, dan otomatis membuang field berbahaya seperti unitPrice atau role jika dikirim penyusup!",
          "whyUsed": "Sekaligus menutup celah Mass Assignment dan kesalahan tipe data dalam 7 baris bersih."
        },
        {
          "code": "export type CheckoutInput = z.infer<typeof CheckoutSchema>;",
          "syntaxFocus": "z.infer<typeof Schema>",
          "explanation": "Menurunkan tipe TypeScript statis langsung dari skema runtime tanpa mengetik ulang interface.",
          "whyUsed": "Bila Anda menambah metode \"TRANSFER\" di z.enum, seluruh kode TypeScript langsung ikut mengenalinya."
        },
        {
          "code": "export const validateBody = (schema: z.ZodTypeAny) => (req: Request, res: Response, next: NextFunction) => {",
          "syntaxFocus": "Higher-Order Middleware Reusable",
          "explanation": "Pabrik middleware yang bisa dipasang di puluhan rute berbeda: router.post(\"/orders\", validateBody(CheckoutSchema), handler).",
          "whyUsed": "Menjaga kode controller tetap bersih tanpa pengulangan blok try/catch validasi."
        },
        {
          "code": "  const parsed = schema.safeParse(req.body);\n  if (!parsed.success) {\n    return res.status(400).json({ error: \"VALIDATION_ERROR\", details: parsed.error.flatten().fieldErrors });\n  }",
          "syntaxFocus": "safeParse() + flatten().fieldErrors",
          "explanation": "safeParse tidak melempar exception, melainkan mengembalikan objek hasil yang mudah diubah menjadi JSON error 400 ramah UI.",
          "whyUsed": "Frontend langsung bisa menampilkan pesan merah tepat di bawah kotak input yang salah."
        },
        {
          "code": "  req.body = parsed.data;\n  return next();\n};",
          "syntaxFocus": "Timpa req.body dengan Data Bersih Tervalidasi",
          "explanation": "Mengganti req.body mentah dengan parsed.data yang sudah di-trim dan dibersihkan dari field liar.",
          "whyUsed": "Lapisan Controller & Service di belakangnya dijamin hanya menyentuh data yang 100% bersih."
        }
      ]
    },
    "pitfalls": [
      {
        "title": "Memakai .parse() tanpa menangkap ZodError di global error handler",
        "mistake": "Memanggil Schema.parse(req.body) langsung tanpa penanganan khusus sehingga kegagalan input klien malah meledak jadi HTTP 500 Internal Server Error, bukan 400 Bad Request.",
        "industryFix": "Gunakan .safeParse() di middleware validasi (atau tangkap instanceof ZodError secara khusus di centralized error handler dan ubah menjadi 400)."
      }
    ]
  },
  {
    "id": "f18-m2",
    "code": "18.2",
    "title": "Server-State di React dengan TanStack Query (Menggantikan useEffect Fetch)",
    "summary": "Mengapa tim produksi memisahkan Client-State (useState) dari Server-State (TanStack Query / React Query) untuk mendapatkan caching, deduplikasi, dan sinkronisasi data otomatis.",
    "estimatedMinutes": 27,
    "paragraphs": [
      "Di Fase 03 kita telah menulis `useEffect` lengkap dengan `isLoading`, `error`, dan `AbortController` agar Anda benar-benar paham mekanisme dasarnya. Namun bayangkan jika aplikasi TokoKarsa punya 25 halaman: mengetik ulang 30 baris `useEffect` di setiap halaman bukan hanya melelahkan, tetapi juga belum menyelesaikan masalah nyata seperti **menghindari request berulang saat berpindah tab (caching)**, **menyegarkan katalog otomatis sehabis tambah produk baru (cache invalidation)**, atau **mencoba ulang otomatis saat Wi-Fi toko berkedip (retry)**.",
      "Arsitektur React modern membagi state menjadi dua kategori berbeda: **(1) Client UI State** (tab aktif, modal buka/tutup, teks filter, draf keranjang lokal -> cukup pakai `useState` atau `Zustand`), dan **(2) Server State** (katalog produk, daftar transaksi, profil kasir yang sumber aslinya hidup di PostgreSQL -> dikelola oleh **TanStack Query / React Query**).",
      "Dengan TanStack Query, membaca data dari server cukup menggunakan `useQuery({ queryKey: [\"products\", search], queryFn: ... })`, sedangkan mengubah data (POST/PATCH/DELETE) menggunakan `useMutation({ mutationFn: ..., onSuccess: () => queryClient.invalidateQueries({ queryKey: [\"products\"] }) })`. Begitu transaksi kasir sukses (`onSuccess`), satu panggilan `invalidateQueries` otomatis menyuruh seluruh komponen katalog di layar mengambil angka sisa stok terbaru dari server tanpa Anda perlu menyinkronkan state manual!"
    ],
    "table": {
      "caption": "Pembagian Tanggung Jawab State di Aplikasi React Modern",
      "headers": [
        "Jenis Data di TokoKarsa",
        "Kategori State",
        "Alat Standar Industri"
      ],
      "rows": [
        [
          "Buka/tutup modal struk, input pencarian, tab aktif",
          "Client UI State (Lokal)",
          "useState"
        ],
        [
          "Keranjang belanja lintas komponen (belum dikirim)",
          "Client Global State",
          "React Context / Zustand + localStorage"
        ],
        [
          "Katalog produk, saldo stok, riwayat struk dari API",
          "Server State (Asinkron)",
          "TanStack Query (useQuery + useMutation)"
        ]
      ]
    },
    "dissectedCode": {
      "title": "Bedah useQuery Katalog & useMutation Checkout dengan Invalidasi Stok Otomatis",
      "language": "tsx",
      "caption": "Bandingkan betapa bersih dan tangguhnya pengelolaan data server ini dibanding puluhan baris useEffect manual.",
      "lines": [
        {
          "code": "import { useQuery, useMutation, useQueryClient } from \"@tanstack/react-query\";",
          "syntaxFocus": "Tiga Hook Inti TanStack Query",
          "explanation": "useQuery untuk pembacaan data (GET), useMutation untuk perubahan data (POST/PATCH/DELETE), dan useQueryClient untuk pengontrol cache.",
          "whyUsed": "Menghilangkan 90% kebutuhan useEffect terkait pemanggilan API di seluruh aplikasi."
        },
        {
          "code": "const { data: products = [], isPending, isError } = useQuery({\n  queryKey: [\"products\", searchTerm],\n  queryFn: ({ signal }) => fetchProducts(searchTerm, signal),\n  staleTime: 30_000,\n});",
          "syntaxFocus": "queryKeyTerstruktur + signal Abort Otomatis + staleTime",
          "explanation": "Setiap kali searchTerm berubah, query otomatis dibatalkan lewat signal dan dijalankan ulang; hasil pencarian disimpan di cache selama 30 detik.",
          "whyUsed": "Bebas race-condition dan super responsif saat kasir mengetik lalu menghapus kata pencarian."
        },
        {
          "code": "const queryClient = useQueryClient();\nconst checkoutMutation = useMutation({\n  mutationFn: (payload: CheckoutInput) => postOrder(\"/api/orders\", payload),",
          "syntaxFocus": "useMutation untuk Operasi Tulis (POST)",
          "explanation": "Mengelola siklus pengiriman transaksi lengkap dengan status checkoutMutation.isPending (pengunci tombol anti double-submit bawaan!).",
          "whyUsed": "Tidak perlu lagi membuat state isSubmitting manual dan blok try/finally panjang di komponen."
        },
        {
          "code": "  onSuccess: () => {\n    clearCart();\n    queryClient.invalidateQueries({ queryKey: [\"products\"] });\n  },\n});",
          "syntaxFocus": "invalidateQueries — Sinkronisasi Stok Otomatis",
          "explanation": "Menandai seluruh cache berawalan [\"products\"] sudah usang sehingga layar kasir otomatis mengambil sisa stok terbaru dari PostgreSQL.",
          "whyUsed": "Menjamin angka stok di layar kasir langsung berkurang akurat detik itu juga setelah pembayaran berhasil!"
        }
      ]
    },
    "pitfalls": [
      {
        "title": "Menyalin hasil data useQuery ke dalam useState tambahan",
        "mistake": "Menulis const { data } = useQuery(...) lalu useEffect(() => setLocalProducts(data), [data]), yang justru merusak mekanisme update latar belakang TanStack Query.",
        "industryFix": "Gunakan variabel data dari useQuery secara langsung (atau olah sebagai derived state dengan useMemo) sebagai satu-satunya sumber tampilan."
      }
    ]
  },
  {
    "id": "f18-m3",
    "code": "18.3",
    "title": "Raw SQL (pg) vs Query Builder & ORM (Drizzle / Prisma): Kapan Pakai Mana?",
    "summary": "Panduan objektif tanpa fanatisme: kelebihan produktivitas tipe TypeScript pada Drizzle/Prisma, kapan abstraksi ORM menjadi berbahaya, dan cara menggabungkannya secara cerdas.",
    "estimatedMinutes": 26,
    "paragraphs": [
      "Setelah menguasai SQL murni dengan driver `pg` di Fase 05, Anda akan sering bertemu proyek industri yang memakai **ORM (Object-Relational Mapper)** seperti **Prisma** atau **SQL-like TypeScript ORM / Query Builder** seperti **Drizzle ORM** dan **Kysely**. Mengapa tim memakai alat tersebut? Alasan utamanya adalah **Type-Safety End-to-End & Manajemen Skema**: saat Anda mengambil kolom `products.price`, TypeScript otomatis tahu kembaliannya bertipe `number` tanpa Anda mengetik interface manual, serta file skemanya dapat membangkitkan file migrasi SQL secara otomatis.",
      "Namun inilah alasan mengapa Anda SANGAT BERUNTUNG sudah belajar SQL & ACID murni lebih dulu: **developer yang memakai ORM tanpa paham PostgreSQL sering menciptakan bencana performa dan korupsi data di produksi!** Contoh klasiknya: melakukan perulangan `for` berisi `await prisma.order.findMany(...)` yang memicu ratusan query N+1, atau melakukan baca-hitung-tulis stok di dua query ORM terpisah tanpa kuncian baris `SELECT ... FOR UPDATE` karena ORM menyembunyikan mekanisme lock di balik metode `.update()` yang tampak manis.",
      "Prinsip insinyur senior sangat pragmatis: gunakan Query Builder bertipe kuat (seperti **Drizzle** atau **Kysely** yang sangat dekat dengan sintaks SQL asli, atau Prisma untuk CRUD standar), **TETAPI jangan pernah ragu turun menggunakan SQL terparameter / Interactive Transaction (`FOR UPDATE`, CTE analitik kompleks, `EXPLAIN ANALYZE`)** pada jalur kritis keuangan, pemotongan stok, dan laporan agregasi besar!"
    ],
    "table": {
      "caption": "Matriks Perbandingan Pendekatan Akses PostgreSQL di Node.js",
      "headers": [
        "Pendekatan",
        "Contoh Alat",
        "Kekuatan Utama",
        "Titik Waspada"
      ],
      "rows": [
        [
          "Driver SQL Murni",
          "node-postgres (pg)",
          "Kontrol 100% fitur Postgres (FOR UPDATE, CTE), nol overhead",
          "Harus mengetik tipe hasil query & pengelola migrasi sendiri"
        ],
        [
          "SQL-First TS Builder",
          "Drizzle ORM / Kysely",
          "Sintaks mirip SQL asli + auto-complete TypeScript ketat & ringan",
          "Tetap wajib paham JOIN & transaksi SQL di baliknya"
        ],
        [
          "Data-Mapper ORM",
          "Prisma",
          "Produktivitas CRUD & pembacaan skema sangat cepat untuk tim",
          "Wajib pakai $transaction / $queryRaw untuk row-locking FOR UPDATE"
        ]
      ]
    },
    "dissectedCode": {
      "title": "Bedah Transaksi Aman & Pencegahan Jebakan ORM pada Pemotongan Stok",
      "language": "ts",
      "caption": "Contoh bagaimana Drizzle ORM tetap menghormati transaksi ACID dan kuncian FOR UPDATE PostgreSQL.",
      "lines": [
        {
          "code": "// ANTI-PATTERN ORM BERBAHAYA: Baca stok lalu update tanpa lock (Bisa Stok Minus!)\n// const p = await db.query.products.findFirst(...); if (p.stock >= qty) await db.update(...)",
          "syntaxFocus": "Jebakan Race-Condition pada CRUD ORM Polos",
          "explanation": "Dua kasir yang menjalankan kode manis ini di milidetik yang sama akan sama-sama melihat p.stock = 1 dan menguranginya dua kali!",
          "whyUsed": "Membuktikan bahwa memakai ORM modern TIDAK otomatis membuat logika bisnis Anda aman dari race-condition."
        },
        {
          "code": "await db.transaction(async (tx) => {",
          "syntaxFocus": "db.transaction(async (tx) => ...)",
          "explanation": "Membuka blok BEGIN ... COMMIT (dan otomatis ROLLBACK bila fungsi di dalamnya melempar Error) pada satu koneksi terisolasi.",
          "whyUsed": "Seluruh query di dalam callback WAJIB memakai objek tx (bukan objek global db!)."
        },
        {
          "code": "  const [product] = await tx\n    .select()\n    .from(productsTable)\n    .where(eq(productsTable.sku, itemSku))\n    .for(\"update\");",
          "syntaxFocus": ".for(\"update\") — Row-Level Lock Bertipe Kuat",
          "explanation": "Drizzle menerjemahkan rantai ini menjadi SELECT ... WHERE sku = $1 FOR UPDATE sekaligus memberi tipe TypeScript otomatis pada variabel product!",
          "whyUsed": "Mendapatkan kenyamanan tipe TypeScript modern TANPA mengorbankan keamanan transaksi ACID PostgreSQL."
        },
        {
          "code": "  if (!product || product.stock < qty) throw new AppError(409, \"OUT_OF_STOCK\", \"Stok tidak cukup\");",
          "syntaxFocus": "Lempar Error untuk Memicu Auto-ROLLBACK",
          "explanation": "Saat exception dilempar keluar dari callback tx, ORM otomatis mengirim perintah ROLLBACK dan melepas koneksi.",
          "whyUsed": "Bersih, ringkas, dan bebas kebocoran koneksi."
        }
      ]
    },
    "pitfalls": [
      {
        "title": "Memakai variabel koneksi global `db` (bukan parameter `tx`) di dalam blok transaksi ORM",
        "mistake": "Di dalam db.transaction(async (tx) => { await db.insert(...); }), developer tak sengaja memanggil db.insert alih-alih tx.insert sehingga query tersebut jalan DI LUAR transaksi dan gagal ikut di-ROLLBACK!",
        "industryFix": "Di dalam callback transaksi ORM mana pun (Drizzle maupun Prisma), pastikan 100% operasi membaca dan menulis hanya memanggil argumen transaksi `tx`."
      }
    ]
  },
  {
    "id": "f18-m4",
    "code": "18.4",
    "title": "Upload File Aman ke Object Storage (S3 / Cloudflare R2 & Presigned URL)",
    "summary": "Cara profesional menangani unggahan foto produk tanpa membebani RAM server Node.js dan tanpa kehilangan gambar saat kontainer di-deploy ulang.",
    "estimatedMinutes": 28,
    "paragraphs": [
      "Pemilik TokoKarsa tentu ingin memasang foto untuk setiap menu kopi dan makanan di layar kasir. Kesalahan klasik pemula adalah memakai pustaka upload untuk menyimpan file gambar ke folder lokal `./uploads` di dalam server Node.js. Mengapa ini gagal total di produksi? Pertama, disk kontainer cloud bersifat sementara (*ephemeral*)—begitu Anda *deploy* perbaikan kode besok pagi, seluruh foto produk toko langsung terhapus bersih! Kedua, mengalirkan ratusan file gambar berukuran 5MB melewati proses Node.js yang *single-threaded* akan menyumbat pita jaringan dan RAM server kasir Anda.",
      "Arsitektur standar industri memisahkan penyimpanan file biner ke layanan **Object Storage** yang kompatibel dengan protokol S3 (seperti **AWS S3**, **Cloudflare R2**, atau **Google Cloud Storage**) menggunakan pola **Presigned URL (Tiket Unggah Bertanda Tangan Sementara)**:",
      "Alurnya sangat elegan dalam 3 langkah: **(1)** Browser meminta izin ke Express (`POST /api/uploads/presign`) dengan menyebut tipe konten (`image/webp`) dan ukuran file (`320KB`); **(2)** Server Express memverifikasi bahwa user adalah Admin/Owner, menolak jika file bukan gambar (`image/jpeg`, `image/png`, `image/webp`) atau > 2MB, membuat nama file acak UUID (JANGAN pakai nama file asli kiriman user karena rawan *Path Traversal* `../../`!), lalu menghasilkan URL unggah sementara yang hanya berlaku **120 detik**; **(3)** Browser mengunggah file biner langsung (`PUT`) ke Cloudflare R2/S3, lalu menyimpan alamat URL publiknya saja (`TEXT`) di kolom `image_url` tabel `products` PostgreSQL!"
    ],
    "analogy": "Daripada pemilik toko menitipkan kardus besar lewat meja kasir yang sibuk (server Express), kasir cukup mencetakkan \"Kartu Izin Masuk Gudang Berlaku 2 Menit\" (Presigned URL) agar kurir menaruh barangnya langsung ke gudang penyimpanan khusus (Object Storage S3/R2), lalu kasir cukup mencatat nomor raknya di buku database.",
    "table": {
      "caption": "4 Pertahanan Keamanan Wajib pada Fitur Upload File",
      "headers": [
        "Ancaman Upload",
        "Apa yang Terjadi Jika Lalai",
        "Pertahanan Standar Industri"
      ],
      "rows": [
        [
          "Upload Script Berbahaya (.html / .svg / .exe)",
          "Stored XSS jika file dibuka dari domain yang sama",
          "Allowlist ketat MIME type (hanya image/jpeg, image/png, image/webp) + domain CDN terpisah"
        ],
        [
          "Bom Ukuran File (500MB)",
          "Tagihan storage membengkak & browser kasir lambat",
          "Batasi Content-Length maksimal (misal <= 2MB) saat menerbitkan Presigned URL"
        ],
        [
          "Nama File Asli User (../../etc/passwd)",
          "Menimpa file produk lain atau celah Path Traversal",
          "Abaikan nama asli; bangkitkan key baru dengan crypto.randomUUID() + ekstensi resmi"
        ],
        [
          "Kredensial S3 di Kode Frontend",
          "Peretas menghapus seluruh bucket gambar toko",
          "Kunci S3 hanya di server/.env; browser hanya menerima Presigned URL berumur 2 menit"
        ]
      ]
    },
    "dissectedCode": {
      "title": "Bedah Endpoint Penerbit S3 / Cloudflare R2 Presigned Upload URL Aman",
      "language": "ts",
      "caption": "Server hanya memvalidasi aturan dan menandatangani izin unggah 120 detik tanpa terbebani aliran biner gambar.",
      "lines": [
        {
          "code": "import { S3Client, PutObjectCommand } from \"@aws-sdk/client-s3\";\nimport { getSignedUrl } from \"@aws-sdk/s3-request-presigner\";\nimport crypto from \"node:crypto\";",
          "syntaxFocus": "AWS SDK S3 (Kompatibel AWS S3, Cloudflare R2 & MinIO)",
          "explanation": "Protokol S3 adalah standar universal: kode yang sama persis berjalan untuk AWS S3, Cloudflare R2 (tanpa biaya egress), maupun MinIO lokal.",
          "whyUsed": "Tidak terkunci pada satu vendor cloud tunggal."
        },
        {
          "code": "const ALLOWED_MIME: Record<string, string> = { \"image/jpeg\": \"jpg\", \"image/png\": \"png\", \"image/webp\": \"webp\" };\nconst MAX_BYTES = 2 * 1024 * 1024; // 2 MB",
          "syntaxFocus": "Allowlist Tipe File & Batas Ukuran Ketat",
          "explanation": "Hanya menerima 3 format gambar aman (sengaja mengecualikan image/svg+xml karena SVG bisa berisi tag <script> XSS!).",
          "whyUsed": "Menutup celah penyusupan file berbahaya sejak pintu pertama."
        },
        {
          "code": "const ext = ALLOWED_MIME[contentType];\nif (!ext || fileSize > MAX_BYTES || fileSize <= 0) throw new AppError(400, \"INVALID_FILE\", \"Hanya JPG/PNG/WebP maks 2MB\");",
          "syntaxFocus": "Validasi Sebelum Menandatangani URL",
          "explanation": "Menolak permintaan tiket unggah jika tipe MIME tidak ada di daftar izin atau ukuran melampaui 2MB.",
          "whyUsed": "Server menolak dalam < 1 milidetik sebelum ada satu byte gambar pun yang dikirim."
        },
        {
          "code": "const objectKey = `products/${crypto.randomUUID()}.${ext}`;",
          "syntaxFocus": "Penamaan Object Key Acak dengan UUID",
          "explanation": "Menghasilkan path unik seperti products/9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d.webp.",
          "whyUsed": "Mustahil bentrok antar produk dan kebal dari manipulasi karakter nama file pengguna."
        },
        {
          "code": "const command = new PutObjectCommand({ Bucket: process.env.S3_BUCKET, Key: objectKey, ContentType: contentType, ContentLength: fileSize });\nconst uploadUrl = await getSignedUrl(s3, command, { expiresIn: 120 });",
          "syntaxFocus": "Presigned PUT URL Berumur 120 Detik + Kunci ContentLength",
          "explanation": "Menandatangani izin unggah yang mengunci tipe dan ukuran eksak serta otomatis hangus dalam 2 menit.",
          "whyUsed": "Jika browser mencoba mengunggah file berbeda ukuran dari yang dilaporkan, S3/R2 langsung menolaknya!"
        }
      ]
    },
    "pitfalls": [
      {
        "title": "Mengizinkan unggahan image/svg+xml sebagai foto profil/produk tanpa sanitasi",
        "mistake": "Mengizinkan semua file berawalan image/* termasuk .svg—padahal file SVG adalah dokumen XML yang dapat menjalankan JavaScript berbahaya (<script>alert(document.cookie)</script>) saat dibuka langsung!",
        "industryFix": "Gunakan daftar eksplisit (image/jpeg, image/png, image/webp) dan sajikan aset pengguna dari subdomain khusus CDN seperti cdn.tokokarsa.id."
      }
    ]
  }
],
  challenge: createDraftChallenge(18, TITLE),
  scratchMission: createDraftScratchMission(18, TITLE),
  handsOnLab: createDraftHandsOnLab(18, TITLE),
  quiz: createDraftQuiz(18, TITLE),
};
