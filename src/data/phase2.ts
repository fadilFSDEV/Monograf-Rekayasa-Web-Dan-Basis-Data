import type { RawPhaseModule } from '../types';

export const PHASE_2: RawPhaseModule = {
  id: 2,
  blockId: 'C',
  layer: 'Lapisan 02 · Bahasa Pemrograman & Kontrak Tipe Statis',
  title: 'JavaScript Modern, Async & TypeScript',
  shortTitle: 'JS Modern, Async & TS',
  subtitle:
    'Membedah cara kerja mesin JavaScript dari dasar memori & closure, manipulasi array imutabel, Event Loop & Promise/async-await, hingga TypeScript mendalam agar bug tertangkap sebelum kode dijalankan.',
  estimatedMinutes: 165,
  posMilestone: 'Mesin Hitung Keranjang Imutabel & Kontrak Tipe TypeScript TokoKarsa (Zero `any`)',
  objectives: [
    'Memahami perbedaan nilai primitif vs referensi memori objek, block scope (const/let), dan cara kerja Closure.',
    'Menguasai sintaks ES6+ harian (arrow function, destructuring, spread/rest, optional chaining ?., nullish coalescing ??).',
    'Memanipulasi array dan objek secara imutabel memakai map, filter, reduce, find, some, dan sort tanpa merusak data asli.',
    'Menjelaskan Call Stack, Web API, Microtask Queue, async/await, guard response.ok pada fetch(), AbortController, dan TypeScript ketat (Interface, Union, Narrowing, Generics, Utility Types).',
  ],
  simulatorId: 'async-ts',
  simulatorTitle: 'Visualizer Event Loop & Pemeriksa Tipe TypeScript',
  simulatorSubtitle:
    'Telusuri eksekusi Call Stack, Web API, dan Microtask Queue langkah demi langkah saat checkout, lalu uji validasi kontrak TypeScript.',
  submodules: [
    {
      id: 'p2-m1',
      code: '2.1',
      title: 'Variabel (const/let), Memori Primitif vs Referensi, Scope & Closure',
      summary:
        'Memahami bagaimana nilai disimpan di RAM agar Anda mengerti mengapa mengubah satu objek bisa ikut mengubah variabel lain secara tidak sengaja.',
      estimatedMinutes: 25,
      paragraphs: [
        'Aturan variabel di JavaScript modern sangat tegas: selalu gunakan const secara bawaan, gunakan let HANYA bila variabel benar-benar akan diisi ulang (misal counter loop), dan JANGAN PERNAH memakai var karena var bocor keluar dari blok if/for (function-scoped) serta mengalami hoisting yang membingungkan.',
        'Konsep paling penting namun sering dilewati pemula adalah perbedaan Tipe Primitif (string, number, boolean, null, undefined) melawan Tipe Referensi (Object dan Array). Saat Anda menyalin angka (const b = a), nilai aslinya benar-benar digandakan. Namun saat Anda menyalin objek (const salinan = produkAsli), yang disalin hanyalah ALAMAT MEMORI (pointer)-nya saja! Jika Anda mengubah salinan.price = 0, maka produkAsli.price ikut menjadi 0. Inilah alasan mengapa kita menyalin objek lewat { ...produkAsli }.',
        'Sementara itu, Closure adalah mekanisme ketika sebuah fungsi "mengingat" variabel di lingkup luar tempat fungsi itu diciptakan, bahkan setelah fungsi luarnya selesai dieksekusi. Closure adalah pondasi utama di balik React Hooks, middleware Express, dan pembuatan fungsi pembuat diskon/pajak yang terenkapsulasi.',
      ],
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Referensi Memori, Spread Clone & Closure',
        language: 'typescript',
        caption: 'Klik tiap baris untuk memahami arti const pada objek serta mekanisme Closure.',
        lines: [
          {
            code: 'const kopi = { id: 1, name: "Arabika", price: 45000 };',
            syntaxFocus: 'const pada Tipe Referensi (Object)',
            explanation: 'const mengunci variabel kopi agar tidak bisa ditunjuk ke objek lain (kopi = ... dilarang), tetapi isi propertinya masih bisa termutasi jika tidak hati-hati.',
            whyUsed: 'Menjadi standar deklarasi agar identitas variabel stabil sepanjang fungsi.',
          },
          {
            code: 'const kopiPromo = { ...kopi, price: 39000 };',
            syntaxFocus: 'Object Spread (...) untuk Salinan Baru (Shallow Copy)',
            explanation: 'Tiga titik (...) membongkar semua properti kopi ke dalam objek baru di alamat memori baru, lalu menimpa properti price menjadi 39000.',
            whyUsed: 'kopi.price tetap aman di 45000; menghindari bug mutasi tak terduga pada state aplikasi.',
          },
          {
            code: 'function createTaxCalculator(rate: number) {',
            syntaxFocus: 'Fungsi Induk (Outer Scope)',
            explanation: 'Menerima parameter rate (misal 0.11 untuk PPN 11%) yang hidup di lingkup fungsi ini.',
            whyUsed: 'Memungkinkan pembuatan mesin hitung pajak khusus tanpa menaruh variabel global.',
          },
          {
            code: '  return (subtotal: number) => Math.round(subtotal * rate);',
            syntaxFocus: 'Closure (Fungsi Dalam Mengingat Variabel rate)',
            explanation: 'Mengembalikan arrow function baru yang tetap "mengingat" nilai rate meskipun createTaxCalculator sudah selesai dijalankan.',
            whyUsed: 'Pola Closure ini dipakai luas untuk factory middleware Express (misal requireRole("OWNER")) dan callback React.',
          },
          {
            code: 'const hitungPPN = createTaxCalculator(0.11);',
            syntaxFocus: 'Instansiasi Fungsi dari Closure',
            explanation: 'hitungPPN kini siap dipanggil berkali-kali (hitungPPN(100000) → 11000) dengan tarif 11% terkunci di dalamnya.',
            whyUsed: 'Kode lebih bersih, reusable, dan mudah diuji dengan berbagai tarif pajak.',
          },
        ],
      },
      exercises: [
        {
          id: 'p2-m1-ex1',
          title: 'Salin Objek Produk Tanpa Mengubah Harga Asli',
          instruction:
            'Di TokoKarsa POS, promo sementara tidak boleh merusak harga master produk. Ubah baris kopiPromo agar menyalin objek kopi memakai spread ({ ...kopi, ... }) dengan price menjadi 39000, lalu jalankan untuk memastikan harga asli tetap 45000.',
          difficulty: 1,
          starterCode: `const kopi = { name: "Arabika", price: 45000 };

// Ubah baris di bawah memakai spread agar kopi asli tidak ikut berubah
const kopiPromo = kopi;
kopiPromo.price = 39000;

console.log("Harga asli:", kopi.price);
console.log("Harga promo:", kopiPromo.price);`,
          expectedOutput: ['Harga asli: 45000', 'Harga promo: 39000'],
          hints: [
            'Saat menulis const kopiPromo = kopi, keduanya menunjuk alamat memori yang sama sehingga kopiPromo.price = 39000 ikut mengubah kopi.price.',
            'Buat objek baru dengan spread dan hapus baris mutasi: const kopiPromo = { ...kopi, price: 39000 };',
          ],
          solution: `const kopi = { name: "Arabika", price: 45000 };
const kopiPromo = { ...kopi, price: 39000 };

console.log("Harga asli:", kopi.price);
console.log("Harga promo:", kopiPromo.price);`,
        },
        {
          id: 'p2-m1-ex2',
          title: 'Buat Mesin Hitung PPN 11% Memakai Closure',
          instruction:
            'Lengkapi fungsi buatPenghitungPajak(tarif) agar mengembalikan fungsi baru yang menerima parameter subtotal dan mengembalikan Math.round(subtotal * tarif). Jalankan kode untuk mengecek hasil PPN 11% pada belanja Rp100.000 dan Rp250.000.',
          difficulty: 2,
          starterCode: `function buatPenghitungPajak(tarif) {
  // Kembalikan fungsi yang mengingat variabel tarif (closure)
  return function (subtotal) {
    return 0;
  };
}

const hitungPPN = buatPenghitungPajak(0.11);
console.log("PPN 100rb:", hitungPPN(100000));
console.log("PPN 250rb:", hitungPPN(250000));`,
          expectedOutput: ['PPN 100rb: 11000', 'PPN 250rb: 27500'],
          hints: [
            'Fungsi di dalam tetap bisa mengakses variabel tarif milik fungsi buatPenghitungPajak.',
            'Ganti return 0; menjadi return Math.round(subtotal * tarif);',
          ],
          solution: `function buatPenghitungPajak(tarif) {
  return function (subtotal) {
    return Math.round(subtotal * tarif);
  };
}

const hitungPPN = buatPenghitungPajak(0.11);
console.log("PPN 100rb:", hitungPPN(100000));
console.log("PPN 250rb:", hitungPPN(250000));`,
        },
      ],
    },
    {
      id: 'p2-m2',
      code: '2.2',
      title: 'Sintaks ES6+ Harian: Arrow Function, Destructuring, ?. & ??',
      summary:
        'Membongkar semua simbol modern (=>, { a, b }, ?., ??) yang akan Anda temui di hampir setiap baris kode React, Express, dan kode buatan AI.',
      estimatedMinutes: 25,
      paragraphs: [
        'Saat pemula pertama kali membuka proyek React atau Node.js modern, kode sering tampak "penuh simbol aneh" seperti `const { name, price = 0 } = product`, `user?.profile?.role ?? "KASIR"`, atau `(a, b) => a + b`. Memahami makna presisi setiap operator ini langsung menaikkan kecepatan membaca kode Anda berkali-kali lipat.',
        'Destructuring adalah cara singkat mengekstrak properti objek atau elemen array langsung menjadi variabel terpisah sekaligus bisa memberi nilai default. Optional Chaining (`?.`) membaca properti bersarang dengan aman—jika di tengah jalan ada nilai null atau undefined, ekspresi berhenti dengan lembut menghasilkan undefined bukannya meledakkan aplikasi dengan TypeError: Cannot read properties of undefined.',
        'Nullish Coalescing (`??`) jauh lebih aman daripada operator OR lama (`||`) untuk angka! Mengapa? Karena `0 || 1000` menghasilkan `1000` (sebab angka 0 dianggap falsy!), sehingga diskon 0% bisa keliru tertimpa nilai default! Sebaliknya, `0 ?? 1000` tetap menghasilkan `0` karena `??` HANYA memakai nilai kanan jika sisi kiri benar-benar `null` atau `undefined`.',
      ],
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Destructuring, ?. dan ?? pada Data POS',
        language: 'typescript',
        caption: 'Pahami perbedaan krusial antara ?? dan || serta cara membaca sintaks destructuring.',
        lines: [
          {
            code: 'const { name, price, discount = 0 } = product;',
            syntaxFocus: 'Object Destructuring + Default Value (= 0)',
            explanation: 'Mengambil product.name, product.price, dan product.discount menjadi 3 variabel lokal; jika product.discount bernilai undefined, otomatis diisi 0.',
            whyUsed: 'Menghilangkan pengulangan product.name, product.price yang panjang dan dipakai di hampir setiap parameter komponen React.',
          },
          {
            code: 'const cashierRole = req.user?.role ?? "GUEST";',
            syntaxFocus: 'Optional Chaining (?.) + Nullish Coalescing (??)',
            explanation: 'Jika req.user ada, baca .role; jika req.user kosong, jangan crash (hasilkan undefined), lalu ?? mengganti undefined/null menjadi "GUEST".',
            whyUsed: 'Melindungi aplikasi dari runtime crash saat data opsional dari API belum tersedia.',
          },
          {
            code: 'const stock = product.stock ?? 0; // JANGAN pakai product.stock || 10',
            syntaxFocus: 'Keamanan ?? untuk Nilai Angka 0',
            explanation: 'Jika stok barang adalah 0, ekspresi ?? tetap mengembalikan 0 (benar!), sedangkan || akan keliru menganggap 0 sebagai kosong.',
            whyUsed: 'Mencegah bug finansial dan inventaris ketika harga, diskon, atau stok bernilai 0.',
          },
          {
            code: 'const formatRupiah = (amount: number) => `Rp ${amount.toLocaleString("id-ID")}`;',
            syntaxFocus: 'Arrow Function (=>) + Implicit Return + Template Literal (`...`)',
            explanation: 'Arrow function tanpa kurung kurawal otomatis mengembalikan hasil ekspresi. Backtick (`) memungkinkan penyisipan ekspresi JS via ${...}.',
            whyUsed: 'Ringkas untuk fungsi utilitas murni dan callback di dalam .map()/.filter().',
          },
        ],
      },
    },
    {
      id: 'p2-m3',
      code: '2.3',
      title: 'Transformasi Data Imutabel: map, filter, reduce, find & sort Aman',
      summary:
        'Menguasai 5 metode array yang membentuk 80% logika bisnis aplikasi web modern tanpa merusak array asli.',
      estimatedMinutes: 30,
      paragraphs: [
        'Di aplikasi web modern (khususnya React), Anda hampir tidak pernah menulis loop `for (let i = 0; ...)` dengan `array.push()` untuk mengolah daftar produk atau keranjang. Sebagai gantinya, kita memakai metode deklaratif yang menghasilkan ARRAY BARU (imutabel): `.map()` untuk mengubah setiap elemen menjadi bentuk baru (panjang array tetap sama), `.filter()` untuk menyaring elemen yang lolos syarat (panjang bisa berkurang), dan `.reduce()` untuk meringkas seluruh array menjadi satu nilai akhir (misal total belanja).',
        'Ada dua jebakan klasik JavaScript pada metode array yang harus Anda hafal luar kepala: Pertama, `.reduce()` WAJIB diberi nilai awal (initialValue, misal `, 0`) di argumen kedua—jika tidak, memanggil `.reduce()` pada keranjang kosong `[]` akan langsung meledak TypeError! Kedua, `.sort()` secara bawaan MEMUTASI array asli DAN mengurutkan angka secara alfabetis (`[10, 2, 100].sort()` menjadi `[10, 100, 2]`!). Selalu salin dulu lalu beri komparator angka: `[...items].sort((a, b) => a.price - b.price)`.',
      ],
      table: {
        caption: 'Tabel 2.1 — Matriks Metode Array Modern & Efek Mutasinya',
        headers: ['Metode', 'Hasil Kembalian', 'Memutasi Array Asli?', 'Contoh Penggunaan di TokoKarsa POS'],
        rows: [
          ['.map(fn)', 'Array baru (panjang sama)', 'Tidak (Aman)', 'Menambah qty +1 pada item tertentu atau merender <li> di React.'],
          ['.filter(fn)', 'Array baru (elemen lolos syarat)', 'Tidak (Aman)', 'Menghapus item dari keranjang atau mencari produk berdasarkan nama.'],
          ['.reduce(fn, init)', 'Satu nilai (angka/objek)', 'Tidak (Aman)', 'Menghitung total harga & total jumlah barang di keranjang.'],
          ['.find(fn) / .some(fn)', '1 elemen / boolean', 'Tidak (Aman)', 'Mengecek apakah produk sudah ada di keranjang sebelum menambah.'],
          ['[...arr].sort(cmp)', 'Array terurut baru', 'Aman karena [...arr]', 'Mengurutkan productId ASC sebelum SQL FOR UPDATE (anti deadlock).'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Mesin Keranjang Imutabel TokoKarsa',
        language: 'typescript',
        caption: 'Pelajari bagaimana map, filter, reduce, dan ternary operator bekerja bersama tanpa satu pun mutasi.',
        lines: [
          {
            code: 'const exists = cart.some((item) => item.productId === product.id);',
            syntaxFocus: 'Array.prototype.some() & Strict Equality (===)',
            explanation: '.some() mengembalikan true segera setelah menemukan minimal 1 item yang cocok (berhenti dini). === memeriksa nilai DAN tipe data (jangan pernah pakai ==).',
            whyUsed: 'Cepat dan ekspresif untuk mengecek keberadaan item sebelum menentukan apakah harus menambah baris baru atau menaikkan qty.',
          },
          {
            code: 'const updated = cart.map((item) => item.productId === product.id ? { ...item, qty: item.qty + 1 } : item);',
            syntaxFocus: '.map() + Ternary (? :) + Object Spread',
            explanation: 'Menghasilkan array baru: hanya item yang ID-nya cocok dibuatkan objek baru dengan qty + 1, item lainnya dipertahankan referensi aslinya.',
            whyUsed: 'Pola baku pembaruan item di React state karena referensi array berubah sehingga UI langsung merender ulang.',
          },
          {
            code: 'const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);',
            syntaxFocus: '.reduce(accumulator, currentItem) + Initial Value 0',
            explanation: 'acc (accumulator) mulai dari 0; pada tiap item, hasil price * qty ditambahkan ke acc hingga akhir array.',
            whyUsed: 'Satu ekspresi bersih tanpa variabel let total = 0 yang bisa termutasi di luar kendali.',
          },
          {
            code: 'const sorted = [...cart].sort((a, b) => a.productId - b.productId);',
            syntaxFocus: 'Spread Copy [...cart] + Komparator Numerik (a - b)',
            explanation: '[...cart] membuat salinan array agar cart asli tidak rusak; a - b menghasilkan negatif jika a < b sehingga terurut menaik secara numerik.',
            whyUsed: 'Menghindari bug fatal JavaScript yang mengurutkan angka seperti huruf ("10" sebelum "2").',
          },
        ],
      },
    },
    {
      id: 'p2-m4',
      code: '2.4',
      title: 'Event Loop, Call Stack, Web API, Promise & Microtask Queue',
      summary:
        'Memahami bagaimana JavaScript yang hanya memiliki 1 utas (single-threaded) mampu menunggu jaringan dan database tanpa membuat seluruh browser membeku.',
      estimatedMinutes: 30,
      paragraphs: [
        'JavaScript di browser hanya punya SATU utas eksekusi utama (Single-Threaded) yang disebut Call Stack. Jika Anda menjalankan perhitungan berat 5 detik di Call Stack, tombol kasir tidak bisa diklik, teks tidak bisa diketik, dan browser akan menampilkan peringatan "Page Unresponsive".',
        'Agar panggilan jaringan (fetch ke backend) atau timer (setTimeout) tidak membekukan layar, browser menyediakan lingkungan pendukung bernama Web API (berjalan di luar Call Stack). Saat kode memanggil fetch("/api/orders"), tugas jaringan dilempar ke Web API dan langsung mengembalikan sebuah objek janji bernama Promise (berstatus pending). Call Stack bebas melanjutkan pekerjaan lain dan melukis animasi loading.',
        'Begitu server selesai membalas, hasil Promise (fulfilled atau rejected) tidak langsung memotong jalan Call Stack yang sedang sibuk, melainkan masuk antrean prioritas tinggi bernama Microtask Queue. Begitu Call Stack kosong, Event Loop selalu menguras seluruh Microtask Queue (Promise/.then/kelanjutan await) LEBIH DULU sebelum menyentuh Macrotask Queue (setTimeout/event klik). Memahami urutan ini membuat Anda kebal terhadap bug waktu (timing bug).',
      ],
      analogy:
        'Event Loop seperti satu barista tunggal di kedai kopi (Call Stack). Saat pesanan kopi butuh mesin espresso 2 menit (Web API), barista tidak melamun di depan mesin—ia memberi struk antrean (Promise) lalu meladeni pembeli roti dulu. Begitu mesin berbunyi "ding!" (Microtask Queue), barista langsung menyelesaikan kopi tersebut segera setelah tangannya kosong.',
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Prioritas Eksekusi Event Loop',
        language: 'javascript',
        caption: 'Pahami kenapa baris ke-4 tercetak lebih dulu daripada baris ke-3 dan baris ke-2.',
        lines: [
          {
            code: 'console.log("1. Sinkron Awal");',
            syntaxFocus: 'Eksekusi Sinkron di Call Stack',
            explanation: 'Langsung masuk Call Stack, mencetak teks ke konsol, lalu keluar dari stack. (Urutan cetak #1).',
            whyUsed: 'Menunjukkan semua baris sinkron selalu dijalankan tuntas lebih dulu tanpa disela.',
          },
          {
            code: 'setTimeout(() => console.log("2. Macrotask Timer"), 0);',
            syntaxFocus: 'setTimeout → Macrotask Queue (Meski Delay 0ms)',
            explanation: 'Meski waktunya 0ms, callback diserahkan ke Web API lalu masuk Macrotask Queue—antrean prioritas lebih rendah daripada Microtask.',
            whyUsed: 'Membuktikan 0ms bukan berarti "sekarang juga", melainkan "setelah Call Stack dan seluruh Microtask kosong".',
          },
          {
            code: 'Promise.resolve().then(() => console.log("3. Microtask Promise"));',
            syntaxFocus: 'Promise.then → Microtask Queue (Prioritas Tinggi)',
            explanation: 'Callback .then() masuk Microtask Queue yang selalu dikuras habis oleh Event Loop tepat sebelum Macrotask pertama dijalankan.',
            whyUsed: 'Inilah antrean yang sama persis digunakan oleh kata kunci await di fungsi async modern.',
          },
          {
            code: 'console.log("4. Sinkron Akhir");',
            syntaxFocus: 'Akhir Call Stack → Memicu Event Loop',
            explanation: 'Tercetak urutan #2 ("1" → "4" → "3" → "2"). Begitu baris ini selesai, Call Stack kosong dan Event Loop mengangkat #3 lalu #2.',
            whyUsed: 'Memahami alur ini menjawab pertanyaan klasik mengapa state yang diset di dalam fetch() belum terisi di baris tepat setelah pemanggilan fungsi async.',
          },
        ],
      },
      includeSimulator: true,
    },
    {
      id: 'p2-m5',
      code: '2.5',
      title: 'async/await, fetch() API, Guard res.ok, try/catch/finally & AbortController',
      summary:
        'Menulis kode komunikasi jaringan standar produksi yang kebal terhadap error HTTP 4xx/5xx, putus koneksi, dan race condition.',
      estimatedMinutes: 30,
      paragraphs: [
        'Menulis rantai `.then().then().catch()` panjang membuat alur bisnis sulit dibaca. `async/await` adalah gula sintaksis modern di atas Promise yang memungkinkan Anda menulis kode asinkron dengan urutan membaca dari atas ke bawah layaknya kode biasa. Setiap fungsi berawalan `async` SELALU mengembalikan sebuah `Promise`. Kata kunci `await` menjeda eksekusi fungsi tersebut (tanpa membekukan browser!) sampai Promise selesai.',
        'Jebakan terbesar `fetch()` yang wajib Anda ingat seumur hidup: `fetch()` TIDAK masuk ke blok `catch` ketika server membalas status 400, 401, 404, atau 500! Bagi `fetch()`, selama paket HTTP berhasil pulang dari server, ia dianggap sukses (resolve) dengan properti `response.ok === false`. Karena itu, guard `if (!response.ok)` adalah kode wajib di setiap panggilan `fetch()`.',
        'Selain itu, bungkus pemanggilan `await` di dalam `try / catch / finally`. Blok `finally` selalu dieksekusi baik transaksi berhasil maupun gagal—inilah tempat paling tepat untuk mematikan spinner loading (`setIsSubmitting(false)`) agar tombol Bayar tidak terkunci selamanya saat terjadi error jaringan.',
      ],
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Fungsi Checkout fetch() Produksi',
        language: 'typescript',
        caption: 'Klik setiap baris untuk melihat peran async, await, AbortController, res.ok, dan finally.',
        lines: [
          {
            code: 'async function postOrder(payload: OrderPayload, signal?: AbortSignal): Promise<Receipt> {',
            syntaxFocus: 'async Function + Parameter AbortSignal + Return Promise<T>',
            explanation: 'async mengizinkan pemakaian await di dalam tubuh fungsi. Parameter signal opsional memungkinkan pemanggil membatalkan request yang menggantung.',
            whyUsed: 'Kontrak fungsi jaringan yang siap dibatalkan (cancellable) dan bertipe kembalian jelas.',
          },
          {
            code: '  const res = await fetch("/api/orders", {',
            syntaxFocus: 'await fetch(url, options)',
            explanation: 'Mengirim HTTP request ke server dan menunggu hingga Header respons kembali dari backend.',
            whyUsed: 'Non-blocking: layar kasir tetap mulus selama menunggu respons jaringan.',
          },
          {
            code: '    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), signal,',
            syntaxFocus: 'Konfigurasi POST + JSON.stringify()',
            explanation: 'HTTP body harus berupa teks string (JSON.stringify mengubah objek JS ke string JSON). signal menghubungkan request ini ke AbortController.',
            whyUsed: 'Kesalahan umum pemula: lupa JSON.stringify atau lupa header Content-Type sehingga backend menerima body kosong.',
          },
          {
            code: '  if (!res.ok) {',
            syntaxFocus: 'Guard Wajib res.ok (Status 200–299)',
            explanation: 'res.ok bernilai true HANYA jika status HTTP berada di rentang 200–299. Untuk 400/401/409/500 nilainya false.',
            whyUsed: 'Mencegah aplikasi memperlakukan pesan error 409 Stok Habis sebagai transaksi sukses!',
          },
          {
            code: '    const errData = await res.json().catch(() => ({ error: "Kesalahan server" }));',
            syntaxFocus: 'Fallback .catch() saat Parse JSON Error',
            explanation: 'Jika server 502/504 membalas halaman HTML (bukan JSON), res.json() akan throw; .catch() mencegah error parsing menutupi status error asli.',
            whyUsed: 'Teknik ketahanan (resilience) standar produksi agar pesan error tetap informatif.',
          },
          {
            code: '    throw new Error(errData.error ?? `HTTP ${res.status}`);',
            syntaxFocus: 'Melempar Error Terkontrol ke Blok catch Pemanggil',
            explanation: 'Menghentikan fungsi dan melempar objek Error asli berisi pesan server agar UI bisa menampilkannya ke kasir.',
            whyUsed: 'Menyatukan jalur error jaringan dan error HTTP dalam satu mekanisme penanganan error.',
          },
          {
            code: '  return (await res.json()) as Receipt;',
            syntaxFocus: 'Await Kedua untuk Membaca Stream Body JSON',
            explanation: 'Membaca tubuh respons jaringan juga asinkron, sehingga butuh await kedua sebelum mengembalikan objek Receipt.',
            whyUsed: 'Jika lupa await di depan res.json() di dalam try/catch, error parsing body tidak akan tertangkap oleh catch lokal.',
          },
        ],
      },
    },
    {
      id: 'p2-m6',
      code: '2.6',
      title: 'TypeScript Mendalam: Interface, Union, Narrowing, Generics & Utility Types',
      summary:
        'Menjadikan TypeScript sebagai pagar pengaman terkuat Anda untuk mengendalikan proyek besar dan langsung menolak kode halusinasi AI sebelum dijalankan.',
      estimatedMinutes: 30,
      paragraphs: [
        'Di proyek besar atau saat berkolaborasi dengan AI, TypeScript adalah penyelamat waktu terbesar. TypeScript adalah superset JavaScript yang menambahkan pemeriksaan tipe statis saat kode ditulis dan dikompilasi (compile-time). Begitu dikompilasi ke JavaScript untuk browser, seluruh anotasi tipe dihapus (zero runtime overhead). Artinya: TypeScript melindungi seluruh kode internal Anda, tetapi data mentah dari luar (input user / JSON API) tetap wajib divalidasi saat runtime!',
        'Lima fitur TypeScript yang wajib dikuasai engineer full-stack: (1) Interface & Type untuk mengunci bentuk entitas bisnis (`Product`, `CartItem`); (2) Literal Union (`"CASH" | "QRIS" | "DEBIT"`) untuk membasmi typo string; (3) Discriminated Union + Type Narrowing agar cabang sukses & error wajib dicek sebelum mengakses data; (4) Generics (`ApiResponse<T>`) agar satu kontrak pembungkus dapat dipakai ulang untuk berbagai tipe data tanpa kehilangan type-safety; dan (5) Utility Types bawaan (`Pick`, `Omit`, `Partial`, `Record`) untuk menurunkan tipe DTO baru (misal `Omit<Product, "id">` saat membuat produk baru) tanpa duplikasi.',
        'Aturan keras industri: LARANG tipe `: any`! Setiap kali AI menulis `: any` untuk membungkam error merah, ia sebenarnya mematikan sabuk pengaman TypeScript. Gunakan tipe eksplisit atau `unknown` (yang memaksa Anda memeriksa `typeof` / `instanceof` terlebih dahulu sebelum menggunakannya).',
      ],
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Kontrak TypeScript Produksi (Generics, Union & Utility Types)',
        language: 'typescript',
        caption: 'Pelajari makna <T>, Omit<>, Discriminated Union, dan Type Narrowing.',
        lines: [
          {
            code: 'export type PaymentMethod = "CASH" | "QRIS" | "DEBIT";',
            syntaxFocus: 'String Literal Union Type (|)',
            explanation: 'Membatasi nilai yang sah hanya pada tepat 3 string tersebut; menulis "cash" huruf kecil langsung error saat kompilasi.',
            whyUsed: 'Menyelaraskan kontrak frontend dengan constraint CHECK di tabel PostgreSQL.',
          },
          {
            code: 'export interface Product { id: number; sku: string; name: string; price: number; stock: number; }',
            syntaxFocus: 'Interface Entitas Domain',
            explanation: 'Mendefinisikan bentuk baku satu baris produk di seluruh aplikasi.',
            whyUsed: 'Satu sumber kebenaran tipe data; autocomplete editor otomatis membantu dan mencegah salah ketik nama properti.',
          },
          {
            code: 'export type CreateProductInput = Omit<Product, "id">;',
            syntaxFocus: 'Utility Type Omit<T, Keys>',
            explanation: 'Menurunkan tipe baru dari Product namun membuang kolom "id" (karena id dibuat otomatis oleh PostgreSQL SERIAL).',
            whyUsed: 'Menghindari duplikasi deklarasi interface sehingga jika kolom baru ditambah ke Product, form create otomatis ikut tahu.',
          },
          {
            code: 'export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string };',
            syntaxFocus: 'Generics <T> + Discriminated Union',
            explanation: '<T> adalah "parameter tipe" yang diisi saat dipakai (misal ApiResult<Product[]>). Properti ok menjadi pembeda tegas antara cabang sukses dan gagal.',
            whyUsed: 'Memaksa programmer mengecek if (res.ok) terlebih dahulu; mustahil tidak sengaja membaca res.data saat gagal.',
          },
          {
            code: 'function handleResult(res: ApiResult<Product[]>) { if (res.ok) return res.data.length; return 0; }',
            syntaxFocus: 'Control-Flow Type Narrowing',
            explanation: 'Di dalam blok if (res.ok), TypeScript secara otomatis mempersempit tipe res menjadi { ok: true; data: Product[] }.',
            whyUsed: 'Menghapus kebutuhan type casting berbahaya (as any) dan menjamin keamanan null/undefined.',
          },
        ],
      },
      pitfalls: [
        {
          title: 'Bug pembulatan floating-point (0.1 + 0.2 === 0.30000000000000004)',
          mistake: 'Menyimpan dan mengalikan uang dalam pecahan desimal tanpa pembulatan integer eksplisit.',
          industryFix: 'Simpan uang dalam bilangan bulat satuan terkecil (Rupiah integer utuh) dan bungkus kalkulasi persentase pajak/diskon dengan Math.round().',
        },
        {
          title: 'Mengira TypeScript memvalidasi JSON yang masuk dari user/API',
          mistake: 'Menulis `const body = req.body as OrderPayload;` lalu menganggap body.qty pasti angka positif di runtime.',
          industryFix: 'TypeScript hilang saat menjadi JS! Gunakan validasi runtime nyata (guard manual atau Zod) di perbatasan API.',
        },
      ],
    },
  ],
  challenge: {
    title: 'Lengkapi Mesin Hitung Keranjang & Pemanggil API Aman',
    fileName: 'posEngine.ts',
    language: 'typescript',
    context:
      'Isi bagian kosong pada kontrak TypeScript, kalkulasi reduce imutabel, dan penanganan error HTTP pada fungsi checkout asinkron.',
    lines: [
      { lineNumber: 1, parts: [{ type: 'text', value: 'export type PaymentMethod = ' }, { type: 'blank', blankId: 'b1' }, { type: 'text', value: ';' }] },
      { lineNumber: 2, parts: [{ type: 'text', value: 'export interface CartItem { productId: number; price: number; qty: number; }' }] },
      { lineNumber: 3, parts: [{ type: 'text', value: '' }] },
      { lineNumber: 4, parts: [{ type: 'text', value: 'export function calculateTotal(items: CartItem[], taxRate = 0.11): number {' }] },
      { lineNumber: 5, parts: [{ type: 'text', value: '  const subtotal = items.' }, { type: 'blank', blankId: 'b2' }, { type: 'text', value: '((sum, item) => sum + item.price * item.qty, 0);' }] },
      { lineNumber: 6, parts: [{ type: 'text', value: '  return Math.round(subtotal * (1 + taxRate));' }] },
      { lineNumber: 7, parts: [{ type: 'text', value: '}' }] },
      { lineNumber: 8, parts: [{ type: 'text', value: '' }] },
      { lineNumber: 9, parts: [{ type: 'text', value: 'export ' }, { type: 'blank', blankId: 'b3' }, { type: 'text', value: ' function postOrder(items: CartItem[], method: PaymentMethod) {' }] },
      { lineNumber: 10, parts: [{ type: 'text', value: '  const res = ' }, { type: 'blank', blankId: 'b4' }, { type: 'text', value: ' fetch("/api/orders", {' }] },
      { lineNumber: 11, parts: [{ type: 'text', value: '    method: "POST",' }] },
      { lineNumber: 12, parts: [{ type: 'text', value: '    headers: { "Content-Type": "application/json" },' }] },
      { lineNumber: 13, parts: [{ type: 'text', value: '    body: JSON.' }, { type: 'blank', blankId: 'b5' }, { type: 'text', value: '({ items, paymentMethod: method }),' }] },
      { lineNumber: 14, parts: [{ type: 'text', value: '  });' }] },
      { lineNumber: 15, parts: [{ type: 'text', value: '  if (!res.' }, { type: 'blank', blankId: 'b6' }, { type: 'text', value: ') throw new Error(`HTTP ${res.status}`);' }] },
      { lineNumber: 16, parts: [{ type: 'text', value: '  return res.json();' }] },
      { lineNumber: 17, parts: [{ type: 'text', value: '}' }] },
    ],
    blanks: {
      b1: { id: 'b1', placeholder: 'union literal', acceptedAnswers: ['"CASH" | "QRIS" | "DEBIT"', "'CASH' | 'QRIS' | 'DEBIT'", '"CASH"|"QRIS"|"DEBIT"'], hint: 'Gabungan 3 literal: "CASH" | "QRIS" | "DEBIT".', widthCh: 26 },
      b2: { id: 'b2', placeholder: 'metode array', acceptedAnswers: ['reduce'], hint: 'Metode array untuk mengakumulasi total menjadi 1 angka.', widthCh: 8 },
      b3: { id: 'b3', placeholder: 'keyword', acceptedAnswers: ['async'], hint: 'Kata kunci fungsi asinkron sebelum function.', widthCh: 7 },
      b4: { id: 'b4', placeholder: 'keyword', acceptedAnswers: ['await'], hint: 'Menunggu Promise fetch() selesai.', widthCh: 7 },
      b5: { id: 'b5', placeholder: 'serialisasi', acceptedAnswers: ['stringify'], hint: 'Mengubah objek JS ke string JSON.', widthCh: 11 },
      b6: { id: 'b6', placeholder: 'properti', acceptedAnswers: ['ok'], hint: 'Boolean true hanya untuk status HTTP 200-299.', widthCh: 5 },
    },
    expectedOutput: [
      '[TSC] 0 type errors pada PaymentMethod, CartItem, dan postOrder()',
      '[CALC] Subtotal Rp 90.000 + PPN 11% = Rp 99.900 (Integer aman)',
      '[FETCH] Guard if (!res.ok) aktif untuk menangkap status 4xx/5xx.',
    ],
  },
  scratchMission: {
    title: 'Bangun Modul Mesin Keranjang & Checkout TypeScript dari Nol',
    milestoneName: 'Milestone 02 · Domain Logic & Tipe POS (Zero `any`)',
    scenario:
      'Ikuti 4 langkah panduan terarah untuk menulis sendiri modul logika bisnis murni TokoKarsa POS memakai TypeScript ketat tanpa satu pun tipe any.',
    fileName: 'src/domain/posCart.ts',
    requirements: [
      'Definisikan interface Product, CartItem, dan union type PaymentMethod ("CASH" | "QRIS" | "DEBIT").',
      'Buat fungsi imutabel addCartItem(cart, product) menggunakan .map() dan spread operator [...] tanpa .push().',
      'Buat fungsi calculateSummary(cart, discountPercent) menggunakan .reduce() dan Math.round() untuk subtotal, diskon, pajak 11%, dan grandTotal.',
      'Buat fungsi async submitOrder(cart, method) memakai fetch() POST, pemeriksaan response.ok, dan try/catch.',
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Deklarasikan Kontrak Tipe Domain POS',
        instruction: 'Buat union literal PaymentMethod ("CASH" | "QRIS" | "DEBIT") serta interface Product dan CartItem.',
        whyItMatters: 'Kontrak tipe mengunci struktur data yang akan dipakai bersama oleh seluruh komponen React dan fungsi utilitas.',
        syntaxTip: 'export type PaymentMethod = "CASH" | "QRIS" | "DEBIT"; export interface Product { id: number; name: string; price: number; stock: number; }',
        ruleIds: ['r1', 'r2'],
      },
      {
        stepNumber: 2,
        title: 'Tulis Fungsi Imutabel addCartItem()',
        instruction: 'Cek apakah product.id sudah ada di cart. Jika ada, kembalikan cart.map(...) dengan objek baru { ...item, qty: item.qty + 1 }. Jika belum, kembalikan [...cart, itemBaru].',
        whyItMatters: 'Imutabilitas memastikan React selalu mendeteksi perubahan keranjang tanpa bug referensi memori.',
        syntaxTip: 'return cart.map((i) => i.productId === product.id ? { ...i, qty: i.qty + 1 } : i);',
        ruleIds: ['r3'],
      },
      {
        stepNumber: 3,
        title: 'Hitung Ringkasan Harga dengan .reduce() & Math.round()',
        instruction: 'Gunakan cart.reduce((acc, item) => acc + item.price * item.qty, 0) untuk subtotal, lalu hitung diskon & PPN 11% dengan pembulatan Math.round().',
        whyItMatters: 'Nilai awal 0 mencegah crash pada keranjang kosong dan Math.round() mencegah bug koma desimal float.',
        syntaxTip: 'const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0); const tax = Math.round(taxable * 0.11);',
        ruleIds: ['r4'],
      },
      {
        stepNumber: 4,
        title: 'Tulis Pemanggil API async submitOrder()',
        instruction: 'Gunakan try/catch, await fetch("/api/orders", { method: "POST", ... }), periksa if (!response.ok) throw new Error(...), lalu return await response.json().',
        whyItMatters: 'Menjamin status 400/409/500 dari server tertangkap dengan benar dan tidak dianggap transaksi sukses.',
        syntaxTip: 'const response = await fetch("/api/orders", { method: "POST", body: JSON.stringify(...) }); if (!response.ok) throw new Error(...);',
        ruleIds: ['r5', 'r6'],
      },
    ],
    starterCode: `// Milestone 02: Mesin Keranjang & Checkout TokoKarsa POS (TypeScript)
// Ikuti Langkah 1 sampai 4 pada panel panduan di sebelah kiri.
`,
    solutionCode: `export type PaymentMethod = 'CASH' | 'QRIS' | 'DEBIT';

export interface Product {
  id: number;
  sku: string;
  name: string;
  price: number;
  stock: number;
}

export interface CartItem {
  productId: number;
  name: string;
  price: number;
  qty: number;
}

export interface CartSummary {
  subtotal: number;
  discount: number;
  tax: number;
  grandTotal: number;
}

export function addCartItem(cart: CartItem[], product: Product): CartItem[] {
  const existing = cart.find((item) => item.productId === product.id);
  if (existing) {
    return cart.map((item) =>
      item.productId === product.id
        ? { ...item, qty: Math.min(item.qty + 1, product.stock) }
        : item
    );
  }
  return [...cart, { productId: product.id, name: product.name, price: product.price, qty: 1 }];
}

export function calculateSummary(cart: CartItem[], discountPercent = 0): CartSummary {
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const discount = Math.round(subtotal * (discountPercent / 100));
  const taxable = Math.max(0, subtotal - discount);
  const tax = Math.round(taxable * 0.11);
  return { subtotal, discount, tax, grandTotal: taxable + tax };
}

export async function submitOrder(cart: CartItem[], paymentMethod: PaymentMethod) {
  try {
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: cart.map((item) => ({ productId: item.productId, qty: item.qty })),
        paymentMethod,
      }),
    });

    if (!response.ok) {
      throw new Error(\`Gagal membuat pesanan (HTTP \${response.status})\`);
    }

    return await response.json();
  } catch (error) {
    throw error instanceof Error ? error : new Error('Kesalahan jaringan tidak dikenal');
  }
}`,
    rules: [
      { id: 'r1', label: 'Mendefinisikan interface Product dan CartItem', anyPatterns: ['interface Product', 'type Product'] },
      { id: 'r2', label: 'Menggunakan union type PaymentMethod', anyPatterns: ['PaymentMethod', '"CASH"', "'CASH'"] },
      { id: 'r3', label: 'Update keranjang imutabel dengan .map() dan spread (...)', anyPatterns: ['.map(', '...'] },
      { id: 'r4', label: 'Menghitung total dengan .reduce() dan Math.round()', anyPatterns: ['.reduce(', 'Math.round'] },
      { id: 'r5', label: 'Fungsi async/await dengan fetch() POST', anyPatterns: ['async ', 'await fetch'] },
      { id: 'r6', label: 'Memeriksa response.ok dan penanganan try/catch', anyPatterns: ['.ok', 'try', 'catch'] },
    ],
    expectedOutput: [
      '[TYPECHECK] Kontrak Product, CartItem, dan PaymentMethod valid tanpa any',
      '[UNIT] addCartItem() menjaga imutabilitas array | calculateSummary() akurat hingga rupiah',
      '[MILESTONE 02] Domain engine TokoKarsa POS siap diintegrasikan ke komponen React.',
    ],
  },
  quiz: [
    {
      id: 'p2-q1',
      question: 'Urutan output console.log manakah yang benar untuk potongan kode Event Loop berikut?',
      codeSnippet: `console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");`,
      options: ['1, 2, 3, 4', '1, 4, 2, 3', '1, 4, 3, 2', '1, 3, 4, 2'],
      correctIndex: 2,
      explanation:
        'Kode sinkron ("1", "4") selesai dulu di Call Stack, lalu Microtask Queue (Promise -> "3") selalu dieksekusi sebelum Macrotask Queue (setTimeout -> "2").',
    },
    {
      id: 'p2-q2',
      question: 'Apa hasil dari `const stok = 0; console.log(stok || 10, stok ?? 10);`?',
      options: ['0, 0', '10, 10', '10, 0', '0, 10'],
      correctIndex: 2,
      explanation:
        'Operator || menganggap 0 falsy sehingga menimpanya menjadi 10. Operator ?? (Nullish Coalescing) hanya mengganti null/undefined sehingga 0 tetap utuh!',
    },
    {
      id: 'p2-q3',
      question: 'Apa yang terjadi jika Anda menulis `const b = a; b.price = 1000;` ketika `a` adalah objek `{ price: 50000 }`?',
      options: [
        'Hanya b.price yang berubah, a.price tetap 50000',
        'a.price ikut berubah menjadi 1000 karena objek disalin berdasarkan referensi alamat memori',
        'JavaScript melempar SyntaxError',
        'a menjadi undefined',
      ],
      correctIndex: 1,
      explanation:
        'Objek dan Array adalah tipe referensi. Untuk membuat salinan independen, gunakan spread `{ ...a }` atau `structuredClone(a)`.',
    },
    {
      id: 'p2-q4',
      question: 'Server membalas status 409 Conflict saat memanggil `await fetch("/api/orders")`. Apa yang terjadi?',
      options: [
        'fetch() otomatis masuk ke blok catch',
        'fetch() tetap resolve dengan response.ok === false, sehingga wajib dicek secara manual',
        'Browser otomatis mengirim ulang 3 kali',
        'Promise menggantung selamanya',
      ],
      correctIndex: 1,
      explanation:
        'fetch() hanya reject pada kegagalan jaringan (offline/DNS/CORS). Status 4xx/5xx tetap resolve dengan response.ok === false.',
    },
    {
      id: 'p2-q5',
      question: 'Apa hasil dari `[10, 2, 100].sort()` di JavaScript tanpa fungsi komparator?',
      options: ['[2, 10, 100]', '[10, 100, 2]', '[100, 10, 2]', 'Error karena angka tidak bisa disortir'],
      correctIndex: 1,
      explanation:
        'Tanpa komparator `(a, b) => a - b`, Array.prototype.sort() mengubah angka menjadi string dan mengurutkannya secara alfabet ("10" < "100" < "2") serta memutasi array asli!',
    },
    {
      id: 'p2-q6',
      question: 'Kapan pemeriksaan tipe TypeScript bekerja, dan apa dampaknya bagi data JSON yang datang dari API?',
      options: [
        'TypeScript memvalidasi JSON secara otomatis saat runtime di browser',
        'TypeScript hanya berjalan saat compile-time dan terhapus di runtime; data dari API/user tetap wajib divalidasi saat runtime',
        'TypeScript berjalan di dalam PostgreSQL',
        'TypeScript menggantikan try/catch',
      ],
      correctIndex: 1,
      explanation:
        'TypeScript adalah proteksi compile-time. Data dari jaringan/user yang tidak bisa diprediksi tetap membutuhkan validasi runtime.',
    },
    {
      id: 'p2-q7',
      question: 'Apa kegunaan Utility Type `Omit<Product, "id">` pada TypeScript?',
      options: [
        'Menghapus properti id dari objek saat runtime',
        'Membuat tipe baru yang mewarisi semua properti Product kecuali id (cocok untuk payload pembuatan produk baru)',
        'Mengubah semua properti Product menjadi any',
        'Menjadikan id bertipe string',
      ],
      correctIndex: 1,
      explanation:
        'Omit<T, K> menurunkan kontrak DTO baru secara bersih tanpa mengetik ulang seluruh daftar properti.',
    },
    {
      id: 'p2-q8',
      question: 'Mengapa tipe `unknown` jauh lebih baik daripada `any` saat menangkap error atau data tak dikenal di TypeScript?',
      options: [
        'Karena unknown bisa langsung dipakai tanpa pengecekan',
        'Karena unknown memaksa Anda melakukan Type Narrowing (misal instanceof Error atau typeof) sebelum mengakses propertinya',
        'Karena any sudah dihapus dari TypeScript',
        'Karena unknown mempercepat kecepatan CPU 2x',
      ],
      correctIndex: 1,
      explanation:
        'any mematikan seluruh pemeriksaan TypeScript. unknown tetap aman karena compiler menolak akses properti sampai tipe aslinya dibuktikan.',
    },
  ],
};
