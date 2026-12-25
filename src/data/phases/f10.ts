import type { RawPhaseModule } from '../../types';

export const PHASE_F10: RawPhaseModule = {
  id: 10,
  blockId: 'C',
  status: 'ready',
  layer: 'Blok C · Frontend Modern',
  title: 'TypeScript',
  shortTitle: 'TypeScript',
  subtitle:
    'Lapisan keamanan tipe statis di atas JavaScript: setup tsc & tipe dasar, object/array/optional/readonly serta type vs interface, union/literal/discriminated union & narrowing, fungsi bertipe & generics, utility types & unknown vs any, hingga migrasi proyek keranjang JS ke TS.',
  estimatedMinutes: 720,
  posMilestone: 'Mesin keranjang TypeScript ketat (Zero any) hasil migrasi dari proyek JS',
  objectives: [
    'Memahami manfaat TypeScript (compile-time vs runtime), memasang typescript/tsc, dan memakai tipe dasar serta type inference.',
    'Menulis kontrak data objek, array, tuple, properti opsional (?), readonly, serta memilih secara tepat antara type dan interface.',
    'Menggunakan union type, string literal union, discriminated union, dan type narrowing (typeof, in, instanceof, === null) untuk mencegah bug logika.',
    'Menulis fungsi bertipe (parameter, return, callback, Promise<T>) dan generics dasar (<T>) agar kontrak dapat dipakai ulang tanpa kehilangan keamanan tipe.',
    'Memakai utility types (Pick, Omit, Partial, Record), menolak tipe any, serta memvalidasi data unknown/JSON API saat runtime.',
    'Memigrasikan proyek JavaScript (seperti keranjang F07/F09) ke TypeScript ketat langkah demi langkah.',
  ],
  submodules: [
    {
      id: 'f10-m1',
      code: '10.1',
      title: 'Kenapa TypeScript & Setup (tsc, Tipe Dasar & Type Inference)',
      summary:
        'Setelah ini kamu bisa menjelaskan perbedaan compile-time vs runtime, memahami setup tsc dengan strict mode, serta menulis tipe dasar dan memanfaatkan type inference.',
      estimatedMinutes: 100,
      paragraphs: [
        'Di JavaScript biasa, kesalahan seperti salah ketik `produk.prize` (seharusnya `produk.price`) atau menjumlahkan `"45000" + 5000` (menjadi `"450005000"`) baru ketahuan saat aplikasi dijalankan pengguna. TypeScript (TS) adalah superset JavaScript yang menambahkan pemeriksa tipe statis sebelum kode dijalankan. Semua kode JavaScript yang valid juga valid di TypeScript, namun editor langsung memberi garis merah begitu ada tipe data yang tidak cocok.',
        'Prinsip terpenting yang wajib dipahami sejak hari pertama: pemeriksaan TypeScript hanya terjadi saat **compile-time** (ketika kita menulis kode atau menjalankan `npx tsc --noEmit`). Saat kode diubah menjadi JavaScript untuk dijalankan di browser atau Node.js (**runtime**), seluruh anotasi tipe dihapus bersih tanpa menyisakan beban performa.',
        'Untuk menyiapkan proyek TypeScript mandiri, cukup pasang `npm install -D typescript tsx @types/node`, buat `tsconfig.json` dengan `"strict": true` dan `"noEmit": true` (bila hanya ingin memeriksa tipe tanpa membuat file `.js`), lalu jalankan `npx tsc --noEmit`.',
        'Lima tipe dasar harian adalah `string`, `number`, `boolean`, `null`, dan `undefined`. Kabar baiknya: kamu tidak harus menulis anotasi di setiap baris! Saat kamu menulis `const harga = 45000;`, TypeScript otomatis menebak (type inference) bahwa `harga` bertipe `number`. Tulis anotasi eksplisit terutama pada variabel kosong, parameter fungsi, atau kontrak yang ingin dikunci tegas.',
      ],
      analogy:
        'TypeScript seperti pemeriksa ejaan dan satuan di meja kasir sebelum struk dicetak: kalau seseorang tidak sengaja mengisi harga dengan teks `"45000"` alih-alih angka `45000`, pemeriksa langsung menyalakan lampu merah saat masih diketik (compile-time). Begitu kertas struk dicetak ke pelanggan (runtime), coretan pemeriksa tidak ikut tercetak.',
      bullets: [
        'TypeScript menangkap typo nama properti dan salah tipe data saat compile-time, sebelum kode berjalan.',
        'Seluruh anotasi tipe dihapus saat berubah menjadi JavaScript (zero runtime overhead).',
        'Aktifkan `"strict": true` di `tsconfig.json` dan periksa proyek dengan `npx tsc --noEmit`.',
        'Andalkan type inference untuk variabel biasa (`const qty = 2`); tulis tipe eksplisit pada parameter atau kontrak penting.',
      ],
      table: {
        caption: 'Tipe Dasar TypeScript & Contoh pada TokoKarsa',
        headers: ['Tipe', 'Contoh Deklarasi', 'Kegunaan'],
        rows: [
          ['`string`', '`const nama: string = "Kopi";`', 'Nama produk, SKU, label status'],
          ['`number`', '`const harga: number = 45000;`', 'Harga Rupiah bulat, qty, stok'],
          ['`boolean`', '`const member: boolean = true;`', 'Flag status aktif/diskon member'],
          ['`null` / `undefined`', '`const catatan: null = null;`', 'Menandai nilai sengaja kosong atau belum ada'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Tipe Dasar & Type Inference',
        language: 'typescript',
        caption: 'Bandingkan anotasi eksplisit dengan type inference bawaan TypeScript.',
        lines: [
          {
            code: 'const sku: string = "KOP-01";',
            syntaxFocus: 'Anotasi Eksplisit : string',
            explanation: 'Mengunci variabel sku agar hanya boleh berisi teks.',
            whyUsed: 'Memberi batas jelas ketika kita ingin tipe data eksplisit sejak awal.',
          },
          {
            code: 'const harga = 45000;',
            syntaxFocus: 'Type Inference (Otomatis number)',
            explanation: 'Tanpa menulis : number, TypeScript otomatis menyimpulkan harga bertipe number.',
            whyUsed: 'Menjaga kode tetap ringkas namun tetap aman tipe.',
          },
          {
            code: 'const isMember: boolean = true;',
            syntaxFocus: 'Tipe boolean',
            explanation: 'Hanya menerima nilai true atau false, bukan "ya" atau 1.',
            whyUsed: 'Menghindari salah pakai string "false" yang dianggap truthy.',
          },
          {
            code: 'const diskon: number = isMember ? 5000 : 0;',
            syntaxFocus: 'Ekspresi Ternary Bertipe number',
            explanation: 'Kedua cabang menghasilkan angka sehingga cocok dengan tipe : number.',
            whyUsed: 'Memastikan perhitungan harga tidak pernah bercampur dengan teks.',
          },
          {
            code: 'const total: number = harga - diskon;',
            syntaxFocus: 'Operasi Aritmetika Aman',
            explanation: 'Kompiler memastikan kedua sisi adalah number sebelum dikurangkan.',
            whyUsed: 'Mencegah bug penggabungan string tak sengaja saat checkout.',
          },
          {
            code: 'console.log(sku, total);',
            syntaxFocus: 'Output Runtime JavaScript',
            explanation: 'Saat dijalankan, seluruh anotasi : string / : number / : boolean sudah hilang.',
            whyUsed: 'Membuktikan TypeScript bekerja tanpa mengubah perilaku JavaScript.',
          },
        ],
      },
      exercises: [
        {
          id: 'f10-m1-ex1',
          title: 'Tambahkan Anotasi Tipe Dasar Produk',
          language: 'typescript',
          instruction:
            'Tambahkan anotasi tipe eksplisit (`: string`, `: number`, `: boolean`) pada variabel `namaProduk`, `harga`, dan `tersedia`, lalu isi nilainya dengan `"Kopi Arabika"`, `45000`, dan `true` sebelum mencetak ringkasannya.',
          difficulty: 1,
          starterCode: `// Tambahkan anotasi tipe eksplisit (: string, : number, : boolean) dan isi nilainya
const namaProduk = "";
const harga = 0;
const tersedia = false;

console.log(namaProduk + " | Rp " + harga + " | Tersedia: " + tersedia);`,
          expectedOutput: ['Kopi Arabika | Rp 45000 | Tersedia: true'],
          hints: [
            'Isi namaProduk dengan "Kopi Arabika", harga dengan 45000, dan tersedia dengan true.',
            'Pastikan angka 45000 tidak dibungkus tanda kutip agar tetap bertipe number.',
          ],
          solution: `const namaProduk: string = "Kopi Arabika";
const harga: number = 45000;
const tersedia: boolean = true;

console.log(namaProduk + " | Rp " + harga + " | Tersedia: " + tersedia);`,
        },
        {
          id: 'f10-m1-ex2',
          title: 'Manfaatkan Type Inference untuk Hitungan Pajak',
          language: 'typescript',
          instruction:
            'Isi `hargaSatuan` menjadi `25000`, lalu lengkapi perhitungan `subtotal` (`hargaSatuan * qty`) dan `ppn` (11% dibulatkan dengan `Math.round()`) sambil membiarkan `qty`, `subtotal`, `ppn`, dan `grandTotal` memakai type inference otomatis.',
          difficulty: 2,
          starterCode: `const hargaSatuan: number = 0;
const qty = 2; // inference: number
// Lengkapi subtotal dan ppn (11% dibulatkan Math.round) dengan type inference
const subtotal = 0;
const ppn = 0;
const grandTotal = subtotal + ppn;

console.log("Subtotal:", subtotal, "| PPN:", ppn, "| Total:", grandTotal);`,
          expectedOutput: ['Subtotal: 50000 | PPN: 5500 | Total: 55500'],
          hints: [
            'Ubah hargaSatuan menjadi 25000, lalu isi const subtotal = hargaSatuan * qty;.',
            'Isi const ppn = Math.round(subtotal * 0.11); tanpa perlu menulis : number berulang.',
          ],
          solution: `const hargaSatuan: number = 25000;
const qty = 2;
const subtotal = hargaSatuan * qty;
const ppn = Math.round(subtotal * 0.11);
const grandTotal = subtotal + ppn;

console.log("Subtotal:", subtotal, "| PPN:", ppn, "| Total:", grandTotal);`,
        },
        {
          id: 'f10-m1-ex3',
          title: 'Tipe Nilai Kembalian pada Format Nota',
          language: 'typescript',
          instruction:
            'Lengkapi variabel `namaKasir` (`string`), `jumlahItem` (`number`), dan `sudahLunas` (`boolean`), lalu susun teks `ringkasan: string` yang sesuai dengan output.',
          difficulty: 3,
          starterCode: `const namaKasir: string = "Rani";
const jumlahItem: number = 0;
const sudahLunas: boolean = false;

const statusTeks: string = sudahLunas ? "LUNAS" : "BELUM BAYAR";
const ringkasan: string = namaKasir + " - " + jumlahItem + " item - " + statusTeks;

console.log(ringkasan);`,
          expectedOutput: ['Rani - 4 item - LUNAS'],
          hints: [
            'Ubah jumlahItem menjadi 4 dan sudahLunas menjadi true.',
            'Ternary akan otomatis memilih "LUNAS" ketika sudahLunas bernilai true.',
          ],
          solution: `const namaKasir: string = "Rani";
const jumlahItem: number = 4;
const sudahLunas: boolean = true;

const statusTeks: string = sudahLunas ? "LUNAS" : "BELUM BAYAR";
const ringkasan: string = namaKasir + " - " + jumlahItem + " item - " + statusTeks;

console.log(ringkasan);`,
        },
      ],
      pitfalls: [
        {
          title: 'Menulis anotasi tipe berlebihan di semua variabel sederhana',
          mistake:
            'Menulis `const total: number = 0; const nama: string = "Kopi";` untuk ratusan variabel literal lokal yang sebenarnya sudah jelas bagi TypeScript.',
          industryFix:
            'Biarkan type inference bekerja untuk literal lokal; fokuskan anotasi eksplisit pada parameter fungsi, return type penting, dan kontrak objek.',
        },
        {
          title: 'Mengira TypeScript ikut memeriksa data saat runtime',
          mistake:
            'Menganggap bahwa karena file ber-ekstensi `.ts`, input pengguna dari form atau server tidak mungkin salah tipe di browser.',
          industryFix:
            'Ingat bahwa tipe terhapus saat kompilasi! Data dari luar tetap wajib divalidasi dengan pengecekan runtime nyata.',
        },
      ],
    },
    {
      id: 'f10-m2',
      code: '10.2',
      title: 'Object, Array, Optional (?), readonly & type vs interface',
      summary:
        'Setelah ini kamu bisa merancang bentuk objek Product dan CartItem dengan interface maupun type, mengetik array/readonly array, serta menangani properti opsional (?) dengan aman.',
      estimatedMinutes: 120,
      paragraphs: [
        'Hampir semua data di TokoKarsa berbentuk objek (satu produk, satu item keranjang) atau array (katalog produk, isi keranjang). TypeScript memungkinkan kita mengunci bentuk objek tersebut lewat `interface` atau `type`. Dengan demikian, salah ketik properti seperti `produk.stok` (padahal namanya `stock`) langsung ditolak editor.',
        'Tambahkan tanda tanya (`?`) di belakang nama properti untuk menandakan bahwa properti itu opsional—boleh ada, boleh tidak (misalnya `discount?: number`). Karena nilainya bisa `undefined`, selalu kombinasikan dengan `?? 0` saat menghitung angka agar aman.',
        'Gunakan kata kunci `readonly` pada properti yang tidak boleh ditimpa ulang (misalnya `readonly id: number`) maupun pada array yang tidak boleh dimutasi (`readonly CartItem[]`). Dengan `readonly CartItem[]`, metode mutatif seperti `.push()` atau `.sort()` langsung ditolak oleh TypeScript—mendukung disiplin imutabilitas yang kamu pelajari di F09!',
        'Kapan memakai `interface` vs `type`? Panduan praktis: gunakan `interface` untuk bentuk objek entitas utama (`Product`, `CartItem`) karena pesannya jelas dan mudah diperluas dengan `extends`; gunakan `type` untuk alias bentuk lain, kombinasi tipe, maupun tuple seperti `[string, number]`.',
      ],
      analogy:
        '`interface Product` seperti formulir pendaftaran barang resmi: setiap kolom wajib (SKU, nama, harga, stok) harus diisi dengan jenis isian yang benar, kolom berlabel `(opsional)` (`?`) boleh dikosongkan, dan kolom bergembok (`readonly id`) tidak boleh dicoret ulang setelah dibuat.',
      bullets: [
        '`interface` ideal untuk kontrak objek entitas (`Product`, `CartItem`); `type` fleksibel untuk alias dan tuple.',
        'Properti opsional (`discount?: number`) bisa bernilai `undefined` — selalu beri fallback aman (`?? 0`).',
        '`readonly` mencegah perubahan ulang properti (`readonly id: number`) dan mencegah `.push()` pada `readonly CartItem[]`.',
        'Tuple `[string, number]` mengunci jumlah dan urutan tipe elemen di dalam array pendek.',
      ],
      table: {
        caption: 'Ringkasan Fitur Kontrak Objek & Array TypeScript',
        headers: ['Sintaks', 'Contoh', 'Efek Perlindungan'],
        rows: [
          ['`interface`', '`interface Product { name: string; }`', 'Mengunci properti wajib & tipe objek'],
          ['`prop?: Type`', '`discount?: number;`', 'Boleh tidak diisi (harus dijaga dengan `??`)'],
          ['`readonly`', '`readonly id: number;`', 'Mencegah penimpaan nilai `id` setelah objek dibuat'],
          ['`readonly T[]`', '`readonly CartItem[]`', 'Melarang mutasi `.push()`/`.pop()` langsung'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: interface, Optional (?), readonly & Array',
        language: 'typescript',
        caption: 'Perhatikan perlindungan readonly dan fallback ?? untuk properti opsional discount?.',
        lines: [
          {
            code: 'interface Product {',
            syntaxFocus: 'Deklarasi interface Entitas',
            explanation: 'Mendefinisikan cetakan baku untuk objek produk TokoKarsa.',
            whyUsed: 'Satu sumber kebenaran bentuk data yang dipakai ulang di seluruh kode.',
          },
          {
            code: '  readonly id: number;',
            syntaxFocus: 'Properti readonly',
            explanation: 'Nilai id hanya bisa diisi saat pembuatan objek dan dilarang diubah setelahnya.',
            whyUsed: 'Mencegah bug identitas produk tertimpa secara tidak sengaja.',
          },
          {
            code: '  name: string; price: number; discount?: number;',
            syntaxFocus: 'Properti Wajib & Opsional (?)',
            explanation: 'name dan price wajib ada, sedangkan discount boleh ada atau undefined.',
            whyUsed: 'Mencerminkan data nyata karena tidak semua produk sedang promo.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup interface',
            explanation: 'Mengakhiri kontrak Product.',
            whyUsed: 'Siap dipakai untuk mengetik objek maupun array Product[].',
          },
          {
            code: 'const katalog: readonly Product[] = [{ id: 1, name: "Kopi", price: 45000 }];',
            syntaxFocus: 'readonly Array (readonly Product[])',
            explanation: 'Memastikan katalog tidak dapat dimutasi dengan push/pop/sort langsung.',
            whyUsed: 'Memaksa kode tetap imutabel sejak tahap penulisan.',
          },
          {
            code: 'const hargaBersih = katalog[0].price - (katalog[0].discount ?? 0);',
            syntaxFocus: 'Guard ?? untuk Properti Opsional',
            explanation: 'Karena discount bisa undefined, ?? 0 mengubahnya aman menjadi 0.',
            whyUsed: 'Menghindari error aritmetika pada undefined atau hasil NaN.',
          },
          {
            code: 'console.log(katalog[0].name, hargaBersih);',
            syntaxFocus: 'Verifikasi Output',
            explanation: 'Mencetak Kopi 45000.',
            whyUsed: 'Membuktikan objek bertipe dan properti opsional berjalan aman.',
          },
        ],
      },
      exercises: [
        {
          id: 'f10-m2-ex1',
          title: 'Definisikan interface Product & Hitung Diskon Opsional',
          language: 'typescript',
          instruction:
            'Lengkapi objek `kopi: Product` (dengan `id`, `name`, `price`, dan `discount` opsional bernilai `5000`), lalu hitung dan cetak harga akhirnya memakai `kopi.discount ?? 0`.',
          difficulty: 1,
          starterCode: `interface Product {
  readonly id: number;
  name: string;
  price: number;
  discount?: number;
}

const kopi: Product = {
  id: 1,
  name: "Kopi Arabika",
  price: 45000,
};

const hargaAkhir = kopi.price - (kopi.discount ?? 0);
console.log(kopi.name + ": Rp " + hargaAkhir);`,
          expectedOutput: ['Kopi Arabika: Rp 40000'],
          hints: [
            'Tambahkan properti opsional discount: 5000 di dalam objek kopi.',
            'Perhatikan bahwa tanpa discount, hargaAkhir adalah 45000; dengan discount: 5000 hasilnya menjadi 40000.',
          ],
          solution: `interface Product {
  readonly id: number;
  name: string;
  price: number;
  discount?: number;
}

const kopi: Product = {
  id: 1,
  name: "Kopi Arabika",
  price: 45000,
  discount: 5000,
};

const hargaAkhir = kopi.price - (kopi.discount ?? 0);
console.log(kopi.name + ": Rp " + hargaAkhir);`,
        },
        {
          id: 'f10-m2-ex2',
          title: 'Gunakan readonly CartItem[] Tanpa Mutasi',
          language: 'typescript',
          instruction:
            'Tambahkan `itemBaru` ke dalam array `keranjangBaru` memakai spread `[...keranjang, itemBaru]` (bukan `.push()`), lalu cetak jumlah item pada array lama dan array baru.',
          difficulty: 2,
          starterCode: `type CartItem = {
  readonly productId: number;
  name: string;
  price: number;
  qty: number;
};

const keranjang: readonly CartItem[] = [
  { productId: 1, name: "Teh Melati", price: 18000, qty: 1 },
];
const itemBaru: CartItem = { productId: 2, name: "Roti", price: 15000, qty: 2 };

// Buat array baru secara imutabel memakai spread
const keranjangBaru: readonly CartItem[] = keranjang;

console.log("Lama:", keranjang.length, "| Baru:", keranjangBaru.length);`,
          expectedOutput: ['Lama: 1 | Baru: 2'],
          hints: [
            'Tipe readonly CartItem[] sengaja menolak keranjang.push(itemBaru).',
            'Ganti baris keranjangBaru menjadi: const keranjangBaru: readonly CartItem[] = [...keranjang, itemBaru];',
          ],
          solution: `type CartItem = {
  readonly productId: number;
  name: string;
  price: number;
  qty: number;
};

const keranjang: readonly CartItem[] = [
  { productId: 1, name: "Teh Melati", price: 18000, qty: 1 },
];
const itemBaru: CartItem = { productId: 2, name: "Roti", price: 15000, qty: 2 };

const keranjangBaru: readonly CartItem[] = [...keranjang, itemBaru];

console.log("Lama:", keranjang.length, "| Baru:", keranjangBaru.length);`,
        },
        {
          id: 'f10-m2-ex3',
          title: 'Tuple Label Ringkas & Array of Products',
          language: 'typescript',
          instruction:
            'Gunakan tuple `[string, number]` untuk menyimpan pasangan nama produk pertama dan total nilai stok (`price * stock`) seluruh produk di array `daftar: Product[]`.',
          difficulty: 3,
          starterCode: `interface Product {
  readonly id: number;
  name: string;
  price: number;
  stock: number;
}

const daftar: readonly Product[] = [
  { id: 1, name: "Kopi", price: 40000, stock: 3 },
  { id: 2, name: "Teh", price: 20000, stock: 4 },
];

const totalNilai = daftar.reduce((acc, item) => acc + item.price * item.stock, 0);
const ringkasan: [string, number] = ["", 0];

console.log(ringkasan[0] + " -> Rp " + ringkasan[1]);`,
          expectedOutput: ['Kopi -> Rp 200000'],
          hints: [
            'Elemen pertama tuple harus string (daftar[0].name), elemen kedua number (totalNilai).',
            'Ubah menjadi: const ringkasan: [string, number] = [daftar[0].name, totalNilai];',
          ],
          solution: `interface Product {
  readonly id: number;
  name: string;
  price: number;
  stock: number;
}

const daftar: readonly Product[] = [
  { id: 1, name: "Kopi", price: 40000, stock: 3 },
  { id: 2, name: "Teh", price: 20000, stock: 4 },
];

const totalNilai = daftar.reduce((acc, item) => acc + item.price * item.stock, 0);
const ringkasan: [string, number] = [daftar[0].name, totalNilai];

console.log(ringkasan[0] + " -> Rp " + ringkasan[1]);`,
        },
      ],
      pitfalls: [
        {
          title: 'Mengakses properti opsional dalam hitungan tanpa ??',
          mistake:
            'Menulis `item.price - item.discount` padahal `discount?: number` bisa bernilai `undefined` sehingga menghasilkan error TypeScript atau `NaN`.',
          industryFix:
            'Selalu tangani kemungkinan `undefined` dengan `item.discount ?? 0` atau `if (item.discount !== undefined)`.',
        },
        {
          title: 'Mengira readonly otomatis membekukan objek bersarang',
          mistake:
            'Menulis `readonly toko: { kota: string }` lalu berasumsi `kota` juga tidak bisa diubah.',
          industryFix:
            '`readonly` bersifat dangkal (satu tingkat). Tambahkan `readonly` pada properti dalamnya bila memang tidak boleh diubah.',
        },
      ],
    },
    {
      id: 'f10-m3',
      code: '10.3',
      title: 'Union Type, Literal Union, Discriminated Union & Type Narrowing',
      summary:
        'Setelah ini kamu bisa membatasi pilihan nilai dengan literal union, membuat discriminated union untuk hasil sukses/gagal, dan mempersempit tipe memakai type narrowing.',
      estimatedMinutes: 120,
      paragraphs: [
        'Salah satu sumber bug paling sering di aplikasi kasir adalah salah ketik string status atau metode pembayaran: di satu file tertulis `"QRIS"`, di file lain `"qris"`, di file lain `"Qris"`. Dengan **Literal Union** (`type PaymentMethod = "CASH" | "QRIS" | "DEBIT";`), TypeScript menolak seketika setiap string di luar ketiga pilihan resmi tersebut.',
        'Union Type juga dipakai ketika suatu nilai boleh memiliki lebih dari satu tipe (misalnya `string | number` atau `Product | null`). Namun, sebelum memanggil method khusus `string` (seperti `.toUpperCase()`) atau membaca properti objek yang bisa `null`, kamu wajib melakukan **Type Narrowing** — mempersempit tipe memakai `typeof`, `=== null`, operator `"prop" in obj`, atau `instanceof`.',
        'Pola paling kuat di TypeScript harian adalah **Discriminated Union**: menggabungkan dua objek yang memiliki satu properti penanda sama (`ok: true` vs `ok: false`). Begitu kamu menulis `if (hasil.ok)`, TypeScript secara otomatis tahu bahwa `hasil.total` pasti ada dan `hasil.error` tidak ada pada cabang itu — mustahil salah akses!',
      ],
      analogy:
        'Discriminated Union seperti dua amplop berwarna berbeda: amplop hijau berlabel `ok: true` selalu berisi struk total (`total`), sedangkan amplop merah berlabel `ok: false` selalu berisi catatan alasan (`error`). Type Narrowing berarti memeriksa warna amplopnya dulu sebelum mengambil isinya.',
      bullets: [
        'Literal Union (`"CASH" | "QRIS" | "DEBIT"`) membasmi typo nilai status/metode bayar saat compile-time.',
        'Type Narrowing (`typeof`, `=== null`, `in`, `instanceof`) mempersempit union type menjadi tipe spesifik yang aman.',
        'Discriminated Union memakai properti pembeda (misal `ok: true` vs `ok: false`) agar cabang sukses dan gagal tidak tertukar.',
      ],
      table: {
        caption: 'Teknik Type Narrowing yang Paling Sering Dipakai',
        headers: ['Teknik', 'Contoh Kondisi', 'Cocok Untuk'],
        rows: [
          ['`typeof`', '`if (typeof input === "string")`', 'Membedakan primitif (`string`, `number`, `boolean`)'],
          ['Cek `null`', '`if (produk === null)`', 'Mengamankan hasil pencarian yang bisa kosong'],
          ['`in`', '`if ("diskon" in item)`', 'Membedakan dua bentuk objek berbeda'],
          ['Discriminant', '`if (hasil.ok)`', 'Discriminated Union sukses vs gagal'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Literal Union, Discriminated Union & Narrowing',
        language: 'typescript',
        caption: 'Perhatikan bagaimana if (hasil.ok) mempersempit tipe hasil secara otomatis.',
        lines: [
          {
            code: 'type PaymentMethod = "CASH" | "QRIS" | "DEBIT";',
            syntaxFocus: 'String Literal Union Type (|)',
            explanation: 'Membatasi nilai hanya pada tepat tiga teks resmi tersebut.',
            whyUsed: 'Menghilangkan bug typo seperti "qris" huruf kecil saat compile-time.',
          },
          {
            code: 'type CheckoutResult = { ok: true; total: number } | { ok: false; error: string };',
            syntaxFocus: 'Discriminated Union (ok sebagai pembeda)',
            explanation: 'Menyatakan hasil checkout hanya boleh sukses (punya total) atau gagal (punya error).',
            whyUsed: 'Memaksa kode pemanggil selalu memeriksa ok sebelum membaca total atau error.',
          },
          {
            code: 'function tampilkanHasil(hasil: CheckoutResult) {',
            syntaxFocus: 'Parameter Union Type',
            explanation: 'Menerima kedua kemungkinan amplop sukses maupun gagal.',
            whyUsed: 'Satu fungsi rapi untuk memformat seluruh hasil checkout.',
          },
          {
            code: '  if (hasil.ok) { console.log("Lunas Rp " + hasil.total); }',
            syntaxFocus: 'Control-Flow Type Narrowing',
            explanation: 'Di dalam cabang ini TypeScript yakin hasil adalah { ok: true; total: number }.',
            whyUsed: 'Bebas error properti undefined tanpa perlu type casting berbahaya.',
          },
          {
            code: '  else { console.log("Gagal: " + hasil.error); }',
            syntaxFocus: 'Cabang Sisa Otomatis (ok: false)',
            explanation: 'TypeScript otomatis tahu di cabang else hanya tersisa tipe gagal yang memiliki error.',
            whyUsed: 'Menjamin pesan kegagalan selalu ditangani lengkap.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup Fungsi',
            explanation: 'Mengakhiri fungsi tampilkanHasil.',
            whyUsed: 'Menjaga blok kode rapi.',
          },
          {
            code: 'const metode: PaymentMethod = "QRIS";',
            syntaxFocus: 'Pemakaian Literal Union',
            explanation: 'Menetapkan metode bayar yang lolos pemeriksaan literal union.',
            whyUsed: 'Auto-complete editor langsung menyarankan CASH, QRIS, atau DEBIT.',
          },
          {
            code: 'console.log(metode); tampilkanHasil({ ok: true, total: 90000 });',
            syntaxFocus: 'Verifikasi Output',
            explanation: 'Mencetak QRIS dan Lunas Rp 90000.',
            whyUsed: 'Membuktikan literal union dan narrowing bekerja akurat.',
          },
        ],
      },
      exercises: [
        {
          id: 'f10-m3-ex1',
          title: 'Narrowing Union string | number',
          language: 'typescript',
          instruction:
            'Lengkapi `formatKode(kode: string | number)` menggunakan `typeof kode === "string"` agar teks di-uppercase dan angka diberi awalan `"SKU-"`.',
          difficulty: 1,
          starterCode: `function formatKode(kode: string | number) {
  // Gunakan typeof untuk mempersempit string vs number
  return "";
}

console.log(formatKode("kop-01"));
console.log(formatKode(102));`,
          expectedOutput: ['KOP-01', 'SKU-102'],
          hints: [
            'Jika typeof kode === "string", kembalikan kode.toUpperCase().',
            'Selain itu (number), kembalikan "SKU-" + kode.',
          ],
          solution: `function formatKode(kode: string | number) {
  if (typeof kode === "string") {
    return kode.toUpperCase();
  }
  return "SKU-" + kode;
}

console.log(formatKode("kop-01"));
console.log(formatKode(102));`,
        },
        {
          id: 'f10-m3-ex2',
          title: 'Literal Union untuk Metode Pembayaran',
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `biayaAdmin(metode: PaymentMethod)` agar `"CASH"` → `0`, `"QRIS"` → `500`, dan `"DEBIT"` → `2000`.',
          difficulty: 2,
          starterCode: `type PaymentMethod = "CASH" | "QRIS" | "DEBIT";

function biayaAdmin(metode: PaymentMethod) {
  if (metode === "CASH") return 0;
  return 0;
}

console.log("CASH:", biayaAdmin("CASH"));
console.log("QRIS:", biayaAdmin("QRIS"));
console.log("DEBIT:", biayaAdmin("DEBIT"));`,
          expectedOutput: ['CASH: 0', 'QRIS: 500', 'DEBIT: 2000'],
          hints: [
            'Tambahkan cabang if (metode === "QRIS") return 500;.',
            'Sisa cabang terakhir adalah "DEBIT", jadi return 2000;.',
          ],
          solution: `type PaymentMethod = "CASH" | "QRIS" | "DEBIT";

function biayaAdmin(metode: PaymentMethod) {
  if (metode === "CASH") return 0;
  if (metode === "QRIS") return 500;
  return 2000;
}

console.log("CASH:", biayaAdmin("CASH"));
console.log("QRIS:", biayaAdmin("QRIS"));
console.log("DEBIT:", biayaAdmin("DEBIT"));`,
        },
        {
          id: 'f10-m3-ex3',
          title: 'Tangani Discriminated Union Pembayaran',
          language: 'typescript',
          instruction:
            'Lengkapi `pesanTransaksi(hasil: HasilBayar)` memakai `if (hasil.ok)` agar mencetak `"OK: " + hasil.invoice` saat sukses dan `"ERR: " + hasil.alasan` saat gagal.',
          difficulty: 3,
          starterCode: `type HasilBayar =
  | { ok: true; invoice: string }
  | { ok: false; alasan: string };

function pesanTransaksi(hasil: HasilBayar) {
  return "";
}

console.log(pesanTransaksi({ ok: true, invoice: "INV-01" }));
console.log(pesanTransaksi({ ok: false, alasan: "Saldo kurang" }));`,
          expectedOutput: ['OK: INV-01', 'ERR: Saldo kurang'],
          hints: [
            'Gunakan discriminant hasil.ok di dalam blok if.',
            'if (hasil.ok) return "OK: " + hasil.invoice; return "ERR: " + hasil.alasan;',
          ],
          solution: `type HasilBayar =
  | { ok: true; invoice: string }
  | { ok: false; alasan: string };

function pesanTransaksi(hasil: HasilBayar) {
  if (hasil.ok) {
    return "OK: " + hasil.invoice;
  }
  return "ERR: " + hasil.alasan;
}

console.log(pesanTransaksi({ ok: true, invoice: "INV-01" }));
console.log(pesanTransaksi({ ok: false, alasan: "Saldo kurang" }));`,
        },
      ],
      pitfalls: [
        {
          title: 'Memakai satu interface longgar penuh tanda tanya (?) daripada Discriminated Union',
          mistake:
            'Menulis `{ ok: boolean; data?: Product; error?: string }` sehingga saat `ok === true`, TypeScript tetap bingung apakah `data` ada atau `undefined`.',
          industryFix:
            'Pisahkan menjadi `{ ok: true; data: Product } | { ok: false; error: string }` agar narrowing bekerja otomatis.',
        },
        {
          title: 'Memanggil method string pada union string | number tanpa typeof',
          mistake:
            'Langsung menulis `kode.toUpperCase()` padahal `kode` mungkin bertipe `number`.',
          industryFix:
            'Lakukan narrowing `if (typeof kode === "string")` terlebih dahulu.',
        },
      ],
    },
    {
      id: 'f10-m4',
      code: '10.4',
      title: 'Fungsi Bertipe & Generics Dasar (<T>)',
      summary:
        'Setelah ini kamu bisa memberi tipe lengkap pada parameter, return value, callback, dan fungsi async (Promise<T>), serta membuat fungsi dan kontrak Generics (<T>).',
      estimatedMinutes: 120,
      paragraphs: [
        'Fungsi adalah jantung logika aplikasi. Di TypeScript, setiap parameter wajib diberi tipe agar tidak jatuh menjadi implicit `any` saat `strict: true` aktif. Kamu juga bisa menuliskan return type di belakang tanda kurung tutup (`function hitung(harga: number, qty: number): number`), memakai `void` bila fungsi tidak mengembalikan nilai, serta mengetik callback (`(item: CartItem) => number`) dan fungsi asinkron (`Promise<Product>`).',
        'Masalah baru muncul ketika kita ingin menulis fungsi yang bisa bekerja untuk **berbagai jenis data**—misalnya mengambil elemen pertama dari array `string[]` maupun array `Product[]`. Tanpa Generics, kamu terpaksa menduplikasi fungsi untuk tiap tipe data.',
        '**Generics (`<T>`)** adalah "parameter tipe" yang diisi saat fungsi atau kontrak dipakai. Misalnya `function ambilPertama<T>(daftar: readonly T[]): T | undefined`. Ketika dipanggil dengan `Product[]`, `T` otomatis menjadi `Product`; ketika dipanggil dengan `string[]`, `T` otomatis menjadi `string`.',
        'Pola Generics yang paling populer adalah pembungkus respons API: `type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string };`. Kamu cukup mendefinisikannya sekali lalu memakainya sebagai `ApiResult<Product[]>` maupun `ApiResult<number>`. Jika fungsi generic membutuhkan properti tertentu (misalnya `.id`), kunci dengan constraint: `<T extends { id: number }>`.',
      ],
      analogy:
        'Generics `<T>` seperti kotak paket transparan dengan stiker label yang baru ditempel saat barang dimasukkan: satu cetakan kotak (`ApiResult<T>`) bisa dipakai untuk mengirim kopi (`ApiResult<Product>`) maupun daftar nota (`ApiResult<Order[]>`), dan penerima selalu tahu persis isi kotaknya tanpa menebak.',
      bullets: [
        'Selalu beri tipe eksplisit pada parameter fungsi; gunakan default parameter (`taxRate = 0.11`) agar otomatis inferred.',
        'Fungsi `async` yang mengembalikan tipe `X` harus memiliki return type `Promise<X>`.',
        'Generics `<T>` membuat fungsi dan pembungkus seperti `ApiResult<T>` dapat dipakai ulang dengan tipe tetap aman.',
        'Gunakan constraint `<T extends { id: number }>` bila kode di dalam fungsi generic perlu membaca properti `id`.',
      ],
      table: {
        caption: 'Contoh Pola Fungsi Bertipe & Generics Harian',
        headers: ['Pola', 'Sintaks', 'Manfaat'],
        rows: [
          ['Return type eksplisit', '`function total(p: number, q: number): number`', 'Menangkap salah `return` di dalam fungsi'],
          ['Fungsi async', '`async function load(): Promise<string>`', 'Mengunci isi Promise yang dikembalikan'],
          ['Generic function', '`function first<T>(list: readonly T[]): T \\| undefined`', 'Dipakai ulang lintas tipe data'],
          ['Generic constraint', '`function byId<T extends { id: number }>(...)`', 'Menjamin properti `id` pasti ada'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Generic Function & ApiResult<T>',
        language: 'typescript',
        caption: 'Satu definisi ApiResult<T> dan cariById<T> siap melayani berbagai tipe data TokoKarsa.',
        lines: [
          {
            code: 'type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string };',
            syntaxFocus: 'Generic Discriminated Union',
            explanation: '<T> menjadi penampung tipe data sukses sehingga satu kontrak berlaku untuk semua endpoint.',
            whyUsed: 'Menghindari penulisan ulang tipe sukses/gagal untuk tiap jenis data.',
          },
          {
            code: 'function cariById<T extends { id: number }>(daftar: readonly T[], id: number): T | undefined {',
            syntaxFocus: 'Generic Constraint (<T extends { id: number }>)',
            explanation: 'Menerima array objek apa pun asalkan tiap objek memiliki id bertipe number.',
            whyUsed: 'Memastikan akses item.id di dalam .find() selalu sah saat kompilasi.',
          },
          {
            code: '  return daftar.find((item) => item.id === id);',
            syntaxFocus: 'Kembalian T | undefined',
            explanation: 'Array.find() bisa gagal menemukan item sehingga return type mencantumkan | undefined.',
            whyUsed: 'Memaksa pemanggil mengecek hasil sebelum mengakses properti.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup Fungsi Generic',
            explanation: 'Mengakhiri fungsi cariById.',
            whyUsed: 'Siap dipanggil dengan array produk, kasir, maupun nota.',
          },
          {
            code: 'const hasil: ApiResult<string> = { ok: true, data: "Kopi Arabika" };',
            syntaxFocus: 'Pengisian Parameter Tipe <string>',
            explanation: 'Di sini T diganti menjadi string sehingga data wajib berupa teks.',
            whyUsed: 'Menunjukkan kejelasan kontrak saat dipakai di pemanggil.',
          },
          {
            code: 'const ketemu = cariById([{ id: 1, nama: "Kopi" }], 1);',
            syntaxFocus: 'Type Inference pada Pemanggilan Generic',
            explanation: 'TypeScript otomatis menyimpulkan T = { id: number; nama: string }.',
            whyUsed: 'Aman tipe tanpa harus menulis argumen tipe secara manual.',
          },
          {
            code: 'console.log(hasil.data, ketemu ? ketemu.nama : "Tidak ada");',
            syntaxFocus: 'Control-Flow Narrowing & Output',
            explanation: 'TypeScript otomatis mempersempit hasil menjadi cabang ok: true (data tersedia) dan ketemu dicek sebelum dibaca. Output: Kopi Arabika Kopi.',
            whyUsed: 'Membuktikan generics dan narrowing menjaga tipe penuh dari input sampai output.',
          },
        ],
      },
      exercises: [
        {
          id: 'f10-m4-ex1',
          title: 'Fungsi Bertipe dengan Callback Penilai',
          language: 'typescript',
          instruction:
            'Fungsi `terapkan(harga, aturan)` menerima callback bertipe `(nilai: number) => number`. Lengkapi callback pada pemanggilan `terapkan(40000, ...)` agar mengembalikan harga setelah diskon 10% (`Math.round(h * 0.9)`) lalu cetak hasilnya.',
          difficulty: 1,
          starterCode: `function terapkan(harga: number, aturan: (nilai: number) => number): number {
  return aturan(harga);
}

// Lengkapi callback agar mengembalikan harga setelah diskon 10% (dibulatkan)
const hargaAkhir = terapkan(40000, (h: number): number => 0);

console.log("Harga akhir:", hargaAkhir);`,
          expectedOutput: ['Harga akhir: 36000'],
          hints: [
            'Diskon 10% berarti harga dikali 0.9.',
            'Ganti 0 menjadi Math.round(h * 0.9).',
          ],
          solution: `function terapkan(harga: number, aturan: (nilai: number) => number): number {
  return aturan(harga);
}

const hargaAkhir = terapkan(40000, (h: number): number => Math.round(h * 0.9));

console.log("Harga akhir:", hargaAkhir);`,
        },
        {
          id: 'f10-m4-ex2',
          title: 'Buat Fungsi Generic ambilPertama<T>',
          language: 'typescript',
          instruction:
            'Lengkapi fungsi generic `ambilPertama<T>(daftar: readonly T[]): T | undefined` agar mengembalikan elemen indeks 0 bila ada, lalu uji dengan array string dan array angka.',
          difficulty: 2,
          starterCode: `function ambilPertama<T>(daftar: readonly T[]): T | undefined {
  return undefined;
}

const produk = ambilPertama(["Kopi", "Teh"]);
const harga = ambilPertama([45000, 18000]);

console.log(produk, harga);`,
          expectedOutput: ['Kopi 45000'],
          hints: [
            'Mengakses indeks 0 array yang panjangnya 0 otomatis mengembalikan undefined.',
            'Ganti return undefined; menjadi return daftar[0];.',
          ],
          solution: `function ambilPertama<T>(daftar: readonly T[]): T | undefined {
  return daftar[0];
}

const produk = ambilPertama(["Kopi", "Teh"]);
const harga = ambilPertama([45000, 18000]);

console.log(produk, harga);`,
        },
        {
          id: 'f10-m4-ex3',
          title: 'Gunakan Constraint <T extends { id: number }>',
          language: 'typescript',
          instruction:
            'Lengkapi `cariById<T extends { id: number }>(daftar: readonly T[], targetId: number): T | undefined` menggunakan `.find(...)` lalu cetak nama barang yang ditemukan.',
          difficulty: 3,
          starterCode: `interface Barang {
  readonly id: number;
  nama: string;
}

function cariById<T extends { id: number }>(daftar: readonly T[], targetId: number): T | undefined {
  return undefined;
}

const katalog: readonly Barang[] = [
  { id: 10, nama: "Kopi Arabika" },
  { id: 20, nama: "Teh Melati" },
];

const hasil = cariById(katalog, 20);
console.log(hasil ? hasil.nama : "Tidak ditemukan");`,
          expectedOutput: ['Teh Melati'],
          hints: [
            'Gunakan method .find() pada daftar dengan perbandingan item.id === targetId.',
            'Tulis: return daftar.find((item) => item.id === targetId);.',
          ],
          solution: `interface Barang {
  readonly id: number;
  nama: string;
}

function cariById<T extends { id: number }>(daftar: readonly T[], targetId: number): T | undefined {
  return daftar.find((item) => item.id === targetId);
}

const katalog: readonly Barang[] = [
  { id: 10, nama: "Kopi Arabika" },
  { id: 20, nama: "Teh Melati" },
];

const hasil = cariById(katalog, 20);
console.log(hasil ? hasil.nama : "Tidak ditemukan");`,
        },
      ],
      pitfalls: [
        {
          title: 'Mengabaikan kemungkinan undefined dari Array.find()',
          mistake:
            'Langsung menulis `cariById(katalog, 99).nama` tanpa mengecek apakah `cariById` mengembalikan `undefined`.',
          industryFix:
            'Tulis return type `T | undefined` dan wajib periksa `if (hasil)` sebelum mengakses propertinya.',
        },
        {
          title: 'Menulis fungsi async dengan return type non-Promise',
          mistake:
            'Menulis `async function load(): string` padahal fungsi async selalu membungkus nilainya di dalam `Promise`.',
          industryFix:
            'Gunakan `async function load(): Promise<string>` agar sesuai dengan kontrak runtime JavaScript.',
        },
      ],
    },
    {
      id: 'f10-m5',
      code: '10.5',
      title: 'Utility Types (Pick, Omit, Partial, Record), unknown vs any & Respons API',
      summary:
        'Setelah ini kamu bisa menurunkan tipe baru tanpa duplikasi memakai utility types serta memvalidasi data unknown/JSON API dengan aman tanpa memakai tipe any.',
      estimatedMinutes: 130,
      paragraphs: [
        'Aturan keras di proyek TypeScript profesional: **jangan pernah memakai `: any`!** Setiap kali kamu menulis `: any` untuk membungkam garis merah, kamu sebenarnya mematikan sabuk pengaman TypeScript. Gunakan `unknown` untuk data yang bentuknya belum diketahui (seperti isi blok `catch (err: unknown)` atau hasil `JSON.parse()`), karena `unknown` memaksa kamu membuktikan tipenya lewat `typeof`, `instanceof Error`, atau fungsi pengecek khusus sebelum dipakai.',
        'Saat mengetik data dari API atau form, kita sering butuh variasi tipis dari `interface Product` (misalnya versi tanpa `id` untuk form tambah barang baru). Alih-alih menyalin ulang properti secara manual, gunakan **Utility Types** bawaan TypeScript: `Omit<Product, "id">` (buang properti tertentu), `Pick<Product, "sku" | "name" | "price">` (ambil properti tertentu saja), `Partial<Product>` (jadikan semua properti opsional untuk pembaruan sebagian), dan `Record<PaymentMethod, number>` (peta key–value lengkap yang menjamin setiap metode pembayaran ada nilainya).',
        'Ingat kembali aturan emas dari 10.1: TypeScript hilang saat runtime! Oleh karena itu, hindari menulis `const data = await res.json() as Product;` lalu langsung mempercayai isinya bulat-bulat. Simpan respons mentah sebagai `unknown`, lalu jalankan fungsi pemeriksa runtime (type guard `function isProduct(data: unknown): data is Product`) sebelum memakainya di aplikasi.',
      ],
      analogy:
        '`any` seperti satpam yang langsung membuka gerbang tanpa memeriksa kartu identitas siapa pun. `unknown` seperti satpam disiplin yang menahan setiap paket di meja pemeriksaan sampai isinya benar-benar dibuktikan sesuai daftar (`isProduct`). Sementara Utility Types (`Pick`/`Omit`/`Partial`) seperti mesin fotokopi pintar yang bisa menutup atau memilih kolom formulir otomatis.',
      bullets: [
        'Larang `: any` dan casting buta `as Product` pada data API/user yang belum diperiksa.',
        'Gunakan `unknown` + `instanceof Error` / `typeof` / custom type guard (`data is Product`).',
        'Gunakan `Omit<T, K>`, `Pick<T, K>`, `Partial<T>`, dan `Record<K, V>` agar tipe turunan tidak pernah terduplikasi.',
      ],
      table: {
        caption: '4 Utility Types Bawaan TypeScript Paling Berguna',
        headers: ['Utility Type', 'Contoh di TokoKarsa', 'Hasil'],
        rows: [
          ['`Omit<T, K>`', '`Omit<Product, "id">`', 'Semua properti `Product` kecuali `id`'],
          ['`Pick<T, K>`', '`Pick<Product, "sku" \\| "price">`', 'Hanya properti `sku` dan `price`'],
          ['`Partial<T>`', '`Partial<Product>`', 'Semua properti `Product` menjadi opsional'],
          ['`Record<K, V>`', '`Record<PaymentMethod, number>`', 'Objek wajib punya key `CASH`, `QRIS`, dan `DEBIT`'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Omit, Record, unknown & Type Guard',
        language: 'typescript',
        caption: 'Mengamankan data unknown dari JSON/API sekaligus menghindari duplikasi tipe.',
        lines: [
          {
            code: 'interface Product { readonly id: number; sku: string; name: string; price: number; }',
            syntaxFocus: 'Kontrak Utama Product',
            explanation: 'Satu definisi sumber yang menjadi dasar tipe turunan.',
            whyUsed: 'Jika suatu saat ada kolom baru di Product, tipe turunan ikut diperbarui otomatis.',
          },
          {
            code: 'type NewProduct = Omit<Product, "id">;',
            syntaxFocus: 'Utility Type Omit<T, Keys>',
            explanation: 'Menurunkan bentuk form tambah produk baru tanpa properti id.',
            whyUsed: 'Menghindari duplikasi definisi interface.',
          },
          {
            code: 'type PaymentMethod = "CASH" | "QRIS" | "DEBIT";',
            syntaxFocus: 'Literal Union untuk Key Record',
            explanation: 'Daftar seluruh metode bayar resmi yang akan dijadikan key laporan.',
            whyUsed: 'Memastikan tidak ada metode bayar yang terlewat di objek rekap.',
          },
          {
            code: 'const rekap: Record<PaymentMethod, number> = { CASH: 50000, QRIS: 90000, DEBIT: 0 };',
            syntaxFocus: 'Utility Type Record<K, V>',
            explanation: 'TypeScript akan protes keras jika salah satu dari CASH, QRIS, atau DEBIT lupa ditulis.',
            whyUsed: 'Sangat aman untuk peta label, warna status, atau rekap angka per kategori.',
          },
          {
            code: 'function formatError(err: unknown): string {',
            syntaxFocus: 'Parameter unknown (Bukan any)',
            explanation: 'Memaksa pemeriksaan tipe sebelum membaca err.message.',
            whyUsed: 'Standar aman untuk menangani nilai di dalam blok catch.',
          },
          {
            code: '  return err instanceof Error ? err.message : "Kesalahan tidak dikenal";',
            syntaxFocus: 'Narrowing instanceof Error',
            explanation: 'Membaca err.message hanya setelah terbukti err adalah objek Error.',
            whyUsed: 'Mencegah crash saat ada library lama yang melempar string atau null.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup Fungsi',
            explanation: 'Mengakhiri fungsi formatError.',
            whyUsed: 'Siap dipakai di berbagai blok catch.',
          },
          {
            code: 'const draft: NewProduct = { sku: "KOP-02", name: "Robusta", price: 32000 };',
            syntaxFocus: 'Pemakaian Tipe Omit',
            explanation: 'Objek valid tanpa id dan langsung terverifikasi properti lainnya.',
            whyUsed: 'Menjamin payload tambah produk selalu konsisten.',
          },
          {
            code: 'console.log(draft.name, rekap.QRIS, formatError(new Error("Offline")));',
            syntaxFocus: 'Verifikasi Output',
            explanation: 'Mencetak Robusta 90000 Offline.',
            whyUsed: 'Membuktikan seluruh utility type dan narrowing unknown berjalan mulus.',
          },
        ],
      },
      exercises: [
        {
          id: 'f10-m5-ex1',
          title: 'Turunkan Tipe dengan Omit & Pick',
          language: 'typescript',
          instruction:
            'Buat `produkBaru: CreateProduct` (memakai `Omit<Product, "id">`) dan `labelHarga: PriceTag` (memakai `Pick<Product, "name" | "price">`), lalu cetak keduanya.',
          difficulty: 1,
          starterCode: `interface Product {
  readonly id: number;
  sku: string;
  name: string;
  price: number;
}

type CreateProduct = Omit<Product, "id">;
type PriceTag = Pick<Product, "name" | "price">;

const produkBaru: CreateProduct = { sku: "TEH-01", name: "Teh Hijau", price: 22000 };
const labelHarga: PriceTag = { name: "", price: 0 };

console.log(produkBaru.sku + " | " + labelHarga.name + ": Rp " + labelHarga.price);`,
          expectedOutput: ['TEH-01 | Teh Hijau: Rp 22000'],
          hints: [
            'Salin name dan price dari produkBaru ke labelHarga.',
            'Isi labelHarga dengan { name: produkBaru.name, price: produkBaru.price }.',
          ],
          solution: `interface Product {
  readonly id: number;
  sku: string;
  name: string;
  price: number;
}

type CreateProduct = Omit<Product, "id">;
type PriceTag = Pick<Product, "name" | "price">;

const produkBaru: CreateProduct = { sku: "TEH-01", name: "Teh Hijau", price: 22000 };
const labelHarga: PriceTag = { name: produkBaru.name, price: produkBaru.price };

console.log(produkBaru.sku + " | " + labelHarga.name + ": Rp " + labelHarga.price);`,
        },
        {
          id: 'f10-m5-ex2',
          title: 'Tangani Error unknown dengan instanceof',
          language: 'typescript',
          instruction:
            'Lengkapi `formatPesanError(err: unknown): string` agar mengembalikan `err.message` jika `err instanceof Error`, `"String: " + err` jika `typeof err === "string"`, dan `"Error tidak dikenal"` selainnya.',
          difficulty: 2,
          starterCode: `function formatPesanError(err: unknown): string {
  return "Error tidak dikenal";
}

console.log(formatPesanError(new Error("Stok habis")));
console.log(formatPesanError("Timeout"));
console.log(formatPesanError(404));`,
          expectedOutput: ['Stok habis', 'String: Timeout', 'Error tidak dikenal'],
          hints: [
            'Periksa if (err instanceof Error) return err.message; lebih dulu.',
            'Lalu periksa if (typeof err === "string") return "String: " + err;.',
          ],
          solution: `function formatPesanError(err: unknown): string {
  if (err instanceof Error) {
    return err.message;
  }
  if (typeof err === "string") {
    return "String: " + err;
  }
  return "Error tidak dikenal";
}

console.log(formatPesanError(new Error("Stok habis")));
console.log(formatPesanError("Timeout"));
console.log(formatPesanError(404));`,
        },
        {
          id: 'f10-m5-ex3',
          title: 'Custom Type Guard untuk Respons API unknown',
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `isProduct(data: unknown): data is Product` agar memastikan `data` adalah objek non-null dengan `id` angka, `name` string, dan `price` angka sebelum dipakai sebagai `Product`.',
          difficulty: 3,
          starterCode: `interface Product {
  id: number;
  name: string;
  price: number;
}

function isProduct(data: unknown): data is Product {
  if (typeof data !== "object" || data === null) {
    return false;
  }
  const kandidat = data as Record<string, unknown>;
  // Pastikan id adalah number, name adalah string, dan price adalah number
  return false;
}

console.log("Valid:", isProduct({ id: 1, name: "Kopi", price: 45000 }));
console.log("Rusak:", isProduct({ id: "1", name: "Kopi", price: 45000 }));`,
          expectedOutput: ['Valid: true', 'Rusak: false'],
          hints: [
            'Periksa ketiga properti dengan typeof pada objek kandidat.',
            'Kembalikan typeof kandidat.id === "number" && typeof kandidat.name === "string" && typeof kandidat.price === "number";.',
          ],
          solution: `interface Product {
  id: number;
  name: string;
  price: number;
}

function isProduct(data: unknown): data is Product {
  if (typeof data !== "object" || data === null) {
    return false;
  }
  const kandidat = data as Record<string, unknown>;
  return (
    typeof kandidat.id === "number" &&
    typeof kandidat.name === "string" &&
    typeof kandidat.price === "number"
  );
}

console.log("Valid:", isProduct({ id: 1, name: "Kopi", price: 45000 }));
console.log("Rusak:", isProduct({ id: "1", name: "Kopi", price: 45000 }));`,
        },
      ],
      pitfalls: [
        {
          title: 'Membungkam error merah memakai : any atau as any',
          mistake:
            'Menulis `const data: any = await res.json();` sehingga typo properti dan bug tipe lolos sampai ke layar pelanggan.',
          industryFix:
            'Gunakan `unknown` dan tulis type guard runtime kecil untuk memverifikasi bentuk data dari luar.',
        },
        {
          title: 'Mengira type casting `as Product` memvalidasi JSON saat runtime',
          mistake:
            'Menulis `const produk = JSON.parse(raw) as Product;` padahal server mengirim `{ price: "45000" }` (string).',
          industryFix:
            'Ingat `as Product` terhapus saat kompilasi! Selalu cek tipe field dengan `typeof` atau `Array.isArray()`.',
        },
      ],
    },
    {
      id: 'f10-m6',
      code: '10.6',
      title: 'Migrasi Proyek JS → TS (Mesin Keranjang TokoKarsa)',
      summary:
        'Setelah ini kamu bisa memigrasikan logika keranjang JavaScript dari F07/F09 menjadi modul TypeScript ketat langkah demi langkah tanpa merusak perilaku aplikasi.',
      estimatedMinutes: 130,
      paragraphs: [
        'Kamu tidak harus selalu memulai proyek baru langsung dengan TypeScript dari nol. Di dunia kerja nyata, kamu akan sangat sering mengubah kode JavaScript lama menjadi TypeScript secara bertahap. Kabar baiknya: proses migrasinya sistematis dan tenang jika mengikuti 5 langkah baku.',
        '**5 Langkah Migrasi JS → TS yang Aman:** (1) Ubah nama file `.js` menjadi `.ts` satu per satu mulai dari file logika murni (bukan file tampilan); (2) Aktifkan `"strict": true` dan `"noEmit": true` di `tsconfig.json`; (3) Buat kontrak tipe inti (`Product`, `CartItem`, `CartSummary`) lalu tambahkan tipe pada seluruh parameter fungsi untuk menghilangkan implicit `any`; (4) Tangani seluruh potensi `null` / `undefined` (misalnya hasil `.find()` atau `document.querySelector()`) dengan guard eksplisit; (5) Bungkus `JSON.parse()` dari `localStorage` memakai `try/catch`, simpan sementara sebagai `unknown`, lalu validasi dengan `Array.isArray()` sebelum mengembalikan `CartItem[]`.',
        'Jangan tergoda membungkam error migrasi dengan `any`! Setiap garis merah yang muncul saat migrasi sebenarnya adalah bug tersembunyi yang berhasil ditemukan lebih awal (seperti kemungkinan data `localStorage` korup atau item keranjang tanpa `qty` angka).',
      ],
      analogy:
        'Migrasi JS → TS seperti merenovasi ruko lama dengan memasang rambu dan rangka baja pengaman di tiap ruangan: mulai dari ruang data belakang (`types` & `cartEngine`), pastikan satu ruangan lulus uji beban (`tsc --noEmit`), baru lanjut ke ruangan berikutnya.',
      bullets: [
        'Migrasikan file logika murni terlebih dahulu (`.js` → `.ts`) sebelum menyentuh kode tampilan.',
        'Tambahkan kontrak `interface` dan tipe parameter fungsi agar bebas implicit `any`.',
        'Tangani setiap kemungkinan `null`/`undefined` dari `.find()` maupun elemen halaman.',
        'Validasi hasil `JSON.parse()` dari `unknown` memakai `try/catch` + `Array.isArray()` + pengecekan tiap properti.',
      ],
      table: {
        caption: 'Checklist 5 Langkah Migrasi Keranjang F07/F09 → TypeScript',
        headers: ['Langkah', 'Perubahan dari JS Lama', 'Hasil di TypeScript'],
        rows: [
          ['1. Ekstensi file', '`cart.js`', '`cart.ts`'],
          ['2. Kontrak data', 'Komentar atau tebakan properti', '`interface Product`, `interface CartItem`'],
          ['3. Parameter fungsi', '`function tambah(cart, p)`', '`function tambah(cart: readonly CartItem[], p: Product): CartItem[]`'],
          ['4. Guard kosong', 'Langsung akses hasil `.find()`', 'Cek `if (!existing)` sebelum memakai'],
          ['5. Parse storage', '`return JSON.parse(raw)`', 'Parse ke `unknown` + `try/catch` + `Array.isArray()` + cek field'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Parser Keranjang Tersimpan (Migrasi F07 ke TS)',
        language: 'typescript',
        caption: 'Mengubah JSON.parse mentah dari F07 menjadi fungsi TypeScript ketat yang tahan data rusak.',
        lines: [
          {
            code: 'interface CartItem { productId: number; name: string; price: number; qty: number; }',
            syntaxFocus: 'Kontrak Item Keranjang',
            explanation: 'Mengunci 4 properti wajib yang harus dimiliki setiap baris keranjang.',
            whyUsed: 'Menjadi standar bersama antara fungsi hitung, simpan, dan tampil.',
          },
          {
            code: 'function parseSavedCart(raw: string): CartItem[] {',
            syntaxFocus: 'Parameter string & Return CartItem[]',
            explanation: 'Menjamin fungsi selalu mengembalikan array CartItem yang valid (minimal []).',
            whyUsed: 'Pemanggil tidak perlu takut menerima null atau data korup.',
          },
          {
            code: '  try {',
            syntaxFocus: 'Penjaga try untuk JSON.parse',
            explanation: 'Mencegah SyntaxError bila isi localStorage rusak atau terpotong.',
            whyUsed: 'Menjaga aplikasi tetap hidup saat data browser tidak sempurna.',
          },
          {
            code: '    const parsed: unknown = JSON.parse(raw);',
            syntaxFocus: 'Menangkap Hasil JSON.parse sebagai unknown',
            explanation: 'Menolak asumsi buta bahwa JSON pasti berwujud CartItem[].',
            whyUsed: 'Memaksa validasi runtime di baris berikutnya.',
          },
          {
            code: '    if (!Array.isArray(parsed)) return [];',
            syntaxFocus: 'Guard Array.isArray()',
            explanation: 'Jika isi JSON ternyata objek/angka/teks biasa, kembalikan keranjang kosong.',
            whyUsed: 'Mencegah error .reduce is not a function saat aplikasi dibuka.',
          },
          {
            code: '    return parsed.filter((item): boolean => typeof item === "object" && item !== null && typeof item.qty === "number");',
            syntaxFocus: 'Penyaringan Item Valid Saat Runtime',
            explanation: 'Membuang baris yang rusak atau tidak memiliki angka qty.',
            whyUsed: 'Hanya data yang sudah terverifikasi yang masuk ke state keranjang.',
          },
          {
            code: '  } catch { return []; }',
            syntaxFocus: 'Fallback Aman di Blok catch',
            explanation: 'Jika JSON tidak bisa diurai sama sekali, kembalikan array kosong [].',
            whyUsed: 'Pemulihan bersih tanpa pesan layar putih.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup Fungsi',
            explanation: 'Mengakhiri fungsi parseSavedCart.',
            whyUsed: 'Siap dipakai ulang di halaman kasir mana pun.',
          },
          {
            code: 'console.log(parseSavedCart(\'[{"productId":1,"name":"Kopi","price":45000,"qty":2}]\').length);',
            syntaxFocus: 'Verifikasi Output',
            explanation: 'Mencetak 1 untuk data valid.',
            whyUsed: 'Bukti parser aman dan akurat.',
          },
        ],
      },
      exercises: [
        {
          id: 'f10-m6-ex1',
          title: 'Migrasikan fungsi tambahItem ke TypeScript Ketat',
          language: 'typescript',
          instruction:
            'Tambahkan logika imutabel di `tambahItem(cart: readonly CartItem[], produk: Product): CartItem[]` agar bila produk sudah ada qty bertambah 1, atau menambah baris baru dengan qty 1 jika belum ada.',
          difficulty: 1,
          starterCode: `interface Product { readonly id: number; name: string; price: number; }
interface CartItem { productId: number; name: string; price: number; qty: number; }

function tambahItem(cart: readonly CartItem[], produk: Product): CartItem[] {
  const ada = cart.find((item) => item.productId === produk.id);
  if (ada) {
    // Kembalikan array baru dengan qty + 1 untuk produk yang cocok
    return [...cart];
  }
  return [...cart];
}

const p: Product = { id: 1, name: "Kopi", price: 45000 };
const c1 = tambahItem([], p);
const c2 = tambahItem(c1, p);
console.log("Panjang:", c2.length, "| Qty:", c2[0] ? c2[0].qty : 0);`,
          expectedOutput: ['Panjang: 1 | Qty: 2'],
          hints: [
            'Pada cabang if (ada), gunakan cart.map((item) => item.productId === produk.id ? { ...item, qty: item.qty + 1 } : item).',
            'Pada baris terakhir, return [...cart, { productId: produk.id, name: produk.name, price: produk.price, qty: 1 }].',
          ],
          solution: `interface Product { readonly id: number; name: string; price: number; }
interface CartItem { productId: number; name: string; price: number; qty: number; }

function tambahItem(cart: readonly CartItem[], produk: Product): CartItem[] {
  const ada = cart.find((item) => item.productId === produk.id);
  if (ada) {
    return cart.map((item) =>
      item.productId === produk.id ? { ...item, qty: item.qty + 1 } : item
    );
  }
  return [...cart, { productId: produk.id, name: produk.name, price: produk.price, qty: 1 }];
}

const p: Product = { id: 1, name: "Kopi", price: 45000 };
const c1 = tambahItem([], p);
const c2 = tambahItem(c1, p);
console.log("Panjang:", c2.length, "| Qty:", c2[0] ? c2[0].qty : 0);`,
        },
        {
          id: 'f10-m6-ex2',
          title: 'Hitung Ringkasan Keranjang dengan Tipe CartSummary',
          language: 'typescript',
          instruction:
            'Lengkapi `hitungRingkasan(cart: readonly CartItem[]): CartSummary` agar menghitung `subtotal`, `ppn` (11% dibulatkan `Math.round()`), dan `grandTotal`.',
          difficulty: 2,
          starterCode: `interface CartItem { productId: number; name: string; price: number; qty: number; }
interface CartSummary { subtotal: number; ppn: number; grandTotal: number; }

function hitungRingkasan(cart: readonly CartItem[]): CartSummary {
  const subtotal = 0;
  const ppn = 0;
  return { subtotal, ppn, grandTotal: subtotal + ppn };
}

const hasil = hitungRingkasan([
  { productId: 1, name: "Kopi", price: 45000, qty: 2 },
  { productId: 2, name: "Teh", price: 10000, qty: 1 },
]);
console.log(hasil.subtotal, hasil.ppn, hasil.grandTotal);`,
          expectedOutput: ['100000 11000 111000'],
          hints: [
            'Hitung subtotal memakai cart.reduce((acc, item) => acc + item.price * item.qty, 0).',
            'Hitung ppn memakai Math.round(subtotal * 0.11).',
          ],
          solution: `interface CartItem { productId: number; name: string; price: number; qty: number; }
interface CartSummary { subtotal: number; ppn: number; grandTotal: number; }

function hitungRingkasan(cart: readonly CartItem[]): CartSummary {
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const ppn = Math.round(subtotal * 0.11);
  return { subtotal, ppn, grandTotal: subtotal + ppn };
}

const hasil = hitungRingkasan([
  { productId: 1, name: "Kopi", price: 45000, qty: 2 },
  { productId: 2, name: "Teh", price: 10000, qty: 1 },
]);
console.log(hasil.subtotal, hasil.ppn, hasil.grandTotal);`,
        },
        {
          id: 'f10-m6-ex3',
          title: 'Amankan parseSavedCart dari JSON Rusak',
          language: 'typescript',
          instruction:
            'Lengkapi `parseSavedCart(raw: string): CartItem[]` memakai `try/catch`, `Array.isArray()`, dan filter validasi field `productId`, `name`, `price`, `qty` agar JSON valid tetap terbaca dan JSON rusak mengembalikan `[]`.',
          difficulty: 3,
          starterCode: `interface CartItem { productId: number; name: string; price: number; qty: number; }

function parseSavedCart(raw: string): CartItem[] {
  return [];
}

const validRaw = '[{"productId":1,"name":"Kopi","price":45000,"qty":1},{"rusak":true}]';
console.log("Valid:", parseSavedCart(validRaw).length);
console.log("Korup:", parseSavedCart("{bukan-json").length);`,
          expectedOutput: ['Valid: 1', 'Korup: 0'],
          hints: [
            'Bungkus JSON.parse(raw) dengan try { ... } catch { return []; }.',
            'Cek if (!Array.isArray(parsed)) return []; lalu filter item yang punya productId/price/qty bertipe number dan name bertipe string.',
          ],
          solution: `interface CartItem { productId: number; name: string; price: number; qty: number; }

function parseSavedCart(raw: string): CartItem[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    const hasil: CartItem[] = [];
    for (const row of parsed) {
      if (typeof row !== "object" || row === null) continue;
      const obj = row as Record<string, unknown>;
      if (
        typeof obj.productId === "number" &&
        typeof obj.name === "string" &&
        typeof obj.price === "number" &&
        typeof obj.qty === "number"
      ) {
        hasil.push({
          productId: obj.productId,
          name: obj.name,
          price: obj.price,
          qty: obj.qty,
        });
      }
    }
    return hasil;
  } catch {
    return [];
  }
}

const validRaw = '[{"productId":1,"name":"Kopi","price":45000,"qty":1},{"rusak":true}]';
console.log("Valid:", parseSavedCart(validRaw).length);
console.log("Korup:", parseSavedCart("{bukan-json").length);`,
        },
      ],
      pitfalls: [
        {
          title: 'Mengubah semua file ke .ts sekaligus lalu panik melihat puluhan error',
          mistake:
            'Mengganti ekstensi seluruh folder sekaligus dan akhirnya menyerah lalu menaruh `: any` di mana-mana.',
          industryFix:
            'Migrasikan bertahap satu per satu mulai dari modul logika murni (`types`, `cartEngine`) dan pastikan `tsc --noEmit` bersih sebelum lanjut.',
        },
        {
          title: 'Melupakan validasi runtime saat migrasi JSON.parse()',
          mistake:
            'Cukup mengganti `JSON.parse(raw)` menjadi `JSON.parse(raw) as CartItem[]` sehingga data `localStorage` rusak tetap lolos dan memicu crash.',
          industryFix:
            'Tangkap hasil `JSON.parse()` ke `unknown`, periksa `Array.isArray()`, dan validasi tipe setiap fieldnya.',
        },
      ],
    },
  ],
  challenge: {
    title: 'Lengkapi Kontrak Tipe Produksi TokoKarsa (Zero any)',
    fileName: 'posContracts.ts',
    language: 'typescript',
    context:
      'Isi 6 bagian kosong pada literal union, readonly, utility type Omit, generic <T>, parameter unknown, dan narrowing instanceof.',
    lines: [
      {
        lineNumber: 1,
        parts: [
          { type: 'text', value: 'export type PaymentMethod = ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: ';' },
        ],
      },
      {
        lineNumber: 2,
        parts: [
          { type: 'text', value: 'export interface Product { ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: ' id: number; name: string; price: number; stock: number; }' },
        ],
      },
      {
        lineNumber: 3,
        parts: [
          { type: 'text', value: 'export type CreateProduct = ' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: '<Product, "id">;' },
        ],
      },
      {
        lineNumber: 4,
        parts: [{ type: 'text', value: '' }],
      },
      {
        lineNumber: 5,
        parts: [
          { type: 'text', value: 'export type ApiResult' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: ' = { ok: true; data: T } | { ok: false; error: string };' },
        ],
      },
      {
        lineNumber: 6,
        parts: [{ type: 'text', value: '' }],
      },
      {
        lineNumber: 7,
        parts: [
          { type: 'text', value: 'export function formatError(err: ' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: '): string {' },
        ],
      },
      {
        lineNumber: 8,
        parts: [
          { type: 'text', value: '  return err ' },
          { type: 'blank', blankId: 'b6' },
          { type: 'text', value: ' Error ? err.message : "Kesalahan tidak dikenal";' },
        ],
      },
      {
        lineNumber: 9,
        parts: [{ type: 'text', value: '}' }],
      },
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'union literal',
        acceptedAnswers: [
          '"CASH" | "QRIS" | "DEBIT"',
          "'CASH' | 'QRIS' | 'DEBIT'",
          '"CASH"|"QRIS"|"DEBIT"',
        ],
        hint: 'Gabungan 3 literal: "CASH" | "QRIS" | "DEBIT".',
        widthCh: 28,
      },
      b2: {
        id: 'b2',
        placeholder: 'modifier',
        acceptedAnswers: ['readonly'],
        hint: 'Kata kunci agar properti id tidak boleh diubah ulang setelah dibuat.',
        widthCh: 12,
      },
      b3: {
        id: 'b3',
        placeholder: 'utility type',
        acceptedAnswers: ['Omit'],
        hint: 'Utility type untuk menurunkan tipe baru dengan membuang properti tertentu.',
        widthCh: 14,
      },
      b4: {
        id: 'b4',
        placeholder: 'generic',
        acceptedAnswers: ['<T>'],
        hint: 'Parameter tipe generic untuk pembungkus ApiResult.',
        widthCh: 10,
      },
      b5: {
        id: 'b5',
        placeholder: 'tipe aman',
        acceptedAnswers: ['unknown'],
        hint: 'Pengganti aman untuk any yang memaksa narrowing sebelum dipakai.',
        widthCh: 12,
      },
      b6: {
        id: 'b6',
        placeholder: 'operator',
        acceptedAnswers: ['instanceof'],
        hint: 'Operator untuk memeriksa apakah err adalah turunan class Error.',
        widthCh: 13,
      },
    },
    expectedOutput: [
      '[TSC] 0 error pada PaymentMethod, Product, CreateProduct, dan ApiResult<T>',
      '[SAFE] readonly melindungi id | unknown + instanceof menggantikan any',
    ],
  },
  scratchMission: {
    title: 'Bangun Mesin Keranjang & Checkout TypeScript Ketat (Zero any)',
    milestoneName: 'Milestone 10 · Mesin Keranjang & Checkout TypeScript Ketat (Zero any)',
    scenario:
      'Adaptasi proyek keranjang belanja menjadi modul TypeScript ketat tanpa satu pun tipe any: kontrak tipe domain, addCartItem imutabel, calculateSummary, parseSavedCart dari unknown, dan submitOrder bertipe ApiResult.',
    fileName: 'src/domain/posCart.ts',
    requirements: [
      'Definisikan PaymentMethod ("CASH" | "QRIS" | "DEBIT"), interface Product, CartItem, CartSummary, dan generic ApiResult<T>.',
      'Tulis addCartItem(cart: readonly CartItem[], product: Product): CartItem[] imutabel memakai .map() dan spread.',
      'Tulis calculateSummary(cart: readonly CartItem[], discountPercent = 0): CartSummary memakai .reduce(..., 0) dan Math.round().',
      'Tulis parseSavedCart(raw: string): CartItem[] yang memvalidasi JSON bertipe unknown memakai Array.isArray().',
      'Tulis async function submitOrder(...) dengan guard !response.ok, blok catch (err: unknown), dan instanceof Error.',
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Deklarasikan Kontrak Tipe & ApiResult<T>',
        instruction:
          'Buat literal union PaymentMethod, interface Product (dengan readonly id), CartItem, CartSummary, dan generic discriminated union ApiResult<T>.',
        whyItMatters:
          'Satu sumber kebenaran tipe data yang mencegah salah ketik properti dan metode pembayaran di seluruh proyek.',
        syntaxTip: 'type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string };',
        ruleIds: ['r1', 'r2'],
      },
      {
        stepNumber: 2,
        title: 'Tulis addCartItem() Imutabel',
        instruction:
          'Terima cart: readonly CartItem[] dan product: Product. Jika sudah ada gunakan .map() + spread dan batasi qty maksimal product.stock.',
        whyItMatters:
          'Menjamin data keranjang lama tidak berubah diam-diam dan stok tidak terlewati.',
        syntaxTip: 'return cart.map((i) => i.productId === product.id ? { ...i, qty: Math.min(i.qty + 1, product.stock) } : i);',
        ruleIds: ['r3'],
      },
      {
        stepNumber: 3,
        title: 'Hitung Ringkasan & Validasi parseSavedCart()',
        instruction:
          'Gunakan .reduce(..., 0) dan Math.round() di calculateSummary(), lalu validasi hasil JSON.parse() bertipe unknown di parseSavedCart().',
        whyItMatters:
          'Menghindari bug desimal uang serta melindungi aplikasi dari data localStorage korup.',
        syntaxTip: 'const parsed: unknown = JSON.parse(raw); if (!Array.isArray(parsed)) return [];',
        ruleIds: ['r4', 'r5'],
      },
      {
        stepNumber: 4,
        title: 'Rakit async submitOrder() dengan Narrowing unknown',
        instruction:
          'Periksa !response.ok, bungkus dengan try/catch (err: unknown), gunakan instanceof Error, lalu jalankan demo verifikasi di bagian bawah file.',
        whyItMatters:
          'Memastikan hasil jaringan dan error selalu dikembalikan dalam bentuk ApiResult<T> yang konsisten tanpa any.',
        syntaxTip: 'catch (err: unknown) { return { ok: false, error: err instanceof Error ? err.message : "Error" }; }',
        ruleIds: ['r6', 'r7', 'r8'],
      },
    ],
    starterCode: `// Milestone 10: Mesin Keranjang & Checkout TypeScript Ketat (Zero any)
// Ikuti Langkah 1 sampai 4 pada panel panduan di sebelah kiri.
`,
    solutionCode: `export type PaymentMethod = 'CASH' | 'QRIS' | 'DEBIT';

export interface Product {
  readonly id: number;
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

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string };

interface FakeResponse {
  ok: boolean;
  status: number;
  json: () => Promise<{ invoice: string }>;
}

export function addCartItem(cart: readonly CartItem[], product: Product): CartItem[] {
  if (product.stock <= 0) {
    return [...cart];
  }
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

export function calculateSummary(cart: readonly CartItem[], discountPercent = 0): CartSummary {
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const discount = Math.round(subtotal * (discountPercent / 100));
  const taxable = Math.max(0, subtotal - discount);
  const tax = Math.round(taxable * 0.11);
  return { subtotal, discount, tax, grandTotal: taxable + tax };
}

export function parseSavedCart(raw: string): CartItem[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    const items: CartItem[] = [];
    for (const row of parsed) {
      if (typeof row !== 'object' || row === null) continue;
      const obj = row as Record<string, unknown>;
      if (
        typeof obj.productId === 'number' &&
        typeof obj.name === 'string' &&
        typeof obj.price === 'number' &&
        typeof obj.qty === 'number'
      ) {
        items.push({
          productId: obj.productId,
          name: obj.name,
          price: obj.price,
          qty: obj.qty,
        });
      }
    }
    return items;
  } catch {
    return [];
  }
}

export async function submitOrder(
  cart: readonly CartItem[],
  paymentMethod: PaymentMethod,
  fetchFn: (url: string, init: { method: string; body: string }) => Promise<FakeResponse>
): Promise<ApiResult<{ invoice: string }>> {
  try {
    const response = await fetchFn('/api/orders', {
      method: 'POST',
      body: JSON.stringify({ items: cart, paymentMethod }),
    });
    if (!response.ok) {
      return { ok: false, error: 'HTTP ' + response.status };
    }
    const data = await response.json();
    return { ok: true, data };
  } catch (err: unknown) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Kesalahan tidak dikenal',
    };
  }
}

const kopi: Product = { id: 1, sku: 'KOP-01', name: 'Arabika', price: 45000, stock: 5 };
const cart1 = addCartItem([], kopi);
const cart2 = addCartItem(cart1, kopi);
const summary = calculateSummary(cart2, 0);
const restored = parseSavedCart(JSON.stringify(cart2));
const fakeFetch = async () => ({
  ok: true,
  status: 201,
  json: async () => ({ invoice: 'INV-1001' }),
});

const orderRes = await submitOrder(restored, 'QRIS', fakeFetch);
console.log('QTY:', cart2[0].qty, '| TOTAL:', summary.grandTotal);
console.log('PARSED:', restored.length);
console.log('ORDER:', orderRes.ok ? orderRes.data.invoice : orderRes.error);`,
    rules: [
      {
        id: 'r1',
        label: 'Mendefinisikan PaymentMethod, interface Product, dan CartItem',
        anyPatterns: ['interface Product'],
        allPatterns: ['PaymentMethod', 'interface CartItem'],
      },
      {
        id: 'r2',
        label: 'Memakai generic discriminated union ApiResult<T>',
        anyPatterns: ['ApiResult<T>'],
        allPatterns: ['ok: true', 'ok: false'],
      },
      {
        id: 'r3',
        label: 'Fungsi addCartItem imutabel dengan readonly CartItem[], .map(), dan spread',
        anyPatterns: ['addCartItem'],
        allPatterns: ['readonly CartItem[]', '.map(', '...'],
      },
      {
        id: 'r4',
        label: 'calculateSummary memakai .reduce() dan Math.round()',
        anyPatterns: ['calculateSummary'],
        allPatterns: ['.reduce(', 'Math.round('],
      },
      {
        id: 'r5',
        label: 'parseSavedCart memvalidasi JSON bertipe unknown dengan Array.isArray()',
        anyPatterns: ['parseSavedCart'],
        allPatterns: ['unknown', 'Array.isArray('],
      },
      {
        id: 'r6',
        label: 'submitOrder memakai async/await dan memeriksa !response.ok atau !res.ok',
        anyPatterns: ['!response.ok', '!res.ok'],
        allPatterns: ['async function submitOrder'],
      },
      {
        id: 'r7',
        label: 'Blok catch bertipe unknown dengan narrowing instanceof Error',
        anyPatterns: [
          'catch (err: unknown)',
          'catch (error: unknown)',
          'catch (e: unknown)',
          'catch(err: unknown)',
          'catch(error: unknown)',
          'catch(e: unknown)',
        ],
        allPatterns: ['instanceof Error'],
      },
      {
        id: 'r8',
        label: 'Bebas tipe any (Zero any) dan mengunci readonly id',
        anyPatterns: ['readonly id: number'],
        forbiddenPatterns: [': any', ':any', 'as any', '<any>'],
      },
    ],
    expectedOutput: ['QTY: 2 | TOTAL: 99900', 'PARSED: 1', 'ORDER: INV-1001'],
  },
  quiz: [
    {
      id: 'f10-q1',
      question:
        'Kapan pemeriksaan tipe TypeScript bekerja, dan apa dampaknya bagi data JSON dari API?',
      options: [
        'Hanya saat compile-time dan terhapus saat runtime; data JSON dari luar tetap wajib divalidasi saat runtime',
        'Otomatis memvalidasi semua JSON di browser saat runtime',
        'Berjalan di dalam server jaringan internet',
        'Menggantikan kebutuhan blok try/catch',
      ],
      correctIndex: 0,
      explanation:
        'TypeScript adalah perlindungan compile-time. Saat dikompilasi ke JavaScript, semua anotasi tipe terhapus sehingga data dari API atau storage tetap perlu dicek saat runtime.',
    },
    {
      id: 'f10-q2',
      question:
        'Apa fungsi opsi `"noEmit": true` di dalam `tsconfig.json` saat menjalankan `npx tsc --noEmit`?',
      options: [
        'Menghapus seluruh file .ts di dalam folder src/',
        'Memeriksa tipe saja tanpa menghasilkan file output .js baru',
        'Mematikan seluruh pesan error TypeScript',
        'Mengubah semua tipe menjadi any otomatis',
      ],
      correctIndex: 1,
      explanation:
        'Dengan `"noEmit": true`, `tsc` fokus bertindak sebagai pemeriksa kesehatan tipe tanpa mengotori folder dengan file `.js` hasil kompilasi.',
    },
    {
      id: 'f10-q3',
      question: 'Apa efek menambahkan `readonly` pada parameter `cart: readonly CartItem[]`?',
      options: [
        'Mengubah semua properti objek di dalam proyek menjadi string',
        'Membuat kode berjalan 2x lebih lambat di browser',
        'Melarang mutasi langsung seperti `cart.push(...)` saat kompilasi',
        'Menghapus seluruh item keranjang otomatis',
      ],
      correctIndex: 2,
      explanation:
        '`readonly CartItem[]` melindungi array dari mutasi langsung sehingga mendorong pola imutabel (`[...cart, item]`, `.map()`, `.filter()`).',
    },
    {
      id: 'f10-q4',
      question:
        'Manakah deklarasi yang benar untuk membatasi nilai `PaymentMethod` agar menolak typo `"qris"`?',
      options: [
        'interface PaymentMethod = string',
        'const PaymentMethod: "CASH" | "QRIS" | "DEBIT"',
        'type PaymentMethod = any',
        'type PaymentMethod = "CASH" | "QRIS" | "DEBIT";',
      ],
      correctIndex: 3,
      explanation:
        'String literal union (`type PaymentMethod = "CASH" | "QRIS" | "DEBIT";`) membatasi nilai tepat pada tiga teks tersebut.',
    },
    {
      id: 'f10-q5',
      question: 'Apa keuntungan utama **Discriminated Union** `{ ok: true; data: T } | { ok: false; error: string }`?',
      options: [
        'Setelah mengecek `if (res.ok)`, TypeScript otomatis tahu `res.data` pasti ada di cabang sukses dan `res.error` di cabang gagal',
        'Memungkinkan kita tidak pernah menulis `if` lagi',
        'Menghapus kebutuhan penanganan error di aplikasi',
        'Mengubah objek menjadi array otomatis',
      ],
      correctIndex: 0,
      explanation:
        'Properti diskriminator `ok` membuat TypeScript melakukan narrowing presisi sehingga akses properti antar cabang tidak pernah tertukar.',
    },
    {
      id: 'f10-q6',
      question: 'Apa return type yang benar untuk fungsi `async function ambilNama()` yang mengembalikan `"Kopi"`?',
      options: ['string', 'Promise<string>', 'void', 'readonly string'],
      correctIndex: 1,
      explanation:
        'Setiap fungsi `async` selalu membungkus nilai kembaliannya ke dalam `Promise`, sehingga return type-nya adalah `Promise<string>`.',
    },
    {
      id: 'f10-q7',
      question: 'Untuk apa constraint `<T extends { id: number }>` pada fungsi generic `cariById`?',
      options: [
        'Membatasi panjang array maksimal 1 item',
        'Mengubah semua nilai id menjadi string',
        'Menjamin bahwa setiap tipe `T` yang dikirim memiliki properti `id` bertipe `number`',
        'Menghapus properti selain id dari objek hasil',
      ],
      correctIndex: 2,
      explanation:
        'Tanpa constraint `extends { id: number }`, TypeScript tidak akan mengizinkan kita mengakses `item.id` di dalam fungsi generic.',
    },
    {
      id: 'f10-q8',
      question: 'Apa kegunaan Utility Type `Omit<Product, "id">` pada TypeScript?',
      options: [
        'Menghapus properti id dari objek saat aplikasi berjalan di browser',
        'Mengubah semua properti Product menjadi opsional',
        'Mengubah tipe properti id menjadi any',
        'Membuat tipe baru berisi seluruh properti Product kecuali `id`',
      ],
      correctIndex: 3,
      explanation:
        '`Omit<Product, "id">` menurunkan tipe payload tambah produk baru secara bersih tanpa menyalin ulang seluruh properti.',
    },
    {
      id: 'f10-q9',
      question:
        'Mengapa tipe `unknown` jauh lebih aman daripada `any` saat menangani error di blok `catch`?',
      options: [
        'Karena `unknown` bisa langsung diakses tanpa pemeriksaan apa pun',
        'Karena `unknown` memaksa kita melakukan narrowing (`instanceof Error` atau `typeof`) sebelum mengakses propertinya',
        'Karena `any` tidak tersedia pada TypeScript modern',
        'Karena `unknown` otomatis memperbaiki error runtime',
      ],
      correctIndex: 1,
      explanation:
        '`any` mematikan seluruh pemeriksaan tipe TypeScript, sedangkan `unknown` tetap menjaga keamanan sampai tipe aslinya dibuktikan.',
    },
    {
      id: 'f10-q10',
      question:
        'Saat memigrasikan `JSON.parse(raw)` dari proyek JavaScript ke TypeScript ketat, langkah paling aman adalah...',
      options: [
        'Langsung menulis `JSON.parse(raw) as CartItem[]` tanpa pengecekan',
        'Menaruh tipe `any` pada seluruh fungsi keranjang',
        'Menangkap ke `unknown` di dalam `try/catch`, cek `Array.isArray()`, dan validasi tiap propertinya',
        'Menghapus `try/catch` agar error cepat terlihat pengguna',
      ],
      correctIndex: 2,
      explanation:
        'Karena `as CartItem[]` tidak memvalidasi data saat runtime, memeriksa hasil `unknown` secara nyata adalah cara paling aman mencegah crash dari data rusak.',
    },
  ],
};
