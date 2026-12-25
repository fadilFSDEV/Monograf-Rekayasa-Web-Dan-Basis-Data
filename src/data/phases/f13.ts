import type { RawPhaseModule } from '../../types';

export const PHASE_F13: RawPhaseModule = {
  id: 13,
  blockId: 'D',
  status: 'ready',
  layer: 'Blok D · Backend & Database',
  title: 'HTTP Mendalam & Node.js / Express',
  shortTitle: 'HTTP, Node & Express',
  subtitle:
    'Anatomi HTTP lengkap & caching, runtime Node.js (fs, path, process.env) dan prinsip Never Trust the Client, server HTTP pertama tanpa framework (node:http), routing & middleware Express, hingga menguji API dengan Thunder Client, Postman, curl.exe, Invoke-RestMethod, dan file .http.',
  estimatedMinutes: 1080,
  posMilestone: 'CRUD API produk TokoKarsa in-memory (Express + array, belum database)',
  objectives: [
    'Memahami anatomi lengkap pesan HTTP (request line, header, body, status code, dan caching dengan ETag/Cache-Control).',
    'Membedakan lingkungan Node.js dari browser (node:fs/promises, node:path, process.env) dan menegakkan prinsip Never Trust the Client.',
    'Membangun server HTTP pertama tanpa framework menggunakan modul bawaan node:http untuk memahami cara kerja request dan response dari akarnya.',
    'Menguasai routing Express, pembacaan req.params, req.query, dan req.body, serta pengelompokan rute dengan express.Router().',
    'Memahami pipa middleware (req, res, next), urutan pendaftaran yang benar, fallback 404, dan Error Handler 4-argumen.',
    'Menguji endpoint API (skenario sukses maupun error) memakai Thunder Client, Postman, file .http, curl.exe, dan Invoke-RestMethod di Windows PowerShell 5.1.',
  ],
  simulatorId: 'rest-api',
  simulatorTitle: 'Simulator Pipa Middleware Express & Trust Boundary (In-Memory)',
  simulatorSubtitle:
    'Uji aliran request melewati requestLogger, express.json(), validasi input, dan route handler array in-memory — termasuk efek lupa memanggil next().',
  submodules: [
    {
      id: 'f13-m1',
      code: '13.1',
      title: 'Anatomi Lengkap HTTP: Method, Headers, Body, Status Code & Caching',
      summary:
        'Membedah struktur asli pesan HTTP yang saling dikirim browser dan server, makna status code 2xx/3xx/4xx/5xx, serta cara kerja caching dengan Cache-Control dan ETag.',
      estimatedMinutes: 30,
      paragraphs: [
        'Setelah mengenal HTTP secara ringan di F01, sekarang saatnya memahami strukturnya secara utuh sebagai bekal membangun server sendiri. HTTP (HyperText Transfer Protocol) selalu berjalan berpasangan: klien mengirim Request dan server membalas Response. Sifat terpentingnya adalah stateless—server tidak otomatis mengingat percakapan 1 detik lalu, sehingga setiap pesan harus lengkap dan berdiri sendiri.',
        'Satu pesan HTTP Request memiliki 4 bagian berurutan: (1) Request Line berisi Method, path tujuan, dan versi protokol (misalnya POST /api/products HTTP/1.1); (2) Headers berisi metadata pasangan Kunci: Nilai seperti Content-Type dan Accept; (3) satu baris kosong pemisah; dan (4) Body berisi muatan data (biasanya JSON pada POST, PUT, dan PATCH, dan jangan ditaruh pada GET).',
        'Pesan HTTP Response juga punya 4 bagian serupa: (1) Status Line (misalnya HTTP/1.1 201 Created); (2) Headers balasan (misalnya Content-Type dan Cache-Control); (3) baris kosong pemisah; dan (4) Body balasan. Kode status 3 digit tidak boleh asal dipilih: 2xx berarti berhasil, 3xx berarti pengalihan atau jawaban cache (304 Not Modified), 4xx berarti kesalahan pengirim/klien (400 input salah, 404 tidak ditemukan, 405 method salah, 409 data duplikat/konflik), dan 5xx berarti gangguan di sisi server (500, 503).',
        'Untuk menghemat kuota jaringan dan mempercepat aplikasi, HTTP menyediakan mekanisme Caching. Header Cache-Control mengatur apakah respons boleh disimpan sementara (misalnya public, max-age=60 untuk katalog umum, atau no-store untuk data sensitif yang tidak boleh tertinggal di cache). Selain itu, server dapat menempelkan sidik jari versi data bernama ETag; saat klien mengirim kembali ETag tersebut lewat header If-None-Match dan data belum berubah, server cukup menjawab 304 Not Modified tanpa mengirim ulang body.',
      ],
      analogy:
        'Pesan HTTP seperti formulir pesanan bertulis rapi di loket kantor pos: baris pertama menyebutkan jenis layanan dan alamat loket (Method + Path), catatan di luar amplop menjelaskan format dokumen di dalamnya (Headers), garis lipatan kosong memisahkan catatan dari isi (baris kosong), lalu isi formulir pesanan ada di dalam amplop (Body).',
      bullets: [
        'Safe artinya tidak mengubah data di server (GET). Idempotent artinya diulang berkali-kali hasilnya tetap sama (GET, PUT, DELETE).',
        'Nama header HTTP bersifat tidak peka huruf besar/kecil (Content-Type sama dengan content-type), sehingga parser sebaiknya menormalkan nama header ke lowercase.',
        'Jangan pernah membalas 200 OK untuk request yang sebenarnya gagal—gunakan 400, 404, 405, 409, atau 500 secara jujur.',
        'ETag + If-None-Match menghemat bandwidth lewat balasan 304 Not Modified ketika isi katalog TokoKarsa belum berubah.',
      ],
      table: {
        caption: 'Peta HTTP Method, Sifat Keamanan & Contoh pada API Produk TokoKarsa',
        headers: ['Method', 'Tujuan Utama', 'Idempoten?', 'Contoh Endpoint'],
        rows: [
          ['GET', 'Membaca daftar atau detail produk tanpa mengubah data', 'Ya (Aman)', 'GET /api/products?q=kopi'],
          ['POST', 'Menambah produk baru ke daftar server', 'Tidak', 'POST /api/products'],
          ['PUT', 'Mengganti seluruh data satu produk sekaligus', 'Ya', 'PUT /api/products/KPI-01'],
          ['PATCH', 'Memperbarui sebagian field (misal hanya stok atau harga)', 'Bergantung', 'PATCH /api/products/KPI-01'],
          ['DELETE', 'Menghapus satu produk dari daftar', 'Ya', 'DELETE /api/products/KPI-01'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Pesan HTTP Mentah POST Produk Baru',
        language: 'http',
        caption: 'Amati struktur Request (atas) dan Response (bawah) saat menambah produk GUL-01 ke TokoKarsa.',
        lines: [
          {
            code: 'POST /api/products HTTP/1.1',
            syntaxFocus: 'Request Line (Method + Path + Versi)',
            explanation: 'Memberi tahu server bahwa klien ingin membuat resource produk baru di alamat /api/products memakai HTTP/1.1.',
            whyUsed: 'URL /api/products yang sama dapat melayani GET (baca daftar) dan POST (tambah baru) karena dibedakan oleh Method.',
          },
          {
            code: 'Host: localhost:4000',
            syntaxFocus: 'Header Host (Wajib di HTTP/1.1)',
            explanation: 'Menyebutkan alamat server dan port tujuan permintaan.',
            whyUsed: 'Memungkinkan satu komputer server melayani beberapa domain atau alamat sekaligus.',
          },
          {
            code: 'Content-Type: application/json',
            syntaxFocus: 'Header MIME Type Request',
            explanation: 'Menyatakan bahwa isi Body ditulis dalam format JSON, bukan teks biasa atau data form.',
            whyUsed: 'Tanpa header ini, server tidak tahu cara mengurai body JSON kiriman klien.',
          },
          {
            code: 'Accept: application/json',
            syntaxFocus: 'Header Negosiasi Format Balasan',
            explanation: 'Memberi sinyal bahwa klien mengharapkan balasan berformat JSON.',
            whyUsed: 'Membantu server memilih format respons yang tepat (JSON alih-alih HTML).',
          },
          {
            code: '{ "sku": "GUL-01", "name": "Gula Aren 500g", "price": 25000, "stock": 10 }',
            syntaxFocus: 'Request Body JSON',
            explanation: 'Muatan data produk baru yang diletakkan setelah satu baris kosong pemisah.',
            whyUsed: 'Data terstruktur mudah dibaca, divalidasi, dan diproses oleh server backend.',
          },
          {
            code: 'HTTP/1.1 201 Created',
            syntaxFocus: 'Status Line 201 Created',
            explanation: 'Server menegaskan bahwa produk baru berhasil dibuat di daftar server.',
            whyUsed: 'Lebih presisi daripada 200 OK untuk operasi penciptaan resource baru (POST).',
          },
          {
            code: 'Cache-Control: no-store',
            syntaxFocus: 'Header Pengendali Cache',
            explanation: 'Melarang browser atau perantara jaringan menyimpan respons pembuatan data ini ke dalam cache.',
            whyUsed: 'Perubahan data transaksi/produk harus selalu segar dan tidak memunculkan data basi.',
          },
        ],
      },
      exercises: [
        {
          id: 'f13-m1-ex1',
          title: 'Klasifikasikan Status Code HTTP',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `classifyHttpStatus(code: number): string` agar mengembalikan teks persis:\n- 200 sampai 299 -> `"2xx-SUKSES"`\n- 300 sampai 399 -> `"3xx-CACHE/REDIRECT"`\n- 400 sampai 499 -> `"4xx-SALAH-KLIEN"`\n- 500 sampai 599 -> `"5xx-SALAH-SERVER"`\n- selain itu -> `"TIDAK-DIKENAL"`\n\nOutput yang dicetak oleh kode uji di bawah harus persis per baris: `<kode>:<hasil>`.',
          starterCode: `function classifyHttpStatus(code: number): string {
  // TODO: kembalikan kategori status code sesuai aturan instruksi
  return 'TIDAK-DIKENAL';
}

const sampleCodes: number[] = [201, 304, 404, 500, 100];
for (const code of sampleCodes) {
  console.log(code + ':' + classifyHttpStatus(code));
}`,
          expectedOutput: [
            '201:2xx-SUKSES',
            '304:3xx-CACHE/REDIRECT',
            '404:4xx-SALAH-KLIEN',
            '500:5xx-SALAH-SERVER',
            '100:TIDAK-DIKENAL',
          ],
          hints: [
            'Gunakan percabangan `if` berurutan memeriksa rentang `code >= 200 && code <= 299` dan seterusnya.',
            'Angka 100 (kelompok 1xx Informational) tidak masuk rentang 200..599 sehingga harus mengembalikan `"TIDAK-DIKENAL"`.',
          ],
          solution: `function classifyHttpStatus(code: number): string {
  if (code >= 200 && code <= 299) return '2xx-SUKSES';
  if (code >= 300 && code <= 399) return '3xx-CACHE/REDIRECT';
  if (code >= 400 && code <= 499) return '4xx-SALAH-KLIEN';
  if (code >= 500 && code <= 599) return '5xx-SALAH-SERVER';
  return 'TIDAK-DIKENAL';
}

const sampleCodes: number[] = [201, 304, 404, 500, 100];
for (const code of sampleCodes) {
  console.log(code + ':' + classifyHttpStatus(code));
}`,
        },
        {
          id: 'f13-m1-ex2',
          title: 'Parse Pesan HTTP Request Mentah',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `parseRawHttpRequest(raw: string): ParsedRequest` untuk memecah teks HTTP mentah menjadi objek `{ method, path, contentType, hasBody }`:\n- Pisahkan bagian kepala dan body menggunakan pemisah `"\\n\\n"`.\n- Baris pertama kepala adalah `METHOD PATH HTTP/1.1` (ambil kata ke-0 sebagai `method`, kata ke-1 sebagai `path`).\n- Ubah nama header menjadi huruf kecil (`toLowerCase()`) agar `"Content-Type"` maupun `"content-type"` terbaca.\n- Jika header `content-type` tidak ada, isi `contentType` dengan `"none"`.\n- `hasBody` bernilai `true` bila bagian body setelah `.trim()` tidak kosong.\n\nOutput yang dicetak kode uji harus berformat `<method> <path> | ct=<contentType> | body=<hasBody>`.',
          starterCode: `interface ParsedRequest {
  method: string;
  path: string;
  contentType: string;
  hasBody: boolean;
}

function parseRawHttpRequest(raw: string): ParsedRequest {
  // TODO: pecah raw pada "\\n\\n", baca request line, header lowercase, dan body
  return { method: '', path: '', contentType: 'none', hasBody: false };
}

const req1 = 'GET /api/products HTTP/1.1\\nHost: localhost:4000';
const req2 = 'POST /api/products HTTP/1.1\\nContent-Type: application/json\\n\\n{"sku":"KPI-01"}';
const req3 = 'PATCH /api/products/KPI-01 HTTP/1.1\\ncontent-type: application/json\\n\\n{"stock":10}';
const r1 = parseRawHttpRequest(req1);
const r2 = parseRawHttpRequest(req2);
const r3 = parseRawHttpRequest(req3);
console.log(r1.method + ' ' + r1.path + ' | ct=' + r1.contentType + ' | body=' + r1.hasBody);
console.log(r2.method + ' ' + r2.path + ' | ct=' + r2.contentType + ' | body=' + r2.hasBody);
console.log(r3.method + ' ' + r3.path + ' | ct=' + r3.contentType + ' | body=' + r3.hasBody);`,
          expectedOutput: [
            'GET /api/products | ct=none | body=false',
            'POST /api/products | ct=application/json | body=true',
            'PATCH /api/products/KPI-01 | ct=application/json | body=true',
          ],
          hints: [
            'Gunakan `const sepIdx = raw.indexOf("\\n\\n");` untuk memisahkan head dan body.',
            'Untuk tiap baris header (mulai indeks 1), cari tanda `:` pertama dengan `line.indexOf(":")`, lalu normalisasi key dengan `.trim().toLowerCase()`.',
          ],
          solution: `interface ParsedRequest {
  method: string;
  path: string;
  contentType: string;
  hasBody: boolean;
}

function parseRawHttpRequest(raw: string): ParsedRequest {
  const sepIdx = raw.indexOf('\\n\\n');
  const head = sepIdx >= 0 ? raw.slice(0, sepIdx) : raw;
  const body = sepIdx >= 0 ? raw.slice(sepIdx + 2).trim() : '';
  const lines = head.split('\\n');
  const startParts = (lines[0] ?? '').trim().split(/\\s+/);
  const method = startParts[0] ?? '';
  const path = startParts[1] ?? '';
  let contentType = 'none';

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim().toLowerCase();
    const val = line.slice(colonIdx + 1).trim();
    if (key === 'content-type' && val.length > 0) {
      contentType = val;
    }
  }

  return { method, path, contentType, hasBody: body.length > 0 };
}

const req1 = 'GET /api/products HTTP/1.1\\nHost: localhost:4000';
const req2 = 'POST /api/products HTTP/1.1\\nContent-Type: application/json\\n\\n{"sku":"KPI-01"}';
const req3 = 'PATCH /api/products/KPI-01 HTTP/1.1\\ncontent-type: application/json\\n\\n{"stock":10}';
const r1 = parseRawHttpRequest(req1);
const r2 = parseRawHttpRequest(req2);
const r3 = parseRawHttpRequest(req3);
console.log(r1.method + ' ' + r1.path + ' | ct=' + r1.contentType + ' | body=' + r1.hasBody);
console.log(r2.method + ' ' + r2.path + ' | ct=' + r2.contentType + ' | body=' + r2.hasBody);
console.log(r3.method + ' ' + r3.path + ' | ct=' + r3.contentType + ' | body=' + r3.hasBody);`,
        },
        {
          id: 'f13-m1-ex3',
          title: 'Evaluasi Cache ETag & 304 Not Modified',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `evaluateCacheResponse(currentEtag: string, clientIfNoneMatch?: string): CacheDecision`:\n- Jika `clientIfNoneMatch` ada dan setelah `.trim()` sama persis dengan `currentEtag`, kembalikan `{ status: 304, cacheControl: "no-cache", sendBody: false }`.\n- Selain itu (ETag berbeda atau header kosong/undefined), kembalikan `{ status: 200, cacheControl: "public, max-age=60", sendBody: true }`.\n\nOutput yang dicetak kode uji harus berformat `<status> | <cacheControl> | body=<sendBody>`.',
          starterCode: `interface CacheDecision {
  status: number;
  cacheControl: string;
  sendBody: boolean;
}

function evaluateCacheResponse(
  currentEtag: string,
  clientIfNoneMatch?: string
): CacheDecision {
  // TODO: bandingkan header If-None-Match dengan ETag saat ini
  return { status: 200, cacheControl: 'public, max-age=60', sendBody: true };
}

const c1 = evaluateCacheResponse('"v2"', ' "v2" ');
const c2 = evaluateCacheResponse('"v2"', '"v1"');
const c3 = evaluateCacheResponse('"v2"', undefined);
console.log(c1.status + ' | ' + c1.cacheControl + ' | body=' + c1.sendBody);
console.log(c2.status + ' | ' + c2.cacheControl + ' | body=' + c2.sendBody);
console.log(c3.status + ' | ' + c3.cacheControl + ' | body=' + c3.sendBody);`,
          expectedOutput: [
            '304 | no-cache | body=false',
            '200 | public, max-age=60 | body=true',
            '200 | public, max-age=60 | body=true',
          ],
          hints: [
            'Pastikan memeriksa `clientIfNoneMatch !== undefined` sebelum memanggil `.trim()`.',
            'Respons 304 Not Modified tidak mengirim ulang isi body (`sendBody: false`).',
          ],
          solution: `interface CacheDecision {
  status: number;
  cacheControl: string;
  sendBody: boolean;
}

function evaluateCacheResponse(
  currentEtag: string,
  clientIfNoneMatch?: string
): CacheDecision {
  if (clientIfNoneMatch !== undefined && clientIfNoneMatch.trim() === currentEtag) {
    return { status: 304, cacheControl: 'no-cache', sendBody: false };
  }
  return { status: 200, cacheControl: 'public, max-age=60', sendBody: true };
}

const c1 = evaluateCacheResponse('"v2"', ' "v2" ');
const c2 = evaluateCacheResponse('"v2"', '"v1"');
const c3 = evaluateCacheResponse('"v2"', undefined);
console.log(c1.status + ' | ' + c1.cacheControl + ' | body=' + c1.sendBody);
console.log(c2.status + ' | ' + c2.cacheControl + ' | body=' + c2.sendBody);
console.log(c3.status + ' | ' + c3.cacheControl + ' | body=' + c3.sendBody);`,
        },
      ],
      pitfalls: [
        {
          title: 'Mengembalikan HTTP 200 OK untuk semua error',
          mistake: 'Server membalas 200 OK dengan JSON `{ "ok": false, "msg": "Produk tidak ditemukan" }`, sehingga alat uji dan `fetch` (`res.ok`) mengira permintaan berhasil.',
          industryFix: 'Gunakan status code semantik: 400 untuk input salah, 404 untuk data tidak ada, 405 untuk method tidak diizinkan, 409 untuk duplikat SKU, dan 500 untuk error internal server.',
        },
        {
          title: 'Lupa Content-Type: application/json atau menaruh body pada GET',
          mistake: 'Klien mengirim JSON tanpa header `Content-Type: application/json`, atau mengirim payload body di dalam request `GET` yang sering diabaikan proxy maupun browser.',
          industryFix: 'Selalu sertakan `Content-Type: application/json` pada `POST`/`PUT`/`PATCH`, dan kirim filter `GET` melalui query string (`?q=kopi`).',
        },
      ],
    },
    {
      id: 'f13-m2',
      code: '13.2',
      title: 'Node.js Runtime (fs, path, process.env) & "Never Trust the Client"',
      summary:
        'Membedakan JavaScript di server Node.js vs di browser, memakai modul bawaan fs/path dan process.env secara aman, serta menerapkan batas kepercayaan server agar harga tidak bisa dipalsukan klien.',
      estimatedMinutes: 30,
      paragraphs: [
        'Node.js menjalankan mesin JavaScript V8 di luar browser—langsung di atas sistem operasi Windows, macOS, atau Linux. Karena bukan browser, Node.js tidak memiliki `window`, `document`, atau `localStorage`. Sebagai gantinya, ia menyediakan modul bawaan seperti `node:fs/promises` (membaca/menulis file secara non-blocking), `node:path` (menggabungkan path folder dengan aman lintas OS), dan objek global `process.env` (membaca pengaturan konfigurasi dari lingkungan seperti `PORT` dan `NODE_ENV`).',
        'Sifat kunci Node.js adalah single-threaded event-driven non-blocking I/O. Satu proses Node.js dapat melayani banyak request bersamaan selama thread utamanya tidak diblokir operasi sinkron berat seperti `readFileSync` atau perulangan raksasa. Saat memakai `await readFile(...)` dari `node:fs/promises`, Node.js menyerahkan pekerjaan baca disk ke sistem operasi lalu tetap luang melayani permintaan lain.',
        'Aturan keamanan nomor satu di pengembangan backend adalah: NEVER TRUST THE CLIENT (jangan pernah percaya kiriman klien). Segala hal di sisi browser—validasi form, tombol yang dinonaktifkan, atau kode TypeScript—bisa dilewati pengguna dengan mengirim request manual. Seseorang bisa saja mengirim `{ "sku": "KPI-01", "qty": 2, "unitPrice": 1 }` langsung ke server.',
        'Oleh sebab itu, server adalah Trust Boundary (garis batas kepercayaan) dan satu-satunya hakim kebenaran angka. Klien cukup mengirim `sku` dan `qty`; server wajib mengabaikan harga kiriman klien, lalu mengambil harga resmi dari katalog server sendiri sebelum menghitung total tagihan.',
      ],
      analogy:
        'Browser adalah formulir kertas yang diisi pembeli di meja depan, sedangkan server Node.js adalah loket kasir berkaca tebal di belakang. Walaupun pembeli menulis "Total: Rp 1" di formulirnya, kasir tetap wajib memeriksa daftar harga resmi di dalam loket dan menghitung sendiri.',
      bullets: [
        'Gunakan `node:fs/promises` (`await readFile`), bukan `readFileSync`, agar alur event loop server tidak macet.',
        'Selalu gunakan `path.join(...)` alih-alih menulis garis miring manual `\\` atau `/`, dan tolak nama file yang mengandung `..` (mencegah path traversal).',
        'Baca konfigurasi seperti `PORT` dari `process.env` dengan validasi dan nilai fallback yang aman (misal `4000`).',
        'Selalu hitung ulang subtotal dan total dari katalog di sisi server—jangan pernah percaya `unitPrice` atau `total` dari klien.',
      ],
      table: {
        caption: 'Perbedaan Lingkungan JavaScript di Browser vs Node.js',
        headers: ['Aspek', 'Browser (Frontend)', 'Node.js (Backend)'],
        rows: [
          ['Akses layar / DOM', 'Ada (`window`, `document`)', 'Tidak ada'],
          ['Akses file disk', 'Tidak boleh sembarangan', 'Ada (`node:fs/promises`)'],
          ['Path folder lintas OS', 'URL relatif', 'Ada (`node:path`)'],
          ['Variabel konfigurasi', 'Build-time / kode publik', '`process.env` (di server)'],
          ['Status kepercayaan', 'Tidak tepercaya (bisa dimodifikasi user)', 'Trust Boundary (sumber kebenaran)'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Skrip Node.js: path, fs/promises, process.env & Harga Resmi Server',
        language: 'ts',
        caption: 'Contoh murni Node.js tanpa framework HTTP maupun Express.',
        lines: [
          {
            code: "import { readFile } from 'node:fs/promises';",
            syntaxFocus: 'Modul bawaan node:fs/promises',
            explanation: 'Mengimpor versi Promise dari baca file agar tidak memblokir thread utama Node.js.',
            whyUsed: 'Awalan `node:` menegaskan bahwa ini modul bawaan Node.js, bukan paket pihak ketiga.',
          },
          {
            code: "import path from 'node:path';",
            syntaxFocus: 'Modul bawaan node:path',
            explanation: 'Menyediakan fungsi penggabungan path yang otomatis menyesuaikan `\\` (Windows) dan `/` (macOS/Linux).',
            whyUsed: 'Mencegah bug path rusak saat kode dijalankan di sistem operasi yang berbeda.',
          },
          {
            code: 'const PORT = Number(process.env.PORT ?? 4000);',
            syntaxFocus: 'process.env dengan fallback',
            explanation: 'Membaca nomor port dari lingkungan server; bila belum diatur, gunakan 4000.',
            whyUsed: 'Memudahkan penggantian port tanpa mengubah kode sumber.',
          },
          {
            code: "const catalogPath = path.join(process.cwd(), 'data', 'products.json');",
            syntaxFocus: 'path.join + process.cwd()',
            explanation: 'Menyusun lokasi file katalog secara relatif terhadap direktori kerja proyek.',
            whyUsed: 'Tidak meng-hardcode path milik komputer tertentu seperti `C:\\Users\\Budi\\...`.',
          },
          {
            code: 'interface CatalogProduct { sku: string; name: string; price: number; stock: number; }',
            syntaxFocus: 'Kontrak tipe produk server',
            explanation: 'Menentukan bentuk data resmi katalog TokoKarsa di sisi server.',
            whyUsed: 'TypeScript memastikan akses properti `price` dan `stock` bebas salah ketik.',
          },
          {
            code: 'const OFFICIAL_CATALOG: CatalogProduct[] = [',
            syntaxFocus: 'Daftar harga resmi server',
            explanation: 'Array katalog acuan yang berada di dalam batas kepercayaan server.',
            whyUsed: 'Menjadi satu-satunya sumber harga sah untuk menghitung total pesanan.',
          },
          {
            code: "  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 8 },",
            syntaxFocus: 'Data SKU standar TokoKarsa',
            explanation: 'Menjaga konsistensi SKU dari fase HTML/React sebelumnya.',
            whyUsed: 'Memudahkan transisi belajar tanpa menghafal produk baru.',
          },
          {
            code: "  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, stock: 6 },",
            syntaxFocus: 'Data SKU kedua',
            explanation: 'Produk resmi kedua pada katalog TokoKarsa.',
            whyUsed: 'Siap dipakai untuk simulasi perhitungan multi-item.',
          },
          {
            code: "  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000, stock: 4 },",
            syntaxFocus: 'Data SKU ketiga',
            explanation: 'Produk resmi ketiga pada katalog TokoKarsa.',
            whyUsed: 'Melengkapi katalog dasar in-memory.',
          },
          {
            code: "  { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000, stock: 5 },",
            syntaxFocus: 'Data SKU keempat',
            explanation: 'Produk resmi keempat pada katalog TokoKarsa.',
            whyUsed: 'Menyeragamkan 4 produk inti lintas fase.',
          },
          {
            code: '];',
            syntaxFocus: 'Penutup katalog resmi',
            explanation: 'Mengakhiri deklarasi katalog acuan di memori server.',
            whyUsed: 'Siap dibaca oleh fungsi kalkulasi harga terpercaya.',
          },
          {
            code: 'export async function loadCatalogFromDisk(): Promise<CatalogProduct[]> {',
            syntaxFocus: 'Fungsi async pembaca disk',
            explanation: 'Membaca isi file JSON katalog dari disk jika tersedia.',
            whyUsed: 'Menggabungkan `await readFile` dengan tipe kembalian yang ketat.',
          },
          {
            code: "  const raw = await readFile(catalogPath, 'utf8');",
            syntaxFocus: 'Pembacaan file non-blocking UTF-8',
            explanation: 'Membaca file sebagai teks UTF-8 tanpa menghentikan event loop Node.js.',
            whyUsed: 'Standar aman I/O file di aplikasi backend Node.js.',
          },
          {
            code: '  return JSON.parse(raw) as CatalogProduct[];',
            syntaxFocus: 'Parse JSON menjadi array bertipe',
            explanation: 'Mengubah teks JSON dari file menjadi array produk JavaScript.',
            whyUsed: 'Data siap diproses sebagai objek JS (dan pada produksi nyata tetap divalidasi bentuknya).',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup fungsi',
            explanation: 'Mengakhiri utilitas pembaca katalog.',
            whyUsed: 'Siap dipanggil saat server mulai menyala (`console.log(PORT, OFFICIAL_CATALOG.length)`).',
          },
        ],
      },
      exercises: [
        {
          id: 'f13-m2-ex1',
          title: 'Baca Konfigurasi process.env dengan Aman',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `readServerConfig(env: Record<string, string | undefined>): ServerConfig` untuk membaca `PORT` dan `NODE_ENV`:\n- `port`: ubah `env.PORT` dengan `Number(...)`. Hanya terima bila bilangan bulat (`Number.isInteger`) di rentang `1024` sampai `65535`. Selain itu (kosong, `"abc"`, `"80"`, `"99999"`), fallback ke `4000`.\n- `mode`: ambil `env.NODE_ENV?.trim()`. Jika ada isinya, pakai nilai itu; jika kosong atau `undefined`, fallback ke `"development"`.\n\nOutput yang dicetak kode uji berformat `<port>|<mode>`.',
          starterCode: `interface ServerConfig {
  port: number;
  mode: string;
}

function readServerConfig(env: Record<string, string | undefined>): ServerConfig {
  // TODO: validasi PORT (integer 1024..65535, fallback 4000) dan NODE_ENV (fallback 'development')
  return { port: 4000, mode: 'development' };
}

const samples: Array<Record<string, string | undefined>> = [
  {},
  { PORT: '5050', NODE_ENV: 'production' },
  { PORT: 'abc', NODE_ENV: '   ' },
  { PORT: '80', NODE_ENV: 'staging' },
  { PORT: '99999', NODE_ENV: 'production' },
];
for (const env of samples) {
  const cfg = readServerConfig(env);
  console.log(cfg.port + '|' + cfg.mode);
}`,
          expectedOutput: [
            '4000|development',
            '5050|production',
            '4000|development',
            '4000|staging',
            '4000|production',
          ],
          hints: [
            'Cek `const parsedPort = env.PORT !== undefined && env.PORT.trim() !== "" ? Number(env.PORT) : Number.NaN;` agar string kosong tidak dianggap `0`.',
            'Gunakan `const isValidPort = Number.isInteger(parsedPort) && parsedPort >= 1024 && parsedPort <= 65535;`.',
          ],
          solution: `interface ServerConfig {
  port: number;
  mode: string;
}

function readServerConfig(env: Record<string, string | undefined>): ServerConfig {
  const rawPort = env.PORT !== undefined ? env.PORT.trim() : '';
  const parsedPort = rawPort.length > 0 ? Number(rawPort) : Number.NaN;
  const port =
    Number.isInteger(parsedPort) && parsedPort >= 1024 && parsedPort <= 65535
      ? parsedPort
      : 4000;

  const trimmedMode = env.NODE_ENV !== undefined ? env.NODE_ENV.trim() : '';
  const mode = trimmedMode.length > 0 ? trimmedMode : 'development';
  return { port, mode };
}

const samples: Array<Record<string, string | undefined>> = [
  {},
  { PORT: '5050', NODE_ENV: 'production' },
  { PORT: 'abc', NODE_ENV: '   ' },
  { PORT: '80', NODE_ENV: 'staging' },
  { PORT: '99999', NODE_ENV: 'production' },
];
for (const env of samples) {
  const cfg = readServerConfig(env);
  console.log(cfg.port + '|' + cfg.mode);
}`,
        },
        {
          id: 'f13-m2-ex2',
          title: 'Cegah Path Traversal pada Nama File',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `buildSafeDataPath(baseDir: string, fileName: string): string`:\n- Trim `fileName` terlebih dahulu.\n- Jika kosong atau mengandung `".."`, `"/"`, atau `"\\\\"`, lempar `new Error("NAMA_FILE_TIDAK_VALID")`.\n- Jika aman, hapus garis miring `"/"` di ujung `baseDir`, lalu kembalikan `baseDirBersih + "/" + fileNameBersih`.\n\nOutput yang dicetak kode uji adalah hasil path atau `"ERR:" + err.message` saat ditolak.',
          starterCode: `function buildSafeDataPath(baseDir: string, fileName: string): string {
  // TODO: tolak nama kosong atau yang memuat '..', '/', atau '\\\\'
  return baseDir + '/' + fileName;
}

const names: string[] = ['products.json', '../secret.env', 'sub/data.json', '', 'sub\\\\data.json'];
for (const name of names) {
  try {
    console.log(buildSafeDataPath('/app/data/', name));
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'UNKNOWN';
    console.log('ERR:' + msg);
  }
}`,
          expectedOutput: [
            '/app/data/products.json',
            'ERR:NAMA_FILE_TIDAK_VALID',
            'ERR:NAMA_FILE_TIDAK_VALID',
            'ERR:NAMA_FILE_TIDAK_VALID',
            'ERR:NAMA_FILE_TIDAK_VALID',
          ],
          hints: [
            'Periksa `cleanName.length === 0 || cleanName.includes("..") || cleanName.includes("/") || cleanName.includes("\\\\")`.',
            'Untuk menghapus slash di ujung `baseDir`, gunakan `baseDir.replace(/\\/+$/, "")`.',
          ],
          solution: `function buildSafeDataPath(baseDir: string, fileName: string): string {
  const cleanName = fileName.trim();
  if (
    cleanName.length === 0 ||
    cleanName.includes('..') ||
    cleanName.includes('/') ||
    cleanName.includes('\\\\')
  ) {
    throw new Error('NAMA_FILE_TIDAK_VALID');
  }
  const cleanBase = baseDir.replace(/\\/+$/, '');
  return cleanBase + '/' + cleanName;
}

const names: string[] = ['products.json', '../secret.env', 'sub/data.json', '', 'sub\\\\data.json'];
for (const name of names) {
  try {
    console.log(buildSafeDataPath('/app/data/', name));
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'UNKNOWN';
    console.log('ERR:' + msg);
  }
}`,
        },
        {
          id: 'f13-m2-ex3',
          title: 'Anti Manipulasi Harga (Never Trust the Client)',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `calculateTrustedOrder(items: OrderInputItem[], catalog: CatalogItem[]): TrustedOrderResult` dengan mengabaikan penuh properti `unitPrice` yang dikirim klien:\n- Untuk tiap item, bila `!Number.isInteger(item.qty) || item.qty <= 0`, kembalikan `{ ok: false, status: 400, message: "Qty harus bilangan bulat positif" }`.\n- Normalisasi `sku` dengan `.trim().toUpperCase()`. Bila tidak ditemukan di `catalog`, kembalikan `{ ok: false, status: 404, message: "SKU tidak ditemukan: " + sku }`.\n- Bila semua item valid, hitung `total` murni dari `product.price * item.qty` lalu kembalikan `{ ok: true, status: 200, total }`.\n\nOutput yang dicetak kode uji:\n- sukses -> `<status>|TOTAL:<total>`\n- gagal -> `<status>|<message>`',
          starterCode: `interface OrderInputItem {
  sku: string;
  qty: number;
  unitPrice?: number;
}

interface CatalogItem {
  sku: string;
  price: number;
}

type TrustedOrderResult =
  | { ok: true; status: number; total: number }
  | { ok: false; status: number; message: string };

const CATALOG: CatalogItem[] = [
  { sku: 'KPI-01', price: 45000 },
  { sku: 'TEH-01', price: 22000 },
  { sku: 'ROT-01', price: 18000 },
  { sku: 'SUS-01', price: 35000 },
];

function calculateTrustedOrder(
  items: OrderInputItem[],
  catalog: CatalogItem[]
): TrustedOrderResult {
  // TODO: abaikan item.unitPrice, validasi qty & SKU, hitung dari catalog
  return { ok: true, status: 200, total: 0 };
}

function formatResult(res: TrustedOrderResult): string {
  return res.ok ? res.status + '|TOTAL:' + res.total : res.status + '|' + res.message;
}

console.log(formatResult(calculateTrustedOrder([
  { sku: 'KPI-01', qty: 2, unitPrice: 1 },
  { sku: 'teh-01', qty: 1, unitPrice: 5 },
], CATALOG)));
console.log(formatResult(calculateTrustedOrder([{ sku: 'KPI-01', qty: -2 }], CATALOG)));
console.log(formatResult(calculateTrustedOrder([{ sku: 'XYZ-99', qty: 1 }], CATALOG)));`,
          expectedOutput: [
            '200|TOTAL:112000',
            '400|Qty harus bilangan bulat positif',
            '404|SKU tidak ditemukan: XYZ-99',
          ],
          hints: [
            'Jangan pernah menyentuh `item.unitPrice`—selalu cari objek produk dengan `catalog.find((p) => p.sku === sku)`.',
            'Pastikan cek `qty` dan `sku` dilakukan di dalam perulangan `for (const item of items)` sebelum menjumlahkan `total`.',
          ],
          solution: `interface OrderInputItem {
  sku: string;
  qty: number;
  unitPrice?: number;
}

interface CatalogItem {
  sku: string;
  price: number;
}

type TrustedOrderResult =
  | { ok: true; status: number; total: number }
  | { ok: false; status: number; message: string };

const CATALOG: CatalogItem[] = [
  { sku: 'KPI-01', price: 45000 },
  { sku: 'TEH-01', price: 22000 },
  { sku: 'ROT-01', price: 18000 },
  { sku: 'SUS-01', price: 35000 },
];

function calculateTrustedOrder(
  items: OrderInputItem[],
  catalog: CatalogItem[]
): TrustedOrderResult {
  let total = 0;
  for (const item of items) {
    if (!Number.isInteger(item.qty) || item.qty <= 0) {
      return { ok: false, status: 400, message: 'Qty harus bilangan bulat positif' };
    }
    const sku = item.sku.trim().toUpperCase();
    const product = catalog.find((p) => p.sku === sku);
    if (!product) {
      return { ok: false, status: 404, message: 'SKU tidak ditemukan: ' + sku };
    }
    total += product.price * item.qty;
  }
  return { ok: true, status: 200, total };
}

function formatResult(res: TrustedOrderResult): string {
  return res.ok ? res.status + '|TOTAL:' + res.total : res.status + '|' + res.message;
}

console.log(formatResult(calculateTrustedOrder([
  { sku: 'KPI-01', qty: 2, unitPrice: 1 },
  { sku: 'teh-01', qty: 1, unitPrice: 5 },
], CATALOG)));
console.log(formatResult(calculateTrustedOrder([{ sku: 'KPI-01', qty: -2 }], CATALOG)));
console.log(formatResult(calculateTrustedOrder([{ sku: 'XYZ-99', qty: 1 }], CATALOG)));`,
        },
      ],
      pitfalls: [
        {
          title: 'Memakai harga atau total yang dikirim browser',
          mistake: 'Kode server langsung mengambil `const total = req.body.total` karena mengira frontend React sudah menghitungnya dengan benar.',
          industryFix: 'Pegang prinsip Never Trust the Client: klien cukup mengirim SKU dan qty; server selalu menghitung ulang dari katalog resmi di server.',
        },
        {
          title: 'Menggabung path file dengan string manual atau memakai readFileSync di jalur request',
          mistake: 'Menulis `baseDir + "\\\\" + fileName` rusak di macOS/Linux, dan membiarkan `../` lolos membuat orang luar bisa membaca file rahasia; `readFileSync` menahan seluruh server.',
          industryFix: 'Gunakan `node:path` (`path.join`), validasi nama file dari `..`/`/`/`\\`, dan pakai `node:fs/promises` (`await readFile`).',
        },
      ],
    },
    {
      id: 'f13-m3',
      code: '13.3',
      title: 'Server HTTP Pertama Tanpa Framework (node:http)',
      summary:
        'Membangun server HTTP murni memakai modul bawaan node:http agar Anda mengerti persis apa yang dikerjakan framework di balik layar: membaca URL, query, body stream, menulis header, dan menutup respons.',
      estimatedMinutes: 30,
      paragraphs: [
        'Sebelum memakai framework apa pun, membangun satu server kecil dengan modul bawaan `node:http` membuka tabir "keajaiban" backend. Fungsi `createServer((req, res) => { ... })` menerima dua objek asli dari Node.js: `req` (`IncomingMessage` berisi `method`, `url`, `headers`, dan aliran data body) serta `res` (`ServerResponse` untuk menulis status, header, dan isi balasan).',
        'Karena `req.url` berupa string mentah seperti `"/api/products?q=kopi"`, kita membedahnya memakai kelas standar `new URL(req.url ?? "/", "http://localhost")`. Dari sana kita mendapat `url.pathname` untuk menentukan rute dan `url.searchParams.get("q")` untuk membaca query pencarian dengan decoding otomatis (misal `%20` kembali menjadi spasi).',
        'Berbeda dengan frontend `fetch`, body request di `node:http` tidak langsung tersedia sebagai objek JSON—ia mengalir sedikit demi sedikit (stream) berupa potongan data (`chunk`). Kita mengumpulkannya dengan `for await (const chunk of req)`, menggabungkannya menjadi string, lalu mem-parse dengan `JSON.parse` di dalam `try/catch` supaya JSON rusak membalas `400`, bukan mematikan server.',
        'Setiap kali Anda selesai menyiapkan jawaban, Anda WAJIB memanggil `res.writeHead(status, { "Content-Type": "application/json" })` lalu `res.end(JSON.stringify(...))`. Mengalami sendiri repotnya `if/else` rute manual, parsing stream body, dan header berulang akan membuat Anda langsung mengerti mengapa framework di sub-modul 13.4 sangat membantu.',
      ],
      analogy:
        'Memakai `node:http` ibarat memasak dari bahan mentah: memotong sayur sendiri, menyalakan kompor, dan menakar bumbu. Setelah sekali melakukannya sendiri, Anda jadi paham betul apa yang dikerjakan alat bantu dapur modern di sub-modul berikutnya.',
      bullets: [
        'Selalu gunakan `new URL(req.url ?? "/", "http://localhost")` untuk memisahkan path dari query string dengan aman.',
        'Data body pada `node:http` tiba sebagai aliran potongan (`chunk`); kumpulkan dulu sebelum `JSON.parse` di dalam `try/catch`.',
        'Panggil `res.end(...)` pada setiap jalur `if/else`—jika terlewat, klien akan menunggu terus sampai timeout.',
        'Gunakan `405 Method Not Allowed` ketika alamat path benar tetapi HTTP method-nya tidak didukung (misal `DELETE /api/health`).',
      ],
      dissectedCode: {
        title: 'Bedah Server HTTP Murni dengan node:http (Tanpa Framework)',
        language: 'ts',
        caption: 'Server ini sudah mampu melayani GET /api/health, GET /api/products?q=, dan POST /api/products.',
        lines: [
          {
            code: "import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';",
            syntaxFocus: 'Import modul bawaan node:http',
            explanation: 'Mengimpor fungsi pembuat server beserta tipe resmi request dan response Node.js.',
            whyUsed: 'Tidak perlu memasang paket eksternal apa pun untuk melayani HTTP.',
          },
          {
            code: 'interface Product { sku: string; name: string; price: number; }',
            syntaxFocus: 'Tipe data produk in-memory',
            explanation: 'Mendefinisikan bentuk objek produk di array sementara.',
            whyUsed: 'Menjaga konsistensi data antara GET dan POST.',
          },
          {
            code: "const products: Product[] = [{ sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000 }];",
            syntaxFocus: 'Penyimpanan array di RAM',
            explanation: 'Menyimpan produk sementara di memori selama proses Node.js hidup.',
            whyUsed: 'Fokus mempelajari mekanisme HTTP dulu sebelum memakai penyimpanan permanen.',
          },
          {
            code: 'function sendJson(res: ServerResponse, status: number, payload: unknown): void {',
            syntaxFocus: 'Helper balasan JSON',
            explanation: 'Menyatukan penulisan status, header Content-Type, dan `res.end()`.',
            whyUsed: 'Menghindari penulisan berulang header `application/json` di setiap rute.',
          },
          {
            code: "  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });",
            syntaxFocus: 'Status & header balasan',
            explanation: 'Menulis baris status HTTP dan memberi tahu klien bahwa isi balasan adalah JSON UTF-8.',
            whyUsed: 'Harus dipanggil sebelum `res.end()` agar header terkirim dengan benar.',
          },
          {
            code: '  res.end(JSON.stringify(payload));',
            syntaxFocus: 'Menutup respons HTTP',
            explanation: 'Mengubah objek menjadi teks JSON lalu mengirim dan mengakhiri respons.',
            whyUsed: 'Tanpa `res.end()`, browser akan terus berputar menunggu akhir pesan.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup helper sendJson',
            explanation: 'Mengakhiri fungsi utilitas pengiriman respons.',
            whyUsed: 'Membuat percabangan rute di bawah lebih bersih.',
          },
          {
            code: 'const server = createServer(async (req: IncomingMessage, res: ServerResponse) => {',
            syntaxFocus: 'Callback per request masuk',
            explanation: 'Dijalankan Node.js setiap kali ada satu permintaan HTTP baru tiba.',
            whyUsed: 'Bertanda `async` agar dapat memakai `for await` saat membaca body POST.',
          },
          {
            code: "  const url = new URL(req.url ?? '/', 'http://localhost');",
            syntaxFocus: 'Parsing URL & query string',
            explanation: 'Memecah `req.url` menjadi `pathname` dan `searchParams` secara standar.',
            whyUsed: 'Jauh lebih aman daripada memotong string dengan `.split("?")`.',
          },
          {
            code: "  if (url.pathname === '/api/health') {",
            syntaxFocus: 'Rute pengecekan kesehatan server',
            explanation: 'Menangani endpoint `/api/health` untuk memastikan server menyala.',
            whyUsed: 'Paling praktis untuk tes pertama saat belajar server.',
          },
          {
            code: "    if (req.method !== 'GET') { sendJson(res, 405, { error: 'Method tidak diizinkan' }); return; }",
            syntaxFocus: 'Guard 405 Method Not Allowed',
            explanation: 'Menolak method selain GET pada `/api/health` dengan status jujur 405.',
            whyUsed: 'Lebih tepat daripada 404 karena alamatnya ada, hanya kata kerjanya yang salah.',
          },
          {
            code: '    sendJson(res, 200, { ok: true }); return;',
            syntaxFocus: 'Balasan 200 & early return',
            explanation: 'Mengirim status sehat lalu langsung keluar dari handler.',
            whyUsed: 'Mencegah eksekusi lanjut ke blok 404 di bawah.',
          },
          {
            code: '  }',
            syntaxFocus: 'Akhir blok /api/health',
            explanation: 'Menutup cabang rute kesehatan.',
            whyUsed: 'Lanjut memeriksa rute produk.',
          },
          {
            code: "  if (req.method === 'GET' && url.pathname === '/api/products') {",
            syntaxFocus: 'Pencocokan manual method + path',
            explanation: 'Memeriksa kedua syarat secara manual menggunakan `if`.',
            whyUsed: 'Nanti di sub-modul 13.4 Anda akan melihat betapa ringkasnya ini dengan router framework.',
          },
          {
            code: "    const q = (url.searchParams.get('q') ?? '').trim().toLowerCase();",
            syntaxFocus: 'Membaca query string ?q=',
            explanation: 'Mengambil kata kunci pencarian dengan default string kosong.',
            whyUsed: 'Memungkinkan URL seperti `/api/products?q=kopi`.',
          },
          {
            code: '    const items = q ? products.filter((p) => p.name.toLowerCase().includes(q)) : products;',
            syntaxFocus: 'Filter produk in-memory',
            explanation: 'Menyaring array bila `q` diisi, selain itu mengembalikan seluruh daftar.',
            whyUsed: 'Tidak memodifikasi array `products` asli.',
          },
          {
            code: '    sendJson(res, 200, { count: items.length, items }); return;',
            syntaxFocus: 'Balasan daftar produk',
            explanation: 'Mengirim jumlah dan daftar produk berformat JSON.',
            whyUsed: 'Konsisten dan mudah dicek di alat uji API.',
          },
          {
            code: '  }',
            syntaxFocus: 'Akhir blok GET /api/products',
            explanation: 'Menutup cabang baca katalog.',
            whyUsed: 'Lanjut ke penanganan body stream POST.',
          },
          {
            code: "  if (req.method === 'POST' && url.pathname === '/api/products') {",
            syntaxFocus: 'Cabang POST tambah produk',
            explanation: 'Menangani pembuatan produk baru dari body JSON.',
            whyUsed: 'Memperlihatkan cara membaca body stream manual.',
          },
          {
            code: '    const chunks: Buffer[] = [];',
            syntaxFocus: 'Penampung potongan stream',
            explanation: 'Menyimpan tiap `Buffer` yang masuk dari jaringan.',
            whyUsed: 'Request besar bisa dikirim dalam beberapa paket TCP.',
          },
          {
            code: '    for await (const chunk of req) { chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)); }',
            syntaxFocus: 'Membaca stream async',
            explanation: 'Menunggu hingga seluruh potongan body selesai diterima.',
            whyUsed: 'Setelah loop berakhir, teks body sudah utuh dan siap di-parse.',
          },
          {
            code: "    const raw = Buffer.concat(chunks).toString('utf8');",
            syntaxFocus: 'Menggabungkan potongan menjadi teks',
            explanation: 'Menyatukan seluruh `Buffer` tanpa merusak karakter UTF-8 multi-byte.',
            whyUsed: 'Lebih aman daripada menjumlahkan `chunk.toString()` satu per satu.',
          },
          {
            code: '    try {',
            syntaxFocus: 'try/catch sebelum JSON.parse',
            explanation: 'Melindungi server dari kiriman JSON yang patah/cacat.',
            whyUsed: 'Tanpa `try/catch`, satu JSON rusak dapat memicu error tak tertangani.',
          },
          {
            code: '      const parsed = JSON.parse(raw) as Product;',
            syntaxFocus: 'Mengubah teks menjadi objek',
            explanation: 'Mem-parse body JSON menjadi objek produk.',
            whyUsed: 'Di server produksi, nilai tiap field tetap harus divalidasi runtime.',
          },
          {
            code: '      products.push(parsed);',
            syntaxFocus: 'Menyimpan ke array RAM',
            explanation: 'Menambahkan produk baru ke array sementara.',
            whyUsed: 'GET berikutnya akan langsung melihat item baru ini sampai server di-restart.',
          },
          {
            code: '      sendJson(res, 201, { data: parsed }); return;',
            syntaxFocus: 'Status 201 Created',
            explanation: 'Mengonfirmasi penambahan produk baru.',
            whyUsed: 'Mematuhi semantik HTTP untuk operasi POST.',
          },
          {
            code: '    } catch {',
            syntaxFocus: 'Tangkap JSON tidak valid',
            explanation: 'Menangani error sintaks JSON dengan balasan ramah.',
            whyUsed: 'Server tetap hidup melayani request berikutnya.',
          },
          {
            code: "      sendJson(res, 400, { error: 'JSON tidak valid' }); return;",
            syntaxFocus: 'Status 400 Bad Request',
            explanation: 'Memberi tahu klien bahwa format body salah.',
            whyUsed: 'Kesalahan ada di sisi pengirim, bukan server.',
          },
          {
            code: '    }',
            syntaxFocus: 'Akhir try/catch',
            explanation: 'Menutup blok parsing JSON.',
            whyUsed: 'Lanjut ke fallback 404.',
          },
          {
            code: '  }',
            syntaxFocus: 'Akhir blok POST',
            explanation: 'Menutup cabang tambah produk.',
            whyUsed: 'Semua rute yang tidak cocok akan jatuh ke baris berikutnya.',
          },
          {
            code: "  sendJson(res, 404, { error: 'Rute tidak ditemukan' });",
            syntaxFocus: 'Fallback 404 Not Found',
            explanation: 'Menutup semua permintaan ke alamat yang tidak dikenal.',
            whyUsed: 'Menjamin tidak ada satu pun request yang menggantung tanpa balasan.',
          },
          {
            code: '});',
            syntaxFocus: 'Penutup createServer',
            explanation: 'Mengakhiri definisi handler server.',
            whyUsed: 'Siap mulai mendengarkan port lewat `server.listen(4000)`.',
          },
          {
            code: "server.listen(4000, () => { console.log('Server node:http siap di http://localhost:4000'); });",
            syntaxFocus: 'Membuka port 4000',
            explanation: 'Menjalankan server agar menerima koneksi HTTP di port 4000.',
            whyUsed: 'Callback dieksekusi sekali begitu port berhasil diikat.',
          },
        ],
      },
      exercises: [
        {
          id: 'f13-m3-ex1',
          title: 'Bedah Pathname & Query String dengan new URL',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `parseRequestTarget(rawUrl: string): RequestTarget` memakai `new URL(rawUrl, "http://localhost")`:\n- `pathname`: ambil `url.pathname`.\n- `query`: ambil `url.searchParams.get("q")`, fallback `""`, lalu `.trim().toLowerCase()`.\n- `maxPrice`: ambil `url.searchParams.get("maxPrice")`; bila ada, bukan kosong, dan menghasilkan angka `> 0` (`Number.isFinite(n) && n > 0`), kembalikan angka tersebut; selain itu kembalikan `null`.\n\nOutput yang dicetak kode uji berformat `<pathname>|q=<query>|max=<maxPrice>`.',
          starterCode: `interface RequestTarget {
  pathname: string;
  query: string;
  maxPrice: number | null;
}

function parseRequestTarget(rawUrl: string): RequestTarget {
  // TODO: gunakan new URL(rawUrl, 'http://localhost')
  return { pathname: '/', query: '', maxPrice: null };
}

const urls: string[] = [
  '/api/products?q=%20Kopi%20&maxPrice=35000',
  '/api/products',
  '/api/products?maxPrice=abc',
];
for (const u of urls) {
  const t = parseRequestTarget(u);
  console.log(t.pathname + '|q=' + t.query + '|max=' + String(t.maxPrice));
}`,
          expectedOutput: [
            '/api/products|q=kopi|max=35000',
            '/api/products|q=|max=null',
            '/api/products|q=|max=null',
          ],
          hints: [
            '`new URL` otomatis mengubah `%20` menjadi spasi sehingga `.trim().toLowerCase()` menghasilkan `"kopi"`.',
            'Cek `rawMax !== null && rawMax.trim() !== ""` sebelum mengubahnya dengan `Number(rawMax)`.',
          ],
          solution: `interface RequestTarget {
  pathname: string;
  query: string;
  maxPrice: number | null;
}

function parseRequestTarget(rawUrl: string): RequestTarget {
  const url = new URL(rawUrl, 'http://localhost');
  const query = (url.searchParams.get('q') ?? '').trim().toLowerCase();
  const rawMax = url.searchParams.get('maxPrice');
  let maxPrice: number | null = null;
  if (rawMax !== null && rawMax.trim().length > 0) {
    const n = Number(rawMax.trim());
    if (Number.isFinite(n) && n > 0) {
      maxPrice = n;
    }
  }
  return { pathname: url.pathname, query, maxPrice };
}

const urls: string[] = [
  '/api/products?q=%20Kopi%20&maxPrice=35000',
  '/api/products',
  '/api/products?maxPrice=abc',
];
for (const u of urls) {
  const t = parseRequestTarget(u);
  console.log(t.pathname + '|q=' + t.query + '|max=' + String(t.maxPrice));
}`,
        },
        {
          id: 'f13-m3-ex2',
          title: 'Gabungkan Chunk Stream & Parse JSON Secara Aman',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `parseJsonChunks(chunks: readonly string[]): ChunkParseResult` untuk meniru pengumpulan potongan stream `req`:\n- Gabungkan seluruh string di `chunks` dengan `.join("")`.\n- Jika hasil `.trim()` kosong, kembalikan `{ ok: false, status: 400, error: "Body kosong" }`.\n- Jalankan `JSON.parse` di dalam `try/catch`; jika gagal, kembalikan `{ ok: false, status: 400, error: "JSON tidak valid" }`.\n- Jika berhasil, kembalikan `{ ok: true, status: 200, data }`.\n\nOutput yang dicetak kode uji:\n- sukses -> `<status>|OK|<JSON.stringify(data)>`\n- gagal -> `<status>|ERR|<error>`',
          starterCode: `type ChunkParseResult =
  | { ok: true; status: number; data: unknown }
  | { ok: false; status: number; error: string };

function parseJsonChunks(chunks: readonly string[]): ChunkParseResult {
  // TODO: gabungkan chunks, cek kosong, lalu JSON.parse di dalam try/catch
  return { ok: false, status: 400, error: 'Body kosong' };
}

function show(r: ChunkParseResult): string {
  return r.ok ? r.status + '|OK|' + JSON.stringify(r.data) : r.status + '|ERR|' + r.error;
}

console.log(show(parseJsonChunks(['{"sku":"KPI-', '01","qty":2}'])));
console.log(show(parseJsonChunks(['   '])));
console.log(show(parseJsonChunks(['{"sku":'])));`,
          expectedOutput: [
            '200|OK|{"sku":"KPI-01","qty":2}',
            '400|ERR|Body kosong',
            '400|ERR|JSON tidak valid',
          ],
          hints: [
            'Gunakan `const raw = chunks.join("").trim();` sebelum mengecek panjangnya.',
            'Kembalikan error `"JSON tidak valid"` di dalam blok `catch`.',
          ],
          solution: `type ChunkParseResult =
  | { ok: true; status: number; data: unknown }
  | { ok: false; status: number; error: string };

function parseJsonChunks(chunks: readonly string[]): ChunkParseResult {
  const raw = chunks.join('').trim();
  if (raw.length === 0) {
    return { ok: false, status: 400, error: 'Body kosong' };
  }
  try {
    const data: unknown = JSON.parse(raw);
    return { ok: true, status: 200, data };
  } catch {
    return { ok: false, status: 400, error: 'JSON tidak valid' };
  }
}

function show(r: ChunkParseResult): string {
  return r.ok ? r.status + '|OK|' + JSON.stringify(r.data) : r.status + '|ERR|' + r.error;
}

console.log(show(parseJsonChunks(['{"sku":"KPI-', '01","qty":2}'])));
console.log(show(parseJsonChunks(['   '])));
console.log(show(parseJsonChunks(['{"sku":'])));`,
        },
        {
          id: 'f13-m3-ex3',
          title: 'Router Manual ala node:http (200, 405, 404)',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `handleRawHttp(req: RawReq, products: ProductItem[]): RawRes`:\n- Jika path adalah `"/api/health"`:\n  - method `"GET"` -> `{ status: 200, body: { ok: true } }`\n  - method selain `"GET"` -> `{ status: 405, body: { error: "Method tidak diizinkan" } }`\n- Jika method `"GET"` dan path `"/api/products"` -> `{ status: 200, body: { count: products.length, items: products } }`\n- Selain itu -> `{ status: 404, body: { error: "Rute tidak ditemukan" } }`\n\nOutput yang dicetak kode uji berformat `<status>|<JSON.stringify(body)>`.',
          starterCode: `interface ProductItem {
  sku: string;
  name: string;
}

interface RawReq {
  method: string;
  url: string;
}

interface RawRes {
  status: number;
  body: unknown;
}

function handleRawHttp(req: RawReq, products: ProductItem[]): RawRes {
  // TODO: pisah pathname via new URL, tangani /api/health (200/405), GET /api/products (200), dan 404
  return { status: 404, body: { error: 'Rute tidak ditemukan' } };
}

const sampleProducts: ProductItem[] = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g' },
  { sku: 'TEH-01', name: 'Teh Hijau 100g' },
];
const requests: RawReq[] = [
  { method: 'GET', url: '/api/health' },
  { method: 'DELETE', url: '/api/health' },
  { method: 'GET', url: '/api/products' },
  { method: 'GET', url: '/api/unknown' },
];
for (const r of requests) {
  const res = handleRawHttp(r, sampleProducts);
  console.log(res.status + '|' + JSON.stringify(res.body));
}`,
          expectedOutput: [
            '200|{"ok":true}',
            '405|{"error":"Method tidak diizinkan"}',
            '200|{"count":2,"items":[{"sku":"KPI-01","name":"Kopi Arabika 250g"},{"sku":"TEH-01","name":"Teh Hijau 100g"}]}',
            '404|{"error":"Rute tidak ditemukan"}',
          ],
          hints: [
            'Gunakan `const pathname = new URL(req.url, "http://localhost").pathname;`.',
            'Cek `pathname === "/api/health"` terlebih dahulu agar method selain GET mengembalikan `405`, bukan `404`.',
          ],
          solution: `interface ProductItem {
  sku: string;
  name: string;
}

interface RawReq {
  method: string;
  url: string;
}

interface RawRes {
  status: number;
  body: unknown;
}

function handleRawHttp(req: RawReq, products: ProductItem[]): RawRes {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (pathname === '/api/health') {
    if (req.method !== 'GET') {
      return { status: 405, body: { error: 'Method tidak diizinkan' } };
    }
    return { status: 200, body: { ok: true } };
  }
  if (req.method === 'GET' && pathname === '/api/products') {
    return { status: 200, body: { count: products.length, items: products } };
  }
  return { status: 404, body: { error: 'Rute tidak ditemukan' } };
}

const sampleProducts: ProductItem[] = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g' },
  { sku: 'TEH-01', name: 'Teh Hijau 100g' },
];
const requests: RawReq[] = [
  { method: 'GET', url: '/api/health' },
  { method: 'DELETE', url: '/api/health' },
  { method: 'GET', url: '/api/products' },
  { method: 'GET', url: '/api/unknown' },
];
for (const r of requests) {
  const res = handleRawHttp(r, sampleProducts);
  console.log(res.status + '|' + JSON.stringify(res.body));
}`,
        },
      ],
      pitfalls: [
        {
          title: 'Lupa memanggil res.end()',
          mistake: 'Menulis `res.writeHead(200, ...)` atau mengecek `if` tanpa diakhiri `res.end()`, sehingga klien terus menunggu tanpa jawaban sampai timeout.',
          industryFix: 'Buat helper `sendJson(res, status, payload)` yang selalu memanggil `res.writeHead` diikuti `res.end()`, lalu ikuti dengan `return`.',
        },
        {
          title: 'Memanggil JSON.parse tanpa try/catch',
          mistake: 'Saat klien mengirim body JSON yang kurang tanda kurung kurawal, `JSON.parse` melempar `SyntaxError` yang bisa menghentikan proses server.',
          industryFix: 'Selalu bungkus `JSON.parse` di dalam `try/catch` dan balas `400 Bad Request` ketika gagal.',
        },
      ],
    },
    {
      id: 'f13-m4',
      code: '13.4',
      title: 'Express: Routing, req.params, req.query, req.body & express.Router()',
      summary:
        'Menggunakan Express untuk merapikan routing CRUD produk in-memory, membedakan tiga sumber data pada req, dan memecah kelompok rute memakai express.Router().',
      estimatedMinutes: 30,
      paragraphs: [
        'Setelah merasakan repotnya routing manual di `node:http`, sekarang kita memakai Express—framework web ringan paling populer di ekosistem Node.js. Dengan `const app = express()` dan `app.use(express.json({ limit: "100kb" }))`, Express otomatis mengurai stream JSON masuk menjadi `req.body` dan mencocokkan method + pola URL seperti `/api/products/:sku` tanpa tumpukan `if/else` panjang.',
        'Express memisahkan 3 pintu masuk data yang tidak boleh tertukar: (1) `req.params` berasal dari segmen dinamis path URL seperti `/api/products/:sku` (cocok untuk menunjuk satu produk spesifik); (2) `req.query` berasal dari pasangan setelah tanda tanya `?q=kopi&maxPrice=30000` (cocok untuk pencarian dan penyaringan); dan (3) `req.body` berasal dari payload JSON pada `POST`, `PUT`, atau `PATCH` (wajib ada `express.json()` di atas rute).',
        'Saat membangun CRUD produk in-memory (array di RAM), perhatikan kode status yang tepat: `GET` sukses `200`, `POST` sukses `201` (dan `409` bila SKU sudah terdaftar), `PATCH` sukses `200`, `DELETE` sukses `204` tanpa body, serta `404` bila SKU tidak ditemukan. Selalu akhiri pengiriman respons dengan `return` agar baris di bawahnya tidak mencoba mengirim respons kedua (`ERR_HTTP_HEADERS_SENT`).',
        'Agar kode rapi saat rute mulai bertambah, kelompokkan rute produk ke dalam file tersendiri menggunakan `express.Router()`. Misalnya `productsRouter` mendefinisikan `"/"` dan `"/:sku"`, lalu dipasang di `index.ts` lewat `app.use("/api/products", productsRouter)`.',
      ],
      analogy:
        'Jika `node:http` adalah menulis surat dan memilah pos secara manual di satu meja, maka Express adalah kantor pos mini dengan rak otomatis: setiap paket berlabel `GET /api/products/:sku` langsung diarahkan ke petugas rak yang tepat, lengkap dengan alat pembuka amplop JSON otomatis.',
      bullets: [
        '`req.params` untuk identitas di jalur URL (`/:sku`), `req.query` untuk filter opsional (`?q=kopi`), dan `req.body` untuk isi data JSON.',
        'Pasang `app.use(express.json({ limit: "100kb" }))` di ATAS seluruh rute agar `req.body` tidak bernilai `undefined`.',
        'Selalu tulis `res.status(...).json(...); return;` pada setiap cabang keluar agar tidak terkena error `ERR_HTTP_HEADERS_SENT`.',
        'Gunakan `Router()` untuk memisahkan rute produk dari file masuk utama `index.ts`.',
      ],
      table: {
        caption: 'Perbandingan req.params vs req.query vs req.body di Express',
        headers: ['Properti', 'Asal Data', 'Contoh URL / Payload', 'Kapan Dipakai'],
        rows: [
          ['req.params', 'Segmen dinamis `:nama` di path', 'GET /api/products/KPI-01', 'Mengambil/mengubah/menghapus 1 produk spesifik'],
          ['req.query', 'Pasangan kunci=nilai setelah `?`', 'GET /api/products?q=teh&maxPrice=30000', 'Pencarian, filter, urutan (bersifat opsional)'],
          ['req.body', 'Muatan JSON pada POST/PUT/PATCH', '{ "sku": "GUL-01", "price": 25000 }', 'Mengirim objek data baru atau perubahan field'],
        ],
      },
      dissectedCode: {
        title: 'Bedah CRUD Produk In-Memory dengan express.Router()',
        language: 'ts',
        caption: 'Perhatikan penggunaan req.query, req.params, req.body, dan early return di setiap cabang error.',
        lines: [
          {
            code: "import { Router, type Request, type Response } from 'express';",
            syntaxFocus: 'Import Router & tipe Express',
            explanation: 'Mengimpor pembuat sub-router dan tipe Request/Response untuk keamanan tipe TypeScript.',
            whyUsed: 'Memungkinkan file rute berdiri sendiri di `src/routes/productsRouter.ts`.',
          },
          {
            code: 'interface Product { sku: string; name: string; price: number; stock: number; }',
            syntaxFocus: 'Interface produk in-memory',
            explanation: 'Menjaga bentuk objek di array katalog tetap konsisten.',
            whyUsed: 'Mencegah salah nama field seperti `harga` vs `price`.',
          },
          {
            code: 'export const productsRouter = Router();',
            syntaxFocus: 'Membuat instance Router',
            explanation: 'Objek mini-aplikasi untuk menampung seluruh endpoint produk.',
            whyUsed: 'Nanti dipasang di `index.ts` lewat `app.use("/api/products", productsRouter)`.',
          },
          {
            code: "let products: Product[] = [{ sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 8 }];",
            syntaxFocus: 'Array in-memory sementara',
            explanation: 'Menyimpan daftar produk di RAM selama server berjalan.',
            whyUsed: 'Cukup untuk fokus belajar kontrak CRUD HTTP sebelum belajar penyimpanan permanen.',
          },
          {
            code: "productsRouter.get('/', (req: Request, res: Response) => {",
            syntaxFocus: 'GET /api/products',
            explanation: 'Menangani pembacaan seluruh daftar produk beserta filter opsional.',
            whyUsed: 'Path `"/"` di sini digabung dengan prefix `"/api/products"`.',
          },
          {
            code: "  const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';",
            syntaxFocus: 'Membaca req.query.q secara aman',
            explanation: 'Memastikan query bertipe string sebelum memanggil `.trim()` (query bisa saja array atau undefined).',
            whyUsed: 'Menghindari crash TypeError bila klien mengirim `?q=a&q=b`.',
          },
          {
            code: '  const data = q ? products.filter((p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)) : [...products];',
            syntaxFocus: 'Filter tanpa mutasi array asli',
            explanation: 'Mengembalikan salinan hasil filter agar data sumber tidak tersentuh.',
            whyUsed: 'Lebih aman dari perubahan tak sengaja di tempat lain.',
          },
          {
            code: '  res.status(200).json({ data });',
            syntaxFocus: 'Respons 200 amplop data',
            explanation: 'Mengembalikan array produk dalam format `{ data: [...] }`.',
            whyUsed: 'Format seragam memudahkan konsumen API membaca hasil.',
          },
          {
            code: '});',
            syntaxFocus: 'Penutup GET /',
            explanation: 'Mengakhiri handler daftar produk.',
            whyUsed: 'Lanjut ke endpoint detail produk.',
          },
          {
            code: "productsRouter.get('/:sku', (req: Request, res: Response) => {",
            syntaxFocus: 'Parameter dinamis /:sku',
            explanation: 'Menangkap nilai SKU apa pun di belakang `/api/products/`.',
            whyUsed: 'Satu rute melayani `KPI-01`, `TEH-01`, maupun SKU baru lainnya.',
          },
          {
            code: '  const sku = req.params.sku.trim().toUpperCase();',
            syntaxFocus: 'Normalisasi req.params.sku',
            explanation: 'Menyeragamkan huruf kapital agar `/api/products/kpi-01` tetap cocok dengan `KPI-01`.',
            whyUsed: 'Mengurangi kegagalan pencarian akibat perbedaan huruf besar/kecil.',
          },
          {
            code: '  const found = products.find((p) => p.sku === sku);',
            syntaxFocus: 'Pencarian di array',
            explanation: 'Mencari produk dengan SKU yang cocok.',
            whyUsed: 'Bila tidak ada, bernilai `undefined`.',
          },
          {
            code: "  if (!found) { res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Produk tidak ditemukan' } }); return; }",
            syntaxFocus: 'Early return 404 Not Found',
            explanation: 'Menghentikan fungsi setelah mengirim 404 agar baris sukses di bawah tidak ikut jalan.',
            whyUsed: 'Mencegah error fatal `ERR_HTTP_HEADERS_SENT`.',
          },
          {
            code: '  res.status(200).json({ data: found });',
            syntaxFocus: 'Balasan detail produk',
            explanation: 'Mengirim objek produk yang ditemukan.',
            whyUsed: 'Status 200 menandakan pembacaan berhasil.',
          },
          {
            code: '});',
            syntaxFocus: 'Penutup GET /:sku',
            explanation: 'Mengakhiri handler detail.',
            whyUsed: 'Lanjut ke operasi POST.',
          },
          {
            code: "productsRouter.post('/', (req: Request, res: Response) => {",
            syntaxFocus: 'POST /api/products',
            explanation: 'Membuat produk baru dari payload `req.body`.',
            whyUsed: 'Memerlukan `express.json()` yang dipasang sebelum router ini.',
          },
          {
            code: '  const body = req.body as Partial<Product>;',
            syntaxFocus: 'Membaca req.body sebagai Partial',
            explanation: 'Menandai bahwa field dari klien bisa saja belum lengkap sampai diperiksa.',
            whyUsed: 'Mendorong pengecekan runtime sebelum menyimpan data.',
          },
          {
            code: "  const sku = typeof body.sku === 'string' ? body.sku.trim().toUpperCase() : '';",
            syntaxFocus: 'Ekstrak & normalisasi SKU',
            explanation: 'Membersihkan teks SKU kiriman klien.',
            whyUsed: 'Menghindari duplikat akibat spasi atau huruf kecil.',
          },
          {
            code: "  if (!sku || typeof body.name !== 'string' || typeof body.price !== 'number' || body.price <= 0 || typeof body.stock !== 'number' || body.stock < 0) { res.status(400).json({ error: { code: 'INVALID_BODY', message: 'Input produk tidak valid' } }); return; }",
            syntaxFocus: 'Validasi dasar 400',
            explanation: 'Menolak field kosong, harga tidak positif, atau stok negatif.',
            whyUsed: 'Menjaga isi array `products` tetap sehat.',
          },
          {
            code: "  if (products.some((p) => p.sku === sku)) { res.status(409).json({ error: { code: 'DUPLICATE_SKU', message: 'SKU sudah terdaftar' } }); return; }",
            syntaxFocus: 'Cek duplikat 409 Conflict',
            explanation: 'Menolak pembuatan produk baru apabila SKU yang sama sudah ada.',
            whyUsed: '409 adalah status semantik paling tepat untuk konflik data.',
          },
          {
            code: '  const created: Product = { sku, name: body.name.trim(), price: body.price, stock: body.stock };',
            syntaxFocus: 'Whitelisting field objek baru',
            explanation: 'Hanya menyalin 4 field resmi sehingga properti asing dari klien otomatis terbuang.',
            whyUsed: 'Praktik kebersihan data di sisi server.',
          },
          {
            code: '  products = [...products, created];',
            syntaxFocus: 'Pembaruan array immutabel',
            explanation: 'Menghasilkan array baru yang menyertakan `created`.',
            whyUsed: 'Memudahkan pelacakan perubahan state in-memory.',
          },
          {
            code: '  res.status(201).json({ data: created });',
            syntaxFocus: 'Status 201 Created',
            explanation: 'Mengembalikan produk yang baru saja tersimpan.',
            whyUsed: 'Klien langsung tahu data berhasil dibuat.',
          },
          {
            code: '});',
            syntaxFocus: 'Penutup POST /',
            explanation: 'Mengakhiri handler tambah produk.',
            whyUsed: 'Lanjut ke operasi PATCH dan DELETE.',
          },
          {
            code: "productsRouter.patch('/:sku', (req: Request, res: Response) => {",
            syntaxFocus: 'PATCH /api/products/:sku',
            explanation: 'Memperbarui sebagian field (misal `stock` atau `price`) untuk produk yang ada.',
            whyUsed: 'Tidak mewajibkan klien mengirim ulang seluruh objek.',
          },
          {
            code: '  const sku = req.params.sku.trim().toUpperCase();',
            syntaxFocus: 'Ambil target SKU',
            explanation: 'Menentukan produk mana yang akan diperbarui.',
            whyUsed: 'Identitas ditaruh di path URL.',
          },
          {
            code: '  const existing = products.find((p) => p.sku === sku);',
            syntaxFocus: 'Cari produk lama',
            explanation: 'Memastikan produk target benar-benar ada.',
            whyUsed: 'Tanpa pemeriksaan ini PATCH tidak dapat membalas 404.',
          },
          {
            code: "  if (!existing) { res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Produk tidak ditemukan' } }); return; }",
            syntaxFocus: 'Early return 404',
            explanation: 'Menolak pembaruan SKU yang tidak terdaftar.',
            whyUsed: 'Respons jujur untuk klien.',
          },
          {
            code: '  const body = req.body as Partial<Product>;',
            syntaxFocus: 'Payload perubahan parsial',
            explanation: 'Membaca field opsional yang ingin diubah.',
            whyUsed: 'Klien bisa mengirim hanya `{ "stock": 12 }`.',
          },
          {
            code: "  const nextPrice = body.price !== undefined ? body.price : existing.price;",
            syntaxFocus: 'Pertahankan harga lama jika tak dikirim',
            explanation: 'Memakai harga baru hanya jika klien benar-benar mengirimkannya.',
            whyUsed: 'Sifat utama PATCH adalah pembaruan sebagian.',
          },
          {
            code: "  const nextStock = body.stock !== undefined ? body.stock : existing.stock;",
            syntaxFocus: 'Pertahankan stok lama jika tak dikirim',
            explanation: 'Memakai stok baru bila dikirim.',
            whyUsed: 'Mencegah field tak dikirim berubah jadi `undefined`.',
          },
          {
            code: "  if (nextPrice <= 0 || nextStock < 0) { res.status(400).json({ error: { code: 'INVALID_PATCH', message: 'Harga > 0 dan stok >= 0' } }); return; }",
            syntaxFocus: 'Validasi nilai gabungan',
            explanation: 'Menolak harga nol/negatif atau stok negatif.',
            whyUsed: 'Menjaga konsistensi data bisnis.',
          },
          {
            code: '  const updated: Product = { ...existing, price: nextPrice, stock: nextStock };',
            syntaxFocus: 'Objek hasil pembaruan',
            explanation: 'Membuat salinan produk dengan nilai baru.',
            whyUsed: 'Tidak memodifikasi referensi lama secara diam-diam.',
          },
          {
            code: '  products = products.map((p) => (p.sku === sku ? updated : p));',
            syntaxFocus: 'Ganti elemen di array',
            explanation: 'Memperbarui item yang cocok menggunakan `.map()`.',
            whyUsed: 'Pola bersih untuk state in-memory.',
          },
          {
            code: '  res.status(200).json({ data: updated });',
            syntaxFocus: 'Status 200 OK',
            explanation: 'Mengembalikan data produk terbaru setelah diubah.',
            whyUsed: 'Klien bisa langsung menampilkan hasil terbarunya.',
          },
          {
            code: '});',
            syntaxFocus: 'Penutup PATCH /:sku',
            explanation: 'Mengakhiri handler update sebagian.',
            whyUsed: 'Lanjut ke DELETE.',
          },
          {
            code: "productsRouter.delete('/:sku', (req: Request, res: Response) => {",
            syntaxFocus: 'DELETE /api/products/:sku',
            explanation: 'Menghapus satu produk berdasarkan SKU.',
            whyUsed: 'Melengkapi siklus CRUD.',
          },
          {
            code: '  const sku = req.params.sku.trim().toUpperCase();',
            syntaxFocus: 'Target SKU yang dihapus',
            explanation: 'Normalisasi agar pencocokan konsisten.',
            whyUsed: 'Mencegah gagal hapus karena perbedaan huruf kapital.',
          },
          {
            code: '  const before = products.length;',
            syntaxFocus: 'Catat panjang awal',
            explanation: 'Dipakai untuk mengetahui apakah ada item yang benar-benar terhapus.',
            whyUsed: 'Cara praktis mendeteksi SKU yang tidak ditemukan.',
          },
          {
            code: '  products = products.filter((p) => p.sku !== sku);',
            syntaxFocus: 'Hapus dengan .filter()',
            explanation: 'Menyusun array baru tanpa item ber-SKU tersebut.',
            whyUsed: 'Tidak memutasi array secara langsung.',
          },
          {
            code: "  if (products.length === before) { res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Produk tidak ditemukan' } }); return; }",
            syntaxFocus: 'Early return 404 bila tak ada',
            explanation: 'Jika jumlah elemen tidak berkurang, berarti SKU tidak pernah ada.',
            whyUsed: 'Memberi jawaban jujur daripada pura-pura sukses 204.',
          },
          {
            code: '  res.status(204).send();',
            syntaxFocus: 'Status 204 No Content',
            explanation: 'Menandakan penghapusan berhasil tanpa mengirim body JSON apa pun.',
            whyUsed: 'Konvensi standar REST untuk operasi DELETE sukses.',
          },
          {
            code: '});',
            syntaxFocus: 'Penutup DELETE /:sku',
            explanation: 'Mengakhiri router CRUD produk.',
            whyUsed: 'Siap dipasang di `src/index.ts`.',
          },
        ],
      },
      exercises: [
        {
          id: 'f13-m4-ex1',
          title: 'Ekstrak Parameter Path (:sku) Seperti Express',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `matchRoutePattern(pattern: string, actualPath: string): RouteMatch`:\n- Pecah `pattern` dan `actualPath` dengan `.split("/").filter(Boolean)`.\n- Jika jumlah segmen tidak sama, kembalikan `{ matched: false, params: {} }`.\n- Bandingkan segmen satu per satu: jika segmen `pattern` diawali `":"`, simpan ke `params[namaTanpaTitikDua] = segmenAktual`; jika segmen statis tidak sama persis, kembalikan `{ matched: false, params: {} }`.\n- Jika semua cocok, kembalikan `{ matched: true, params }`.\n\nOutput yang dicetak kode uji berformat `<matched>|<JSON.stringify(params)>`.',
          starterCode: `interface RouteMatch {
  matched: boolean;
  params: Record<string, string>;
}

function matchRoutePattern(pattern: string, actualPath: string): RouteMatch {
  // TODO: bandingkan segmen statis dan tangkap segmen diawali ':'
  return { matched: false, params: {} };
}

const m1 = matchRoutePattern('/api/products/:sku', '/api/products/KPI-01');
const m2 = matchRoutePattern('/api/stores/:storeId/products/:sku', '/api/stores/bdg/products/TEH-01');
const m3 = matchRoutePattern('/api/products/:sku', '/api/orders/KPI-01');
console.log(m1.matched + '|' + JSON.stringify(m1.params));
console.log(m2.matched + '|' + JSON.stringify(m2.params));
console.log(m3.matched + '|' + JSON.stringify(m3.params));`,
          expectedOutput: [
            'true|{"sku":"KPI-01"}',
            'true|{"storeId":"bdg","sku":"TEH-01"}',
            'false|{}',
          ],
          hints: [
            'Gunakan `const pSegs = pattern.split("/").filter(Boolean);` dan hal sama untuk `actualPath`.',
            'Untuk segmen dinamis, `const paramName = pSeg.slice(1); params[paramName] = aSeg;`.',
          ],
          solution: `interface RouteMatch {
  matched: boolean;
  params: Record<string, string>;
}

function matchRoutePattern(pattern: string, actualPath: string): RouteMatch {
  const pSegs = pattern.split('/').filter(Boolean);
  const aSegs = actualPath.split('/').filter(Boolean);
  if (pSegs.length !== aSegs.length) {
    return { matched: false, params: {} };
  }
  const params: Record<string, string> = {};
  for (let i = 0; i < pSegs.length; i++) {
    const pSeg = pSegs[i];
    const aSeg = aSegs[i];
    if (pSeg.startsWith(':')) {
      params[pSeg.slice(1)] = aSeg;
    } else if (pSeg !== aSeg) {
      return { matched: false, params: {} };
    }
  }
  return { matched: true, params };
}

const m1 = matchRoutePattern('/api/products/:sku', '/api/products/KPI-01');
const m2 = matchRoutePattern('/api/stores/:storeId/products/:sku', '/api/stores/bdg/products/TEH-01');
const m3 = matchRoutePattern('/api/products/:sku', '/api/orders/KPI-01');
console.log(m1.matched + '|' + JSON.stringify(m1.params));
console.log(m2.matched + '|' + JSON.stringify(m2.params));
console.log(m3.matched + '|' + JSON.stringify(m3.params));`,
        },
        {
          id: 'f13-m4-ex2',
          title: 'Filter req.query Secara Immutabel',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `filterProductsByQuery(products: Product[], query: ProductQuery): Product[]`:\n- Jika `query.q` ada isinya (setelah `.trim().toLowerCase()`), saring produk yang `name` atau `sku`-nya mengandung teks tersebut.\n- Jika `query.maxPrice` ada isinya dan berubah menjadi angka valid `> 0`, saring produk dengan `price <= maxPrice`.\n- **Wajib mengembalikan array baru (immutabel)** walaupun kedua filter kosong (jangan mengembalikan referensi `products` asli).\n\nOutput yang dicetak kode uji memuat daftar SKU hasil filter, `asliLen`, dan `terpisah:true`.',
          starterCode: `interface Product {
  sku: string;
  name: string;
  price: number;
}

interface ProductQuery {
  q?: string;
  maxPrice?: string;
}

const STORE: Product[] = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000 },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000 },
];

function filterProductsByQuery(products: Product[], query: ProductQuery): Product[] {
  // TODO: filter dengan .filter() atau salin array baru agar terpisah dari products asli
  return products;
}

const r1 = filterProductsByQuery(STORE, { q: 'kopi' });
const r2 = filterProductsByQuery(STORE, { maxPrice: '30000' });
const r3 = filterProductsByQuery(STORE, {});
console.log('q:' + r1.map((p) => p.sku).join(','));
console.log('max:' + r2.map((p) => p.sku).join(','));
console.log('all:' + r3.length + '|asliLen:' + STORE.length + '|terpisah:' + (r3 !== STORE));`,
          expectedOutput: [
            'q:KPI-01',
            'max:TEH-01,ROT-01',
            'all:4|asliLen:4|terpisah:true',
          ],
          hints: [
            'Awali dengan `let result = products.slice();` sehingga bahkan saat filter kosong pun yang dikembalikan adalah array baru.',
            'Periksa `maxPrice` dengan `const n = Number(query.maxPrice.trim()); if (Number.isFinite(n) && n > 0)`.',
          ],
          solution: `interface Product {
  sku: string;
  name: string;
  price: number;
}

interface ProductQuery {
  q?: string;
  maxPrice?: string;
}

const STORE: Product[] = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000 },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000 },
];

function filterProductsByQuery(products: Product[], query: ProductQuery): Product[] {
  let result = products.slice();
  const q = query.q !== undefined ? query.q.trim().toLowerCase() : '';
  if (q.length > 0) {
    result = result.filter(
      (p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
    );
  }
  const rawMax = query.maxPrice !== undefined ? query.maxPrice.trim() : '';
  if (rawMax.length > 0) {
    const n = Number(rawMax);
    if (Number.isFinite(n) && n > 0) {
      result = result.filter((p) => p.price <= n);
    }
  }
  return result;
}

const r1 = filterProductsByQuery(STORE, { q: 'kopi' });
const r2 = filterProductsByQuery(STORE, { maxPrice: '30000' });
const r3 = filterProductsByQuery(STORE, {});
console.log('q:' + r1.map((p) => p.sku).join(','));
console.log('max:' + r2.map((p) => p.sku).join(','));
console.log('all:' + r3.length + '|asliLen:' + STORE.length + '|terpisah:' + (r3 !== STORE));`,
        },
        {
          id: 'f13-m4-ex3',
          title: 'Handler CRUD In-Memory Beserta Kasus Error 400, 404 & 409',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Lengkapi dua handler CRUD in-memory berikut dengan pesan error persis:\n1. `createProductHandler(store, body)`:\n   - Normalisasi `sku` dengan `.trim().toUpperCase()`.\n   - Bila `!Number.isInteger(body.price) || body.price <= 0`, kembalikan `{ status: 400, error: "Harga harus lebih dari 0" }`.\n   - Bila SKU sudah ada di `store` (case-insensitive), kembalikan `{ status: 409, error: "SKU sudah terdaftar" }`.\n   - Bila valid, dorong produk baru ke `store` dan kembalikan `{ status: 201, data: created }`.\n2. `updateStockHandler(store, sku, newStock)`:\n   - Bila `!Number.isInteger(newStock) || newStock < 0`, kembalikan `{ status: 400, error: "Stok tidak boleh negatif" }`.\n   - Cari produk (case-insensitive). Bila tidak ditemukan, kembalikan `{ status: 404, error: "Produk tidak ditemukan" }`.\n   - Bila valid, perbarui `stock` produk dan kembalikan `{ status: 200, data: updated }`.\n\nOutput yang dicetak kode uji menampilkan keenam skenario (`201`, `409`, `400`, `404`, `400`, `200`).',
          starterCode: `interface ProductRecord {
  sku: string;
  name: string;
  price: number;
  stock: number;
}

type HandlerResult =
  | { status: number; data: ProductRecord }
  | { status: number; error: string };

function createProductHandler(
  store: ProductRecord[],
  body: { sku: string; name: string; price: number; stock: number }
): HandlerResult {
  // TODO: cek harga (400), cek SKU duplikat (409), lalu simpan dan balas 201
  return { status: 400, error: 'Harga harus lebih dari 0' };
}

function updateStockHandler(
  store: ProductRecord[],
  sku: string,
  newStock: number
): HandlerResult {
  // TODO: cek stok (400), cari SKU (404), lalu ubah stok dan balas 200
  return { status: 404, error: 'Produk tidak ditemukan' };
}

const db: ProductRecord[] = [
  { sku: 'KPI-01', name: 'Kopi Arabika', price: 45000, stock: 8 },
];

function logRes(tag: string, r: HandlerResult): void {
  if ('data' in r) {
    console.log(tag + ':' + r.status + ':' + r.data.sku + ':' + r.data.stock);
  } else {
    console.log(tag + ':' + r.status + ':' + r.error);
  }
}

logRes('createOk', createProductHandler(db, { sku: 'teh-01', name: 'Teh Hijau 100g', price: 22000, stock: 6 }));
logRes('createDup', createProductHandler(db, { sku: 'KPI-01', name: 'Kopi Duplikat', price: 45000, stock: 1 }));
logRes('createBadPrice', createProductHandler(db, { sku: 'ROT-01', name: 'Roti Gandum', price: 0, stock: 4 }));
logRes('stockNotFound', updateStockHandler(db, 'XYZ-99', 10));
logRes('stockBad', updateStockHandler(db, 'KPI-01', -1));
logRes('stockOk', updateStockHandler(db, 'kpi-01', 12));`,
          expectedOutput: [
            'createOk:201:TEH-01:6',
            'createDup:409:SKU sudah terdaftar',
            'createBadPrice:400:Harga harus lebih dari 0',
            'stockNotFound:404:Produk tidak ditemukan',
            'stockBad:400:Stok tidak boleh negatif',
            'stockOk:200:KPI-01:12',
          ],
          hints: [
            'Periksa validasi angka (`400`) sebelum memeriksa keberadaan data (`409` atau `404`).',
            'Pastikan selalu melakukan `.trim().toUpperCase()` saat membandingkan SKU agar `teh-01` dan `kpi-01` cocok.',
          ],
          solution: `interface ProductRecord {
  sku: string;
  name: string;
  price: number;
  stock: number;
}

type HandlerResult =
  | { status: number; data: ProductRecord }
  | { status: number; error: string };

function createProductHandler(
  store: ProductRecord[],
  body: { sku: string; name: string; price: number; stock: number }
): HandlerResult {
  const sku = body.sku.trim().toUpperCase();
  if (!Number.isInteger(body.price) || body.price <= 0) {
    return { status: 400, error: 'Harga harus lebih dari 0' };
  }
  if (store.some((p) => p.sku.toUpperCase() === sku)) {
    return { status: 409, error: 'SKU sudah terdaftar' };
  }
  const created: ProductRecord = {
    sku,
    name: body.name.trim(),
    price: body.price,
    stock: body.stock,
  };
  store.push(created);
  return { status: 201, data: created };
}

function updateStockHandler(
  store: ProductRecord[],
  sku: string,
  newStock: number
): HandlerResult {
  if (!Number.isInteger(newStock) || newStock < 0) {
    return { status: 400, error: 'Stok tidak boleh negatif' };
  }
  const targetSku = sku.trim().toUpperCase();
  const target = store.find((p) => p.sku.toUpperCase() === targetSku);
  if (!target) {
    return { status: 404, error: 'Produk tidak ditemukan' };
  }
  target.stock = newStock;
  return { status: 200, data: { ...target } };
}

const db: ProductRecord[] = [
  { sku: 'KPI-01', name: 'Kopi Arabika', price: 45000, stock: 8 },
];

function logRes(tag: string, r: HandlerResult): void {
  if ('data' in r) {
    console.log(tag + ':' + r.status + ':' + r.data.sku + ':' + r.data.stock);
  } else {
    console.log(tag + ':' + r.status + ':' + r.error);
  }
}

logRes('createOk', createProductHandler(db, { sku: 'teh-01', name: 'Teh Hijau 100g', price: 22000, stock: 6 }));
logRes('createDup', createProductHandler(db, { sku: 'KPI-01', name: 'Kopi Duplikat', price: 45000, stock: 1 }));
logRes('createBadPrice', createProductHandler(db, { sku: 'ROT-01', name: 'Roti Gandum', price: 0, stock: 4 }));
logRes('stockNotFound', updateStockHandler(db, 'XYZ-99', 10));
logRes('stockBad', updateStockHandler(db, 'KPI-01', -1));
logRes('stockOk', updateStockHandler(db, 'kpi-01', 12));`,
        },
      ],
      pitfalls: [
        {
          title: 'Lupa return setelah mengirim res.status(404).json(...)',
          mistake: 'Setelah mengirim 404, fungsi lanjut mengeksekusi `res.status(200).json(...)` sehingga Node.js melempar `ERR_HTTP_HEADERS_SENT`.',
          industryFix: 'Selalu akhiri setiap cabang respons awal dengan `return` agar satu request hanya mengirim tepat satu respons.',
        },
        {
          title: 'Memasang express.json() setelah rute POST',
          mistake: 'Rute `app.post("/api/products", ...)` didaftarkan lebih dulu daripada `app.use(express.json())`, sehingga `req.body` selalu `undefined`.',
          industryFix: 'Daftarkan `app.use(express.json({ limit: "100kb" }))` di bagian atas sebelum seluruh pendaftaran rute.',
        },
      ],
    },
    {
      id: 'f13-m5',
      code: '13.5',
      title: 'Middleware & next(): Pipa Eksekusi, Urutan & Error Handler 4-Argumen',
      summary:
        'Memahami bagaimana setiap request mengalir berurutan dari atas ke bawah melewati rantai fungsi (req, res, next), cara memvalidasi input per rute, dan cara menangkap error terpusat dengan tepat 4 parameter.',
      estimatedMinutes: 30,
      includeSimulator: true,
      paragraphs: [
        'Inti sebenarnya dari Express adalah rantai fungsi bernama Middleware. Setiap middleware menerima tiga parameter: `(req, res, next)`. Ketika sebuah request masuk, ia melewati middleware pertama dari atas ke bawah. Middleware itu hanya punya 3 pilihan: (1) mengakhiri request dengan mengirim balasan (`res.status(...).json(...)`), (2) meneruskan kendali ke tahap berikutnya lewat `next()`, atau (3) melempar error langsung ke Error Handler lewat `next(err)`.',
        'Urutan pemasangan `app.use(...)` sangat menentukan: pertama `requestLogger` untuk mencatat setiap request masuk, kedua `express.json()` untuk mengurai body JSON, ketiga seluruh router bisnis (`app.use("/api/products", productsRouter)`), keempat fallback 404 untuk alamat yang tidak cocok dengan rute mana pun, dan kelima Error Handler di baris PALING BAWAH.',
        'Anda juga dapat memasang middleware khusus hanya pada rute tertentu—misalnya `productsRouter.post("/", validateProductBody, createProductHandler)`. Jika validasi gagal, middleware membalas `400 Bad Request` dan TIDAK memanggil `next()`, sehingga handler penyimpanan di belakangnya tidak pernah tersentuh data cacat.',
        'Terakhir, Error Handler di Express WAJIB memiliki tepat 4 parameter: `(err, _req, res, _next)`. Express memeriksa jumlah parameter fungsi (`fn.length === 4`) untuk mengenalinya sebagai penangkap error. Jika Anda menghapus `_next` karena mengira tidak terpakai, Express tidak akan pernah memanggilnya ketika `next(err)` dipicu! Di dalam Error Handler, kirim pesan `500` generik ke klien agar detail internal server tidak bocor.',
      ],
      analogy:
        'Middleware seperti pos pemeriksaan berurutan di pabrik makanan: pos 1 mencatat nomor truk (logger), pos 2 membuka kardus (json parser), pos 3 memeriksa kualitas barang (validator). Jika barang busuk, pos 3 langsung mengembalikannya (400) tanpa meneruskannya ke gudang. Bila ada kecelakaan mesin, sinyal darurat `next(err)` langsung melompat ke pos penanganan darurat di ujung gedung (Error Handler).',
      bullets: [
        'Setiap cabang `if/else` di middleware harus berakhir pada pengiriman respons (`res.json`/`res.send`) ATAU `next()`—jangan diam.',
        'Memanggil `next(err)` melompati semua middleware biasa tersisa dan langsung menuju Error Handler 4-argumen.',
        'Pertahankan parameter ke-4 `_next` pada Error Handler walaupun tidak dipanggil di badan fungsi.',
        'Catat detail error asli di console server, tetapi balas pesan `500` umum ke klien agar rahasia internal tidak bocor.',
      ],
      dissectedCode: {
        title: 'Bedah Pipa Middleware Berurutan, Validator Per-Rute & Error Handler 4-Argumen',
        language: 'ts',
        caption: 'Amati urutan pendaftaran dari requestLogger sampai errorHandler di paling bawah.',
        lines: [
          {
            code: "import express, { type NextFunction, type Request, type Response } from 'express';",
            syntaxFocus: 'Import tipe NextFunction',
            explanation: 'Mengimpor tipe khusus parameter ke-3 (`next`) pada middleware Express.',
            whyUsed: 'Memberikan pengecekan tipe argumen `next()` maupun `next(err)`.',
          },
          {
            code: 'export function requestLogger(req: Request, res: Response, next: NextFunction): void {',
            syntaxFocus: 'Middleware global 3-argumen',
            explanation: 'Mencatat metode, alamat, dan lama proses setiap request masuk.',
            whyUsed: 'Mempermudah pemantauan saat menguji endpoint.',
          },
          {
            code: '  const start = Date.now();',
            syntaxFocus: 'Waktu awal request',
            explanation: 'Mencatat milidetik saat request tiba.',
            whyUsed: 'Dipakai menghitung durasi di event `finish`.',
          },
          {
            code: "  res.on('finish', () => { console.log(req.method + ' ' + req.originalUrl + ' ' + res.statusCode + ' (' + (Date.now() - start) + 'ms)'); });",
            syntaxFocus: 'Event res.on("finish")',
            explanation: 'Mencetak log begitu respons benar-benar selesai dikirim ke klien.',
            whyUsed: 'Tidak memperlambat request dan mengetahui status code akhir yang sebenarnya.',
          },
          {
            code: '  next();',
            syntaxFocus: 'Meneruskan aliran request',
            explanation: 'Menyerahkan kendali ke middleware/rute berikutnya.',
            whyUsed: 'Tanpa baris ini seluruh request akan macet menggantung.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup requestLogger',
            explanation: 'Mengakhiri fungsi pencatat request.',
            whyUsed: 'Dipasang di baris paling atas dengan `app.use(requestLogger)`.',
          },
          {
            code: 'export function validateProductBody(req: Request, res: Response, next: NextFunction): void {',
            syntaxFocus: 'Middleware validasi per-rute',
            explanation: 'Memeriksa kelayakan data produk sebelum masuk handler penyimpanan.',
            whyUsed: 'Menjaga logika handler tetap ringkas dan bersih.',
          },
          {
            code: '  const body = req.body as { sku?: unknown; name?: unknown; price?: unknown; stock?: unknown };',
            syntaxFocus: 'Tipe unknown untuk data luar',
            explanation: 'Menganggap seluruh field dari klien belum pasti tipenya.',
            whyUsed: 'Mencegah kepercayaan buta pada payload browser.',
          },
          {
            code: "  if (typeof body?.sku !== 'string' || body.sku.trim().length === 0) { res.status(400).json({ error: 'SKU wajib diisi' }); return; }",
            syntaxFocus: 'Tolak SKU kosong (400)',
            explanation: 'Menghentikan request di middleware tanpa memanggil `next()`.',
            whyUsed: 'Handler utama tidak perlu repot memeriksa SKU kosong.',
          },
          {
            code: "  if (typeof body.name !== 'string' || body.name.trim().length < 3) { res.status(400).json({ error: 'Nama minimal 3 huruf' }); return; }",
            syntaxFocus: 'Tolak nama terlalu pendek (400)',
            explanation: 'Memastikan nama produk terbaca layak.',
            whyUsed: 'Mencegah data asal-asalan masuk katalog.',
          },
          {
            code: "  if (typeof body.price !== 'number' || !Number.isInteger(body.price) || body.price <= 0) { res.status(400).json({ error: 'Harga harus lebih dari 0' }); return; }",
            syntaxFocus: 'Tolak harga nol/negatif/desimal',
            explanation: 'Rupiah disimpan bulat positif.',
            whyUsed: 'Menutup bug harga negatif.',
          },
          {
            code: "  if (typeof body.stock !== 'number' || !Number.isInteger(body.stock) || body.stock < 0) { res.status(400).json({ error: 'Stok tidak boleh negatif' }); return; }",
            syntaxFocus: 'Tolak stok negatif/desimal',
            explanation: 'Stok nol diperbolehkan (habis), tetapi tidak boleh minus.',
            whyUsed: 'Menjamin integritas jumlah barang.',
          },
          {
            code: '  next();',
            syntaxFocus: 'Lolos seluruh validasi',
            explanation: 'Mempersilakan request lanjut ke route handler `POST`.',
            whyUsed: 'Semua aturan bisnis dasar telah terpenuhi.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup validateProductBody',
            explanation: 'Mengakhiri middleware validasi.',
            whyUsed: 'Dapat dipasang pada `app.post("/api/products", validateProductBody, ...)`.',
          },
          {
            code: 'export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {',
            syntaxFocus: 'Error Handler WAJIB 4 parameter',
            explanation: 'Express hanya mengenali penangkap error jika jumlah parameter tepat 4.',
            whyUsed: 'Awali parameter tak terpakai dengan `_` agar TypeScript strict tetap tenang.',
          },
          {
            code: "  console.error('[SERVER_ERROR]', err);",
            syntaxFocus: 'Catat detail hanya di log server',
            explanation: 'Membantu developer melacak sumber bug dari terminal server.',
            whyUsed: 'Klien luar tidak boleh melihat jejak stack trace internal.',
          },
          {
            code: "  res.status(500).json({ error: 'Gangguan internal server' });",
            syntaxFocus: 'Balasan 500 generik',
            explanation: 'Memberi tahu klien bahwa terjadi gangguan di server dengan format JSON rapi.',
            whyUsed: 'Menghindari halaman HTML error bawaan Express.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup errorHandler',
            explanation: 'Didaftarkan paling akhir lewat `app.use(errorHandler)`.',
            whyUsed: 'Menangkap seluruh error dari rute di atasnya.',
          },
          {
            code: 'const app = express();',
            syntaxFocus: 'Instansiasi aplikasi Express',
            explanation: 'Membuat aplikasi HTTP utama.',
            whyUsed: 'Seluruh pipa diurutkan di bawah baris ini.',
          },
          {
            code: 'app.use(requestLogger);',
            syntaxFocus: 'Urutan 1: Logger global',
            explanation: 'Mencatat semua request termasuk yang gagal validasi atau 404.',
            whyUsed: 'Dipasang paling atas agar tidak ada request luput tercatat.',
          },
          {
            code: "app.use(express.json({ limit: '100kb' }));",
            syntaxFocus: 'Urutan 2: Body parser JSON',
            explanation: 'Mengurai JSON sebelum rute membaca `req.body`.',
            whyUsed: 'Opsi limit 100kb membatasi ukuran kiriman raksasa.',
          },
          {
            code: "app.use((_req: Request, res: Response) => { res.status(404).json({ error: 'Rute tidak ditemukan' }); });",
            syntaxFocus: 'Urutan 4: Fallback 404 (setelah semua rute)',
            explanation: 'Dijalankan hanya bila tidak ada satu pun rute sebelumnya yang cocok.',
            whyUsed: 'Menjamin jawaban 404 seragam berformat JSON.',
          },
          {
            code: 'app.use(errorHandler);',
            syntaxFocus: 'Urutan 5: Error Handler paling bawah',
            explanation: 'Jaring pengaman terakhir di seluruh aplikasi.',
            whyUsed: 'Menangkap setiap `next(err)` atau error sinkron dari middleware di atasnya.',
          },
        ],
      },
      exercises: [
        {
          id: 'f13-m5-ex1',
          title: 'Simulasi Eksekusi Rantai Middleware next()',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `runMiddlewareChain(middlewares: MwFn[], req: MiniReq): MiniRes`:\n- Sediakan `res` dengan `sent: false`, `status: 0`, `body: null`, dan method `send(status, body)` yang mengisi ketiganya dan menyetel `sent = true`.\n- Jalankan middleware satu per satu memakai fungsi `dispatch(index)`:\n  - Jika `index >= middlewares.length` atau `res.sent === true`, berhenti.\n  - Panggil `middlewares[index](req, res, () => dispatch(index + 1))`.\n- Jika sebuah middleware memanggil `res.send(...)` atau lupa memanggil `next()`, middleware berikutnya **tidak boleh dijalankan**.\n\nOutput yang dicetak kode uji memperlihatkan `trace` dan `status` untuk rantai penuh (`full`), rantai dihentikan (`blocked`), dan rantai yang lupa memanggil `next()` (`forgotNext`).',
          starterCode: `interface MiniReq {
  path: string;
}

interface MiniRes {
  sent: boolean;
  status: number;
  body: unknown;
  send: (status: number, body: unknown) => void;
}

type MwFn = (req: MiniReq, res: MiniRes, next: () => void) => void;

function runMiddlewareChain(middlewares: MwFn[], req: MiniReq): MiniRes {
  const res: MiniRes = {
    sent: false,
    status: 0,
    body: null,
    send(status: number, body: unknown): void {
      res.sent = true;
      res.status = status;
      res.body = body;
    },
  };
  // TODO: implementasikan dispatch(index) yang berhenti saat res.sent atau next() tidak dipanggil
  return res;
}

const trace1: string[] = [];
const fullChain: MwFn[] = [
  (_req, _res, next) => { trace1.push('logger'); next(); },
  (_req, _res, next) => { trace1.push('json'); next(); },
  (_req, res) => { trace1.push('handler'); res.send(200, 'ok'); },
];
const res1 = runMiddlewareChain(fullChain, { path: '/api/products' });
console.log('full:' + trace1.join('>') + '|' + res1.status);

const trace2: string[] = [];
const blockedChain: MwFn[] = [
  (_req, _res, next) => { trace2.push('logger'); next(); },
  (_req, res) => { trace2.push('block'); res.send(400, 'invalid'); },
  (_req, res) => { trace2.push('handler'); res.send(200, 'ok'); },
];
const res2 = runMiddlewareChain(blockedChain, { path: '/api/products' });
console.log('blocked:' + trace2.join('>') + '|' + res2.status);

const trace3: string[] = [];
const forgotNextChain: MwFn[] = [
  (_req, _res, next) => { trace3.push('logger'); next(); },
  (_req, _res) => { trace3.push('silent'); },
  (_req, res) => { trace3.push('handler'); res.send(200, 'ok'); },
];
const res3 = runMiddlewareChain(forgotNextChain, { path: '/api/products' });
console.log('forgotNext:' + trace3.join('>') + '|' + res3.status + '|sent=' + res3.sent);`,
          expectedOutput: [
            'full:logger>json>handler|200',
            'blocked:logger>block|400',
            'forgotNext:logger>silent|0|sent=false',
          ],
          hints: [
            'Jangan memakai `for` loop biasa yang langsung memanggil semua middleware—middleware berikutnya hanya boleh dipanggil dari dalam callback `next`.',
            'Pastikan cek `if (res.sent || index >= middlewares.length) return;` di baris awal `dispatch`.',
          ],
          solution: `interface MiniReq {
  path: string;
}

interface MiniRes {
  sent: boolean;
  status: number;
  body: unknown;
  send: (status: number, body: unknown) => void;
}

type MwFn = (req: MiniReq, res: MiniRes, next: () => void) => void;

function runMiddlewareChain(middlewares: MwFn[], req: MiniReq): MiniRes {
  const res: MiniRes = {
    sent: false,
    status: 0,
    body: null,
    send(status: number, body: unknown): void {
      res.sent = true;
      res.status = status;
      res.body = body;
    },
  };
  function dispatch(index: number): void {
    if (res.sent || index >= middlewares.length) return;
    const current = middlewares[index];
    current(req, res, () => {
      dispatch(index + 1);
    });
  }
  dispatch(0);
  return res;
}

const trace1: string[] = [];
const fullChain: MwFn[] = [
  (_req, _res, next) => { trace1.push('logger'); next(); },
  (_req, _res, next) => { trace1.push('json'); next(); },
  (_req, res) => { trace1.push('handler'); res.send(200, 'ok'); },
];
const res1 = runMiddlewareChain(fullChain, { path: '/api/products' });
console.log('full:' + trace1.join('>') + '|' + res1.status);

const trace2: string[] = [];
const blockedChain: MwFn[] = [
  (_req, _res, next) => { trace2.push('logger'); next(); },
  (_req, res) => { trace2.push('block'); res.send(400, 'invalid'); },
  (_req, res) => { trace2.push('handler'); res.send(200, 'ok'); },
];
const res2 = runMiddlewareChain(blockedChain, { path: '/api/products' });
console.log('blocked:' + trace2.join('>') + '|' + res2.status);

const trace3: string[] = [];
const forgotNextChain: MwFn[] = [
  (_req, _res, next) => { trace3.push('logger'); next(); },
  (_req, _res) => { trace3.push('silent'); },
  (_req, res) => { trace3.push('handler'); res.send(200, 'ok'); },
];
const res3 = runMiddlewareChain(forgotNextChain, { path: '/api/products' });
console.log('forgotNext:' + trace3.join('>') + '|' + res3.status + '|sent=' + res3.sent);`,
        },
        {
          id: 'f13-m5-ex2',
          title: 'Middleware Validasi Produk dengan 4 Pesan Error Persis',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Lengkapi middleware `validateProductMiddleware(req, res, next)` untuk memeriksa `req.body` dengan urutan dan pesan error persis:\n1. `sku` harus string dan `.trim().length > 0` -> gagal: status `400`, body `{ error: "SKU wajib diisi" }`\n2. `name` harus string dan `.trim().length >= 3` -> gagal: status `400`, body `{ error: "Nama minimal 3 huruf" }`\n3. `price` harus number bulat (`Number.isInteger`) dan `> 0` -> gagal: status `400`, body `{ error: "Harga harus lebih dari 0" }`\n4. `stock` harus number bulat (`Number.isInteger`) dan `>= 0` -> gagal: status `400`, body `{ error: "Stok tidak boleh negatif" }`\n\nJika gagal, panggil `res.reply(400, { error: pesan })` dan JANGAN panggil `next()`. Jika lolos semua, panggil `next()`.',
          starterCode: `interface ProductReq {
  body: { sku?: unknown; name?: unknown; price?: unknown; stock?: unknown };
}

interface ProductRes {
  status: number;
  error: string;
  reply: (status: number, payload: { error: string }) => void;
}

function validateProductMiddleware(
  req: ProductReq,
  res: ProductRes,
  next: () => void
): void {
  // TODO: cek sku, name, price, stock sesuai urutan & pesan error persis di instruksi
  next();
}

function testCase(label: string, body: ProductReq['body']): void {
  let nextCalled = false;
  const res: ProductRes = {
    status: 0,
    error: '',
    reply(status: number, payload: { error: string }): void {
      res.status = status;
      res.error = payload.error;
    },
  };
  validateProductMiddleware({ body }, res, () => {
    nextCalled = true;
  });
  console.log(label + '|next=' + nextCalled + '|status=' + res.status + '|err=' + res.error);
}

testCase('ok', { sku: 'KPI-01', name: 'Kopi Arabika', price: 45000, stock: 8 });
testCase('badSku', { sku: '   ', name: 'Kopi Arabika', price: 45000, stock: 8 });
testCase('badPrice', { sku: 'KPI-01', name: 'Kopi Arabika', price: -100, stock: 8 });
testCase('badName', { sku: 'KPI-01', name: 'Es', price: 10000, stock: 5 });
testCase('badStock', { sku: 'KPI-01', name: 'Kopi Arabika', price: 45000, stock: -1 });`,
          expectedOutput: [
            'ok|next=true|status=0|err=',
            'badSku|next=false|status=400|err=SKU wajib diisi',
            'badPrice|next=false|status=400|err=Harga harus lebih dari 0',
            'badName|next=false|status=400|err=Nama minimal 3 huruf',
            'badStock|next=false|status=400|err=Stok tidak boleh negatif',
          ],
          hints: [
            'Gunakan `return;` segera setelah `res.reply(400, ...)` agar baris di bawahnya dan `next()` tidak ikut dieksekusi.',
            'Perhatikan `typeof` dan `Number.isInteger` untuk `price` serta `stock`.',
          ],
          solution: `interface ProductReq {
  body: { sku?: unknown; name?: unknown; price?: unknown; stock?: unknown };
}

interface ProductRes {
  status: number;
  error: string;
  reply: (status: number, payload: { error: string }) => void;
}

function validateProductMiddleware(
  req: ProductReq,
  res: ProductRes,
  next: () => void
): void {
  const { sku, name, price, stock } = req.body;
  if (typeof sku !== 'string' || sku.trim().length === 0) {
    res.reply(400, { error: 'SKU wajib diisi' });
    return;
  }
  if (typeof name !== 'string' || name.trim().length < 3) {
    res.reply(400, { error: 'Nama minimal 3 huruf' });
    return;
  }
  if (typeof price !== 'number' || !Number.isInteger(price) || price <= 0) {
    res.reply(400, { error: 'Harga harus lebih dari 0' });
    return;
  }
  if (typeof stock !== 'number' || !Number.isInteger(stock) || stock < 0) {
    res.reply(400, { error: 'Stok tidak boleh negatif' });
    return;
  }
  next();
}

function testCase(label: string, body: ProductReq['body']): void {
  let nextCalled = false;
  const res: ProductRes = {
    status: 0,
    error: '',
    reply(status: number, payload: { error: string }): void {
      res.status = status;
      res.error = payload.error;
    },
  };
  validateProductMiddleware({ body }, res, () => {
    nextCalled = true;
  });
  console.log(label + '|next=' + nextCalled + '|status=' + res.status + '|err=' + res.error);
}

testCase('ok', { sku: 'KPI-01', name: 'Kopi Arabika', price: 45000, stock: 8 });
testCase('badSku', { sku: '   ', name: 'Kopi Arabika', price: 45000, stock: 8 });
testCase('badPrice', { sku: 'KPI-01', name: 'Kopi Arabika', price: -100, stock: 8 });
testCase('badName', { sku: 'KPI-01', name: 'Es', price: 10000, stock: 5 });
testCase('badStock', { sku: 'KPI-01', name: 'Kopi Arabika', price: 45000, stock: -1 });`,
        },
        {
          id: 'f13-m5-ex3',
          title: 'Lompati Middleware Biasa Saat next(err) Dipanggil',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Lengkapi `runWithErrorHandling(middlewares, errorHandler, req)`:\n- Di dalam `dispatch(index)`, berikan callback `next(err?: unknown)`.\n- Jika `err` ada (truthy), **lompati seluruh middleware biasa tersisa** dan langsung panggil `errorHandler(err, req, res)`.\n- Jika `err` tidak ada, lanjutkan ke `dispatch(index + 1)`.\n- Jika `res.sent` sudah `true`, hentikan eksekusi.\n\nPada `genericErrorHandler` yang diuji, error internal `"Disk penuh"` tidak boleh bocor ke klien: balas status `500` dengan pesan `"Gangguan internal server"`.',
          starterCode: `interface ErrReq {
  path: string;
}

interface ErrRes {
  sent: boolean;
  status: number;
  message: string;
  send: (status: number, message: string) => void;
}

type ErrMw = (req: ErrReq, res: ErrRes, next: (err?: unknown) => void) => void;
type ErrHandler = (err: unknown, req: ErrReq, res: ErrRes) => void;

function runWithErrorHandling(
  middlewares: ErrMw[],
  errorHandler: ErrHandler,
  req: ErrReq
): ErrRes {
  const res: ErrRes = {
    sent: false,
    status: 0,
    message: '',
    send(status: number, message: string): void {
      res.sent = true;
      res.status = status;
      res.message = message;
    },
  };
  // TODO: bila next(err) dipanggil, lompati sisa middleware & panggil errorHandler
  return res;
}

const genericErrorHandler: ErrHandler = (_err, _req, res) => {
  res.send(500, 'Gangguan internal server');
};

const normalLog: string[] = [];
const normalRes = runWithErrorHandling(
  [
    (_req, _res, next) => { normalLog.push('m1'); next(); },
    (_req, res) => { normalLog.push('ok'); res.send(200, 'Sip'); },
  ],
  genericErrorHandler,
  { path: '/api/products' }
);
console.log('normal:' + normalLog.join('>') + '|' + normalRes.status + '|' + normalRes.message);

const errLog: string[] = [];
const errRes = runWithErrorHandling(
  [
    (_req, _res, next) => { errLog.push('m1'); next(new Error('Disk penuh')); },
    (_req, res) => { errLog.push('harus-dilewati'); res.send(200, 'Salah'); },
  ],
  genericErrorHandler,
  { path: '/api/products' }
);
console.log('error:' + errLog.join('>') + '|' + errRes.status + '|' + errRes.message);`,
          expectedOutput: [
            'normal:m1>ok|200|Sip',
            'error:m1|500|Gangguan internal server',
          ],
          hints: [
            'Di callback `next`, tulis: `if (err) { errorHandler(err, req, res); return; } dispatch(index + 1);`.',
            'Pastikan error handler tidak membocorkan teks `"Disk penuh"` ke `res.message`.',
          ],
          solution: `interface ErrReq {
  path: string;
}

interface ErrRes {
  sent: boolean;
  status: number;
  message: string;
  send: (status: number, message: string) => void;
}

type ErrMw = (req: ErrReq, res: ErrRes, next: (err?: unknown) => void) => void;
type ErrHandler = (err: unknown, req: ErrReq, res: ErrRes) => void;

function runWithErrorHandling(
  middlewares: ErrMw[],
  errorHandler: ErrHandler,
  req: ErrReq
): ErrRes {
  const res: ErrRes = {
    sent: false,
    status: 0,
    message: '',
    send(status: number, message: string): void {
      res.sent = true;
      res.status = status;
      res.message = message;
    },
  };
  function dispatch(index: number): void {
    if (res.sent || index >= middlewares.length) return;
    middlewares[index](req, res, (err?: unknown) => {
      if (err) {
        errorHandler(err, req, res);
        return;
      }
      dispatch(index + 1);
    });
  }
  dispatch(0);
  return res;
}

const genericErrorHandler: ErrHandler = (_err, _req, res) => {
  res.send(500, 'Gangguan internal server');
};

const normalLog: string[] = [];
const normalRes = runWithErrorHandling(
  [
    (_req, _res, next) => { normalLog.push('m1'); next(); },
    (_req, res) => { normalLog.push('ok'); res.send(200, 'Sip'); },
  ],
  genericErrorHandler,
  { path: '/api/products' }
);
console.log('normal:' + normalLog.join('>') + '|' + normalRes.status + '|' + normalRes.message);

const errLog: string[] = [];
const errRes = runWithErrorHandling(
  [
    (_req, _res, next) => { errLog.push('m1'); next(new Error('Disk penuh')); },
    (_req, res) => { errLog.push('harus-dilewati'); res.send(200, 'Salah'); },
  ],
  genericErrorHandler,
  { path: '/api/products' }
);
console.log('error:' + errLog.join('>') + '|' + errRes.status + '|' + errRes.message);`,
        },
      ],
      pitfalls: [
        {
          title: 'Lupa memanggil next() atau mengirim respons',
          mistake: 'Sebuah middleware melakukan pengecekan lalu berhenti begitu saja tanpa `next()` dan tanpa `res.json()`, menyebabkan request menggantung hingga timeout.',
          industryFix: 'Pastikan setiap jalur `if/else` di middleware berakhir pada pengiriman respons atau pemanggilan `next()`.',
        },
        {
          title: 'Menghapus parameter ke-4 (_next) pada Error Handler',
          mistake: 'Mengubah `(err, _req, res, _next)` menjadi `(err, _req, res)` karena `_next` dianggap tidak terpakai; akibatnya Express menganggapnya middleware biasa.',
          industryFix: 'Pertahankan tepat 4 parameter dengan awalan underscore (`_req`, `_next`).',
        },
      ],
    },
    {
      id: 'f13-m6',
      code: '13.6',
      title: 'Menguji API: Thunder Client, Postman, curl.exe, Invoke-RestMethod & File .http',
      summary:
        'Menguasai cara menguji seluruh endpoint GET/POST/PATCH/DELETE (skenario sukses maupun error) tanpa tertipu jebakan alias curl di Windows PowerShell 5.1.',
      estimatedMinutes: 25,
      paragraphs: [
        'Bilah alamat browser hanya nyaman untuk menguji `GET`. Untuk mengirim `POST`, `PATCH`, atau `DELETE` beserta header `Content-Type: application/json` dan body JSON, Anda memerlukan alat penguji API khusus. Pilihan yang paling ramah pemula antara lain: Thunder Client (ekstensi ringan di dalam VS Code), Postman (aplikasi desktop lengkap), file `.http` (ekstensi REST Client yang bisa disimpan di repositori proyek), serta perintah terminal.',
        'Khusus pengguna **Windows PowerShell 5.1**, ada jebakan klasik yang sering membuat pemula bingung: perintah `curl` biasa adalah **alias** dari cmdlet `Invoke-WebRequest`, bukan program curl asli! Jadi mengetik `curl -X POST -H "Content-Type: application/json"` akan memunculkan error parameter `-X` atau `-H` tidak dikenal.',
        'Solusi amannya di Windows PowerShell 5.1 ada tiga: (1) panggil **`curl.exe`** lengkap dengan `.exe`, lalu simpan body JSON ke file sementara UTF-8 tanpa BOM dan kirim memakai `--data-binary "@body.json"` (lebih aman daripada tanda kutip JSON inline di PowerShell); (2) gunakan cmdlet asli PowerShell **`Invoke-RestMethod`**; atau (3) tulis skenario uji berulang di file **`requests/products.http`** dan klik `Send Request`.',
        'Pengujian API yang baik selalu memeriksa dua sisi: **Happy Path** (GET 200, POST valid 201, PATCH valid 200, DELETE valid 204) dan **Sad Path** (input kosong/harga negatif 400, SKU tidak ada 404, SKU duplikat 409, manipulasi `price: 1` pada preview total tetap dihitung dari harga server).',
      ],
      analogy:
        'Menguji API hanya lewat browser seperti mengecek toko hanya dari etalase depan. Thunder Client, file `.http`, `curl.exe`, dan `Invoke-RestMethod` adalah kartu uji yang memungkinkan Anda mengetuk semua pintu—termasuk pintu belakang dan uji kasus salah—secara rapi.',
      bullets: [
        'Di Windows PowerShell 5.1, jangan ketik `curl` saja—gunakan `curl.exe` atau `Invoke-RestMethod`.',
        'Saat mengirim JSON lewat `curl.exe` di PowerShell 5.1, lebih aman memakai `--data-binary "@file.json"` agar tanda kutip tidak rusak.',
        'Simpan daftar uji di `requests/products.http` dengan pemisah `###` agar mudah dijalankan ulang setiap kali kode diubah.',
        'Wajib menguji kasus error (400, 404, 409), bukan hanya kasus sukses (200/201).',
      ],
      table: {
        caption: 'Perbandingan Alat Uji API untuk Pemula',
        headers: ['Alat Uji', 'Kelebihan Utama', 'Cocok Dipakai Saat'],
        rows: [
          ['Thunder Client (VS Code)', 'Ringan, menyatu di VS Code, visual klik', 'Uji cepat interaktif saat menulis kode'],
          ['Postman', 'Fitur lengkap & dokumentasi koleksi', 'Bekerja bersama tim atau koleksi endpoint besar'],
          ['File `.http` (REST Client)', 'Berupa teks biasa, mudah ikut di-commit ke Git', 'Mengulang paket uji GET/POST/PATCH/DELETE'],
          ['`curl.exe` / `Invoke-RestMethod`', 'Jalan langsung dari terminal tanpa GUI tambahan', 'Otomasi cepat & berbagi perintah uji di README'],
        ],
      },
      dissectedCode: {
        title: 'Bedah File requests/products.http (REST Client / Thunder Client)',
        language: 'http',
        caption: 'Satu file teks berisi paket uji lengkap Happy Path + Sad Path.',
        lines: [
          {
            code: '@baseUrl = http://localhost:4000',
            syntaxFocus: 'Variabel file .http',
            explanation: 'Menyimpan alamat dasar server agar tidak perlu diketik ulang di setiap blok request.',
            whyUsed: 'Jika port berubah ke 5000, cukup ubah satu baris ini.',
          },
          {
            code: '### 1. Ambil daftar produk (harap 200 OK)',
            syntaxFocus: 'Pemisah blok ### & komentar',
            explanation: 'Tanda `###` memisahkan satu request uji dengan request uji berikutnya.',
            whyUsed: 'REST Client menampilkan tombol `Send Request` di atas setiap blok.',
          },
          {
            code: 'GET {{baseUrl}}/api/products?q=kopi',
            syntaxFocus: 'Substitusi variabel {{baseUrl}}',
            explanation: 'Mengirim request GET lengkap dengan filter query string.',
            whyUsed: 'Membuktikan pembacaan `req.query.q` berfungsi.',
          },
          {
            code: '### 2. Tambah produk baru (harap 201 Created)',
            syntaxFocus: 'Blok uji POST valid',
            explanation: 'Menguji penambahan produk GUL-01 ke array in-memory.',
            whyUsed: 'Bagian Happy Path untuk operasi Create.',
          },
          {
            code: 'POST {{baseUrl}}/api/products',
            syntaxFocus: 'Request Line POST',
            explanation: 'Menembak endpoint pembuatan produk.',
            whyUsed: 'Tidak bisa dilakukan langsung dari bilah alamat browser.',
          },
          {
            code: 'Content-Type: application/json',
            syntaxFocus: 'Header wajib body JSON',
            explanation: 'Agar `express.json()` mengurai isi body di bawahnya.',
            whyUsed: 'Tanpa header ini `req.body` akan kosong.',
          },
          {
            code: '{ "sku": "GUL-01", "name": "Gula Aren 500g", "price": 25000, "stock": 10 }',
            syntaxFocus: 'Body JSON valid',
            explanation: 'Data produk baru yang memenuhi seluruh aturan validasi.',
            whyUsed: 'Mengharapkan balasan status `201 Created`.',
          },
          {
            code: '### 3. Uji harga negatif (harap 400 Bad Request)',
            syntaxFocus: 'Blok uji Sad Path (validasi)',
            explanation: 'Sengaja mengirim harga salah untuk membuktikan middleware validator bekerja.',
            whyUsed: 'Memastikan data negatif tidak pernah lolos ke katalog.',
          },
          {
            code: 'POST {{baseUrl}}/api/products',
            syntaxFocus: 'Endpoint yang sama, input cacat',
            explanation: 'Menguji cabang error pada endpoint POST.',
            whyUsed: 'Kualitas API ditentukan juga oleh ketegasan penolakan input salah.',
          },
          {
            code: 'Content-Type: application/json',
            syntaxFocus: 'Header JSON tetap wajib',
            explanation: 'Agar middleware dapat membaca `price: -5000` untuk ditolak.',
            whyUsed: 'Menguji logika bisnis, bukan error header.',
          },
          {
            code: '{ "sku": "ERR-01", "name": "Produk Salah", "price": -5000, "stock": 2 }',
            syntaxFocus: 'Payload uji negatif',
            explanation: 'Berisi angka harga di bawah 1.',
            whyUsed: 'Mengharapkan status `400 Bad Request`.',
          },
          {
            code: '### 4. Ubah stok GUL-01 (harap 200 OK)',
            syntaxFocus: 'Blok uji PATCH',
            explanation: 'Mengubah stok sebagian tanpa mengirim ulang nama dan harga.',
            whyUsed: 'Memverifikasi rute dinamis `/:sku` dan method PATCH.',
          },
          {
            code: 'PATCH {{baseUrl}}/api/products/GUL-01',
            syntaxFocus: 'Target SKU di URL',
            explanation: 'Menunjuk produk `GUL-01` yang baru dibuat di langkah 2.',
            whyUsed: 'Menguji `req.params.sku`.',
          },
          {
            code: 'Content-Type: application/json',
            syntaxFocus: 'Header JSON',
            explanation: 'Menjelaskan format body perubahan.',
            whyUsed: 'Wajib untuk payload JSON.',
          },
          {
            code: '{ "stock": 25 }',
            syntaxFocus: 'Body perubahan sebagian',
            explanation: 'Hanya mengirim field `stock`.',
            whyUsed: 'Mengharapkan status `200 OK` dengan stok berubah jadi `25`.',
          },
          {
            code: '### 5. Hapus GUL-01 (harap 204 No Content)',
            syntaxFocus: 'Blok uji DELETE',
            explanation: 'Membersihkan data uji agar katalog kembali ke 4 SKU awal.',
            whyUsed: 'Menjaga hasil uji mudah diulang dari awal.',
          },
          {
            code: 'DELETE {{baseUrl}}/api/products/GUL-01',
            syntaxFocus: 'Request DELETE tanpa body',
            explanation: 'Menghapus produk berdasarkan `req.params.sku`.',
            whyUsed: 'Mengharapkan status `204 No Content`.',
          },
          {
            code: '### 6. Uji SKU tidak ada (harap 404 Not Found)',
            syntaxFocus: 'Blok uji Sad Path (404)',
            explanation: 'Meminta produk fiktif `XYZ-99` untuk memastikan server jujur menjawab 404.',
            whyUsed: 'Melengkapi verifikasi penanganan kasus tidak ditemukan.',
          },
          {
            code: 'GET {{baseUrl}}/api/products/XYZ-99',
            syntaxFocus: 'Permintaan SKU fiktif',
            explanation: 'Menarget ID yang tidak ada di array.',
            whyUsed: 'Mengharapkan status `404 Not Found`.',
          },
        ],
      },
      exercises: [
        {
          id: 'f13-m6-ex1',
          title: 'Parse File Uji .http & Substitusi {{baseUrl}}',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `parseHttpTestFile(content: string): string[]`:\n- Cari baris yang diawali `@baseUrl =` untuk mendapatkan nilai variabel `baseUrl`.\n- Pecah isi file berdasarkan pemisah `"###"`, lalu lewati bagian sebelum `###` pertama (`blocks.slice(1)`).\n- Pada setiap blok, **buang baris pertama** (judul di sebelah kanan `###` seperti `"Ambil semua"`), lalu lewati baris kosong, komentar (`#` / `//`), dan variabel (`@`), kemudian ambil baris pertama yang tersisa sebagai baris request.\n- Ganti teks `"{{baseUrl}}"` dengan nilai `baseUrl` yang ditemukan.\n\nOutput yang dicetak kode uji menampilkan setiap request per baris (`GET http://localhost:4000/api/products`, dst.).',
          starterCode: `function parseHttpTestFile(content: string): string[] {
  // TODO: ekstrak @baseUrl, pecah dengan '###', buang header blok, ambil baris request pertama & ganti {{baseUrl}}
  return [];
}

const sampleHttp = [
  '@baseUrl = http://localhost:4000',
  '### Ambil semua',
  '# Komentar uji',
  'GET {{baseUrl}}/api/products',
  '### Tambah baru',
  'POST {{baseUrl}}/api/products',
  'Content-Type: application/json',
  '### Hapus GUL-01',
  'DELETE {{baseUrl}}/api/products/GUL-01',
].join('\\n');

for (const line of parseHttpTestFile(sampleHttp)) {
  console.log(line);
}`,
          expectedOutput: [
            'GET http://localhost:4000/api/products',
            'POST http://localhost:4000/api/products',
            'DELETE http://localhost:4000/api/products/GUL-01',
          ],
          hints: [
            'Gunakan `const blocks = content.split("###").slice(1);` supaya bagian `@baseUrl` di atas blok pertama dilewati.',
            'Di dalam loop `for (const block of blocks)`, gunakan `block.split("\\n").slice(1)` untuk melewati judul di baris `###`.',
          ],
          solution: `function parseHttpTestFile(content: string): string[] {
  let baseUrl = '';
  for (const line of content.split('\\n')) {
    const trimmed = line.trim();
    if (trimmed.startsWith('@baseUrl')) {
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx >= 0) {
        baseUrl = trimmed.slice(eqIdx + 1).trim();
      }
    }
  }

  const results: string[] = [];
  const blocks = content.split('###').slice(1);
  for (const block of blocks) {
    const bodyLines = block.split('\\n').slice(1);
    for (const line of bodyLines) {
      const trimmed = line.trim();
      if (
        trimmed.length === 0 ||
        trimmed.startsWith('#') ||
        trimmed.startsWith('//') ||
        trimmed.startsWith('@')
      ) {
        continue;
      }
      results.push(trimmed.replace('{{baseUrl}}', baseUrl));
      break;
    }
  }
  return results;
}

const sampleHttp = [
  '@baseUrl = http://localhost:4000',
  '### Ambil semua',
  '# Komentar uji',
  'GET {{baseUrl}}/api/products',
  '### Tambah baru',
  'POST {{baseUrl}}/api/products',
  'Content-Type: application/json',
  '### Hapus GUL-01',
  'DELETE {{baseUrl}}/api/products/GUL-01',
].join('\\n');

for (const line of parseHttpTestFile(sampleHttp)) {
  console.log(line);
}`,
        },
        {
          id: 'f13-m6-ex2',
          title: 'Audit Perintah curl untuk Windows PowerShell 5.1',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `auditPowerShellCurl(command: string): string` dengan urutan pemeriksaan:\n1. Jika `command` mengandung `"&&"` -> kembalikan `"HINDARI_AND_AND"`\n2. Jika `command` memanggil `curl` tanpa akhiran `.exe` (alias `Invoke-WebRequest`) -> kembalikan `"GUNAKAN_CURL_EXE"`\n3. Jika `command` memakai `curl.exe` bersama flag inline ` -d ` -> kembalikan `"GUNAKAN_DATA_BINARY_FILE"`\n4. Selain itu -> kembalikan `"AMAN"`\n\nOutput yang dicetak kode uji menampilkan hasil audit keempat perintah.',
          starterCode: `function auditPowerShellCurl(command: string): string {
  // TODO: cek berurutan '&&', 'curl' tanpa '.exe', dan 'curl.exe ... -d '
  return 'AMAN';
}

const cmds: string[] = [
  'cd api && curl.exe http://localhost:4000/api/products',
  'curl -X POST http://localhost:4000/api/products',
  'curl.exe -X POST http://localhost:4000/api/products -d "{\\"sku\\":\\"GUL-01\\"}"',
  'curl.exe -i -X POST http://localhost:4000/api/products --data-binary "@body.json"',
];
for (const c of cmds) {
  console.log(auditPowerShellCurl(c));
}`,
          expectedOutput: [
            'HINDARI_AND_AND',
            'GUNAKAN_CURL_EXE',
            'GUNAKAN_DATA_BINARY_FILE',
            'AMAN',
          ],
          hints: [
            'Untuk mendeteksi `curl` tanpa `.exe`, gunakan regex `/(?:^|[\\s;])curl(?!\\.exe)\\b/i`.',
            'Untuk mendeteksi flag inline `-d `, gunakan regex `/curl\\.exe[\\s\\S]*\\s-d\\s/i`.',
          ],
          solution: `function auditPowerShellCurl(command: string): string {
  if (command.includes('&&')) {
    return 'HINDARI_AND_AND';
  }
  if (/(?:^|[\\s;])curl(?!\\.exe)\\b/i.test(command)) {
    return 'GUNAKAN_CURL_EXE';
  }
  if (/curl\\.exe[\\s\\S]*\\s-d\\s/i.test(command)) {
    return 'GUNAKAN_DATA_BINARY_FILE';
  }
  return 'AMAN';
}

const cmds: string[] = [
  'cd api && curl.exe http://localhost:4000/api/products',
  'curl -X POST http://localhost:4000/api/products',
  'curl.exe -X POST http://localhost:4000/api/products -d "{\\"sku\\":\\"GUL-01\\"}"',
  'curl.exe -i -X POST http://localhost:4000/api/products --data-binary "@body.json"',
];
for (const c of cmds) {
  console.log(auditPowerShellCurl(c));
}`,
        },
        {
          id: 'f13-m6-ex3',
          title: 'Jalankan Suite Uji API (Happy Path & Sad Path)',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `runApiTestSuite(cases: ApiTestCase[], handler: ApiHandler): void`:\n- Untuk tiap `tc` di `cases`, panggil `const actual = handler(tc.method, tc.path, tc.body);`.\n- Jika `actual === tc.expectedStatus`, naikkan `passed` dan cetak `"PASS " + tc.name + " (" + actual + ")"`.\n- Jika tidak cocok, cetak `"FAIL " + tc.name + " (harap " + tc.expectedStatus + ", dapat " + actual + ")"`.\n- Setelah semua kasus selesai, cetak `"Ringkasan: " + passed + "/" + cases.length`.\n\nOutput yang dicetak kode uji mencocokkan hasil 5 kasus (4 `PASS`: `200`, `201`, `400`, `404`, dan 1 `FAIL`) + baris ringkasan.',
          starterCode: `interface ApiTestCase {
  name: string;
  method: string;
  path: string;
  body?: { sku?: string; price?: number };
  expectedStatus: number;
}

type ApiHandler = (
  method: string,
  path: string,
  body?: { sku?: string; price?: number }
) => number;

function runApiTestSuite(cases: ApiTestCase[], handler: ApiHandler): void {
  // TODO: jalankan tiap test case, cetak PASS/FAIL dan baris Ringkasan
}

const skus: string[] = ['KPI-01', 'TEH-01'];
const mockHandler: ApiHandler = (method, path, body) => {
  if (method === 'GET' && path === '/api/products') return 200;
  if (method === 'POST' && path === '/api/products') {
    if (!body?.sku || !body.price || body.price <= 0) return 400;
    skus.push(body.sku);
    return 201;
  }
  if (method === 'GET' && path.startsWith('/api/products/')) {
    const sku = path.replace('/api/products/', '');
    return skus.includes(sku) ? 200 : 404;
  }
  return 404;
};

runApiTestSuite([
  { name: 'list-produk', method: 'GET', path: '/api/products', expectedStatus: 200 },
  { name: 'tambah-valid', method: 'POST', path: '/api/products', body: { sku: 'GUL-01', price: 25000 }, expectedStatus: 201 },
  { name: 'harga-negatif', method: 'POST', path: '/api/products', body: { sku: 'BAD-01', price: -5 }, expectedStatus: 400 },
  { name: 'sku-hilang', method: 'GET', path: '/api/products/XYZ-99', expectedStatus: 404 },
  { name: 'status-meleset', method: 'GET', path: '/api/products/XYZ-99', expectedStatus: 200 },
], mockHandler);`,
          expectedOutput: [
            'PASS list-produk (200)',
            'PASS tambah-valid (201)',
            'PASS harga-negatif (400)',
            'PASS sku-hilang (404)',
            'FAIL status-meleset (harap 200, dapat 404)',
            'Ringkasan: 4/5',
          ],
          hints: [
            'Simpan penghitung `let passed = 0;` sebelum perulangan `for (const tc of cases)`.',
            'Pastikan format spasi dan tanda kurung sama persis: `"PASS " + tc.name + " (" + actual + ")"`.',
          ],
          solution: `interface ApiTestCase {
  name: string;
  method: string;
  path: string;
  body?: { sku?: string; price?: number };
  expectedStatus: number;
}

type ApiHandler = (
  method: string,
  path: string,
  body?: { sku?: string; price?: number }
) => number;

function runApiTestSuite(cases: ApiTestCase[], handler: ApiHandler): void {
  let passed = 0;
  for (const tc of cases) {
    const actual = handler(tc.method, tc.path, tc.body);
    if (actual === tc.expectedStatus) {
      passed++;
      console.log('PASS ' + tc.name + ' (' + actual + ')');
    } else {
      console.log(
        'FAIL ' + tc.name + ' (harap ' + tc.expectedStatus + ', dapat ' + actual + ')'
      );
    }
  }
  console.log('Ringkasan: ' + passed + '/' + cases.length);
}

const skus: string[] = ['KPI-01', 'TEH-01'];
const mockHandler: ApiHandler = (method, path, body) => {
  if (method === 'GET' && path === '/api/products') return 200;
  if (method === 'POST' && path === '/api/products') {
    if (!body?.sku || !body.price || body.price <= 0) return 400;
    skus.push(body.sku);
    return 201;
  }
  if (method === 'GET' && path.startsWith('/api/products/')) {
    const sku = path.replace('/api/products/', '');
    return skus.includes(sku) ? 200 : 404;
  }
  return 404;
};

runApiTestSuite([
  { name: 'list-produk', method: 'GET', path: '/api/products', expectedStatus: 200 },
  { name: 'tambah-valid', method: 'POST', path: '/api/products', body: { sku: 'GUL-01', price: 25000 }, expectedStatus: 201 },
  { name: 'harga-negatif', method: 'POST', path: '/api/products', body: { sku: 'BAD-01', price: -5 }, expectedStatus: 400 },
  { name: 'sku-hilang', method: 'GET', path: '/api/products/XYZ-99', expectedStatus: 404 },
  { name: 'status-meleset', method: 'GET', path: '/api/products/XYZ-99', expectedStatus: 200 },
], mockHandler);`,
        },
      ],
      pitfalls: [
        {
          title: 'Mengetik curl biasa di Windows PowerShell 5.1',
          mistake: 'Menjalankan `curl -X POST -H ...` di PowerShell 5.1 lalu kaget mendapat error `Invoke-WebRequest : A parameter cannot be found`.',
          industryFix: 'Selalu ketik `curl.exe` lengkap dengan `--data-binary "@file.json"`, gunakan `Invoke-RestMethod`, atau pakai file `.http` / Thunder Client.',
        },
        {
          title: 'Hanya menguji jalur sukses (Happy Path)',
          mistake: 'Merasa API sudah jadi setelah `GET` dan `POST` valid mengembalikan `200`/`201`, padahal saat dikirim harga negatif atau SKU fiktif server justru crash.',
          industryFix: 'Selalu jalankan paket uji Sad Path: input salah (`400`), SKU tidak ditemukan (`404`), dan SKU duplikat (`409`).',
        },
      ],
    },
  ],
  challenge: {
    title: 'Lengkapi Router Produk & Pipa Middleware Express TokoKarsa',
    fileName: 'products.router.ts',
    language: 'ts',
    context:
      'Potongan server Express in-memory di bawah ini kehilangan middleware JSON parser, pemanggilan next(), properti pembaca parameter path, status 404, status 201, serta parameter ke-4 Error Handler. Lengkapi 6 bagian kosongnya.',
    lines: [
      {
        lineNumber: 1,
        parts: [
          { type: 'text', value: 'app.use(express.' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: "({ limit: '100kb' }));" },
        ],
      },
      {
        lineNumber: 2,
        parts: [
          { type: 'text', value: 'app.use((req, _res, next) => { console.log(req.method, req.url); ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: '(); });' },
        ],
      },
      {
        lineNumber: 3,
        parts: [
          { type: 'text', value: "app.get('/api/products/:sku', (req, res) => {" },
        ],
      },
      {
        lineNumber: 4,
        parts: [
          { type: 'text', value: '  const sku = req.' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: '.sku.toUpperCase();' },
        ],
      },
      {
        lineNumber: 5,
        parts: [
          { type: 'text', value: '  const found = products.find((p) => p.sku === sku);' },
        ],
      },
      {
        lineNumber: 6,
        parts: [
          { type: 'text', value: '  if (!found) { res.status(' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: ").json({ error: { code: 'NOT_FOUND', message: 'Produk tidak ditemukan' } }); return; }" },
        ],
      },
      {
        lineNumber: 7,
        parts: [
          { type: 'text', value: '  res.status(200).json({ data: found });' },
        ],
      },
      {
        lineNumber: 8,
        parts: [
          { type: 'text', value: '});' },
        ],
      },
      {
        lineNumber: 9,
        parts: [
          { type: 'text', value: "app.post('/api/products', (req, res) => {" },
        ],
      },
      {
        lineNumber: 10,
        parts: [
          { type: 'text', value: '  products = [...products, created];' },
        ],
      },
      {
        lineNumber: 11,
        parts: [
          { type: 'text', value: '  res.status(' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: ').json({ data: created });' },
        ],
      },
      {
        lineNumber: 12,
        parts: [
          { type: 'text', value: '});' },
        ],
      },
      {
        lineNumber: 13,
        parts: [
          { type: 'text', value: 'app.use((err: unknown, _req: Request, res: Response, ' },
          { type: 'blank', blankId: 'b6' },
          { type: 'text', value: ': NextFunction) => {' },
        ],
      },
      {
        lineNumber: 14,
        parts: [
          { type: 'text', value: "  console.error(err); res.status(500).json({ error: 'Gangguan internal server' });" },
        ],
      },
      {
        lineNumber: 15,
        parts: [
          { type: 'text', value: '});' },
        ],
      },
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'parser',
        acceptedAnswers: ['json'],
        hint: 'Middleware bawaan Express untuk mengurai request body berformat JSON.',
        widthCh: 8,
      },
      b2: {
        id: 'b2',
        placeholder: 'lanjut',
        acceptedAnswers: ['next'],
        hint: 'Panggil fungsi ini agar request tidak menggantung di middleware logger.',
        widthCh: 8,
      },
      b3: {
        id: 'b3',
        placeholder: 'sumber',
        acceptedAnswers: ['params'],
        hint: 'Properti pada req yang menampung segmen dinamis :sku di URL.',
        widthCh: 9,
      },
      b4: {
        id: 'b4',
        placeholder: 'kode',
        acceptedAnswers: ['404'],
        hint: 'Status HTTP ketika produk dengan SKU tersebut tidak ditemukan.',
        widthCh: 7,
      },
      b5: {
        id: 'b5',
        placeholder: 'kode',
        acceptedAnswers: ['201'],
        hint: 'Status HTTP paling tepat setelah berhasil membuat produk baru.',
        widthCh: 7,
      },
      b6: {
        id: 'b6',
        placeholder: 'param4',
        acceptedAnswers: ['_next', 'next'],
        hint: 'Express memeriksa tepat 4 parameter agar fungsi dikenali sebagai Error Handler.',
        widthCh: 9,
      },
    },
    expectedOutput: [
      '[OK] Middleware express.json({ limit }) dan logger next() aktif.',
      '[OK] GET /api/products/:sku membaca req.params.sku dan mengembalikan 404 jika tidak ditemukan.',
      '[OK] POST /api/products membalas 201 Created.',
      '[OK] Error Handler 4-argumen aktif menangkap error tak terduga.',
    ],
  },
  scratchMission: {
    title: 'Bangun CRUD API Produk TokoKarsa In-Memory (Express, Middleware & Error Handler)',
    milestoneName: 'Milestone 13 · Server REST API Produk In-Memory',
    scenario:
      'Tulis modul server Express src/productsApi.ts memakai array in-memory (belum database) untuk mengelola produk TokoKarsa (KPI-01, TEH-01, ROT-01, SUS-01). Lengkapi express.json(), middleware logger dengan next(), CRUD GET/POST/PATCH/DELETE (200/201/204/400/404/409), endpoint preview harga anti-manipulasi, dan Error Handler 4-argumen tanpa menggunakan tipe any.',
    fileName: 'src/productsApi.ts',
    runnableInSandbox: false,
    requirements: [
      'Aktifkan middleware express.json() pada aplikasi Express.',
      'Buat middleware logger/custom 3-argumen yang memanggil next().',
      'Sediakan GET /api/products dan GET /api/products/:sku (baca req.params, balas 404 bila tidak ada).',
      'Sediakan POST /api/products dengan validasi 400, cek duplikat 409, dan balasan 201 Created.',
      'Sediakan PATCH (ubah produk/stok) dan DELETE (hapus produk dengan balasan 204 No Content).',
      'Sediakan endpoint preview harga yang membaca harga resmi dari array katalog server (.find()).',
      'Pasang Error Handler 4-argumen di baris akhir yang membalas 500 generik.',
      'Gunakan interface/type TypeScript bersih tanpa tipe any.',
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Siapkan Tipe Product, Array Katalog & express.json()',
        instruction:
          'Buat interface Product bersih (tanpa any), isi array katalog awal 4 SKU TokoKarsa (KPI-01, TEH-01, ROT-01, SUS-01), inisialisasi app = express(), dan pasang app.use(express.json({ limit: "100kb" })).',
        whyItMatters: 'Menjaga konsistensi bentuk data in-memory dan memastikan req.body siap dipakai oleh seluruh rute.',
        syntaxTip:
          "interface Product { sku: string; name: string; price: number; stock: number; }\nconst app = express();\napp.use(express.json({ limit: '100kb' }));",
        ruleIds: ['r1', 'r8'],
      },
      {
        stepNumber: 2,
        title: 'Tulis Middleware Logger 3-Argumen & Panggil next()',
        instruction:
          'Buat fungsi middleware (req, res, next) yang mencatat method dan URL request, lalu memanggil next() agar aliran request tidak berhenti.',
        whyItMatters: 'Membantu melacak setiap panggilan API dari Thunder Client, file .http, atau curl.exe.',
        syntaxTip:
          'function requestLogger(req: Request, _res: Response, next: NextFunction): void {\n  console.log(req.method, req.originalUrl);\n  next();\n}',
        ruleIds: ['r2'],
      },
      {
        stepNumber: 3,
        title: 'Bangun Endpoint GET Daftar, Detail (:sku) & Preview Harga Server',
        instruction:
          'Tambahkan GET /api/products (dukung query ?q=), GET /api/products/:sku memakai req.params.sku dengan status 404 jika tidak ada, serta POST /api/orders/preview yang mengambil harga resmi lewat .find().',
        whyItMatters: 'Menegakkan prinsip Never Trust the Client langsung dari katalog in-memory server.',
        syntaxTip:
          "app.get('/api/products/:sku', (req: Request, res: Response) => {\n  const found = products.find((p) => p.sku === req.params.sku.toUpperCase());\n  if (!found) { res.status(404).json({ error: 'Produk tidak ditemukan' }); return; }\n  res.status(200).json({ data: found });\n});",
        ruleIds: ['r3', 'r6'],
      },
      {
        stepNumber: 4,
        title: 'Bangun Endpoint POST (201/400/409), PATCH & DELETE (204)',
        instruction:
          'Lengkapi POST /api/products dengan validasi input (400), cek SKU duplikat (409), dan balasan 201. Lengkapi juga PATCH /api/products/:sku dan DELETE /api/products/:sku yang membalas 204.',
        whyItMatters: 'Melengkapi seluruh siklus CRUD RESTful beserta status code yang jujur.',
        syntaxTip:
          "app.post('/api/products', ...); // 400, 409, 201\napp.patch('/api/products/:sku', ...); // 200 / 404\napp.delete('/api/products/:sku', ...); // 204 / 404",
        ruleIds: ['r4', 'r5'],
      },
      {
        stepNumber: 5,
        title: 'Pasang Error Handler 4-Argumen di Paling Bawah',
        instruction:
          'Daftarkan app.use((err, _req, res, _next) => { ... }) yang mencatat error ke console server dan membalas status 500 generik.',
        whyItMatters: 'Express hanya mengenali error handler bila jumlah parameternya tepat 4.',
        syntaxTip:
          "app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {\n  console.error(err);\n  res.status(500).json({ error: 'Gangguan internal server' });\n});",
        ruleIds: ['r7'],
      },
    ],
    starterCode: `import express, { type NextFunction, type Request, type Response } from 'express';

// Langkah 1: Tipe produk bersih (tanpa any), katalog 4 SKU TokoKarsa, app & express.json()

// Langkah 2: Middleware logger 3-argumen yang memanggil next()

// Langkah 3: GET daftar, GET /:sku (404), dan POST preview harga server (.find)

// Langkah 4: POST (400/409/201), PATCH, dan DELETE (204)

// Langkah 5: Error Handler 4-argumen (500 generik)
`,
    solutionCode: `import express, { type NextFunction, type Request, type Response } from 'express';

interface Product {
  sku: string;
  name: string;
  price: number;
  stock: number;
}

let products: Product[] = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 8 },
  { sku: 'TEH-01', name: 'Teh Hijau 100g', price: 22000, stock: 6 },
  { sku: 'ROT-01', name: 'Roti Gandum', price: 18000, stock: 4 },
  { sku: 'SUS-01', name: 'Susu Oat 1L', price: 35000, stock: 5 },
];

const app = express();
app.use(express.json({ limit: '100kb' }));

function requestLogger(req: Request, res: Response, next: NextFunction): void {
  const start = Date.now();
  res.on('finish', () => {
    console.log(req.method + ' ' + req.originalUrl + ' ' + res.statusCode + ' (' + (Date.now() - start) + 'ms)');
  });
  next();
}

app.use(requestLogger);

app.get('/api/products', (req: Request, res: Response) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';
  const data = q
    ? products.filter((p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q))
    : products.slice();
  res.status(200).json({ data });
});

app.get('/api/products/:sku', (req: Request, res: Response) => {
  const sku = req.params.sku.trim().toUpperCase();
  const found = products.find((p) => p.sku === sku);
  if (!found) {
    res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Produk tidak ditemukan' } });
    return;
  }
  res.status(200).json({ data: found });
});

app.post('/api/orders/preview', (req: Request, res: Response) => {
  const body = req.body as { sku?: unknown; qty?: unknown };
  const sku = typeof body?.sku === 'string' ? body.sku.trim().toUpperCase() : '';
  const qty = body?.qty;
  if (!sku || typeof qty !== 'number' || !Number.isInteger(qty) || qty <= 0) {
    res.status(400).json({ error: { code: 'INVALID_PREVIEW', message: 'SKU dan qty bulat positif wajib diisi' } });
    return;
  }
  const product = products.find((p) => p.sku === sku);
  if (!product) {
    res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Produk tidak ditemukan' } });
    return;
  }
  res.status(200).json({
    data: { sku: product.sku, qty, officialPrice: product.price, trustedTotal: product.price * qty },
  });
});

app.post('/api/products', (req: Request, res: Response) => {
  const body = req.body as { sku?: unknown; name?: unknown; price?: unknown; stock?: unknown };
  const sku = typeof body?.sku === 'string' ? body.sku.trim().toUpperCase() : '';
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const price = body?.price;
  const stock = body?.stock;

  if (!sku || name.length < 3 || typeof price !== 'number' || !Number.isInteger(price) || price <= 0 || typeof stock !== 'number' || !Number.isInteger(stock) || stock < 0) {
    res.status(400).json({ error: { code: 'INVALID_PRODUCT', message: 'Data produk tidak valid' } });
    return;
  }
  if (products.some((p) => p.sku === sku)) {
    res.status(409).json({ error: { code: 'DUPLICATE_SKU', message: 'SKU sudah terdaftar' } });
    return;
  }

  const created: Product = { sku, name, price, stock };
  products = [...products, created];
  res.status(201).json({ data: created });
});

app.patch('/api/products/:sku', (req: Request, res: Response) => {
  const sku = req.params.sku.trim().toUpperCase();
  const existing = products.find((p) => p.sku === sku);
  if (!existing) {
    res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Produk tidak ditemukan' } });
    return;
  }
  const body = req.body as { price?: unknown; stock?: unknown };
  const nextPrice = body?.price !== undefined ? body.price : existing.price;
  const nextStock = body?.stock !== undefined ? body.stock : existing.stock;
  if (typeof nextPrice !== 'number' || !Number.isInteger(nextPrice) || nextPrice <= 0 || typeof nextStock !== 'number' || !Number.isInteger(nextStock) || nextStock < 0) {
    res.status(400).json({ error: { code: 'INVALID_PATCH', message: 'Harga > 0 dan stok >= 0' } });
    return;
  }
  const updated: Product = { ...existing, price: nextPrice, stock: nextStock };
  products = products.map((p) => (p.sku === sku ? updated : p));
  res.status(200).json({ data: updated });
});

app.delete('/api/products/:sku', (req: Request, res: Response) => {
  const sku = req.params.sku.trim().toUpperCase();
  const before = products.length;
  products = products.filter((p) => p.sku !== sku);
  if (products.length === before) {
    res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Produk tidak ditemukan' } });
    return;
  }
  res.status(204).send();
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[SERVER_ERROR]', err);
  res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Gangguan internal server' } });
});

export default app;
`,
    rules: [
      {
        id: 'r1',
        label: 'Mengaktifkan middleware express.json() pada aplikasi Express',
        anyPatterns: [],
        allPatterns: ['express.json('],
      },
      {
        id: 'r2',
        label: 'Membuat middleware 3-argumen yang memanggil next()',
        anyPatterns: [],
        allRegexPatterns: [
          '\\([^)]*,\\s*[^)]*,\\s*\\w+[^)]*\\)',
          '\\bnext\\s*\\(\\s*\\)',
        ],
      },
      {
        id: 'r3',
        label: 'Endpoint GET /api/products dan /:sku membaca req.params serta membalas 404',
        anyPatterns: [],
        patternGroups: [
          ["'/api/products'", '"/api/products"'],
          ["'/api/products/:sku'", '"/api/products/:sku"', "'/:sku'", '"/:sku"'],
          ['req.params'],
          ['status(404)'],
        ],
      },
      {
        id: 'r4',
        label: 'Endpoint POST /api/products menangani 400 (validasi), 409 (duplikat), dan 201',
        anyPatterns: [],
        patternGroups: [
          ['.post('],
          ['status(400)'],
          ['status(409)'],
          ['status(201)'],
        ],
      },
      {
        id: 'r5',
        label: 'Endpoint PATCH dan DELETE tersedia dengan status 204',
        anyPatterns: [],
        patternGroups: [
          ['.patch('],
          ['.delete('],
          ['status(204)'],
        ],
      },
      {
        id: 'r6',
        label: 'Prinsip Never Trust the Client: preview total membaca harga dari katalog server (.find)',
        anyPatterns: [],
        patternGroups: [
          ['/preview', 'calculatetrusted', 'hitungtotal'],
          ['.find('],
        ],
      },
      {
        id: 'r7',
        label: 'Error Handler 4-argumen (err, req, res, next) membalas status 500 generik',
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
      '[PASS] Middleware express.json() dan requestLogger next() aktif.',
      '[PASS] Endpoint CRUD GET/POST/PATCH/DELETE in-memory lengkap dengan status 200/201/204/400/404/409.',
      '[PASS] Preview total memakai harga resmi server (.find) dan Error Handler 4-argumen siap.',
    ],
  },
  quiz: [
    {
      id: 'f13-q1',
      question:
        'Apa perbedaan paling tepat antara status HTTP 304 Not Modified dan 404 Not Found?',
      options: [
        '304 menandakan cache klien masih valid sehingga body dilewati, sedangkan 404 berarti resource tidak ada',
        '304 menandakan server mengalami gangguan sementara yang berat, sedangkan 404 menandakan JSON klien salah format',
        '304 menandakan metode HTTP ditolak oleh router Express, sedangkan 404 menandakan browser belum mengirim Host',
        '304 menandakan data produk baru berhasil diperbarui ulang, sedangkan 404 menandakan SKU sudah duplikat',
      ],
      correctIndex: 0,
      explanation:
        'ETag yang cocok dengan If-None-Match menghasilkan 304 Not Modified agar hemat bandwidth; 404 Not Found dipakai ketika data/rute memang tidak ditemukan.',
    },
    {
      id: 'f13-q2',
      question:
        'Mengapa header Content-Type: application/json wajib disertakan saat klien mengirim body JSON ke Express?',
      options: [
        'Agar browser dapat menyimpan hasil request POST ke dalam disk cache publik selama satu jam',
        'Agar middleware express.json() mengenali format JSON dan mengurainya ke objek req.body',
        'Agar modul node:http otomatis mengganti nomor port server ke nilai dari process.env.PORT',
        'Agar status balasan HTTP dari server otomatis berubah dari 200 OK menjadi 201 Created',
      ],
      correctIndex: 1,
      explanation:
        'Header Content-Type memberi tahu server bahwa teks di bagian body berformat JSON sehingga express.json() mau mem-parsing-nya ke req.body.',
    },
    {
      id: 'f13-q3',
      question:
        'Pembeli mengirim POST /api/orders/preview berisi { "sku": "KPI-01", "qty": 2, "price": 100 }. Apa tindakan backend yang benar?',
      options: [
        'Memakai price: 100 karena format angka JSON sudah valid dan sesuai tipe TypeScript pada frontend',
        'Mengembalikan status 200 OK dengan total Rp 200 sambil menaruh pesan peringatan di dalam body JSON',
        'Mengabaikan price klien dan memakai harga resmi KPI-01 dari katalog server saat menghitung total',
        'Menyimpan harga 100 sementara di array memori lalu mengirim ulang nilai tersebut lewat header ETag',
      ],
      correctIndex: 2,
      explanation:
        'Sesuai prinsip Never Trust the Client, klien cukup mengirim SKU dan qty; harga dan total wajib dihitung di sisi server.',
    },
    {
      id: 'f13-q4',
      question:
        'Mengapa pada server Node.js sibuk kita disarankan memakai node:fs/promises dibanding readFileSync?',
      options: [
        'Karena readFileSync tidak mendukung pembacaan file teks JSON berformat UTF-8 di Windows',
        'Karena modul node:fs/promises otomatis menyimpan isi file ke cache ETag milik browser',
        'Karena fungsi readFileSync hanya tersedia pada lingkungan browser modern saja',
        'Karena readFileSync memblokir thread utama saat baca disk sehingga request lain antre',
      ],
      correctIndex: 3,
      explanation:
        'Node.js bersifat single-threaded event-driven; operasi sinkron readFileSync menahan seluruh event loop, sedangkan await readFile bersifat non-blocking.',
    },
    {
      id: 'f13-q5',
      question:
        'Saat membangun server memakai node:http tanpa Express, mengapa body POST tidak langsung berbentuk objek jadi?',
      options: [
        'Karena node:http otomatis mengonversi seluruh request POST menjadi parameter query di req.url',
        'Karena body mengalir sebagai chunk stream yang dikumpulkan dulu sebelum di-parse JSON',
        'Karena objek IncomingMessage hanya mengizinkan pembacaan header pada request method GET',
        'Karena standar HTTP/1.1 mewajibkan balasan status 304 dulu sebelum boleh membaca isi body',
      ],
      correctIndex: 1,
      explanation:
        'Di node:http, body tiba sedikit demi sedikit berupa chunk stream, sehingga harus digabung (misal dengan for await) lalu di-JSON.parse dalam try/catch.',
    },
    {
      id: 'f13-q6',
      question:
        'Pada endpoint GET /api/products/KPI-01?includeEmpty=true, di properti Express mana KPI-01 berada?',
      options: [
        'Di dalam req.body karena nilai kode produk selalu dikirim bersama muatan JSON utama',
        'Di dalam req.query karena setiap teks setelah tanda garis miring dianggap filter opsional',
        'Di dalam req.params.sku saat rute memakai pola /api/products/:sku',
        'Di dalam req.headers karena Express menaruh segmen dinamis sebagai header permintaan',
      ],
      correctIndex: 2,
      explanation:
        'Segmen dinamis :sku di jalur path dibaca lewat req.params.sku, sedangkan includeEmpty=true setelah tanda ? dibaca lewat req.query.',
    },
    {
      id: 'f13-q7',
      question:
        'Mengapa setelah mengirim res.status(404).json(...) di dalam blok if kita tetap perlu menulis return?',
      options: [
        'Agar handler berhenti dan tidak mengirim respons kedua yang memicu ERR_HTTP_HEADERS_SENT',
        'Agar array in-memory di server otomatis kembali ke isi awal empat produk SKU TokoKarsa',
        'Agar Express langsung melompati middleware logger dan menyimpan respons 404 ke cache publik',
        'Agar browser otomatis mengulang permintaan yang sama memakai metode HTTP PATCH secara aman',
      ],
      correctIndex: 0,
      explanation:
        'Satu request HTTP hanya boleh menerima satu balasan. Tanpa return, baris kode sukses di bawah if dapat ikut berjalan dan menyebabkan error headers sent.',
    },
    {
      id: 'f13-q8',
      question:
        'Apa akibatnya jika sebuah middleware Express tidak memanggil next() dan juga tidak mengirim respons?',
      options: [
        'Express otomatis membalas status 204 No Content setelah menunggu satu detik',
        'Request HTTP menggantung tanpa balasan hingga klien mengalami koneksi timeout',
        'Express langsung meneruskan permintaan ke Error Handler dengan status 405',
        'Node.js otomatis memulai ulang proses server untuk mengosongkan antrean koneksi',
      ],
      correctIndex: 1,
      explanation:
        'Setiap cabang eksekusi middleware harus ditutup dengan respons (res.json/send) atau diteruskan lewat next() agar request tidak macet.',
    },
    {
      id: 'f13-q9',
      question:
        'Mengapa Error Handler di Express wajib ditulis dengan tepat 4 parameter (err, _req, res, _next)?',
      options: [
        'Agar Express mencetak log warna hijau otomatis setiap kali error muncul di terminal Windows',
        'Agar TypeScript mengizinkan pemanggilan app.use pada bagian paling bawah file server',
        'Karena Express memeriksa fn.length === 4 untuk mengenalinya sebagai penangkap next(err)',
        'Karena modul node:http selalu mengisi nomor port server aktif pada argumen keempat',
      ],
      correctIndex: 2,
      explanation:
        'Jika hanya ada 3 parameter, Express memperlakukannya sebagai middleware biasa sehingga error dari next(err) tidak pernah masuk ke fungsi tersebut.',
    },
    {
      id: 'f13-q10',
      question:
        'Mengapa perintah curl -X POST -H "Content-Type: application/json" sering gagal di Windows PowerShell 5.1?',
      options: [
        'Karena PowerShell 5.1 memblokir seluruh koneksi HTTP ke localhost di port 4000',
        'Karena protokol HTTP/1.1 melarang pengiriman metode POST dari baris perintah',
        'Karena Express hanya menerima permintaan dari ekstensi Thunder Client VS Code',
        'Karena curl di PowerShell adalah alias Invoke-WebRequest, bukan curl.exe asli',
      ],
      correctIndex: 3,
      explanation:
        'Di Windows PowerShell 5.1, ketik curl.exe lengkap (lebih aman dengan --data-binary "@file.json"), atau gunakan Invoke-RestMethod maupun file .http.',
    },
  ],
};
