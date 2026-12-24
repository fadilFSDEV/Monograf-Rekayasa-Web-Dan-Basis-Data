import type { RawPhaseModule } from '../types';

export const PHASE_7: RawPhaseModule = {
  id: 7,
  blockId: 'E',
  layer: 'Lapisan 07 · Ekosistem Modern & Integrasi Bisnis Produksi',
  title: 'Tooling Industri & Fitur Bisnis: Zod, TanStack Query, ORM, S3 & Webhook QRIS',
  shortTitle: 'Zod, Query, S3 & Webhook',
  subtitle:
    'Menjembatani fondasi murni ke kecepatan tim rekayasa modern: validasi skema end-to-end dengan Zod, manajemen server-state React dengan TanStack Query, pemilihan objektif Raw SQL vs ORM (Drizzle/Prisma), upload foto produk ke Object Storage S3/R2, verifikasi Webhook pembayaran QRIS (HMAC), hingga antrian Background Job.',
  estimatedMinutes: 165,
  posMilestone:
    'Integrasi Produksi TokoKarsa POS (Kontrak Zod, Cache TanStack Query, Upload Foto S3 Presigned URL & Webhook QRIS Anti-Palsu)',
  objectives: [
    'Menggantikan validasi if-else manual dengan skema deklaratif Zod untuk memvalidasi req.body, query, dan .env sekaligus menurunkan tipe TypeScript otomatis.',
    'Mengelola siklus hidup data server di React (caching, loading, retry, invalidasi mutasi) menggunakan TanStack Query tanpa jebakan race-condition useEffect.',
    'Membandingkan Raw SQL (`pg`), Query Builder (`Kysely`/`Drizzle`), dan ORM (`Prisma`) secara objektif serta menghindari jebakan transaksi & N+1 pada ORM.',
    'Merancang fitur upload foto produk yang aman menggunakan Object Storage (AWS S3 / Cloudflare R2) dengan Presigned URL dan validasi tipe/ukuran file.',
    'Mengintegrasikan pembayaran QRIS / Payment Gateway asinkron dengan verifikasi tanda tangan kriptografi HMAC-SHA256 dan pemrosesan webhook idempoten.',
    'Memindahkan tugas berat atau lambat (kirim email struk, ekspor laporan bulanan, rekonsiliasi) ke Background Queue (BullMQ/Redis) & Cron Job.'
  ],
  simulatorId: 'ecosystem-webhook',
  simulatorTitle: 'Simulator Webhook Pembayaran QRIS (HMAC & Idempotensi) & Upload Presigned URL',
  simulatorSubtitle:
    'Uji 4 skenario integrasi nyata: callback pembayaran QRIS sah, pengiriman ulang webhook duplikat, serangan webhook palsu tanpa tanda tangan HMAC, dan alur upload foto S3/R2.',
  submodules: [
    {
      id: 'p7-m1',
      code: '7.1',
      title: 'Validasi Skema End-to-End & Type Inference Otomatis dengan Zod',
      summary:
        'Mengapa engineer modern tidak lagi menulis puluhan baris if (typeof x !== "string") sekaligus menulis interface TypeScript terpisah yang mudah tidak sinkron.',
      estimatedMinutes: 26,
      paragraphs: [
        'Di Fase 02 dan Fase 04 kita belajar fakta penting: TypeScript hilang seluruhnya saat dikompilasi ke JavaScript, sehingga server tetap wajib memvalidasi `req.body` pada saat *runtime*. Masalahnya, jika Anda menulis `interface CreateOrderDto` di TypeScript LALU menulis fungsi manual `if (typeof body.sku !== "string") ...` secara terpisah, cepat atau lambat keduanya akan tidak sinkron saat ada penambahan kolom baru!',
        '**Zod** menyelesaikan masalah duplikasi tersebut menjadi **Satu Sumber Kebenaran Tunggal (Single Source of Truth)**. Anda cukup mendefinisikan aturan validasi runtime dalam satu objek skema—misalnya `z.object({ sku: z.string().trim().min(2), qty: z.number().int().positive().max(999) })`—lalu mengekstrak tipe TypeScript-nya secara otomatis hanya dengan satu baris `type CreateOrderInput = z.infer<typeof CreateOrderSchema>`!',
        'Di proyek produksi, Zod dipakai di **tiga gerbang kritis sekaligus**: (1) di `server/src/env.ts` saat aplikasi baru menyala untuk memvalidasi seluruh isi `process.env` secara *fail-fast*, (2) di middleware Express `validateBody(schema)` menggunakan `.safeParse(req.body)` yang mengembalikan daftar field error rapi dengan status `400 Bad Request` tanpa menjatuhkan server, dan (3) di frontend untuk memvalidasi form kompleks serta memastikan respons JSON dari API eksternal sesuai kontrak.'
      ],
      table: {
        caption: 'Perbandingan Validasi Manual vs Skema Deklaratif Zod',
        headers: ['Aspek', 'If-Else Manual + Interface Terpisah', 'Skema Zod + z.infer'],
        rows: [
          ['Sinkronisasi Tipe TS', 'Rawan melenceng saat aturan berubah', '100% otomatis sinkron dari satu definisi skema'],
          ['Pesan Error per Field', 'Harus merangkai array error satu per satu', 'Otomatis menghasilkan path field & pesan terstruktur'],
          ['Transformasi Aman', 'Harus trim() / toUpperCase() terpisah', 'Bawaan rantai .trim().toUpperCase() atau z.coerce.number()'],
          ['Keamanan Mass Assignment', 'Harus pilih properti manual', 'Secara default Zod membuang (strip) field asing tak dikenal!']
        ]
      },
      dissectedCode: {
        title: 'Bedah Skema Zod Checkout & Middleware Validasi Express Produksi',
        language: 'ts',
        caption: 'Perhatikan bagaimana Zod memvalidasi runtime, membuang properti penyusup, dan menurunkan tipe TypeScript sekaligus.',
        lines: [
          {
            code: 'import { z } from "zod";\nimport type { Request, Response, NextFunction } from "express";',
            syntaxFocus: 'Import Zod & Tipe Middleware Express',
            explanation: 'Mengimpor pustaka skema deklaratif Zod yang ringan dan tanpa dependensi eksternal.',
            whyUsed: 'Standar de-facto ekosistem TypeScript modern untuk validasi batas sistem (system boundaries).'
          },
          {
            code: 'export const CheckoutSchema = z.object({\n  paymentMethod: z.enum(["CASH", "QRIS", "DEBIT"]),\n  items: z.array(z.object({\n    sku: z.string().trim().min(2).max(32),\n    qty: z.number().int().min(1).max(500),\n  })).min(1, "Keranjang tidak boleh kosong"),\n});',
            syntaxFocus: 'Aturan Invarian Bisnis Ketat & Strip Properti Asing',
            explanation: 'Menolak keranjang kosong, memaksa qty bilangan bulat >= 1, dan otomatis membuang field berbahaya seperti unitPrice atau role jika dikirim penyusup!',
            whyUsed: 'Sekaligus menutup celah Mass Assignment dan kesalahan tipe data dalam 7 baris bersih.'
          },
          {
            code: 'export type CheckoutInput = z.infer<typeof CheckoutSchema>;',
            syntaxFocus: 'z.infer<typeof Schema>',
            explanation: 'Menurunkan tipe TypeScript statis langsung dari skema runtime tanpa mengetik ulang interface.',
            whyUsed: 'Bila Anda menambah metode "TRANSFER" di z.enum, seluruh kode TypeScript langsung ikut mengenalinya.'
          },
          {
            code: 'export const validateBody = (schema: z.ZodTypeAny) => (req: Request, res: Response, next: NextFunction) => {',
            syntaxFocus: 'Higher-Order Middleware Reusable',
            explanation: 'Pabrik middleware yang bisa dipasang di puluhan rute berbeda: router.post("/orders", validateBody(CheckoutSchema), handler).',
            whyUsed: 'Menjaga kode controller tetap bersih tanpa pengulangan blok try/catch validasi.'
          },
          {
            code: '  const parsed = schema.safeParse(req.body);\n  if (!parsed.success) {\n    return res.status(400).json({ error: "VALIDATION_ERROR", details: parsed.error.flatten().fieldErrors });\n  }',
            syntaxFocus: 'safeParse() + flatten().fieldErrors',
            explanation: 'safeParse tidak melempar exception, melainkan mengembalikan objek hasil yang mudah diubah menjadi JSON error 400 ramah UI.',
            whyUsed: 'Frontend langsung bisa menampilkan pesan merah tepat di bawah kotak input yang salah.'
          },
          {
            code: '  req.body = parsed.data;\n  return next();\n};',
            syntaxFocus: 'Timpa req.body dengan Data Bersih Tervalidasi',
            explanation: 'Mengganti req.body mentah dengan parsed.data yang sudah di-trim dan dibersihkan dari field liar.',
            whyUsed: 'Lapisan Controller & Service di belakangnya dijamin hanya menyentuh data yang 100% bersih.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Memakai .parse() tanpa menangkap ZodError di global error handler',
          mistake: 'Memanggil Schema.parse(req.body) langsung tanpa penanganan khusus sehingga kegagalan input klien malah meledak jadi HTTP 500 Internal Server Error, bukan 400 Bad Request.',
          industryFix: 'Gunakan .safeParse() di middleware validasi (atau tangkap instanceof ZodError secara khusus di centralized error handler dan ubah menjadi 400).'
        }
      ]
    },
    {
      id: 'p7-m2',
      code: '7.2',
      title: 'Server-State di React dengan TanStack Query (Menggantikan useEffect Fetch)',
      summary:
        'Mengapa tim produksi memisahkan Client-State (useState) dari Server-State (TanStack Query / React Query) untuk mendapatkan caching, deduplikasi, dan sinkronisasi data otomatis.',
      estimatedMinutes: 27,
      paragraphs: [
        'Di Fase 03 kita telah menulis `useEffect` lengkap dengan `isLoading`, `error`, dan `AbortController` agar Anda benar-benar paham mekanisme dasarnya. Namun bayangkan jika aplikasi TokoKarsa punya 25 halaman: mengetik ulang 30 baris `useEffect` di setiap halaman bukan hanya melelahkan, tetapi juga belum menyelesaikan masalah nyata seperti **menghindari request berulang saat berpindah tab (caching)**, **menyegarkan katalog otomatis sehabis tambah produk baru (cache invalidation)**, atau **mencoba ulang otomatis saat Wi-Fi toko berkedip (retry)**.',
        'Arsitektur React modern membagi state menjadi dua kategori berbeda: **(1) Client UI State** (tab aktif, modal buka/tutup, teks filter, draf keranjang lokal -> cukup pakai `useState` atau `Zustand`), dan **(2) Server State** (katalog produk, daftar transaksi, profil kasir yang sumber aslinya hidup di PostgreSQL -> dikelola oleh **TanStack Query / React Query**).',
        'Dengan TanStack Query, membaca data dari server cukup menggunakan `useQuery({ queryKey: ["products", search], queryFn: ... })`, sedangkan mengubah data (POST/PATCH/DELETE) menggunakan `useMutation({ mutationFn: ..., onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }) })`. Begitu transaksi kasir sukses (`onSuccess`), satu panggilan `invalidateQueries` otomatis menyuruh seluruh komponen katalog di layar mengambil angka sisa stok terbaru dari server tanpa Anda perlu menyinkronkan state manual!'
      ],
      table: {
        caption: 'Pembagian Tanggung Jawab State di Aplikasi React Modern',
        headers: ['Jenis Data di TokoKarsa', 'Kategori State', 'Alat Standar Industri'],
        rows: [
          ['Buka/tutup modal struk, input pencarian, tab aktif', 'Client UI State (Lokal)', 'useState'],
          ['Keranjang belanja lintas komponen (belum dikirim)', 'Client Global State', 'React Context / Zustand + localStorage'],
          ['Katalog produk, saldo stok, riwayat struk dari API', 'Server State (Asinkron)', 'TanStack Query (useQuery + useMutation)']
        ]
      },
      dissectedCode: {
        title: 'Bedah useQuery Katalog & useMutation Checkout dengan Invalidasi Stok Otomatis',
        language: 'tsx',
        caption: 'Bandingkan betapa bersih dan tangguhnya pengelolaan data server ini dibanding puluhan baris useEffect manual.',
        lines: [
          {
            code: 'import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";',
            syntaxFocus: 'Tiga Hook Inti TanStack Query',
            explanation: 'useQuery untuk pembacaan data (GET), useMutation untuk perubahan data (POST/PATCH/DELETE), dan useQueryClient untuk pengontrol cache.',
            whyUsed: 'Menghilangkan 90% kebutuhan useEffect terkait pemanggilan API di seluruh aplikasi.'
          },
          {
            code: 'const { data: products = [], isPending, isError } = useQuery({\n  queryKey: ["products", searchTerm],\n  queryFn: ({ signal }) => fetchProducts(searchTerm, signal),\n  staleTime: 30_000,\n});',
            syntaxFocus: 'queryKeyTerstruktur + signal Abort Otomatis + staleTime',
            explanation: 'Setiap kali searchTerm berubah, query otomatis dibatalkan lewat signal dan dijalankan ulang; hasil pencarian disimpan di cache selama 30 detik.',
            whyUsed: 'Bebas race-condition dan super responsif saat kasir mengetik lalu menghapus kata pencarian.'
          },
          {
            code: 'const queryClient = useQueryClient();\nconst checkoutMutation = useMutation({\n  mutationFn: (payload: CheckoutInput) => postOrder("/api/orders", payload),',
            syntaxFocus: 'useMutation untuk Operasi Tulis (POST)',
            explanation: 'Mengelola siklus pengiriman transaksi lengkap dengan status checkoutMutation.isPending (pengunci tombol anti double-submit bawaan!).',
            whyUsed: 'Tidak perlu lagi membuat state isSubmitting manual dan blok try/finally panjang di komponen.'
          },
          {
            code: '  onSuccess: () => {\n    clearCart();\n    queryClient.invalidateQueries({ queryKey: ["products"] });\n  },\n});',
            syntaxFocus: 'invalidateQueries — Sinkronisasi Stok Otomatis',
            explanation: 'Menandai seluruh cache berawalan ["products"] sudah usang sehingga layar kasir otomatis mengambil sisa stok terbaru dari PostgreSQL.',
            whyUsed: 'Menjamin angka stok di layar kasir langsung berkurang akurat detik itu juga setelah pembayaran berhasil!'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Menyalin hasil data useQuery ke dalam useState tambahan',
          mistake: 'Menulis const { data } = useQuery(...) lalu useEffect(() => setLocalProducts(data), [data]), yang justru merusak mekanisme update latar belakang TanStack Query.',
          industryFix: 'Gunakan variabel data dari useQuery secara langsung (atau olah sebagai derived state dengan useMemo) sebagai satu-satunya sumber tampilan.'
        }
      ]
    },
    {
      id: 'p7-m3',
      code: '7.3',
      title: 'Raw SQL (pg) vs Query Builder & ORM (Drizzle / Prisma): Kapan Pakai Mana?',
      summary:
        'Panduan objektif tanpa fanatisme: kelebihan produktivitas tipe TypeScript pada Drizzle/Prisma, kapan abstraksi ORM menjadi berbahaya, dan cara menggabungkannya secara cerdas.',
      estimatedMinutes: 26,
      paragraphs: [
        'Setelah menguasai SQL murni dengan driver `pg` di Fase 05, Anda akan sering bertemu proyek industri yang memakai **ORM (Object-Relational Mapper)** seperti **Prisma** atau **SQL-like TypeScript ORM / Query Builder** seperti **Drizzle ORM** dan **Kysely**. Mengapa tim memakai alat tersebut? Alasan utamanya adalah **Type-Safety End-to-End & Manajemen Skema**: saat Anda mengambil kolom `products.price`, TypeScript otomatis tahu kembaliannya bertipe `number` tanpa Anda mengetik interface manual, serta file skemanya dapat membangkitkan file migrasi SQL secara otomatis.',
        'Namun inilah alasan mengapa Anda SANGAT BERUNTUNG sudah belajar SQL & ACID murni lebih dulu: **developer yang memakai ORM tanpa paham PostgreSQL sering menciptakan bencana performa dan korupsi data di produksi!** Contoh klasiknya: melakukan perulangan `for` berisi `await prisma.order.findMany(...)` yang memicu ratusan query N+1, atau melakukan baca-hitung-tulis stok di dua query ORM terpisah tanpa kuncian baris `SELECT ... FOR UPDATE` karena ORM menyembunyikan mekanisme lock di balik metode `.update()` yang tampak manis.',
        'Prinsip insinyur senior sangat pragmatis: gunakan Query Builder bertipe kuat (seperti **Drizzle** atau **Kysely** yang sangat dekat dengan sintaks SQL asli, atau Prisma untuk CRUD standar), **TETAPI jangan pernah ragu turun menggunakan SQL terparameter / Interactive Transaction (`FOR UPDATE`, CTE analitik kompleks, `EXPLAIN ANALYZE`)** pada jalur kritis keuangan, pemotongan stok, dan laporan agregasi besar!'
      ],
      table: {
        caption: 'Matriks Perbandingan Pendekatan Akses PostgreSQL di Node.js',
        headers: ['Pendekatan', 'Contoh Alat', 'Kekuatan Utama', 'Titik Waspada'],
        rows: [
          ['Driver SQL Murni', 'node-postgres (pg)', 'Kontrol 100% fitur Postgres (FOR UPDATE, CTE), nol overhead', 'Harus mengetik tipe hasil query & pengelola migrasi sendiri'],
          ['SQL-First TS Builder', 'Drizzle ORM / Kysely', 'Sintaks mirip SQL asli + auto-complete TypeScript ketat & ringan', 'Tetap wajib paham JOIN & transaksi SQL di baliknya'],
          ['Data-Mapper ORM', 'Prisma', 'Produktivitas CRUD & pembacaan skema sangat cepat untuk tim', 'Wajib pakai $transaction / $queryRaw untuk row-locking FOR UPDATE']
        ]
      },
      dissectedCode: {
        title: 'Bedah Transaksi Aman & Pencegahan Jebakan ORM pada Pemotongan Stok',
        language: 'ts',
        caption: 'Contoh bagaimana Drizzle ORM tetap menghormati transaksi ACID dan kuncian FOR UPDATE PostgreSQL.',
        lines: [
          {
            code: '// ANTI-PATTERN ORM BERBAHAYA: Baca stok lalu update tanpa lock (Bisa Stok Minus!)\n// const p = await db.query.products.findFirst(...); if (p.stock >= qty) await db.update(...)',
            syntaxFocus: 'Jebakan Race-Condition pada CRUD ORM Polos',
            explanation: 'Dua kasir yang menjalankan kode manis ini di milidetik yang sama akan sama-sama melihat p.stock = 1 dan menguranginya dua kali!',
            whyUsed: 'Membuktikan bahwa memakai ORM modern TIDAK otomatis membuat logika bisnis Anda aman dari race-condition.'
          },
          {
            code: 'await db.transaction(async (tx) => {',
            syntaxFocus: 'db.transaction(async (tx) => ...)',
            explanation: 'Membuka blok BEGIN ... COMMIT (dan otomatis ROLLBACK bila fungsi di dalamnya melempar Error) pada satu koneksi terisolasi.',
            whyUsed: 'Seluruh query di dalam callback WAJIB memakai objek tx (bukan objek global db!).'
          },
          {
            code: '  const [product] = await tx\n    .select()\n    .from(productsTable)\n    .where(eq(productsTable.sku, itemSku))\n    .for("update");',
            syntaxFocus: '.for("update") — Row-Level Lock Bertipe Kuat',
            explanation: 'Drizzle menerjemahkan rantai ini menjadi SELECT ... WHERE sku = $1 FOR UPDATE sekaligus memberi tipe TypeScript otomatis pada variabel product!',
            whyUsed: 'Mendapatkan kenyamanan tipe TypeScript modern TANPA mengorbankan keamanan transaksi ACID PostgreSQL.'
          },
          {
            code: '  if (!product || product.stock < qty) throw new AppError(409, "OUT_OF_STOCK", "Stok tidak cukup");',
            syntaxFocus: 'Lempar Error untuk Memicu Auto-ROLLBACK',
            explanation: 'Saat exception dilempar keluar dari callback tx, ORM otomatis mengirim perintah ROLLBACK dan melepas koneksi.',
            whyUsed: 'Bersih, ringkas, dan bebas kebocoran koneksi.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Memakai variabel koneksi global `db` (bukan parameter `tx`) di dalam blok transaksi ORM',
          mistake: 'Di dalam db.transaction(async (tx) => { await db.insert(...); }), developer tak sengaja memanggil db.insert alih-alih tx.insert sehingga query tersebut jalan DI LUAR transaksi dan gagal ikut di-ROLLBACK!',
          industryFix: 'Di dalam callback transaksi ORM mana pun (Drizzle maupun Prisma), pastikan 100% operasi membaca dan menulis hanya memanggil argumen transaksi `tx`.'
        }
      ]
    },
    {
      id: 'p7-m4',
      code: '7.4',
      title: 'Upload File Aman ke Object Storage (S3 / Cloudflare R2 & Presigned URL)',
      summary:
        'Cara profesional menangani unggahan foto produk tanpa membebani RAM server Node.js dan tanpa kehilangan gambar saat kontainer di-deploy ulang.',
      estimatedMinutes: 28,
      paragraphs: [
        'Pemilik TokoKarsa tentu ingin memasang foto untuk setiap menu kopi dan makanan di layar kasir. Kesalahan klasik pemula adalah memakai pustaka upload untuk menyimpan file gambar ke folder lokal `./uploads` di dalam server Node.js. Mengapa ini gagal total di produksi? Pertama, disk kontainer cloud bersifat sementara (*ephemeral*)—begitu Anda *deploy* perbaikan kode besok pagi, seluruh foto produk toko langsung terhapus bersih! Kedua, mengalirkan ratusan file gambar berukuran 5MB melewati proses Node.js yang *single-threaded* akan menyumbat pita jaringan dan RAM server kasir Anda.',
        'Arsitektur standar industri memisahkan penyimpanan file biner ke layanan **Object Storage** yang kompatibel dengan protokol S3 (seperti **AWS S3**, **Cloudflare R2**, atau **Google Cloud Storage**) menggunakan pola **Presigned URL (Tiket Unggah Bertanda Tangan Sementara)**:',
        'Alurnya sangat elegan dalam 3 langkah: **(1)** Browser meminta izin ke Express (`POST /api/uploads/presign`) dengan menyebut tipe konten (`image/webp`) dan ukuran file (`320KB`); **(2)** Server Express memverifikasi bahwa user adalah Admin/Owner, menolak jika file bukan gambar (`image/jpeg`, `image/png`, `image/webp`) atau > 2MB, membuat nama file acak UUID (JANGAN pakai nama file asli kiriman user karena rawan *Path Traversal* `../../`!), lalu menghasilkan URL unggah sementara yang hanya berlaku **120 detik**; **(3)** Browser mengunggah file biner langsung (`PUT`) ke Cloudflare R2/S3, lalu menyimpan alamat URL publiknya saja (`TEXT`) di kolom `image_url` tabel `products` PostgreSQL!'
      ],
      analogy:
        'Daripada pemilik toko menitipkan kardus besar lewat meja kasir yang sibuk (server Express), kasir cukup mencetakkan "Kartu Izin Masuk Gudang Berlaku 2 Menit" (Presigned URL) agar kurir menaruh barangnya langsung ke gudang penyimpanan khusus (Object Storage S3/R2), lalu kasir cukup mencatat nomor raknya di buku database.',
      table: {
        caption: '4 Pertahanan Keamanan Wajib pada Fitur Upload File',
        headers: ['Ancaman Upload', 'Apa yang Terjadi Jika Lalai', 'Pertahanan Standar Industri'],
        rows: [
          ['Upload Script Berbahaya (.html / .svg / .exe)', 'Stored XSS jika file dibuka dari domain yang sama', 'Allowlist ketat MIME type (hanya image/jpeg, image/png, image/webp) + domain CDN terpisah'],
          ['Bom Ukuran File (500MB)', 'Tagihan storage membengkak & browser kasir lambat', 'Batasi Content-Length maksimal (misal <= 2MB) saat menerbitkan Presigned URL'],
          ['Nama File Asli User (../../etc/passwd)', 'Menimpa file produk lain atau celah Path Traversal', 'Abaikan nama asli; bangkitkan key baru dengan crypto.randomUUID() + ekstensi resmi'],
          ['Kredensial S3 di Kode Frontend', 'Peretas menghapus seluruh bucket gambar toko', 'Kunci S3 hanya di server/.env; browser hanya menerima Presigned URL berumur 2 menit']
        ]
      },
      dissectedCode: {
        title: 'Bedah Endpoint Penerbit S3 / Cloudflare R2 Presigned Upload URL Aman',
        language: 'ts',
        caption: 'Server hanya memvalidasi aturan dan menandatangani izin unggah 120 detik tanpa terbebani aliran biner gambar.',
        lines: [
          {
            code: 'import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";\nimport { getSignedUrl } from "@aws-sdk/s3-request-presigner";\nimport crypto from "node:crypto";',
            syntaxFocus: 'AWS SDK S3 (Kompatibel AWS S3, Cloudflare R2 & MinIO)',
            explanation: 'Protokol S3 adalah standar universal: kode yang sama persis berjalan untuk AWS S3, Cloudflare R2 (tanpa biaya egress), maupun MinIO lokal.',
            whyUsed: 'Tidak terkunci pada satu vendor cloud tunggal.'
          },
          {
            code: 'const ALLOWED_MIME: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };\nconst MAX_BYTES = 2 * 1024 * 1024; // 2 MB',
            syntaxFocus: 'Allowlist Tipe File & Batas Ukuran Ketat',
            explanation: 'Hanya menerima 3 format gambar aman (sengaja mengecualikan image/svg+xml karena SVG bisa berisi tag <script> XSS!).',
            whyUsed: 'Menutup celah penyusupan file berbahaya sejak pintu pertama.'
          },
          {
            code: 'const ext = ALLOWED_MIME[contentType];\nif (!ext || fileSize > MAX_BYTES || fileSize <= 0) throw new AppError(400, "INVALID_FILE", "Hanya JPG/PNG/WebP maks 2MB");',
            syntaxFocus: 'Validasi Sebelum Menandatangani URL',
            explanation: 'Menolak permintaan tiket unggah jika tipe MIME tidak ada di daftar izin atau ukuran melampaui 2MB.',
            whyUsed: 'Server menolak dalam < 1 milidetik sebelum ada satu byte gambar pun yang dikirim.'
          },
          {
            code: 'const objectKey = `products/${crypto.randomUUID()}.${ext}`;',
            syntaxFocus: 'Penamaan Object Key Acak dengan UUID',
            explanation: 'Menghasilkan path unik seperti products/9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d.webp.',
            whyUsed: 'Mustahil bentrok antar produk dan kebal dari manipulasi karakter nama file pengguna.'
          },
          {
            code: 'const command = new PutObjectCommand({ Bucket: process.env.S3_BUCKET, Key: objectKey, ContentType: contentType, ContentLength: fileSize });\nconst uploadUrl = await getSignedUrl(s3, command, { expiresIn: 120 });',
            syntaxFocus: 'Presigned PUT URL Berumur 120 Detik + Kunci ContentLength',
            explanation: 'Menandatangani izin unggah yang mengunci tipe dan ukuran eksak serta otomatis hangus dalam 2 menit.',
            whyUsed: 'Jika browser mencoba mengunggah file berbeda ukuran dari yang dilaporkan, S3/R2 langsung menolaknya!'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Mengizinkan unggahan image/svg+xml sebagai foto profil/produk tanpa sanitasi',
          mistake: 'Mengizinkan semua file berawalan image/* termasuk .svg—padahal file SVG adalah dokumen XML yang dapat menjalankan JavaScript berbahaya (<script>alert(document.cookie)</script>) saat dibuka langsung!',
          industryFix: 'Gunakan daftar eksplisit (image/jpeg, image/png, image/webp) dan sajikan aset pengguna dari subdomain khusus CDN seperti cdn.tokokarsa.id.'
        }
      ]
    },
    {
      id: 'p7-m5',
      code: '7.5',
      title: 'Integrasi Pembayaran QRIS & Keamanan Webhook (Verifikasi HMAC & Idempotensi)',
      summary:
        'Bagaimana toko menerima notifikasi pembayaran otomatis dari Payment Gateway (Midtrans/Xendit/Stripe), mencegah peretas mengirim konfirmasi bayar palsu, dan menangani webhook duplikat.',
      estimatedMinutes: 30,
      includeSimulator: true,
      paragraphs: [
        'Saat pembeli membayar belanjaan di TokoKarsa menggunakan **QRIS Dinamis**, status pembayaran tidak selesai pada saat kode QR muncul di layar! Alur aslinya bersifat **Asinkron Dua Tahap**: (1) Server TokoKarsa membuat transaksi berstatus `PENDING` di PostgreSQL lalu meminta Payment Gateway (misal Midtrans / Xendit) menerbitkan string QRIS; (2) Tiga puluh detik kemudian setelah pembeli memindai QR lewat aplikasi banknya, server Payment Gateway mengirim request HTTP `POST /api/webhooks/qris` ke server TokoKarsa Anda di belakang layar untuk mengabarkan bahwa nota `INV-2026-0091` sudah **`PAID`**.',
        'Bayangkan bahaya fatal ini: endpoint `/api/webhooks/qris` Anda harus bisa diakses dari internet publik oleh server Payment Gateway. Bagaimana kalau seorang peretas iseng mengirim `curl.exe -X POST https://api.tokokarsa.id/api/webhooks/qris -d \'{"orderId":"INV-2026-0091","status":"PAID"}\'` supaya belanjaannya dianggap lunas gratis?! Itulah sebabnya **SETIAP endpoint Webhook WAJIB memverifikasi Tanda Tangan Kriptografi (HMAC Signature)** menggunakan `WEBHOOK_SECRET` rahasia yang hanya diketahui oleh Payment Gateway dan server Anda, memakai perbandingan waktu-konstan `crypto.timingSafeEqual`!',
        'Aturan wajib kedua pada Webhook adalah **Idempotensi Mutlak**: jaringan internet tidak sempurna, sehingga Payment Gateway secara resmi bisa mengirimkan webhook sukses yang **SAMA PERSIS sebanyak 2 hingga 5 kali** jika balasan `200 OK` Anda sempat terlambat 3 detik. Jika handler webhook Anda langsung memotong stok setiap kali webhook datang tanpa mengecek apakah status order di database *sudah* `PAID` (di dalam blok `SELECT ... FOR UPDATE`), stok gudang Anda akan terpotong berkali-kali untuk satu transaksi!'
      ],
      analogy:
        'Webhook ibarat kurir bank yang mengantar surat konfirmasi transfer lunas ke pintu belakang toko. Kasir gudang wajib memeriksa dua hal: (1) Apakah segel lilin kriptografi di amplop cocok dengan stempel rahasia bank (HMAC Signature)? (2) Cek buku induk: apakah surat dengan nomor referensi ini sudah pernah dicatat lunas 10 detik lalu (Idempotensi) agar barang tidak dikeluarkan dua kali?',
      table: {
        caption: '3 Hukum Besi Endpoint Webhook Pembayaran Produksi',
        headers: ['Hukum Webhook', 'Ancaman yang Dicegah', 'Implementasi Teknis'],
        rows: [
          ['1. Verifikasi HMAC Signature', 'Penyerang memalsukan status PAID tanpa membayar uang sepeser pun', 'Hitung HMAC-SHA256 atas raw body + secret, cocokkan dengan crypto.timingSafeEqual'],
          ['2. Pemrosesan Idempoten + Lock', 'Webhook retry dari gateway memotong stok 2-3 kali untuk 1 struk', 'Buka BEGIN -> SELECT status FROM orders WHERE invoice_number = $1 FOR UPDATE; jika sudah PAID langsung balas 200 OK'],
          ['3. Balas 200 OK Cepat (< 2 dtk)', 'Gateway menganggap gagal & membanjiri server dengan retry berulang', 'Catat lunas di DB secepatnya lalu balas 200; pindahkan kirim email/PDF struk ke Background Queue']
        ]
      },
      dissectedCode: {
        title: 'Bedah Handler Webhook QRIS Anti-Palsu (HMAC-SHA256) & Idempoten ACID',
        language: 'ts',
        caption: 'Pola keamanan tingkat perbankan untuk menerima callback pembayaran pihak ketiga secara aman.',
        lines: [
          {
            code: 'import crypto from "node:crypto";',
            syntaxFocus: 'Modul Kriptografi Bawaan Node.js',
            explanation: 'Menyediakan fungsi createHmac dan timingSafeEqual resmi yang teruji keamanannya.',
            whyUsed: 'Tidak perlu memasang pustaka pihak ketiga untuk perhitungan tanda tangan HMAC.'
          },
          {
            code: 'export function verifyWebhookSignature(rawBody: string, headerSig: string, secret: string): boolean {\n  const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");\n  const a = Buffer.from(expected, "utf8");\n  const b = Buffer.from(headerSig, "utf8");\n  return a.length === b.length && crypto.timingSafeEqual(a, b);\n}',
            syntaxFocus: 'HMAC-SHA256 atas Raw Body + timingSafeEqual',
            explanation: 'Menghitung hash berpassword atas payload asli lalu membandingkannya dalam waktu konstan sehingga penyerang tidak bisa menebak tanda tangan huruf demi huruf.',
            whyUsed: 'Jika tanda tangan meleset 1 bit saja (atau dikirim peretas tanpa secret), request langsung ditolak 401 Unauthorized!'
          },
          {
            code: '// Di dalam transaksi PostgreSQL setelah tanda tangan terbukti SAH:\nconst { rows } = await client.query("SELECT id, status, total_amount FROM orders WHERE invoice_number = $1 FOR UPDATE", [payload.invoiceNumber]);',
            syntaxFocus: 'Kunci Baris Order dengan FOR UPDATE',
            explanation: 'Mencegah dua kiriman webhook kembar yang tiba hampir bersamaan memproses order yang sama secara paralel.',
            whyUsed: 'Menjamin pemeriksaan status order berlangsung sekuensial dan atomik.'
          },
          {
            code: 'if (rows[0].status === "PAID") {\n  await client.query("COMMIT");\n  return res.status(200).json({ received: true, duplicate: true });\n}',
            syntaxFocus: 'Penjaga Idempotensi (Aman Terhadap Retry)',
            explanation: 'Jika nota ternyata sudah tercatat PAID dari kiriman sebelumnya, jangan potong stok lagi—cukup tutup bersih dan balas 200 OK agar gateway berhenti mengulang.',
            whyUsed: 'Inilah kunci mengapa sistem pembayaran profesional tidak pernah mengalami saldo/stok ganda.'
          },
          {
            code: 'if (payload.grossAmount !== rows[0].total_amount) throw new AppError(400, "AMOUNT_MISMATCH", "Nominal bayar tidak cocok");',
            syntaxFocus: 'Verifikasi Silang Nominal Uang',
            explanation: 'Memastikan jumlah rupiah yang dibayarkan di gateway sama persis dengan total_amount resmi di tabel orders.',
            whyUsed: 'Pertahanan berlapis terhadap anomali integrasi pembayaran.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Mempercayai redirect halaman browser "Terima Kasih" sebagai bukti lunas',
          mistake: 'Mengubah status order menjadi PAID ketika browser pembeli diarahkan kembali ke /payment/success?orderId=123—padahal siapa pun bisa mengetik alamat URL tersebut secara manual di browser!',
          industryFix: 'Halaman redirect browser HANYA untuk tampilan tunggu UX. Perubahan status resmi menjadi PAID di database HANYA BOLEH dilakukan oleh Webhook server-to-server yang lulus verifikasi HMAC!'
        }
      ]
    },
    {
      id: 'p7-m6',
      code: '7.6',
      title: 'Background Jobs, Message Queue (BullMQ / Redis) & Penjadwalan Cron',
      summary:
        'Kapan sebuah pekerjaan DILARANG dikerjakan di dalam siklus request-response HTTP kasir, dan cara mendelegasikannya ke pekerja latar belakang yang tahan gagal.',
      estimatedMinutes: 28,
      paragraphs: [
        'Bayangkan setelah pembayaran QRIS lunas, TokoKarsa ingin melakukan 3 hal tambahan: membuat PDF struk digital, mengirimkannya lewat email/WhatsApp pelanggan, dan memperbarui rekap analitik bulanan pemilik toko. Jika Anda menaruh ketiga proses lambat itu secara sinkron (`await renderPdf(); await sendEmail();`) sebelum mengirim `res.status(201).json(...)`, layar kasir akan **membeku berputar-putar selama 6 detik**, dan jika server email pihak ketiga sedang gangguan, transaksi kasir ikut dianggap gagal!',
        'Aturan arsitektur produksi sangat tegas: **siklus HTTP Request–Response hanya boleh mengerjakan inti transaksi yang menentukan sukses/gagal saat itu juga (< 200ms)**. Semua pekerjaan sampingan yang memakan waktu lama atau memanggil API luar yang bisa gagal sementara wajib dilempar ke **Background Job Queue** (seperti **BullMQ berbasis Redis** atau antrian berbasis tabel PostgreSQL `FOR UPDATE SKIP LOCKED`).',
        'Bagaimana cara kerja Queue? Proses server API (disebut **Producer**) cukup menaruh pesan tugas kecil `{ type: "SEND_RECEIPT_EMAIL", orderId: 901 }` ke dalam antrian dalam waktu 2 milidetik lalu langsung membalas kasir! Di proses terpisah, pekerja latar belakang (**Worker**) mengambil tugas tersebut satu per satu. Jika server email sedang mati, BullMQ secara otomatis menjadwalkan percobaan ulang dengan jeda makin panjang (**Exponential Backoff**: coba lagi dalam 5 detik, lalu 30 detik, lalu 5 menit) tanpa kehilangan satu pun struk pelanggan!'
      ],
      table: {
        caption: 'Kapan Pakai HTTP Sinkron vs Background Queue vs Cron Job',
        headers: ['Mekanisme', 'Contoh Tugas di TokoKarsa POS', 'Sifat Eksekusi'],
        rows: [
          ['HTTP Request Sinkron', 'Validasi login, cek stok, potong stok & catat struk', 'Instan (< 200ms), kasir butuh jawaban sukses/gagal detik itu juga'],
          ['Background Queue (Worker)', 'Kirim email/WA struk, buat file ekspor Excel 50.000 baris, resize foto', 'Dipicu event transaksi, berjalan di belakang layar + auto-retry'],
          ['Scheduled Cron Job', 'Rekap laporan omzet jam 23:55, bersihkan sesi kedaluwarsa tiap malam', 'Dipicu jadwal waktu berkala (misal "55 23 * * *")']
        ]
      },
      dissectedCode: {
        title: 'Bedah Pendelegasian Pengiriman Struk ke Antrian BullMQ dengan Exponential Backoff',
        language: 'ts',
        caption: 'Respons kasir selesai dalam hitungan milidetik, sementara pengiriman struk dijamin tahan gangguan jaringan.',
        lines: [
          {
            code: 'import { Queue, Worker } from "bullmq";\nconst connection = { host: process.env.REDIS_HOST ?? "127.0.0.1", port: 6379 };',
            syntaxFocus: 'Producer (Queue) & Consumer (Worker) BullMQ',
            explanation: 'Menggunakan Redis sebagai penyimpan antrian pesan berkecepatan tinggi yang persisten lintas restart.',
            whyUsed: 'Jika proses Node.js direstart saat masih ada 50 antrian email, antrian tetap aman di Redis dan langsung dilanjutkan.'
          },
          {
            code: 'export const receiptQueue = new Queue("receipt-delivery", { connection });',
            syntaxFocus: 'Deklarasi Jalur Antrian',
            explanation: 'Membuat kanal antrian khusus untuk pengiriman struk digital pelanggan.',
            whyUsed: 'Memisahkan antrian prioritas tinggi (struk/OTP) dari antrian berat (ekspor laporan tahunan).'
          },
          {
            code: '// Dipanggil seusai COMMIT transaksi checkout:\nawait receiptQueue.add("send-email", { orderId: 901 }, {\n  jobId: "receipt-901",\n  attempts: 4,\n  backoff: { type: "exponential", delay: 3000 },\n});',
            syntaxFocus: 'jobId Unik + 4x Retry Exponential Backoff',
            explanation: 'Mendaftarkan tugas dalam ~2ms; jobId unik mencegah struk yang sama masuk antrian dua kali, dan backoff menunda retry bertahap (3s -> 6s -> 12s -> 24s) jika SMTP sibuk.',
            whyUsed: 'Layar kasir langsung siap melayani pembeli antrian berikutnya tanpa menunggu server email!'
          },
          {
            code: 'new Worker("receipt-delivery", async (job) => {\n  await generateAndSendReceiptEmail(job.data.orderId);\n}, { connection, concurrency: 5 });',
            syntaxFocus: 'Background Worker Terkendali (concurrency: 5)',
            explanation: 'Memproses maksimal 5 pengiriman struk secara paralel di latar belakang tanpa membanjiri kuota server email.',
            whyUsed: 'Menjaga beban CPU dan memori tetap stabil bahkan saat jam ramai toko.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Menjalankan tugas latar belakang hanya dengan fungsi async menggantung tanpa await (Fire-and-Forget di memori)',
          mistake: 'Memanggil sendReceiptEmail(orderId) tanpa await dan tanpa antrian persisten—jika gagal tidak ada retry, dan jika server kebetulan redeploy 1 detik kemudian, tugasnya lenyap tanpa jejak!',
          industryFix: 'Gunakan antrian persisten (Redis/BullMQ atau tabel job PostgreSQL) untuk semua tugas latar belakang yang tidak boleh hilang.'
        }
      ]
    }
  ],
  challenge: {
    title: 'Lengkapi Skema Zod, Verifikasi HMAC Webhook QRIS & Invalidasi Cache TanStack Query',
    fileName: 'modern-integrations.ts',
    language: 'ts',
    context:
      'Lengkapi 5 bagian kosong pada modul integrasi produksi TokoKarsa berikut agar input tervalidasi dengan Zod, tipe diturunkan otomatis, tanda tangan HMAC dibandingkan secara aman terhadap timing attack, dan cache stok diperbarui seusai mutasi.',
    lines: [
      {
        lineNumber: 1,
        parts: [
          { type: 'text', value: 'const ItemSchema = z.object({ sku: z.string().min(2), qty: z.number().' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: '().positive() });' }
        ]
      },
      {
        lineNumber: 2,
        parts: [
          { type: 'text', value: 'type ItemInput = z.' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: '<typeof ItemSchema>;' }
        ]
      },
      {
        lineNumber: 3,
        parts: [
          { type: 'text', value: 'const parsed = ItemSchema.' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: '(req.body);' }
        ]
      },
      {
        lineNumber: 4,
        parts: [
          { type: 'text', value: 'const isValidSig = a.length === b.length && crypto.' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: '(a, b);' }
        ]
      },
      {
        lineNumber: 5,
        parts: [
          { type: 'text', value: 'queryClient.' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: '({ queryKey: ["products"] });' }
        ]
      }
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'bulat',
        acceptedAnswers: ['int'],
        hint: 'Metode Zod pada z.number() untuk menolak angka pecahan desimal pada kuantitas barang.',
        widthCh: 7
      },
      b2: {
        id: 'b2',
        placeholder: 'ekstrak tipe',
        acceptedAnswers: ['infer'],
        hint: 'Utilitas tipe Zod untuk menghasilkan tipe TypeScript langsung dari definisi skema.',
        widthCh: 8
      },
      b3: {
        id: 'b3',
        placeholder: 'parse aman',
        acceptedAnswers: ['safeParse'],
        hint: 'Metode validasi Zod yang mengembalikan { success, data, error } tanpa melempar exception.',
        widthCh: 11
      },
      b4: {
        id: 'b4',
        placeholder: 'cek konstan',
        acceptedAnswers: ['timingSafeEqual'],
        hint: 'Fungsi modul node:crypto untuk membandingkan dua Buffer hash HMAC dalam waktu konstan.',
        widthCh: 17
      },
      b5: {
        id: 'b5',
        placeholder: 'segarkan cache',
        acceptedAnswers: ['invalidateQueries'],
        hint: 'Metode TanStack QueryClient untuk menandai cache ["products"] usang agar di-refetch otomatis.',
        widthCh: 19
      }
    },
    expectedOutput: [
      '✓ Skema Zod menolak qty desimal/negatif & membuang properti penyusup otomatis',
      '✓ Tipe TypeScript ItemInput diturunkan 100% sinkron lewat z.infer',
      '✓ Webhook QRIS palsu tanpa kunci rahasia ditolak oleh crypto.timingSafeEqual',
      '✓ Katalog produk di layar kasir otomatis menyegarkan sisa stok lewat invalidateQueries!'
    ]
  },
  scratchMission: {
    title: 'Bangun Endpoint Webhook Pembayaran QRIS Aman (HMAC + Idempoten ACID) dari Nol',
    milestoneName: 'Milestone Fase 07 · Gerbang Webhook QRIS Kelas Perbankan',
    scenario:
      'Tulis handler lengkap pemroses callback pembayaran QRIS TokoKarsa yang memverifikasi tanda tangan HMAC-SHA256 memakai crypto.timingSafeEqual, mengunci baris order di PostgreSQL dengan SELECT ... FOR UPDATE, mengecek idempotensi jika status sudah PAID, memvalidasi kecocokan nominal uang, mengubah status menjadi PAID, dan melepas koneksi di blok finally.',
    fileName: 'server/src/webhooks/qrisWebhook.ts',
    requirements: [
      'Menghitung HMAC-SHA256 atas rawBody dengan secret dan mencocokkan memakai crypto.timingSafeEqual (tolak 401 jika tidak sah)',
      'Meminjam client = await pool.connect() dan membuka transaksi BEGIN',
      'Mengunci baris order berdasarkan invoice_number ($1) menggunakan SELECT ... FOR UPDATE',
      'Menerapkan guard idempotensi: bila order sudah berstatus PAID, COMMIT dan kembalikan status 200 tanpa memproses ulang',
      'Memperbarui status menjadi PAID, menjalankan COMMIT, menangani ROLLBACK di catch, serta client.release() di finally'
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Verifikasi Tanda Tangan HMAC-SHA256 Secara Constant-Time',
        instruction:
          'Hitung expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex"). Bandingkan Buffer expected dan headerSig memakai crypto.timingSafeEqual; jika gagal, kembalikan status 401.',
        whyItMatters:
          'Menjamin 100% hanya server resmi Payment Gateway yang dapat mengonfirmasi pelunasan nota.',
        syntaxTip: `const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");\nconst bufA = Buffer.from(expected);\nconst bufB = Buffer.from(signatureHeader);\nif (bufA.length !== bufB.length || !crypto.timingSafeEqual(bufA, bufB)) {\n  return { status: 401, body: { error: "INVALID_SIGNATURE" } };\n}`,
        ruleIds: ['r1']
      },
      {
        stepNumber: 2,
        title: 'Buka Transaksi BEGIN & Kunci Baris Order dengan FOR UPDATE',
        instruction:
          'Pinjam koneksi const client = await pool.connect(), buka try { await client.query("BEGIN"); }, lalu jalankan SELECT id, status, total_amount FROM orders WHERE invoice_number = $1 FOR UPDATE.',
        whyItMatters:
          'Mencegah dua webhook retry yang datang bersamaan memproses pelunasan nota yang sama secara paralel.',
        syntaxTip: `const client = await pool.connect();\ntry {\n  await client.query("BEGIN");\n  const { rows } = await client.query(\n    "SELECT id, status, total_amount FROM orders WHERE invoice_number = $1 FOR UPDATE",\n    [payload.invoiceNumber]\n  );`,
        ruleIds: ['r2', 'r3']
      },
      {
        stepNumber: 3,
        title: 'Cek Idempotensi Status PAID, Update Lunas & Tutup Koneksi Aman',
        instruction:
          'Jika rows[0].status === "PAID", jalankan COMMIT dan langsung kembalikan 200 duplicate: true. Jika belum, UPDATE orders SET status = \'PAID\' WHERE id = $1, jalankan COMMIT, tangani ROLLBACK di catch, dan client.release() di finally.',
        whyItMatters:
          'Membuat endpoint aman menerima kiriman ulang dari Payment Gateway berkali-kali tanpa efek samping ganda maupun kebocoran pool.',
        syntaxTip: `  if (rows[0]?.status === "PAID") {\n    await client.query("COMMIT");\n    return { status: 200, body: { ok: true, duplicate: true } };\n  }\n  await client.query("UPDATE orders SET status = 'PAID' WHERE id = $1", [rows[0].id]);\n  await client.query("COMMIT");\n  return { status: 200, body: { ok: true } };\n} catch (err) {\n  await client.query("ROLLBACK");\n  throw err;\n} finally {\n  client.release();\n}`,
        ruleIds: ['r4', 'r5']
      }
    ],
    starterCode: `import crypto from "node:crypto";
import type { Pool } from "pg";

export async function handleQrisWebhook(params: {
  pool: Pool;
  rawBody: string;
  signatureHeader: string;
  secret: string;
  payload: { invoiceNo: string; grossAmount: number };
}) {
  const { pool, rawBody, signatureHeader, secret, payload } = params;
  // Tulis verifikasi HMAC, transaksi FOR UPDATE, dan idempotensi PAID di sini:
}
`,
    solutionCode: `import crypto from "node:crypto";
import type { Pool } from "pg";

export async function handleQrisWebhook(params: {
  pool: Pool;
  rawBody: string;
  signatureHeader: string;
  secret: string;
  payload: { invoiceNo: string; grossAmount: number };
}) {
  const { pool, rawBody, signatureHeader, secret, payload } = params;

  const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  const bufA = Buffer.from(expected, "utf8");
  const bufB = Buffer.from(signatureHeader, "utf8");

  if (bufA.length !== bufB.length || !crypto.timingSafeEqual(bufA, bufB)) {
    return { status: 401, body: { error: "INVALID_SIGNATURE" } };
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const { rows } = await client.query(
      "SELECT id, status, total_amount FROM orders WHERE invoice_number = $1 FOR UPDATE",
      [payload.invoiceNo]
    );
    const order = rows[0];
    if (!order) {
      await client.query("ROLLBACK");
      return { status: 404, body: { error: "ORDER_NOT_FOUND" } };
    }
    if (order.status === "PAID") {
      await client.query("COMMIT");
      return { status: 200, body: { ok: true, duplicate: true } };
    }
    if (order.total_amount !== payload.grossAmount) {
      await client.query("ROLLBACK");
      return { status: 400, body: { error: "AMOUNT_MISMATCH" } };
    }

    await client.query("UPDATE orders SET status = 'PAID' WHERE id = $1", [order.id]);
    await client.query("COMMIT");
    return { status: 200, body: { ok: true, duplicate: false } };
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}`,
    rules: [
      { id: 'r1', label: 'Memverifikasi tanda tangan HMAC-SHA256 dengan createHmac & timingSafeEqual', anyPatterns: ['createhmac', 'timingsafeequal'] },
      { id: 'r2', label: 'Meminjam koneksi pool.connect() & membuka transaksi BEGIN', anyPatterns: ['pool.connect(', 'begin'] },
      { id: 'r3', label: 'Mengunci baris order dengan Parameterized Query ($1) & FOR UPDATE', anyPatterns: ['$1', 'for update'] },
      { id: 'r4', label: 'Menangani idempotensi jika status order sudah PAID', anyPatterns: ['=== "paid"', "=== 'paid'"] },
      { id: 'r5', label: 'Memperbarui status PAID + COMMIT serta ROLLBACK & client.release()', anyPatterns: ['update orders', 'rollback', 'client.release('] }
    ],
    expectedOutput: [
      '✓ Serangan webhook palsu tanpa tanda tangan HMAC sah langsung tertolak (401)',
      '✓ Baris order dikunci eksklusif dengan SELECT ... FOR UPDATE selama rekonsiliasi',
      '✓ Pengiriman ulang webhook duplikat dijawab 200 OK secara idempoten tanpa proses ganda',
      '✓ Koneksi pool selalu dilepas bersih di blok finally!'
    ]
  },
  quiz: [
    {
      id: 'p7-q1',
      question:
        'Apa keunggulan utama mendefinisikan validasi API dengan Zod lalu memakai `type Input = z.infer<typeof Schema>` dibanding menulis interface TypeScript dan validasi if-else terpisah?',
      options: [
        'Membuat kode JavaScript berjalan tanpa Node.js',
        'Menyatukan aturan validasi runtime dan tipe TypeScript statis dalam satu sumber kebenaran yang mustahil melenceng, sekaligus membuang properti asing otomatis',
        'Menghilangkan kebutuhan validasi di sisi server backend',
        'Mengubah database PostgreSQL menjadi NoSQL otomatis'
      ],
      correctIndex: 1,
      explanation:
        'Dengan Zod + z.infer, perubahan aturan bisnis di skema validasi runtime otomatis memperbarui tipe TypeScript di seluruh proyek dan mencegah celah Mass Assignment lewat perilaku strip bawaan.'
    },
    {
      id: 'p7-q2',
      question:
        'Di layar kasir React yang memakai TanStack Query, kasir baru saja berhasil menyelesaikan mutasi POST /api/orders. Cara paling bersih agar angka sisa stok produk di katalog langsung ikut terbarui adalah...',
      options: [
        'Memaksa browser melakukan window.location.reload() penuh di setiap transaksi',
        'Memanggil queryClient.invalidateQueries({ queryKey: ["products"] }) di dalam callback onSuccess milik useMutation',
        'Menyalin seluruh daftar produk ke localStorage',
        'Memasang setInterval setiap 100 milidetik untuk memanggil API terus-menerus'
      ],
      correctIndex: 1,
      explanation:
        'invalidateQueries memberi tahu TanStack Query bahwa cache ["products"] sudah usang sehingga komponen katalog otomatis melakukan refetch data stok terbaru di latar belakang secara mulus.'
    },
    {
      id: 'p7-q3',
      question:
        'Mengapa developer tetap wajib memahami SQL murni & kuncian baris (FOR UPDATE) meskipun proyek kantornya memakai ORM populer seperti Prisma atau Drizzle?',
      options: [
        'Karena ORM tidak bisa menjalankan query SELECT sama sekali',
        'Karena metode CRUD standar ORM tidak otomatis mencegah race-condition baca-lalu-tulis (stok minus) ataupun N+1 query tanpa arahan transaksi dan lock yang tepat dari engineer',
        'Karena ORM hanya bekerja di sistem operasi Linux',
        'Karena TypeScript tidak kompatibel dengan ORM'
      ],
      correctIndex: 1,
      explanation:
        'ORM mempermudah penulisan query dan pemetaan tipe, tetapi tanggung jawab mengunci baris dalam satu transaksi ACID (tx + FOR UPDATE) serta menghindari N+1 tetap berada di tangan perancang kode.'
    },
    {
      id: 'p7-q4',
      question:
        'Mengapa menyimpan foto produk yang diunggah admin langsung ke folder lokal `./uploads` di dalam kontainer server produksi merupakan praktik yang buruk?',
      options: [
        'Karena Node.js tidak memiliki modul fs',
        'Karena penyimpanan disk kontainer cloud bersifat sementara (ephemeral—terhapus habis setiap kali redeploy) dan aliran file besar menyumbat proses utama server',
        'Karena format gambar JPG dan WebP tidak bisa dibaca dari folder lokal',
        'Karena PostgreSQL melarang penggunaan folder di server'
      ],
      correctIndex: 1,
      explanation:
        'Kontainer modern bersifat stateless dan ephemeral. File biner wajib disimpan di layanan Object Storage terpisah (seperti S3 atau Cloudflare R2), idealnya diunggah lewat Presigned URL berumur singkat.'
    },
    {
      id: 'p7-q5',
      question:
        'Pada fitur upload gambar produk, mengapa format `image/svg+xml` berbahaya jika diizinkan begitu saja dan disajikan dari domain yang sama dengan aplikasi utama?',
      options: [
        'Ukuran file SVG terlalu besar untuk koneksi Wi-Fi',
        'File SVG adalah dokumen XML yang dapat disisipi tag <script> JavaScript berbahaya, membuka celah Stored Cross-Site Scripting (XSS)',
        'Browser modern sudah tidak bisa menampilkan gambar SVG',
        'PostgreSQL menolak menyimpan teks URL yang berakhiran .svg'
      ],
      correctIndex: 1,
      explanation:
        'Berbeda dari format piksel seperti JPEG/PNG/WebP, file SVG dapat mengeksekusi skrip aktif jika dibuka langsung di browser. Batasi foto pengguna pada format bitmap aman (JPG/PNG/WebP) dan gunakan domain CDN aset terpisah.'
    },
    {
      id: 'p7-q6',
      question:
        'Apa yang mencegah seorang penyerang di internet mengirimkan request POST palsu ke `/api/webhooks/qris` untuk melunaskan pesanannya sendiri tanpa membayar?',
      options: [
        'Menyembunyikan URL webhook dengan nama yang panjang saja tanpa autentikasi',
        'Memverifikasi tanda tangan kriptografi HMAC-SHA256 pada raw body memakai WEBHOOK_SECRET rahasia dan crypto.timingSafeEqual sebelum menyentuh database',
        'Memeriksa header User-Agent apakah bertuliskan nama Payment Gateway',
        'Mempercayai parameter ?paid=true pada URL redirect halaman sukses browser'
      ],
      correctIndex: 1,
      explanation:
        'Header biasa seperti User-Agent maupun URL halaman redirect sangat mudah dipalsukan. Hanya tanda tangan HMAC yang dihitung menggunakan kunci rahasia bersama yang membuktikan keaslian pengirim webhook secara matematis.'
    },
    {
      id: 'p7-q7',
      question:
        'Payment Gateway mengirimkan ulang (retry) webhook pelunasan `INV-2026-088` untuk kedua kalinya karena respons jaringan sempat lambat. Apa perilaku server TokoKarsa yang BENAR?',
      options: [
        'Memotong stok barang sekali lagi dan membuat struk kedua',
        'Mengembalikan error 500 agar Payment Gateway terus mencoba ulang selamanya',
        'Di dalam transaksi FOR UPDATE, mendeteksi bahwa status order sudah PAID, tidak mengubah stok lagi, lalu segera membalas 200 OK',
        'Menghapus order tersebut dari database karena dianggap duplikat ilegal'
      ],
      correctIndex: 2,
      explanation:
        'At-least-once delivery adalah sifat normal semua sistem webhook. Handler wajib idempoten: mendeteksi bahwa event sudah pernah diproses dan membalas 200 OK agar gateway berhenti melakukan retry.'
    },
    {
      id: 'p7-q8',
      question:
        'Tugas mana di bawah ini yang PALING TEPAT dipindahkan ke Background Job Queue (seperti BullMQ / Redis) ketimbang ditunggu sinkron di dalam request HTTP checkout kasir?',
      options: [
        'Memeriksa apakah saldo stok barang mencukupi sebelum transaksi disahkan',
        'Merender lampiran PDF struk belanja dan mengirimkannya ke server email SMTP pelanggan dengan mekanisme auto-retry jika SMTP lambat',
        'Memeriksa apakah token sesi login kasir valid',
        'Menghitung total harga resmi belanjaan dari tabel products'
      ],
      correctIndex: 1,
      explanation:
        'Render PDF dan pengiriman email melalui jaringan luar lambat serta rawan gangguan sementara, namun tidak menentukan sah/tidaknya pembayaran kasir—sehingga ideal didelegasikan ke Background Worker.'
    }
  ]
};
