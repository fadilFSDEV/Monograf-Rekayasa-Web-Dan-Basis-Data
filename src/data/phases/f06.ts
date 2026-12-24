import type { RawPhaseModule } from '../../types';

export const PHASE_F06: RawPhaseModule = {
  id: 6,
  blockId: 'B',
  status: 'ready',
  layer: 'Blok B · Frontend Dasar',
  title: 'Logika Pemrograman II: Fungsi, Array & Object',
  shortTitle: 'Logika JS II',
  subtitle:
    'Fungsi, scope, arrow function, array, object, array of objects, method array (forEach, map, filter, find, reduce, sort, some, every), dan pemecahan masalah bertahap dengan 32 latihan kecil.',
  estimatedMinutes: 1080,
  posMilestone:
    'Modul data toko: cari produk, total stok, produk terlaris & isi keranjang',
  objectives: [
    'Membungkus perhitungan berulang menjadi fungsi (function) lengkap dengan parameter, nilai default, dan return.',
    'Memahami ruang hidup variabel (scope lokal, blok, dan global) serta menulis arrow function secara ringkas.',
    'Mengelola daftar data berurutan memakai array (index mulai dari 0, length, push, pop, shift, unshift, includes, indexOf, join, dan loop for).',
    'Memodelkan satu entitas utuh memakai object (properti key-value, notasi titik vs kurung siku, nested object, method, dan this).',
    'Mengolah koleksi data produk dalam bentuk array of objects menggunakan perulangan for.',
    'Menyederhanakan pengolahan daftar memakai method array forEach, map, filter, dan find.',
    'Meringkas data dengan reduce (wajib nilai awal), mengurutkan aman dengan slice().sort(), serta mengecek syarat dengan some dan every.',
    'Memecah soal cerita TokoKarsa menjadi langkah bahasa manusia (pseudocode) lalu mengubahnya menjadi kode yang rapi dan teruji.',
  ],
  submodules: [
    {
      id: 'f06-m1',
      code: '06.1',
      title: 'Fungsi: Membuat Mesin Kecil yang Bisa Dipakai Ulang',
      summary:
        'Setelah sub-modul ini kamu bisa membuat fungsi memakai kata kunci function, menerima input lewat parameter (termasuk nilai default), dan mengembalikan hasil dengan return.',
      estimatedMinutes: 120,
      paragraphs: [
        'Di Fase 05, kalau kita ingin menghitung harga setelah diskon untuk tiga barang berbeda, kita terpaksa menyalin rumus yang sama tiga kali. Selain melelahkan, bila rumus pajaknya berubah kita harus mengedit semua salinan tersebut satu per satu. Untuk mencegah pengulangan seperti itu, JavaScript menyediakan fungsi (function).',
        'Sebuah fungsi bisa dibayangkan sebagai blok kode bernama yang menunggu untuk dipanggil. Kita menuliskan namanya, menyiapkan daftar bahan masukan di dalam tanda kurung (disebut parameter), lalu menulis langkah perhitungannya di dalam kurung kurawal. Saat fungsi dipanggil, nilai nyata yang kita kirimkan ke dalamnya disebut argumen.',
        'Perbedaan penting bagi pemula adalah console.log() hanya mencetak teks ke layar, sedangkan return mengirim hasil keluar dari fungsi agar bisa disimpan di variabel atau dipakai pada hitungan berikutnya. Kita juga dapat memberi nilai default pada parameter (misalnya diskon = 0) sebagai nilai cadangan ketika pemanggil lupa mengirim argumen tersebut.',
        'Coba sendiri: jalankan contoh kode di bawah di console browser atau file Node.js. Panggil fungsi hitungTotalBayar dengan pasangan harga, jumlah, dan persen diskon yang berbeda, lalu perhatikan bagaimana satu mesin kode sanggup menghitung banyak transaksi.',
      ],
      analogy:
        'Bayangkan fungsi seperti mesin kasir mini di meja TokoKarsa. Kamu memasukkan bahan (argumen: harga 25000 dan jumlah 3), mesin memproses rumusnya di dalam, lalu mengeluarkan kertas hasil (return: 75000). Kamu tidak perlu merakit ulang mesinnya setiap ada pelanggan baru.',
      bullets: [
        'Gunakan kata kunci function namaFungsi(parameter) { ... } untuk mendefinisikan fungsi.',
        'Parameter adalah label masukan di definisi fungsi; argumen adalah nilai nyata saat fungsi dipanggil.',
        'Gunakan return agar fungsi mengembalikan nilai hasil yang bisa disimpan ke variabel.',
        'Fungsi tanpa return (atau return kosong) secara otomatis menghasilkan undefined.',
        'Nilai default parameter ditulis seperti function f(persen = 0) sebagai cadangan jika argumen tidak dikirim.',
      ],
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Fungsi Hitung Harga Akhir TokoKarsa',
        language: 'javascript',
        caption:
          'Perhatikan bagaimana parameter default, return, dan pemanggilan fungsi bekerja sama.',
        lines: [
          {
            code: 'function hitungTotalBayar(harga, jumlah, persenDiskon = 0) {',
            syntaxFocus: 'Deklarasi function + nilai default parameter',
            explanation:
              'Membuat fungsi bernama hitungTotalBayar dengan 3 parameter. Jika persenDiskon tidak dikirim saat dipanggil, nilainya otomatis 0.',
            whyUsed:
              'Menghindari pengulangan rumus dan memastikan fungsi tetap aman meski argumen diskon tidak disebutkan.',
          },
          {
            code: '  const subtotal = harga * jumlah;',
            syntaxFocus: 'Perhitungan di dalam badan fungsi',
            explanation:
              'Menghitung subtotal dari harga dikali jumlah dan menyimpannya di variabel const sementara.',
            whyUsed:
              'Membuat langkah perhitungan mudah dibaca sebelum potongan diskon diterapkan.',
          },
          {
            code: '  const potongan = Math.round(subtotal * (persenDiskon / 100));',
            syntaxFocus: 'Pembulatan diskon Rupiah',
            explanation:
              'Menghitung nominal potongan persen lalu membulatkannya dengan Math.round() agar tetap berupa bilangan bulat.',
            whyUsed:
              'Menjaga semua angka Rupiah bebas pecahan desimal aneh.',
          },
          {
            code: '  return subtotal - potongan;',
            syntaxFocus: 'Kata kunci return',
            explanation:
              'Mengembalikan nilai akhir ke baris tempat fungsi ini dipanggil sekaligus menghentikan eksekusi di dalam fungsi.',
            whyUsed:
              'Agar hasil hitungan bisa disimpan ke variabel atau dipakai dalam perhitungan lain.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup blok fungsi',
            explanation:
              'Menandai berakhirnya isi fungsi hitungTotalBayar. Kode di dalam fungsi belum berjalan sebelum dipanggil.',
            whyUsed:
              'Menentukan batas instruksi milik fungsi tersebut.',
          },
          {
            code: 'const bayarNormal = hitungTotalBayar(20000, 3);',
            syntaxFocus: 'Pemanggilan tanpa argumen ketiga',
            explanation:
              'Memanggil fungsi dengan harga 20000 dan jumlah 3; persenDiskon otomatis memakai nilai default 0.',
            whyUsed:
              'Praktis untuk transaksi reguler tanpa diskon.',
          },
          {
            code: 'const bayarPromo = hitungTotalBayar(20000, 3, 10);',
            syntaxFocus: 'Pemanggilan dengan 3 argumen',
            explanation:
              'Memanggil fungsi yang sama dengan tambahan argumen diskon 10 persen.',
            whyUsed:
              'Satu fungsi melayani baik harga normal maupun harga promo.',
          },
          {
            code: 'console.log(`Normal: Rp ${bayarNormal}`);',
            syntaxFocus: 'Cetak hasil return pertama',
            explanation:
              'Menampilkan nilai yang dikembalikan fungsi untuk transaksi normal (60000).',
            whyUsed:
              'Memastikan output sesuai ekspektasi tanpa memodifikasi isi fungsi.',
          },
          {
            code: 'console.log(`Promo: Rp ${bayarPromo}`);',
            syntaxFocus: 'Cetak hasil return kedua',
            explanation:
              'Menampilkan nilai yang dikembalikan fungsi untuk transaksi promo (54000).',
            whyUsed:
              'Membuktikan satu fungsi dapat dipakai ulang untuk banyak skenario.',
          },
        ],
      },
      exercises: [
        {
          id: 'f06-m1-ex1',
          title: 'Fungsi Sapaan Kasir',
          instruction:
            'Lengkapi fungsi sapaPelanggan(nama) agar mengembalikan kalimat persis "Halo, " diikuti nama dan tanda seru "!". Dengan argumen "Rina", output harus:\nHalo, Rina!',
          difficulty: 1,
          starterCode:
            'function sapaPelanggan(nama) {\n  // Kembalikan teks sapaan menggunakan return\n  return "";\n}\n\nconsole.log(sapaPelanggan("Rina"));\n',
          expectedOutput: ['Halo, Rina!'],
          hints: [
            'Gunakan template literal backtick: return `Halo, ${nama}!`;',
            'Pastikan memakai tanda koma setelah Halo dan tanda seru di akhir.',
          ],
          solution:
            'function sapaPelanggan(nama) {\n  return `Halo, ${nama}!`;\n}\n\nconsole.log(sapaPelanggan("Rina"));',
        },
        {
          id: 'f06-m1-ex2',
          title: 'Fungsi Hitung Subtotal',
          instruction:
            'Lengkapi fungsi hitungSubtotal(harga, jumlah) agar mengembalikan hasil harga * jumlah. Output harus:\nTotal 1: 45000\nTotal 2: 36000',
          difficulty: 1,
          starterCode:
            'function hitungSubtotal(harga, jumlah) {\n  return 0;\n}\n\nconsole.log("Total 1:", hitungSubtotal(15000, 3));\nconsole.log("Total 2:", hitungSubtotal(12000, 3));\n',
          expectedOutput: ['Total 1: 45000', 'Total 2: 36000'],
          hints: [
            'Ganti angka 0 setelah return dengan perkalian parameter harga dan jumlah.',
            'Tulis: return harga * jumlah;',
          ],
          solution:
            'function hitungSubtotal(harga, jumlah) {\n  return harga * jumlah;\n}\n\nconsole.log("Total 1:", hitungSubtotal(15000, 3));\nconsole.log("Total 2:", hitungSubtotal(12000, 3));',
        },
        {
          id: 'f06-m1-ex3',
          title: 'Parameter dengan Nilai Default & Pembulatan Pajak',
          instruction:
            'Lengkapi fungsi hitungDenganPajak(nominal, pajakPersen = 11) agar memiliki nilai default 11, menghitung pajak dengan Math.round(nominal * (pajakPersen / 100)), lalu mengembalikan nominal + pajak. Output harus:\nDefault 11%: 17261\nKhusus 5%: 16328',
          difficulty: 2,
          starterCode:
            'function hitungDenganPajak(nominal, pajakPersen = 0) {\n  // 1. Ubah default pajakPersen menjadi 11\n  // 2. Hitung pajak dengan Math.round(nominal * (pajakPersen / 100))\n  // 3. Kembalikan nominal + pajak\n  return 0;\n}\n\nconsole.log("Default 11%:", hitungDenganPajak(15550));\nconsole.log("Khusus 5%:", hitungDenganPajak(15550, 5));\n',
          expectedOutput: ['Default 11%: 17261', 'Khusus 5%: 16328'],
          hints: [
            'Ubah nilai default di tanda kurung fungsi menjadi pajakPersen = 11.',
            'Hitung const pajak = Math.round(nominal * (pajakPersen / 100)); lalu return nominal + pajak;',
          ],
          solution:
            'function hitungDenganPajak(nominal, pajakPersen = 11) {\n  const pajak = Math.round(nominal * (pajakPersen / 100));\n  return nominal + pajak;\n}\n\nconsole.log("Default 11%:", hitungDenganPajak(15550));\nconsole.log("Khusus 5%:", hitungDenganPajak(15550, 5));',
        },
        {
          id: 'f06-m1-ex4',
          title: 'Fungsi Label Status Stok',
          instruction:
            'Lengkapi fungsi cekStatusStok(stok) yang mengembalikan:\n- "Habis" bila stok <= 0\n- "Menipis" bila stok <= 5\n- "Aman" selainnya\nOutput harus:\nHabis\nMenipis\nAman',
          difficulty: 3,
          starterCode:
            'function cekStatusStok(stok) {\n  return "Belum dicek";\n}\n\nconsole.log(cekStatusStok(0));\nconsole.log(cekStatusStok(4));\nconsole.log(cekStatusStok(12));\n',
          expectedOutput: ['Habis', 'Menipis', 'Aman'],
          hints: [
            'Gunakan if (stok <= 0) return "Habis"; lalu else if (stok <= 5) return "Menipis";',
            'Di luar kedua kondisi tersebut, kembalikan "Aman".',
          ],
          solution:
            'function cekStatusStok(stok) {\n  if (stok <= 0) {\n    return "Habis";\n  }\n  if (stok <= 5) {\n    return "Menipis";\n  }\n  return "Aman";\n}\n\nconsole.log(cekStatusStok(0));\nconsole.log(cekStatusStok(4));\nconsole.log(cekStatusStok(12));',
        },
      ],
      pitfalls: [
        {
          title: 'Lupa menulis return sehingga hasil bernilai undefined',
          mistake:
            'Hanya menulis console.log(harga * jumlah) di dalam fungsi, lalu berharap const total = hitungSubtotal(10000, 2) berisi 20000.',
          industryFix:
            'Kembalikan hasilnya dengan return harga * jumlah; lalu biarkan pemanggil yang mencetak atau mengolahnya.',
        },
        {
          title: 'Mendefinisikan fungsi tapi lupa memanggilnya',
          mistake:
            'Sudah menulis function cetakHeader() { ... } dengan rapi, namun tidak pernah menulis cetakHeader(); sehingga tidak ada output apa pun.',
          industryFix:
            'Ingat bahwa definisi fungsi hanya merakit mesinnya; selalu panggil dengan tanda kurung () untuk menjalankannya.',
        },
        {
          title: 'Menulis baris kode setelah return',
          mistake:
            'Menaruh console.log("Selesai") tepat di bawah baris return total; dan heran mengapa pesan itu tidak pernah tercetak.',
          industryFix:
            'Perintah return langsung mengakhiri fungsi; pindahkan log atau pengecekan ke baris sebelum return.',
        },
      ],
    },
    {
      id: 'f06-m2',
      code: '06.2',
      title: 'Scope Dasar (Lokal vs Global) & Arrow Function',
      summary:
        'Setelah sub-modul ini kamu bisa membedakan variabel scope global, fungsi, dan blok, serta menulis fungsi singkat menggunakan sintaks arrow function (=>).',
      estimatedMinutes: 120,
      paragraphs: [
        'Scope adalah aturan yang menentukan di bagian mana sebuah variabel boleh dibaca. Variabel yang dibuat di luar fungsi atau blok mana pun disebut scope global—bisa dibaca dari mana saja. Sebaliknya, variabel yang dibuat di dalam fungsi atau di dalam kurung kurawal if/for disebut scope lokal atau scope blok—hanya hidup di dalam ruang itu saja.',
        'Aturan scope ini justru menyelamatkan kita. Bayangkan bila dua fungsi berbeda sama-sama membuat const hasil; karena masing-masing punya scope lokal sendiri, keduanya tidak saling menabrak atau menimpa. Namun hindari menumpuk terlalu banyak data penting di variabel global karena perubahan dari satu fungsi bisa memengaruhi fungsi lain secara tidak terduga.',
        'Selain gaya function biasa, JavaScript modern sangat sering memakai arrow function (ditulis dengan tanda panah =>). Arrow function disimpan ke dalam variabel const, misalnya const tambah = (a, b) => a + b;. Jika isinya hanya satu ekspresi (potongan kode yang langsung menghasilkan satu nilai, seperti a + b), kita boleh menghilangkan kurung kurawal dan kata return (disebut implicit return). Bila isinya lebih dari satu baris, gunakan kurung kurawal dan tulis return seperti biasa.',
        'Coba sendiri: tambahkan baris console.log(ppn); di bagian paling bawah contoh kode di bawah (di luar fungsi buatLabel), jalankan, amati pesan ReferenceError yang muncul, lalu hapus kembali baris tersebut agar kode kembali berjalan.',
      ],
      analogy:
        'Anggap toko TokoKarsa memiliki papan pengumuman di ruang utama (scope global) yang bisa dilihat semua kasir. Sementara catatan coretan di meja masing-masing kasir (scope lokal) hanya bisa dilihat oleh kasir yang duduk di meja itu. Jika kasir lain mencoba membaca coretan tersebut dari luar meja, ia tidak akan menemukannya.',
      bullets: [
        'Variabel global dapat diakses dari dalam fungsi, tetapi variabel lokal tidak bisa diakses dari luar fungsi atau blok.',
        'const dan let menghormati batas kurung kurawal {} (block scope), termasuk di dalam if dan for.',
        'Bentuk blok arrow function: const fn = (a, b) => { return a + b; };',
        'Bentuk ringkas arrow function satu baris: const fn = (a, b) => a + b; (tanpa kurung kurawal dan tanpa kata return).',
        'Biasakan mengirim data lewat parameter fungsi daripada mengandalkan terlalu banyak variabel global.',
      ],
      table: {
        caption: 'Tabel 6.1 — Perbandingan Penulisan Function Biasa & Arrow Function',
        headers: ['Bentuk', 'Contoh Kode', 'Kapan Dipakai'],
        rows: [
          ['Function deklarasi', 'function kali(a, b) { return a * b; }', 'Fungsi utama yang jelas namanya dan multi-baris'],
          ['Arrow blok multi-baris', 'const kali = (a, b) => { return a * b; };', 'Fungsi logika singkat beberapa baris di variabel const'],
          ['Arrow ringkas 1 baris', 'const kali = (a, b) => a * b;', 'Perhitungan sangat pendek satu baris (akan sering dipakai di sub-modul berikutnya)'],
          ['Arrow 1 parameter', 'const pajak = harga => Math.round(harga * 0.11);', 'Satu masukan sederhana (kurung parameter opsional)'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Scope Lokal vs Global & Arrow Function',
        language: 'javascript',
        caption:
          'Lihat perbedaan namaToko (global), ppn (lokal di dalam fungsi buatLabel), dan dua gaya penulisan arrow function.',
        lines: [
          {
            code: 'const namaToko = "TokoKarsa";',
            syntaxFocus: 'Variabel scope global',
            explanation:
              'Dideklarasikan di luar semua fungsi sehingga bisa dibaca dari seluruh baris di file ini.',
            whyUsed:
              'Cocok untuk konstanta tetap yang memang dipakai bersama di banyak fungsi.',
          },
          {
            code: 'const hitungPpn = (nominal) => Math.round(nominal * 0.11);',
            syntaxFocus: 'Arrow function ringkas (implicit return)',
            explanation:
              'Karena tidak memakai kurung kurawal {}, hasil Math.round(...) langsung dikembalikan tanpa menulis kata return.',
            whyUsed:
              'Sangat ringkas dan rapi untuk rumus satu baris yang sering dipakai.',
          },
          {
            code: 'const buatLabel = (nominal) => {',
            syntaxFocus: 'Arrow function dengan blok {}',
            explanation:
              'Saat fungsi memiliki lebih dari satu baris, kita membuka kurung kurawal seperti fungsi biasa.',
            whyUsed:
              'Memberi ruang untuk menyiapkan variabel lokal perantara.',
          },
          {
            code: '  const ppn = hitungPpn(nominal);',
            syntaxFocus: 'Variabel scope lokal',
            explanation:
              'Variabel ppn hanya dikenal di dalam blok buatLabel. Di luar kurung kurawal ia tidak ada.',
            whyUsed:
              'Mencegah bentrok nama dengan variabel ppn lain di bagian kode berbeda.',
          },
          {
            code: '  return `${namaToko} - Total + PPN: Rp ${nominal + ppn}`;',
            syntaxFocus: 'Akses global + lokal + return eksplisit',
            explanation:
              'Fungsi membaca namaToko dari scope global dan ppn dari scope lokal, lalu wajib memakai return karena memakai kurung kurawal {}.',
            whyUsed:
              'Menggabungkan informasi bersama dan hasil olahan lokal secara aman.',
          },
          {
            code: '};',
            syntaxFocus: 'Penutup arrow function',
            explanation:
              'Menutup definisi fungsi buatLabel yang disimpan dalam variabel const.',
            whyUsed:
              'Titik koma menandai akhir pernyataan penugasan variabel.',
          },
          {
            code: 'console.log(buatLabel(50000));',
            syntaxFocus: 'Pemanggilan arrow function',
            explanation:
              'Memanggil buatLabel dengan angka 50000; mencetak "TokoKarsa - Total + PPN: Rp 55500".',
            whyUsed:
              'Menunjukkan arrow function dipanggil persis sama seperti fungsi biasa.',
          },
        ],
      },
      exercises: [
        {
          id: 'f06-m2-ex1',
          title: 'Ubah ke Arrow Function Ringkas',
          instruction:
            'Ubah fungsi hitungKembalian menjadi arrow function satu baris (implicit return) agar mengembalikan uangBayar - total. Output harus:\nKembalian: 15000',
          difficulty: 1,
          starterCode:
            'function hitungKembalian(uangBayar, total) {\n  return 0;\n}\n\nconsole.log("Kembalian:", hitungKembalian(50000, 35000));\n',
          expectedOutput: ['Kembalian: 15000'],
          hints: [
            'Ganti function hitungKembalian(...) { ... } menjadi const hitungKembalian = (uangBayar, total) => uangBayar - total;',
            'Jangan menambahkan kurung kurawal {} bila tidak menulis kata return.',
          ],
          solution:
            'const hitungKembalian = (uangBayar, total) => uangBayar - total;\n\nconsole.log("Kembalian:", hitungKembalian(50000, 35000));',
        },
        {
          id: 'f06-m2-ex2',
          title: 'Arrow Function Format Rupiah',
          instruction:
            'Lengkapi arrow function formatRupiah(angka) agar mengembalikan teks "Rp " diikuti angka. Output harus:\nRp 25000\nRp 9900',
          difficulty: 1,
          starterCode:
            'const formatRupiah = (angka) => "";\n\nconsole.log(formatRupiah(25000));\nconsole.log(formatRupiah(9900));\n',
          expectedOutput: ['Rp 25000', 'Rp 9900'],
          hints: [
            'Gunakan template literal backtick di sebelah kanan =>.',
            'Tulis: const formatRupiah = (angka) => `Rp ${angka}`;',
          ],
          solution:
            'const formatRupiah = (angka) => `Rp ${angka}`;\n\nconsole.log(formatRupiah(25000));\nconsole.log(formatRupiah(9900));',
        },
        {
          id: 'f06-m2-ex3',
          title: 'Perbaiki Return yang Hilang di Arrow Blok',
          instruction:
            'Arrow function hitungDiskonMember di bawah memakai kurung kurawal {} tetapi lupa menulis kata return sehingga mencetak undefined. Perbaiki agar output menjadi:\nPotongan: 15000\nPotongan: 0',
          difficulty: 2,
          starterCode:
            'const hitungDiskonMember = (total, isMember) => {\n  const potongan = isMember ? Math.round(total * 0.1) : 0;\n  potongan;\n};\n\nconsole.log("Potongan:", hitungDiskonMember(150000, true));\nconsole.log("Potongan:", hitungDiskonMember(150000, false));\n',
          expectedOutput: ['Potongan: 15000', 'Potongan: 0'],
          hints: [
            'Setiap arrow function yang memakai kurung kurawal {} wajib memakai kata kunci return.',
            'Ubah baris potongan; menjadi return potongan;',
          ],
          solution:
            'const hitungDiskonMember = (total, isMember) => {\n  const potongan = isMember ? Math.round(total * 0.1) : 0;\n  return potongan;\n};\n\nconsole.log("Potongan:", hitungDiskonMember(150000, true));\nconsole.log("Potongan:", hitungDiskonMember(150000, false));',
        },
        {
          id: 'f06-m2-ex4',
          title: 'Perbaiki Bug Scope di dalam Blok if',
          instruction:
            'Pada fungsi cekGratisOngkir, variabel status dideklarasikan ulang dengan const di dalam blok if sehingga tidak mengubah status di luar if. Perbaiki deklarasi dan penugasannya agar output menjadi:\nGratis ongkir\nBayar ongkir',
          difficulty: 3,
          starterCode:
            'const cekGratisOngkir = (belanja) => {\n  let status = "Bayar ongkir";\n  if (belanja >= 100000) {\n    const status = "Gratis ongkir";\n  }\n  return status;\n};\n\nconsole.log(cekGratisOngkir(120000));\nconsole.log(cekGratisOngkir(50000));\n',
          expectedOutput: ['Gratis ongkir', 'Bayar ongkir'],
          hints: [
            'Di dalam if, menulis const status membuat variabel baru terpisah yang langsung hilang saat blok if ditutup.',
            'Hapus kata const di dalam if sehingga cukup menulis: status = "Gratis ongkir";',
          ],
          solution:
            'const cekGratisOngkir = (belanja) => {\n  let status = "Bayar ongkir";\n  if (belanja >= 100000) {\n    status = "Gratis ongkir";\n  }\n  return status;\n};\n\nconsole.log(cekGratisOngkir(120000));\nconsole.log(cekGratisOngkir(50000));',
        },
      ],
      pitfalls: [
        {
          title: 'Menulis arrow function berblok {} tanpa return',
          mistake:
            'Menulis const tambah = (a, b) => { a + b; }; lalu bingung mengapa hasilnya selalu undefined.',
          industryFix:
            'Pilih salah satu: hapus kurung kurawal (a, b) => a + b, atau tulis return secara eksplisit di dalam {}.',
        },
        {
          title: 'Menutupi variabel luar (shadowing) tanpa sengaja',
          mistake:
            'Menulis let status di luar if lalu menulis const status lagi di dalam if dengan niat mengubah nilainya.',
          industryFix:
            'Saat ingin mengganti nilai variabel yang sudah ada, jangan tulis const atau let ulang di dalam blok.',
        },
        {
          title: 'Memanggil variabel lokal dari luar fungsi',
          mistake:
            'Membuat const total = 50000 di dalam fungsi, lalu mencoba console.log(total) di luar fungsi sehingga muncul ReferenceError.',
          industryFix:
            'Keluarkan nilainya lewat return dan tampung pada variabel baru di luar fungsi.',
        },
      ],
    },
    {
      id: 'f06-m3',
      code: '06.3',
      title: 'Array: Menyimpan & Mengolah Daftar Berurutan',
      summary:
        'Setelah sub-modul ini kamu bisa membuat array, mengakses elemen lewat index (mulai dari 0), mengubah isi dengan push/pop/shift/unshift, mencari nilai dengan includes/indexOf, dan menelusurinya dengan loop for.',
      estimatedMinutes: 135,
      paragraphs: [
        'Kalau TokoKarsa punya 50 nama produk, membuat variabel produk1, produk2, sampai produk50 tentu tidak masuk akal. Kita butuh satu wadah berurutan yang mampu menampung banyak nilai sekaligus: itulah array, ditulis menggunakan tanda kurung siku [...].',
        'Setiap isi di dalam array disebut elemen, dan setiap elemen punya nomor urut bernama index. Jebakan klasik pemula adalah index di JavaScript selalu dimulai dari 0, bukan 1. Jadi elemen pertama berada di index 0, dan elemen terakhir selalu berada di index array.length - 1.',
        'Array menyediakan beberapa perintah bawaan yang sering dipakai harian: push() menambah ke belakang, pop() mengambil dari belakang, unshift() menambah ke depan, shift() mengambil dari depan, includes() mengecek apakah suatu nilai ada (mengembalikan true/false), indexOf() mencari nomor index sebuah nilai (mengembalikan -1 jika tidak ketemu), dan join(", ") menggabungkan seluruh elemen menjadi satu teks.',
        'Perlu diketahui bahwa meskipun sebuah array dibuat dengan const, isinya tetap boleh ditambah atau dihapus dengan push/pop karena yang dikunci const adalah wadahnya (bukan elemen di dalamnya). Coba sendiri: ubah isi array produk di contoh kode bawah, tambahkan satu item dengan push(), lalu cetak lagi memakai loop for.',
      ],
      analogy:
        'Bayangkan array seperti deretan laci bernomor di meja kasir. Laci paling kiri diberi nomor 0, sebelahnya 1, sebelahnya 2, dan seterusnya. Properti .length memberi tahu berapa total laci yang terisi. push() menaruh barang baru di laci paling kanan, sedangkan pop() mengambil barang dari laci paling kanan.',
      bullets: [
        'Index array selalu dimulai dari 0; elemen terakhir berada di array[array.length - 1].',
        'push()/pop() bekerja di ujung belakang; unshift()/shift() bekerja di ujung depan.',
        'includes(nilai) menghasilkan boolean true/false; indexOf(nilai) menghasilkan angka index atau -1 bila tidak ada.',
        'Gunakan loop for (let i = 0; i < arr.length; i++) untuk mengunjungi setiap elemen secara berurutan.',
        'Gunakan join(", ") untuk mencetak seluruh isi array sebagai satu teks rapi.',
      ],
      table: {
        caption: 'Tabel 6.2 — Method & Properti Dasar Array yang Wajib Dikuasai',
        headers: ['Sintaks', 'Fungsi', 'Contoh Hasil'],
        rows: [
          ['arr.length', 'Menghitung jumlah elemen di array', '["Kopi", "Teh"].length -> 2'],
          ['arr.push(x)', 'Menambah x di belakang array', '["Kopi"] menjadi ["Kopi", "Teh"]'],
          ['arr.pop()', 'Menghapus & mengambil elemen terakhir', '["Kopi", "Teh"] menjadi ["Kopi"]'],
          ['arr.shift()', 'Menghapus & mengambil elemen pertama', '["Kopi", "Teh"] menjadi ["Teh"]'],
          ['arr.unshift(x)', 'Menambah x di depan array', '["Teh"] menjadi ["Susu", "Teh"]'],
          ['arr.includes(x)', 'Cek apakah x ada di dalam array', '["Kopi", "Teh"].includes("Teh") -> true'],
          ['arr.indexOf(x)', 'Cari index x (-1 bila tidak ada)', '["Kopi", "Teh"].indexOf("Teh") -> 1'],
          ['arr.join(", ")', 'Gabungkan elemen jadi satu teks', '["Kopi", "Teh"].join(", ") -> "Kopi, Teh"'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Mengelola Daftar Antrean & Menu',
        language: 'javascript',
        caption:
          'Perhatikan penggunaan index mulai 0, push, pop, includes, dan loop for pada array.',
        lines: [
          {
            code: 'const menu = ["Kopi", "Teh", "Roti"];',
            syntaxFocus: 'Deklarasi array dengan kurung siku []',
            explanation:
              'Membuat array berisi 3 elemen string: index 0 adalah "Kopi", index 1 adalah "Teh", dan index 2 adalah "Roti".',
            whyUsed:
              'Menyimpan daftar menu dalam satu variabel yang mudah diolah.',
          },
          {
            code: 'menu.push("Susu");',
            syntaxFocus: 'Method push() menambah di akhir',
            explanation:
              'Menambahkan "Susu" ke posisi paling belakang sehingga menu kini berisi 4 elemen.',
            whyUsed:
              'Dipakai saat ada barang atau pesanan baru masuk ke daftar.',
          },
          {
            code: 'const itemDihapus = menu.pop();',
            syntaxFocus: 'Method pop() menghapus elemen terakhir',
            explanation:
              'Menghapus "Susu" dari ujung belakang array dan menyimpannya ke variabel itemDihapus.',
            whyUsed:
              'Cocok untuk membatalkan item terakhir yang baru dimasukkan.',
          },
          {
            code: 'console.log(`Menu pertama: ${menu[0]}, Dihapus: ${itemDihapus}`);',
            syntaxFocus: 'Akses elemen lewat index [0]',
            explanation:
              'Mengambil elemen paling awal menggunakan index 0 dan menampilkan item yang baru dikeluarkan.',
            whyUsed:
              'Membuktikan penomoran index selalu dimulai dari 0.',
          },
          {
            code: 'console.log(`Ada Teh? ${menu.includes("Teh")}`);',
            syntaxFocus: 'Method includes()',
            explanation:
              'Mengecek apakah string "Teh" terdapat di dalam array menu; menghasilkan true.',
            whyUsed:
              'Cara paling jelas untuk mengecek keberadaan nilai di daftar.',
          },
          {
            code: 'for (let i = 0; i < menu.length; i++) {',
            syntaxFocus: 'Loop for menelusuri array',
            explanation:
              'Mulai dari i = 0 dan berhenti saat i sudah mencapai menu.length (pakai < bukan <=).',
            whyUsed:
              'Menghindari akses index kosong (undefined) di ujung array.',
          },
          {
            code: '  console.log(`${i + 1}. ${menu[i]}`);',
            syntaxFocus: 'Penomoran manusia (i + 1) vs index (i)',
            explanation:
              'Menampilkan nomor urut 1, 2, 3 untuk pembaca sambil tetap mengambil data memakai index asli 0, 1, 2.',
            whyUsed:
              'Tampilan ramah manusia tanpa merusak penomoran komputer.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup blok loop',
            explanation:
              'Mengakhiri badan perulangan setelah seluruh menu selesai dicetak.',
            whyUsed:
              'Menutup struktur blok for.',
          },
        ],
      },
      exercises: [
        {
          id: 'f06-m3-ex1',
          title: 'Akses Elemen Pertama, Terakhir & Panjang Array',
          instruction:
            'Cetak elemen pertama, elemen terakhir (pakai daftar.length - 1), dan jumlah item array sehingga output persis:\nPertama: Kopi\nTerakhir: Matcha\nJumlah: 4',
          difficulty: 1,
          starterCode:
            'const daftar = ["Kopi", "Teh", "Roti", "Matcha"];\nconsole.log("Pertama:", "");\nconsole.log("Terakhir:", "");\nconsole.log("Jumlah:", 0);\n',
          expectedOutput: ['Pertama: Kopi', 'Terakhir: Matcha', 'Jumlah: 4'],
          hints: [
            'Elemen pertama ada di daftar[0] dan jumlah elemen ada di daftar.length.',
            'Elemen terakhir selalu ada di daftar[daftar.length - 1].',
          ],
          solution:
            'const daftar = ["Kopi", "Teh", "Roti", "Matcha"];\nconsole.log("Pertama:", daftar[0]);\nconsole.log("Terakhir:", daftar[daftar.length - 1]);\nconsole.log("Jumlah:", daftar.length);',
        },
        {
          id: 'f06-m3-ex2',
          title: 'Kelola Antrean dengan push & shift',
          instruction:
            'Dari antrean awal ["Ani", "Budi"], tambahkan "Citra" ke belakang memakai push(), lalu layani (keluarkan) orang paling depan memakai shift() ke variabel dilayani. Output harus:\nDilayani: Ani\nSisa antrean: Budi, Citra',
          difficulty: 1,
          starterCode:
            'const antrean = ["Ani", "Budi"];\n// Tambahkan Citra ke belakang lalu layani orang paling depan\nconst dilayani = "";\n\nconsole.log("Dilayani:", dilayani);\nconsole.log("Sisa antrean:", antrean.join(", "));\n',
          expectedOutput: ['Dilayani: Ani', 'Sisa antrean: Budi, Citra'],
          hints: [
            'Panggil antrean.push("Citra"); terlebih dahulu.',
            'Ganti const dilayani = ""; dengan const dilayani = antrean.shift();',
          ],
          solution:
            'const antrean = ["Ani", "Budi"];\nantrean.push("Citra");\nconst dilayani = antrean.shift();\n\nconsole.log("Dilayani:", dilayani);\nconsole.log("Sisa antrean:", antrean.join(", "));',
        },
        {
          id: 'f06-m3-ex3',
          title: 'Cek Keberadaan & Posisi SKU',
          instruction:
            'Cek apakah "TEH-01" ada di array skuAktif memakai includes(), dan cari posisi index "ROTI-01" memakai indexOf(). Output harus:\nAda TEH-01: true\nIndex ROTI-01: 2',
          difficulty: 2,
          starterCode:
            'const skuAktif = ["KPI-01", "TEH-01", "ROTI-01", "SUSU-01"];\nconst adaTeh = false;\nconst idxRoti = -1;\n\nconsole.log("Ada TEH-01:", adaTeh);\nconsole.log("Index ROTI-01:", idxRoti);\n',
          expectedOutput: ['Ada TEH-01: true', 'Index ROTI-01: 2'],
          hints: [
            'Isi adaTeh dengan skuAktif.includes("TEH-01");',
            'Isi idxRoti dengan skuAktif.indexOf("ROTI-01");',
          ],
          solution:
            'const skuAktif = ["KPI-01", "TEH-01", "ROTI-01", "SUSU-01"];\nconst adaTeh = skuAktif.includes("TEH-01");\nconst idxRoti = skuAktif.indexOf("ROTI-01");\n\nconsole.log("Ada TEH-01:", adaTeh);\nconsole.log("Index ROTI-01:", idxRoti);',
        },
        {
          id: 'f06-m3-ex4',
          title: 'Jumlahkan Semua Harga Memakai Loop for',
          instruction:
            'Gunakan loop for untuk menjumlahkan seluruh angka di dalam array hargaItem ke variabel total, lalu cetak rata-rata bulat (total dibagi panjang array dengan Math.round). Output harus:\nTotal: 40000\nRata-rata: 13333',
          difficulty: 3,
          starterCode:
            'const hargaItem = [12000, 18000, 10000];\nlet total = 0;\n// Tulis loop for di sini untuk menjumlahkan hargaItem[i] ke total\n\nconst rataRata = 0;\nconsole.log("Total:", total);\nconsole.log("Rata-rata:", rataRata);\n',
          expectedOutput: ['Total: 40000', 'Rata-rata: 13333'],
          hints: [
            'Tulis for (let i = 0; i < hargaItem.length; i++) { total = total + hargaItem[i]; }',
            'Hitung const rataRata = Math.round(total / hargaItem.length);',
          ],
          solution:
            'const hargaItem = [12000, 18000, 10000];\nlet total = 0;\nfor (let i = 0; i < hargaItem.length; i++) {\n  total = total + hargaItem[i];\n}\nconst rataRata = Math.round(total / hargaItem.length);\nconsole.log("Total:", total);\nconsole.log("Rata-rata:", rataRata);',
        },
      ],
      pitfalls: [
        {
          title: 'Mengira index pertama dimulai dari 1',
          mistake:
            'Menulis menu[1] untuk mengambil item pertama, atau menulis i <= menu.length pada loop sehingga putaran terakhir membaca undefined.',
          industryFix:
            'Selalu mulai dari index 0 dan gunakan syarat berhenti i < menu.length.',
        },
        {
          title: 'Bingung karena const array tetap bisa di-push',
          mistake:
            'Mengira const melarang penambahan item dengan push() atau penghapusan dengan pop().',
          industryFix:
            'const melarang penggantian wadah array (menu = [...]) tetapi mengizinkan perubahan isi di dalamnya lewat method seperti push/pop.',
        },
        {
          title: 'Lupa bahwa indexOf mengembalikan -1 jika tidak ketemu',
          mistake:
            'Mengecek if (menu.indexOf("Gula")) padahal angka -1 justru bersifat truthy di JavaScript.',
          industryFix:
            'Gunakan if (menu.indexOf("Gula") !== -1) atau lebih jelas lagi: if (menu.includes("Gula")).',
        },
      ],
    },
    {
      id: 'f06-m4',
      code: '06.4',
      title: 'Object: Mengelompokkan Data Satu Barang dengan Label',
      summary:
        'Setelah sub-modul ini kamu bisa membuat object berisi pasangan key-value, mengakses properti dengan notasi titik (.) dan kurung siku ([...]), membuat nested object, serta menulis method dengan this.',
      estimatedMinutes: 135,
      paragraphs: [
        'Array sangat cocok untuk daftar nilai yang sejenis, seperti daftar nama menu. Namun satu produk TokoKarsa punya banyak keterangan berbeda: kode SKU, nama, harga, stok, dan kategori. Kalau dipaksa disimpan di array biasa, kita harus menghafal bahwa index 0 adalah SKU dan index 2 adalah harga—sangat rawan tertukar.',
        'Untuk menggambarkan satu benda utuh, JavaScript memakai object yang ditulis dengan kurung kurawal {...}. Di dalamnya terdapat pasangan properti berupa nama label (key) dan nilainya (value), dipisahkan tanda titik dua (:). Kita membaca atau mengubah nilainya menggunakan notasi titik seperti produk.harga, atau notasi kurung siku seperti produk["harga"].',
        'Notasi kurung siku wajib dipakai ketika nama properti disimpan di dalam sebuah variabel (misalnya produk[namaField]) atau mengandung spasi/tanda strip. Sama seperti array, variabel const produk = { ... } melarang penggantian seluruh wadah object, tetapi tetap mengizinkan kita mengubah atau menambah properti di dalamnya (misalnya produk.stok = 7). Selain data biasa, nilai sebuah properti juga bisa berupa object lain (disebut nested object, contoh produk.pemasok.kota) maupun fungsi yang menempel pada object tersebut (disebut method). Di dalam method biasa, kata kunci this merujuk ke object pemiliknya sendiri.',
        'Coba sendiri: tambahkan properti baru misalnya produk.diskon = 5000 pada contoh kode di bawah, lalu cetak dengan notasi titik dan notasi kurung siku untuk melihat hasilnya.',
      ],
      analogy:
        'Jika array adalah deretan laci bernomor (0, 1, 2), maka object adalah satu map kartu produk yang tiap kolomnya diberi label jelas: "SKU:", "Nama:", "Harga:", "Stok:". Kamu tidak perlu menghafal urutan kolom—cukup sebut nama labelnya.',
      bullets: [
        'Object ditulis memakai kurung kurawal { key: value, ... }.',
        'Gunakan notasi titik (produk.harga) untuk nama properti tetap yang normal.',
        'Gunakan notasi kurung siku (produk[kunci]) saat nama properti berasal dari variabel atau memuat tanda strip/spasi.',
        'Nested object diakses berantai dengan titik, misalnya produk.pemasok.kota.',
        'Di dalam method biasa (function()), this merujuk pada object pemilik method tersebut; formatLabel() { ... } adalah penulisan ringkas (shorthand) dari formatLabel: function() { ... }.',
        'Sama seperti array, const pada object tetap mengizinkan perubahan atau penambahan properti di dalamnya (misal produk.stok = 7).',
      ],
      table: {
        caption: 'Tabel 6.3 — Perbandingan Notasi Titik vs Kurung Siku pada Object',
        headers: ['Cara Akses', 'Contoh', 'Kapan Dipakai'],
        rows: [
          ['Dot notation (.)', 'produk.harga', 'Nama properti sudah pasti dan tanpa spasi/tanda strip'],
          ['Bracket notation (teks)', 'produk["kode-sku"]', 'Nama properti memuat tanda strip atau spasi'],
          ['Bracket notation (variabel)', 'const k = "stok"; produk[k]', 'Nama properti ditentukan secara dinamis dari variabel'],
          ['Nested object', 'produk.pemasok.kota', 'Membaca data di dalam object bertingkat'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Kartu Produk TokoKarsa (Object & Method)',
        language: 'javascript',
        caption:
          'Lihat penggunaan properti, nested object, akses titik vs kurung siku, serta method dengan this.',
        lines: [
          {
            code: 'const produk = {',
            syntaxFocus: 'Pembuka object literal {}',
            explanation:
              'Membuat satu object bernama produk untuk menampung seluruh informasi Kopi Arabika.',
            whyUsed:
              'Menyatukan data terkait agar tidak tercecer di banyak variabel terpisah.',
          },
          {
            code: '  sku: "KPI-01",',
            syntaxFocus: 'Pasangan key: value',
            explanation:
              'Properti bernama sku dengan nilai string "KPI-01", diakhiri koma untuk memisahkannya dari properti berikutnya.',
            whyUsed:
              'Memberi identitas unik pada barang.',
          },
          {
            code: '  nama: "Kopi Arabika",',
            syntaxFocus: 'Properti string',
            explanation:
              'Menyimpan nama produk yang mudah dibaca.',
            whyUsed:
              'Dipakai saat mencetak struk atau katalog.',
          },
          {
            code: '  harga: 45000,',
            syntaxFocus: 'Properti number',
            explanation:
              'Menyimpan harga Rupiah bulat tanpa titik ribuan.',
            whyUsed:
              'Siap langsung dihitung tanpa perlu konversi.',
          },
          {
            code: '  pemasok: { nama: "Roastery Nusantara", kota: "Bandung" },',
            syntaxFocus: 'Nested object (object di dalam object)',
            explanation:
              'Menyimpan data pemasok secara terkelompok di bawah properti pemasok.',
            whyUsed:
              'Menjaga struktur data tetap rapi ketika satu barang punya sub-informasi.',
          },
          {
            code: '  formatLabel() {',
            syntaxFocus: 'Method di dalam object',
            explanation:
              'Fungsi yang menempel langsung pada object produk. Kita memakai penulisan method biasa agar this mengacu ke produk.',
            whyUsed:
              'Menggabungkan data dan perilaku ringkas milik satu object.',
          },
          {
            code: '    return `${this.sku} - ${this.nama} (Rp ${this.harga})`;',
            syntaxFocus: 'Kata kunci this',
            explanation:
              'this.sku, this.nama, dan this.harga membaca nilai properti milik object produk itu sendiri.',
            whyUsed:
              'Method tetap akurat meski nama variabel di luar berubah.',
          },
          {
            code: '  },',
            syntaxFocus: 'Penutup method',
            explanation:
              'Menutup blok fungsi formatLabel.',
            whyUsed:
              'Menjaga struktur sintaks object tetap valid.',
          },
          {
            code: '};',
            syntaxFocus: 'Penutup object',
            explanation:
              'Menandai berakhirnya deklarasi object produk.',
            whyUsed:
              'Mengakhiri pernyataan const produk.',
          },
          {
            code: 'const kolomDicari = "harga";',
            syntaxFocus: 'Nama properti dalam variabel',
            explanation:
              'Menyimpan teks "harga" untuk mendemonstrasikan akses dinamis.',
            whyUsed:
              'Sering dipakai saat pengguna memilih kolom tertentu di filter.',
          },
          {
            code: 'console.log(produk.formatLabel());',
            syntaxFocus: 'Memanggil method object',
            explanation:
              'Mencetak hasil formatLabel(): "KPI-01 - Kopi Arabika (Rp 45000)".',
            whyUsed:
              'Menunjukkan cara memanggil fungsi yang ada di dalam object.',
          },
          {
            code: 'console.log(`${produk.pemasok.kota}: ${produk[kolomDicari]}`);',
            syntaxFocus: 'Nested dot & bracket notation',
            explanation:
              'Mengambil kota lewat produk.pemasok.kota dan harga lewat produk[kolomDicari] sehingga tercetak "Bandung: 45000".',
            whyUsed:
              'Membedakan akses tetap dengan akses dinamis.',
          },
        ],
      },
      exercises: [
        {
          id: 'f06-m4-ex1',
          title: 'Buat & Cetak Properti Object Produk',
          instruction:
            'Ubah nilai properti nama menjadi "Teh Melati", harga menjadi 18000, dan stok menjadi 12. Output harus persis:\nTeh Melati - Rp 18000 (stok: 12)',
          difficulty: 1,
          starterCode:
            'const produk = {\n  nama: "Produk",\n  harga: 0,\n  stok: 0,\n};\n\nconsole.log(`${produk.nama} - Rp ${produk.harga} (stok: ${produk.stok})`);\n',
          expectedOutput: ['Teh Melati - Rp 18000 (stok: 12)'],
          hints: [
            'Ubah nilai di sebelah kanan titik dua (:) untuk nama, harga, dan stok.',
            'Pastikan harga dan stok bertipe angka (tanpa tanda kutip).',
          ],
          solution:
            'const produk = {\n  nama: "Teh Melati",\n  harga: 18000,\n  stok: 12,\n};\n\nconsole.log(`${produk.nama} - Rp ${produk.harga} (stok: ${produk.stok})`);',
        },
        {
          id: 'f06-m4-ex2',
          title: 'Perbarui Properti & Tambah Properti Baru',
          instruction:
            'Kurangi stok produk sebesar 3 (dari 10 menjadi 7) dan tambahkan properti baru kategori bernilai "Minuman". Output harus:\nStok: 7\nKategori: Minuman',
          difficulty: 1,
          starterCode:
            'const produk = { nama: "Kopi Susu", stok: 10 };\n// Ubah stok menjadi 7 dan tambahkan kategori "Minuman"\n\nconsole.log("Stok:", produk.stok);\nconsole.log("Kategori:", produk.kategori);\n',
          expectedOutput: ['Stok: 7', 'Kategori: Minuman'],
          hints: [
            'Tulis: produk.stok = produk.stok - 3;',
            'Tambahkan properti baru dengan: produk.kategori = "Minuman";',
          ],
          solution:
            'const produk = { nama: "Kopi Susu", stok: 10 };\nproduk.stok = produk.stok - 3;\nproduk.kategori = "Minuman";\n\nconsole.log("Stok:", produk.stok);\nconsole.log("Kategori:", produk.kategori);',
        },
        {
          id: 'f06-m4-ex3',
          title: 'Akses Dinamis (Bracket) & Nested Object',
          instruction:
            'Gunakan notasi kurung siku untuk membaca nama properti yang tersimpan di variabel kunci, dan akses kota asal dari nested object alamat. Output harus:\nNilai: 25000\nKota: Surabaya',
          difficulty: 2,
          starterCode:
            'const toko = {\n  nama: "TokoKarsa",\n  omzet: 25000,\n  alamat: { jalan: "Jl. Pemuda", kota: "Surabaya" },\n};\nconst kunci = "omzet";\n\nconsole.log("Nilai:", "");\nconsole.log("Kota:", "");\n',
          expectedOutput: ['Nilai: 25000', 'Kota: Surabaya'],
          hints: [
            'Jangan tulis toko.kunci (itu mencari properti bernama "kunci"). Gunakan toko[kunci].',
            'Untuk nested object, akses berantai: toko.alamat.kota.',
          ],
          solution:
            'const toko = {\n  nama: "TokoKarsa",\n  omzet: 25000,\n  alamat: { jalan: "Jl. Pemuda", kota: "Surabaya" },\n};\nconst kunci = "omzet";\n\nconsole.log("Nilai:", toko[kunci]);\nconsole.log("Kota:", toko.alamat.kota);',
        },
        {
          id: 'f06-m4-ex4',
          title: 'Method Hitung Nilai Stok Memakai this',
          instruction:
            'Lengkapi method nilaiStok() pada object barang agar mengembalikan hasil this.harga * this.stok. Output harus:\nNilai stok Roti Gandum: Rp 144000',
          difficulty: 3,
          starterCode:
            'const barang = {\n  nama: "Roti Gandum",\n  harga: 18000,\n  stok: 8,\n  nilaiStok() {\n    return 0;\n  },\n};\n\nconsole.log(`Nilai stok ${barang.nama}: Rp ${barang.nilaiStok()}`);\n',
          expectedOutput: ['Nilai stok Roti Gandum: Rp 144000'],
          hints: [
            'Gunakan kata kunci this untuk mengakses properti object barang sendiri.',
            'Tulis: return this.harga * this.stok;',
          ],
          solution:
            'const barang = {\n  nama: "Roti Gandum",\n  harga: 18000,\n  stok: 8,\n  nilaiStok() {\n    return this.harga * this.stok;\n  },\n};\n\nconsole.log(`Nilai stok ${barang.nama}: Rp ${barang.nilaiStok()}`);',
        },
      ],
      pitfalls: [
        {
          title: 'Memakai dot notation untuk variabel nama properti',
          mistake:
            'Menulis const k = "harga"; produk.k dan berharap muncul 45000 padahal yang keluar undefined.',
          industryFix:
            'Gunakan kurung siku tanpa tanda kutip: produk[k].',
        },
        {
          title: 'Memakai arrow function sebagai method yang butuh this',
          mistake:
            'Menulis formatLabel: () => `${this.nama}` sehingga this tidak menunjuk ke object produk.',
          industryFix:
            'Untuk method object yang membaca this, gunakan penulisan method biasa seperti formatLabel() { ... }.',
        },
        {
          title: 'Mengakses properti bersarang yang tidak ada',
          mistake:
            'Menulis produk.supplier.kota padahal nama propertinya pemasok, menyebabkan TypeError: Cannot read properties of undefined.',
          industryFix:
            'Periksa ejaan nama properti induknya terlebih dahulu sebelum mengakses properti di dalamnya.',
        },
      ],
    },
    {
      id: 'f06-m5',
      code: '06.5',
      title: 'Array of Objects: Mengolah Data Produk TokoKarsa',
      summary:
        'Setelah sub-modul ini kamu bisa menyusun daftar produk berbentuk array of objects ([{...}, {...}]), lalu menampilkan, mencari, dan menghitung total datanya memakai perulangan for.',
      estimatedMinutes: 135,
      paragraphs: [
        'Di aplikasi web nyata, data dari database hampir selalu berbentuk gabungan array dan object yang disebut array of objects: sebuah daftar [...] yang setiap elemennya adalah satu object produk {...}. Inilah struktur data utama katalog barang, keranjang belanja, hingga riwayat transaksi TokoKarsa POS.',
        'Cara membacanya sangat langsung: katalog[0] mengambil object produk pertama, sehingga katalog[0].nama memberi tahu nama produk pertama dan katalog[0].harga memberi tahu harganya. Saat digabung dengan loop for, kita menulis katalog[i].nama untuk menelusuri seluruh produk satu per satu.',
        'Dengan bekal loop for, if, dan fungsi dari sub-modul sebelumnya, kita sudah sanggup menyelesaikan tiga operasi inti toko: menampilkan katalog rapi, mencari satu produk berdasarkan SKU (memakai variabel hasil yang diawali null), dan menghitung total stok seluruh barang (memakai variabel penampung let totalStok = 0).',
        'Coba sendiri: tambahkan satu object produk keempat ke array katalog pada contoh kode bawah, jalankan ulang, dan pastikan loop hitung total stok dan pencarian otomatis ikut memproses barang baru tersebut.',
      ],
      analogy:
        'Bayangkan satu lemari arsip toko (array) yang berisi beberapa map kartu produk (object). Setiap map punya label yang seragam: sku, nama, harga, dan stok. Untuk menghitung total stok seluruh toko, kamu membuka map nomor 0, 1, 2, lalu menjumlahkan angka di kolom stok.',
      bullets: [
        'Bentuk array of objects ditulis sebagai [{ sku: "A", harga: 1000 }, { sku: "B", harga: 2000 }].',
        'Akses nilai properti elemen ke-i dengan namaArray[i].namaProperti.',
        'Saat mencari 1 object saja dengan loop khusus pencarian, siapkan let ketemu = null lalu gunakan break begitu ditemukan (jangan pasang break bila loop itu juga dipakai menghitung total stok semua barang).',
        'Selalu pastikan semua object dalam satu daftar memakai nama properti yang konsisten.',
        'Berlatih pola loop for di sini membuatmu jauh lebih paham cara kerja method array di sub-modul 06.6.',
      ],
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Katalog, Total Stok & Pencarian dengan Loop for',
        language: 'javascript',
        caption:
          'Pola klasik mengolah daftar produk sebelum kita mengenal shortcut method array.',
        lines: [
          {
            code: 'const katalog = [',
            syntaxFocus: 'Pembuka array of objects',
            explanation:
              'Array yang berisi beberapa object produk dengan struktur properti seragam.',
            whyUsed:
              'Bentuk data paling umum di aplikasi kasir dan layanan web.',
          },
          {
            code: '  { sku: "KPI-01", nama: "Kopi", harga: 20000, stok: 10 },',
            syntaxFocus: 'Elemen index 0 (object)',
            explanation:
              'Object produk pertama yang memiliki properti sku, nama, harga, dan stok.',
            whyUsed:
              'Seluruh atribut satu produk tersimpan rapi bersama.',
          },
          {
            code: '  { sku: "TEH-01", nama: "Teh", harga: 12000, stok: 25 },',
            syntaxFocus: 'Elemen index 1 (object)',
            explanation:
              'Object produk kedua dengan nama kolom yang persis sama dengan elemen pertama.',
            whyUsed:
              'Konsistensi nama properti menjaga loop tidak membaca undefined.',
          },
          {
            code: '  { sku: "ROT-01", nama: "Roti", harga: 15000, stok: 8 },',
            syntaxFocus: 'Elemen index 2 (object)',
            explanation:
              'Object produk ketiga di dalam katalog.',
            whyUsed:
              'Memberi minimal 3 data uji untuk dijumlahkan dan dicari.',
          },
          {
            code: '];',
            syntaxFocus: 'Penutup array katalog',
            explanation:
              'Menandai berakhirnya daftar produk.',
            whyUsed:
              'katalog.length sekarang bernilai 3.',
          },
          {
            code: 'let totalStok = 0;',
            syntaxFocus: 'Accumulator penampung stok',
            explanation:
              'Dimulai dari 0 di luar loop agar tidak ter-reset di setiap putaran.',
            whyUsed:
              'Menampung hasil penjumlahan stok dari seluruh produk.',
          },
          {
            code: 'let dicari = null;',
            syntaxFocus: 'Penampung hasil pencarian',
            explanation:
              'Sengaja diawali null sebagai penanda "belum ketemu".',
            whyUsed:
              'Memudahkan pengecekan apakah produk benar-benar ditemukan.',
          },
          {
            code: 'for (let i = 0; i < katalog.length; i++) {',
            syntaxFocus: 'Iterasi katalog dengan for',
            explanation:
              'Mengunjungi elemen katalog dari index 0 sampai katalog.length - 1.',
            whyUsed:
              'Memungkinkan satu putaran mengerjakan dua pemeriksaan sekaligus.',
          },
          {
            code: '  const item = katalog[i];',
            syntaxFocus: 'Menyimpan elemen saat ini',
            explanation:
              'Memberi nama pendek item untuk katalog[i] agar kode berikutnya mudah dibaca.',
            whyUsed:
              'Menghindari penulisan berulang katalog[i].nama dan katalog[i].stok.',
          },
          {
            code: '  totalStok = totalStok + item.stok;',
            syntaxFocus: 'Akumulasi properti angka',
            explanation:
              'Menambahkan stok produk saat ini ke totalStok.',
            whyUsed:
              'Menghitung total stok seluruh toko (10 + 25 + 8 = 43).',
          },
          {
            code: '  if (item.sku === "TEH-01") {',
            syntaxFocus: 'Pencarian berdasarkan SKU',
            explanation:
              'Membandingkan kode SKU dengan operator ketat ===.',
            whyUsed:
              'Mencocokkan produk secara akurat.',
          },
          {
            code: '    dicari = item;',
            syntaxFocus: 'Menyimpan object yang cocok',
            explanation:
              'Menyimpan object Teh yang ditemukan ke variabel dicari.',
            whyUsed:
              'Agar nama dan harga Teh dapat dibaca setelah loop selesai.',
          },
          {
            code: '  }',
            syntaxFocus: 'Penutup blok if',
            explanation:
              'Menutup kondisi pencocokan SKU.',
            whyUsed:
              'Kembali ke alur loop untuk sisa elemen.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup loop for',
            explanation:
              'Menutup perulangan setelah seluruh produk selesai diperiksa.',
            whyUsed:
              'Nilai totalStok dan dicari kini siap dipakai.',
          },
          {
            code: 'console.log(`Total stok: ${totalStok}`);',
            syntaxFocus: 'Cetak ringkasan stok',
            explanation:
              'Menampilkan total stok 43 ke layar console.',
            whyUsed:
              'Memverifikasi hasil akumulasi.',
          },
          {
            code: 'if (dicari !== null) {',
            syntaxFocus: 'Pengecekan aman sebelum membaca properti',
            explanation:
              'Memastikan dicari bukan null sebelum membaca dicari.nama dan dicari.harga.',
            whyUsed:
              'Mencegah TypeError jika suatu saat SKU yang dicari tidak ada.',
          },
          {
            code: '  console.log(`Ketemu: ${dicari.nama} (Rp ${dicari.harga})`);',
            syntaxFocus: 'Cetak hasil pencarian',
            explanation:
              'Menampilkan "Ketemu: Teh (Rp 12000)".',
            whyUsed:
              'Menyajikan informasi barang dalam format jelas.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup blok pengecekan',
            explanation:
              'Menutup blok if pengaman.',
            whyUsed:
              'Menyelesaikan program dengan rapi.',
          },
        ],
      },
      exercises: [
        {
          id: 'f06-m5-ex1',
          title: 'Tampilkan Daftar Nama & Harga Produk',
          instruction:
            'Gunakan loop for untuk mencetak setiap produk di array produk dengan format "nama: Rp harga". Output harus:\nKopi: Rp 20000\nTeh: Rp 12000\nRoti: Rp 15000',
          difficulty: 1,
          starterCode:
            'const produk = [\n  { nama: "Kopi", harga: 20000 },\n  { nama: "Teh", harga: 12000 },\n  { nama: "Roti", harga: 15000 },\n];\n// Tulis loop for di bawah untuk mencetak setiap produk\n',
          expectedOutput: ['Kopi: Rp 20000', 'Teh: Rp 12000', 'Roti: Rp 15000'],
          hints: [
            'Gunakan for (let i = 0; i < produk.length; i++)',
            'Di dalam loop cetak: console.log(`${produk[i].nama}: Rp ${produk[i].harga}`);',
          ],
          solution:
            'const produk = [\n  { nama: "Kopi", harga: 20000 },\n  { nama: "Teh", harga: 12000 },\n  { nama: "Roti", harga: 15000 },\n];\nfor (let i = 0; i < produk.length; i++) {\n  console.log(`${produk[i].nama}: Rp ${produk[i].harga}`);\n}',
        },
        {
          id: 'f06-m5-ex2',
          title: 'Hitung Total Nilai Keranjang dengan Loop for',
          instruction:
            'Setiap item di keranjang memiliki harga dan qty. Hitung total belanja (harga * qty untuk tiap item) memakai loop for. Output harus:\nTotal keranjang: Rp 71000',
          difficulty: 1,
          starterCode:
            'const keranjang = [\n  { nama: "Kopi", harga: 20000, qty: 2 },\n  { nama: "Teh", harga: 12000, qty: 1 },\n  { nama: "Roti", harga: 19000, qty: 1 },\n];\nlet total = 0;\n// Jumlahkan harga * qty dari setiap item ke total\n\nconsole.log(`Total keranjang: Rp ${total}`);\n',
          expectedOutput: ['Total keranjang: Rp 71000'],
          hints: [
            'Di dalam loop for, tambahkan keranjang[i].harga * keranjang[i].qty ke total.',
            'Tulis: total = total + keranjang[i].harga * keranjang[i].qty;',
          ],
          solution:
            'const keranjang = [\n  { nama: "Kopi", harga: 20000, qty: 2 },\n  { nama: "Teh", harga: 12000, qty: 1 },\n  { nama: "Roti", harga: 19000, qty: 1 },\n];\nlet total = 0;\nfor (let i = 0; i < keranjang.length; i++) {\n  total = total + keranjang[i].harga * keranjang[i].qty;\n}\nconsole.log(`Total keranjang: Rp ${total}`);',
        },
        {
          id: 'f06-m5-ex3',
          title: 'Cari Produk Berdasarkan SKU (Aman Jika Kosong)',
          instruction:
            'Lengkapi fungsi cariBySku(daftar, sku) memakai loop for. Kembalikan object produk bila cocok, atau null bila tidak ditemukan. Output harus:\nDitemukan: Roti\nTidak ada: null',
          difficulty: 2,
          starterCode:
            'const daftarProduk = [\n  { sku: "KPI-01", nama: "Kopi" },\n  { sku: "ROT-01", nama: "Roti" },\n];\nfunction cariBySku(daftar, sku) {\n  // Loop daftar, jika daftar[i].sku === sku langsung return daftar[i]\n  return null;\n}\nconst hasil1 = cariBySku(daftarProduk, "ROT-01");\nconst hasil2 = cariBySku(daftarProduk, "XXX-99");\nconsole.log("Ditemukan:", hasil1 !== null ? hasil1.nama : null);\nconsole.log("Tidak ada:", hasil2);\n',
          expectedOutput: ['Ditemukan: Roti', 'Tidak ada: null'],
          hints: [
            'Di dalam loop for, cek if (daftar[i].sku === sku) { return daftar[i]; }',
            'Biarkan return null; di luar loop sebagai hasil jika tidak ada yang cocok.',
          ],
          solution:
            'const daftarProduk = [\n  { sku: "KPI-01", nama: "Kopi" },\n  { sku: "ROT-01", nama: "Roti" },\n];\nfunction cariBySku(daftar, sku) {\n  for (let i = 0; i < daftar.length; i++) {\n    if (daftar[i].sku === sku) {\n      return daftar[i];\n    }\n  }\n  return null;\n}\nconst hasil1 = cariBySku(daftarProduk, "ROT-01");\nconst hasil2 = cariBySku(daftarProduk, "XXX-99");\nconsole.log("Ditemukan:", hasil1 !== null ? hasil1.nama : null);\nconsole.log("Tidak ada:", hasil2);',
        },
        {
          id: 'f06-m5-ex4',
          title: 'Cari Produk Terlaris dengan Loop for',
          instruction:
            'Lengkapi loop for untuk menemukan object produk dengan jumlah terjual paling tinggi. Output harus:\nTerlaris: Teh (42 terjual)',
          difficulty: 3,
          starterCode:
            'const produk = [\n  { nama: "Kopi", terjual: 28 },\n  { nama: "Teh", terjual: 42 },\n  { nama: "Roti", terjual: 19 },\n];\nlet terlaris = produk[0];\n// Loop mulai i = 1, perbarui terlaris jika produk[i].terjual > terlaris.terjual\n\nconsole.log(`Terlaris: ${terlaris.nama} (${terlaris.terjual} terjual)`);\n',
          expectedOutput: ['Terlaris: Teh (42 terjual)'],
          hints: [
            'Karena produk[0] sudah jadi nilai awal terlaris, mulai loop dari let i = 1.',
            'Di dalam loop: if (produk[i].terjual > terlaris.terjual) { terlaris = produk[i]; }',
          ],
          solution:
            'const produk = [\n  { nama: "Kopi", terjual: 28 },\n  { nama: "Teh", terjual: 42 },\n  { nama: "Roti", terjual: 19 },\n];\nlet terlaris = produk[0];\nfor (let i = 1; i < produk.length; i++) {\n  if (produk[i].terjual > terlaris.terjual) {\n    terlaris = produk[i];\n  }\n}\nconsole.log(`Terlaris: ${terlaris.nama} (${terlaris.terjual} terjual)`);',
        },
      ],
      pitfalls: [
        {
          title: 'Lupa [i] saat mengakses properti dari array of objects',
          mistake:
            'Menulis katalog.nama padahal katalog adalah array (bukan satu object), sehingga menghasilkan undefined.',
          industryFix:
            'Selalu pilih elemennya dulu dengan index: katalog[i].nama.',
        },
        {
          title: 'Langsung membaca hasil.nama padahal hasil pencarian bisa null',
          mistake:
            'Tidak mengecek apakah hasil pencarian ditemukan sebelum menulis hasil.nama, memicu TypeError saat SKU tidak ada.',
          industryFix:
            'Periksa if (hasil !== null) terlebih dahulu sebelum membaca propertinya.',
        },
        {
          title: 'Nama properti tidak konsisten antar object',
          mistake:
            'Object pertama memakai harga, tetapi object kedua salah ketik hargaa sehingga total menjadi NaN.',
          industryFix:
            'Jaga keseragaman ejaan semua properti pada setiap object di dalam satu array.',
        },
      ],
    },
    {
      id: 'f06-m6',
      code: '06.6',
      title: 'Method Array I: forEach, map, filter & find',
      summary:
        'Setelah sub-modul ini kamu bisa memilih dan memakai forEach, map, filter, dan find dengan callback arrow function untuk menggantikan loop for yang panjang.',
      estimatedMinutes: 150,
      paragraphs: [
        'Setelah mahir menulis loop for di sub-modul 06.5, kamu akan menyadari bahwa hampir setiap loop melakukan satu dari empat tugas: menjalankan perintah untuk tiap item, mengubah tiap item menjadi bentuk baru, menyaring item yang memenuhi syarat, atau mencari satu item pertama yang cocok.',
        'JavaScript menyediakan empat method array yang langsung menyatakan maksud tersebut: forEach() untuk menjalankan aksi per elemen (tidak mengembalikan array baru), map() untuk mengubah setiap elemen menjadi bentuk baru dengan panjang array yang sama, filter() untuk menyaring elemen yang lolos syarat boolean menjadi array baru, dan find() untuk mengembalikan satu elemen pertama yang cocok (atau undefined jika tidak ada).',
        'Keempat method ini menerima sebuah fungsi kecil di dalam tanda kurungnya—disebut callback—yang paling nyaman ditulis sebagai arrow function. Contohnya: katalog.filter((item) => item.stok > 0) jauh lebih pendek dan lebih mudah dibaca daripada menulis loop for dengan array penampung dan if/push.',
        'Penting untuk diingat: map, filter, dan find tidak mengubah array aslinya. Coba sendiri: ubah syarat pada filter() di contoh kode bawah (misal item.stok <= 10), jalankan ulang, lalu pastikan panjang array katalog awal tetap tidak berubah.',
      ],
      analogy:
        'Bayangkan barisan barang di meja kasir. forEach seperti mengecek dan membacakan label tiap barang satu per satu. map seperti menempelkan stiker harga baru ke salinan tiap barang (jumlah tetap sama). filter seperti memisahkan barang yang stoknya masih ada ke keranjang baru. find seperti mencari 1 kotak Kopi Arabika pertama lalu berhenti begitu ketemu.',
      bullets: [
        'forEach((item) => ...): hanya untuk efek samping seperti mencetak; tidak menghasilkan array baru.',
        'map((item) => ...): menghasilkan array baru hasil transformasi dengan jumlah elemen sama persis.',
        'filter((item) => kondisi): menghasilkan array baru berisi semua elemen yang mengembalikan true.',
        'find((item) => kondisi): mengembalikan 1 elemen pertama yang cocok, atau undefined jika tidak ada.',
        'Selalu gunakan return bila callback ditulis memakai kurung kurawal {}.',
      ],
      table: {
        caption: 'Tabel 6.4 — Kapan Memakai forEach, map, filter, dan find',
        headers: ['Method', 'Nilai Kembalian', 'Panjang Hasil', 'Contoh Kasus TokoKarsa'],
        rows: [
          ['forEach()', 'undefined', 'Tidak membuat array', 'Mencetak setiap baris katalog ke console'],
          ['map()', 'Array baru', 'Selalu sama dengan asal', 'Mengambil daftar nama produk atau menaikkan harga'],
          ['filter()', 'Array baru', '0 sampai sama dengan asal', 'Menyaring produk yang stoknya habis atau murah'],
          ['find()', '1 elemen / undefined', 'Hanya 1 item', 'Mencari 1 produk berdasarkan kode SKU'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Mengolah Katalog dengan map, filter, find & forEach',
        language: 'javascript',
        caption:
          'Satu array katalog diolah dengan 4 method berbeda tanpa satu pun loop for.',
        lines: [
          {
            code: 'const katalog = [',
            syntaxFocus: 'Data sumber katalog',
            explanation:
              'Array berisi 3 object produk sebagai bahan latihan keempat method.',
            whyUsed:
              'Menunjukkan katalog asli tidak berubah meski diproses berkali-kali.',
          },
          {
            code: '  { sku: "KPI-01", nama: "Kopi", harga: 20000, stok: 5 },',
            syntaxFocus: 'Produk 1',
            explanation: 'Stok masih tersedia (5).',
            whyUsed: 'Akan lolos filter stok > 0.',
          },
          {
            code: '  { sku: "TEH-01", nama: "Teh", harga: 12000, stok: 0 },',
            syntaxFocus: 'Produk 2',
            explanation: 'Stok habis (0).',
            whyUsed: 'Akan tersaring keluar oleh filter stok > 0.',
          },
          {
            code: '  { sku: "ROT-01", nama: "Roti", harga: 15000, stok: 12 },',
            syntaxFocus: 'Produk 3',
            explanation: 'Stok masih banyak (12).',
            whyUsed: 'Akan lolos filter stok > 0.',
          },
          {
            code: '];',
            syntaxFocus: 'Penutup array katalog',
            explanation: 'Daftar akhir katalog.',
            whyUsed: 'Siap diproses oleh forEach, map, filter, dan find.',
          },
          {
            code: 'const tersedia = katalog.filter((item) => item.stok > 0);',
            syntaxFocus: 'filter() menyaring berdasarkan syarat',
            explanation:
              'Menghasilkan array baru berisi hanya Kopi dan Roti karena hanya keduanya yang punya stok > 0.',
            whyUsed:
              'Menyembunyikan produk habis dari daftar belanja.',
          },
          {
            code: 'const daftarNama = tersedia.map((item) => item.nama);',
            syntaxFocus: 'map() mengubah bentuk elemen',
            explanation:
              'Mengubah setiap object menjadi string nama saja sehingga hasilnya ["Kopi", "Roti"].',
            whyUsed:
              'Ringkas untuk menyiapkan teks tampilan daftar nama.',
          },
          {
            code: 'const roti = katalog.find((item) => item.sku === "ROT-01");',
            syntaxFocus: 'find() mengambil 1 item pertama',
            explanation:
              'Mengembalikan langsung object Roti (bukan array). Bila tidak ada, nilainya undefined.',
            whyUsed:
              'Cocok untuk mencari berdasarkan identitas unik seperti SKU.',
          },
          {
            code: 'console.log(`Tersedia: ${daftarNama.join(", ")}`);',
            syntaxFocus: 'Cetak hasil filter + map',
            explanation:
              'Mencetak "Tersedia: Kopi, Roti".',
            whyUsed:
              'Output teks konsisten di browser sandbox dan terminal Node.js.',
          },
          {
            code: 'console.log(`Cari ROT-01: ${roti ? roti.nama : "Tidak ada"}`);',
            syntaxFocus: 'Guard ternary untuk hasil find()',
            explanation:
              'Mengecek apakah roti ada sebelum membaca roti.nama untuk menghindari TypeError.',
            whyUsed:
              'Kebiasaan aman setiap kali menggunakan find().',
          },
          {
            code: 'tersedia.forEach((item) => console.log(`- ${item.nama}: Rp ${item.harga}`));',
            syntaxFocus: 'forEach() menjalankan aksi cetak',
            explanation:
              'Mencetak tiap item yang tersedia baris demi baris.',
            whyUsed:
              'Menggantikan loop for sederhana saat tidak butuh menghasilkan array baru.',
          },
        ],
      },
      exercises: [
        {
          id: 'f06-m6-ex1',
          title: 'Cetak Daftar dengan forEach()',
          instruction:
            'Gunakan method forEach() pada array minuman untuk mencetak setiap item dengan awalan "Menu: ". Output harus:\nMenu: Kopi\nMenu: Teh\nMenu: Susu',
          difficulty: 1,
          starterCode:
            'const minuman = ["Kopi", "Teh", "Susu"];\n// Panggil minuman.forEach(...) di bawah ini\n',
          expectedOutput: ['Menu: Kopi', 'Menu: Teh', 'Menu: Susu'],
          hints: [
            'Kirim arrow function ke dalam minuman.forEach((item) => ...).',
            'Tulis: minuman.forEach((item) => console.log(`Menu: ${item}`));',
          ],
          solution:
            'const minuman = ["Kopi", "Teh", "Susu"];\nminuman.forEach((item) => console.log(`Menu: ${item}`));',
        },
        {
          id: 'f06-m6-ex2',
          title: 'Ubah Daftar Harga dengan map()',
          instruction:
            'Gunakan map() untuk membuat array baru berisi harga setelah ditambah PPN 11% bulat (Math.round(h * 1.11)). Output harus:\n11100, 22200, 5550',
          difficulty: 1,
          starterCode:
            'const harga = [10000, 20000, 5000];\nconst hargaPpn = [];\n\nconsole.log(hargaPpn.join(", "));\n',
          expectedOutput: ['11100, 22200, 5550'],
          hints: [
            'Ganti [] dengan harga.map((h) => ...).',
            'Tulis: const hargaPpn = harga.map((h) => Math.round(h * 1.11));',
          ],
          solution:
            'const harga = [10000, 20000, 5000];\nconst hargaPpn = harga.map((h) => Math.round(h * 1.11));\n\nconsole.log(hargaPpn.join(", "));',
        },
        {
          id: 'f06-m6-ex3',
          title: 'Saring Produk Stok Menipis dengan filter() + map()',
          instruction:
            'Saring produk yang stoknya <= 5 memakai filter(), lalu ambil nama produknya memakai map(). Output harus:\nPerlu restock: Kopi, Gula',
          difficulty: 2,
          starterCode:
            'const katalog = [\n  { nama: "Kopi", stok: 3 },\n  { nama: "Teh", stok: 14 },\n  { nama: "Gula", stok: 5 },\n];\nconst menipis = katalog.filter(() => false);\nconst namaMenipis = menipis.map(() => "");\n\nconsole.log(`Perlu restock: ${namaMenipis.join(", ")}`);\n',
          expectedOutput: ['Perlu restock: Kopi, Gula'],
          hints: [
            'Di filter: katalog.filter((item) => item.stok <= 5)',
            'Di map: menipis.map((item) => item.nama)',
          ],
          solution:
            'const katalog = [\n  { nama: "Kopi", stok: 3 },\n  { nama: "Teh", stok: 14 },\n  { nama: "Gula", stok: 5 },\n];\nconst menipis = katalog.filter((item) => item.stok <= 5);\nconst namaMenipis = menipis.map((item) => item.nama);\n\nconsole.log(`Perlu restock: ${namaMenipis.join(", ")}`);',
        },
        {
          id: 'f06-m6-ex4',
          title: 'Cari 1 Produk Berdasarkan SKU dengan find()',
          instruction:
            'Gunakan find() di dalam fungsi cariProduk(daftar, sku) untuk mengembalikan object yang sku-nya cocok. Bila tidak ada, cetak "Tidak ditemukan". Output harus:\nTEH-01: Teh Hijau\nXXX-00: Tidak ditemukan',
          difficulty: 3,
          starterCode:
            'const katalog = [\n  { sku: "KPI-01", nama: "Kopi Arabika" },\n  { sku: "TEH-01", nama: "Teh Hijau" },\n];\nfunction cariProduk(daftar, sku) {\n  return daftar.find(() => false);\n}\nconst a = cariProduk(katalog, "TEH-01");\nconst b = cariProduk(katalog, "XXX-00");\nconsole.log(`TEH-01: ${a ? a.nama : "Tidak ditemukan"}`);\nconsole.log(`XXX-00: ${b ? b.nama : "Tidak ditemukan"}`);\n',
          expectedOutput: ['TEH-01: Teh Hijau', 'XXX-00: Tidak ditemukan'],
          hints: [
            'Di dalam find, bandingkan item.sku dengan parameter sku menggunakan ===.',
            'Tulis: return daftar.find((item) => item.sku === sku);',
          ],
          solution:
            'const katalog = [\n  { sku: "KPI-01", nama: "Kopi Arabika" },\n  { sku: "TEH-01", nama: "Teh Hijau" },\n];\nfunction cariProduk(daftar, sku) {\n  return daftar.find((item) => item.sku === sku);\n}\nconst a = cariProduk(katalog, "TEH-01");\nconst b = cariProduk(katalog, "XXX-00");\nconsole.log(`TEH-01: ${a ? a.nama : "Tidak ditemukan"}`);\nconsole.log(`XXX-00: ${b ? b.nama : "Tidak ditemukan"}`);',
        },
      ],
      pitfalls: [
        {
          title: 'Memakai map() tapi berharap hasilnya tersaring',
          mistake:
            'Memakai katalog.map((item) => { if (item.stok > 0) return item; }) sehingga muncul elemen undefined di array hasil.',
          industryFix:
            'Gunakan filter() untuk menyaring elemen; map() hanya untuk mengubah bentuk tiap elemen.',
        },
        {
          title: 'Tertukar antara filter() dan find()',
          mistake:
            'Memakai filter() saat mencari 1 SKU lalu mencoba membaca hasil.nama padahal filter() selalu mengembalikan array.',
          industryFix:
            'Gunakan find() bila kamu memang hanya menginginkan 1 elemen pertama yang cocok.',
        },
        {
          title: 'Lupa bahwa find() bisa mengembalikan undefined',
          mistake:
            'Langsung menulis hasil.nama setelah find() tanpa mengecek apakah barangnya benar-benar ditemukan.',
          industryFix:
            'Selalu jaga dengan if (hasil) atau ternary (hasil ? hasil.nama : "Tidak ditemukan").',
        },
      ],
    },
    {
      id: 'f06-m7',
      code: '06.7',
      title: 'Method Array II: reduce, sort Aman, some & every',
      summary:
        'Setelah sub-modul ini kamu bisa meringkas array memakai reduce (wajib nilai awal), mengurutkan angka/produk secara aman memakai slice().sort(), serta mengecek syarat daftar memakai some dan every.',
      estimatedMinutes: 150,
      paragraphs: [
        'Empat method array terakhir yang melengkapi kotak perkakasmu adalah reduce(), sort(), some(), dan every(). Semuanya sering sekali dipakai saat membuat laporan stok, keranjang belanja, dan validasi kasir TokoKarsa.',
        'reduce((total, item) => ..., 0) meringkas seluruh isi array menjadi satu nilai akhir, misalnya total stok atau total tagihan. Aturan emasnya: selalu berikan nilai awal (initial value, misalnya angka 0) sebagai argumen kedua reduce(). Jika lupa, memanggil reduce() pada keranjang kosong [] akan langsung melempar TypeError.',
        'sort() memiliki dua jebakan terkenal di JavaScript. Pertama, tanpa fungsi komparator, sort() mengubah elemen menjadi teks dan mengurutkannya berdasarkan urutan teks/karakter (UTF-16): pada array angka biasa, [10, 2, 100].sort() berubah menjadi [10, 100, 2]; sedangkan pada array of objects, tiap object berubah menjadi "[object Object]" sehingga sama sekali tidak dibandingkan berdasarkan harganya. Untuk mengurutkan angka maupun properti harga secara benar, kirim komparator (a, b) => a - b (naik) atau (a, b) => b - a (turun). Kedua, sort() mengubah langsung array aslinya (mutasi). Cara aman menyalin seluruh array adalah memanggil .slice() tanpa argumen: daftar.slice().sort(...). Selain itu, kamu juga bisa mengambil sebagian elemen dengan .slice(awal, akhir) — misalnya .slice(0, 2) mengambil mulai index 0 sampai sebelum index 2 (tepat 2 elemen pertama).',
        'Terakhir, some() mengembalikan true jika minimal satu elemen memenuhi syarat, sedangkan every() mengembalikan true hanya jika seluruh elemen memenuhi syarat. Coba sendiri: ubah salah satu stok pada contoh kode bawah menjadi 0, lalu perhatikan bagaimana hasil some(habis) berubah menjadi true dan every(tersedia) berubah menjadi false.',
      ],
      analogy:
        'Bayangkan reduce() seperti kalkulator kasir yang dimulai dari angka 0 lalu menjumlahkan harga barang satu per satu. slice().sort() seperti memfotokopi daftar katalog terlebih dahulu baru menyusun urutan harganya agar daftar asli di lemari tidak berantakan. some() bertanya "apakah ada minimal 1 barang yang habis?", sedangkan every() bertanya "apakah semua barang sudah siap dijual?".',
      bullets: [
        'Selalu berikan nilai awal (misal 0) di argumen kedua reduce() agar aman saat array kosong [].',
        'Untuk mengurutkan angka naik, pakai (a, b) => a - b; untuk turun, pakai (a, b) => b - a.',
        'Panggil .slice().sort(...) agar array asli tidak ikut terubah urutannya.',
        'some() bernilai true bila minimal 1 elemen lolos syarat; every() hanya true bila semua elemen lolos.',
      ],
      table: {
        caption: 'Tabel 6.5 — Ringkasan reduce, sort Aman, some & every',
        headers: ['Method', 'Nilai Kembalian', 'Jebakan Utama', 'Contoh TokoKarsa'],
        rows: [
          ['reduce(fn, 0)', '1 nilai ringkasan', 'Crash jika array kosong tanpa nilai awal', 'Menghitung total stok atau subtotal keranjang'],
          ['slice().sort(cmp)', 'Array salinan terurut', 'sort() bawaan mengurutkan angka secara huruf & memutasi', 'Mengurutkan produk termurah atau terlaris'],
          ['some(fn)', 'boolean', 'Sering tertukar dengan filter()', 'Cek apakah ada minimal 1 barang stok 0'],
          ['every(fn)', 'boolean', 'Bernilai true pada array kosong', 'Cek apakah seluruh item di keranjang ready'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Laporan Stok, Urutan Harga & Validasi',
        language: 'javascript',
        caption:
          'Lihat penggunaan nilai awal 0 di reduce, salinan slice().sort(), serta some dan every.',
        lines: [
          {
            code: 'const katalog = [',
            syntaxFocus: 'Data katalog produk',
            explanation:
              'Array 3 produk dengan harga dan stok berbeda.',
            whyUsed:
              'Menunjukkan katalog tetap pada urutan aslinya setelah diurutkan di salinan.',
          },
          {
            code: '  { nama: "Kopi", harga: 25000, stok: 8 },',
            syntaxFocus: 'Produk 1',
            explanation: 'Harga termahal (25000).',
            whyUsed: 'Untuk menguji urutan harga menaik.',
          },
          {
            code: '  { nama: "Teh", harga: 9000, stok: 20 },',
            syntaxFocus: 'Produk 2',
            explanation: 'Harga termurah (9000) — sangat penting untuk menguji pengurutan numerik yang benar (9000 harus di depan 15000 dan 25000).',
            whyUsed: 'Pada array of objects, memanggil sort() tanpa komparator hanya mengubah tiap object menjadi "[object Object]" sehingga harga tidak dibandingkan; sementara pada array angka biasa [25000, 9000, 15000].sort(), "9000" dianggap lebih besar dari "25000".',
          },
          {
            code: '  { nama: "Roti", harga: 15000, stok: 5 },',
            syntaxFocus: 'Produk 3',
            explanation: 'Harga tengah (15000).',
            whyUsed: 'Melengkapi perbandingan 3 produk.',
          },
          {
            code: '];',
            syntaxFocus: 'Penutup array katalog',
            explanation: 'Urutan asli adalah Kopi, Teh, Roti.',
            whyUsed: 'Nanti kita pastikan urutan asli ini tetap Kopi.',
          },
          {
            code: 'const totalStok = katalog.reduce((acc, item) => acc + item.stok, 0);',
            syntaxFocus: 'reduce(accumulator, item) + nilai awal 0',
            explanation:
              'acc (penampung) mulai dari 0, lalu ditambah item.stok di tiap elemen hingga menghasilkan 33.',
            whyUsed:
              'Aman dipanggil bahkan jika katalog suatu saat kosong [].',
          },
          {
            code: 'const termurah = katalog.slice().sort((a, b) => a.harga - b.harga);',
            syntaxFocus: 'slice() + sort() dengan komparator numerik',
            explanation:
              'slice() membuat salinan baru agar katalog asli aman; a.harga - b.harga mengurutkan harga dari terkecil ke terbesar.',
            whyUsed:
              'Mencegah mutasi tidak sengaja sekaligus menghindari urutan huruf.',
          },
          {
            code: 'const adaKosong = katalog.some((item) => item.stok === 0);',
            syntaxFocus: 'some() cek minimal satu',
            explanation:
              'Mengembalikan false karena tidak ada produk berstok 0.',
            whyUsed:
              'Cepat untuk menampilkan peringatan bila ada barang habis.',
          },
          {
            code: 'const semuaSiap = katalog.every((item) => item.stok > 0);',
            syntaxFocus: 'every() cek seluruh elemen',
            explanation:
              'Mengembalikan true karena seluruh produk memiliki stok lebih dari 0.',
            whyUsed:
              'Cocok untuk memvalidasi kelengkapan pesanan sebelum diproses.',
          },
          {
            code: 'console.log(`Total stok: ${totalStok}`);',
            syntaxFocus: 'Cetak hasil reduce',
            explanation: 'Mencetak "Total stok: 33".',
            whyUsed: 'Memverifikasi penjumlahan.',
          },
          {
            code: 'console.log(`Urut murah: ${termurah.map((p) => p.nama).join(", ")}`);',
            syntaxFocus: 'Cetak hasil sort aman',
            explanation: 'Mencetak "Urut murah: Teh, Roti, Kopi".',
            whyUsed: 'Membuktikan 9000 muncul sebelum 15000 dan 25000.',
          },
          {
            code: 'console.log(`Asli tetap: ${katalog[0].nama} | Kosong: ${adaKosong} | Siap: ${semuaSiap}`);',
            syntaxFocus: 'Verifikasi tidak terjadi mutasi',
            explanation:
              'Membuktikan katalog[0].nama tetap "Kopi" sambil mencetak status some dan every.',
            whyUsed:
              'Membiasakan kita memastikan data sumber tidak ikut rusak.',
          },
        ],
      },
      exercises: [
        {
          id: 'f06-m7-ex1',
          title: 'Hitung Total Belanja dengan reduce() Aman',
          instruction:
            'Gunakan reduce() dengan nilai awal 0 untuk menghitung total subtotal dari array belanja dan juga keranjang kosong []. Output harus:\nTotal: 55000\nKosong: 0',
          difficulty: 1,
          starterCode:
            'const belanja = [20000, 15000, 20000];\nconst kosong = [];\nconst hitungTotal = (daftar) => 0;\n\nconsole.log("Total:", hitungTotal(belanja));\nconsole.log("Kosong:", hitungTotal(kosong));\n',
          expectedOutput: ['Total: 55000', 'Kosong: 0'],
          hints: [
            'Gunakan daftar.reduce((acc, nilai) => acc + nilai, 0);',
            'Angka 0 di akhir adalah nilai awal agar array kosong tidak menyebabkan TypeError.',
          ],
          solution:
            'const belanja = [20000, 15000, 20000];\nconst kosong = [];\nconst hitungTotal = (daftar) => daftar.reduce((acc, nilai) => acc + nilai, 0);\n\nconsole.log("Total:", hitungTotal(belanja));\nconsole.log("Kosong:", hitungTotal(kosong));',
        },
        {
          id: 'f06-m7-ex2',
          title: 'Urutkan Angka Tanpa Merusak Array Asli',
          instruction:
            'Urutkan array harga dari yang paling kecil ke paling besar memakai .slice().sort((a, b) => a - b) agar array harga asli tetap utuh. Output harus:\nUrut: 2, 10, 100\nAsli: 10, 2, 100',
          difficulty: 2,
          starterCode:
            'const harga = [10, 2, 100];\nconst urut = harga.slice();\n\nconsole.log("Urut:", urut.join(", "));\nconsole.log("Asli:", harga.join(", "));\n',
          expectedOutput: ['Urut: 2, 10, 100', 'Asli: 10, 2, 100'],
          hints: [
            'Tambahkan .sort((a, b) => a - b) setelah harga.slice().',
            'Jangan memanggil harga.sort(...) langsung karena akan mengubah urutan array asli.',
          ],
          solution:
            'const harga = [10, 2, 100];\nconst urut = harga.slice().sort((a, b) => a - b);\n\nconsole.log("Urut:", urut.join(", "));\nconsole.log("Asli:", harga.join(", "));',
        },
        {
          id: 'f06-m7-ex3',
          title: 'Validasi Keranjang dengan some() & every()',
          instruction:
            'Gunakan some() untuk mengecek apakah ada item yang qty <= 0, dan every() untuk mengecek apakah seluruh item memiliki harga > 0. Output harus:\nAda qty kosong: true\nSemua harga valid: true',
          difficulty: 2,
          starterCode:
            'const keranjang = [\n  { nama: "Kopi", harga: 20000, qty: 2 },\n  { nama: "Teh", harga: 12000, qty: 0 },\n];\nconst adaQtyKosong = false;\nconst semuaHargaValid = false;\n\nconsole.log("Ada qty kosong:", adaQtyKosong);\nconsole.log("Semua harga valid:", semuaHargaValid);\n',
          expectedOutput: ['Ada qty kosong: true', 'Semua harga valid: true'],
          hints: [
            'Gunakan keranjang.some((item) => item.qty <= 0)',
            'Gunakan keranjang.every((item) => item.harga > 0)',
          ],
          solution:
            'const keranjang = [\n  { nama: "Kopi", harga: 20000, qty: 2 },\n  { nama: "Teh", harga: 12000, qty: 0 },\n];\nconst adaQtyKosong = keranjang.some((item) => item.qty <= 0);\nconst semuaHargaValid = keranjang.every((item) => item.harga > 0);\n\nconsole.log("Ada qty kosong:", adaQtyKosong);\nconsole.log("Semua harga valid:", semuaHargaValid);',
        },
        {
          id: 'f06-m7-ex4',
          title: 'Cari Produk Terlaris dengan slice().sort()',
          instruction:
            'Lengkapi fungsi cariTerlaris(daftar) agar mengurutkan salinan daftar dari terjual terbanyak ke paling sedikit (b.terjual - a.terjual), lalu mengembalikan elemen pertama. Pastikan array produk asli tidak berubah. Output harus:\nTerlaris: Teh\nAsli pertama: Kopi',
          difficulty: 3,
          starterCode:
            'const produk = [\n  { nama: "Kopi", terjual: 18 },\n  { nama: "Teh", terjual: 45 },\n  { nama: "Roti", terjual: 27 },\n];\nfunction cariTerlaris(daftar) {\n  if (daftar.length === 0) {\n    return null;\n  }\n  return daftar[0];\n}\nconsole.log("Terlaris:", cariTerlaris(produk).nama);\nconsole.log("Asli pertama:", produk[0].nama);\n',
          expectedOutput: ['Terlaris: Teh', 'Asli pertama: Kopi'],
          hints: [
            'Salin dulu dengan daftar.slice(), lalu urutkan turun dengan .sort((a, b) => b.terjual - a.terjual).',
            'Kembalikan indeks ke-0 dari hasil pengurutan tersebut: return urut[0];',
          ],
          solution:
            'const produk = [\n  { nama: "Kopi", terjual: 18 },\n  { nama: "Teh", terjual: 45 },\n  { nama: "Roti", terjual: 27 },\n];\nfunction cariTerlaris(daftar) {\n  if (daftar.length === 0) {\n    return null;\n  }\n  const urut = daftar.slice().sort((a, b) => b.terjual - a.terjual);\n  return urut[0];\n}\nconsole.log("Terlaris:", cariTerlaris(produk).nama);\nconsole.log("Asli pertama:", produk[0].nama);',
        },
      ],
      pitfalls: [
        {
          title: 'Memanggil reduce() tanpa nilai awal',
          mistake:
            'Menulis items.reduce((acc, item) => acc + item.harga * item.qty) yang langsung error TypeError begitu keranjang masih kosong [].',
          industryFix:
            'Selalu sertakan nilai awal yang sesuai di argumen kedua, misalnya , 0 untuk penjumlahan.',
        },
        {
          title: 'Memakai sort() tanpa komparator untuk angka',
          mistake:
            'Menulis [10000, 2000, 500].sort() dan menganggap hasilnya pasti [500, 2000, 10000].',
          industryFix:
            'Selalu kirim fungsi komparator numerik: (a, b) => a - b untuk urutan menaik atau (a, b) => b - a untuk menurun.',
        },
        {
          title: 'Lupa menyalin array sebelum sort()',
          mistake:
            'Memanggil katalog.sort(...) langsung sehingga urutan katalog asli di seluruh aplikasi ikut berubah.',
          industryFix:
            'Salin dulu dengan katalog.slice().sort(...) sebelum mengurutkan.',
        },
      ],
    },
    {
      id: 'f06-m8',
      code: '06.8',
      title: 'Memecahkan Masalah: Dari Soal ke Pseudocode lalu Kode',
      summary:
        'Setelah sub-modul ini kamu bisa memecah masalah TokoKarsa menjadi langkah bahasa manusia (pseudocode) terlebih dahulu sebelum menerjemahkannya menjadi fungsi, array, object, dan method array.',
      estimatedMinutes: 135,
      paragraphs: [
        'Salah satu kesalahan terbesar pemula adalah langsung mengetik kode begitu membaca soal. Ketika menemui kebuntuan, mereka bingung apakah salah di sintaks atau salah di alur logika. Cara kerja yang jauh lebih tenang disebut dekomposisi masalah: pecah soal besar menjadi langkah-langkah kecil dalam bahasa manusia dulu (pseudocode).',
        'Pola yang praktis untuk setiap kasus TokoKarsa terdiri dari 4 pertanyaan singkat: (1) Apa data masukannya (Input)? (2) Apa hasil yang diharapkan (Output)? (3) Alat apa yang paling cocok (find untuk 1 barang, filter untuk menyaring banyak, map untuk mengubah bentuk, reduce untuk meringkas jadi 1 angka, slice().sort untuk mengurutkan)? (4) Apa kasus pinggiran (edge case) yang perlu dijaga, seperti daftar kosong atau barang tidak ditemukan?',
        'Tabel di bawah merangkum 5 studi kasus nyata TokoKarsa POS. Kasus pertama dibedah lengkap di blok kode di bawah, lalu 4 studi kasus lainnya akan langsung kamu selesaikan secara bertahap pada bagian latihan.',
        'Coba sendiri: sebelum mengintip kode di tiap latihan, tulis dulu 2 sampai 3 baris komentar pseudocode (// 1. ... // 2. ...) di dalam editor, lalu terjemahkan baris komentar itu satu per satu menjadi kode JavaScript.',
      ],
      analogy:
        'Menulis pseudocode ibarat membuat sketsa denah rumah dengan pensil sebelum mengaduk semen. Menghapus dan memperbaiki garis pensil jauh lebih cepat daripada membongkar tembok yang sudah terlanjur dicor.',
      bullets: [
        'Selalu mulai dari Input -> Langkah Bahasa Manusia (Pseudocode) -> Output.',
        'Pilih method sesuai tujuannya: cari 1 (find), saring banyak (filter), ubah bentuk (map), ringkas angka (reduce), urutkan aman (slice().sort).',
        'Pecah logika menjadi fungsi-fungsi kecil yang masing-masing mengerjakan satu tugas jelas.',
        'Biasakan mengecek edge case seperti array kosong [] atau produk tidak ditemukan (undefined/null).',
      ],
      table: {
        caption: 'Tabel 6.6 — 5 Studi Kasus TokoKarsa: Dari Soal ke Alat yang Tepat',
        headers: ['Kasus', 'Pertanyaan Bisnis', 'Alat JavaScript Utama', 'Tempat Latihan'],
        rows: [
          ['Kasus 1', 'Hitung total omzet hanya untuk transaksi berstatus "LUNAS"', 'filter() -> reduce()', 'Bedah kode di bawah'],
          ['Kasus 2', 'Buat ringkasan daftar produk hampir habis (stok <= 5)', 'filter() -> map() -> join()', 'Latihan 06.8 #1'],
          ['Kasus 3', 'Hitung total nilai keranjang dengan lookup harga ke katalog', 'reduce() + find()', 'Latihan 06.8 #2'],
          ['Kasus 4', 'Ambil 2 produk paling mahal tanpa merusak katalog asli', 'slice().sort() -> slice(0, 2)', 'Latihan 06.8 #3'],
          ['Kasus 5', 'Cari produk berdasarkan kata kunci bebas spasi/huruf kecil', 'trim() + toLowerCase() + filter()', 'Latihan 06.8 #4'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Studi Kasus 1: Total Omzet Transaksi Lunas (Pseudocode -> Kode)',
        language: 'javascript',
        caption:
          'Ikuti alur dari komentar pseudocode hingga menjadi fungsi bersih yang aman untuk daftar kosong.',
        lines: [
          {
            code: 'const transaksi = [',
            syntaxFocus: 'Input: daftar transaksi',
            explanation:
              'Setiap object mewakili satu nota dengan properti total dan status.',
            whyUsed:
              'Mensimulasikan data penjualan harian di TokoKarsa.',
          },
          {
            code: '  { id: 1, total: 45000, status: "LUNAS" },',
            syntaxFocus: 'Transaksi lunas 1',
            explanation: 'Akan dihitung ke omzet.',
            whyUsed: 'Uji cabang positif.',
          },
          {
            code: '  { id: 2, total: 30000, status: "BATAL" },',
            syntaxFocus: 'Transaksi batal',
            explanation: 'Harus diabaikan agar omzet tidak membengkak.',
            whyUsed: 'Menguji ketepatan filter status.',
          },
          {
            code: '  { id: 3, total: 55000, status: "LUNAS" },',
            syntaxFocus: 'Transaksi lunas 2',
            explanation: 'Akan dijumlahkan bersama transaksi id 1.',
            whyUsed: 'Total lunas seharusnya 100000.',
          },
          {
            code: '];',
            syntaxFocus: 'Penutup input',
            explanation: 'Daftar transaksi siap dikirim ke fungsi.',
            whyUsed: 'Memisahkan data dari logika.',
          },
          {
            code: 'function hitungOmzetLunas(daftar) {',
            syntaxFocus: 'Membungkus solusi dalam fungsi',
            explanation:
              'Menerima daftar transaksi apa pun agar mudah diuji dengan array kosong atau data lain.',
            whyUsed:
              'Satu fungsi fokus pada satu pertanyaan bisnis.',
          },
          {
            code: '  // Pseudocode 1: Ambil hanya transaksi berstatus LUNAS',
            syntaxFocus: 'Langkah pseudocode 1',
            explanation:
              'Menulis rencana dalam bahasa Indonesia sebelum mengetik filter.',
            whyUsed:
              'Menjaga pikiran tetap fokus pada tujuan langkah ini.',
          },
          {
            code: '  const lunas = daftar.filter((trx) => trx.status === "LUNAS");',
            syntaxFocus: 'Implementasi filter()',
            explanation:
              'Menghasilkan array baru berisi transaksi id 1 dan id 3.',
            whyUsed:
              'Jauh lebih ringkas dan jelas dibanding loop manual.',
          },
          {
            code: '  // Pseudocode 2: Jumlahkan properti total (mulai dari 0)',
            syntaxFocus: 'Langkah pseudocode 2',
            explanation:
              'Menegaskan bahwa nilai awal wajib 0 untuk menjaga daftar kosong.',
            whyUsed:
              'Mencegah bug reduce pada array kosong.',
          },
          {
            code: '  return lunas.reduce((acc, trx) => acc + trx.total, 0);',
            syntaxFocus: 'Implementasi reduce()',
            explanation:
              'Menjumlahkan 45000 + 55000 dan mengembalikan 100000.',
            whyUsed:
              'Menghasilkan satu angka ringkasan yang siap dipakai di laporan.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup fungsi',
            explanation: 'Mengakhiri fungsi hitungOmzetLunas.',
            whyUsed: 'Menutup blok fungsi.',
          },
          {
            code: 'console.log(`Omzet lunas: Rp ${hitungOmzetLunas(transaksi)}`);',
            syntaxFocus: 'Cetak hasil studi kasus',
            explanation: 'Mencetak "Omzet lunas: Rp 100000".',
            whyUsed: 'Membuktikan kode sesuai hasil hitungan manual.',
          },
        ],
      },
      exercises: [
        {
          id: 'f06-m8-ex1',
          title: 'Kasus 2: Daftar Nama Produk Hampir Habis',
          instruction:
            'Pseudocode:\n1. Saring produk dengan stok <= 5\n2. Ambil namanya saja\n3. Gabungkan dengan ", "\nLengkapi fungsi daftarRestock(katalog). Bila kosong kembalikan "Semua aman". Output harus:\nKopi, Gula\nSemua aman',
          difficulty: 1,
          starterCode:
            'function daftarRestock(katalog) {\n  // 1. Saring stok <= 5\n  // 2. Jika kosong, kembalikan "Semua aman"\n  // 3. Ubah ke nama lalu gabung dengan ", "\n  return "";\n}\nconst data1 = [{ nama: "Kopi", stok: 2 }, { nama: "Teh", stok: 10 }, { nama: "Gula", stok: 5 }];\nconst data2 = [{ nama: "Teh", stok: 10 }];\nconsole.log(daftarRestock(data1));\nconsole.log(daftarRestock(data2));\n',
          expectedOutput: ['Kopi, Gula', 'Semua aman'],
          hints: [
            'Buat const menipis = katalog.filter((p) => p.stok <= 5);',
            'Cek if (menipis.length === 0) return "Semua aman"; lalu return menipis.map((p) => p.nama).join(", ");',
          ],
          solution:
            'function daftarRestock(katalog) {\n  const menipis = katalog.filter((p) => p.stok <= 5);\n  if (menipis.length === 0) {\n    return "Semua aman";\n  }\n  return menipis.map((p) => p.nama).join(", ");\n}\nconst data1 = [{ nama: "Kopi", stok: 2 }, { nama: "Teh", stok: 10 }, { nama: "Gula", stok: 5 }];\nconst data2 = [{ nama: "Teh", stok: 10 }];\nconsole.log(daftarRestock(data1));\nconsole.log(daftarRestock(data2));',
        },
        {
          id: 'f06-m8-ex2',
          title: 'Kasus 3: Hitung Keranjang dengan Lookup Harga',
          instruction:
            'Keranjang hanya menyimpan { sku, qty }, sedangkan harga berada di array katalog. Gunakan reduce() dan find() di dalam hitungKeranjang(keranjang, katalog). Perhatikan ada SKU tidak dikenal ("XXX-99") di keranjang — bila tidak ketemu di katalog, tambahkan 0 (kembalikan acc). Output harus:\nTotal: Rp 52000\nKosong: Rp 0',
          difficulty: 2,
          starterCode:
            'const katalog = [\n  { sku: "KPI-01", harga: 20000 },\n  { sku: "TEH-01", harga: 12000 },\n];\nconst keranjang = [\n  { sku: "KPI-01", qty: 2 },\n  { sku: "XXX-99", qty: 1 },\n  { sku: "TEH-01", qty: 1 },\n];\nfunction hitungKeranjang(isi, daftar) {\n  // Gunakan reduce dengan nilai awal 0 dan find untuk mencari harga\n  // Bila produk tidak ketemu di daftar, kembalikan acc\n  return 0;\n}\nconsole.log(`Total: Rp ${hitungKeranjang(keranjang, katalog)}`);\nconsole.log(`Kosong: Rp ${hitungKeranjang([], katalog)}`);\n',
          expectedOutput: ['Total: Rp 52000', 'Kosong: Rp 0'],
          hints: [
            'Di dalam callback reduce, cari const produk = daftar.find((p) => p.sku === item.sku);',
            'Jika !produk, kembalikan acc; jika ketemu, kembalikan acc + produk.harga * item.qty.',
          ],
          solution:
            'const katalog = [\n  { sku: "KPI-01", harga: 20000 },\n  { sku: "TEH-01", harga: 12000 },\n];\nconst keranjang = [\n  { sku: "KPI-01", qty: 2 },\n  { sku: "XXX-99", qty: 1 },\n  { sku: "TEH-01", qty: 1 },\n];\nfunction hitungKeranjang(isi, daftar) {\n  return isi.reduce((acc, item) => {\n    const produk = daftar.find((p) => p.sku === item.sku);\n    if (!produk) {\n      return acc;\n    }\n    return acc + produk.harga * item.qty;\n  }, 0);\n}\nconsole.log(`Total: Rp ${hitungKeranjang(keranjang, katalog)}`);\nconsole.log(`Kosong: Rp ${hitungKeranjang([], katalog)}`);',
        },
        {
          id: 'f06-m8-ex3',
          title: 'Kasus 4: Ambil 2 Produk Termahal Tanpa Mutasi',
          instruction:
            'Salin daftar dengan slice(), urutkan harga dari terbesar ke terkecil, ambil 2 elemen teratas dengan slice(0, 2), lalu ambil namanya. Output harus:\nTop 2: Kopi, Roti\nAsli pertama: Teh',
          difficulty: 2,
          starterCode:
            'const katalog = [\n  { nama: "Teh", harga: 9000 },\n  { nama: "Kopi", harga: 25000 },\n  { nama: "Gula", harga: 12000 },\n  { nama: "Roti", harga: 18000 },\n];\nfunction duaTermahal(daftar) {\n  return [];\n}\nconsole.log(`Top 2: ${duaTermahal(katalog).join(", ")}`);\nconsole.log(`Asli pertama: ${katalog[0].nama}`);\n',
          expectedOutput: ['Top 2: Kopi, Roti', 'Asli pertama: Teh'],
          hints: [
            'Gunakan daftar.slice().sort((a, b) => b.harga - a.harga).slice(0, 2).',
            'Lanjutkan dengan .map((item) => item.nama).',
          ],
          solution:
            'const katalog = [\n  { nama: "Teh", harga: 9000 },\n  { nama: "Kopi", harga: 25000 },\n  { nama: "Gula", harga: 12000 },\n  { nama: "Roti", harga: 18000 },\n];\nfunction duaTermahal(daftar) {\n  return daftar\n    .slice()\n    .sort((a, b) => b.harga - a.harga)\n    .slice(0, 2)\n    .map((item) => item.nama);\n}\nconsole.log(`Top 2: ${duaTermahal(katalog).join(", ")}`);\nconsole.log(`Asli pertama: ${katalog[0].nama}`);',
        },
        {
          id: 'f06-m8-ex4',
          title: 'Kasus 5: Pencarian Produk Tidak Peka Huruf Besar/Kecil',
          instruction:
            'Rapikan kata kunci memakai trim().toLowerCase(), lalu saring produk yang nama huruf kecilnya mengandung kata kunci tersebut. Output harus:\nHasil: Kopi Arabika, Kopi Susu',
          difficulty: 3,
          starterCode:
            'const katalog = [\n  { nama: "Kopi Arabika" },\n  { nama: "Teh Melati" },\n  { nama: "Kopi Susu" },\n];\nfunction cariNama(daftar, kataKunci) {\n  return [];\n}\nconst hasil = cariNama(katalog, "  kOpI  ");\nconsole.log(`Hasil: ${hasil.map((p) => p.nama).join(", ")}`);\n',
          expectedOutput: ['Hasil: Kopi Arabika, Kopi Susu'],
          hints: [
            'Normalisasi dulu: const k = kataKunci.trim().toLowerCase();',
            'Di filter: return daftar.filter((p) => p.nama.toLowerCase().includes(k));',
          ],
          solution:
            'const katalog = [\n  { nama: "Kopi Arabika" },\n  { nama: "Teh Melati" },\n  { nama: "Kopi Susu" },\n];\nfunction cariNama(daftar, kataKunci) {\n  const k = kataKunci.trim().toLowerCase();\n  return daftar.filter((p) => p.nama.toLowerCase().includes(k));\n}\nconst hasil = cariNama(katalog, "  kOpI  ");\nconsole.log(`Hasil: ${hasil.map((p) => p.nama).join(", ")}`);',
        },
      ],
      pitfalls: [
        {
          title: 'Langsung menulis kode tanpa merencanakan alurnya',
          mistake:
            'Menulis loop bersarang dan banyak variabel sekaligus sampai akhirnya bingung sendiri bagian mana yang salah.',
          industryFix:
            'Tulis 2–4 baris komentar pseudocode dalam bahasa Indonesia terlebih dahulu lalu uji tiap langkah kecil.',
        },
        {
          title: 'Menumpuk semua tugas ke dalam satu fungsi raksasa',
          mistake:
            'Menulis fungsi yang mencari, menghitung diskon, mengurutkan, dan mencetak sekaligus dalam 60 baris.',
          industryFix:
            'Pisahkan menjadi fungsi-fungsi kecil dengan satu tanggung jawab jelas agar mudah dibaca dan diuji ulang.',
        },
        {
          title: 'Lupa menguji kasus pinggiran (edge case)',
          mistake:
            'Hanya menguji kode dengan 3 produk normal tanpa mencoba array kosong [] atau kata kunci yang tidak ada.',
          industryFix:
            'Selalu uji minimal satu input kosong dan satu input tidak cocok pada setiap fungsi yang kamu buat.',
        },
      ],
    },
  ],
  challenge: {
    title: 'Lengkapi Modul Data Toko TokoKarsa',
    fileName: 'modul-toko.js',
    language: 'javascript',
    context:
      'Lengkapi 6 bagian kosong pada modul data toko di bawah memakai function, return, arrow function (=>), filter, reduce (nilai awal 0), dan komparator numerik pada slice().sort().',
    lines: [
      {
        lineNumber: 1,
        parts: [
          {
            type: 'text',
            value:
              'const katalog = [{ sku: "K1", nama: "Kopi", harga: 25000, stok: 4 }, { sku: "T1", nama: "Teh", harga: 9000, stok: 0 }, { sku: "R1", nama: "Roti", harga: 15000, stok: 6 }];',
          },
        ],
      },
      {
        lineNumber: 2,
        parts: [
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: ' hitungTotalStok(daftar) {' },
        ],
      },
      {
        lineNumber: 3,
        parts: [
          { type: 'text', value: '  ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: ' daftar.' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: '((acc, p) => acc + p.stok, 0);' },
        ],
      },
      {
        lineNumber: 4,
        parts: [{ type: 'text', value: '}' }],
      },
      {
        lineNumber: 5,
        parts: [
          { type: 'text', value: 'const siapJual = katalog.' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: '((p) ' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: ' p.stok > 0);' },
        ],
      },
      {
        lineNumber: 6,
        parts: [
          { type: 'text', value: 'const urutMurah = siapJual.slice().sort((a, b) => ' },
          { type: 'blank', blankId: 'b6' },
          { type: 'text', value: ');' },
        ],
      },
      {
        lineNumber: 7,
        parts: [
          {
            type: 'text',
            value:
              'console.log(`Stok: ${hitungTotalStok(katalog)} | Termurah: ${urutMurah[0].nama}`);',
          },
        ],
      },
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'keyword',
        acceptedAnswers: ['function'],
        hint: 'Kata kunci untuk mendeklarasikan fungsi bernama hitungTotalStok.',
        widthCh: 10,
      },
      b2: {
        id: 'b2',
        placeholder: 'keyword',
        acceptedAnswers: ['return'],
        hint: 'Kata kunci untuk mengembalikan hasil perhitungan keluar dari fungsi.',
        widthCh: 8,
      },
      b3: {
        id: 'b3',
        placeholder: 'method',
        acceptedAnswers: ['reduce'],
        hint: 'Method array untuk meringkas seluruh stok menjadi satu angka total.',
        widthCh: 8,
      },
      b4: {
        id: 'b4',
        placeholder: 'method',
        acceptedAnswers: ['filter'],
        hint: 'Method array untuk menyaring hanya produk dengan stok lebih dari 0.',
        widthCh: 8,
      },
      b5: {
        id: 'b5',
        placeholder: 'panah',
        acceptedAnswers: ['=>'],
        hint: 'Tanda panah pada arrow function.',
        widthCh: 5,
      },
      b6: {
        id: 'b6',
        placeholder: 'komparator',
        acceptedAnswers: ['a.harga - b.harga', 'a.harga-b.harga'],
        hint: 'Komparator numerik untuk mengurutkan properti harga dari terkecil ke terbesar.',
        widthCh: 18,
      },
    },
    expectedOutput: ['Stok: 10 | Termurah: Roti'],
  },
  scratchMission: {
    title: 'Bangun Modul Data Toko TokoKarsa dari Nol',
    milestoneName: 'Milestone 06 · Modul Data Toko (Cari, Total Stok, Terlaris & Keranjang)',
    scenario:
      'Susun 4 fungsi inti modul data TokoKarsa menggunakan konsep Fase 06 (array of objects, function/arrow function, find, reduce dengan nilai awal 0, dan slice().sort). Tekan "Jalankan di Sandbox" untuk memeriksa output.',
    fileName: 'modul-toko.js',
    requirements: [
      'Buat array katalog berisi 3 produk (KPI-01 Kopi harga 20000 stok 10 terjual 25, TEH-01 Teh harga 12000 stok 20 terjual 40, ROT-01 Roti harga 15000 stok 5 terjual 18).',
      'Buat fungsi cariProduk(daftar, sku) menggunakan .find().',
      'Buat fungsi hitungTotalStok(daftar) menggunakan .reduce() dengan nilai awal 0.',
      'Buat fungsi cariProdukTerlaris(daftar) yang menyalin array memakai .slice().sort(...) agar katalog asli tidak berubah.',
      'Buat fungsi hitungTotalKeranjang(keranjang, daftar) yang memakai .reduce() dan .find() dengan aman.',
      'Cetak hasil pencarian TEH-01, total stok, produk terlaris, dan total keranjang (2 KPI-01 + 1 ROT-01).',
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Siapkan Data Katalog & Keranjang',
        instruction:
          'Buat array katalog berisi 3 object produk (sku, nama, harga, stok, terjual) dan array keranjang berisi 2 item (2 KPI-01 dan 1 ROT-01).',
        whyItMatters:
          'Array of objects dengan nama properti seragam menjadi sumber data tunggal bagi semua fungsi toko.',
        syntaxTip:
          'const katalog = [\n  { sku: "KPI-01", nama: "Kopi", harga: 20000, stok: 10, terjual: 25 },\n];',
        ruleIds: ['r1', 'r8'],
      },
      {
        stepNumber: 2,
        title: 'Buat cariProduk & hitungTotalStok',
        instruction:
          'Tulis function cariProduk(daftar, sku) memakai daftar.find(...) dan function hitungTotalStok(daftar) memakai daftar.reduce((acc, p) => acc + p.stok, 0).',
        whyItMatters:
          'Memisahkan tiap kebutuhan bisnis ke fungsi kecil dengan return eksplisit memudahkan pengujian.',
        syntaxTip:
          'function cariProduk(daftar, sku) {\n  return daftar.find((p) => p.sku === sku);\n}',
        ruleIds: ['r2', 'r3', 'r4', 'r6'],
      },
      {
        stepNumber: 3,
        title: 'Buat cariProdukTerlaris Tanpa Mutasi',
        instruction:
          'Tulis function cariProdukTerlaris(daftar) yang menyalin array memakai .slice() lalu mengurutkannya memakai .sort((a, b) => b.terjual - a.terjual), kemudian mengembalikan indeks ke-0 (atau null bila kosong).',
        whyItMatters:
          'Menyalin array dengan slice() menjaga urutan katalog asli tidak rusak.',
        syntaxTip:
          'const urut = daftar.slice().sort((a, b) => b.terjual - a.terjual);\nreturn urut[0];',
        ruleIds: ['r5'],
      },
      {
        stepNumber: 4,
        title: 'Buat hitungTotalKeranjang & Cetak Ringkasan',
        instruction:
          'Tulis function hitungTotalKeranjang(isi, daftar) memakai reduce() + cariProduk(), lalu cetak keempat ringkasan sesuai output yang diharapkan.',
        whyItMatters:
          'Menggabungkan fungsi kecil menjadi modul toko utuh yang bersih dan mudah dirawat.',
        syntaxTip:
          'console.log(`Cari TEH-01: ${hasilCari ? hasilCari.nama : "Tidak ada"}`);\nconsole.log(`Total stok: ${hitungTotalStok(katalog)}`);',
        ruleIds: ['r7', 'r9'],
      },
    ],
    starterCode:
      '// Milestone 06: Modul Data Toko TokoKarsa\n// Ikuti Langkah 1 sampai 4 pada panduan di sebelah kiri.\n',
    solutionCode:
      'const katalog = [\n  { sku: "KPI-01", nama: "Kopi", harga: 20000, stok: 10, terjual: 25 },\n  { sku: "TEH-01", nama: "Teh", harga: 12000, stok: 20, terjual: 40 },\n  { sku: "ROT-01", nama: "Roti", harga: 15000, stok: 5, terjual: 18 },\n];\n\nconst keranjang = [\n  { sku: "KPI-01", qty: 2 },\n  { sku: "ROT-01", qty: 1 },\n];\n\nfunction cariProduk(daftar, sku) {\n  return daftar.find((item) => item.sku === sku);\n}\n\nfunction hitungTotalStok(daftar) {\n  return daftar.reduce((acc, item) => acc + item.stok, 0);\n}\n\nfunction cariProdukTerlaris(daftar) {\n  if (daftar.length === 0) {\n    return null;\n  }\n  const urut = daftar.slice().sort((a, b) => b.terjual - a.terjual);\n  return urut[0];\n}\n\nfunction hitungTotalKeranjang(isi, daftar) {\n  return isi.reduce((acc, item) => {\n    const produk = cariProduk(daftar, item.sku);\n    if (!produk) {\n      return acc;\n    }\n    return acc + produk.harga * item.qty;\n  }, 0);\n}\n\nconst ditemukan = cariProduk(katalog, "TEH-01");\nconst terlaris = cariProdukTerlaris(katalog);\nconsole.log(`Cari TEH-01: ${ditemukan ? ditemukan.nama : "Tidak ada"}`);\nconsole.log(`Total stok: ${hitungTotalStok(katalog)}`);\nconsole.log(`Terlaris: ${terlaris ? terlaris.nama : "Tidak ada"}`);\nconsole.log(`Total keranjang: Rp ${hitungTotalKeranjang(keranjang, katalog)}`);',
    rules: [
      {
        id: 'r1',
        label: 'Mendefinisikan array katalog produk',
        anyPatterns: ['const katalog'],
      },
      {
        id: 'r2',
        label: 'Mendeklarasikan fungsi (function atau arrow function =>)',
        anyPatterns: ['function ', '=>'],
      },
      {
        id: 'r3',
        label: 'Mengembalikan nilai memakai return',
        anyPatterns: ['return '],
      },
      {
        id: 'r4',
        label: 'Mencari produk memakai method .find(',
        anyPatterns: ['.find('],
      },
      {
        id: 'r5',
        label: 'Menyalin lalu mengurutkan aman memakai .slice() dan .sort(',
        anyPatterns: ['.slice('],
        allPatterns: ['.slice(', '.sort('],
      },
      {
        id: 'r6',
        label: 'Meringkas angka memakai method .reduce(',
        anyPatterns: ['.reduce('],
      },
      {
        id: 'r7',
        label: 'Memakai arrow function (=>) di dalam callback',
        anyPatterns: ['=>'],
      },
      {
        id: 'r8',
        label: 'Menyiapkan daftar keranjang belanja (keranjang)',
        anyPatterns: ['keranjang'],
      },
      {
        id: 'r9',
        label: 'Mencetak hasil ke console memakai console.log(',
        anyPatterns: ['console.log('],
      },
    ],
    expectedOutput: [
      'Cari TEH-01: Teh',
      'Total stok: 35',
      'Terlaris: Teh',
      'Total keranjang: Rp 55000',
    ],
  },
  quiz: [
    {
      id: 'f06-q1',
      question: 'Apa output dari potongan kode berikut?',
      codeSnippet:
        'function hitung(harga, qty) {\n  const total = harga * qty;\n}\nconsole.log(hitung(10000, 2));',
      options: ['undefined', '20000', '0', 'ReferenceError'],
      correctIndex: 0,
      explanation:
        'Fungsi hitung tidak memiliki perintah return sehingga nilai yang dikembalikan secara otomatis adalah undefined.',
    },
    {
      id: 'f06-q2',
      question:
        'Kapan kita boleh menghilangkan kurung kurawal {} dan kata return pada arrow function?',
      options: [
        'Setiap saat tanpa syarat',
        'Saat isi fungsi hanya satu ekspresi singkat yang langsung dikembalikan nilainya',
        'Hanya saat fungsi tidak punya parameter',
        'Hanya di dalam loop for',
      ],
      correctIndex: 1,
      explanation:
        'Arrow function satu ekspresi seperti const kali = (a, b) => a * b otomatis mengembalikan nilainya (implicit return). Jika memakai kurung kurawal {}, kata return wajib ditulis.',
    },
    {
      id: 'f06-q3',
      question: 'Apa yang terjadi pada kode scope berikut?',
      codeSnippet:
        'function tes() {\n  const pesan = "Siap";\n}\ntes();\nconsole.log(pesan);',
      options: [
        'Mencetak "Siap"',
        'Mencetak undefined',
        'Memunculkan ReferenceError karena pesan hanya hidup di scope lokal fungsi tes',
        'Memunculkan TypeError',
      ],
      correctIndex: 2,
      explanation:
        'Variabel lokal yang dibuat di dalam fungsi tidak bisa diakses dari luar fungsi. Gunakan return untuk mengirim nilainya keluar.',
    },
    {
      id: 'f06-q4',
      question: 'Apa isi array menu dan variabel akhir setelah kode berikut berjalan?',
      codeSnippet:
        'const menu = ["Kopi", "Teh"];\nmenu.push("Roti");\nconst akhir = menu.shift();',
      options: [
        'akhir = "Roti", menu = ["Kopi", "Teh"]',
        'akhir = "Teh", menu = ["Kopi", "Roti"]',
        'Error karena menu memakai const',
        'akhir = "Kopi", menu = ["Teh", "Roti"]',
      ],
      correctIndex: 3,
      explanation:
        'push("Roti") menambah ke belakang menjadi ["Kopi", "Teh", "Roti"]. Lalu shift() mengeluarkan elemen paling depan ("Kopi"), menyisakan ["Teh", "Roti"].',
    },
    {
      id: 'f06-q5',
      question: 'Mengapa baris kedua di bawah ini mencetak undefined?',
      codeSnippet:
        'const produk = { nama: "Kopi", harga: 25000 };\nconst kolom = "harga";\nconsole.log(produk.kolom);',
      options: [
        'Karena produk.kolom mencari properti bernama literal "kolom", bukan isi variabel kolom',
        'Karena object tidak boleh menyimpan angka',
        'Karena harus memakai const bukan let',
        'Karena harga seharusnya dibungkus kutip',
      ],
      correctIndex: 0,
      explanation:
        'Untuk membaca nama properti yang tersimpan di dalam variabel, gunakan notasi kurung siku: produk[kolom].',
    },
    {
      id: 'f06-q6',
      question:
        'Manakah perbedaan utama antara method filter() dan find() pada array of objects?',
      options: [
        'filter() mengubah array asli, find() tidak',
        'filter() mengembalikan array berisi semua elemen yang cocok, sedangkan find() mengembalikan 1 elemen pertama yang cocok (atau undefined)',
        'find() hanya bisa dipakai pada array angka',
        'filter() berhenti setelah menemukan 1 elemen',
      ],
      correctIndex: 1,
      explanation:
        'Gunakan filter() bila kamu butuh daftar semua barang yang memenuhi syarat, dan find() bila hanya mencari 1 barang spesifik (misal berdasarkan SKU).',
    },
    {
      id: 'f06-q7',
      question: 'Mengapa ekspresi [10, 2, 100].sort() sering menghasilkan urutan yang salah?',
      options: [
        'Karena sort() hanya berjalan di Node.js',
        'Karena array harus punya minimal 5 elemen',
        'Karena tanpa komparator, sort() mengurutkan angka seperti urutan teks/karakter (UTF-16) sehingga menjadi [10, 100, 2]',
        'Karena sort() selalu mengurutkan dari besar ke kecil',
      ],
      correctIndex: 2,
      explanation:
        'Selalu berikan fungsi komparator numerik (a, b) => a - b agar angka dibandingkan berdasarkan nilainya, dan pakai .slice().sort(...) supaya array asli tidak ikut berubah. (Pada array of objects, sort() tanpa komparator bahkan hanya membandingkan teks "[object Object]".)',
    },
    {
      id: 'f06-q8',
      question: 'Apa yang terjadi jika memanggil [].reduce((acc, n) => acc + n) tanpa nilai awal?',
      options: [
        'Mengembalikan angka 0',
        'Mengembalikan null',
        'Mengembalikan array kosong []',
        'Melempar TypeError karena tidak ada elemen maupun nilai awal untuk memulai akumulasi',
      ],
      correctIndex: 3,
      explanation:
        'Pada array kosong tanpa initial value, reduce() tidak memiliki nilai awal untuk acc sehingga langsung error. Biasakan selalu menulis nilai awal seperti , 0.',
    },
    {
      id: 'f06-q9',
      question:
        'Jika kamu ingin memastikan SEMUA barang di dalam keranjang memiliki stok lebih dari 0, method mana yang paling tepat?',
      options: ['map()', 'every()', 'some()', 'forEach()'],
      correctIndex: 1,
      explanation:
        'every() mengembalikan true hanya jika seluruh elemen memenuhi kondisi. Sedangkan some() cukup menemukan minimal 1 elemen yang lolos.',
    },
    {
      id: 'f06-q10',
      question:
        'Saat menghadapi soal pemrograman baru yang terasa panjang, langkah awal paling tepat adalah...',
      options: [
        'Langsung menyalin kode acak dari internet lalu mengeditnya',
        'Menggabungkan seluruh kode dalam satu blok besar tanpa fungsi',
        'Menulis input, output, dan langkah bahasa manusia (pseudocode) terlebih dahulu baru mengubahnya menjadi fungsi kecil',
        'Menghindari pengujian untuk input array kosong',
      ],
      correctIndex: 2,
      explanation:
        'Dekomposisi masalah dan pseudocode memisahkan proses berpikir logika dari urusan sintaks sehingga solusi lebih tenang, rapi, dan minim bug.',
    },
  ],
};
