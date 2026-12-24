import type { RawPhaseModule } from '../types';

export const PHASE_4: RawPhaseModule = {
  id: 4,
  blockId: 'D',
  layer: 'Backend & Kontrak API · Node.js + Express',
  title: 'Backend Engineering: Node.js, REST API, Middleware & Validasi',
  shortTitle: 'Backend & REST API',
  subtitle:
    'Memahami batas kepercayaan server (Never Trust the Client), merancang kontrak REST API yang konsisten, membangun pipa middleware Express, validasi input runtime ketat, dan arsitektur berlapis.',
  estimatedMinutes: 145,
  posMilestone:
    'Server API TokoKarsa (Kontrak Endpoint Produk & Transaksi, Validasi Ketat, Idempotensi & Error Handler Terpusat)',
  objectives: [
    'Memahami arsitektur server Node.js dan prinsip keamanan fundamental "Never Trust the Client".',
    'Merancang kontrak REST API standar industri (penamaan resource, status code, pagination, idempotensi, dan skema error seragam).',
    'Menguasai alur pipa Middleware Express (req, res, next), urutan eksekusi, dan error handler 4-argumen.',
    'Menerapkan validasi input runtime yang tegas (schema validation) serta pemisahan lapisan Route -> Controller -> Service -> Repository.',
    'Mengelola variabel lingkungan (.env), konfigurasi CORS produksi, dan structured logging.'
  ],
  simulatorId: 'rest-api',
  simulatorTitle: 'Simulator Pipa Middleware Express & Trust Boundary',
  simulatorSubtitle:
    'Amati bagaimana setiap request melewati Auth, Validasi Input, dan Handler Transaksi — uji apa yang terjadi saat klien mencoba memanipulasi harga barang.',
  submodules: [
    {
      id: 'p4-m1',
      code: '4.1',
      title: 'Runtime Node.js, Arsitektur Server & Prinsip "Never Trust the Client"',
      summary:
        'Apa bedanya JavaScript di browser vs di server Node.js, apa itu Trust Boundary, dan mengapa harga barang tidak boleh pernah dipercaya dari kiriman frontend.',
      estimatedMinutes: 22,
      paragraphs: [
        'Node.js adalah lingkungan runtime yang menjalankan mesin JavaScript V8 (mesin yang sama dengan Chrome) di luar browser—langsung di atas sistem operasi server Linux/Windows. Karena berjalan di server, Node.js tidak memiliki objek window atau document (tidak ada layar DOM), melainkan memiliki akses langsung ke sistem file (fs), koneksi jaringan TCP/HTTP, variabel lingkungan rahasia (process.env), dan driver database PostgreSQL.',
        'Sifat utama Node.js adalah Single-Threaded Event-Driven Non-Blocking I/O. Satu proses Node.js dapat melayani ribuan koneksi kasir secara bersamaan selama ia tidak diblokir oleh komputasi CPU berat (seperti perulangan 1 miliar kali atau kompresi video di thread utama). Saat ada query PostgreSQL berlangsung 15 milidetik, Node.js tidak diam menunggu, melainkan langsung melayani request kasir lain hingga hasil database kembali ke Event Loop.',
        'Aturan keamanan nomor satu di seluruh rekayasa backend adalah: NEVER TRUST THE CLIENT (Jangan Pernah Percaya Kiriman Klien). Segala sesuatu yang berjalan di browser—kode React, TypeScript, validasi form, bahkan tombol yang disabled—berada sepenuhnya di bawah kendali pengguna. Siapa pun bisa membuka DevTools Network, menyalin perintah curl, lalu mengirim POST /api/orders dengan isi { "sku": "KOPI-01", "qty": 10, "unitPrice": 1, "total": 10 } secara langsung ke server Anda!',
        'Oleh karena itu, server backend adalah Trust Boundary (garis batas kepercayaan) dan satu-satunya hakim kebenaran bisnis. Frontend cukup mengirim identitas dan jumlah yang diinginkan ({ "items": [{ "sku": "KOPI-01", "qty": 2 }] }). Server backend-lah yang wajib mengambil harga asli dari database PostgreSQL, memverifikasi stok, menghitung total rupiah, dan menentukan apakah transaksi sah.'
      ],
      analogy:
        'Browser adalah formulir kertas yang diisi pembeli di meja depan, sedangkan Server Backend adalah loket kasir berkaca tebal di belakang. Kasir tidak boleh percaya kalau pembeli menulis sendiri "Total bayar: Rp100" di formulir—kasir wajib mengecek daftar harga resmi di sistem toko dan menghitung sendiri.',
      table: {
        caption: 'Pembagian Tanggung Jawab Klien (Frontend) vs Server (Backend)',
        headers: ['Tugas di TokoKarsa POS', 'Frontend (Browser)', 'Backend (Node.js + DB)'],
        rows: [
          ['Validasi form cepat (input kosong)', 'Wajib (demi UX cepat)', 'WAJIB ULANG (demi keamanan)'],
          ['Menghitung estimasi subtotal di layar', 'Boleh (hanya pratinjau)', 'WAJIB HITUNG ULANG dari harga DB'],
          ['Menyimpan API Key & Password DB', 'Jangan di sini (bisa dilihat user)', 'Simpan lewat process.env di server'],
          ['Memeriksa hak akses Owner vs Kasir', 'Hanya menyembunyikan tombol UI', 'WAJIB TOLAK (403) di middleware server']
        ]
      },
      dissectedCode: {
        title: 'Bedah Server HTTP Dasar & Perhitungan Harga di Sisi Server',
        language: 'ts',
        caption: 'Perhatikan bagaimana server mengabaikan harga kiriman klien dan mengambil sumber kebenaran dari katalog server.',
        lines: [
          {
            code: 'import express, { Request, Response } from "express";',
            syntaxFocus: 'Import Express & Tipe TS',
            explanation: 'Mengimpor framework web Express beserta tipe TypeScript untuk objek permintaan (Request) dan jawaban (Response).',
            whyUsed: 'Memberikan auto-complete dan pengecekan tipe pada req.body, req.params, dan res.status.'
          },
          {
            code: 'const app = express();',
            syntaxFocus: 'Instansiasi aplikasi Express',
            explanation: 'Membuat instance server HTTP utama tempat seluruh middleware dan rute API akan dipasang.',
            whyUsed: 'Menjadi titik pusat konfigurasi permintaan masuk.'
          },
          {
            code: 'app.use(express.json({ limit: "100kb" }));',
            syntaxFocus: 'express.json({ limit: "100kb" })',
            explanation: 'Middleware bawaan untuk mem-parsing body JSON menjadi req.body, dengan batas ukuran maksimal 100 KB.',
            whyUsed: 'Tanpa middleware ini req.body bernilai undefined; opsi limit mencegah serangan Denial of Service lewat kiriman JSON 500 MB.'
          },
          {
            code: 'app.post("/api/orders/preview", (req: Request, res: Response) => {',
            syntaxFocus: 'Route handler POST',
            explanation: 'Mendefinisikan endpoint yang menerima daftar item yang ingin dihitung oleh kasir.',
            whyUsed: 'Memisahkan jalur bisnis preview perhitungan secara eksplisit.'
          },
          {
            code: '  const { items } = req.body as { items: Array<{ sku: string; qty: number }> };',
            syntaxFocus: 'Hanya membaca sku & qty',
            explanation: 'Secara sengaja hanya mengekstrak sku dan qty, mengabaikan field unitPrice atau total seandainya dikirim klien.',
            whyUsed: 'Menutup total celah manipulasi harga (Price Tampering) dari browser atau Postman.'
          },
          {
            code: '  let serverTotal = 0;',
            syntaxFocus: 'Akumulator di sisi server',
            explanation: 'Memulai perhitungan total resmi dari nol menggunakan data harga resmi di server/database.',
            whyUsed: 'Semua angka finansial wajib dihitung di sisi belakang trust boundary.'
          },
          {
            code: '  for (const item of items) {',
            syntaxFocus: 'Iterasi verifikasi tiap item',
            explanation: 'Memeriksa keberadaan produk dan harga resmi untuk setiap SKU yang diminta.',
            whyUsed: 'Menjamin tidak ada SKU fiktif atau kuantitas negatif yang lolos.'
          },
          {
            code: '    const officialPrice = lookupOfficialPrice(item.sku);',
            syntaxFocus: 'Sumber kebenaran harga server',
            explanation: 'Mengambil harga asli dari tabel products di database berdasarkan SKU.',
            whyUsed: 'Kalaupun penyerang mengirim unitPrice: 1 di JSON, fungsi ini tetap memakai harga Rp28.000 dari DB.'
          },
          {
            code: '    if (officialPrice === null) return res.status(404).json({ error: { code: "SKU_NOT_FOUND", message: `SKU ${item.sku} tidak ditemukan` } });',
            syntaxFocus: 'Early return 404 Not Found',
            explanation: 'Langsung menghentikan proses dengan status 404 jika SKU tidak terdaftar (kata kunci return sangat penting!).',
            whyUsed: 'Tanpa return, Express akan lanjut mengeksekusi baris di bawahnya dan crash dengan error "Cannot set headers after they are sent".'
          },
          {
            code: '    serverTotal += officialPrice * item.qty;',
            syntaxFocus: 'Kalkulasi integer rupiah',
            explanation: 'Mengalikan harga resmi server dengan kuantitas yang sudah divalidasi.',
            whyUsed: 'Menghasilkan nilai total transaksi yang sah untuk dicatat di database dan struk.'
          },
          {
            code: '  }',
            syntaxFocus: 'Akhir loop verifikasi',
            explanation: 'Seluruh item telah tervalidasi dan dijumlahkan.',
            whyUsed: 'Siap mengembalikan hasil resmi ke frontend.'
          },
          {
            code: '  return res.status(200).json({ data: { totalAmount: serverTotal } });',
            syntaxFocus: 'Amplop respons konsisten',
            explanation: 'Mengirim status 200 OK beserta payload terbungkus properti data.',
            whyUsed: 'Memudahkan frontend membaca respons semua endpoint dengan pola seragam.'
          },
          {
            code: '});',
            syntaxFocus: 'Penutup route handler',
            explanation: 'Mengakhiri pendaftaran endpoint preview order.',
            whyUsed: 'Server siap mendengarkan koneksi masuk melalui app.listen(PORT).'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Lupa menaruh return saat mengirim res.status(400).json(...)',
          mistake: 'Fungsi terus berjalan ke baris berikutnya lalu mencoba mengirim res.json() kedua kali, menyebabkan server melempar ERR_HTTP_HEADERS_SENT.',
          industryFix: 'Biasakan selalu menulis return res.status(...).json(...) pada setiap respons keluar.'
        }
      ]
    },
    {
      id: 'p4-m2',
      code: '4.2',
      title: 'Desain Kontrak REST API: Resource, Pagination, Idempotensi & Error Schema',
      summary:
        'Merancang API yang rapi, mudah diprediksi frontend maupun AI, tahan terhadap klik ganda jaringan (Idempotency-Key), dan memiliki format error yang seragam.',
      estimatedMinutes: 25,
      paragraphs: [
        'API adalah perjanjian hukum (kontrak) antara Frontend dan Backend. Di arsitektur REST (Representational State Transfer), URL merepresentasikan KATA BENDA jamak (Resource) seperti /api/products atau /api/orders, sementara KATA KERJA diwakili oleh HTTP Method (GET ambil, POST buat baru, PATCH ubah sebagian, DELETE hapus). Hindari URL gaya RPC yang inkonsisten seperti /api/createNewProduct atau /api/get_order_by_id.',
        'Endpoint daftar seperti GET /api/orders TIDAK BOLEH langsung mengembalikan seluruh isi tabel database tanpa batas! Saat toko baru buka hanya ada 20 struk, tetapi setelah 1 tahun ada 500.000 struk—mengambil semuanya sekaligus akan membuat memori server dan browser langsung crash (OOM). Selalu rancang Pagination & Filtering sejak hari pertama: GET /api/orders?page=1&limit=20&status=PAID, lengkap dengan objek meta { page, limit, totalItems, totalPages }.',
        'Bagaimana melindungi pembayaran jika koneksi Wi-Fi kasir putus persis setelah server menyimpan order, tetapi sebelum jawaban 201 sempat sampai ke browser? Aplikasi kasir akan mengira gagal dan melakukan retry POST /api/orders yang sama. Tanpa perlindungan, pelanggan ditagih dua kali! Solusi standar industri perbankan dan POS adalah Idempotency-Key: klien membuat UUID unik per niat transaksi dan mengirimkannya di header Idempotency-Key. Jika server melihat kunci yang sama masuk lagi, server TIDAK membuat order baru, melainkan langsung mengembalikan hasil order pertama yang sudah tersimpan.',
        'Terakhir, seragamkan format JSON Error di seluruh endpoint. Jangan sampai satu endpoint mengembalikan { msg: "error" }, endpoint lain { error: "gagal" }, dan endpoint ketiga mengirim teks HTML mentah. Gunakan satu amplop baku: { "error": { "code": "INSUFFICIENT_STOCK", "message": "Stok Kopi sisa 2", "details": [...] } }.'
      ],
      table: {
        caption: 'Kontrak REST API Resmi TokoKarsa POS',
        headers: ['Method & Path', 'Tujuan Bisnis', 'Status Sukses', 'Status Error Umum'],
        rows: [
          ['GET /api/products?q=&page=1&limit=20', 'Cari & daftar katalog produk terpaginasi', '200 OK', '400 (limit invalid)'],
          ['POST /api/products', 'Tambah SKU produk baru (khusus Gudang/Owner)', '201 Created', '400, 403, 409 (SKU duplikat)'],
          ['PATCH /api/products/:id/stock', 'Penyesuaian stok masuk/keluar', '200 OK', '400, 404, 409'],
          ['POST /api/orders', 'Checkout transaksi kasir + Idempotency-Key', '201 Created', '400, 401, 409 (Stok kurang)'],
          ['GET /api/orders/:id', 'Ambil detail struk transaksi spesifik', '200 OK', '401, 403, 404']
        ]
      },
      dissectedCode: {
        title: 'Bedah Kontrak Pagination Aman & Idempotency-Key di Endpoint API',
        language: 'ts',
        caption: 'Membatasi limit query agar server tidak jebol dan menangani pengulangan request transaksi secara idempoten.',
        lines: [
          {
            code: 'export function parsePagination(query: Record<string, unknown>) {',
            syntaxFocus: 'Helper terpusat untuk query string',
            explanation: 'Memisahkan logika parsing parameter halaman agar bisa dipakai ulang di /api/products, /api/orders, dan /api/logs.',
            whyUsed: 'Mencegah duplikasi logika parsing yang sering tidak konsisten antar-endpoint.'
          },
          {
            code: '  const rawPage = Number(query.page ?? 1);',
            syntaxFocus: 'Default nilai halaman = 1',
            explanation: 'Mengonversi query string (yang selalu bertipe string di HTTP) menjadi angka dengan nilai baku 1.',
            whyUsed: 'Klien tidak wajib selalu menulis ?page=1 jika ingin halaman pertama.'
          },
          {
            code: '  const rawLimit = Number(query.limit ?? 20);',
            syntaxFocus: 'Default ukuran halaman = 20',
            explanation: 'Menetapkan jumlah item bawaan per halaman menjadi 20 baris.',
            whyUsed: 'Cukup nyaman dibaca di tabel tanpa membebani jaringan.'
          },
          {
            code: '  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;',
            syntaxFocus: 'Validasi integer positif',
            explanation: 'Menolak angka negatif, desimal, atau NaN (seperti ?page=abc atau ?page=-5) dan menjatuhkannya aman ke 1.',
            whyUsed: 'Mencegah SQL error "OFFSET must not be negative" di PostgreSQL.'
          },
          {
            code: '  const limit = Number.isInteger(rawLimit) ? Math.min(Math.max(rawLimit, 1), 100) : 20;',
            syntaxFocus: 'Clamping batas atas maksimal 100',
            explanation: 'Memaksa limit berada di rentang 1 sampai 100 walaupun klien mengirim ?limit=9999999.',
            whyUsed: 'Melindungi RAM server dan database dari eksploitasi pengambilan jutaan baris dalam satu request.'
          },
          {
            code: '  const offset = (page - 1) * limit;',
            syntaxFocus: 'Rumus SQL OFFSET',
            explanation: 'Menghitung berapa baris awal yang dilewati: halaman 1 melewati 0 baris, halaman 2 melewati 20 baris.',
            whyUsed: 'Langsung bisa diteruskan ke klausa LIMIT $1 OFFSET $2 di PostgreSQL.'
          },
          {
            code: '  return { page, limit, offset };',
            syntaxFocus: 'Kembalikan parameter bersih',
            explanation: 'Mengembalikan angka yang 100% terjamin valid untuk query dan metadata respons.',
            whyUsed: 'Menjamin respons selalu menyertakan meta: { page, limit, totalItems }.'
          },
          {
            code: '}',
            syntaxFocus: 'Penutup helper pagination',
            explanation: 'Mengakhiri fungsi utilitas pagination.',
            whyUsed: 'Kini semua daftar resource TokoKarsa aman dari beban berlebih.'
          },
          {
            code: 'const idempotencyKey = req.header("Idempotency-Key")?.trim();',
            syntaxFocus: 'Header Idempotency-Key',
            explanation: 'Membaca kunci unik transaksi yang dikirim frontend (berupa UUID v4).',
            whyUsed: 'Membedakan antara retry jaringan dari transaksi yang sama vs transaksi baru yang sah.'
          },
          {
            code: 'if (idempotencyKey && existingOrderByKey) return res.status(200).json({ data: existingOrderByKey });',
            syntaxFocus: 'Replay respons tanpa membuat order ganda',
            explanation: 'Jika kunci sudah pernah diproses, langsung kembalikan struk lama tanpa memotong stok lagi.',
            whyUsed: 'Standar wajib sistem pembayaran modern (Stripe, Midtrans, POS produksi).'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Mengembalikan 200 OK padahal terjadi error bisnis',
          mistake: 'Membalas HTTP 200 dengan body { success: false, msg: "Stok habis" } membingungkan browser, monitoring, dan membuat res.ok bernilai true.',
          industryFix: 'Gunakan status code semantik: 400 (input salah), 401 (belum login), 403 (tidak punya izin), 404 (tidak ada), 409 (konflik stok/duplikat).'
        }
      ]
    },
    {
      id: 'p4-m3',
      code: '4.3',
      title: 'Express Core: Routing, Parameter Request & Pipa Middleware (next)',
      summary:
        'Memahami bagaimana setiap permintaan HTTP mengalir melewati rantai fungsi (req, res, next) secara berurutan dari atas ke bawah, dan cara memecah rute dengan express.Router().',
      estimatedMinutes: 25,
      includeSimulator: true,
      paragraphs: [
        'Express pada dasarnya adalah sebuah rantai pipa fungsi yang disebut Middleware. Setiap fungsi middleware memiliki tanda tangan (req, res, next). Ketika sebuah request masuk, Express mengalirkannya ke middleware pertama. Middleware itu hanya punya 3 pilihan: (1) mengakhiri request dengan mengirim jawaban (res.status(...).json(...)), (2) meneruskan request ke middleware berikutnya dengan memanggil next(), atau (3) melempar error ke Centralized Error Handler dengan memanggil next(err).',
        'PERINGATAN KRUSIAL: Urutan pendaftaran app.use(...) menentukan hidup-matinya aplikasi Anda! Jika Anda memasang rute POST /api/orders SEBELUM app.use(express.json()), maka req.body akan kosong (undefined). Jika Anda lupa memanggil next() dan juga tidak memanggil res.json(), permintaan akan menggantung selamanya hingga browser mengalami Request Timeout!',
        'Express membedakan 3 sumber data masukan pada objek req: (1) req.params berasal dari segmen dinamis path URL seperti /api/products/:id (cocok untuk mengidentifikasi satu resource spesifik), (2) req.query berasal dari pasangan kunci-nilai setelah tanda tanya ?q=kopi&page=2 (cocok untuk filter, pencarian, urutan, dan halaman), serta (3) req.body berasal dari muatan JSON pada request POST/PUT/PATCH.',
        'Jangan menumpuk 50 endpoint di satu file server.ts sepanjang 2.000 baris. Gunakan express.Router() untuk memecah rute berdasarkan domain bisnis: productsRouter di /api/products, ordersRouter di /api/orders, dan authRouter di /api/auth. Selain membuat kode jauh lebih terstruktur, setiap router bisa dipasangi middleware otorisasi yang spesifik.'
      ],
      dissectedCode: {
        title: 'Bedah Pipa Middleware Berurutan & Modular express.Router()',
        language: 'ts',
        caption: 'Amati bagaimana request mengalir melewati Request ID -> Auth -> Role Guard -> Controller.',
        lines: [
          {
            code: 'import { Router, Request, Response, NextFunction } from "express";',
            syntaxFocus: 'Router & NextFunction',
            explanation: 'Mengimpor kelas Router untuk memecah rute per fitur serta tipe NextFunction untuk middleware.',
            whyUsed: 'Menjaga modularitas proyek agar setiap domain bisnis punya file rute terpisah.'
          },
          {
            code: 'export const ordersRouter = Router();',
            syntaxFocus: 'Instance sub-router',
            explanation: 'Membuat mini-aplikasi router yang nantinya dipasang di server.ts lewat app.use("/api/orders", ordersRouter).',
            whyUsed: 'Path di dalam file ini cukup ditulis "/" atau "/:id" tanpa mengulang "/api/orders".'
          },
          {
            code: 'function requestTimer(req: Request, res: Response, next: NextFunction) {',
            syntaxFocus: 'Middleware observabilitas kustom',
            explanation: 'Middleware kustom yang mencatat waktu mulai request sebelum meneruskannya ke rute bisnis.',
            whyUsed: 'Membantu melacak endpoint mana yang lambat di produksi.'
          },
          {
            code: '  const start = Date.now();',
            syntaxFocus: 'Catat timestamp masuk',
            explanation: 'Menyimpan waktu milidetik saat request tiba di server.',
            whyUsed: 'Dipakai untuk menghitung durasi total eksekusi request.'
          },
          {
            code: '  res.on("finish", () => { console.log(`${req.method} ${req.originalUrl} ${res.statusCode} - ${Date.now() - start}ms`); });',
            syntaxFocus: 'Event listener res.on("finish")',
            explanation: 'Mendaftarkan pendengar saat respons selesai dikirim ke klien agar status code akhir dan durasinya tercatat akurat.',
            whyUsed: 'Tidak memblokir proses respons karena hanya mencetak log begitu transfer selesai.'
          },
          {
            code: '  next();',
            syntaxFocus: 'Wajib panggil next()',
            explanation: 'Menyerahkan kendali eksekusi ke middleware atau route handler berikutnya dalam antrean.',
            whyUsed: 'Jika baris ini lupa ditulis, semua request akan macet menggantung tanpa jawaban!'
          },
          {
            code: '}',
            syntaxFocus: 'Penutup middleware timer',
            explanation: 'Mengakhiri fungsi middleware pencatat durasi.',
            whyUsed: 'Bisa dipasang global lewat app.use(requestTimer).'
          },
          {
            code: 'ordersRouter.use(requestTimer);',
            syntaxFocus: 'Router-level middleware',
            explanation: 'Memasang middleware agar berlaku otomatis untuk seluruh endpoint di dalam ordersRouter.',
            whyUsed: 'Lebih rapi daripada menuliskannya satu per satu di tiap rute.'
          },
          {
            code: 'ordersRouter.get("/:id", requireAuth, async (req: Request, res: Response, next: NextFunction) => {',
            syntaxFocus: 'Chain middleware per-endpoint (requireAuth)',
            explanation: 'Memasang penjaga autentikasi tepat sebelum handler mengambil detail struk berdasarkan req.params.id.',
            whyUsed: 'Request tanpa sesi login valid langsung ditolak 401 sebelum menyentuh database.'
          },
          {
            code: '  try {',
            syntaxFocus: 'Try-catch pada async route handler',
            explanation: 'Membungkus operasi async agar error database bisa diteruskan ke error handler terpusat.',
            whyUsed: 'Di Express 4, error dari fungsi async yang tidak ditangkap tidak otomatis masuk error handler dan bisa mematikan server.'
          },
          {
            code: '    const orderId = Number(req.params.id);',
            syntaxFocus: 'Membaca req.params.id',
            explanation: 'Mengambil segmen :id dari URL (misalnya /api/orders/42 -> 42).',
            whyUsed: 'Selalu validasi bahwa hasilnya integer valid sebelum dilempar ke SQL.'
          },
          {
            code: '    const order = await findOrderById(orderId);',
            syntaxFocus: 'Panggil lapisan Service/Repo',
            explanation: 'Mendelegasikan pengambilan data ke lapisan logika bisnis.',
            whyUsed: 'Menjaga route handler tetap tipis dan mudah dibaca.'
          },
          {
            code: '    if (!order) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Struk tidak ditemukan" } });',
            syntaxFocus: 'Status 404 eksplisit',
            explanation: 'Menjawab 404 Not Found ketika ID tidak ada di tabel orders.',
            whyUsed: 'Lebih informatif daripada mengembalikan 200 dengan body null.'
          },
          {
            code: '    return res.status(200).json({ data: order });',
            syntaxFocus: 'Respons sukses terstruktur',
            explanation: 'Mengembalikan data struk dalam format JSON standar.',
            whyUsed: 'Konsisten dengan kontrak API seluruh aplikasi.'
          },
          {
            code: '  } catch (err) { return next(err); }',
            syntaxFocus: 'Meneruskan error via next(err)',
            explanation: 'Mengirim pengecualian tak terduga langsung ke Centralized Error Handler di akhir pipa Express.',
            whyUsed: 'Mencegah duplikasi blok kode format error 500 di puluhan endpoint.'
          },
          {
            code: '});',
            syntaxFocus: 'Penutup endpoint GET /:id',
            explanation: 'Menutup pendaftaran rute detail struk.',
            whyUsed: 'Siap diekspor dan dipasang di server utama.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Lupa memanggil next() atau mengirim respons',
          mistake: 'Middleware melakukan pengecekan lalu berhenti diam-diam sehingga browser berputar terus sampai timeout 60 detik.',
          industryFix: 'Pastikan setiap cabang if/else dalam middleware berakhir pada next() atau return res.status(...).'
        }
      ]
    },
    {
      id: 'p4-m4',
      code: '4.4',
      title: 'Validasi Input Runtime Ketat & Centralized Error Handler',
      summary:
        'Mengapa TypeScript lenyap saat runtime sehingga validasi skema (seperti Zod) wajib ada, serta cara membangun kelas AppError dan Error Handler 4-argumen yang tidak membocorkan stack trace.',
      estimatedMinutes: 25,
      paragraphs: [
        'Salah satu kesalahpahaman terbesar developer TypeScript pemula adalah mengira tulisan const body = req.body as CreateOrderInput membuat data di runtime aman. SALAH BESAR! TypeScript hanya memeriksa tipe pada saat kompilasi (sebelum program berjalan). Begitu kode dikompilasi menjadi JavaScript dan berjalan di server, seluruh interface TypeScript hilang tak berbekas! Jika seseorang mengirim { "items": "bukan-array" } atau { "qty": -50 }, kode JavaScript Anda akan tetap menerimanya dan bisa mengacaukan stok (membeli qty -50 malah MENAMBAH stok toko!).',
        'Oleh karena itu, di gerbang masuk backend kita WAJIB menjalankan Runtime Schema Validation (secara manual yang disiplin atau memakai library standar industri seperti Zod). Validasi ini memeriksa tipe data, panjang string, batas angka (qty harus integer positif >= 1 dan <= 1000), serta membuang properti liar yang tidak dikenal sebelum data menyentuh lapisan bisnis atau SQL.',
        'Untuk menangani kegagalan secara elegan di seluruh server, kita membuat kelas kustom AppError yang menyimpan statusCode (misalnya 400, 404, 409) dan errorCode mesin (misalnya INSUFFICIENT_STOCK). Di mana pun error bisnis terjadi di dalam Service, kita cukup melakukan throw new AppError(409, "INSUFFICIENT_STOCK", "Stok tidak mencukupi").',
        'Seluruh error yang dilempar akan ditangkap oleh satu Centralized Error Handler yang dipasang di baris PALING AKHIR server.ts dengan tepat 4 parameter: (err, req, res, next). Express mengenali middleware berparameter 4 sebagai penangkap error khusus. Jika err adalah instance AppError, kirim status dan pesan bisnisnya. Jika err adalah error tak terduga (misalnya koneksi database putus), catat detail stack trace-nya HANYA di log server internal, lalu kirim pesan generik 500 Internal Server Error ke klien agar struktur folder dan query SQL server tidak bocor ke penyerang.'
      ],
      dissectedCode: {
        title: 'Bedah Kelas AppError, Validator Runtime & Error Handler 4-Argumen',
        language: 'ts',
        caption: 'Fondasi ketangguhan backend agar server tidak pernah crash dan tidak pernah membocorkan stack trace ke publik.',
        lines: [
          {
            code: 'export class AppError extends Error {',
            syntaxFocus: 'Custom Error Class',
            explanation: 'Membuat turunan dari kelas Error bawaan JavaScript untuk menandai error operasional yang disengaja.',
            whyUsed: 'Membedakan antara error bisnis (400/404/409 yang boleh ditampilkan ke user) vs bug sistem (500 yang harus dirahasiakan detailnya).'
          },
          {
            code: '  constructor(public statusCode: number, public code: string, message: string) {',
            syntaxFocus: 'Parameter Properties TS',
            explanation: 'Menyimpan kode HTTP, kode error mesin, dan pesan manusiawi sekaligus saat instansiasi.',
            whyUsed: 'Ringkas: cukup tulis throw new AppError(409, "STOCK_LOW", "Stok Kopi kurang").'
          },
          {
            code: '    super(message);',
            syntaxFocus: 'super(message)',
            explanation: 'Memanggil konstruktor induk Error agar properti err.message dan err.stack terbentuk dengan benar.',
            whyUsed: 'Wajib dilakukan pada subclass Error di ES6+.'
          },
          {
            code: '  }',
            syntaxFocus: 'Penutup konstruktor',
            explanation: 'Menutup inisialisasi kelas AppError.',
            whyUsed: 'Memastikan instanceof AppError bernilai true di error handler.'
          },
          {
            code: '}',
            syntaxFocus: 'Penutup kelas AppError',
            explanation: 'Mengakhiri definisi kelas error operasional.',
            whyUsed: 'Dapat diimpor di seluruh file Controller dan Service.'
          },
          {
            code: 'export function validateCreateOrder(body: unknown): Array<{ sku: string; qty: number }> {',
            syntaxFocus: 'Input bertipe unknown (bukan any)',
            explanation: 'Memperlakukan req.body sebagai unknown yang tidak dipercaya sampai lolos seluruh pemeriksaan runtime.',
            whyUsed: 'Memaksa kode memeriksa setiap field secara eksplisit sebelum digunakan.'
          },
          {
            code: '  if (!body || typeof body !== "object" || !Array.isArray((body as { items?: unknown }).items)) {',
            syntaxFocus: 'Pemeriksaan tipe objek & Array.isArray',
            explanation: 'Memastikan payload adalah objek yang memiliki properti items berupa array nyata.',
            whyUsed: 'Mencegah crash TypeError: items.map is not a function saat penyerang mengirim string/null.'
          },
          {
            code: '    throw new AppError(400, "INVALID_PAYLOAD", "Field items wajib berupa daftar produk.");',
            syntaxFocus: 'Tolak segera dengan 400 Bad Request',
            explanation: 'Menghentikan proses di pintu masuk jika format payload tidak sesuai kontrak.',
            whyUsed: 'Menghemat resource database dari request cacat.'
          },
          {
            code: '  }',
            syntaxFocus: 'Akhir cek bentuk array',
            explanation: 'Melanjutkan validasi ke tiap item di dalam array.',
            whyUsed: 'Bentuk terluar sudah aman, sekarang validasi isi dalamnya.'
          },
          {
            code: '  const rawItems = (body as { items: unknown[] }).items;',
            syntaxFocus: 'Ekstrak array untuk validasi elemen',
            explanation: 'Mengambil array items setelah terjamin merupakan array.',
            whyUsed: 'Siap diperiksa panjang minimal dan validitas tiap elemen.'
          },
          {
            code: '  if (rawItems.length === 0) throw new AppError(400, "EMPTY_CART", "Keranjang tidak boleh kosong.");',
            syntaxFocus: 'Guard keranjang kosong',
            explanation: 'Menolak transaksi yang tidak memiliki barang sama sekali.',
            whyUsed: 'Mencegah pencatatan struk kosong Rp0 di buku besar toko.'
          },
          {
            code: '  return rawItems.map((entry) => {',
            syntaxFocus: 'Whitelisting field yang diizinkan',
            explanation: 'Memetakan dan hanya mengambil properti sku & qty yang valid, membuang field asing lainnya.',
            whyUsed: 'Mencegah serangan Mass Assignment (penyusupan field rahasia seperti discount: 100%).'
          },
          {
            code: '    const item = entry as { sku?: unknown; qty?: unknown };',
            syntaxFocus: 'Inspeksi field per item',
            explanation: 'Mempersiapkan pengecekan tipe string pada sku dan integer positif pada qty.',
            whyUsed: 'Menjamin tipe data bersih sebelum masuk query SQL.'
          },
          {
            code: '    if (typeof item.sku !== "string" || item.sku.trim().length < 2) throw new AppError(400, "INVALID_SKU", "SKU tidak valid.");',
            syntaxFocus: 'Validasi string SKU',
            explanation: 'Memastikan SKU berupa teks valid dan bukan angka/objek/kosong.',
            whyUsed: 'Melindungi query lookup produk dari input rusak.'
          },
          {
            code: '    if (typeof item.qty !== "number" || !Number.isInteger(item.qty) || item.qty <= 0 || item.qty > 999) {',
            syntaxFocus: 'Anti qty negatif, desimal & angka ekstrem',
            explanation: 'Menolak qty = -5 (yang bisa menambah stok!), qty = 1.5, NaN, atau qty = 99999999.',
            whyUsed: 'Celah bisnis paling sering lolos jika hanya mengandalkan pengecekan if (!qty).'
          },
          {
            code: '      throw new AppError(400, "INVALID_QTY", "Kuantitas wajib bilangan bulat 1-999.");',
            syntaxFocus: 'Pesan error jelas & terukur',
            explanation: 'Memberi tahu klien aturan bisnis yang dilanggar.',
            whyUsed: 'Memudahkan debugging klien maupun UI kasir.'
          },
          {
            code: '    }',
            syntaxFocus: 'Akhir cek qty',
            explanation: 'Item telah lolos seluruh aturan keamanan input.',
            whyUsed: 'Aman dikembalikan ke pemanggil.'
          },
          {
            code: '    return { sku: item.sku.trim().toUpperCase(), qty: item.qty };',
            syntaxFocus: 'Normalisasi data bersih',
            explanation: 'Menghasilkan objek baru yang bersih dan terstandarisasi huruf kapital untuk SKU.',
            whyUsed: 'Menghindari masalah pencarian "kopi-01" vs "KOPI-01".'
          },
          {
            code: '  });',
            syntaxFocus: 'Penutup map validator',
            explanation: 'Mengembalikan array item bersih bertipe ketat.',
            whyUsed: 'Lapisan Service kini 100% yakin menerima data valid.'
          },
          {
            code: '}',
            syntaxFocus: 'Penutup fungsi validator',
            explanation: 'Mengakhiri fungsi validasi runtime.',
            whyUsed: 'Siap dipanggil di awal controller POST /api/orders.'
          },
          {
            code: 'export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {',
            syntaxFocus: 'WAJIB 4 Argumen (err, req, res, next)',
            explanation: 'Express hanya mengenali fungsi ini sebagai Error Handler jika jumlah parameternya tepat 4 (walau _next tidak dipanggil).',
            whyUsed: 'Menjadi jaring pengaman terakhir untuk semua rute di seluruh server.'
          },
          {
            code: '  if (err instanceof AppError) {',
            syntaxFocus: 'Deteksi error operasional',
            explanation: 'Mengecek apakah error ini adalah error bisnis yang sengaja kita lempar.',
            whyUsed: 'Aman mengirim statusCode dan pesan detailnya ke browser.'
          },
          {
            code: '    return res.status(err.statusCode).json({ error: { code: err.code, message: err.message } });',
            syntaxFocus: 'Format amplop error standar',
            explanation: 'Mengembalikan JSON error yang seragam untuk seluruh aplikasi.',
            whyUsed: 'Frontend cukup membaca body.error.message di satu tempat.'
          },
          {
            code: '  }',
            syntaxFocus: 'Akhir cabang AppError',
            explanation: 'Jika bukan AppError, artinya terjadi bug internal atau gangguan sistem.',
            whyUsed: 'Harus ditangani berbeda agar tidak membocorkan informasi sensitif.'
          },
          {
            code: '  console.error("[UNHANDLED_ERROR]", err);',
            syntaxFocus: 'Log internal server',
            explanation: 'Mencatat stack trace lengkap ke log server agar insinyur dapat memperbaikinya.',
            whyUsed: 'Visibilitas penuh bagi tim backend tanpa mengekspos ke publik.'
          },
          {
            code: '  return res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "Terjadi gangguan pada server." } });',
            syntaxFocus: 'Pesan 500 generik yang aman',
            explanation: 'Mengirim pesan umum tanpa membocorkan nama tabel SQL, versi library, atau path file server.',
            whyUsed: 'Menutup celah Information Disclosure (OWASP).'
          },
          {
            code: '}',
            syntaxFocus: 'Penutup Centralized Error Handler',
            explanation: 'Didaftarkan PALING TERAKHIR via app.use(errorHandler) setelah seluruh rute.',
            whyUsed: 'Menjamin tidak ada satu pun error yang bocor dalam bentuk halaman HTML mentah.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Menghapus parameter _next pada errorHandler karena dianggap tidak terpakai',
          mistake: 'Begitu hanya ada 3 parameter (err, req, res), Express menganggapnya middleware biasa dan tidak pernah memanggilnya saat next(err) dilempar!',
          industryFix: 'Pertahankan 4 parameter dengan awalan underscore (_req, _next) agar Express mengenalinya dan TypeScript tidak protes.'
        }
      ]
    },
    {
      id: 'p4-m5',
      code: '4.5',
      title: 'Arsitektur Berlapis: Route -> Controller -> Service -> Repository',
      summary:
        'Mengapa mencampur SQL, perhitungan pajak, dan res.json() dalam satu fungsi membuat proyek cepat membusuk, serta bagaimana pemisahan 4 lapis memudahkan pengujian dan kendali AI.',
      estimatedMinutes: 24,
      paragraphs: [
        'Ketika proyek baru memiliki 3 endpoint, menaruh validasi, perhitungan diskon, query PostgreSQL, dan res.json() langsung di dalam app.post("/api/orders", ...) terasa sangat cepat. Namun begitu TokoKarsa berkembang—ada fitur retur barang, kasir cabang, diskon member, dan ekspor laporan—file rute membengkak menjadi "Spaghetti Code" raksasa. Anda tidak bisa menguji perhitungan diskon tanpa menjalankan server HTTP sungguhan, dan mengganti satu tabel SQL membuat 8 file rute ikut rusak.',
        'Standar arsitektur backend profesional memisahkan tanggung jawab menjadi 4 lapisan tipis yang jelas arah ketergantungannya: (1) Route — hanya memetakan URL & HTTP Method ke middleware dan Controller; (2) Controller — penerjemah HTTP: mengambil data dari req.body/params/user, memanggil validasi input, menyerahkan pekerjaan ke Service, lalu mengemas hasil ke res.status().json(); (3) Service — otak aturan bisnis (menghitung subtotal, pajak, validasi stok, koordinasi transaksi) tanpa tahu menahu soal Express/HTTP; (4) Repository — penerjemah Database yang hanya berisi query SQL PostgreSQL.',
        'Keuntungan terbesar pemisahan ini terasa saat Anda bekerja bersama AI. Ketika Anda meminta AI "Tolong ubah aturan diskon member 5% untuk belanja di atas Rp200.000", Anda cukup membuka dan mengarahkan AI ke file OrderService.ts tanpa risiko AI merusak rute autentikasi di Route atau merusak query transaksi di Repository!',
        'Ingat prinsip batas sederhana: jangan berlebihan (over-engineering) membuat 20 folder abstraksi pabrik untuk proyek kecil, tetapi memisahkan minimal Route/Controller, Service (bisnis), dan Repository (SQL) sudah memberi 90% manfaat arsitektur bersih.'
      ],
      table: {
        caption: 'Batas Tanggung Jawab 4 Lapisan Backend TokoKarsa',
        headers: ['Lapisan', 'Boleh Tahu Soal', 'DILARANG Tahu Soal', 'Contoh File'],
        rows: [
          ['Route', 'URL path, HTTP Method, Middleware', 'SQL, rumus pajak/diskon', 'routes/orders.route.ts'],
          ['Controller', 'req, res, status HTTP, validasi payload', 'Query SELECT/INSERT SQL', 'controllers/orders.controller.ts'],
          ['Service', 'Aturan bisnis, perhitungan uang, AppError', 'Objek Express req/res', 'services/orders.service.ts'],
          ['Repository', 'SQL PostgreSQL, Pool/Client, pemetaan baris', 'Status HTTP 400/201, req/res', 'repositories/orders.repo.ts']
        ]
      },
      dissectedCode: {
        title: 'Bedah Pemisahan Controller vs Service vs Repository pada Checkout',
        language: 'ts',
        caption: 'Perhatikan bagaimana Service bersih dari objek Express (req/res) sehingga bisa diuji dengan Unit Test dalam 2 milidetik.',
        lines: [
          {
            code: '// 1. CONTROLLER (Hanya bicara HTTP)',
            syntaxFocus: 'Lapisan Penerjemah HTTP',
            explanation: 'Controller bertugas membongkar amplop HTTP dan membungkus ulang hasilnya menjadi respons HTTP.',
            whyUsed: 'Jika suatu saat aplikasi butuh CLI atau Webhook selain REST, Service di bawahnya tetap bisa dipakai ulang 100%.'
          },
          {
            code: 'export async function createOrderController(req: Request, res: Response, next: NextFunction) {',
            syntaxFocus: 'Controller tipis',
            explanation: 'Menerima objek Express, menjalankan validator, lalu menyerahkan data bersih ke Service.',
            whyUsed: 'Panjang controller ideal biasanya hanya 10–20 baris.'
          },
          {
            code: '  try {',
            syntaxFocus: 'Penangkap error menuju Error Handler',
            explanation: 'Meneruskan seluruh AppError atau DB error dari Service ke middleware error terpusat.',
            whyUsed: 'Controller tidak perlu memformat pesan error secara manual berulang-ulang.'
          },
          {
            code: '    const items = validateCreateOrder(req.body);',
            syntaxFocus: 'Gerbang validasi input',
            explanation: 'Memastikan data masukan sudah bersih sebelum melangkah ke logika bisnis.',
            whyUsed: 'Memisahkan validasi struktur input dari aturan bisnis.'
          },
          {
            code: '    const receipt = await checkoutOrderService({ cashierId: req.user!.id, items });',
            syntaxFocus: 'Panggilan ke Service (tanpa req/res)',
            explanation: 'Mengirim objek JavaScript murni ke Service, BUKAN mengirim objek req milik Express.',
            whyUsed: 'Menjaga Service tetap terisolasi dan mudah diuji.'
          },
          {
            code: '    return res.status(201).json({ data: receipt });',
            syntaxFocus: 'Status 201 Created',
            explanation: 'Mengembalikan struk baru dengan kode HTTP tepat untuk pembuatan resource baru.',
            whyUsed: 'Klien langsung tahu transaksi berhasil diciptakan di database.'
          },
          {
            code: '  } catch (err) { return next(err); }',
            syntaxFocus: 'Delegasi error ke next(err)',
            explanation: 'Menyerahkan error ke errorHandler terpusat.',
            whyUsed: 'Konsistensi format respons error di seluruh server.'
          },
          {
            code: '}',
            syntaxFocus: 'Penutup Controller',
            explanation: 'Mengakhiri lapisan HTTP untuk endpoint checkout.',
            whyUsed: 'Bersih, pendek, dan tidak ada satu pun sintaks SQL di sini.'
          },
          {
            code: '// 2. SERVICE (Otak Aturan Bisnis — Bebas Express)',
            syntaxFocus: 'Lapisan Bisnis Murni',
            explanation: 'Berisi seluruh aturan toko: cek stok, ambil harga resmi, hitung pajak PPN, dan panggil Repository.',
            whyUsed: 'Titik terpenting untuk dites lewat automated test dan dikontrol ketat saat code review.'
          },
          {
            code: 'export async function checkoutOrderService(input: { cashierId: number; items: OrderItemInput[] }) {',
            syntaxFocus: 'Tanda tangan input murni',
            explanation: 'Menerima parameter bisnis yang jelas dan bertipe kuat.',
            whyUsed: 'Siapa pun yang membaca fungsi ini langsung paham persis syarat bisnis sebuah checkout.'
          },
          {
            code: '  const products = await productRepo.findBySkus(input.items.map((i) => i.sku));',
            syntaxFocus: 'Batch query (Anti N+1 Query)',
            explanation: 'Mengambil seluruh produk dalam keranjang dengan 1 query ke Repository, bukan looping query satu per satu.',
            whyUsed: 'Menghemat waktu akses database hingga 10x lipat untuk keranjang berisi banyak barang.'
          },
          {
            code: '  const computed = calculateOrderTotals(input.items, products);',
            syntaxFocus: 'Fungsi domain murni',
            explanation: 'Menghitung harga tiap baris, verifikasi stok, dan total akhir secara deterministik.',
            whyUsed: 'Fungsi murni tanpa database ini bisa dites ratusan skenario dalam hitungan milidetik.'
          },
          {
            code: '  return orderRepo.saveOrderTransaction(input.cashierId, computed);',
            syntaxFocus: 'Delegasi persistensi ke Repository',
            explanation: 'Menyimpan struk dan memotong stok secara atomik (ACID) melalui lapisan Repository PostgreSQL.',
            whyUsed: 'Detail sintaks SQL terisolasi rapi di dalam folder repositories.'
          },
          {
            code: '}',
            syntaxFocus: 'Penutup Service',
            explanation: 'Mengakhiri fungsi layanan checkout.',
            whyUsed: 'Arsitektur 4 lapis selesai dan siap berkembang ke puluhan fitur.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Mengirim objek req atau res ke dalam Service',
          mistake: 'Service jadi terikat erat ke Express sehingga tidak bisa dites tanpa mock HTTP palsu dan sulit dipakai ulang.',
          industryFix: 'Ekstrak data primitif di Controller, lalu kirim objek domain murni ke Service.'
        }
      ]
    },
    {
      id: 'p4-m6',
      code: '4.6',
      title: 'Environment Variables (.env), CORS Produksi & Structured Logging',
      summary:
        'Mengamankan rahasia konfigurasi agar tidak pernah bocor ke Git, memahami mekanisme keamanan CORS browser, dan membuat log JSON yang bisa dicari saat insiden produksi.',
      estimatedMinutes: 24,
      paragraphs: [
        'Aturan wajib 12-Factor App untuk konfigurasi: JANGAN PERNAH menulis password database, JWT_SECRET, atau API Key langsung di dalam kode sumber (hardcoded). Simpan seluruh rahasia dan perbedaan antar-lingkungan (laptop lokal vs server staging vs produksi) di dalam Environment Variables (.env) dan pastikan file .env selalu masuk ke .gitignore! Yang boleh di-commit ke Git hanyalah file .env.example berisi nama kunci tanpa nilai rahasianya.',
        'Lakukan Fail-Fast Startup Validation: saat server Node.js baru dinyalakan, segera periksa apakah seluruh variabel wajib (DATABASE_URL, JWT_SECRET, ALLOWED_ORIGIN) tersedia. Lebih baik server langsung menolak menyala di detik ke-0 dengan pesan error jelas daripada menyala lalu meledak misterius saat kasir pertama melakukan pembayaran!',
        'CORS (Cross-Origin Resource Sharing) adalah mekanisme keamanan BROWSER (bukan proteksi hacker curl) yang memblokir halaman dari satu origin (misalnya https://kasir.tokokarsa.id) untuk membaca respons API dari origin lain (misalnya https://api.tokokarsa.id) kecuali server secara eksplisit mengizinkannya lewat header Access-Control-Allow-Origin. Di produksi, JANGAN gunakan wildcard origin: "*" jika aplikasi memakai Cookie atau kredensial (credentials: true)—browser bahkan akan menolaknya. Selalu tentukan whitelist domain frontend secara eksplisit dari env.',
        'Untuk pencatatan aktivitas produksi, tinggalkan console.log("error disini") yang tidak punya waktu dan konteks. Terapkan Structured Logging (format JSON berisi timestamp ISO, level, requestId, userId, path, status, durationMs) dan pastikan Anda TIDAK PERNAH mencetak password, token sesi, atau nomor kartu ke dalam log!'
      ],
      dissectedCode: {
        title: 'Bedah Validasi .env Fail-Fast, CORS Whitelist & Structured Logger',
        language: 'ts',
        caption: 'Konfigurasi fondasi server yang membedakan proyek hobi dari layanan produksi yang andal.',
        lines: [
          {
            code: 'function requireEnv(name: string): string {',
            syntaxFocus: 'Fail-Fast Env Helper',
            explanation: 'Fungsi kecil yang memaksa aplikasi memeriksa keberadaan variabel lingkungan saat startup.',
            whyUsed: 'Menghilangkan bug diam-diam akibat process.env.JWT_SECRET bernilai undefined.'
          },
          {
            code: '  const value = process.env[name];',
            syntaxFocus: 'Membaca process.env',
            explanation: 'Mengambil konfigurasi dari lingkungan sistem operasi server.',
            whyUsed: 'Kode yang sama bisa dijalankan di laptop, staging, dan produksi cukup dengan mengganti variabel lingkungan.'
          },
          {
            code: '  if (!value || value.trim() === "") {',
            syntaxFocus: 'Deteksi env kosong',
            explanation: 'Mengecek baik variabel yang belum disetel maupun yang diisi string kosong.',
            whyUsed: 'Mencegah server berjalan dengan secret kosong "" yang bisa ditebak siapa saja.'
          },
          {
            code: '    throw new Error(`[BOOT_FATAL] Environment variable ${name} wajib diisi.`);',
            syntaxFocus: 'Hentikan boot secara eksplisit',
            explanation: 'Langsung menggagalkan proses startup dengan pesan yang langsung menunjuk nama variabel yang kurang.',
            whyUsed: 'Menghemat jam debugging saat deploy pertama kali ke cloud.'
          },
          {
            code: '  }',
            syntaxFocus: 'Akhir cek kosong',
            explanation: 'Jika lolos, nilai terjamin berupa string tak kosong.',
            whyUsed: 'Tipe kembalian fungsi menjadi string murni (bukan string | undefined).'
          },
          {
            code: '  return value;',
            syntaxFocus: 'Return konfigurasi aman',
            explanation: 'Mengembalikan nilai variabel untuk dipakai modul konfigurasi aplikasi.',
            whyUsed: 'Seluruh kode lain cukup mengimpor objek env yang sudah tervalidasi.'
          },
          {
            code: '}',
            syntaxFocus: 'Penutup requireEnv',
            explanation: 'Mengakhiri helper validasi startup.',
            whyUsed: 'Dipakai untuk membentuk objek konfigurasi tunggal config/env.ts.'
          },
          {
            code: 'export const env = {',
            syntaxFocus: 'Objek konfigurasi terpusat',
            explanation: 'Menyatukan seluruh variabel lingkungan di satu file agar tidak tersebar memakai process.env di 30 file.',
            whyUsed: 'Satu pandangan langsung terlihat rahasia apa saja yang dibutuhkan aplikasi.'
          },
          {
            code: '  PORT: Number(process.env.PORT ?? 3000),',
            syntaxFocus: 'Port dinamis dari platform cloud',
            explanation: 'Menggunakan PORT yang diberikan penyedia cloud, dengan cadangan 3000 untuk pengembangan lokal.',
            whyUsed: 'Platform hosting cloud sering menyuntikkan port acak lewat env.'
          },
          {
            code: '  DATABASE_URL: requireEnv("DATABASE_URL"),',
            syntaxFocus: 'Kredensial PostgreSQL wajib',
            explanation: 'Memastikan string koneksi database tidak pernah kosong saat server menyala.',
            whyUsed: 'Mencegah koneksi gagal mendadak di tengah jam operasional toko.'
          },
          {
            code: '  ALLOWED_ORIGIN: requireEnv("ALLOWED_ORIGIN"),',
            syntaxFocus: 'Whitelist CORS Produksi',
            explanation: 'Menentukan secara persis domain frontend yang boleh mengakses API dengan kredensial.',
            whyUsed: 'Menggantikan konfigurasi malas origin: "*" yang tidak aman untuk cookie sesi.'
          },
          {
            code: '};',
            syntaxFocus: 'Penutup objek env',
            explanation: 'Objek siap digunakan oleh Express, CORS, dan PostgreSQL Pool.',
            whyUsed: 'Type-safe dan terverifikasi sejak detik pertama startup.'
          },
          {
            code: 'export function logInfo(event: string, meta: Record<string, unknown>) {',
            syntaxFocus: 'Structured JSON Logger',
            explanation: 'Mencetak log dalam satu baris JSON agar mudah dicari dan difilter di dashboard log cloud.',
            whyUsed: 'Memudahkan pencarian insiden berdasarkan orderId atau requestId.'
          },
          {
            code: '  console.log(JSON.stringify({ ts: new Date().toISOString(), level: "INFO", event, ...meta }));',
            syntaxFocus: 'Timestamp ISO + metadata terstruktur',
            explanation: 'Menyatukan waktu UTC standar, level keparahan, nama peristiwa, dan data pendukung (tanpa password/token!).',
            whyUsed: 'Menjadi sumber bukti forensik paling berharga saat menelusuri bug transaksi.'
          },
          {
            code: '}',
            syntaxFocus: 'Penutup logger',
            explanation: 'Mengakhiri fungsi utilitas logging terstruktur.',
            whyUsed: 'Fondasi observabilitas backend yang bersih.'
          }
        ]
      },
      pitfalls: [
        {
          title: 'Tidak sengaja meng-commit file .env ke repositori Git',
          mistake: 'Password database dan JWT secret langsung terpublikasi permanen di riwayat commit Git (bot penyerang memindai GitHub dalam hitungan detik).',
          industryFix: 'Tambahkan .env ke .gitignore sejak inisialisasi proyek dan hanya commit .env.example tanpa nilai asli.'
        }
      ]
    }
  ],
  challenge: {
    title: 'Tambal Celah Keamanan & Pipa Express pada Endpoint Transaksi TokoKarsa',
    fileName: 'orders.route.ts',
    language: 'ts',
    context:
      'Potongan kode backend Express di bawah ini kehilangan middleware JSON parser, validasi qty positif, panggilan next(err), status HTTP pembuatan resource, serta parameter ke-4 pada error handler. Lengkapi 5 bagian kosongnya.',
    lines: [
      {
        lineNumber: 1,
        parts: [
          { type: 'text', value: 'app.use(express.' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: '({ limit: "100kb" }));' }
        ]
      },
      {
        lineNumber: 2,
        parts: [
          { type: 'text', value: 'app.post("/api/orders", async (req, res, next) => {' }
        ]
      },
      {
        lineNumber: 3,
        parts: [{ type: 'text', value: '  try {' }]
      },
      {
        lineNumber: 4,
        parts: [
          { type: 'text', value: '    if (!Number.isInteger(qty) || qty <= 0) return res.status(' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: ').json({ error: { code: "INVALID_QTY" } });' }
        ]
      },
      {
        lineNumber: 5,
        parts: [
          { type: 'text', value: '    const receipt = await createOrderService(req.body.items);' }
        ]
      },
      {
        lineNumber: 6,
        parts: [
          { type: 'text', value: '    return res.status(' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: ').json({ data: receipt });' }
        ]
      },
      {
        lineNumber: 7,
        parts: [
          { type: 'text', value: '  } catch (err) { return ' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: '(err); }' }
        ]
      },
      {
        lineNumber: 8,
        parts: [{ type: 'text', value: '});' }]
      },
      {
        lineNumber: 9,
        parts: [
          { type: 'text', value: 'app.use((err: unknown, _req: Request, res: Response, ' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: ': NextFunction) => {' }
        ]
      },
      {
        lineNumber: 10,
        parts: [
          { type: 'text', value: '  return res.status(500).json({ error: { code: "INTERNAL_ERROR" } });' }
        ]
      },
      {
        lineNumber: 11,
        parts: [{ type: 'text', value: '});' }]
      }
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'parser',
        acceptedAnswers: ['json'],
        hint: 'Middleware bawaan Express untuk mem-parsing request body berformat JSON.',
        widthCh: 8
      },
      b2: {
        id: 'b2',
        placeholder: 'kode',
        acceptedAnswers: ['400'],
        hint: 'Kode status HTTP untuk input klien yang tidak valid (Bad Request).',
        widthCh: 6
      },
      b3: {
        id: 'b3',
        placeholder: 'kode',
        acceptedAnswers: ['201'],
        hint: 'Kode status HTTP paling tepat setelah berhasil membuat resource baru (Created).',
        widthCh: 6
      },
      b4: {
        id: 'b4',
        placeholder: 'fungsi',
        acceptedAnswers: ['next'],
        hint: 'Fungsi middleware Express untuk meneruskan error ke Centralized Error Handler.',
        widthCh: 8
      },
      b5: {
        id: 'b5',
        placeholder: 'param ke-4',
        acceptedAnswers: ['_next', 'next'],
        hint: 'Express mewajibkan tepat 4 parameter agar mengenali fungsi ini sebagai Error Handler.',
        widthCh: 9
      }
    },
    expectedOutput: [
      '[OK] express.json({ limit }) aktif mem-parsing body secara aman.',
      '[OK] Input qty cacat ditolak di pintu masuk dengan 400 Bad Request.',
      '[OK] Transaksi baru mengembalikan 201 Created dan error diteruskan via next(err).',
      '[OK] Centralized Error Handler 4-argumen aktif menahan kebocoran stack trace.'
    ]
  },
  scratchMission: {
    title: 'Bangun Backend API Transaksi TokoKarsa (Validasi, Trust Boundary & Error Handler)',
    milestoneName: 'Milestone 04 · Kontrak REST API Produksi',
    scenario:
      'Tulis modul server Express server/ordersApi.ts yang mengaktifkan express.json(), menyediakan endpoint POST /api/orders dengan validasi input runtime ketat (menolak keranjang kosong & qty <= 0), menghitung total murni dari daftar harga server (mengabaikan harga kiriman klien), mengembalikan 201 Created, dan dilengkapi Centralized Error Handler 4-argumen.',
    fileName: 'server/ordersApi.ts',
    requirements: [
      'Aktifkan app.use(express.json()) untuk membaca JSON payload.',
      'Definisikan kelas AppError atau struktur error terpusat dengan statusCode.',
      'Validasi di runtime bahwa items adalah array tidak kosong dan setiap qty adalah bilangan bulat positif (> 0).',
      'Hitung total rupiah dari harga katalog di server (Never Trust the Client), lalu balas dengan status 201.',
      'Pasang Centralized Error Handler 4-argumen (err, req, res, next) di bagian akhir.'
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Inisialisasi Express, Katalog Harga Server & Middleware JSON',
        instruction:
          'Buat instance app = express(), pasang app.use(express.json({ limit: "100kb" })), dan siapkan peta harga resmi server (misalnya OFFICIAL_PRICES).',
        whyItMatters:
          'Harga di server adalah satu-satunya sumber kebenaran agar klien tidak bisa memanipulasi harga lewat DevTools.',
        syntaxTip: 'const app = express();\napp.use(express.json({ limit: "100kb" }));\nconst OFFICIAL_PRICES: Record<string, number> = { "KOPI-01": 28000 };',
        ruleIds: ['r1']
      },
      {
        stepNumber: 2,
        title: 'Buat Kelas AppError untuk Error Operasional',
        instruction:
          'Buat kelas AppError extends Error yang menyimpan statusCode, code, dan message agar error bisnis (400/404/409) mudah dibedakan dari error 500.',
        whyItMatters:
          'Memungkinkan Service dan Validator melempar error terstruktur tanpa menyentuh objek res Express.',
        syntaxTip: 'class AppError extends Error {\n  constructor(public statusCode: number, public code: string, message: string) { super(message); }\n}',
        ruleIds: ['r2']
      },
      {
        stepNumber: 3,
        title: 'Validasi Input Runtime & Tolak Qty Negatif/Kosong',
        instruction:
          'Di dalam app.post("/api/orders", ...), periksa Array.isArray(items) && items.length > 0 serta Number.isInteger(item.qty) && item.qty > 0. Jika gagal, lempar AppError 400.',
        whyItMatters:
          'TypeScript hilang saat runtime; tanpa pemeriksaan ini, penyerang bisa mengirim qty -5 untuk memanipulasi stok dan total.',
        syntaxTip: 'if (!Array.isArray(items) || items.length === 0) throw new AppError(400, "EMPTY_CART", "Keranjang kosong");\nif (!Number.isInteger(item.qty) || item.qty <= 0) throw new AppError(400, "INVALID_QTY", "Qty harus > 0");',
        ruleIds: ['r3']
      },
      {
        stepNumber: 4,
        title: 'Hitung Total Server-Side & Balas 201 Created',
        instruction:
          'Ambil harga resmi dari OFFICIAL_PRICES[item.sku] (lempar 404 jika SKU tak ada), hitung totalAmount di server, lalu kembalikan res.status(201).json({ data: ... }). Teruskan error di catch lewat next(err).',
        whyItMatters:
          'Menegakkan Trust Boundary dan kontrak REST API yang semantik.',
        syntaxTip: 'return res.status(201).json({ data: { totalAmount, itemCount: items.length } });\n// di catch: return next(err);',
        ruleIds: ['r4', 'r5']
      },
      {
        stepNumber: 5,
        title: 'Pasang Centralized Error Handler 4-Argumen',
        instruction:
          'Di bagian paling bawah, daftarkan app.use((err, _req, res, _next) => { ... }) yang membalas AppError sesuai statusCode-nya dan membungkus error lain sebagai 500 generik.',
        whyItMatters:
          'Menjamin server tidak pernah mengirim stack trace mentah atau crash tanpa jawaban JSON yang konsisten.',
        syntaxTip: 'app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {\n  if (err instanceof AppError) return res.status(err.statusCode).json({ error: { code: err.code, message: err.message } });\n  return res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "Gangguan server" } });\n});',
        ruleIds: ['r6']
      }
    ],
    starterCode: `import express, { NextFunction, Request, Response } from 'express';

// Langkah 1: Inisialisasi app, express.json() & daftar harga resmi server

// Langkah 2: Buat kelas AppError

// Langkah 3 & 4: Endpoint POST /api/orders dengan validasi runtime, hitung harga server, balas 201 & next(err)

// Langkah 5: Centralized Error Handler 4-argumen
`,
    solutionCode: `import express, { NextFunction, Request, Response } from 'express';

const app = express();
app.use(express.json({ limit: '100kb' }));

const OFFICIAL_PRICES: Record<string, number> = {
  'KOPI-01': 28000,
  'GULA-01': 16000,
  'TEH-01': 12500,
};

class AppError extends Error {
  constructor(
    public statusCode: number,
    public code: string,
    message: string
  ) {
    super(message);
  }
}

app.post('/api/orders', (req: Request, res: Response, next: NextFunction) => {
  try {
    const items = req.body?.items;
    if (!Array.isArray(items) || items.length === 0) {
      throw new AppError(400, 'EMPTY_CART', 'Daftar barang tidak boleh kosong.');
    }

    let totalAmount = 0;
    for (const raw of items) {
      const sku = typeof raw?.sku === 'string' ? raw.sku.trim().toUpperCase() : '';
      const qty = raw?.qty;
      if (!sku || typeof qty !== 'number' || !Number.isInteger(qty) || qty <= 0) {
        throw new AppError(400, 'INVALID_ITEM', 'SKU wajib teks dan qty harus bilangan bulat positif.');
      }
      const price = OFFICIAL_PRICES[sku];
      if (price === undefined) {
        throw new AppError(404, 'SKU_NOT_FOUND', \`Produk \${sku} tidak ditemukan.\`);
      }
      totalAmount += price * qty;
    }

    return res.status(201).json({
      data: {
        orderId: \`TK-\${Date.now()}\`,
        totalAmount,
      },
    });
  } catch (err) {
    return next(err);
  }
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: { code: err.code, message: err.message },
    });
  }
  console.error('[INTERNAL_ERROR]', err);
  return res.status(500).json({
    error: { code: 'INTERNAL_ERROR', message: 'Terjadi gangguan pada server.' },
  });
});

export default app;
`,
    rules: [
      { id: 'r1', label: 'Mengaktifkan middleware express.json() pada aplikasi Express', anyPatterns: ['express.json('] },
      { id: 'r2', label: 'Mendefinisikan kelas AppError untuk error operasional terstruktur', anyPatterns: ['class apperror'] },
      { id: 'r3', label: 'Validasi input runtime (Array.isArray & qty bilangan bulat positif)', anyPatterns: ['array.isarray', 'number.isinteger'] },
      { id: 'r4', label: 'Endpoint POST /api/orders menghitung harga resmi di server', anyPatterns: ["'/api/orders'", '"/api/orders"'] },
      { id: 'r5', label: 'Mengembalikan status 201 Created dan meneruskan error lewat next(err)', anyPatterns: ['status(201)', 'next(err)'] },
      { id: 'r6', label: 'Centralized Error Handler 4-argumen (err, req, res, next)', anyPatterns: ['instanceof apperror', 'status(500)'] }
    ],
    expectedOutput: [
      '[PASS] Middleware JSON parser & Trust Boundary harga server terverifikasi.',
      '[PASS] Validasi runtime menolak payload cacat dan qty negatif (400).',
      '[PASS] Endpoint POST /api/orders membalas 201 Created dan error handler 4-argumen siap.'
    ]
  },
  quiz: [
    {
      id: 'p4-q1',
      question: 'Mengapa validasi form di React dan tipe interface TypeScript TIDAK cukup untuk melindungi endpoint POST /api/orders?',
      options: [
        'Karena TypeScript hanya berjalan di browser Firefox',
        'Karena penyerang dapat mengirim request langsung lewat curl/Postman dan seluruh tipe TypeScript hilang saat runtime JavaScript',
        'Karena Express tidak bisa membaca data JSON dari React',
        'Karena React tidak mendukung tipe angka'
      ],
      correctIndex: 1,
      explanation: 'Validasi frontend hanya membantu kenyamanan pengguna (UX), dan tipe TypeScript lenyap saat kompilasi. Validasi runtime di backend adalah garis pertahanan sejati.'
    },
    {
      id: 'p4-q2',
      question: 'Seorang pembeli memodifikasi payload POST /api/orders di DevTools menjadi { "sku": "KOPI-01", "qty": 5, "unitPrice": 100 }. Bagaimana backend yang aman menanganinya?',
      options: [
        'Memakai unitPrice 100 karena sudah dikirim dalam JSON yang valid',
        'Mengabaikan unitPrice kiriman klien dan selalu mengambil harga resmi dari tabel products di database berdasarkan SKU',
        'Meminta frontend menghitung ulang lalu mengirimkannya kembali',
        'Menyimpan harga 100 lalu mengirim email peringatan ke admin'
      ],
      correctIndex: 1,
      explanation: 'Prinsip Never Trust the Client: klien cukup mengirim SKU dan qty; harga dan total mutlak dihitung di server dari database.'
    },
    {
      id: 'p4-q3',
      question: 'Apa akibatnya jika sebuah middleware Express selesai memproses logika, tetapi lupa memanggil next() dan juga tidak mengirim res.json()?',
      options: [
        'Express otomatis melanjutkan ke rute berikutnya setelah 1 detik',
        'Permintaan HTTP akan menggantung (hang) selamanya hingga browser mengalami timeout',
        'Server otomatis membalas 200 OK kosong',
        'Node.js langsung melakukan restart otomatis'
      ],
      correctIndex: 1,
      explanation: 'Setiap cabang eksekusi middleware wajib mengakhiri respons (res.json/send) atau meneruskan kendali ke middleware berikutnya lewat next().'
    },
    {
      id: 'p4-q4',
      question: 'Apa tujuan utama header Idempotency-Key pada endpoint pembuatan transaksi POST /api/orders?',
      options: [
        'Mempercepat enkripsi HTTPS di browser',
        'Mencegah pembuatan transaksi dan pemotongan stok ganda apabila klien mengulang request yang sama akibat koneksi putus',
        'Menggantikan autentikasi username dan password',
        'Mengompresi ukuran JSON agar lebih kecil'
      ],
      correctIndex: 1,
      explanation: 'Idempotency-Key memastikan retry jaringan atas niat transaksi yang sama mengembalikan struk awal tanpa menduplikasi order.'
    },
    {
      id: 'p4-q5',
      question: 'Mengapa Centralized Error Handler di Express WAJIB memiliki tepat 4 parameter (err, req, res, next)?',
      options: [
        'Hanya sekadar konvensi gaya penulisan agar terlihat rapi',
        'Express memeriksa jumlah argumen fungsi (fn.length === 4) untuk mengenalinya sebagai middleware penangkap error',
        'Agar TypeScript mengizinkan penggunaan async/await',
        'Karena parameter ke-4 berisi string koneksi PostgreSQL'
      ],
      correctIndex: 1,
      explanation: 'Jika hanya ditulis 3 parameter, Express memperlakukannya sebagai middleware biasa dan tidak pernah memanggilnya saat next(err) dipicu.'
    },
    {
      id: 'p4-q6',
      question: 'Mengapa memisahkan lapisan Controller (HTTP), Service (Bisnis), dan Repository (SQL) sangat menguntungkan saat memakai bantuan AI?',
      options: [
        'Membuat jumlah file lebih banyak sehingga proyek terlihat rumit',
        'Mengisolasi perubahan bisnis dari rute HTTP dan SQL sehingga mudah diuji terpisah dan mencegah AI merusak lapisan lain',
        'Membuat Express berjalan 100 kali lebih cepat secara otomatis',
        'Karena PostgreSQL menolak query yang ditulis di file route'
      ],
      correctIndex: 1,
      explanation: 'Pemisahan tanggung jawab (Separation of Concerns) memungkinkan pengujian unit cepat dan membatasi radius dampak setiap perubahan kode.'
    },
    {
      id: 'p4-q7',
      question: 'Apa risiko paling berbahaya jika endpoint GET /api/orders tidak memiliki pagination dan batas atas (max limit)?',
      options: [
        'Browser tidak bisa menampilkan format JSON',
        'Saat tabel tumbuh ratusan ribu baris, satu request dapat menghabiskan RAM server dan membuat database lumpuh (OOM)',
        'Status HTTP akan otomatis berubah menjadi 404',
        'Header CORS akan otomatis dinonaktifkan'
      ],
      correctIndex: 1,
      explanation: 'Pagination terikat (misalnya default limit 20, max 100) melindungi memori server, database, dan browser klien.'
    },
    {
      id: 'p4-q8',
      question: 'Mengapa konfigurasi CORS produksi dengan origin: "*" tidak aman (dan ditolak browser) saat aplikasi menggunakan Cookie sesi?',
      options: [
        'Karena karakter bintang (*) bukan karakter ASCII yang valid',
        'Karena membuka akses lintas-origin secara liar dan standar browser melarang kombinasi Access-Control-Allow-Origin: * bersama credentials: true',
        'Karena membuat koneksi HTTPS turun menjadi HTTP biasa',
        'Karena Node.js tidak mendukung header Access-Control-Allow-Origin'
      ],
      correctIndex: 1,
      explanation: 'Di produksi, selalu gunakan daftar domain frontend spesifik (whitelist) yang dibaca dari environment variable.'
    }
  ]
};
