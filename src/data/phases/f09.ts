import type { RawPhaseModule } from '../../types';

export const PHASE_F09: RawPhaseModule = {
  id: 9,
  blockId: 'C',
  status: 'ready',
  layer: 'Blok C · Frontend Modern',
  title: 'JavaScript Modern & Asynchronous',
  shortTitle: 'JS Modern & Async',
  subtitle:
    'Pendalaman JavaScript modern sebelum masuk framework: memori primitif vs referensi & closure, sintaks ES6+ harian (destructuring, spread/rest, ?., ??), transformasi data imutabel, ES Modules & npm, error handling (try/catch/finally & custom Error), Event Loop & Promise, hingga async/await, fetch(), dan AbortController.',
  estimatedMinutes: 1080,
  posMilestone:
    'Katalog produk TokoKarsa yang mengambil data dari API publik (loading, error, empty, ready)',
  objectives: [
    'Membedakan penyalinan nilai primitif vs referensi memori objek/array, memahami block scope (const/let), serta menulis Closure yang terenkapsulasi.',
    'Membaca dan menulis sintaks ES6+ harian: destructuring, spread/rest (...), optional chaining (?.), dan nullish coalescing (??) dengan aman terhadap angka 0.',
    'Mengubah, menyaring, merangkum, dan mengurutkan data produk serta keranjang secara imutabel tanpa memutasi data asli.',
    'Memecah kode memakai ES Modules (import/export), memahami anatomi package.json, npm install, package-lock.json, dan alasan node_modules/ masuk .gitignore.',
    'Menangani kegagalan terstruktur memakai try/catch/finally, throw new Error(...), serta custom Error dengan pemeriksaan instanceof.',
    'Menjelaskan Call Stack, Web API, Promise, Microtask Queue, dan Macrotask Queue dalam Event Loop agar UI tidak membeku saat menunggu jaringan.',
    'Memanggil API dengan async/await dan fetch(), wajib memeriksa res.ok, mengelola 4 kondisi UI (loading, error, empty, ready), serta membatalkan request memakai AbortController.',
  ],
  simulatorId: 'async-ts',
  simulatorTitle: 'Visualizer Event Loop (Async Checkout)',
  simulatorSubtitle:
    'Telusuri eksekusi Call Stack, Web API, dan Microtask Queue langkah demi langkah saat aplikasi memanggil API secara asinkron tanpa membekukan layar.',
  submodules: [
    {
      id: 'f09-m1',
      code: '09.1',
      title: 'Memori Primitif vs Referensi, Scope & Closure',
      summary:
        'Setelah ini kamu bisa menjelaskan mengapa menyalin objek berbeda dengan menyalin angka, serta membuat fungsi Closure yang menyimpan state privat dengan aman.',
      estimatedMinutes: 120,
      paragraphs: [
        'Di Blok B kamu sudah biasa memakai `const` dan `let` untuk menyimpan harga, nama barang, array, dan objek. Memasuki Blok C, kita membedah bagaimana JavaScript menyimpan kedua kelompok data itu di dalam memori komputer (RAM). Tipe primitif (`string`, `number`, `boolean`, `null`, `undefined`) disimpan langsung sebagai nilainya: saat kamu menulis `const b = a`, nilainya benar-benar digandakan sehingga mengubah salah satunya tidak mengganggu yang lain.',
        'Sebaliknya, tipe referensi (`object` dan `array`) hanya menyimpan alamat lokasi (pointer) di dalam variabel. Jika kamu menulis `const kopiPromo = kopi;`, kedua variabel menunjuk ke benda yang sama persis di RAM! Mengubah `kopiPromo.price = 39000` otomatis ikut mengubah `kopi.price` menjadi `39000`. Untuk membuat salinan objek baru di alamat memori berbeda, kita memakai sintaks salin `{ ...kopi }` (shallow copy). Perhatikan bahwa shallow copy hanya menyalin tingkat pertama; objek bersarang di dalamnya tetap berbagi referensi.',
        'Selain itu, ingat aturan `const` dan `let`: selalu pilih `const` sebagai standar karena `const` mengunci referensi variabel agar tidak diarahkan ulang, dan pakai `let` hanya bila variabel memang harus diisi ulang. Hindari `var` karena `var` bocor keluar dari blok `if` maupun `for` (function-scoped).',
        'Konsep penting berikutnya adalah Closure. Setiap kali sebuah fungsi dibuat di dalam fungsi lain, fungsi dalam tersebut tetap "mengingat" variabel lokal milik fungsi luar meskipun fungsi luarnya sudah selesai dijalankan. Di TokoKarsa, pola Closure sangat berguna untuk membuat mesin hitung pajak khusus, penghitung nomor nota per kasir, atau penjaga data privat agar tidak bisa diubah sembarangan dari luar.',
      ],
      analogy:
        'Tipe primitif seperti memfotokopi lembar struk: mencoret salinan tidak merusak struk asli. Tipe referensi seperti membagikan satu tautan Google Sheet yang sama: siapa pun yang mengubah sel harga, pemilik asli ikut melihat harga berubah. Sedangkan Closure seperti petugas kasir yang membawa ransel berisi stempel tarif pajak pribadi—ia tetap memakai angka di dalam ranselnya meski manajer yang memberi tugas sudah pulang.',
      bullets: [
        'Primitif (`string`, `number`, `boolean`, `null`, `undefined`) disalin berdasarkan nilainya; `object` dan `array` disalin berdasarkan alamat memorinya.',
        'Gunakan `const` secara bawaan; pakai `let` hanya untuk variabel yang nilainya memang diisi ulang; hindari `var`.',
        '`{ ...obj }` membuat salinan dangkal (shallow copy) pada tingkat teratas saja—properti objek bersarang di dalamnya masih berbagi referensi.',
        'Closure membuat fungsi dalam tetap dapat mengakses variabel fungsi induknya secara privat dan independen antar instansiasi.',
      ],
      table: {
        caption: 'Perbandingan Tipe Primitif vs Tipe Referensi di JavaScript',
        headers: ['Aspek', 'Primitif (number, string, boolean)', 'Referensi (object, array)'],
        rows: [
          ['Yang disimpan di variabel', 'Nilai langsung', 'Alamat memori (pointer)'],
          ['Efek `const b = a`', 'Nilai digandakan, independen', 'Menunjuk ke objek yang sama persis'],
          ['Arti `const`', 'Nilai tidak bisa diganti', 'Alamat tidak bisa diganti, isi properti masih bisa bermutasi'],
          ['Cara menyalin aman', 'Langsung disalin (`const b = a`)', 'Buat wadah baru (`{ ...a }` atau `[...a]`)'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Referensi Memori, Spread Copy & Closure',
        language: 'javascript',
        caption: 'Klik tiap baris untuk memahami arti const pada objek, shallow copy, dan cara kerja Closure.',
        lines: [
          {
            code: 'const kopi = { id: 1, name: "Arabika", price: 45000 };',
            syntaxFocus: 'const pada Tipe Referensi (Object)',
            explanation:
              'const mengunci variabel kopi agar tidak bisa diarahkan ke objek lain (kopi = ... dilarang), namun isi propertinya masih bisa berubah jika dimutasi langsung.',
            whyUsed: 'Menjaga identitas variabel stabil sepanjang fungsi.',
          },
          {
            code: 'const kopiPromo = { ...kopi, price: 39000 };',
            syntaxFocus: 'Object Spread ({ ...kopi }) untuk Salinan Baru',
            explanation:
              'Tiga titik (...) membongkar properti tingkat atas dari kopi ke objek baru di alamat memori baru, lalu menimpa price menjadi 39000.',
            whyUsed: 'Harga master kopi.price tetap aman di 45000 tanpa bug mutasi diam-diam.',
          },
          {
            code: 'function createTaxCalculator(rate) {',
            syntaxFocus: 'Fungsi Induk (Outer Scope)',
            explanation:
              'Menerima parameter rate (misalnya 0.11 untuk PPN 11%) yang hidup di lingkup privat fungsi ini.',
            whyUsed: 'Memungkinkan pembuatan beberapa kalkulator pajak dengan tarif berbeda tanpa variabel global.',
          },
          {
            code: '  return (subtotal) => Math.round(subtotal * rate);',
            syntaxFocus: 'Closure (Fungsi Dalam Mengingat rate)',
            explanation:
              'Mengembalikan arrow function yang tetap menyimpan akses ke variabel rate walaupun createTaxCalculator sudah selesai dijalankan.',
            whyUsed: 'Mengenkapsulasi konfigurasi tarif di dalam fungsi siap pakai.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup Blok Fungsi',
            explanation: 'Menutup definisi fungsi createTaxCalculator.',
            whyUsed: 'Memisahkan ruang lingkup fungsi induk dari kode luar.',
          },
          {
            code: 'const hitungPPN = createTaxCalculator(0.11);',
            syntaxFocus: 'Instansiasi Closure',
            explanation: 'hitungPPN menyimpan fungsi baru dengan tarif 11% terkunci di memorinya.',
            whyUsed: 'Siap dipanggil berulang kali dengan hasil bulat yang konsisten.',
          },
          {
            code: 'console.log(kopi.price, kopiPromo.price, hitungPPN(100000));',
            syntaxFocus: 'Verifikasi Output',
            explanation: 'Mencetak 45000 39000 11000 sebagai bukti kopi asli tidak berubah dan Closure mengingat rate 0.11.',
            whyUsed: 'Memastikan perilaku memori dan Closure sesuai harapan.',
          },
        ],
      },
      exercises: [
        {
          id: 'f09-m1-ex1',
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
          id: 'f09-m1-ex2',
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
        {
          id: 'f09-m1-ex3',
          title: 'Closure Penghitung Nomor Nota Terpisah per Kasir',
          instruction:
            'Lengkapi fungsi buatPenomorNota(awalan) agar setiap panggilan fungsi hasilnya menaikkan counter privat sebesar 1 dan mengembalikan format "${awalan}-${nomor}". Pastikan kasirA dan kasirB punya hitungan sendiri yang tidak saling menabrak.',
          difficulty: 3,
          starterCode: `function buatPenomorNota(awalan) {
  let nomor = 0;
  return function () {
    // Naikkan nomor lalu kembalikan teks berformat "AWALAN-nomor"
    return awalan + "-0";
  };
}

const notaA = buatPenomorNota("KSR1");
const notaB = buatPenomorNota("KSR2");
console.log(notaA());
console.log(notaA());
console.log(notaB());`,
          expectedOutput: ['KSR1-1', 'KSR1-2', 'KSR2-1'],
          hints: [
            'Setiap pemanggilan buatPenomorNota(...) menciptakan variabel let nomor = 0 sendiri yang terpisah.',
            'Tambahkan nomor = nomor + 1; (atau nomor += 1;) lalu return awalan + "-" + nomor;.',
          ],
          solution: `function buatPenomorNota(awalan) {
  let nomor = 0;
  return function () {
    nomor += 1;
    return awalan + "-" + nomor;
  };
}

const notaA = buatPenomorNota("KSR1");
const notaB = buatPenomorNota("KSR2");
console.log(notaA());
console.log(notaA());
console.log(notaB());`,
        },
      ],
      pitfalls: [
        {
          title: 'Mengira const membekukan seluruh isi objek atau array',
          mistake:
            'Menulis `const produk = { price: 45000 };` lalu berasumsi `produk.price = 0` pasti ditolak JavaScript.',
          industryFix:
            '`const` hanya melarang penugasan ulang label (`produk = ...`). Untuk menjaga data tetap murni, selalu buat objek/array baru memakai `{ ...produk }` atau `[...daftar]`.',
        },
        {
          title: 'Terjebak shallow copy pada objek bersarang',
          mistake:
            'Menyalin `{ ...pesanan }` padahal di dalamnya ada objek `pesanan.toko`, lalu mengubah `salinan.toko.kota` dan kaget `pesanan.toko.kota` ikut berubah.',
          industryFix:
            'Salin juga objek dalamnya: `{ ...pesanan, toko: { ...pesanan.toko, kota: "Bandung" } }` atau gunakan `structuredClone(pesanan)` untuk salinan mendalam.',
        },
      ],
    },
    {
      id: 'f09-m2',
      code: '09.2',
      title: 'Sintaks ES6+ Harian: Destructuring, Spread/Rest, ?. & ??',
      summary:
        'Setelah ini kamu bisa membongkar objek/array dengan destructuring, menggabungkan data dengan spread/rest, serta membaca nilai opsional secara aman memakai ?. dan ??.',
      estimatedMinutes: 140,
      paragraphs: [
        'Saat membaca kode JavaScript modern, kamu akan sering bertemu simbol ringkas seperti `const { name, price = 0 } = product`, `const [pertama, ...sisa] = daftar`, atau `user?.profile?.role ?? "KASIR"`. Semuanya adalah sintaks ES6+ yang dirancang agar kode lebih singkat, jelas, dan tahan terhadap data kosong.',
        'Destructuring adalah cara cepat membongkar properti objek (`{ name, price }`) atau urutan elemen array (`[pertama, kedua]`) langsung menjadi variabel lokal. Kamu juga dapat memberi nama alias (`name: namaProduk`) dan nilai default (`discount = 0`) jika propertinya bernilai `undefined`.',
        'Tiga titik (`...`) memiliki dua peran tergantung posisinya. Saat dipakai di dalam objek/array baru (`{ ...produk, ...tambahan }` atau `[...keranjang, itemBaru]`), ia disebut Spread karena "menyebarkan" isi data. Saat dipakai di parameter fungsi (`function hitungTotal(...hargaItem)`) atau sisi kiri destructuring (`const [utama, ...lainnya] = daftar`), ia disebut Rest karena "mengumpulkan sisa" elemen menjadi satu array atau objek.',
        'Dua operator pengaman wajib lainnya adalah Optional Chaining (`?.`) dan Nullish Coalescing (`??`). `?.` berhenti dengan lembut dan menghasilkan `undefined` apabila objek di tengah rantai bernilai `null` atau `undefined`, sehingga mencegah error `Cannot read properties of undefined`. Sementara `??` hanya memakai nilai cadangan di kanan bila sisi kiri benar-benar `null` atau `undefined`. Ini jauh lebih aman daripada `||` untuk harga, stok, atau diskon bernilai `0`!',
      ],
      analogy:
        'Destructuring seperti membuka kotak paket dan langsung menaruh barangnya ke laci berlabel (`nama`, `harga`). Optional chaining (`?.`) seperti mengetuk pintu gudang cabang: kalau cabangnya tidak ada, kamu langsung pulang dengan tangan kosong (`undefined`), bukan mendobrak tembok sampai aplikasi ambruk. Nullish coalescing (`??`) hanya memasang angka cadangan kalau kotaknya benar-benar kosong, bukan saat isinya angka `0`.',
      bullets: [
        'Object destructuring mencocokkan nama properti (bisa diberi alias `name: nama` dan default `diskon = 0`).',
        'Array destructuring mencocokkan urutan indeks (`const [juara, ...lainnya] = daftar`).',
        'Spread (`...`) menyebarkan isi array/objek; Rest (`...`) mengumpulkan sisa parameter atau elemen.',
        'Selalu gunakan `??` (bukan `||`) untuk nilai default angka/teks yang sah bernilai `0` atau `""`.',
      ],
      table: {
        caption: 'Perbedaan Operator || vs ?? pada Data TokoKarsa',
        headers: ['Ekspresi', 'Hasil dengan `||`', 'Hasil dengan `??`', 'Yang Benar untuk POS'],
        rows: [
          ['`0` (stok habis)', '10 (Salah! 0 dianggap falsy)', '0', '`??` agar stok 0 tidak berubah jadi 10'],
          ['`""` (catatan kosong)', '"Tanpa catatan"', '""', 'Pilih `||` hanya jika string kosong memang mau diganti'],
          ['`null` (belum diisi)', '"GUEST"', '"GUEST"', 'Keduanya sama-sama mengganti `null`'],
          ['`undefined` (properti absen)', '5000', '5000', 'Keduanya sama-sama mengganti `undefined`'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Destructuring, Rest, ?. dan ?? pada Data POS',
        language: 'javascript',
        caption: 'Amati bagaimana simbol ES6+ membuat pembacaan data opsional menjadi pendek dan aman.',
        lines: [
          {
            code: 'const product = { name: "Kopi Arabika", price: 45000, stock: 0 };',
            syntaxFocus: 'Objek Produk dengan Stok 0',
            explanation: 'Stok bernilai 0 adalah angka valid (habis), bukan data hilang.',
            whyUsed: 'Skenario nyata untuk membuktikan mengapa ?? lebih aman daripada ||.',
          },
          {
            code: 'const { name: namaProduk, price, discount = 0 } = product;',
            syntaxFocus: 'Destructuring + Alias + Default Value',
            explanation: 'Mengambil product.name ke variabel namaProduk, product.price ke price, dan mengisi discount = 0 karena undefined.',
            whyUsed: 'Menghilangkan penulisan berulang product.name dan product.price.',
          },
          {
            code: 'const stokTampil = product.stock ?? 99;',
            syntaxFocus: 'Nullish Coalescing (??) pada Angka 0',
            explanation: 'Karena product.stock adalah 0 (bukan null/undefined), stokTampil tetap bernilai 0.',
            whyUsed: 'Mencegah bug stok habis tampil seolah tersedia 99 unit.',
          },
          {
            code: 'const cabang = product.meta?.cabang ?? "Pusat";',
            syntaxFocus: 'Optional Chaining (?.) + Fallback ??',
            explanation: 'product.meta bernilai undefined; ?. menghentikan pembacaan tanpa crash lalu ?? mengembalikan "Pusat".',
            whyUsed: 'Melindungi kode dari TypeError saat properti bersarang belum tersedia.',
          },
          {
            code: 'const jumlahkan = (...angka) => angka.reduce((acc, n) => acc + n, 0);',
            syntaxFocus: 'Rest Parameter (...angka)',
            explanation: 'Mengumpulkan berapa pun argumen yang dikirim menjadi satu array bernama angka.',
            whyUsed: 'Membuat fungsi penjumlahan fleksibel tanpa harus membungkus argumen ke array manual.',
          },
          {
            code: 'console.log(namaProduk, price - discount, stokTampil, cabang, jumlahkan(10000, 15000));',
            syntaxFocus: 'Verifikasi Output',
            explanation: 'Mencetak Kopi Arabika 45000 0 Pusat 25000.',
            whyUsed: 'Membuktikan alias, default, ??, ?., dan rest parameter bekerja tepat.',
          },
        ],
      },
      exercises: [
        {
          id: 'f09-m2-ex1',
          title: 'Bongkar Data Produk dengan Destructuring & Default',
          instruction:
            'Gunakan object destructuring untuk mengambil `name`, `price`, dan `discount` (default 0) dari objek `produk`, lalu cetak nama serta harga bersih (`price - discount`).',
          difficulty: 1,
          starterCode: `const produk = { name: "Teh Melati", price: 18000 };

// Ganti baris di bawah memakai object destructuring dengan default discount = 0
const name = "";
const price = 0;
const discount = 0;

console.log(name + " - Rp " + (price - discount));`,
          expectedOutput: ['Teh Melati - Rp 18000'],
          hints: [
            'Gunakan kurung kurawal di sebelah kiri tanda = untuk membongkar properti objek.',
            'Tulis: const { name, price, discount = 0 } = produk;',
          ],
          solution: `const produk = { name: "Teh Melati", price: 18000 };

const { name, price, discount = 0 } = produk;

console.log(name + " - Rp " + (price - discount));`,
        },
        {
          id: 'f09-m2-ex2',
          title: 'Amankan Properti Bersarang Memakai ?. dan ??',
          instruction:
            'Lengkapi fungsi `ringkasItem(item)` agar `stok` tetap 0 saat `item.stock` bernilai 0 (pakai `??`) dan `lokasi` membaca `item.info?.lokasi` dengan nilai cadangan `"Gudang Utama"` saat `item.info` kosong (pakai `?.` dan `??`).',
          difficulty: 2,
          starterCode: `const item1 = { nama: "Roti Gandum", stock: 0 };
const item2 = { nama: "Kopi Arabika", stock: 12, info: { lokasi: "Cabang Dago" } };

function ringkasItem(item) {
  // Perbaiki dua baris di bawah memakai ?? dan ?.
  const stok = item.stock || 5;
  const lokasi = "";
  return item.nama + " | Stok: " + stok + " | Lokasi: " + lokasi;
}

console.log(ringkasItem(item1));
console.log(ringkasItem(item2));`,
          expectedOutput: [
            'Roti Gandum | Stok: 0 | Lokasi: Gudang Utama',
            'Kopi Arabika | Stok: 12 | Lokasi: Cabang Dago',
          ],
          hints: [
            'Ganti || dengan ?? pada item.stock agar angka 0 tidak tertimpa 5.',
            'Untuk lokasi, gunakan item.info?.lokasi ?? "Gudang Utama" agar item1 memakai cadangan dan item2 tetap menampilkan "Cabang Dago".',
          ],
          solution: `const item1 = { nama: "Roti Gandum", stock: 0 };
const item2 = { nama: "Kopi Arabika", stock: 12, info: { lokasi: "Cabang Dago" } };

function ringkasItem(item) {
  const stok = item.stock ?? 5;
  const lokasi = item.info?.lokasi ?? "Gudang Utama";
  return item.nama + " | Stok: " + stok + " | Lokasi: " + lokasi;
}

console.log(ringkasItem(item1));
console.log(ringkasItem(item2));`,
        },
        {
          id: 'f09-m2-ex3',
          title: 'Gabungkan Objek dengan Spread & Hitung Total dengan Rest',
          instruction:
            'Buat fungsi `totalHarga(...hargaItem)` memakai rest parameter untuk menjumlahkan seluruh harga yang dikirim. Lalu buat objek `produkLengkap` dengan menggabungkan `dataDasar` dan `dataCabang` memakai spread (`...`).',
          difficulty: 3,
          starterCode: `const dataDasar = { sku: "KOP-01", nama: "Arabika" };
const dataCabang = { harga: 45000, cabang: "Pusat" };

// Gabungkan kedua objek memakai spread operator
const produkLengkap = {};

// Gunakan rest parameter (...hargaItem) dan reduce
function totalHarga() {
  return 0;
}

console.log(produkLengkap.sku + " | " + produkLengkap.cabang);
console.log("Total:", totalHarga(12000, 18000, 15000));`,
          expectedOutput: ['KOP-01 | Pusat', 'Total: 45000'],
          hints: [
            'Gabungkan objek: const produkLengkap = { ...dataDasar, ...dataCabang };',
            'Ubah signature fungsi menjadi function totalHarga(...hargaItem) { return hargaItem.reduce((acc, h) => acc + h, 0); }',
          ],
          solution: `const dataDasar = { sku: "KOP-01", nama: "Arabika" };
const dataCabang = { harga: 45000, cabang: "Pusat" };

const produkLengkap = { ...dataDasar, ...dataCabang };

function totalHarga(...hargaItem) {
  return hargaItem.reduce((acc, h) => acc + h, 0);
}

console.log(produkLengkap.sku + " | " + produkLengkap.cabang);
console.log("Total:", totalHarga(12000, 18000, 15000));`,
        },
      ],
      pitfalls: [
        {
          title: 'Memakai || untuk nilai default angka stok atau diskon',
          mistake:
            'Menulis `const diskon = input.diskon || 10;` sehingga ketika kasir memberi diskon 0%, aplikasi justru memasang diskon 10%.',
          industryFix:
            'Gunakan Nullish Coalescing `input.diskon ?? 10` agar hanya `null` dan `undefined` yang diganti nilai cadangan.',
        },
        {
          title: 'Salah urutan spread sehingga menimpa properti baru dengan data lama',
          mistake:
            'Menulis `{ price: 39000, ...kopi }` karena properti dari `...kopi` datang belakangan dan menimpa balik `price` menjadi 45000.',
          industryFix:
            'Letakkan spread di awal, lalu nilai penimpa di akhir: `{ ...kopi, price: 39000 }`.',
        },
      ],
    },
    {
      id: 'f09-m3',
      code: '09.3',
      title: 'Transformasi Data Imutabel: map, filter, reduce, find, some & sort Aman',
      summary:
        'Setelah ini kamu bisa menggabungkan method array dari F06 dengan spread ES6+ untuk mengubah, menyaring, merangkum, dan mengurutkan data keranjang tanpa merusak array maupun objek aslinya.',
      estimatedMinutes: 150,
      paragraphs: [
        'Di F06 kamu sudah mengenal `map`, `filter`, `find`, `reduce`, `some`, `every`, dan `slice().sort()`. Sekarang kita naik satu tingkat: menggabungkannya dengan spread ES6+ (`{ ...item }` dan `[...cart]`) agar seluruh transformasi data di TokoKarsa bersifat benar-benar imutabel (data lama tidak pernah disentuh atau diubah di tempat).',
        'Mengapa imutabilitas sangat penting di aplikasi web modern? Saat kita memperbarui kuantitas satu barang di dalam keranjang dengan `cart.map((item) => item.id === id ? { ...item, qty: item.qty + 1 } : item)`, kita menghasilkan array baru sekaligus objek item baru untuk baris yang berubah. Data lama tetap utuh untuk dibandingkan, dibatalkan (undo), atau dideteksi ulang oleh library UI modern.',
        'Dua aturan emas yang wajib tetap dijaga: pertama, `.reduce()` wajib selalu memiliki nilai awal (misalnya `, 0`) agar tidak melempar `TypeError` saat array kosong `[]`. Kedua, `.sort()` bawaan memutasi array asli DAN mengurutkan angka seperti huruf (`[10, 2, 100].sort()` menjadi `[10, 100, 2]`). Dengan sintaks ES6+, salinan aman cukup ditulis ringkas: `[...items].sort((a, b) => a.price - b.price)`.',
      ],
      analogy:
        'Bayangkan menyimpan buku catatan inventaris harian: metode imutabel berarti tiap kali ada koreksi stok, kamu menulis lembar baru yang sudah diperbarui sementara lembar lama tetap tersimpan rapi. Kalau ada salah hitung, lembar lama masih bisa dicek kapan saja tanpa hilang.',
      bullets: [
        'Gunakan `.map()` + `{ ...item, qty: item.qty + 1 }` untuk memperbarui satu baris di dalam array tanpa memutasi item asli.',
        'Gunakan `.filter()` untuk menghapus item atau menyaring kategori tertentu sebelum merangkum dengan `.reduce(..., 0)`.',
        'Gunakan `[...arr].sort((a, b) => a.price - b.price)` agar urutan array asli tidak ikut berubah.',
        'Gunakan `.find()` untuk mengambil satu barang pertama yang cocok dan `.some()` untuk cek keberadaan (boolean).',
      ],
      table: {
        caption: 'Matriks Transformasi Array Imutabel TokoKarsa',
        headers: ['Metode', 'Hasil Kembalian', 'Memutasi Data Asli?', 'Contoh di TokoKarsa'],
        rows: [
          ['`.map(fn)`', 'Array baru (panjang sama)', 'Tidak', 'Menambah `qty + 1` pada satu item keranjang'],
          ['`.filter(fn)`', 'Array baru (<= panjang awal)', 'Tidak', 'Menyaring produk kategori tertentu atau hapus item'],
          ['`.reduce(fn, 0)`', 'Satu nilai ringkasan', 'Tidak', 'Menghitung total harga seluruh keranjang (aman saat `[]`)'],
          ['`.find(fn)` / `.some(fn)`', '1 objek atau `undefined` / boolean', 'Tidak', 'Mengecek apakah SKU sudah ada di keranjang'],
          ['`[...arr].sort(cmp)`', 'Array baru terurut', 'Tidak (karena disalin)', 'Mengurutkan harga termurah ke termahal'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Mesin Keranjang Imutabel ES6+',
        language: 'javascript',
        caption: 'Seluruh baris menghasilkan array/objek baru tanpa satu pun mutasi pada cart asli.',
        lines: [
          {
            code: 'const cart = [{ id: 1, name: "Arabika", price: 45000, qty: 1 }, { id: 2, name: "Teh", price: 18000, qty: 2 }];',
            syntaxFocus: 'Data Keranjang Awal',
            explanation: 'Array berisi 2 objek item belanja yang akan dijadikan sumber imutabel.',
            whyUsed: 'Sebagai data acuan untuk memastikan nilai aslinya tetap utuh.',
          },
          {
            code: 'const exists = cart.some((item) => item.id === 1);',
            syntaxFocus: '.some() + Strict Equality (===)',
            explanation: 'Mengembalikan true segera setelah menemukan item dengan id 1.',
            whyUsed: 'Menentukan apakah barang sudah ada di keranjang.',
          },
          {
            code: 'const updated = cart.map((item) => (item.id === 1 ? { ...item, qty: item.qty + 1 } : item));',
            syntaxFocus: '.map() + Ternary + Object Spread',
            explanation: 'Membuat array baru; hanya item id 1 yang dibuatkan objek baru dengan qty 2.',
            whyUsed: 'Memastikan cart[0].qty tetap 1 sementara updated[0].qty menjadi 2.',
          },
          {
            code: 'const subtotal = updated.reduce((acc, { price, qty }) => acc + price * qty, 0);',
            syntaxFocus: '.reduce() + Destructuring Parameter + Initial Value 0',
            explanation: 'Membongkar price dan qty langsung di parameter callback lalu menjumlahkannya mulai dari 0.',
            whyUsed: 'Ringkas dan aman dipanggil bahkan saat array keranjang kosong [].',
          },
          {
            code: 'const termurah = [...updated].sort((a, b) => a.price - b.price);',
            syntaxFocus: 'Spread Copy [...updated] + Komparator Numerik',
            explanation: 'Menyalin array sebelum diurutkan berdasarkan selisih angka price menaik.',
            whyUsed: 'Mencegah mutasi urutan asli dan menghindari pengurutan alfabetis angka.',
          },
          {
            code: 'console.log(exists, cart[0].qty, updated[0].qty, subtotal, termurah[0].name);',
            syntaxFocus: 'Verifikasi Imutabilitas',
            explanation: 'Mencetak true 1 2 126000 Teh — membuktikan data asli cart[0].qty tidak ikut berubah.',
            whyUsed: 'Bukti nyata seluruh transformasi berjalan imutabel.',
          },
        ],
      },
      exercises: [
        {
          id: 'f09-m3-ex1',
          title: 'Naikkan Jumlah Item Secara Imutabel',
          instruction:
            'Gunakan `.map()` dan object spread `{ ...item, qty: item.qty + 1 }` untuk menambah qty item ber-id 2 menjadi 2 di array `baru`, tanpa mengubah `awal`.',
          difficulty: 1,
          starterCode: `const awal = [
  { id: 1, nama: "Kopi", qty: 1 },
  { id: 2, nama: "Roti", qty: 1 },
];

// Gunakan .map() dan object spread agar awal tidak berubah
const baru = awal;

console.log("Qty awal id 2:", awal[1].qty);
console.log("Qty baru id 2:", baru[1].qty);`,
          expectedOutput: ['Qty awal id 2: 1', 'Qty baru id 2: 2'],
          hints: [
            'Di dalam awal.map((item) => ...), cek apakah item.id === 2.',
            'Kembalikan { ...item, qty: item.qty + 1 } jika cocok, selain itu kembalikan item.',
          ],
          solution: `const awal = [
  { id: 1, nama: "Kopi", qty: 1 },
  { id: 2, nama: "Roti", qty: 1 },
];

const baru = awal.map((item) =>
  item.id === 2 ? { ...item, qty: item.qty + 1 } : item
);

console.log("Qty awal id 2:", awal[1].qty);
console.log("Qty baru id 2:", baru[1].qty);`,
        },
        {
          id: 'f09-m3-ex2',
          title: 'Chaining filter + reduce untuk Omzet Kategori',
          instruction:
            'Buat fungsi `hitungOmzetKategori(daftar, kategori)` memakai `.filter()` diikuti `.reduce(..., 0)` untuk menjumlahkan `harga * qty` khusus kategori yang diminta. Uji juga dengan kategori yang tidak ada (harus mengembalikan 0 tanpa error).',
          difficulty: 2,
          starterCode: `const transaksi = [
  { nama: "Kopi Arabika", kategori: "minuman", harga: 25000, qty: 2 },
  { nama: "Roti Gandum", kategori: "makanan", harga: 15000, qty: 3 },
  { nama: "Teh Melati", kategori: "minuman", harga: 18000, qty: 1 },
];

function hitungOmzetKategori(daftar, kategori) {
  return 0;
}

console.log("Minuman:", hitungOmzetKategori(transaksi, "minuman"));
console.log("Kosong:", hitungOmzetKategori(transaksi, "elektronik"));`,
          expectedOutput: ['Minuman: 68000', 'Kosong: 0'],
          hints: [
            'Saring dulu dengan daftar.filter((item) => item.kategori === kategori).',
            'Lanjutkan dengan .reduce((acc, item) => acc + item.harga * item.qty, 0).',
          ],
          solution: `const transaksi = [
  { nama: "Kopi Arabika", kategori: "minuman", harga: 25000, qty: 2 },
  { nama: "Roti Gandum", kategori: "makanan", harga: 15000, qty: 3 },
  { nama: "Teh Melati", kategori: "minuman", harga: 18000, qty: 1 },
];

function hitungOmzetKategori(daftar, kategori) {
  return daftar
    .filter((item) => item.kategori === kategori)
    .reduce((acc, item) => acc + item.harga * item.qty, 0);
}

console.log("Minuman:", hitungOmzetKategori(transaksi, "minuman"));
console.log("Kosong:", hitungOmzetKategori(transaksi, "elektronik"));`,
        },
        {
          id: 'f09-m3-ex3',
          title: 'Urutkan Katalog Termurah Tanpa Mutasi',
          instruction:
            'Salin array `katalog` memakai `[...katalog]` lalu urutkan dari harga termurah ke termahal menggunakan `.sort((a, b) => a.harga - b.harga)`. Cetak nama produk pertama pada `katalog` asli dan pada `terurut` untuk membuktikan urutan asli tidak rusak.',
          difficulty: 3,
          starterCode: `const katalog = [
  { nama: "Kopi Arabika", harga: 45000 },
  { nama: "Air Mineral", harga: 5000 },
  { nama: "Teh Melati", harga: 18000 },
];

// Salin dulu dengan [...katalog] lalu urutkan berdasarkan harga menaik
const terurut = katalog;

console.log("Asli[0]:", katalog[0].nama);
console.log("Termurah:", terurut[0].nama, terurut[0].harga);`,
          expectedOutput: ['Asli[0]: Kopi Arabika', 'Termurah: Air Mineral 5000'],
          hints: [
            'Jika langsung menulis katalog.sort(...), array katalog asli ikut berubah urutannya.',
            'Gunakan const terurut = [...katalog].sort((a, b) => a.harga - b.harga);.',
          ],
          solution: `const katalog = [
  { nama: "Kopi Arabika", harga: 45000 },
  { nama: "Air Mineral", harga: 5000 },
  { nama: "Teh Melati", harga: 18000 },
];

const terurut = [...katalog].sort((a, b) => a.harga - b.harga);

console.log("Asli[0]:", katalog[0].nama);
console.log("Termurah:", terurut[0].nama, terurut[0].harga);`,
        },
      ],
      pitfalls: [
        {
          title: 'Memanggil .map() lalu memutasi item di dalamnya',
          mistake:
            'Menulis `cart.map((item) => { item.qty += 1; return item; })` — array-nya memang baru, tetapi objek di dalamnya tetap objek lama yang sudah berubah!',
          industryFix:
            'Selalu buat objek baru dengan spread: `cart.map((item) => ({ ...item, qty: item.qty + 1 }))`.',
        },
        {
          title: 'Melupakan nilai awal 0 pada .reduce() dan komparator pada .sort()',
          mistake:
            'Menulis `items.reduce((acc, i) => acc + i.harga)` (crash pada array kosong) atau `[10, 2, 100].sort()` (menjadi `[10, 100, 2]`).',
          industryFix:
            'Selalu kirim `, 0` sebagai argumen kedua `.reduce()` dan komparator `(a, b) => a.harga - b.harga` pada `.sort()`.',
        },
      ],
    },
    {
      id: 'f09-m4',
      code: '09.4',
      title: 'ES Modules (import/export) & npm (package.json, npm install, node_modules)',
      summary:
        'Setelah ini kamu bisa memecah file JavaScript ke banyak modul dengan import/export serta memahami fungsi package.json, npm install, package-lock.json, dan node_modules/.',
      estimatedMinutes: 140,
      paragraphs: [
        'Saat aplikasi tumbuh lebih besar dari satu file `kasir.js`, menumpuk semua fungsi di satu tempat membuat kode sulit dibaca dan rawan bentrok nama variabel. Solusi standar JavaScript modern adalah ES Modules (ESM): setiap file adalah modul mandiri yang memilih sendiri fungsi atau data apa yang ingin dibagikan keluar memakai `export`, lalu file lain mengambilnya memakai `import`.',
        'Ada dua jenis ekspor: (1) Named Export (`export function formatRupiah(...)`) yang saat diimpor harus memakai nama persis di dalam kurung kurawal (`import { formatRupiah } from "./format.js"`), dan (2) Default Export (`export default function ...`) yang diimpor tanpa kurung kurawal. Di Node.js modern, agar file `.js` diakui sebagai ES Modules, tambahkan `"type": "module"` di dalam `package.json`, dan selalu tulis ekstensi `.js` lengkap pada path impor lokal (`./format.js`).',
        'Saat mengerjakan proyek dengan Node.js, kamu juga akan mengelola paket pihak ketiga lewat `npm` (Node Package Manager). File `package.json` menyimpan identitas proyek, `"type": "module"`, daftar perintah pintas (`scripts`), `dependencies` (paket yang dibutuhkan saat aplikasi berjalan), dan `devDependencies` (alat bantu saat pengembangan saja).',
        'Ketika kamu menjalankan `npm install nama-paket`, npm mengunduh seluruh berkas paket ke folder `node_modules/` dan mencatat versi persisnya di `package-lock.json`. Aturan Git wajibnya tegas: selalu simpan `package.json` dan `package-lock.json` ke Git agar teman satu tim mendapat versi identik, namun WAJIB masukkan `node_modules/` ke dalam `.gitignore` karena ukurannya besar dan bisa dipasang ulang kapan saja lewat `npm install`.',
      ],
      analogy:
        '`package.json` seperti daftar resep dan daftar peralatan dapur resmi; `package-lock.json` adalah nota spesifikasi merek & ukuran persis tiap bahan; sedangkan `node_modules/` adalah karung-karung bahan berat di gudang. Saat pindah dapur atau berbagi proyek lewat Git, cukup kirim resep dan notanya—gudangnya bisa diisi ulang lewat satu perintah `npm install`.',
      bullets: [
        'Named export (`export const ...`) diimpor memakai kurung kurawal `{ ... }`; default export diimpor tanpa kurung kurawal.',
        'Tambahkan `"type": "module"` di `package.json` agar Node.js memahami `import`/`export` di file `.js`.',
        'Selalu cantumkan ekstensi `.js` pada path impor lokal (`from "./format.js"`) saat memakai ES Modules di browser maupun Node.js.',
        'Commit `package.json` dan `package-lock.json`, tetapi masukkan `node_modules/` ke dalam `.gitignore`.',
      ],
      table: {
        caption: 'Anatomi File Inti Proyek JavaScript dengan npm',
        headers: ['File / Folder', 'Fungsi Utama', 'Masuk Git?'],
        rows: [
          ['`package.json`', 'Identitas proyek, `"type": "module"`, `scripts`, `dependencies`, `devDependencies`', 'Ya (Wajib)'],
          ['`package-lock.json`', 'Mengunci versi pasti seluruh paket & sub-paket agar konsisten antar laptop', 'Ya (Wajib)'],
          ['`node_modules/`', 'Folder hasil unduhan paket dari npm (bisa ratusan MB)', 'Tidak (`.gitignore`)'],
          ['`src/*.js`', 'Kode sumber aplikasi yang dipecah memakai `import`/`export`', 'Ya (Wajib)'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Pola Named Export & Import (ES Modules)',
        language: 'javascript',
        caption: 'Contoh struktur dua file ES Modules: format.js mengekspor helper dan app.js mengimpornya.',
        lines: [
          {
            code: '// --- file: src/format.js ---',
            syntaxFocus: 'Modul Utilitas Terpisah',
            explanation: 'Fungsi khusus format angka dipisahkan agar bisa dipakai ulang di banyak halaman.',
            whyUsed: 'Menjaga setiap file tetap pendek dan punya satu tanggung jawab jelas.',
          },
          {
            code: 'export function formatRupiah(nominal) { return "Rp " + nominal.toLocaleString("id-ID"); }',
            syntaxFocus: 'Named Export (export function)',
            explanation: 'Membuka akses fungsi formatRupiah agar boleh dipakai file modul lain.',
            whyUsed: 'Eksplisit dan aman karena nama fungsi terverifikasi saat diimpor.',
          },
          {
            code: '// --- file: src/app.js ---',
            syntaxFocus: 'Modul Utama Pemanggil',
            explanation: 'File aplikasi utama yang mengambil helper dari modul lain.',
            whyUsed: 'Mencegah duplikasi rumus format Rupiah di banyak file.',
          },
          {
            code: 'import { formatRupiah } from "./format.js";',
            syntaxFocus: 'Named Import dengan Ekstensi .js',
            explanation: 'Mengambil fungsi formatRupiah dari file saudara di folder yang sama (wajib ./ dan .js).',
            whyUsed: 'Standar ES Modules di browser dan Node.js ("type": "module").',
          },
          {
            code: 'console.log(formatRupiah(45000));',
            syntaxFocus: 'Pemakaian Fungsi Hasil Impor',
            explanation: 'Memanggil helper dari modul lain persis seperti fungsi lokal biasa.',
            whyUsed: 'Menunjukkan kode tetap rapi dan mudah dibaca meski dipecah ke banyak file.',
          },
        ],
      },
      exercises: [
        {
          id: 'f09-m4-ex1',
          title: 'Audit Konfigurasi package.json',
          instruction:
            'Lengkapi fungsi `cekPackageJson(pkg)` agar memeriksa apakah `pkg.type === "module"`, mengambil daftar nama skrip memakai `Object.keys(pkg.scripts)`, dan menghitung jumlah `dependencies`.',
          difficulty: 1,
          starterCode: `const packageJson = {
  name: "tokokarsa-katalog",
  type: "module",
  scripts: { start: "node src/app.js", check: "node --check src/app.js" },
  dependencies: { dayjs: "^1.11.0" },
};

function cekPackageJson(pkg) {
  const isEsm = false;
  const daftarSkrip = [];
  const jumlahDep = 0;
  return { isEsm, daftarSkrip, jumlahDep };
}

const hasil = cekPackageJson(packageJson);
console.log("ESM:", hasil.isEsm);
console.log("Skrip:", hasil.daftarSkrip.join(", "));
console.log("Dependencies:", hasil.jumlahDep);`,
          expectedOutput: ['ESM: true', 'Skrip: start, check', 'Dependencies: 1'],
          hints: [
            'isEsm dapat diisi pkg.type === "module".',
            'Gunakan Object.keys(pkg.scripts) dan Object.keys(pkg.dependencies).length.',
          ],
          solution: `const packageJson = {
  name: "tokokarsa-katalog",
  type: "module",
  scripts: { start: "node src/app.js", check: "node --check src/app.js" },
  dependencies: { dayjs: "^1.11.0" },
};

function cekPackageJson(pkg) {
  const isEsm = pkg.type === "module";
  const daftarSkrip = Object.keys(pkg.scripts);
  const jumlahDep = Object.keys(pkg.dependencies).length;
  return { isEsm, daftarSkrip, jumlahDep };
}

const hasil = cekPackageJson(packageJson);
console.log("ESM:", hasil.isEsm);
console.log("Skrip:", hasil.daftarSkrip.join(", "));
console.log("Dependencies:", hasil.jumlahDep);`,
        },
        {
          id: 'f09-m4-ex2',
          title: 'Simulasi Named Export Modul Keranjang',
          instruction:
            'Di dalam sandbox satu file, kita mensimulasikan modul `cartModule` sebagai objek berisi fungsi-fungsi yang diekspor. Gunakan destructuring untuk mengambil `hitungSubtotal` dan `formatRupiah` dari `cartModule`, lalu cetak total harga keranjang.',
          difficulty: 2,
          starterCode: `const cartModule = {
  hitungSubtotal: (items) => items.reduce((acc, i) => acc + i.harga * i.qty, 0),
  formatRupiah: (angka) => "Rp " + angka.toLocaleString("id-ID"),
};

// Bongkar (impor) kedua fungsi dari cartModule memakai destructuring
const hitungSubtotal = () => 0;
const formatRupiah = (n) => String(n);

const keranjang = [
  { nama: "Kopi", harga: 25000, qty: 2 },
  { nama: "Teh", harga: 15000, qty: 1 },
];

console.log(formatRupiah(hitungSubtotal(keranjang)));`,
          expectedOutput: ['Rp 65.000'],
          hints: [
            'Ganti dua baris const terpisah menjadi satu baris destructuring dari cartModule.',
            'Tulis: const { hitungSubtotal, formatRupiah } = cartModule;',
          ],
          solution: `const cartModule = {
  hitungSubtotal: (items) => items.reduce((acc, i) => acc + i.harga * i.qty, 0),
  formatRupiah: (angka) => "Rp " + angka.toLocaleString("id-ID"),
};

const { hitungSubtotal, formatRupiah } = cartModule;

const keranjang = [
  { nama: "Kopi", harga: 25000, qty: 2 },
  { nama: "Teh", harga: 15000, qty: 1 },
];

console.log(formatRupiah(hitungSubtotal(keranjang)));`,
        },
        {
          id: 'f09-m4-ex3',
          title: 'Filter File Aman untuk Git (Blokir node_modules/)',
          instruction:
            'Lengkapi fungsi `auditFileGit(daftarFile)` agar memisahkan file yang aman di-commit (tidak dimulai dengan `"node_modules/"`) dan menghitung berapa file yang diblokir.',
          difficulty: 3,
          starterCode: `const semuaFile = [
  "package.json",
  "package-lock.json",
  "node_modules/dayjs/index.js",
  "src/app.js",
  "node_modules/dotenv/main.js",
];

function auditFileGit(daftarFile) {
  const aman = daftarFile;
  const diblokir = 0;
  return { aman, diblokir };
}

const laporan = auditFileGit(semuaFile);
console.log("Aman:", laporan.aman.join(", "));
console.log("Diblokir:", laporan.diblokir);`,
          expectedOutput: ['Aman: package.json, package-lock.json, src/app.js', 'Diblokir: 2'],
          hints: [
            'Gunakan .filter((path) => !path.startsWith("node_modules/")) untuk memilih file yang aman.',
            'Jumlah file diblokir adalah daftarFile.length - aman.length.',
          ],
          solution: `const semuaFile = [
  "package.json",
  "package-lock.json",
  "node_modules/dayjs/index.js",
  "src/app.js",
  "node_modules/dotenv/main.js",
];

function auditFileGit(daftarFile) {
  const aman = daftarFile.filter((path) => !path.startsWith("node_modules/"));
  const diblokir = daftarFile.length - aman.length;
  return { aman, diblokir };
}

const laporan = auditFileGit(semuaFile);
console.log("Aman:", laporan.aman.join(", "));
console.log("Diblokir:", laporan.diblokir);`,
        },
      ],
      pitfalls: [
        {
          title: 'Lupa menambahkan "type": "module" atau ekstensi .js',
          mistake:
            'Menulis `import { x } from "./helper";` tanpa ekstensi `.js` atau tanpa `"type": "module"` di `package.json`, lalu Node.js memunculkan error module syntax.',
          industryFix:
            'Pastikan `package.json` memuat `"type": "module"` dan selalu sertakan ekstensi `.js` pada setiap path impor file lokal.',
        },
        {
          title: 'Menjalankan perintah npm di folder yang salah atau meng-commit node_modules/',
          mistake:
            'Mengetik `npm install` di folder induk yang tidak punya `package.json`, atau lupa menulis `node_modules/` di `.gitignore` sehingga repositori Git membengkak ratusan MB.',
          industryFix:
            'Selalu pastikan lokasi terminal tepat di folder yang memiliki `package.json`, dan tulis `node_modules/` di `.gitignore` sebelum `git add .`.',
        },
      ],
    },
    {
      id: 'f09-m5',
      code: '09.5',
      title: 'Error Handling: try/catch/finally, throw & Custom Error',
      summary:
        'Setelah ini kamu bisa menangkap error runtime dengan try/catch/finally, melempar pesan error bermakna dengan throw new Error(), serta membuat Custom Error sendiri.',
      estimatedMinutes: 140,
      paragraphs: [
        'Aplikasi nyata pasti bertemu kegagalan di luar dugaan: data tersimpan di `localStorage` rusak sehingga `JSON.parse()` meledak, input kasir bernilai negatif, atau stok barang tidak mencukupi. Tanpa penanganan error, satu kesalahan kecil langsung menghentikan seluruh program.',
        'JavaScript menyediakan struktur `try { ... } catch (err) { ... } finally { ... }`. Letakkan kode berisiko di dalam `try`. Jika terjadi error, eksekusi langsung meloncat ke `catch (err)` tempat kamu bisa membaca `err.name` dan `err.message` lalu menampilkan pesan yang ramah bagi pengguna. Blok `finally` bersifat spesial: apa pun hasilnya—baik sukses maupun gagal—blok `finally` PASTI tetap dijalankan (ideal untuk menutup status loading atau membersihkan sumber daya).',
        'Kamu juga dapat memicu error secara sengaja saat aturan bisnis dilanggar memakai `throw new Error("Jumlah beli wajib lebih dari 0")`. Hindari melempar string polos (`throw "gagal"`) karena objek `Error` menyimpan nama error, pesan, dan jejak baris (stack trace) yang jauh lebih mudah dilacak saat debugging.',
        'Ketika aplikasi punya beberapa jenis error yang harus diperlakukan berbeda (misalnya "stok kurang" vs "bug kode tak terduga"), buatlah Custom Error dengan mewarisi `class`: `class StokKurangError extends Error { ... }`. Di blok `catch`, gunakan `err instanceof StokKurangError` untuk membedakan penanganannya secara presisi.',
      ],
      analogy:
        '`try/catch/finally` seperti prosedur kerja di dapur restoran: koki mencoba menggoreng pesanan (`try`); kalau minyak habis, ia langsung melapor ke manajer agar tamu mendapat informasi jujur (`catch`); dan apa pun hasilnya—berhasil atau batal—kompor tetap wajib dimatikan di akhir (`finally`).',
      bullets: [
        'Bungkus operasi rawan gagal (seperti `JSON.parse`) di dalam `try/catch` agar aplikasi tidak crash.',
        'Selalu lempar instance `Error` (`throw new Error("...")`), jangan pernah melempar string polos.',
        'Blok `finally` selalu dijalankan baik saat `try` berhasil maupun saat masuk ke `catch`.',
        'Buat Custom Error (`class ... extends Error`) lalu bedakan memakai `err instanceof NamaError`.',
      ],
      table: {
        caption: 'Peran Bagian-Bagian Penanganan Error JavaScript',
        headers: ['Sintaks', 'Kapan Dijalankan', 'Contoh Pemakaian di TokoKarsa'],
        rows: [
          ['`try { ... }`', 'Selalu pertama kali', 'Menjalankan `JSON.parse(raw)` atau validasi pesanan'],
          ['`catch (err) { ... }`', 'Hanya jika ada error di `try`', 'Mengembalikan array `[]` saat data storage rusak'],
          ['`finally { ... }`', 'Selalu di akhir (sukses/gagal)', 'Menulis log penutup atau mematikan indikator proses'],
          ['`throw new Error(...)`', 'Saat syarat bisnis dilanggar', 'Menolak kuantitas `<= 0` atau stok kurang'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Custom Error & try/catch/finally',
        language: 'javascript',
        caption: 'Perhatikan bagaimana StokKurangError dibedakan dari error biasa menggunakan instanceof.',
        lines: [
          {
            code: 'class StokKurangError extends Error {',
            syntaxFocus: 'Custom Error Class (extends Error)',
            explanation: 'Membuat jenis error khusus dengan mewarisi perilaku standar Error milik JavaScript.',
            whyUsed: 'Memungkinkan blok catch mengenali error bisnis spesifik tanpa menebak isi teks pesan.',
          },
          {
            code: '  constructor(pesan, sisaStok) { super(pesan); this.name = "StokKurangError"; this.sisaStok = sisaStok; }',
            syntaxFocus: 'super(pesan) & Properti Tambahan',
            explanation: 'Memanggil konstruktor Error induk untuk menyimpan message, lalu menambahkan name dan sisaStok.',
            whyUsed: 'Data tambahan sisaStok bisa langsung dipakai oleh UI untuk memberi info ke kasir.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup Class Error',
            explanation: 'Mengakhiri definisi StokKurangError.',
            whyUsed: 'Siap dipakai dengan operator new dan instanceof.',
          },
          {
            code: 'try {',
            syntaxFocus: 'Awal Blok Berisiko',
            explanation: 'Mencoba memvalidasi pembelian sebanyak 5 unit saat stok hanya 2.',
            whyUsed: 'Menangkap error secara terkendali agar program tidak berhenti mendadak.',
          },
          {
            code: '  throw new StokKurangError("Stok tidak cukup", 2);',
            syntaxFocus: 'Melempar Custom Error',
            explanation: 'Menghentikan blok try dan mengirim objek StokKurangError ke catch.',
            whyUsed: 'Memisahkan jalur error bisnis dari jalur transaksi berhasil.',
          },
          {
            code: '} catch (err) {',
            syntaxFocus: 'Penangkap Error',
            explanation: 'Menerima objek error yang dilempar dari dalam blok try.',
            whyUsed: 'Mencegah aplikasi mati dan memberi respons ramah pengguna.',
          },
          {
            code: '  if (err instanceof StokKurangError) console.log(err.name, err.sisaStok);',
            syntaxFocus: 'Pemeriksaan instanceof',
            explanation: 'Memastikan error ini benar-benar berasal dari StokKurangError sebelum membaca err.sisaStok.',
            whyUsed: 'Mencegah salah penanganan apabila error sebenarnya adalah TypeError/bug kode.',
          },
          {
            code: '} finally { console.log("Validasi selesai"); }',
            syntaxFocus: 'Blok Pembersihan Wajib',
            explanation: 'Tetap mencetak "Validasi selesai" walaupun try sebelumnya melempar error.',
            whyUsed: 'Tempat ideal mematikan loading state atau melepas kunci proses.',
          },
        ],
      },
      exercises: [
        {
          id: 'f09-m5-ex1',
          title: 'Amankan JSON.parse dengan try/catch',
          instruction:
            'Fungsi `bacaKeranjangAman(raw)` menerima teks JSON yang bisa saja rusak. Bungkus `JSON.parse(raw)` dengan `try / catch` agar bila parsing gagal, fungsi mengembalikan array kosong `[]` dan mencetak `"Format JSON rusak, pakai keranjang kosong"`.',
          difficulty: 1,
          starterCode: `function bacaKeranjangAman(raw) {
  // Bungkus JSON.parse(raw) dengan try/catch agar tidak crash pada teks rusak
  if (raw === "{rusak") {
    return null;
  }
  return JSON.parse(raw);
}

console.log("Valid:", JSON.stringify(bacaKeranjangAman('[{"sku":"KOP-01"}]')));
console.log("Rusak:", JSON.stringify(bacaKeranjangAman("{rusak")));`,
          expectedOutput: [
            'Valid: [{"sku":"KOP-01"}]',
            'Format JSON rusak, pakai keranjang kosong',
            'Rusak: []',
          ],
          hints: [
            'Hapus pengecekan if (raw === "{rusak") lalu gunakan blok try { return JSON.parse(raw); } catch (err) { ... }.',
            'Di dalam catch, cetak "Format JSON rusak, pakai keranjang kosong" lalu return [].',
          ],
          solution: `function bacaKeranjangAman(raw) {
  try {
    return JSON.parse(raw);
  } catch (err) {
    console.log("Format JSON rusak, pakai keranjang kosong");
    return [];
  }
}

console.log("Valid:", JSON.stringify(bacaKeranjangAman('[{"sku":"KOP-01"}]')));
console.log("Rusak:", JSON.stringify(bacaKeranjangAman("{rusak")));`,
        },
        {
          id: 'f09-m5-ex2',
          title: 'Validasi Pesanan dengan throw dan finally',
          instruction:
            'Lengkapi `prosesBeli(qty)` agar melempar `new Error("Qty harus lebih dari 0")` bila `qty <= 0`, menangkap pesan dengan `catch` (`"Gagal: " + err.message`), dan selalu mencetak `"Selesai cek transaksi"` di dalam `finally`.',
          difficulty: 2,
          starterCode: `function prosesBeli(qty) {
  try {
    if (qty <= 0) {
      // Lempar Error di sini
    }
    console.log("Berhasil beli:", qty);
  } catch (err) {
    console.log("Gagal:", err.message);
  }
  // Tambahkan blok finally yang selalu mencetak "Selesai cek transaksi"
}

prosesBeli(2);
prosesBeli(0);`,
          expectedOutput: [
            'Berhasil beli: 2',
            'Selesai cek transaksi',
            'Gagal: Qty harus lebih dari 0',
            'Selesai cek transaksi',
          ],
          hints: [
            'Di dalam if (qty <= 0), tulis throw new Error("Qty harus lebih dari 0");.',
            'Tambahkan finally { console.log("Selesai cek transaksi"); } tepat setelah blok catch.',
          ],
          solution: `function prosesBeli(qty) {
  try {
    if (qty <= 0) {
      throw new Error("Qty harus lebih dari 0");
    }
    console.log("Berhasil beli:", qty);
  } catch (err) {
    console.log("Gagal:", err.message);
  } finally {
    console.log("Selesai cek transaksi");
  }
}

prosesBeli(2);
prosesBeli(0);`,
        },
        {
          id: 'f09-m5-ex3',
          title: 'Lempar & Tangkap Custom Error StokKurangError',
          instruction:
            'Class `StokKurangError` sudah disediakan lengkap di starter code. Tugasmu melengkapi `cekStok(stok, minta)` agar melempar `new StokKurangError("Stok tidak cukup", stok)` saat `minta > stok`, lalu menanganinya di blok `catch` memakai `err instanceof StokKurangError` untuk mencetak sisa stok dengan tepat.',
          difficulty: 3,
          starterCode: `class StokKurangError extends Error {
  constructor(pesan, sisaStok) {
    super(pesan);
    this.name = "StokKurangError";
    this.sisaStok = sisaStok;
  }
}

function cekStok(stok, minta) {
  try {
    if (minta > stok) {
      // Lempar StokKurangError di sini
    }
    console.log("Stok aman");
  } catch (err) {
    // Cek instanceof StokKurangError dan cetak sisaStok
    console.log("Error lain:", err.message);
  }
}

cekStok(2, 5);`,
          expectedOutput: ['StokKurangError: Stok tidak cukup (sisa 2)'],
          hints: [
            'Di dalam if (minta > stok), tulis throw new StokKurangError("Stok tidak cukup", stok);.',
            'Di dalam catch, cek if (err instanceof StokKurangError) lalu console.log(err.name + ": " + err.message + " (sisa " + err.sisaStok + ")");.',
          ],
          solution: `class StokKurangError extends Error {
  constructor(pesan, sisaStok) {
    super(pesan);
    this.name = "StokKurangError";
    this.sisaStok = sisaStok;
  }
}

function cekStok(stok, minta) {
  try {
    if (minta > stok) {
      throw new StokKurangError("Stok tidak cukup", stok);
    }
    console.log("Stok aman");
  } catch (err) {
    if (err instanceof StokKurangError) {
      console.log(err.name + ": " + err.message + " (sisa " + err.sisaStok + ")");
    } else {
      console.log("Error lain:", err.message);
    }
  }
}

cekStok(2, 5);`,
        },
      ],
      pitfalls: [
        {
          title: 'Blok catch kosong yang menelan error diam-diam',
          mistake:
            'Menulis `try { ... } catch (err) {}` sehingga saat terjadi bug atau kegagalan, tidak ada pesan atau log sama sekali dan error menjadi sangat sulit dilacak.',
          industryFix:
            'Selalu lakukan tindakan bermakna di `catch`: kembalikan nilai aman yang terdokumentasi, tampilkan pesan ramah ke pengguna, atau catat error-nya.',
        },
        {
          title: 'Melempar string polos alih-alih new Error()',
          mistake:
            'Menulis `throw "Stok habis"` sehingga `err.message` bernilai `undefined` dan tidak memiliki informasi `stack` baris error.',
          industryFix:
            'Selalu gunakan `throw new Error("Stok habis")` atau Custom Error turunan `class ... extends Error`.',
        },
      ],
    },
    {
      id: 'f09-m6',
      code: '09.6',
      title: 'Event Loop, Call Stack, Web API, Promise & Microtask Queue',
      summary:
        'Setelah ini kamu bisa menjelaskan bagaimana JavaScript yang single-threaded tetap responsif menunggu jaringan, serta membuat dan menggabungkan Promise memakai .then/.catch dan Promise.all().',
      estimatedMinutes: 165,
      paragraphs: [
        'JavaScript di browser hanya memiliki SATU jalur eksekusi utama (Single-Threaded) yang disebut Call Stack. Jika sebuah perhitungan berat menahan Call Stack selama 5 detik, tombol kasir tidak bisa diklik, ketikan membeku, dan browser menampilkan peringatan halaman tidak merespons.',
        'Agar panggilan jaringan atau timer (`setTimeout`) tidak membekukan layar, browser menyediakan ruang pekerja terpisah bernama Web API. Saat tugas lambat dimulai, pekerjaan itu diserahkan ke Web API dan JavaScript langsung menerima sebuah objek janji bernama `Promise`. Sebuah Promise selalu berada di salah satu dari 3 status: `pending` (sedang menunggu), `fulfilled` (berhasil dengan nilai via `resolve`), atau `rejected` (gagal dengan error via `reject`).',
        'Kamu bisa merespons hasil Promise memakai `.then()` (saat berhasil), `.catch()` (saat gagal), dan `.finally()` (saat selesai apa pun hasilnya). Jika ada dua atau lebih pekerjaan independen yang ingin dijalankan bersamaan (misalnya mengambil daftar produk sekaligus promo hari ini), bungkus dengan `Promise.all([janji1, janji2])` agar waktu tunggunya jauh lebih cepat daripada berurutan.',
        'Ketika Promise selesai, callback `.then()` tidak langsung memotong Call Stack yang sedang sibuk, melainkan masuk ke antrean prioritas tinggi bernama Microtask Queue. Begitu Call Stack kosong, Event Loop SELALU menguras seluruh Microtask Queue (`.then`/`.catch`) lebih dulu sebelum mengambil tugas dari Macrotask Queue (`setTimeout`, meski delay-nya `0ms`).',
      ],
      analogy:
        'Event Loop seperti satu barista tunggal di kedai kopi (Call Stack). Saat pesanan kopi butuh mesin espresso 2 menit (Web API), barista memberi nomor antrean (Promise) lalu lanjut melayani pembeli roti. Begitu mesin berbunyi "ding!" (Microtask Queue), barista langsung menyelesaikan kopi tersebut tepat setelah tangannya kosong.',
      bullets: [
        'Promise memiliki 3 status: `pending` → `fulfilled` (resolve) atau `rejected` (reject).',
        '`Promise.all([p1, p2])` menjalankan beberapa Promise secara paralel dan gagal cepat bila salah satunya reject.',
        'Urutan prioritas Event Loop: Call Stack (sinkron) → Microtask Queue (`Promise`) → Macrotask Queue (`setTimeout`).',
        '`setTimeout(fn, 0)` tidak berarti berjalan detik itu juga—ia menunggu Call Stack dan seluruh Microtask kosong.',
      ],
      table: {
        caption: 'Komponen Utama Eksekusi Asinkron di JavaScript',
        headers: ['Komponen', 'Peran Utama', 'Prioritas'],
        rows: [
          ['Call Stack', 'Menjalankan seluruh baris kode sinkron saat ini', '1 (Dieksekusi tuntas dulu)'],
          ['Microtask Queue', 'Antrean callback `Promise.then/catch/finally`', '2 (Dikuras habis sebelum Macrotask)'],
          ['Macrotask Queue', 'Antrean timer `setTimeout` / `setInterval`', '3 (Setelah Call Stack & Microtask kosong)'],
          ['Web API / Runtime', 'Menjalankan timer & koneksi jaringan di luar Call Stack', 'Berjalan di latar belakang'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Prioritas Eksekusi Event Loop',
        language: 'javascript',
        caption: 'Pahami kenapa baris ke-4 tercetak lebih dulu daripada baris ke-3 dan baris ke-2.',
        lines: [
          {
            code: 'console.log("1. Sinkron Awal");',
            syntaxFocus: 'Eksekusi Sinkron di Call Stack',
            explanation: 'Langsung masuk Call Stack, mencetak teks ke console, lalu keluar dari stack (urutan #1).',
            whyUsed: 'Membuktikan kode sinkron selalu berjalan paling awal.',
          },
          {
            code: 'setTimeout(() => console.log("2. Macrotask Timer"), 0);',
            syntaxFocus: 'setTimeout → Macrotask Queue',
            explanation: 'Meski delay 0ms, callback diserahkan ke Web API lalu masuk Macrotask Queue yang prioritasnya lebih rendah.',
            whyUsed: 'Menunjukkan 0ms berarti menunggu Call Stack dan semua Microtask selesai.',
          },
          {
            code: 'Promise.resolve().then(() => console.log("3. Microtask Promise"));',
            syntaxFocus: 'Promise.then → Microtask Queue',
            explanation: 'Callback .then() masuk Microtask Queue yang selalu dikuras habis sebelum Macrotask pertama.',
            whyUsed: 'Inilah antrean yang sama persis dengan kelanjutan kode sesudah await.',
          },
          {
            code: 'console.log("4. Sinkron Akhir");',
            syntaxFocus: 'Akhir Call Stack → Memicu Event Loop',
            explanation: 'Tercetak urutan #2. Hasil akhirnya selalu: 1 → 4 → 3 → 2.',
            whyUsed: 'Menjawab mengapa hasil tugas asinkron belum tersedia tepat di baris sesudah pemanggilan.',
          },
        ],
      },
      includeSimulator: true,
      exercises: [
        {
          id: 'f09-m6-ex1',
          title: 'Buat Promise Validasi Stok',
          instruction:
            'Lengkapi `cekStokAsync(stok, diminta)` agar mengembalikan `new Promise((resolve, reject) => ...)`. Panggil `resolve("Stok cukup")` jika `diminta <= stok`, atau `reject(new Error("Stok kurang"))` jika melebihi stok.',
          difficulty: 1,
          starterCode: `function cekStokAsync(stok, diminta) {
  return new Promise((resolve, reject) => {
    // Panggil resolve atau reject sesuai perbandingan diminta vs stok
    resolve("Belum diisi");
  });
}

cekStokAsync(5, 3).then((msg) => console.log("OK:", msg));
cekStokAsync(2, 5).catch((err) => console.log("ERR:", err.message));`,
          expectedOutput: ['OK: Stok cukup', 'ERR: Stok kurang'],
          hints: [
            'Gunakan if (diminta <= stok) { resolve("Stok cukup"); } else { reject(new Error("Stok kurang")); }.',
            'Pastikan memakai new Error("Stok kurang") agar err.message terbaca di .catch().',
          ],
          solution: `function cekStokAsync(stok, diminta) {
  return new Promise((resolve, reject) => {
    if (diminta <= stok) {
      resolve("Stok cukup");
    } else {
      reject(new Error("Stok kurang"));
    }
  });
}

cekStokAsync(5, 3).then((msg) => console.log("OK:", msg));
cekStokAsync(2, 5).catch((err) => console.log("ERR:", err.message));`,
        },
        {
          id: 'f09-m6-ex2',
          title: 'Muat Dua Data Paralel Memakai Promise.all()',
          instruction:
            'Gunakan `Promise.all([ambilProduk(), ambilDiskon()]).then(([produk, diskon]) => ...)` agar jumlah produk dan persen diskon diterima bersama lalu cetak ringkasannya.',
          difficulty: 2,
          starterCode: `const ambilProduk = () => Promise.resolve(["Kopi", "Teh", "Roti"]);
const ambilDiskon = () => Promise.resolve(10);

// Ganti baris di bawah memakai Promise.all([ambilProduk(), ambilDiskon()]).then(...)
Promise.all([]).then(() => {
  const produk = [];
  const diskon = 0;
  console.log("Produk:", produk.length, "| Diskon:", diskon + "%");
});`,
          expectedOutput: ['Produk: 3 | Diskon: 10%'],
          hints: [
            'Promise.all([ambilProduk(), ambilDiskon()]) mengembalikan Promise berisi array hasil [produk, diskon] sesuai urutan masuknya.',
            'Tulis: Promise.all([ambilProduk(), ambilDiskon()]).then(([produk, diskon]) => { console.log("Produk:", produk.length, "| Diskon:", diskon + "%"); });',
          ],
          solution: `const ambilProduk = () => Promise.resolve(["Kopi", "Teh", "Roti"]);
const ambilDiskon = () => Promise.resolve(10);

Promise.all([ambilProduk(), ambilDiskon()]).then(([produk, diskon]) => {
  console.log("Produk:", produk.length, "| Diskon:", diskon + "%");
});`,
        },
        {
          id: 'f09-m6-ex3',
          title: 'Buktikan Urutan Call Stack, Microtask & Macrotask',
          instruction:
            'Susun pemanggilan `console.log`, `Promise.resolve().then(...)`, dan `setTimeout(..., 0)` agar mencetak urutan persis: Call Stack → Microtask → Macrotask.',
          difficulty: 3,
          starterCode: `// Susun urutan agar output tepat: Sinkron -> Microtask -> Macrotask
setTimeout(() => console.log("2. Microtask"), 0);
Promise.resolve().then(() => console.log("3. Macrotask"));
console.log("1. Sinkron");`,
          expectedOutput: ['1. Sinkron', '2. Microtask', '3. Macrotask'],
          hints: [
            'Promise.resolve().then(...) selalu berjalan di Microtask Queue (sebelum setTimeout).',
            'Tukar isi teks pada setTimeout dan Promise.resolve().then(...) agar label cocok dengan urutan aslinya.',
          ],
          solution: `setTimeout(() => console.log("3. Macrotask"), 0);
Promise.resolve().then(() => console.log("2. Microtask"));
console.log("1. Sinkron");`,
        },
      ],
      pitfalls: [
        {
          title: 'Mengira setTimeout(..., 0) berjalan sebelum Promise.then()',
          mistake:
            'Menaruh logika pembaruan setelah `setTimeout(fn, 0)` dengan anggapan "0ms berarti langsung dieksekusi pertama".',
          industryFix:
            'Ingat selalu: Call Stack selesai dulu → seluruh Microtask (`Promise`) dikuras habis → baru Macrotask (`setTimeout`) dijalankan.',
        },
        {
          title: 'Lupa mengembalikan nilai (return) di dalam .then()',
          mistake:
            'Menulis `.then((res) => { res.json(); }).then((data) => ...)` tanpa `return`, sehingga `data` di tahap berikutnya menjadi `undefined`.',
          industryFix:
            'Selalu `return` hasil di dalam `.then(...)`, atau gunakan sintaks `async`/`await` di sub-modul berikutnya agar alurnya lebih jelas.',
        },
      ],
    },
    {
      id: 'f09-m7',
      code: '09.7',
      title: 'async/await, fetch() API, Guard res.ok, try/catch/finally & AbortController',
      summary:
        'Setelah ini kamu bisa memanggil API publik memakai async/await dan fetch(), memeriksa status res.ok dengan benar, mengelola 4 kondisi UI, serta membatalkan request memakai AbortController.',
      estimatedMinutes: 165,
      paragraphs: [
        'Menulis rantai `.then().then().catch()` panjang membuat alur bisnis sulit dibaca. `async`/`await` adalah sintaks modern di atas Promise yang membuat kode asinkron terbaca dari atas ke bawah seperti kode biasa. Setiap fungsi berawalan `async` selalu mengembalikan `Promise`, dan kata kunci `await` menjeda fungsi tersebut (tanpa membekukan layar browser!) sampai Promise selesai.',
        'Jebakan terbesar `fetch()` yang wajib diingat: `fetch()` TIDAK melempar error ke `catch` ketika server membalas status HTTP 400, 404, atau 500! Selama paket balasan HTTP berhasil pulang dari server, `fetch()` menganggapnya selesai dengan `res.ok === false`. Oleh sebab itu, selalu tulis penjaga `if (!res.ok) throw new Error(...)` sebelum memanggil `await res.json()`.',
        'Saat memanggil API untuk menampilkan katalog produk TokoKarsa, rancang selalu 4 kondisi UI agar pengguna tidak bingung: `loading` (sedang memuat), `error` (gagal memuat + pesan jelas), `empty` (berhasil tapi daftar produk kosong `[]`), dan `ready` (data siap tampil). Bungkus prosesnya dalam `try/catch/finally` dan selalu matikan indikator `loading` di dalam blok `finally`!',
        'Terakhir, jika pengguna pindah halaman atau mengetik ulang kata kunci pencarian sebelum request lama selesai, kita dapat membatalkan request lama tersebut memakai `AbortController`. Kirimkan `{ signal: controller.signal }` ke `fetch()`. Saat `controller.abort()` dipanggil, `fetch()` akan reject dengan error bernama `AbortError`—tangkap kondisi `err.name === "AbortError"` agar pembatalan sengaja tidak dianggap error sistem.',
      ],
      analogy:
        'Bayangkan menelepon kurir (`fetch`). Jika telepon tersambung tetapi kurir berkata "Maaf, barang habis (404)", panggilan itu tetap tersambung—kamu sendiri yang harus mengecek isi kabarnya (`if (!res.ok)`). `AbortController` seperti tombol tutup telepon jika kamu berubah pikiran sebelum kurir selesai bicara.',
      bullets: [
        'Fungsi `async` selalu mengembalikan `Promise`; gunakan `await` untuk menunggu `fetch()` dan `res.json()`.',
        'Wajib periksa `if (!res.ok)` karena status 4xx/5xx tidak otomatis masuk ke blok `catch`.',
        'Tangani 4 kondisi tampilan secara lengkap: `loading`, `error`, `empty`, dan `ready`.',
        'Matikan `loading = false` di `finally`, dan gunakan `AbortController` untuk membatalkan request yang sudah tidak relevan.',
      ],
      table: {
        caption: '4 Kondisi UI & Penanganan Status fetch()',
        headers: ['Kondisi', 'Pemicu', 'Yang Ditampilkan ke Pengguna'],
        rows: [
          ['`loading`', 'Request `fetch()` sedang menunggu respons', 'Indikator "Sedang memuat katalog..."'],
          ['`error`', 'Offline, CORS, atau `!res.ok` (404/500)', 'Pesan kesalahan jelas + tombol coba lagi'],
          ['`empty`', 'Respons 200 OK tetapi array produk `[]`', '"Belum ada produk yang tersedia"'],
          ['`ready`', 'Respons 200 OK dan ada >= 1 produk', 'Daftar kartu produk TokoKarsa'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Pemanggil API fetch() Aman dengan AbortController',
        language: 'javascript',
        caption: 'Pola produksi JavaScript murni untuk mengambil katalog atau mengirim data ke API.',
        lines: [
          {
            code: 'async function ambilKatalog(url, signal) {',
            syntaxFocus: 'Deklarasi async Function + Parameter signal',
            explanation: 'async mengizinkan kata kunci await di dalam fungsi; signal dipakai untuk membatalkan request bila perlu.',
            whyUsed: 'Membungkus seluruh alur komunikasi API dalam satu fungsi rapi.',
          },
          {
            code: '  const res = await fetch(url, { signal });',
            syntaxFocus: 'await fetch(url, { signal })',
            explanation: 'Mengirim request GET dan menunggu header balasan tanpa membekukan halaman.',
            whyUsed: 'Menghubungkan request ke AbortController milik pemanggil.',
          },
          {
            code: '  if (!res.ok) {',
            syntaxFocus: 'Guard Wajib res.ok',
            explanation: 'res.ok bernilai true hanya untuk status HTTP 200–299.',
            whyUsed: 'Mencegah status 404/500 dianggap berhasil lalu merusak tampilan katalog.',
          },
          {
            code: '    throw new Error("HTTP " + res.status);',
            syntaxFocus: 'Melempar Error HTTP Terkontrol',
            explanation: 'Mengubah kegagalan status HTTP menjadi objek Error yang bisa ditangkap catch.',
            whyUsed: 'Menyatukan jalur error jaringan dan error HTTP.',
          },
          {
            code: '  }',
            syntaxFocus: 'Akhir Guard HTTP',
            explanation: 'Baris sesudahnya hanya berjalan bila status HTTP benar-benar 2xx.',
            whyUsed: 'Menjamin res.json() aman dibaca sebagai data sukses.',
          },
          {
            code: '  return await res.json();',
            syntaxFocus: 'Await Kedua untuk Body JSON',
            explanation: 'Membaca stream body JSON juga asinkron sehingga perlu await sebelum dikembalikan.',
            whyUsed: 'Memastikan error parsing JSON tetap tertangkap try/catch pemanggil.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup Fungsi async',
            explanation: 'Nilai kembalian otomatis dibungkus ke dalam Promise.',
            whyUsed: 'Pemanggil dapat langsung memakai await ambilKatalog(...).',
          },
        ],
      },
      exercises: [
        {
          id: 'f09-m7-ex1',
          title: 'Tambahkan Guard if (!res.ok) pada fetch()',
          instruction:
            'Lengkapi fungsi `ambilProduk(fetchFn, url)` agar memeriksa `if (!res.ok)` lalu melempar `new Error("HTTP " + res.status)`, dan jika aman mengembalikan `await res.json()`.',
          difficulty: 1,
          starterCode: `async function ambilProduk(fetchFn, url) {
  const res = await fetchFn(url);
  // Tambahkan guard if (!res.ok) di sini
  return await res.json();
}

const okFetch = async () => ({ ok: true, status: 200, json: async () => ({ total: 3 }) });
const failFetch = async () => ({ ok: false, status: 404, json: async () => ({}) });

const data = await ambilProduk(okFetch, "/produk");
console.log("Total:", data.total);

try {
  await ambilProduk(failFetch, "/hilang");
} catch (err) {
  console.log("Gagal:", err.message);
}`,
          expectedOutput: ['Total: 3', 'Gagal: HTTP 404'],
          hints: [
            'Cek if (!res.ok) tepat setelah const res = await fetchFn(url);.',
            'Di dalam blok if, tulis throw new Error("HTTP " + res.status);.',
          ],
          solution: `async function ambilProduk(fetchFn, url) {
  const res = await fetchFn(url);
  if (!res.ok) {
    throw new Error("HTTP " + res.status);
  }
  return await res.json();
}

const okFetch = async () => ({ ok: true, status: 200, json: async () => ({ total: 3 }) });
const failFetch = async () => ({ ok: false, status: 404, json: async () => ({}) });

const data = await ambilProduk(okFetch, "/produk");
console.log("Total:", data.total);

try {
  await ambilProduk(failFetch, "/hilang");
} catch (err) {
  console.log("Gagal:", err.message);
}`,
        },
        {
          id: 'f09-m7-ex2',
          title: 'Matikan Status Loading di Blok finally',
          instruction:
            'Lengkapi `muatData(fetchFn)` agar selalu mengubah `state.loading = false` di dalam `finally`, baik saat pemanggilan berhasil maupun gagal.',
          difficulty: 2,
          starterCode: `async function muatData(fetchFn) {
  const state = { loading: true, pesan: "" };
  try {
    const res = await fetchFn();
    if (!res.ok) throw new Error("Server sibuk");
    state.pesan = "Data siap";
    // Jangan hanya mematikan loading di sini!
    state.loading = false;
  } catch (err) {
    state.pesan = err.message;
  }
  return state;
}

const gagalFetch = async () => ({ ok: false, status: 500 });
const hasil = await muatData(gagalFetch);
console.log("Loading:", hasil.loading, "| Pesan:", hasil.pesan);`,
          expectedOutput: ['Loading: false | Pesan: Server sibuk'],
          hints: [
            'Saat error dilempar, baris di bawahnya di dalam blok try dilewati.',
            'Pindahkan state.loading = false; ke dalam blok finally { state.loading = false; }.',
          ],
          solution: `async function muatData(fetchFn) {
  const state = { loading: true, pesan: "" };
  try {
    const res = await fetchFn();
    if (!res.ok) throw new Error("Server sibuk");
    state.pesan = "Data siap";
  } catch (err) {
    state.pesan = err.message;
  } finally {
    state.loading = false;
  }
  return state;
}

const gagalFetch = async () => ({ ok: false, status: 500 });
const hasil = await muatData(gagalFetch);
console.log("Loading:", hasil.loading, "| Pesan:", hasil.pesan);`,
        },
        {
          id: 'f09-m7-ex3',
          title: '4 Kondisi UI & Pembatalan AbortController',
          instruction:
            'Lengkapi `muatKatalogUI(fetchFn, signal)` agar mengembalikan `"empty"` bila `items.length === 0`, `"ready"` bila ada produk, `"aborted"` bila `err.name === "AbortError"`, dan `"error"` untuk kegagalan lainnya.',
          difficulty: 3,
          starterCode: `async function muatKatalogUI(fetchFn, signal) {
  try {
    const res = await fetchFn({ signal });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const items = await res.json();
    // Kembalikan "empty" jika array kosong, selain itu "ready"
    return "ready";
  } catch (err) {
    // Kembalikan "aborted" jika err.name === "AbortError", selain itu "error"
    return "error";
  }
}

const kosongFetch = async () => ({ ok: true, status: 200, json: async () => [] });
const isiFetch = async () => ({ ok: true, status: 200, json: async () => ["Kopi"] });
const abortFetch = async ({ signal }) => {
  if (signal && signal.aborted) {
    const err = new Error("Dibatalkan");
    err.name = "AbortError";
    throw err;
  }
  return { ok: true, status: 200, json: async () => ["Kopi"] };
};

const controller = new AbortController();
controller.abort();

console.log(await muatKatalogUI(kosongFetch));
console.log(await muatKatalogUI(isiFetch));
console.log(await muatKatalogUI(abortFetch, controller.signal));`,
          expectedOutput: ['empty', 'ready', 'aborted'],
          hints: [
            'Setelah const items = await res.json(); gunakan return items.length === 0 ? "empty" : "ready";.',
            'Di dalam catch (err), periksa if (err.name === "AbortError") return "aborted"; lalu return "error";.',
          ],
          solution: `async function muatKatalogUI(fetchFn, signal) {
  try {
    const res = await fetchFn({ signal });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const items = await res.json();
    return items.length === 0 ? "empty" : "ready";
  } catch (err) {
    if (err.name === "AbortError") {
      return "aborted";
    }
    return "error";
  }
}

const kosongFetch = async () => ({ ok: true, status: 200, json: async () => [] });
const isiFetch = async () => ({ ok: true, status: 200, json: async () => ["Kopi"] });
const abortFetch = async ({ signal }) => {
  if (signal && signal.aborted) {
    const err = new Error("Dibatalkan");
    err.name = "AbortError";
    throw err;
  }
  return { ok: true, status: 200, json: async () => ["Kopi"] };
};

const controller = new AbortController();
controller.abort();

console.log(await muatKatalogUI(kosongFetch));
console.log(await muatKatalogUI(isiFetch));
console.log(await muatKatalogUI(abortFetch, controller.signal));`,
        },
      ],
      pitfalls: [
        {
          title: 'Lupa memeriksa res.ok saat memanggil fetch()',
          mistake:
            'Menganggap blok `catch` otomatis menangkap status 404/500, sehingga respons error server justru diolah seolah daftar produk berhasil dimuat.',
          industryFix:
            'Selalu tulis `if (!res.ok) throw new Error("HTTP " + res.status);` tepat sesudah `await fetch(...)`.',
        },
        {
          title: 'Lupa mematikan loading di finally atau lupa await sebelum res.json()',
          mistake:
            'Mematikan `loading = false` hanya di akhir blok `try` (membuat tombol macet saat error), atau menulis `return res.json()` tanpa `await` di dalam `try/catch`.',
          industryFix:
            'Pindahkan `loading = false` ke `finally`, dan selalu tulis `return await res.json();` di dalam blok `try`.',
        },
      ],
    },
  ],
  challenge: {
    title: 'Lengkapi Mesin Katalog & Pemanggil API Aman',
    fileName: 'katalogApi.js',
    language: 'javascript',
    context:
      'Isi 6 bagian kosong pada sintaks nullish coalescing (??), akumulasi reduce imutabel, dan fungsi async/await dengan fetch() serta guard res.ok.',
    lines: [
      {
        lineNumber: 1,
        parts: [
          { type: 'text', value: 'function hitungTotal(items, diskon) {' },
        ],
      },
      {
        lineNumber: 2,
        parts: [
          { type: 'text', value: '  const potongan = diskon ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: ' 0;' },
        ],
      },
      {
        lineNumber: 3,
        parts: [
          { type: 'text', value: '  const subtotal = items.' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: '((sum, item) => sum + item.price * item.qty, 0);' },
        ],
      },
      {
        lineNumber: 4,
        parts: [
          { type: 'text', value: '  return Math.max(0, subtotal - potongan);' },
        ],
      },
      {
        lineNumber: 5,
        parts: [{ type: 'text', value: '}' }],
      },
      {
        lineNumber: 6,
        parts: [{ type: 'text', value: '' }],
      },
      {
        lineNumber: 7,
        parts: [
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: ' function kirimPesanan(fetchFn, payload) {' },
        ],
      },
      {
        lineNumber: 8,
        parts: [
          { type: 'text', value: '  const res = ' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: ' fetchFn("/api/orders", {' },
        ],
      },
      {
        lineNumber: 9,
        parts: [{ type: 'text', value: '    method: "POST",' }],
      },
      {
        lineNumber: 10,
        parts: [
          { type: 'text', value: '    headers: { "Content-Type": "application/json" },' },
        ],
      },
      {
        lineNumber: 11,
        parts: [
          { type: 'text', value: '    body: JSON.' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: '(payload),' },
        ],
      },
      {
        lineNumber: 12,
        parts: [{ type: 'text', value: '  });' }],
      },
      {
        lineNumber: 13,
        parts: [
          { type: 'text', value: '  if (!res.' },
          { type: 'blank', blankId: 'b6' },
          { type: 'text', value: ') throw new Error("HTTP " + res.status);' },
        ],
      },
      {
        lineNumber: 14,
        parts: [{ type: 'text', value: '  return await res.json();' }],
      },
      {
        lineNumber: 15,
        parts: [{ type: 'text', value: '}' }],
      },
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'operator',
        acceptedAnswers: ['??'],
        hint: 'Operator Nullish Coalescing yang aman untuk angka 0.',
        widthCh: 10,
      },
      b2: {
        id: 'b2',
        placeholder: 'method array',
        acceptedAnswers: ['reduce'],
        hint: 'Method array untuk merangkum seluruh item menjadi satu angka subtotal.',
        widthCh: 14,
      },
      b3: {
        id: 'b3',
        placeholder: 'kata kunci',
        acceptedAnswers: ['async'],
        hint: 'Kata kunci sebelum function agar bisa memakai await di dalamnya.',
        widthCh: 12,
      },
      b4: {
        id: 'b4',
        placeholder: 'kata kunci',
        acceptedAnswers: ['await'],
        hint: 'Kata kunci untuk menunggu Promise fetch selesai.',
        widthCh: 12,
      },
      b5: {
        id: 'b5',
        placeholder: 'method JSON',
        acceptedAnswers: ['stringify'],
        hint: 'Mengubah objek JavaScript menjadi teks JSON untuk body POST.',
        widthCh: 13,
      },
      b6: {
        id: 'b6',
        placeholder: 'properti',
        acceptedAnswers: ['ok'],
        hint: 'Properti boolean yang bernilai true hanya untuk status HTTP 200–299.',
        widthCh: 10,
      },
    },
    expectedOutput: [
      '[ES6] Operator ?? menjaga diskon 0 tetap utuh',
      '[ARRAY] reduce(..., 0) aman untuk keranjang kosong maupun berisi',
      '[FETCH] Guard if (!res.ok) aktif untuk menangkap status 4xx/5xx',
    ],
  },
  scratchMission: {
    title: 'Bangun Modul Katalog Produk Asinkron (4 Kondisi UI + Custom Error)',
    milestoneName: 'Milestone 09 · Katalog Produk API Publik & Penanganan Error Asinkron',
    scenario:
      'Susun file JavaScript murni yang memiliki Custom Error, fungsi ringkasan katalog imutabel, dan fungsi async pemuat katalog lengkap dengan guard res.ok, 4 kondisi UI (loading, empty, ready, error), serta penanganan AbortController.',
    fileName: 'katalog-api.js',
    requirements: [
      'Buat class ApiHttpError extends Error dengan properti status.',
      'Buat fungsi hitungRingkasanKatalog(items) memakai .reduce(..., 0) dan Math.round() tanpa mutasi.',
      'Buat fungsi async muatKatalog(fetchFn, signal) dengan try/catch/finally dan pemeriksaan if (!res.ok) throw new ApiHttpError(...).',
      'Kembalikan 4 status UI secara tepat: empty (array kosong), ready (ada data), aborted (AbortError), dan error (kegagalan lain).',
      'Jalankan skenario uji dengan fakeFetch lokal agar mencetak status ready, empty, HTTP 500, dan AbortError.',
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Buat Custom Error ApiHttpError',
        instruction:
          'Deklarasikan class ApiHttpError extends Error dengan konstruktor (pesan, status) yang memanggil super(pesan) serta menyetel this.name dan this.status.',
        whyItMatters:
          'Memudahkan blok catch membedakan error HTTP dari server dengan error jaringan maupun AbortError.',
        syntaxTip: 'class ApiHttpError extends Error { constructor(pesan, status) { super(pesan); this.status = status; } }',
        ruleIds: ['r1'],
      },
      {
        stepNumber: 2,
        title: 'Tulis Ringkasan Katalog Imutabel',
        instruction:
          'Gunakan items.reduce((acc, item) => acc + item.price, 0) untuk total harga, lalu hitung rata-rata dengan Math.round() dan hindari mutasi array asli.',
        whyItMatters:
          'Nilai awal 0 mencegah crash saat katalog kosong, sedangkan Math.round() menjaga harga Rupiah tetap bilangan bulat.',
        syntaxTip: 'const totalHarga = items.reduce((acc, item) => acc + (item.price ?? 0), 0);',
        ruleIds: ['r2', 'r3'],
      },
      {
        stepNumber: 3,
        title: 'Rakit Fungsi async muatKatalog()',
        instruction:
          'Tambahkan try/catch/finally, panggil await fetchFn({ signal }), cek if (!res.ok) throw new ApiHttpError(...), dan baca await res.json().',
        whyItMatters:
          'Status 4xx/5xx tidak otomatis masuk catch, dan status loading wajib dimatikan di dalam finally.',
        syntaxTip: 'if (!res.ok) throw new ApiHttpError("HTTP " + res.status, res.status);',
        ruleIds: ['r4', 'r5', 'r6'],
      },
      {
        stepNumber: 4,
        title: 'Tangani empty, ready, AbortError & Jalankan Simulasi',
        instruction:
          'Bedakan err.name === "AbortError" vs ApiHttpError di catch, cek items.length === 0 untuk "empty", lalu uji seluruh skenario dengan AbortController.',
        whyItMatters:
          'Empat kondisi UI menjamin kasir selalu mendapat umpan balik yang jujur di semua keadaan jaringan.',
        syntaxTip: 'if (err.name === "AbortError") { status = "aborted"; }',
        ruleIds: ['r7', 'r8'],
      },
    ],
    starterCode: `// Milestone 09: Katalog Produk API Publik (JavaScript Modern & Async)
// Ikuti Langkah 1 sampai 4 pada panel panduan di sebelah kiri.
`,
    solutionCode: `class ApiHttpError extends Error {
  constructor(pesan, status) {
    super(pesan);
    this.name = "ApiHttpError";
    this.status = status;
  }
}

function hitungRingkasanKatalog(items) {
  const jumlah = items.length;
  const totalHarga = items.reduce((acc, item) => acc + (item.price ?? 0), 0);
  const rataHarga = jumlah === 0 ? 0 : Math.round(totalHarga / jumlah);
  return { jumlah, totalHarga, rataHarga };
}

async function muatKatalog(fetchFn, signal) {
  const state = { status: "loading", items: [], error: "" };
  try {
    const res = await fetchFn({ signal });
    if (!res.ok) {
      throw new ApiHttpError("Gagal memuat katalog (HTTP " + res.status + ")", res.status);
    }
    const data = await res.json();
    const items = Array.isArray(data.products) ? [...data.products] : [];
    state.items = items;
    state.status = items.length === 0 ? "empty" : "ready";
  } catch (err) {
    if (err && err.name === "AbortError") {
      state.status = "aborted";
      state.error = "Permintaan dibatalkan";
    } else if (err instanceof ApiHttpError) {
      state.status = "error";
      state.error = err.message;
    } else {
      state.status = "error";
      state.error = "Koneksi bermasalah";
    }
  } finally {
    state.selesai = true;
  }
  return state;
}

const fetchReady = async () => ({
  ok: true,
  status: 200,
  json: async () => ({ products: [{ id: 1, name: "Kopi", price: 45000 }, { id: 2, name: "Teh", price: 18000 }] }),
});
const fetchEmpty = async () => ({ ok: true, status: 200, json: async () => ({ products: [] }) });
const fetchFail = async () => ({ ok: false, status: 500, json: async () => ({}) });
const fetchAbort = async ({ signal }) => {
  if (signal && signal.aborted) {
    const err = new Error("Aborted");
    err.name = "AbortError";
    throw err;
  }
  return fetchReady();
};

const s1 = await muatKatalog(fetchReady);
const ringkas = hitungRingkasanKatalog(s1.items);
console.log("READY:", s1.status, "| Jumlah:", ringkas.jumlah, "| Rata:", ringkas.rataHarga);

const s2 = await muatKatalog(fetchEmpty);
console.log("EMPTY:", s2.status, "| Jumlah:", s2.items.length);

const s3 = await muatKatalog(fetchFail);
console.log("ERROR:", s3.status, "|", s3.error);

const controller = new AbortController();
controller.abort();
const s4 = await muatKatalog(fetchAbort, controller.signal);
console.log("ABORT:", s4.status, "| Selesai:", s4.selesai);`,
    rules: [
      {
        id: 'r1',
        label: 'Membuat class ApiHttpError extends Error',
        anyPatterns: ['class ApiHttpError extends Error'],
        allPatterns: ['super(', 'this.status'],
      },
      {
        id: 'r2',
        label: 'Menghitung total memakai .reduce(..., 0) dan Math.round()',
        anyPatterns: ['.reduce('],
        allPatterns: ['Math.round'],
      },
      {
        id: 'r3',
        label: 'Memakai operator nullish coalescing ?? atau spread [...]',
        anyPatterns: ['??', '[...'],
      },
      {
        id: 'r4',
        label: 'Mendefinisikan fungsi async muatKatalog dengan await fetchFn',
        anyPatterns: ['async function muatKatalog'],
        allPatterns: ['await fetchFn'],
      },
      {
        id: 'r5',
        label: 'Memeriksa guard if (!res.ok) dan melempar ApiHttpError',
        anyPatterns: ['!res.ok'],
        allPatterns: ['new ApiHttpError('],
      },
      {
        id: 'r6',
        label: 'Menangani alur dengan try / catch / finally',
        anyPatterns: ['try'],
        allPatterns: ['catch', 'finally'],
      },
      {
        id: 'r7',
        label: 'Menangani 4 kondisi UI (loading, empty, ready, error)',
        anyPatterns: ['"loading"', "'loading'"],
        patternGroups: [
          ['"ready"', "'ready'"],
          ['"empty"', "'empty'"],
          ['"error"', "'error'"],
        ],
      },
      {
        id: 'r8',
        label: 'Mendukung pembatalan AbortController / AbortError',
        anyPatterns: ['AbortController'],
        allPatterns: ['AbortError'],
      },
    ],
    expectedOutput: [
      'READY: ready | Jumlah: 2 | Rata: 31500',
      'EMPTY: empty | Jumlah: 0',
      'ERROR: error | Gagal memuat katalog (HTTP 500)',
      'ABORT: aborted | Selesai: true',
    ],
  },
  quiz: [
    {
      id: 'f09-q1',
      question:
        'Apa yang terjadi bila kamu menulis `const b = a; b.price = 1000;` ketika `a` adalah objek `{ price: 50000 }`?',
      options: [
        'a.price ikut berubah menjadi 1000 karena objek disalin berdasarkan alamat memori (referensi)',
        'Hanya b.price yang berubah, a.price tetap 50000',
        'JavaScript melempar SyntaxError',
        'a berubah menjadi undefined',
      ],
      correctIndex: 0,
      explanation:
        'Objek dan Array adalah tipe referensi. Untuk membuat salinan independen tingkat atas, gunakan `{ ...a }` atau `[...arr]`.',
    },
    {
      id: 'f09-q2',
      question:
        'Apa hasil dari `const stok = 0; console.log(stok || 10, stok ?? 10);`?',
      options: ['0, 0', '10, 0', '10, 10', '0, 10'],
      correctIndex: 1,
      explanation:
        'Operator `||` menganggap `0` falsy sehingga menimpanya menjadi `10`, sedangkan `??` hanya mengganti `null`/`undefined` sehingga angka `0` tetap utuh.',
    },
    {
      id: 'f09-q3',
      question:
        'Mengapa `const salinan = [...katalog].sort((a, b) => a.harga - b.harga)` lebih aman daripada `katalog.sort()`?',
      options: [
        'Karena `[...katalog]` mengurutkan 10x lebih cepat di GPU',
        'Karena `sort()` bawaan tanpa argumen hanya bekerja pada array kosong',
        'Karena `[...katalog]` mencegah mutasi array asli dan komparator memastikan urutan angka secara numerik',
        'Karena `katalog.sort()` selalu mengembalikan `undefined`',
      ],
      correctIndex: 2,
      explanation:
        'Tanpa salinan `[...katalog]` array asli akan berubah urutan, dan tanpa komparator `(a, b) => a.harga - b.harga` angka diurutkan secara alfabetis (`10` sebelum `2`).',
    },
    {
      id: 'f09-q4',
      question:
        'Apa isi dari `package.json` agar Node.js mengizinkan sintaks `import`/`export` di dalam file `.js`?',
      options: [
        '"module": "strict"',
        '"importMode": true',
        '"es6": "enabled"',
        '"type": "module"',
      ],
      correctIndex: 3,
      explanation:
        'Properti `"type": "module"` memberi tahu Node.js bahwa file `.js` di dalam proyek memakai standar ES Modules.',
    },
    {
      id: 'f09-q5',
      question:
        'Folder manakah yang WAJIB dimasukkan ke dalam `.gitignore` saat menggunakan npm?',
      options: ['node_modules/', 'package.json', 'package-lock.json', 'src/'],
      correctIndex: 0,
      explanation:
        '`node_modules/` berukuran besar dan bisa dipasang ulang kapan saja lewat `npm install`, sedangkan `package.json` dan `package-lock.json` wajib disimpan di Git.',
    },
    {
      id: 'f09-q6',
      question: 'Kapan blok `finally` pada `try / catch / finally` dijalankan?',
      options: [
        'Hanya saat kode di dalam `try` berhasil tanpa error',
        'Selalu dijalankan baik saat `try` berhasil maupun saat terjadi error di `catch`',
        'Hanya saat `catch` gagal menangani error',
        'Hanya ketika `throw` dipanggil dua kali',
      ],
      correctIndex: 1,
      explanation:
        'Blok `finally` selalu dieksekusi di akhir—tempat terbaik mematikan indikator `loading = false` agar UI tidak pernah macet.',
    },
    {
      id: 'f09-q7',
      question:
        'Urutan output `console.log` manakah yang benar untuk potongan kode Event Loop berikut?',
      codeSnippet: `console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");`,
      options: ['1, 2, 3, 4', '1, 4, 2, 3', '1, 4, 3, 2', '1, 3, 4, 2'],
      correctIndex: 2,
      explanation:
        'Call Stack sinkron (`1`, `4`) selesai lebih dulu, lalu Microtask Queue (`Promise` → `3`) selalu dikuras sebelum Macrotask Queue (`setTimeout` → `2`).',
    },
    {
      id: 'f09-q8',
      question:
        'Method Promise manakah yang tepat untuk menjalankan dua permintaan API independen secara paralel?',
      options: ['Promise.seq()', 'Promise.sync()', 'Promise.chain()', 'Promise.all()'],
      correctIndex: 3,
      explanation:
        '`Promise.all([p1, p2])` memulai keduanya bersamaan dan mengembalikan array hasil sesuai urutan masuknya.',
    },
    {
      id: 'f09-q9',
      question:
        'Server membalas HTTP status `404 Not Found` saat memanggil `await fetch("/api/produk")`. Apa yang terjadi?',
      options: [
        'fetch() otomatis masuk ke blok catch',
        'fetch() tetap resolve dengan `res.ok === false`, sehingga wajib dicek manual dengan `if (!res.ok)`',
        'Browser otomatis mengulang request 3 kali',
        'Promise berhenti selamanya pada status pending',
      ],
      correctIndex: 1,
      explanation:
        '`fetch()` hanya reject saat kegagalan jaringan/pembatalan. Status 4xx/5xx tetap resolve dengan `res.ok === false`.',
    },
    {
      id: 'f09-q10',
      question:
        'Apa fungsi utama `AbortController` saat memanggil `fetch()`?',
      options: [
        'Mempercepat ukuran file JSON dari server',
        'Mengubah respons HTML menjadi JSON secara otomatis',
        'Membatalkan request yang sudah tidak relevan agar memicu `AbortError`',
        'Menghapus data di dalam `localStorage`',
      ],
      correctIndex: 2,
      explanation:
        'Dengan meneruskan `{ signal: controller.signal }` ke `fetch()`, kita dapat memanggil `controller.abort()` untuk membatalkan request yang menggantung atau kedaluwarsa.',
    },
  ],
};
