import type { RawPhaseModule } from '../../types';

export const PHASE_F22: RawPhaseModule = {
  "id": 22,
  "blockId": "F",
  "status": "ready",
  "layer": "Blok F · Capstone & Karier",
  "title": "Bekerja dengan AI & Kode Orang Lain",
  "shortTitle": "Kendali AI & Refactor",
  "subtitle": "Spec-first prompting, 7-point AI code audit checklist, membaca & refactor kode legacy buatan AI. Memuat simulator, tantangan, misi, praktik laptop, dan kuis dari Fase 09 lama.",
  "estimatedMinutes": 840,
  "posMilestone": "Audit 7-titik keamanan & refactor kode fitur laporan TokoKarsa",
  "objectives": [
    "Mengubah cara kerja dengan AI dari \"vibe coding acak\" menjadi Spec-First Engineering yang terukur.",
    "Menulis Dokumen Kontrak Mini (PRD, ERD PostgreSQL, Kontrak REST API, dan Matriks RBAC) sebagai pengarah AI.",
    "Menerapkan strategi Vertical Slice & Commit Kecil agar proyek besar tidak pernah berubah menjadi spaghetti code.",
    "Menjalankan 7-Point Production AI Code Audit Checklist untuk menangkap celah keamanan, ACID, dan validasi yang sering luput dari AI.",
    "Membaca, memahami, dan me-refactor kode asing buatan AI atau developer lain secara sistematis dan aman."
  ],
  "simulatorId": "ai-audit",
  "simulatorTitle": "Simulator Audit Kode AI 7-Titik (TokoKarsa Production Review)",
  "simulatorSubtitle": "Periksa kode checkout mentah hasil generator AI, temukan seluruh 7 cacat produksi tersembunyi, dan ubah menjadi implementasi siap rilis.",
  "submodules": [
    {
      "id": "f22-m1",
      "code": "22.1",
      "title": "Spec-First Prompting: Mengubah AI dari Generator Acak Menjadi Eksekutor",
      "summary": "Mengapa prompt samar menghasilkan aplikasi rapuh yang \"terlihat jadi tapi hancur di produksi\", dan rumus 5 elemen prompt arsitektural untuk mengendalikan AI secara presisi.",
      "estimatedMinutes": 24,
      "paragraphs": [
        "Kini Anda telah menguasai fondasi penuh dari jaringan HTTP, JavaScript/TypeScript, React, Express, PostgreSQL ACID, keamanan OWASP, hingga deployment. Di sinilah semua ilmu tersebut membuahkan hasil terbesarnya: Anda tidak lagi sekadar menjadi \"pengetik prompt pasrah\" yang berdoa semoga kode AI jalan—Anda kini adalah Arsitek Sistem yang memberi instruksi presisi dan mengaudit setiap baris hasil AI!",
        "Mengapa orang tanpa fondasi selalu mentok ketika memakai AI untuk membangun aplikasi bisnis nyata? Karena mereka menulis prompt samar seperti: \"Buatkan aplikasi kasir dan stok lengkap dengan database.\" Tanpa batasan arsitektur, AI akan menebak-nebak: menaruh harga dari req.body, lupa transaksi BEGIN/FOR UPDATE, menaruh JWT di localStorage, memakai tipe FLOAT untuk uang, dan mencampur 900 baris kode di satu file! Semakin lama fitur ditambah, AI makin sering merusak fitur lama karena tidak ada kontrak yang jelas.",
        "Teknik profesional untuk mengendalikan AI disebut Spec-First Engineering (Spesifikasi Dulu, Kode Belakangan). Sebelum meminta AI menulis satu baris kode pun, Anda menyusun kontrak tegas berisi 5 elemen: (1) Konteks & Stack Eksak (misal: TypeScript ketat, Express berlapis, PostgreSQL driver pg parameterized), (2) Skema Data & Batasan Invarian (misal: stock INTEGER >= 0, snapshot unit_price), (3) Kontrak Input/Output & Status HTTP (201/400/403/409), (4) Syarat Non-Fungsional & Keamanan (RBAC, FOR UPDATE, Idempotency-Key), dan (5) Batasan Lingkup File (hanya ubah file yang diminta, sertakan unit test).",
        "Saat AI diberi batasan arsitektur sejelas ini, kualitas keluarannya melonjak drastis—bukan karena model AI-nya berubah, melainkan karena Anda membuang 90% ruang tebakan liar AI menggunakan pengetahuan fondasi Anda dari Fase 0–8!"
      ],
      "table": {
        "caption": "Perbandingan Prompt Amatir (Vibe Coding) vs Spec-First Prompt Arsitektural",
        "headers": [
          "Dimensi",
          "Prompt Amatir (Berbahaya)",
          "Spec-First Prompt (Kendali Penuh)"
        ],
        "rows": [
          [
            "Harga & Total",
            "\"Hitung total dari keranjang\"",
            "\"Klien hanya kirim {sku, qty}; harga wajib diambil dari tabel products\""
          ],
          [
            "Database",
            "\"Kurangi stok saat bayar\"",
            "\"Bungkus dalam BEGIN; SELECT ... FOR UPDATE ORDER BY sku ASC; ... COMMIT\""
          ],
          [
            "Keamanan",
            "\"Tambahkan login admin\"",
            "\"Session HttpOnly/Secure/SameSite + middleware requireRole + anti-IDOR\""
          ],
          [
            "Lingkup Perubahan",
            "\"Perbaiki semuanya\"",
            "\"Hanya ubah server/services/checkout.ts & tambah 3 tes di Vitest\""
          ]
        ]
      },
      "dissectedCode": {
        "title": "Bedah Template Spec-First Prompt untuk Fitur Checkout TokoKarsa",
        "language": "markdown",
        "caption": "Klik setiap baris untuk melihat bagaimana setiap kalimat instruksi langsung menutup 1 kelas bug produksi.",
        "lines": [
          {
            "code": "TUGAS: Implementasikan endpoint POST /api/orders di server/services/checkout.ts",
            "syntaxFocus": "Lingkup File & Endpoint Spesifik",
            "explanation": "Membatasi AI agar hanya bekerja pada satu irisan fitur dan file terarah, bukan merombak seluruh proyek.",
            "whyUsed": "Menjaga git diff tetap kecil dan mudah direview dalam 2 menit."
          },
          {
            "code": "KONTRAK INPUT: { items: Array<{ sku: string; qty: number }> } + Header Idempotency-Key",
            "syntaxFocus": "Kontrak Payload Ketat",
            "explanation": "Secara eksplisit melarang input harga/total dari klien dan mewajibkan header anti duplikasi.",
            "whyUsed": "Langsung menegakkan prinsip Never Trust the Client sejak awal."
          },
          {
            "code": "VALIDASI RUNTIME: Tolak 400 jika items kosong, qty bukan integer, atau qty <= 0 / > 999.",
            "syntaxFocus": "Syarat Validasi Batas",
            "explanation": "Memastikan AI menulis validasi runtime nyata, bukan hanya mengandalkan interface TypeScript.",
            "whyUsed": "Menutup bug qty negatif yang bisa menambah stok secara ilegal."
          },
          {
            "code": "OTORISASI: Wajib middleware requireAuth + requireRole(\"CASHIER\", \"OWNER\"); ambil cashierId dari req.user.id.",
            "syntaxFocus": "Gerbang RBAC & Anti-IDOR",
            "explanation": "Mencegah AI menaruh req.body.cashierId yang bisa dipalsukan.",
            "whyUsed": "Menjamin jejak audit kasir selalu sah dari sesi server."
          },
          {
            "code": "DATABASE ACID: Gunakan BEGIN, SELECT ... FOR UPDATE ORDER BY sku ASC, snapshot unit_price, ROLLBACK on error, client.release() di finally.",
            "syntaxFocus": "Spesifikasi Integritas PostgreSQL",
            "explanation": "Menuntut penguncian baris anti race-condition, pengurutan anti-deadlock, snapshot harga, dan pelepasan koneksi pool.",
            "whyUsed": "Menutup 4 bug database paling mahal sekaligus dalam 1 kalimat spesifikasi!"
          },
          {
            "code": "ERROR & STATUS: 201 Created saat sukses, 409 Conflict jika stok kurang, 404 jika SKU tidak ditemukan.",
            "syntaxFocus": "Kontrak Status HTTP Semantik",
            "explanation": "Menyelaraskan respons backend dengan kode penanganan error di frontend React.",
            "whyUsed": "Menghilangkan format error acak yang tidak seragam."
          },
          {
            "code": "VERIFIKASI: Sertakan 3 unit test Vitest (sukses, stok kurang 409, qty negatif 400). Jangan ubah skema SQL.",
            "syntaxFocus": "Definisi Selesai (Definition of Done)",
            "explanation": "Memaksa AI membuktikan pekerjaannya lewat pengujian otomatis dan melarang perubahan liar di luar lingkup.",
            "whyUsed": "Mengubah klaim \"sudah selesai\" menjadi bukti objektif yang bisa dijalankan."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Meminta AI membangun seluruh aplikasi 15 fitur dalam 1 prompt raksasa",
          "mistake": "Konteks AI meluap, banyak logika diganti komentar \"// TODO\", validasi hilang, dan mustahil diaudit.",
          "industryFix": "Tulis kontrak sistem ringkas dulu, lalu eksekusi satu per satu lewat irisan vertikal kecil."
        }
      ]
    },
    {
      "id": "f22-m2",
      "code": "22.2",
      "title": "7-Point Production AI Code Audit Checklist",
      "summary": "Daftar periksa wajib sebelum Anda menyetujui kode buatan AI mana pun: 7 titik kelemahan paling konsisten yang sering luput dari generator kode otomatis.",
      "estimatedMinutes": 30,
      "includeSimulator": true,
      "paragraphs": [
        "AI sangat pandai menulis kode yang terlihat rapi, penuh komentar sopan, dan langsung jalan pada kasus ideal (Happy Path). Namun dari ribuan audit kode hasil AI di industri, ada 7 titik rawan yang PALING SERING bocor diam-diam—dan semuanya persis materi yang telah Anda kuasai dari Fase 1 sampai Fase 7!",
        "Checklist 7 Titik Audit Wajib (terapkan pada setiap PR/diff kode AI): (1) Trust Boundary & Input Validation — Apakah server menghitung ulang harga/total dari DB dan memvalidasi qty/input saat runtime (bukan cuma interface TS)?; (2) Auth, RBAC & Anti-IDOR — Apakah setiap endpoint sensitif punya middleware requireAuth + requireRole, dan apakah identitas user diambil dari req.user.id (bukan req.body.userId)?; (3) Integritas DB & Transaksi ACID — Apakah operasi multi-tabel (bayar + potong stok) dibungkus BEGIN/COMMIT/ROLLBACK dengan SELECT ... FOR UPDATE dan client.release() di finally?; (4) Keamanan Query & XSS — Apakah 100% query memakai Parameterized Query ($1), bebas dangerouslySetInnerHTML, dan tidak ada rahasia hardcoded?",
        "Lanjutkan dengan 3 titik berikutnya: (5) Penanganan Error & 4 Kondisi UI — Apakah fetch frontend mengecek res.ok, menampilkan Loading/Error/Empty/Success, melepas isSubmitting di finally, dan backend tidak membocorkan stack trace?; (6) Skala & Performa — Apakah daftar punya pagination + batas limit maksimal, bebas N+1 Query dalam loop, dan memakai Index pada kolom filter/FK?; (7) Kebersihan Scope & Tes — Apakah AI tidak diam-diam menghapus kode lama, menambah library tak perlu, dan apakah perubahan sudah dibuktikan oleh tes?",
        "Begitu Anda membiasakan audit 7 titik ini dalam 5 menit pada setiap fitur, Anda secara efektif telah naik kelas menjadi Tech Lead bagi asisten AI Anda sendiri!"
      ],
      "table": {
        "caption": "Ringkasan 7-Point Production AI Code Audit Checklist",
        "headers": [
          "#",
          "Titik Audit",
          "Tanda Bahaya Khas Kode AI Mentah",
          "Standar Lolos Produksi"
        ],
        "rows": [
          [
            "01",
            "Trust Boundary & Validasi",
            "Pakai req.body.total / hanya type assertion `as Body`",
            "Validasi runtime ketat + hitung ulang harga dari DB"
          ],
          [
            "02",
            "Auth, RBAC & Anti-IDOR",
            "Hanya sembunyikan tombol UI / ambil req.body.userId",
            "Middleware server 401/403 + cek kepemilikan req.user.id"
          ],
          [
            "03",
            "ACID & Konkurensi DB",
            "UPDATE stok & INSERT order terpisah tanpa BEGIN",
            "BEGIN + FOR UPDATE ORDER BY + ROLLBACK + finally release"
          ],
          [
            "04",
            "Anti SQLi, XSS & Secrets",
            "Template string SQL / token di localStorage / key hardcoded",
            "Parameterized $1 + HttpOnly Cookie + process.env"
          ],
          [
            "05",
            "Error Handling & 4 UI States",
            "catch {} kosong / lupa res.ok / tombol macet saat error",
            "Centralized errorHandler + try-finally + Retry UI"
          ],
          [
            "06",
            "Skala, Pagination & N+1",
            "SELECT * tanpa LIMIT / query DB di dalam for-loop",
            "Pagination terikat (max 100) + JOIN/ANY($1) + Index"
          ],
          [
            "07",
            "Scope Diff & Tes Otomatis",
            "File asing ikut berubah / hanya tes happy path",
            "git diff bersih + Unit/Integration Test termasuk Sad Path"
          ]
        ]
      },
      "dissectedCode": {
        "title": "Bedah \"Before vs After\" Audit 7-Titik pada Kode Checkout Buatan AI",
        "language": "ts",
        "caption": "Lihat bagaimana setiap baris kode produksi di bawah ini menutup celah fatal yang biasanya terlewat di prototipe AI.",
        "lines": [
          {
            "code": "export async function executePosCheckout(items: Array<{ sku: string; qty: number }>, paymentMethod: 'CASH' | 'QRIS', cashierUserId: number) {",
            "syntaxFocus": "Audit #1 & #2: cashierUserId dari sesi server, tanpa harga klien",
            "explanation": "Tanda tangan fungsi (selaras dengan checkoutService.ts di Lab) secara struktural menutup manipulasi harga dan pemalsuan kasir.",
            "whyUsed": "Pemanggil tidak punya cara untuk menyelundupkan total palsu atau cashierUserId palsu."
          },
          {
            "code": "  const sortedItems = [...items].sort((a, b) => a.sku.localeCompare(b.sku));",
            "syntaxFocus": "Audit #3: Urutkan SKU (Anti-Deadlock)",
            "explanation": "Menyalin array lalu mengurutkan SKU alfabetis sebelum mengunci baris di PostgreSQL.",
            "whyUsed": "Mencegah deadlock antar dua kasir yang membeli kombinasi barang sama dengan urutan pindai berbeda."
          },
          {
            "code": "  const client = await pool.connect();",
            "syntaxFocus": "Audit #3: Ambil 1 koneksi khusus untuk Transaksi",
            "explanation": "Di driver pg Node.js, BEGIN/COMMIT WAJIB berjalan di 1 client yang sama, BUKAN memakai pool.query() langsung!",
            "whyUsed": "Kesalahan sangat umum kode AI: memanggil pool.query(\"BEGIN\") yang bisa terpencar ke koneksi pool berbeda!"
          },
          {
            "code": "  try {",
            "syntaxFocus": "Audit #5: Try-Catch-Finally transaksi",
            "explanation": "Menjamin setiap kegagalan di langkah mana pun langsung memicu ROLLBACK.",
            "whyUsed": "Tidak pernah ada data setengah tersimpan di database."
          },
          {
            "code": "    await client.query(\"BEGIN\");",
            "syntaxFocus": "Mulai transaksi ACID",
            "explanation": "Membuka transaksi atomik pada client khusus ini.",
            "whyUsed": "Menyatukan seluruh langkah checkout sebagai satu kesatuan."
          },
          {
            "code": "    const skus = sortedItems.map((i) => i.sku);",
            "syntaxFocus": "Audit #6: Persiapan Batch Query Anti N+1",
            "explanation": "Mengumpulkan seluruh SKU untuk diambil dan dikunci sekaligus dalam 1 perintah SQL.",
            "whyUsed": "Menghindari N query terpisah di dalam loop."
          },
          {
            "code": "    const locked = await client.query(\"SELECT id, sku, price, stock FROM products WHERE sku = ANY($1::text[]) AND is_active = TRUE ORDER BY sku ASC FOR UPDATE\", [skus]);",
            "syntaxFocus": "Audit #3, #4, #6: Parameterized + Batch + FOR UPDATE",
            "explanation": "Sekaligus bebas SQLi ($1), bebas N+1 (ANY), bebas deadlock (ORDER BY sku), dan bebas race condition (FOR UPDATE)!",
            "whyUsed": "Puncak penguasaan PostgreSQL di aplikasi backend nyata."
          },
          {
            "code": "    // Verifikasi stok & hitung total resmi dari baris terkunci (locked.rows)...",
            "syntaxFocus": "Audit #1: Kalkulasi Total Server-Side",
            "explanation": "Jika satu saja SKU tidak ditemukan (404) atau stock < qty (409), lempar AppError agar masuk catch -> ROLLBACK.",
            "whyUsed": "Semua barang dalam keranjang lolos validasi atau seluruh transaksi batal bersih."
          },
          {
            "code": "    await client.query(\"COMMIT\");",
            "syntaxFocus": "Sahkan Permanen & Lepas Kunci",
            "explanation": "Menyimpan order, order_items (snapshot harga), stock_movements, dan sisa stok secara atomik.",
            "whyUsed": "Durability terjamin begitu COMMIT kembali sukses."
          },
          {
            "code": "  } catch (err) {",
            "syntaxFocus": "Jalur Pemulihan Error",
            "explanation": "Menangkap AppError (stok kurang) maupun error sistem lalu membatalkan semua perubahan sementara.",
            "whyUsed": "Menjaga konsistensi database 100%."
          },
          {
            "code": "    await client.query(\"ROLLBACK\");",
            "syntaxFocus": "Pembatalan Utuh Tanpa Bekas",
            "explanation": "Mengembalikan seluruh baris yang sempat diubah dan melepas kunci FOR UPDATE.",
            "whyUsed": "Tidak ada struk yatim atau stok terpotong tanpa transaksi."
          },
          {
            "code": "    throw err;",
            "syntaxFocus": "Lempar ulang ke Centralized Error Handler",
            "explanation": "Tidak menelan error; membiarkan errorHandler membalas 404/409/500 sesuai jenis error.",
            "whyUsed": "Pelaporan status jujur ke frontend kasir."
          },
          {
            "code": "  } finally {",
            "syntaxFocus": "Audit #3 & #6: WAJIB client.release() di finally!",
            "explanation": "Mengembalikan koneksi ke pg.Pool baik transaksi sukses maupun gagal.",
            "whyUsed": "Jika baris ini lupa ditulis, setelah 15 transaksi gagal seluruh server TokoKarsa akan membeku mati kehabisan koneksi!"
          },
          {
            "code": "    client.release();",
            "syntaxFocus": "Bebaskan Koneksi Pool",
            "explanation": "Menghindari Connection Pool Exhaustion di produksi.",
            "whyUsed": "Salah satu bug paling sering lolos dari kode transaksi buatan AI."
          },
          {
            "code": "  }",
            "syntaxFocus": "Penutup finally",
            "explanation": "Siklus hidup transaksi dan koneksi 100% bersih.",
            "whyUsed": "Standar produksi kelas industri."
          },
          {
            "code": "}",
            "syntaxFocus": "Penutup executePosCheckout",
            "explanation": "Layanan checkout siap melayani ratusan kasir serentak.",
            "whyUsed": "Lolos seluruh 7 poin audit produksi."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Memanggil pool.query(\"BEGIN\") alih-alih mengambil satu client = await pool.connect()",
          "mistake": "Setiap panggilan pool.query() dapat meminjam koneksi TCP berbeda dari pool sehingga BEGIN, UPDATE, dan COMMIT tidak berada pada transaksi yang sama!",
          "industryFix": "Untuk transaksi multi-query di node-postgres (pg), selalu ambil 1 client = await pool.connect() dan panggil client.release() di blok finally."
        }
      ]
    },
    {
      "id": "f22-m3",
      "code": "22.3",
      "title": "Membaca, Memahami & Me-refactor Kode Asing/Legacy Buatan AI Tanpa Panik",
      "summary": "Keterampilan hidup paling dicari di dunia kerja nyata: masuk ke proyek besar berantakan (atau kode lama buatan AI), memetakan alur datanya dalam 15 menit, dan merapikannya tanpa merusak fitur.",
      "estimatedMinutes": 25,
      "paragraphs": [
        "Di dunia nyata, 80% waktu seorang insinyur perangkat lunak bukan menulis file kosong dari nol, melainkan membaca, memahami, memperbaiki, dan mengembangkan kode yang sudah ada—baik buatan tim sebelumnya maupun hasil iterasi cepat dengan AI. Pemula sering langsung kewalahan saat melihat 40 file di repositori. Padahal ada teknik navigasi cepat yang membuat kode asing langsung terbaca terang dalam 15 menit.",
        "Teknik 4 Langkah Membedah Proyek Asing: (1) Mulai dari Peta Kontrak, Bukan Detail — baca `package.json` (stack & skrip), `.env.example` (ketergantungan eksternal), dan file skema database/migrasi (entitas utama sistem); (2) Ikuti Satu Alur Request dari Pintu Masuk — pilih satu fitur utama (misal tombol Bayar), cari endpoint-nya di file rute (`server.ts` / `routes/`), lalu telusuri satu garis lurus ke Controller -> Service -> SQL; (3) Jangan Coba Hafal Semua File Sekaligus — abaikan dulu folder utilitas/styling sampai Anda paham aliran data inti; (4) Gunakan `grep` / Global Search untuk melacak simbol atau pesan error spesifik.",
        "Ketika Anda harus merapikan (Refactor) kode berantakan (\"God File\" 800 baris di satu endpoint), terapkan Aturan Emas Refactoring Aman (Characterization Test First): JANGAN langsung membongkar semuanya sekaligus! (1) Pastikan Git bersih & buat branch refactor; (2) Tulis 2–3 tes yang merekam perilaku yang sekarang sudah berjalan; (3) Lakukan ekstraksi kecil satu langkah demi satu langkah (misal: ekstrak dulu fungsi validasi input -> jalankan tes -> commit; lalu ekstrak kalkulasi uang -> jalankan tes -> commit; lalu ekstrak query SQL ke Repository -> jalankan tes -> commit).",
        "Dengan cara ini, Anda bahkan bisa memanfaatkan AI untuk membantu merapikan kode kotor dengan aman: \"Ekstrak logika perhitungan subtotal dari orders.route.ts baris 45–80 ke fungsi murni calculateTotals di services/orderMath.ts TANPA mengubah perilaku eksternal apa pun, lalu pastikan semua tes tetap hijau.\""
      ],
      "dissectedCode": {
        "title": "Bedah Strategi Ekstraksi Bertahap (Strangler / Safe Refactoring)",
        "language": "ts",
        "caption": "Bagaimana memecah satu fungsi raksasa yang mencampur HTTP, validasi, matematika, dan SQL menjadi modul bersih tanpa memecah perilaku lama.",
        "lines": [
          {
            "code": "// SEBELUM: 1 fungsi rute mencampur HTTP + validasi + matematika + SQL (sulit dites & rawan bug)",
            "syntaxFocus": "Code Smell: God Function",
            "explanation": "Fungsi panjang dengan 4 tanggung jawab berbeda membuat setiap perubahan kecil berisiko merusak bagian lain.",
            "whyUsed": "Mengenali gejala (code smell) adalah langkah pertama sebelum merapikan kode."
          },
          {
            "code": "// LANGKAH REFACTOR 1: Ekstrak fungsi murni (Pure Function) paling aman dulu",
            "syntaxFocus": "Extract Pure Function",
            "explanation": "Memindahkan rumus matematika (subtotal, diskon, pajak) keluar ke fungsi tanpa efek samping.",
            "whyUsed": "Paling rendah risikonya dan langsung bisa dipasangi unit test cepat."
          },
          {
            "code": "export function computeOrderSummary(lines: Array<{ unitPrice: number; qty: number }>, taxRate = 0.11) {",
            "syntaxFocus": "Input eksplisit & parameter default",
            "explanation": "Tidak membaca variabel global, tidak menyentuh req/res, tidak menyentuh database.",
            "whyUsed": "Deterministik 100%: input sama selalu menghasilkan output sama."
          },
          {
            "code": "  const subtotal = lines.reduce((sum, l) => sum + l.unitPrice * l.qty, 0);",
            "syntaxFocus": "Akumulasi integer rupiah",
            "explanation": "Menghitung total dasar seluruh baris barang.",
            "whyUsed": "Bersih dan dapat dipakai ulang di preview maupun checkout resmi."
          },
          {
            "code": "  const taxAmount = Math.round(subtotal * taxRate);",
            "syntaxFocus": "Pembulatan integer Rupiah",
            "explanation": "Memastikan angka pajak dibulatkan ke rupiah utuh agar tidak menyisakan pecahan desimal di DB INTEGER.",
            "whyUsed": "Mencegah error PostgreSQL invalid input syntax for type integer: \"4400.5\"."
          },
          {
            "code": "  return { subtotal, taxAmount, grandTotal: subtotal + taxAmount };",
            "syntaxFocus": "Keluaran terstruktur & konsisten",
            "explanation": "Mengembalikan seluruh komponen struk yang dibutuhkan untuk dicetak dan disimpan.",
            "whyUsed": "Memudahkan pengujian dengan expect(...).toEqual(...)."
          },
          {
            "code": "}",
            "syntaxFocus": "Penutup fungsi murni",
            "explanation": "Setelah ekstraksi ini, jalankan tes & commit sebelum melangkah ke ekstraksi Repository SQL.",
            "whyUsed": "Prinsip Refactoring Kecil: jangan pernah menggabungkan refactor struktur dengan penambahan fitur baru dalam 1 commit!"
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Mencampur Refactoring besar dengan penambahan fitur baru sekaligus dalam satu sesi",
          "mistake": "Begitu muncul bug, Anda tidak tahu apakah bug berasal dari refactor struktur atau dari logika fitur baru.",
          "industryFix": "Pisahkan: commit 1 khusus refactor (perilaku sama persis, tes hijau), baru commit 2 menambah fitur baru."
        }
      ]
    }
  ],
  "challenge": {
    "title": "Audit & Perbaiki 5 Cacat Produksi pada Kode Checkout Hasil AI",
    "fileName": "checkoutProduction.ts",
    "language": "ts",
    "context": "Kode checkout buatan AI berikut memiliki 5 cacat audit serius: lupa mengambil 1 koneksi khusus dari pool, lupa mengurutkan SKU anti-deadlock, lupa mengunci baris FOR UPDATE, lupa ROLLBACK di catch, dan lupa melepas koneksi di finally. Tambal 5 bagian kosongnya!",
    "lines": [
      {
        "lineNumber": 1,
        "parts": [
          {
            "type": "text",
            "value": "const sorted = [...items]."
          },
          {
            "type": "blank",
            "blankId": "b1"
          },
          {
            "type": "text",
            "value": "((a, b) => a.sku.localeCompare(b.sku));"
          }
        ]
      },
      {
        "lineNumber": 2,
        "parts": [
          {
            "type": "text",
            "value": "const client = await pool."
          },
          {
            "type": "blank",
            "blankId": "b2"
          },
          {
            "type": "text",
            "value": "();"
          }
        ]
      },
      {
        "lineNumber": 3,
        "parts": [
          {
            "type": "text",
            "value": "try { await client.query(\"BEGIN\");"
          }
        ]
      },
      {
        "lineNumber": 4,
        "parts": [
          {
            "type": "text",
            "value": "  await client.query(\"SELECT id, price, stock FROM products WHERE sku = ANY($1) ORDER BY sku ASC "
          },
          {
            "type": "blank",
            "blankId": "b3"
          },
          {
            "type": "text",
            "value": "\", [skus]);"
          }
        ]
      },
      {
        "lineNumber": 5,
        "parts": [
          {
            "type": "text",
            "value": "  await client.query(\"COMMIT\");"
          }
        ]
      },
      {
        "lineNumber": 6,
        "parts": [
          {
            "type": "text",
            "value": "} catch (err) { await client.query(\""
          },
          {
            "type": "blank",
            "blankId": "b4"
          },
          {
            "type": "text",
            "value": "\"); throw err; }"
          }
        ]
      },
      {
        "lineNumber": 7,
        "parts": [
          {
            "type": "text",
            "value": "finally { client."
          },
          {
            "type": "blank",
            "blankId": "b5"
          },
          {
            "type": "text",
            "value": "(); }"
          }
        ]
      }
    ],
    "blanks": {
      "b1": {
        "id": "b1",
        "placeholder": "urutkan",
        "acceptedAnswers": [
          "sort"
        ],
        "hint": "Metode array untuk mengurutkan SKU secara konsisten agar mencegah deadlock.",
        "widthCh": 8
      },
      "b2": {
        "id": "b2",
        "placeholder": "pinjam klien",
        "acceptedAnswers": [
          "connect"
        ],
        "hint": "Metode pada pg.Pool untuk meminjam 1 koneksi khusus demi transaksi BEGIN..COMMIT.",
        "widthCh": 10
      },
      "b3": {
        "id": "b3",
        "placeholder": "kunci baris",
        "acceptedAnswers": [
          "for update"
        ],
        "hint": "Klausa PostgreSQL untuk mengunci baris produk secara eksklusif selama transaksi.",
        "widthCh": 13
      },
      "b4": {
        "id": "b4",
        "placeholder": "batalkan tx",
        "acceptedAnswers": [
          "rollback"
        ],
        "hint": "Perintah SQL untuk membatalkan utuh seluruh perubahan transaksi saat terjadi error.",
        "widthCh": 11
      },
      "b5": {
        "id": "b5",
        "placeholder": "lepas pool",
        "acceptedAnswers": [
          "release"
        ],
        "hint": "Metode untuk mengembalikan koneksi ke pg.Pool di blok finally agar tidak bocor.",
        "widthCh": 10
      }
    },
    "expectedOutput": [
      "[OK] Pengurutan SKU (.sort) mencegah deadlock konkurensi.",
      "[OK] Koneksi eksklusif pool.connect() + FOR UPDATE + ROLLBACK terverifikasi.",
      "[OK] client.release() di blok finally mencegah kebocoran Connection Pool."
    ]
  },
  "scratchMission": {
    "title": "Capstone Akhir: Bangun Layanan Checkout Produksi Utuh TokoKarsa dari Nol",
    "milestoneName": "Milestone 08 · Capstone Produksi Full-Stack TokoKarsa",
    "scenario": "Satukan seluruh ilmu Fase 1–8 ke dalam satu layanan produksi server/services/checkoutCapstone.ts yang lolos seluruh 7-Point AI Code Audit: validasi runtime qty > 0 & keranjang tak kosong, pengecekan Idempotency-Key parameterized ($1), pengurutan SKU anti-deadlock, transaksi pool.connect() + BEGIN + SELECT ... FOR UPDATE + UPDATE stok + COMMIT, ROLLBACK di catch, dan client.release() di finally.",
    "fileName": "server/services/checkoutCapstone.ts",
    "requirements": [
      "Validasi runtime input: tolak keranjang kosong dan qty bukan integer positif (> 0).",
      "Urutkan daftar item berdasarkan SKU (.sort) sebelum mengunci baris di PostgreSQL.",
      "Ambil 1 koneksi khusus lewat pool.connect() dan mulai transaksi dengan BEGIN.",
      "Gunakan Parameterized Query ($1) untuk cek Idempotency-Key dan SELECT ... FOR UPDATE pada products.",
      "Sahkan dengan COMMIT, batalkan penuh dengan ROLLBACK di catch, dan WAJIB panggil client.release() di finally."
    ],
    "guidedSteps": [
      {
        "stepNumber": 1,
        "title": "Validasi Input Runtime & Urutkan SKU Anti-Deadlock",
        "instruction": "Di awal fungsi checkoutCapstone, periksa items tidak kosong dan setiap item.qty adalah bilangan bulat positif (Number.isInteger(item.qty) && item.qty > 0). Lalu buat salinan terurut berdasarkan SKU dengan [...items].sort(...).",
        "whyItMatters": "Menegakkan Trust Boundary di pintu masuk dan mencegah deadlock saat 2 kasir memindai kombinasi barang sama.",
        "syntaxTip": "if (!items.length) throw new Error(\"Keranjang kosong\");\nfor (const i of items) { if (!Number.isInteger(i.qty) || i.qty <= 0) throw new Error(\"Qty invalid\"); }\nconst sorted = [...items].sort((a, b) => a.sku.localeCompare(b.sku));",
        "ruleIds": [
          "r1",
          "r2"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Pinjam Koneksi pool.connect() & Mulai Transaksi BEGIN",
        "instruction": "Panggil const client = await pool.connect(); lalu buka blok try { await client.query(\"BEGIN\"); ... }.",
        "whyItMatters": "Seluruh perintah dalam 1 transaksi ACID PostgreSQL wajib berjalan pada 1 objek client yang sama.",
        "syntaxTip": "const client = await pool.connect();\ntry {\n  await client.query(\"BEGIN\");",
        "ruleIds": [
          "r3"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Cek Idempotency-Key ($1) & Kunci Produk dengan SELECT ... FOR UPDATE",
        "instruction": "Periksa tabel orders dengan WHERE idempotency_key = $1 (kembalikan order lama jika sudah ada), lalu kunci produk memakai SELECT id, sku, price, stock FROM products WHERE sku = ANY($1::text[]) ORDER BY sku ASC FOR UPDATE.",
        "whyItMatters": "Melindungi dari retry jaringan ganda, SQL Injection, N+1 Query, dan race condition stok bersamaan sekaligus.",
        "syntaxTip": "const prev = await client.query(\"SELECT id, total_amount FROM orders WHERE idempotency_key = $1\", [idempotencyKey]);\nif (prev.rows[0]) { await client.query(\"COMMIT\"); return prev.rows[0]; }\nconst locked = await client.query(\"SELECT id, sku, price, stock FROM products WHERE sku = ANY($1::text[]) ORDER BY sku ASC FOR UPDATE\", [skus]);",
        "ruleIds": [
          "r4",
          "r5"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Hitung Total Server-Side, Potong Stok & COMMIT",
        "instruction": "Hitung totalAmount dari harga resmi locked.rows, verifikasi stok cukup, jalankan UPDATE products SET stock = stock - $2 WHERE id = $1 AND stock >= $2, simpan struk, lalu sahkan dengan await client.query(\"COMMIT\").",
        "whyItMatters": "Menjamin total rupiah sah 100% dari harga server dan seluruh langkah tersimpan permanen bersama-sama.",
        "syntaxTip": "await client.query(\"UPDATE products SET stock = stock - $2 WHERE id = $1 AND stock >= $2\", [row.id, item.qty]);\nawait client.query(\"COMMIT\");",
        "ruleIds": [
          "r6"
        ]
      },
      {
        "stepNumber": 5,
        "title": "Lengkapi ROLLBACK di catch & client.release() di finally",
        "instruction": "Di blok catch (err), jalankan await client.query(\"ROLLBACK\") lalu throw err;. Di blok finally, WAJIB panggil client.release().",
        "whyItMatters": "Menutup kebocoran koneksi pool dan memastikan nol data korup saat terjadi kegagalan apa pun.",
        "syntaxTip": "} catch (err) {\n  await client.query(\"ROLLBACK\");\n  throw err;\n} finally {\n  client.release();\n}",
        "ruleIds": [
          "r7"
        ]
      }
    ],
    "starterCode": "interface OrderItemInput {\n  sku: string;\n  qty: number;\n}\n\ninterface DbClient {\n  query: (sql: string, params?: unknown[]) => Promise<{ rows: Array<Record<string, unknown>> }>;\n  release: () => void;\n}\n\ninterface DbPool {\n  connect: () => Promise<DbClient>;\n}\n\nexport async function checkoutCapstone(\n  pool: DbPool,\n  cashierId: number,\n  idempotencyKey: string,\n  items: OrderItemInput[]\n) {\n  // Langkah 1: Validasi runtime (items tidak kosong, qty integer > 0) & urutkan SKU (.sort)\n\n  // Langkah 2: Ambil koneksi khusus pool.connect() & BEGIN\n\n  // Langkah 3: Cek Idempotency-Key ($1) & kunci produk (SELECT ... FOR UPDATE)\n\n  // Langkah 4: Validasi stok, hitung total server, UPDATE stok & COMMIT\n\n  // Langkah 5: ROLLBACK di catch & client.release() di finally\n}\n",
    "solutionCode": "interface OrderItemInput {\n  sku: string;\n  qty: number;\n}\n\ninterface DbClient {\n  query: (sql: string, params?: unknown[]) => Promise<{ rows: Array<Record<string, unknown>> }>;\n  release: () => void;\n}\n\ninterface DbPool {\n  connect: () => Promise<DbClient>;\n}\n\nexport async function checkoutCapstone(\n  pool: DbPool,\n  cashierId: number,\n  idempotencyKey: string,\n  items: OrderItemInput[]\n) {\n  if (!Array.isArray(items) || items.length === 0) {\n    throw new Error('Keranjang belanja tidak boleh kosong.');\n  }\n  for (const item of items) {\n    if (!item.sku || !Number.isInteger(item.qty) || item.qty <= 0) {\n      throw new Error('SKU wajib diisi dan qty harus bilangan bulat positif.');\n    }\n  }\n\n  const sorted = [...items].sort((a, b) => a.sku.localeCompare(b.sku));\n  const skus = sorted.map((i) => i.sku);\n  const client = await pool.connect();\n\n  try {\n    await client.query('BEGIN');\n\n    const existing = await client.query(\n      'SELECT id, total_amount FROM orders WHERE idempotency_key = $1',\n      [idempotencyKey]\n    );\n    if (existing.rows[0]) {\n      await client.query('COMMIT');\n      return existing.rows[0];\n    }\n\n    const locked = await client.query(\n      'SELECT id, sku, price, stock FROM products WHERE sku = ANY($1::text[]) AND is_active = TRUE ORDER BY sku ASC FOR UPDATE',\n      [skus]\n    );\n\n    const bySku = new Map(locked.rows.map((r) => [String(r.sku), r]));\n    let totalAmount = 0;\n\n    for (const item of sorted) {\n      const product = bySku.get(item.sku);\n      if (!product) throw new Error(`SKU ${item.sku} tidak ditemukan.`);\n      if (Number(product.stock) < item.qty) {\n        throw new Error(`Stok ${item.sku} tidak mencukupi.`);\n      }\n      totalAmount += Number(product.price) * item.qty;\n      await client.query(\n        'UPDATE products SET stock = stock - $2 WHERE id = $1 AND stock >= $2',\n        [product.id, item.qty]\n      );\n    }\n\n    const created = await client.query(\n      'INSERT INTO orders (cashier_id, idempotency_key, total_amount) VALUES ($1, $2, $3) RETURNING id, total_amount',\n      [cashierId, idempotencyKey, totalAmount]\n    );\n\n    await client.query('COMMIT');\n    return created.rows[0];\n  } catch (err) {\n    await client.query('ROLLBACK');\n    throw err;\n  } finally {\n    client.release();\n  }\n}\n",
    "rules": [
      {
        "id": "r1",
        "label": "Validasi runtime: menolak keranjang kosong & qty bukan integer positif",
        "anyPatterns": [
          "number.isinteger",
          "qty <= 0"
        ]
      },
      {
        "id": "r2",
        "label": "Mengurutkan SKU (.sort) sebelum mengunci baris (Anti-Deadlock)",
        "anyPatterns": [
          ".sort("
        ]
      },
      {
        "id": "r3",
        "label": "Meminjam koneksi eksklusif pool.connect() & membuka transaksi BEGIN",
        "anyPatterns": [
          "pool.connect(",
          "begin"
        ]
      },
      {
        "id": "r4",
        "label": "Memeriksa Idempotency-Key dengan Parameterized Query ($1)",
        "anyPatterns": [
          "idempotency_key",
          "$1"
        ]
      },
      {
        "id": "r5",
        "label": "Mengunci baris produk dengan SELECT ... FOR UPDATE (Anti Race-Condition)",
        "anyPatterns": [
          "for update"
        ]
      },
      {
        "id": "r6",
        "label": "Mengurangi stok dengan harga server & mengesahkan transaksi COMMIT",
        "anyPatterns": [
          "update products",
          "commit"
        ]
      },
      {
        "id": "r7",
        "label": "Membatalkan dengan ROLLBACK di catch & melepas koneksi client.release() di finally",
        "anyPatterns": [
          "rollback",
          "client.release("
        ]
      }
    ],
    "expectedOutput": [
      "[PASS] CAPSTONE LOLOS AUDIT 7-TITIK PRODUKSI TOKOKARSA POS!",
      "[PASS] Trust Boundary, Idempotency-Key, Anti-Deadlock, dan Transaksi ACID terverifikasi.",
      "[PASS] Kebocoran Connection Pool tertutup rapat lewat client.release() di blok finally."
    ]
  },
  "quiz": [
    {
      "id": "f22-q1",
      "question": "Apa perbedaan utama antara Spec-First Engineering dengan \"vibe coding\" saat bekerja bersama AI?",
      "options": [
        "Spec-First melarang penggunaan TypeScript",
        "Spec-First menyusun kontrak data, invarian bisnis, aturan keamanan, dan ruang lingkup file sebelum meminta AI menulis kode",
        "Vibe coding selalu lebih cepat untuk sistem finansial besar",
        "Spec-First berarti menulis seluruh kode tanpa AI sama sekali"
      ],
      "correctIndex": 1,
      "explanation": "Menyusun spesifikasi kontrak terlebih dahulu memangkas ruang tebakan liar AI sehingga hasil kodenya konsisten, aman, dan mudah diaudit."
    },
    {
      "id": "f22-q2",
      "question": "Mengapa strategi Vertical Slice jauh lebih direkomendasikan daripada membangun seluruh halaman UI dummy dulu sebelum menyentuh backend & database?",
      "options": [
        "Karena React tidak mendukung data dummy",
        "Karena setiap irisan langsung menguji integrasi nyata dari PostgreSQL -> API -> UI sehingga ketidakcocokan kontrak langsung ketahuan sejak awal",
        "Karena mengurangi kebutuhan memiliki database",
        "Karena tidak memerlukan Git branch"
      ],
      "correctIndex": 1,
      "explanation": "Vertical Slice memastikan aplikasi bekerja ujung-ke-ujung pada setiap milestone dan menghilangkan risiko rombak ulang besar-besaran."
    },
    {
      "id": "f22-q3",
      "question": "Saat mengaudit kode transaksi PostgreSQL buatan AI di Node.js (driver pg), Anda melihat AI menulis `await pool.query(\"BEGIN\"); ... await pool.query(\"COMMIT\");`. Mengapa ini adalah bug serius?",
      "options": [
        "Karena perintah BEGIN harus ditulis huruf kecil",
        "Karena setiap panggilan pool.query() bisa memakai koneksi berbeda dari pool sehingga transaksi tidak berjalan atomik pada 1 koneksi yang sama",
        "Karena pg.Pool tidak mendukung perintah COMMIT",
        "Tidak ada bug, keduanya sama persis"
      ],
      "correctIndex": 1,
      "explanation": "Transaksi multi-query di node-postgres wajib meminjam 1 koneksi khusus lewat `const client = await pool.connect()` dan melepasnya via `client.release()` di `finally`."
    },
    {
      "id": "f22-q4",
      "question": "Apa yang terjadi di server produksi setelah 15 transaksi gagal jika kode transaksi lupa memanggil `client.release()` di dalam blok `finally`?",
      "options": [
        "PostgreSQL otomatis menghapus seluruh tabel",
        "Seluruh slot Connection Pool habis bocor (exhausted) sehingga seluruh request kasir berikutnya menggantung mati",
        "Kecepatan server meningkat dua kali lipat",
        "Node.js otomatis memanggil ROLLBACK dan release secara instan"
      ],
      "correctIndex": 1,
      "explanation": "Kebocoran koneksi pool adalah salah satu bug produksi paling mematikan; selalu tempatkan `client.release()` di dalam blok `finally`."
    },
    {
      "id": "f22-q5",
      "question": "Anda masuk ke repositori proyek lama buatan AI berisi 50 file dan diminta memperbaiki bug checkout. Langkah pertama apa yang paling efektif?",
      "options": [
        "Menghapus semua file lalu menulis ulang dari nol",
        "Membaca package.json, skema DB/migrasi, lalu menelusuri 1 garis lurus rute POST /api/orders -> Controller -> Service -> SQL",
        "Membaca setiap file CSS satu per satu dari abjad A sampai Z",
        "Langsung mengubah 15 file sekaligus tanpa membuat branch Git"
      ],
      "correctIndex": 1,
      "explanation": "Memetakan kontrak sistem (package.json + skema DB) lalu menelusuri 1 vertikal alur request membuat kode asing langsung dipahami dalam hitungan menit."
    },
    {
      "id": "f22-q6",
      "question": "Mengapa saat melakukan Refactoring kode berantakan kita TIDAK boleh menggabungkannya dengan penambahan fitur baru dalam 1 commit?",
      "options": [
        "Karena Git menolak commit yang mengubah lebih dari 2 file",
        "Karena jika muncul bug, mustahil membedakan apakah kesalahan berasal dari perombakan struktur atau dari logika fitur baru",
        "Karena TypeScript tidak mendukung refactoring",
        "Karena unit test tidak bisa dijalankan saat refactor"
      ],
      "correctIndex": 1,
      "explanation": "Pisahkan commit refactor murni (perilaku sama persis, semua tes tetap hijau) dari commit fitur baru agar investigasi bug selalu jernih."
    },
    {
      "id": "f22-q7",
      "question": "Dalam 7-Point AI Code Audit Checklist, Anda menemukan kode AI menulis `req.body.totalAmount` langsung ke `INSERT INTO orders` dan `req.body.userId` sebagai `cashier_id`. Dua prinsip fundamental apa yang dilanggar?",
      "options": [
        "CSS Grid dan Flexbox",
        "Trust Boundary (Never Trust the Client) dan Identitas Sesi Anti-IDOR",
        "Tree-Shaking dan Minification",
        "React Hydration dan Lazy Loading"
      ],
      "correctIndex": 1,
      "explanation": "Total rupiah wajib dihitung ulang di server dari tabel products, dan cashier_id wajib diambil dari req.user.id hasil autentikasi server."
    },
    {
      "id": "f22-q8",
      "question": "Manakah pernyataan yang paling tepat mengenai backup database PostgreSQL sebelum Go-Live produksi?",
      "options": [
        "Cukup ekspor file CSV sekali saat pertama kali meluncurkan toko",
        "Aktifkan backup otomatis + Point-in-Time Recovery (PITR) DAN uji prosedur pemulihan (restore test) secara berkala ke staging",
        "Backup tidak diperlukan karena PostgreSQL sudah memiliki ACID",
        "Simpan file backup di dalam folder public/ agar mudah diunduh"
      ],
      "correctIndex": 1,
      "explanation": "ACID melindungi dari crash sistem/konkurensi, bukan dari kesalahan manusia (seperti salah DELETE) atau bencana disk — backup otomatis yang teruji restore adalah kewajiban produksi."
    }
  ]
};
