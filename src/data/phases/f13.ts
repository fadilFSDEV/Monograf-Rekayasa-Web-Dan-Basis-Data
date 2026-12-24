import type { RawPhaseModule } from '../../types';

export const PHASE_F13: RawPhaseModule = {
  "id": 13,
  "blockId": "D",
  "status": "ready",
  "layer": "Blok D · Backend & Database",
  "title": "HTTP Mendalam & Node.js / Express",
  "shortTitle": "HTTP, Node & Express",
  "subtitle": "Anatomi HTTP lengkap, runtime Node.js, prinsip Never Trust the Client, routing & middleware Express. Memuat simulator, tantangan, misi, praktik laptop, dan kuis dari Fase 04 lama.",
  "estimatedMinutes": 1080,
  "posMilestone": "Server REST API produk & transaksi TokoKarsa (Express)",
  "objectives": [
    "Memahami arsitektur server Node.js dan prinsip keamanan fundamental \"Never Trust the Client\".",
    "Merancang kontrak REST API standar industri (penamaan resource, status code, pagination, idempotensi, dan skema error seragam).",
    "Menguasai alur pipa Middleware Express (req, res, next), urutan eksekusi, dan error handler 4-argumen.",
    "Menerapkan validasi input runtime yang tegas (schema validation) serta pemisahan lapisan Route -> Controller -> Service -> Repository.",
    "Mengelola variabel lingkungan (.env), konfigurasi CORS produksi, dan structured logging."
  ],
  "simulatorId": "rest-api",
  "simulatorTitle": "Simulator Pipa Middleware Express & Trust Boundary",
  "simulatorSubtitle": "Amati bagaimana setiap request melewati Auth, Validasi Input, dan Handler Transaksi — uji apa yang terjadi saat klien mencoba memanipulasi harga barang.",
  "submodules": [
    {
      "id": "f13-m1",
      "code": "13.1",
      "title": "Anatomi Lengkap HTTP: Method, Headers, Body, Status Code & Caching",
      "summary": "Menguasai bahasa resmi antara frontend dan backend: kapan memakai GET/POST/PUT/PATCH/DELETE, membaca header penting, dan memilih status code yang jujur.",
      "estimatedMinutes": 25,
      "paragraphs": [
        "HTTP (HyperText Transfer Protocol) adalah format pesan teks terstruktur yang dipakai browser dan server untuk bercakap-cakap. Setiap percakapan selalu berbentuk sepasang pesan: Client mengirim HTTP Request, Server membalas HTTP Response. Sifat paling penting dari HTTP adalah STATELESS: server tidak menyimpan ingatan otomatis tentang siapa yang mengirim request 1 detik lalu. Karena itu, setiap request terproteksi harus selalu menyertakan identitasnya lewat Header (Authorization atau Cookie).",
        "Setiap HTTP Request terdiri dari 4 bagian: (1) Request Line berisi Method (GET/POST/PATCH/DELETE) dan Path (/api/orders); (2) Headers berisi metadata seperti Content-Type (format isi pesan) dan Authorization (bukti login); (3) Baris kosong pemisah; dan (4) Body berisi muatan data seperti JSON (biasanya ada pada POST/PUT/PATCH, dan TIDAK BOLEH ditaruh pada GET).",
        "Di sisi balasan, Server wajib menjawab dengan Status Code 3 digit yang bermakna: 2xx berarti berhasil (200 OK, 201 Created, 204 No Content), 3xx pengalihan/cache (301/302/304), 4xx berarti kesalahan ada di pihak pengirim/client (400 input salah, 401 belum login, 403 tidak punya izin peran, 404 data tidak ada, 409 konflik aturan bisnis seperti stok habis), dan 5xx berarti server sendiri mengalami crash atau gangguan infrastruktur (500, 502, 503)."
      ],
      "table": {
        "caption": "Tabel 1.2 — Peta Lengkap HTTP Method & Sifat Idempotensi",
        "headers": [
          "Method",
          "Tujuan Utama",
          "Idempoten?",
          "Contoh di TokoKarsa POS"
        ],
        "rows": [
          [
            "GET",
            "Membaca data tanpa mengubah state server",
            "Ya (Aman)",
            "GET /api/products?q=kopi"
          ],
          [
            "POST",
            "Membuat resource baru / aksi non-idempoten",
            "Tidak",
            "POST /api/orders (buat nota penjualan)"
          ],
          [
            "PUT",
            "Mengganti seluruh objek resource secara utuh",
            "Ya",
            "PUT /api/products/12 (timpa seluruh field)"
          ],
          [
            "PATCH",
            "Memperbarui sebagian field saja",
            "Bergantung implementasi",
            "PATCH /api/products/12/stock"
          ],
          [
            "DELETE",
            "Menghapus / mengarsipkan resource",
            "Ya",
            "DELETE /api/drafts/7"
          ]
        ]
      },
      "dissectedCode": {
        "title": "Bedah Baris demi Baris: Transaksi HTTP POST Checkout Nyata",
        "language": "http",
        "caption": "Telusuri makna setiap baris dari pesan HTTP mentah saat kasir menekan tombol Bayar.",
        "lines": [
          {
            "code": "POST /api/orders HTTP/1.1",
            "syntaxFocus": "Request Line: Method + Path + Versi Protokol",
            "explanation": "POST memberi tahu server bahwa client ingin membuat data transaksi baru di endpoint /api/orders menggunakan protokol HTTP/1.1.",
            "whyUsed": "Pemisahan Method dan Path memungkinkan URL /api/orders yang sama melayani GET (ambil daftar nota) dan POST (buat nota baru)."
          },
          {
            "code": "Content-Type: application/json",
            "syntaxFocus": "Header Content-Type (MIME Type)",
            "explanation": "Memberi tahu server bahwa teks di bagian Body adalah format JSON, bukan teks biasa atau unggahan form HTML.",
            "whyUsed": "Tanpa header ini, middleware express.json() di Node.js tidak akan mem-parsing body sehingga req.body menjadi undefined!"
          },
          {
            "code": "Authorization: Bearer eyJhbGciOiJIUzI1NiIs...",
            "syntaxFocus": "Header Authorization Skema Bearer",
            "explanation": "Membawa token akses kriptografi (JWT) milik kasir yang sudah login agar server bisa memverifikasi identitas pada protokol stateless.",
            "whyUsed": "Menghindari pengiriman password berulang kali di setiap klik; cukup bawa token bertanda tangan."
          },
          {
            "code": "{ \"items\": [{ \"productId\": 101, \"qty\": 2 }], \"paymentMethod\": \"QRIS\" }",
            "syntaxFocus": "Request Body JSON Minimal (Tanpa Harga)",
            "explanation": "Muatan data utama yang dikirim ke server. Perhatikan tidak ada properti price atau totalAmount di sini.",
            "whyUsed": "Prinsip Trust Boundary: server hanya menerima ID produk dan jumlah, lalu menghitung harga resmi dari PostgreSQL."
          },
          {
            "code": "HTTP/1.1 201 Created",
            "syntaxFocus": "Status Line 201 Created",
            "explanation": "Server mengonfirmasi bahwa nota transaksi baru benar-benar tercipta dan tersimpan di database.",
            "whyUsed": "Lebih presisi daripada 200 OK; client dan sistem pemantauan langsung tahu operasi penciptaan resource berhasil."
          },
          {
            "code": "Cache-Control: no-store",
            "syntaxFocus": "Header Keamanan Cache",
            "explanation": "Memerintahkan browser dan proxy jaringan agar TIDAK menyimpan salinan struk transaksi ini di disk cache.",
            "whyUsed": "Data keuangan dan API sensitif tidak boleh tertinggal di cache komputer bersama; sebaliknya file CSS/JS ber-hash boleh di-cache lama (max-age=31536000, immutable)."
          }
        ]
      },
      "includeSimulator": true,
      "pitfalls": [
        {
          "title": "Mengembalikan HTTP 200 OK untuk semua error (Anti-Pattern AI)",
          "mistake": "Server membalas 200 OK dengan JSON { \"ok\": false, \"msg\": \"Stok habis\" }. Alat monitoring mengira server 100% sehat padahal banyak checkout gagal.",
          "industryFix": "Gunakan status code semantik: 400 untuk input salah, 401/403 untuk akses, 409 untuk konflik stok, dan 500 untuk crash server."
        }
      ]
    },
    {
      "id": "f13-m2",
      "code": "13.2",
      "title": "Runtime Node.js, Arsitektur Server & Prinsip \"Never Trust the Client\"",
      "summary": "Apa bedanya JavaScript di browser vs di server Node.js, apa itu Trust Boundary, dan mengapa harga barang tidak boleh pernah dipercaya dari kiriman frontend.",
      "estimatedMinutes": 22,
      "paragraphs": [
        "Node.js adalah lingkungan runtime yang menjalankan mesin JavaScript V8 (mesin yang sama dengan Chrome) di luar browser—langsung di atas sistem operasi server Linux/Windows. Karena berjalan di server, Node.js tidak memiliki objek window atau document (tidak ada layar DOM), melainkan memiliki akses langsung ke sistem file (fs), koneksi jaringan TCP/HTTP, variabel lingkungan rahasia (process.env), dan driver database PostgreSQL.",
        "Sifat utama Node.js adalah Single-Threaded Event-Driven Non-Blocking I/O. Satu proses Node.js dapat melayani ribuan koneksi kasir secara bersamaan selama ia tidak diblokir oleh komputasi CPU berat (seperti perulangan 1 miliar kali atau kompresi video di thread utama). Saat ada query PostgreSQL berlangsung 15 milidetik, Node.js tidak diam menunggu, melainkan langsung melayani request kasir lain hingga hasil database kembali ke Event Loop.",
        "Aturan keamanan nomor satu di seluruh rekayasa backend adalah: NEVER TRUST THE CLIENT (Jangan Pernah Percaya Kiriman Klien). Segala sesuatu yang berjalan di browser—kode React, TypeScript, validasi form, bahkan tombol yang disabled—berada sepenuhnya di bawah kendali pengguna. Siapa pun bisa membuka DevTools Network, menyalin perintah curl, lalu mengirim POST /api/orders dengan isi { \"sku\": \"KOPI-01\", \"qty\": 10, \"unitPrice\": 1, \"total\": 10 } secara langsung ke server Anda!",
        "Oleh karena itu, server backend adalah Trust Boundary (garis batas kepercayaan) dan satu-satunya hakim kebenaran bisnis. Frontend cukup mengirim identitas dan jumlah yang diinginkan ({ \"items\": [{ \"sku\": \"KOPI-01\", \"qty\": 2 }] }). Server backend-lah yang wajib mengambil harga asli dari database PostgreSQL, memverifikasi stok, menghitung total rupiah, dan menentukan apakah transaksi sah."
      ],
      "analogy": "Browser adalah formulir kertas yang diisi pembeli di meja depan, sedangkan Server Backend adalah loket kasir berkaca tebal di belakang. Kasir tidak boleh percaya kalau pembeli menulis sendiri \"Total bayar: Rp100\" di formulir—kasir wajib mengecek daftar harga resmi di sistem toko dan menghitung sendiri.",
      "table": {
        "caption": "Pembagian Tanggung Jawab Klien (Frontend) vs Server (Backend)",
        "headers": [
          "Tugas di TokoKarsa POS",
          "Frontend (Browser)",
          "Backend (Node.js + DB)"
        ],
        "rows": [
          [
            "Validasi form cepat (input kosong)",
            "Wajib (demi UX cepat)",
            "WAJIB ULANG (demi keamanan)"
          ],
          [
            "Menghitung estimasi subtotal di layar",
            "Boleh (hanya pratinjau)",
            "WAJIB HITUNG ULANG dari harga DB"
          ],
          [
            "Menyimpan API Key & Password DB",
            "Jangan di sini (bisa dilihat user)",
            "Simpan lewat process.env di server"
          ],
          [
            "Memeriksa hak akses Owner vs Kasir",
            "Hanya menyembunyikan tombol UI",
            "WAJIB TOLAK (403) di middleware server"
          ]
        ]
      },
      "dissectedCode": {
        "title": "Bedah Server HTTP Dasar & Perhitungan Harga di Sisi Server",
        "language": "ts",
        "caption": "Perhatikan bagaimana server mengabaikan harga kiriman klien dan mengambil sumber kebenaran dari katalog server.",
        "lines": [
          {
            "code": "import express, { Request, Response } from \"express\";",
            "syntaxFocus": "Import Express & Tipe TS",
            "explanation": "Mengimpor framework web Express beserta tipe TypeScript untuk objek permintaan (Request) dan jawaban (Response).",
            "whyUsed": "Memberikan auto-complete dan pengecekan tipe pada req.body, req.params, dan res.status."
          },
          {
            "code": "const app = express();",
            "syntaxFocus": "Instansiasi aplikasi Express",
            "explanation": "Membuat instance server HTTP utama tempat seluruh middleware dan rute API akan dipasang.",
            "whyUsed": "Menjadi titik pusat konfigurasi permintaan masuk."
          },
          {
            "code": "app.use(express.json({ limit: \"100kb\" }));",
            "syntaxFocus": "express.json({ limit: \"100kb\" })",
            "explanation": "Middleware bawaan untuk mem-parsing body JSON menjadi req.body, dengan batas ukuran maksimal 100 KB.",
            "whyUsed": "Tanpa middleware ini req.body bernilai undefined; opsi limit mencegah serangan Denial of Service lewat kiriman JSON 500 MB."
          },
          {
            "code": "app.post(\"/api/orders/preview\", (req: Request, res: Response) => {",
            "syntaxFocus": "Route handler POST",
            "explanation": "Mendefinisikan endpoint yang menerima daftar item yang ingin dihitung oleh kasir.",
            "whyUsed": "Memisahkan jalur bisnis preview perhitungan secara eksplisit."
          },
          {
            "code": "  const { items } = req.body as { items: Array<{ sku: string; qty: number }> };",
            "syntaxFocus": "Hanya membaca sku & qty",
            "explanation": "Secara sengaja hanya mengekstrak sku dan qty, mengabaikan field unitPrice atau total seandainya dikirim klien.",
            "whyUsed": "Menutup total celah manipulasi harga (Price Tampering) dari browser atau Postman."
          },
          {
            "code": "  let serverTotal = 0;",
            "syntaxFocus": "Akumulator di sisi server",
            "explanation": "Memulai perhitungan total resmi dari nol menggunakan data harga resmi di server/database.",
            "whyUsed": "Semua angka finansial wajib dihitung di sisi belakang trust boundary."
          },
          {
            "code": "  for (const item of items) {",
            "syntaxFocus": "Iterasi verifikasi tiap item",
            "explanation": "Memeriksa keberadaan produk dan harga resmi untuk setiap SKU yang diminta.",
            "whyUsed": "Menjamin tidak ada SKU fiktif atau kuantitas negatif yang lolos."
          },
          {
            "code": "    const officialPrice = lookupOfficialPrice(item.sku);",
            "syntaxFocus": "Sumber kebenaran harga server",
            "explanation": "Mengambil harga asli dari tabel products di database berdasarkan SKU.",
            "whyUsed": "Kalaupun penyerang mengirim unitPrice: 1 di JSON, fungsi ini tetap memakai harga Rp28.000 dari DB."
          },
          {
            "code": "    if (officialPrice === null) return res.status(404).json({ error: { code: \"SKU_NOT_FOUND\", message: `SKU ${item.sku} tidak ditemukan` } });",
            "syntaxFocus": "Early return 404 Not Found",
            "explanation": "Langsung menghentikan proses dengan status 404 jika SKU tidak terdaftar (kata kunci return sangat penting!).",
            "whyUsed": "Tanpa return, Express akan lanjut mengeksekusi baris di bawahnya dan crash dengan error \"Cannot set headers after they are sent\"."
          },
          {
            "code": "    serverTotal += officialPrice * item.qty;",
            "syntaxFocus": "Kalkulasi integer rupiah",
            "explanation": "Mengalikan harga resmi server dengan kuantitas yang sudah divalidasi.",
            "whyUsed": "Menghasilkan nilai total transaksi yang sah untuk dicatat di database dan struk."
          },
          {
            "code": "  }",
            "syntaxFocus": "Akhir loop verifikasi",
            "explanation": "Seluruh item telah tervalidasi dan dijumlahkan.",
            "whyUsed": "Siap mengembalikan hasil resmi ke frontend."
          },
          {
            "code": "  return res.status(200).json({ data: { totalAmount: serverTotal } });",
            "syntaxFocus": "Amplop respons konsisten",
            "explanation": "Mengirim status 200 OK beserta payload terbungkus properti data.",
            "whyUsed": "Memudahkan frontend membaca respons semua endpoint dengan pola seragam."
          },
          {
            "code": "});",
            "syntaxFocus": "Penutup route handler",
            "explanation": "Mengakhiri pendaftaran endpoint preview order.",
            "whyUsed": "Server siap mendengarkan koneksi masuk melalui app.listen(PORT)."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Lupa menaruh return saat mengirim res.status(400).json(...)",
          "mistake": "Fungsi terus berjalan ke baris berikutnya lalu mencoba mengirim res.json() kedua kali, menyebabkan server melempar ERR_HTTP_HEADERS_SENT.",
          "industryFix": "Biasakan selalu menulis return res.status(...).json(...) pada setiap respons keluar."
        }
      ]
    },
    {
      "id": "f13-m4",
      "code": "13.4",
      "title": "Express Core: Routing, Parameter Request & Pipa Middleware (next)",
      "summary": "Memahami bagaimana setiap permintaan HTTP mengalir melewati rantai fungsi (req, res, next) secara berurutan dari atas ke bawah, dan cara memecah rute dengan express.Router().",
      "estimatedMinutes": 25,
      "includeSimulator": true,
      "paragraphs": [
        "Express pada dasarnya adalah sebuah rantai pipa fungsi yang disebut Middleware. Setiap fungsi middleware memiliki tanda tangan (req, res, next). Ketika sebuah request masuk, Express mengalirkannya ke middleware pertama. Middleware itu hanya punya 3 pilihan: (1) mengakhiri request dengan mengirim jawaban (res.status(...).json(...)), (2) meneruskan request ke middleware berikutnya dengan memanggil next(), atau (3) melempar error ke Centralized Error Handler dengan memanggil next(err).",
        "PERINGATAN KRUSIAL: Urutan pendaftaran app.use(...) menentukan hidup-matinya aplikasi Anda! Jika Anda memasang rute POST /api/orders SEBELUM app.use(express.json()), maka req.body akan kosong (undefined). Jika Anda lupa memanggil next() dan juga tidak memanggil res.json(), permintaan akan menggantung selamanya hingga browser mengalami Request Timeout!",
        "Express membedakan 3 sumber data masukan pada objek req: (1) req.params berasal dari segmen dinamis path URL seperti /api/products/:id (cocok untuk mengidentifikasi satu resource spesifik), (2) req.query berasal dari pasangan kunci-nilai setelah tanda tanya ?q=kopi&page=2 (cocok untuk filter, pencarian, urutan, dan halaman), serta (3) req.body berasal dari muatan JSON pada request POST/PUT/PATCH.",
        "Jangan menumpuk 50 endpoint di satu file server.ts sepanjang 2.000 baris. Gunakan express.Router() untuk memecah rute berdasarkan domain bisnis: productsRouter di /api/products, ordersRouter di /api/orders, dan authRouter di /api/auth. Selain membuat kode jauh lebih terstruktur, setiap router bisa dipasangi middleware otorisasi yang spesifik."
      ],
      "dissectedCode": {
        "title": "Bedah Pipa Middleware Berurutan & Modular express.Router()",
        "language": "ts",
        "caption": "Amati bagaimana request mengalir melewati Request ID -> Auth -> Role Guard -> Controller.",
        "lines": [
          {
            "code": "import { Router, Request, Response, NextFunction } from \"express\";",
            "syntaxFocus": "Router & NextFunction",
            "explanation": "Mengimpor kelas Router untuk memecah rute per fitur serta tipe NextFunction untuk middleware.",
            "whyUsed": "Menjaga modularitas proyek agar setiap domain bisnis punya file rute terpisah."
          },
          {
            "code": "export const ordersRouter = Router();",
            "syntaxFocus": "Instance sub-router",
            "explanation": "Membuat mini-aplikasi router yang nantinya dipasang di server.ts lewat app.use(\"/api/orders\", ordersRouter).",
            "whyUsed": "Path di dalam file ini cukup ditulis \"/\" atau \"/:id\" tanpa mengulang \"/api/orders\"."
          },
          {
            "code": "function requestTimer(req: Request, res: Response, next: NextFunction) {",
            "syntaxFocus": "Middleware observabilitas kustom",
            "explanation": "Middleware kustom yang mencatat waktu mulai request sebelum meneruskannya ke rute bisnis.",
            "whyUsed": "Membantu melacak endpoint mana yang lambat di produksi."
          },
          {
            "code": "  const start = Date.now();",
            "syntaxFocus": "Catat timestamp masuk",
            "explanation": "Menyimpan waktu milidetik saat request tiba di server.",
            "whyUsed": "Dipakai untuk menghitung durasi total eksekusi request."
          },
          {
            "code": "  res.on(\"finish\", () => { console.log(`${req.method} ${req.originalUrl} ${res.statusCode} - ${Date.now() - start}ms`); });",
            "syntaxFocus": "Event listener res.on(\"finish\")",
            "explanation": "Mendaftarkan pendengar saat respons selesai dikirim ke klien agar status code akhir dan durasinya tercatat akurat.",
            "whyUsed": "Tidak memblokir proses respons karena hanya mencetak log begitu transfer selesai."
          },
          {
            "code": "  next();",
            "syntaxFocus": "Wajib panggil next()",
            "explanation": "Menyerahkan kendali eksekusi ke middleware atau route handler berikutnya dalam antrean.",
            "whyUsed": "Jika baris ini lupa ditulis, semua request akan macet menggantung tanpa jawaban!"
          },
          {
            "code": "}",
            "syntaxFocus": "Penutup middleware timer",
            "explanation": "Mengakhiri fungsi middleware pencatat durasi.",
            "whyUsed": "Bisa dipasang global lewat app.use(requestTimer)."
          },
          {
            "code": "ordersRouter.use(requestTimer);",
            "syntaxFocus": "Router-level middleware",
            "explanation": "Memasang middleware agar berlaku otomatis untuk seluruh endpoint di dalam ordersRouter.",
            "whyUsed": "Lebih rapi daripada menuliskannya satu per satu di tiap rute."
          },
          {
            "code": "ordersRouter.get(\"/:id\", requireAuth, async (req: Request, res: Response, next: NextFunction) => {",
            "syntaxFocus": "Chain middleware per-endpoint (requireAuth)",
            "explanation": "Memasang penjaga autentikasi tepat sebelum handler mengambil detail struk berdasarkan req.params.id.",
            "whyUsed": "Request tanpa sesi login valid langsung ditolak 401 sebelum menyentuh database."
          },
          {
            "code": "  try {",
            "syntaxFocus": "Try-catch pada async route handler",
            "explanation": "Membungkus operasi async agar error database bisa diteruskan ke error handler terpusat.",
            "whyUsed": "Di Express 4, error dari fungsi async yang tidak ditangkap tidak otomatis masuk error handler dan bisa mematikan server."
          },
          {
            "code": "    const orderId = Number(req.params.id);",
            "syntaxFocus": "Membaca req.params.id",
            "explanation": "Mengambil segmen :id dari URL (misalnya /api/orders/42 -> 42).",
            "whyUsed": "Selalu validasi bahwa hasilnya integer valid sebelum dilempar ke SQL."
          },
          {
            "code": "    const order = await findOrderById(orderId);",
            "syntaxFocus": "Panggil lapisan Service/Repo",
            "explanation": "Mendelegasikan pengambilan data ke lapisan logika bisnis.",
            "whyUsed": "Menjaga route handler tetap tipis dan mudah dibaca."
          },
          {
            "code": "    if (!order) return res.status(404).json({ error: { code: \"NOT_FOUND\", message: \"Struk tidak ditemukan\" } });",
            "syntaxFocus": "Status 404 eksplisit",
            "explanation": "Menjawab 404 Not Found ketika ID tidak ada di tabel orders.",
            "whyUsed": "Lebih informatif daripada mengembalikan 200 dengan body null."
          },
          {
            "code": "    return res.status(200).json({ data: order });",
            "syntaxFocus": "Respons sukses terstruktur",
            "explanation": "Mengembalikan data struk dalam format JSON standar.",
            "whyUsed": "Konsisten dengan kontrak API seluruh aplikasi."
          },
          {
            "code": "  } catch (err) { return next(err); }",
            "syntaxFocus": "Meneruskan error via next(err)",
            "explanation": "Mengirim pengecualian tak terduga langsung ke Centralized Error Handler di akhir pipa Express.",
            "whyUsed": "Mencegah duplikasi blok kode format error 500 di puluhan endpoint."
          },
          {
            "code": "});",
            "syntaxFocus": "Penutup endpoint GET /:id",
            "explanation": "Menutup pendaftaran rute detail struk.",
            "whyUsed": "Siap diekspor dan dipasang di server utama."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Lupa memanggil next() atau mengirim respons",
          "mistake": "Middleware melakukan pengecekan lalu berhenti diam-diam sehingga browser berputar terus sampai timeout 60 detik.",
          "industryFix": "Pastikan setiap cabang if/else dalam middleware berakhir pada next() atau return res.status(...)."
        }
      ]
    }
  ],
  "challenge": {
    "title": "Tambal Celah Keamanan & Pipa Express pada Endpoint Transaksi TokoKarsa",
    "fileName": "orders.route.ts",
    "language": "ts",
    "context": "Potongan kode backend Express di bawah ini kehilangan middleware JSON parser, validasi qty positif, panggilan next(err), status HTTP pembuatan resource, serta parameter ke-4 pada error handler. Lengkapi 5 bagian kosongnya.",
    "lines": [
      {
        "lineNumber": 1,
        "parts": [
          {
            "type": "text",
            "value": "app.use(express."
          },
          {
            "type": "blank",
            "blankId": "b1"
          },
          {
            "type": "text",
            "value": "({ limit: \"100kb\" }));"
          }
        ]
      },
      {
        "lineNumber": 2,
        "parts": [
          {
            "type": "text",
            "value": "app.post(\"/api/orders\", async (req, res, next) => {"
          }
        ]
      },
      {
        "lineNumber": 3,
        "parts": [
          {
            "type": "text",
            "value": "  try {"
          }
        ]
      },
      {
        "lineNumber": 4,
        "parts": [
          {
            "type": "text",
            "value": "    if (!Number.isInteger(qty) || qty <= 0) return res.status("
          },
          {
            "type": "blank",
            "blankId": "b2"
          },
          {
            "type": "text",
            "value": ").json({ error: { code: \"INVALID_QTY\" } });"
          }
        ]
      },
      {
        "lineNumber": 5,
        "parts": [
          {
            "type": "text",
            "value": "    const receipt = await createOrderService(req.body.items);"
          }
        ]
      },
      {
        "lineNumber": 6,
        "parts": [
          {
            "type": "text",
            "value": "    return res.status("
          },
          {
            "type": "blank",
            "blankId": "b3"
          },
          {
            "type": "text",
            "value": ").json({ data: receipt });"
          }
        ]
      },
      {
        "lineNumber": 7,
        "parts": [
          {
            "type": "text",
            "value": "  } catch (err) { return "
          },
          {
            "type": "blank",
            "blankId": "b4"
          },
          {
            "type": "text",
            "value": "(err); }"
          }
        ]
      },
      {
        "lineNumber": 8,
        "parts": [
          {
            "type": "text",
            "value": "});"
          }
        ]
      },
      {
        "lineNumber": 9,
        "parts": [
          {
            "type": "text",
            "value": "app.use((err: unknown, _req: Request, res: Response, "
          },
          {
            "type": "blank",
            "blankId": "b5"
          },
          {
            "type": "text",
            "value": ": NextFunction) => {"
          }
        ]
      },
      {
        "lineNumber": 10,
        "parts": [
          {
            "type": "text",
            "value": "  return res.status(500).json({ error: { code: \"INTERNAL_ERROR\" } });"
          }
        ]
      },
      {
        "lineNumber": 11,
        "parts": [
          {
            "type": "text",
            "value": "});"
          }
        ]
      }
    ],
    "blanks": {
      "b1": {
        "id": "b1",
        "placeholder": "parser",
        "acceptedAnswers": [
          "json"
        ],
        "hint": "Middleware bawaan Express untuk mem-parsing request body berformat JSON.",
        "widthCh": 8
      },
      "b2": {
        "id": "b2",
        "placeholder": "kode",
        "acceptedAnswers": [
          "400"
        ],
        "hint": "Kode status HTTP untuk input klien yang tidak valid (Bad Request).",
        "widthCh": 6
      },
      "b3": {
        "id": "b3",
        "placeholder": "kode",
        "acceptedAnswers": [
          "201"
        ],
        "hint": "Kode status HTTP paling tepat setelah berhasil membuat resource baru (Created).",
        "widthCh": 6
      },
      "b4": {
        "id": "b4",
        "placeholder": "fungsi",
        "acceptedAnswers": [
          "next"
        ],
        "hint": "Fungsi middleware Express untuk meneruskan error ke Centralized Error Handler.",
        "widthCh": 8
      },
      "b5": {
        "id": "b5",
        "placeholder": "param ke-4",
        "acceptedAnswers": [
          "_next",
          "next"
        ],
        "hint": "Express mewajibkan tepat 4 parameter agar mengenali fungsi ini sebagai Error Handler.",
        "widthCh": 9
      }
    },
    "expectedOutput": [
      "[OK] express.json({ limit }) aktif mem-parsing body secara aman.",
      "[OK] Input qty cacat ditolak di pintu masuk dengan 400 Bad Request.",
      "[OK] Transaksi baru mengembalikan 201 Created dan error diteruskan via next(err).",
      "[OK] Centralized Error Handler 4-argumen aktif menahan kebocoran stack trace."
    ]
  },
  "scratchMission": {
    "title": "Bangun Backend API Transaksi TokoKarsa (Validasi, Trust Boundary & Error Handler)",
    "milestoneName": "Milestone 04 · Kontrak REST API Produksi",
    "scenario": "Tulis modul server Express server/ordersApi.ts yang mengaktifkan express.json(), menyediakan endpoint POST /api/orders dengan validasi input runtime ketat (menolak keranjang kosong & qty <= 0), menghitung total murni dari daftar harga server (mengabaikan harga kiriman klien), mengembalikan 201 Created, dan dilengkapi Centralized Error Handler 4-argumen.",
    "fileName": "server/ordersApi.ts",
    "requirements": [
      "Aktifkan app.use(express.json()) untuk membaca JSON payload.",
      "Definisikan kelas AppError atau struktur error terpusat dengan statusCode.",
      "Validasi di runtime bahwa items adalah array tidak kosong dan setiap qty adalah bilangan bulat positif (> 0).",
      "Hitung total rupiah dari harga katalog di server (Never Trust the Client), lalu balas dengan status 201.",
      "Pasang Centralized Error Handler 4-argumen (err, req, res, next) di bagian akhir."
    ],
    "guidedSteps": [
      {
        "stepNumber": 1,
        "title": "Inisialisasi Express, Katalog Harga Server & Middleware JSON",
        "instruction": "Buat instance app = express(), pasang app.use(express.json({ limit: \"100kb\" })), dan siapkan peta harga resmi server (misalnya OFFICIAL_PRICES).",
        "whyItMatters": "Harga di server adalah satu-satunya sumber kebenaran agar klien tidak bisa memanipulasi harga lewat DevTools.",
        "syntaxTip": "const app = express();\napp.use(express.json({ limit: \"100kb\" }));\nconst OFFICIAL_PRICES: Record<string, number> = { \"KOPI-01\": 28000 };",
        "ruleIds": [
          "r1"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Buat Kelas AppError untuk Error Operasional",
        "instruction": "Buat kelas AppError extends Error yang menyimpan statusCode, code, dan message agar error bisnis (400/404/409) mudah dibedakan dari error 500.",
        "whyItMatters": "Memungkinkan Service dan Validator melempar error terstruktur tanpa menyentuh objek res Express.",
        "syntaxTip": "class AppError extends Error {\n  constructor(public statusCode: number, public code: string, message: string) { super(message); }\n}",
        "ruleIds": [
          "r2"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Validasi Input Runtime & Tolak Qty Negatif/Kosong",
        "instruction": "Di dalam app.post(\"/api/orders\", ...), periksa Array.isArray(items) && items.length > 0 serta Number.isInteger(item.qty) && item.qty > 0. Jika gagal, lempar AppError 400.",
        "whyItMatters": "TypeScript hilang saat runtime; tanpa pemeriksaan ini, penyerang bisa mengirim qty -5 untuk memanipulasi stok dan total.",
        "syntaxTip": "if (!Array.isArray(items) || items.length === 0) throw new AppError(400, \"EMPTY_CART\", \"Keranjang kosong\");\nif (!Number.isInteger(item.qty) || item.qty <= 0) throw new AppError(400, \"INVALID_QTY\", \"Qty harus > 0\");",
        "ruleIds": [
          "r3"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Hitung Total Server-Side & Balas 201 Created",
        "instruction": "Ambil harga resmi dari OFFICIAL_PRICES[item.sku] (lempar 404 jika SKU tak ada), hitung totalAmount di server, lalu kembalikan res.status(201).json({ data: ... }). Teruskan error di catch lewat next(err).",
        "whyItMatters": "Menegakkan Trust Boundary dan kontrak REST API yang semantik.",
        "syntaxTip": "return res.status(201).json({ data: { totalAmount, itemCount: items.length } });\n// di catch: return next(err);",
        "ruleIds": [
          "r4",
          "r5"
        ]
      },
      {
        "stepNumber": 5,
        "title": "Pasang Centralized Error Handler 4-Argumen",
        "instruction": "Di bagian paling bawah, daftarkan app.use((err, _req, res, _next) => { ... }) yang membalas AppError sesuai statusCode-nya dan membungkus error lain sebagai 500 generik.",
        "whyItMatters": "Menjamin server tidak pernah mengirim stack trace mentah atau crash tanpa jawaban JSON yang konsisten.",
        "syntaxTip": "app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {\n  if (err instanceof AppError) return res.status(err.statusCode).json({ error: { code: err.code, message: err.message } });\n  return res.status(500).json({ error: { code: \"INTERNAL_ERROR\", message: \"Gangguan server\" } });\n});",
        "ruleIds": [
          "r6"
        ]
      }
    ],
    "starterCode": "import express, { NextFunction, Request, Response } from 'express';\n\n// Langkah 1: Inisialisasi app, express.json() & daftar harga resmi server\n\n// Langkah 2: Buat kelas AppError\n\n// Langkah 3 & 4: Endpoint POST /api/orders dengan validasi runtime, hitung harga server, balas 201 & next(err)\n\n// Langkah 5: Centralized Error Handler 4-argumen\n",
    "solutionCode": "import express, { NextFunction, Request, Response } from 'express';\n\nconst app = express();\napp.use(express.json({ limit: '100kb' }));\n\nconst OFFICIAL_PRICES: Record<string, number> = {\n  'KOPI-01': 28000,\n  'GULA-01': 16000,\n  'TEH-01': 12500,\n};\n\nclass AppError extends Error {\n  constructor(\n    public statusCode: number,\n    public code: string,\n    message: string\n  ) {\n    super(message);\n  }\n}\n\napp.post('/api/orders', (req: Request, res: Response, next: NextFunction) => {\n  try {\n    const items = req.body?.items;\n    if (!Array.isArray(items) || items.length === 0) {\n      throw new AppError(400, 'EMPTY_CART', 'Daftar barang tidak boleh kosong.');\n    }\n\n    let totalAmount = 0;\n    for (const raw of items) {\n      const sku = typeof raw?.sku === 'string' ? raw.sku.trim().toUpperCase() : '';\n      const qty = raw?.qty;\n      if (!sku || typeof qty !== 'number' || !Number.isInteger(qty) || qty <= 0) {\n        throw new AppError(400, 'INVALID_ITEM', 'SKU wajib teks dan qty harus bilangan bulat positif.');\n      }\n      const price = OFFICIAL_PRICES[sku];\n      if (price === undefined) {\n        throw new AppError(404, 'SKU_NOT_FOUND', `Produk ${sku} tidak ditemukan.`);\n      }\n      totalAmount += price * qty;\n    }\n\n    return res.status(201).json({\n      data: {\n        orderId: `TK-${Date.now()}`,\n        totalAmount,\n      },\n    });\n  } catch (err) {\n    return next(err);\n  }\n});\n\napp.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {\n  if (err instanceof AppError) {\n    return res.status(err.statusCode).json({\n      error: { code: err.code, message: err.message },\n    });\n  }\n  console.error('[INTERNAL_ERROR]', err);\n  return res.status(500).json({\n    error: { code: 'INTERNAL_ERROR', message: 'Terjadi gangguan pada server.' },\n  });\n});\n\nexport default app;\n",
    "rules": [
      {
        "id": "r1",
        "label": "Mengaktifkan middleware express.json() pada aplikasi Express",
        "anyPatterns": [
          "express.json("
        ]
      },
      {
        "id": "r2",
        "label": "Mendefinisikan kelas AppError untuk error operasional terstruktur",
        "anyPatterns": [
          "class apperror"
        ]
      },
      {
        "id": "r3",
        "label": "Validasi input runtime (Array.isArray & qty bilangan bulat positif)",
        "anyPatterns": [
          "array.isarray",
          "number.isinteger"
        ]
      },
      {
        "id": "r4",
        "label": "Endpoint POST /api/orders menghitung harga resmi di server",
        "anyPatterns": [
          "'/api/orders'",
          "\"/api/orders\""
        ]
      },
      {
        "id": "r5",
        "label": "Mengembalikan status 201 Created dan meneruskan error lewat next(err)",
        "anyPatterns": [
          "status(201)",
          "next(err)"
        ]
      },
      {
        "id": "r6",
        "label": "Centralized Error Handler 4-argumen (err, req, res, next)",
        "anyPatterns": [
          "instanceof apperror",
          "status(500)"
        ]
      }
    ],
    "expectedOutput": [
      "[PASS] Middleware JSON parser & Trust Boundary harga server terverifikasi.",
      "[PASS] Validasi runtime menolak payload cacat dan qty negatif (400).",
      "[PASS] Endpoint POST /api/orders membalas 201 Created dan error handler 4-argumen siap."
    ]
  },
  "quiz": [
    {
      "id": "f13-q1",
      "question": "Mengapa validasi form di React dan tipe interface TypeScript TIDAK cukup untuk melindungi endpoint POST /api/orders?",
      "options": [
        "Karena TypeScript hanya berjalan di browser Firefox",
        "Karena penyerang dapat mengirim request langsung lewat curl/Postman dan seluruh tipe TypeScript hilang saat runtime JavaScript",
        "Karena Express tidak bisa membaca data JSON dari React",
        "Karena React tidak mendukung tipe angka"
      ],
      "correctIndex": 1,
      "explanation": "Validasi frontend hanya membantu kenyamanan pengguna (UX), dan tipe TypeScript lenyap saat kompilasi. Validasi runtime di backend adalah garis pertahanan sejati."
    },
    {
      "id": "f13-q2",
      "question": "Seorang pembeli memodifikasi payload POST /api/orders di DevTools menjadi { \"sku\": \"KOPI-01\", \"qty\": 5, \"unitPrice\": 100 }. Bagaimana backend yang aman menanganinya?",
      "options": [
        "Memakai unitPrice 100 karena sudah dikirim dalam JSON yang valid",
        "Mengabaikan unitPrice kiriman klien dan selalu mengambil harga resmi dari tabel products di database berdasarkan SKU",
        "Meminta frontend menghitung ulang lalu mengirimkannya kembali",
        "Menyimpan harga 100 lalu mengirim email peringatan ke admin"
      ],
      "correctIndex": 1,
      "explanation": "Prinsip Never Trust the Client: klien cukup mengirim SKU dan qty; harga dan total mutlak dihitung di server dari database."
    },
    {
      "id": "f13-q3",
      "question": "Apa akibatnya jika sebuah middleware Express selesai memproses logika, tetapi lupa memanggil next() dan juga tidak mengirim res.json()?",
      "options": [
        "Express otomatis melanjutkan ke rute berikutnya setelah 1 detik",
        "Permintaan HTTP akan menggantung (hang) selamanya hingga browser mengalami timeout",
        "Server otomatis membalas 200 OK kosong",
        "Node.js langsung melakukan restart otomatis"
      ],
      "correctIndex": 1,
      "explanation": "Setiap cabang eksekusi middleware wajib mengakhiri respons (res.json/send) atau meneruskan kendali ke middleware berikutnya lewat next()."
    },
    {
      "id": "f13-q4",
      "question": "Apa tujuan utama header Idempotency-Key pada endpoint pembuatan transaksi POST /api/orders?",
      "options": [
        "Mempercepat enkripsi HTTPS di browser",
        "Mencegah pembuatan transaksi dan pemotongan stok ganda apabila klien mengulang request yang sama akibat koneksi putus",
        "Menggantikan autentikasi username dan password",
        "Mengompresi ukuran JSON agar lebih kecil"
      ],
      "correctIndex": 1,
      "explanation": "Idempotency-Key memastikan retry jaringan atas niat transaksi yang sama mengembalikan struk awal tanpa menduplikasi order."
    },
    {
      "id": "f13-q5",
      "question": "Mengapa Centralized Error Handler di Express WAJIB memiliki tepat 4 parameter (err, req, res, next)?",
      "options": [
        "Hanya sekadar konvensi gaya penulisan agar terlihat rapi",
        "Express memeriksa jumlah argumen fungsi (fn.length === 4) untuk mengenalinya sebagai middleware penangkap error",
        "Agar TypeScript mengizinkan penggunaan async/await",
        "Karena parameter ke-4 berisi string koneksi PostgreSQL"
      ],
      "correctIndex": 1,
      "explanation": "Jika hanya ditulis 3 parameter, Express memperlakukannya sebagai middleware biasa dan tidak pernah memanggilnya saat next(err) dipicu."
    },
    {
      "id": "f13-q6",
      "question": "Mengapa memisahkan lapisan Controller (HTTP), Service (Bisnis), dan Repository (SQL) sangat menguntungkan saat memakai bantuan AI?",
      "options": [
        "Membuat jumlah file lebih banyak sehingga proyek terlihat rumit",
        "Mengisolasi perubahan bisnis dari rute HTTP dan SQL sehingga mudah diuji terpisah dan mencegah AI merusak lapisan lain",
        "Membuat Express berjalan 100 kali lebih cepat secara otomatis",
        "Karena PostgreSQL menolak query yang ditulis di file route"
      ],
      "correctIndex": 1,
      "explanation": "Pemisahan tanggung jawab (Separation of Concerns) memungkinkan pengujian unit cepat dan membatasi radius dampak setiap perubahan kode."
    },
    {
      "id": "f13-q7",
      "question": "Apa risiko paling berbahaya jika endpoint GET /api/orders tidak memiliki pagination dan batas atas (max limit)?",
      "options": [
        "Browser tidak bisa menampilkan format JSON",
        "Saat tabel tumbuh ratusan ribu baris, satu request dapat menghabiskan RAM server dan membuat database lumpuh (OOM)",
        "Status HTTP akan otomatis berubah menjadi 404",
        "Header CORS akan otomatis dinonaktifkan"
      ],
      "correctIndex": 1,
      "explanation": "Pagination terikat (misalnya default limit 20, max 100) melindungi memori server, database, dan browser klien."
    },
    {
      "id": "f13-q8",
      "question": "Mengapa konfigurasi CORS produksi dengan origin: \"*\" tidak aman (dan ditolak browser) saat aplikasi menggunakan Cookie sesi?",
      "options": [
        "Karena karakter bintang (*) bukan karakter ASCII yang valid",
        "Karena membuka akses lintas-origin secara liar dan standar browser melarang kombinasi Access-Control-Allow-Origin: * bersama credentials: true",
        "Karena membuat koneksi HTTPS turun menjadi HTTP biasa",
        "Karena Node.js tidak mendukung header Access-Control-Allow-Origin"
      ],
      "correctIndex": 1,
      "explanation": "Di produksi, selalu gunakan daftar domain frontend spesifik (whitelist) yang dibaca dari environment variable."
    }
  ]
};
