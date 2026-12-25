import type { RawPhaseModule } from '../../types';

export const PHASE_F07: RawPhaseModule = {
  id: 7,
  blockId: 'B',
  status: 'ready',
  layer: 'Blok B · Frontend Dasar',
  title: 'JavaScript di Browser: DOM & Event',
  shortTitle: 'DOM & Event',
  subtitle:
    'Menghubungkan JavaScript ke HTML dengan <script defer>, membaca pohon DOM, mengubah teks/atribut/classList/style, membuat dan menghapus elemen, menangani event (click, input, submit, keydown) & Event Delegation, validasi form sederhana, serta menyimpan keranjang di localStorage dengan JSON.',
  estimatedMinutes: 960,
  posMilestone:
    'Keranjang belanja vanilla JS (tambah, ubah jumlah, hapus, total) tersimpan di localStorage',
  objectives: [
    'Menghubungkan file JavaScript ke HTML dengan <script defer> dan memilih elemen DOM memakai querySelector serta querySelectorAll.',
    'Mengubah isi teks aman (textContent), atribut & dataset, kelas CSS (classList), dan gaya inline (style).',
    'Membuat elemen baru dengan createElement, menempelkannya dengan append, menghapusnya dengan remove, dan merender ulang daftar dari array tanpa duplikasi.',
    'Menangani interaksi pengguna lewat addEventListener (click, input, submit, keydown), event.preventDefault(), Event Bubbling, Event Delegation, scanner barcode, dan shortcut F2.',
    'Memvalidasi input form (string trim, Number, Number.isNaN), menampilkan pesan error ramah di halaman, dan mereset form setelah sukses.',
    'Mengubah data keranjang dengan JSON.stringify/JSON.parse dan menyimpannya ke localStorage secara aman agar tidak hilang saat halaman di-refresh.',
  ],
  submodules: [
    {
      id: 'f07-m1',
      code: '07.1',
      title: 'Menghubungkan JS ke HTML (<script defer>, querySelector & DOM Tree)',
      summary:
        'Setelah sub-modul ini kamu bisa menghubungkan file JavaScript ke HTML secara aman memakai <script defer> dan memilih elemen di pohon DOM menggunakan querySelector serta querySelectorAll.',
      estimatedMinutes: 140,
      architectureBlueprint: {
        whatWeBuild:
          'Pintu masuk JavaScript pada halaman kasir Toko Karsa: memuat kasir.js dengan <script defer> lalu mengambil referensi elemen katalog dan judul secara aman.',
        whyArchitecturally:
          'JavaScript di browser tidak bisa mengubah tampilan bila dieksekusi sebelum tag HTML selesai dibaca. Atribut defer dan pengecekan null mencegah crash pertama yang paling sering dialami pemula.',
        componentsNeeded: [
          {
            component: '<script defer src="./kasir.js"></script>',
            purpose:
              'Mengunduh file JS di latar belakang dan baru menjalankannya setelah seluruh HTML selesai disusun menjadi pohon DOM.',
          },
          {
            component: 'document.querySelector() & querySelectorAll()',
            purpose:
              'Mencari satu elemen pertama (atau daftar seluruh elemen yang cocok) memakai selektor CSS yang sudah dipelajari di Fase 03.',
          },
        ],
      },
      paragraphs: [
        'Di Fase 05 dan Fase 06, kode JavaScript kamu baru berjalan di dalam terminal Node.js atau kotak console. Sekarang saatnya menyambungkan logika tersebut ke halaman HTML Toko Karsa yang sudah rapi di Fase 02–04. Caranya adalah menuliskan tag `<script defer src="./kasir.js"></script>` di dalam bagian `<head>` file HTML.',
        'Atribut `defer` sangat penting bagi pemula. Browser membaca file HTML dari atas ke bawah. Jika kamu menulis `<script src="./kasir.js"></script>` tanpa `defer` di dalam `<head>`, file JS akan langsung dijalankan saat bagian `<body>` belum selesai dibaca—akibatnya pencarian elemen seperti judul atau tombol menghasilkan `null`. Dengan `defer`, browser mengunduh JS paralel di latar belakang lalu baru menjalankannya tepat setelah seluruh struktur HTML siap.',
        'Begitu HTML selesai dibaca, browser mengubah setiap tag (`<header>`, `<h1>`, `<section>`, `<button>`) menjadi pohon objek hidup di memori yang disebut **DOM (Document Object Model)**. Di dalam JavaScript, pintu utama untuk menjelajahi pohon itu adalah objek `document`. Gunakan `document.querySelector("#judul-toko")` untuk mengambil **satu** elemen pertama yang cocok dengan selektor CSS (atau `null` bila tidak ketemu), dan `document.querySelectorAll(".kartu-produk")` untuk mengambil **semua** elemen yang cocok dalam bentuk daftar mirip array (`NodeList`). Untuk membaca isi teks polos di dalam elemen yang sudah terpilih, gunakan properti `.textContent` (akan dibahas lebih lengkap di sub-modul 07.2).',
        'Coba sendiri: buka `index.html` Toko Karsa di browser lalu tekan `F12` ke tab `Console`. Ketik `document.querySelector("h1")` dan `document.querySelectorAll(".kartu-produk").length` untuk melihat langsung elemen HTML hidup yang berhasil ditangkap JavaScript.',
      ],
      analogy:
        'Bayangkan file HTML seperti cetak biru rumah, sedangkan DOM adalah rumah sungguhan yang sudah berdiri dan bisa diketuk pintunya oleh tukang (JavaScript). `defer` adalah aturan agar tukang baru masuk bekerja setelah seluruh dinding selesai dibangun.',
      bullets: [
        'Letakkan `<script defer src="./kasir.js"></script>` di dalam `<head>` agar seluruh elemen HTML siap saat JS mulai berjalan.',
        'Gunakan `document.querySelector(selektor)` untuk mengambil 1 elemen pertama; selalu ingat hasilnya bisa `null` jika selektor salah ketik.',
        'Gunakan `document.querySelectorAll(selektor)` untuk mengambil seluruh elemen yang cocok; hasilnya bisa dihitung dengan `.length` dan ditelusuri dengan `.forEach(...)`.',
        'Biasakan memeriksa `if (!elemen)` sebelum membaca properti elemen agar program tidak langsung berhenti karena `TypeError`.',
      ],
      table: {
        caption: 'Perbandingan Metode Pemilihan Elemen DOM Dasar',
        headers: ['Metode / Atribut', 'Hasil yang Dikembalikan', 'Kapan Dipakai'],
        rows: [
          [
            '<script defer src="./kasir.js">',
            'Menunda eksekusi JS sampai HTML selesai di-parse',
            'Cara standar menghubungkan file JS eksternal di <head>',
          ],
          [
            'document.querySelector("#id")',
            '1 elemen pertama yang cocok, atau null',
            'Mengambil elemen unik seperti #judul-toko atau #total-belanja',
          ],
          [
            'document.querySelector(".kelas")',
            '1 elemen pertama saja (bukan semua)',
            'Saat kamu yakin hanya butuh satu kartu atau satu pesan pertama',
          ],
          [
            'document.querySelectorAll(".kelas")',
            'NodeList (daftar semua elemen yang cocok)',
            'Saat ingin menghitung jumlah atau memproses seluruh kartu produk',
          ],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Mengambil Elemen DOM di Halaman Kasir',
        language: 'javascript',
        caption:
          'Selektor di dalam querySelector memakai aturan CSS yang persis sama dengan Fase 03 (# untuk id, . untuk class).',
        lines: [
          {
            code: 'const judulEl = document.querySelector("#judul-toko");',
            syntaxFocus: 'document.querySelector dengan selektor ID (#)',
            explanation:
              'Mencari satu elemen yang memiliki atribut id="judul-toko" di pohon DOM dan menyimpannya ke variabel judulEl.',
            whyUsed:
              'Menyimpan referensi elemen ke variabel membuat kode lebih rapi dan tidak perlu mencari ulang ke DOM.',
          },
          {
            code: 'const kartuList = document.querySelectorAll(".kartu-produk");',
            syntaxFocus: 'document.querySelectorAll dengan selektor class (.)',
            explanation:
              'Mengambil semua elemen berkelas kartu-produk dalam bentuk daftar NodeList.',
            whyUsed:
              'Dibutuhkan ketika kita ingin menghitung atau menelusuri banyak kartu sekaligus.',
          },
          {
            code: 'if (!judulEl) {',
            syntaxFocus: 'Guard null sebelum memakai elemen',
            explanation:
              'Mengecek apakah judulEl bernilai null (misalnya karena salah ketik ID atau skrip dijalankan di halaman yang berbeda).',
            whyUsed:
              'Mencegah error "Cannot read properties of null" yang menghentikan seluruh skrip.',
          },
          {
            code: '  console.log("Elemen #judul-toko tidak ditemukan.");',
            syntaxFocus: 'Pesan diagnosis yang jelas',
            explanation:
              'Memberi tahu penyebab masalah secara manusiawi bila elemen target tidak ada di halaman.',
            whyUsed:
              'Jauh lebih mudah dilacak daripada membiarkan error merah muncul tiba-tiba.',
          },
          {
            code: '} else {',
            syntaxFocus: 'Jalur aman saat elemen ditemukan',
            explanation:
              'Kode di dalam blok else hanya berjalan jika judulEl benar-benar ada.',
            whyUsed:
              'Menjamin baris berikutnya aman membaca properti milik judulEl.',
          },
          {
            code: '  console.log(`Judul: ${judulEl.textContent}`);',
            syntaxFocus: 'Membaca isi teks elemen DOM',
            explanation:
              'Membaca teks yang tertulis di dalam tag judul lalu menampilkannya ke console.',
            whyUsed:
              'Membuktikan bahwa JavaScript sudah terhubung ke elemen HTML yang benar.',
          },
          {
            code: '  console.log(`Jumlah kartu produk: ${kartuList.length}`);',
            syntaxFocus: 'Properti .length pada NodeList',
            explanation:
              'Menghitung berapa banyak kartu produk yang ditemukan di halaman.',
            whyUsed:
              'Meski bukan array penuh, NodeList tetap punya .length dan .forEach().',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup blok percabangan',
            explanation: 'Mengakhiri pengecekan guard elemen DOM.',
            whyUsed: 'Menjaga alur skrip tetap rapi dan aman.',
          },
        ],
      },
      exercises: [
        {
          id: 'f07-m1-ex1',
          title: 'Pilih Elemen Judul dengan querySelector',
          instruction:
            'Di sandbox ini kita memakai objek simulasi `halaman` yang meniru cara kerja `document`.\nGunakan `halaman.querySelector("#judul-toko")` lalu cetak:\nTag: H1\nTeks: Kasir Toko Karsa',
          difficulty: 1,
          starterCode:
            'const halaman = {\n  elemen: [\n    { id: "judul-toko", tagName: "H1", textContent: "Kasir Toko Karsa" },\n    { id: "sub-judul", tagName: "P", textContent: "Transaksi cepat" },\n  ],\n  querySelector(selektor) {\n    if (!selektor.startsWith("#")) {\n      return null;\n    }\n    const id = selektor.slice(1);\n    return this.elemen.find((el) => el.id === id) || null;\n  },\n};\n\n// TODO: Ambil elemen #judul-toko menggunakan halaman.querySelector\nconst judulEl = null;\n\nconsole.log("Tag:", judulEl ? judulEl.tagName : "-");\nconsole.log("Teks:", judulEl ? judulEl.textContent : "-");\n',
          expectedOutput: ['Tag: H1', 'Teks: Kasir Toko Karsa'],
          hints: [
            'Ganti nilai `null` pada `judulEl` dengan pemanggilan `halaman.querySelector("#judul-toko")`.',
            'Pastikan selektor diawali tanda pagar `#` persis seperti di CSS.',
          ],
          solution:
            'const halaman = {\n  elemen: [\n    { id: "judul-toko", tagName: "H1", textContent: "Kasir Toko Karsa" },\n    { id: "sub-judul", tagName: "P", textContent: "Transaksi cepat" },\n  ],\n  querySelector(selektor) {\n    if (!selektor.startsWith("#")) {\n      return null;\n    }\n    const id = selektor.slice(1);\n    return this.elemen.find((el) => el.id === id) || null;\n  },\n};\n\nconst judulEl = halaman.querySelector("#judul-toko");\n\nconsole.log("Tag:", judulEl ? judulEl.tagName : "-");\nconsole.log("Teks:", judulEl ? judulEl.textContent : "-");',
        },
        {
          id: 'f07-m1-ex2',
          title: 'Hitung & Telusuri Semua Kartu Produk',
          instruction:
            'Gunakan `halaman.querySelectorAll(".kartu-produk")` untuk mengambil semua kartu produk, cetak total jumlahnya, lalu gunakan `.forEach()` untuk mencetak setiap `textContent`. Output harus:\nTotal kartu: 3\n- Kopi Arabika\n- Teh Melati\n- Roti Gandum',
          difficulty: 2,
          starterCode:
            'const halaman = {\n  elemen: [\n    { kelas: "judul", textContent: "Katalog" },\n    { kelas: "kartu-produk", textContent: "Kopi Arabika" },\n    { kelas: "kartu-produk", textContent: "Teh Melati" },\n    { kelas: "kartu-produk", textContent: "Roti Gandum" },\n  ],\n  querySelectorAll(selektor) {\n    if (!selektor.startsWith(".")) {\n      return [];\n    }\n    const kelas = selektor.slice(1);\n    return this.elemen.filter((el) => el.kelas === kelas);\n  },\n};\n\n// TODO: Ambil semua .kartu-produk memakai querySelectorAll\nconst daftarKartu = [];\n\nconsole.log(`Total kartu: ${daftarKartu.length}`);\n// TODO: Cetak setiap kartu dengan awalan "- "\n',
          expectedOutput: [
            'Total kartu: 3',
            '- Kopi Arabika',
            '- Teh Melati',
            '- Roti Gandum',
          ],
          hints: [
            'Isi `daftarKartu` dengan `halaman.querySelectorAll(".kartu-produk")`.',
            'Gunakan `daftarKartu.forEach((kartu) => { console.log(`- ${kartu.textContent}`); });`.',
          ],
          solution:
            'const halaman = {\n  elemen: [\n    { kelas: "judul", textContent: "Katalog" },\n    { kelas: "kartu-produk", textContent: "Kopi Arabika" },\n    { kelas: "kartu-produk", textContent: "Teh Melati" },\n    { kelas: "kartu-produk", textContent: "Roti Gandum" },\n  ],\n  querySelectorAll(selektor) {\n    if (!selektor.startsWith(".")) {\n      return [];\n    }\n    const kelas = selektor.slice(1);\n    return this.elemen.filter((el) => el.kelas === kelas);\n  },\n};\n\nconst daftarKartu = halaman.querySelectorAll(".kartu-produk");\n\nconsole.log(`Total kartu: ${daftarKartu.length}`);\ndaftarKartu.forEach((kartu) => {\n  console.log(`- ${kartu.textContent}`);\n});',
        },
        {
          id: 'f07-m1-ex3',
          title: 'Guard Aman Saat Elemen Tidak Ditemukan (null)',
          instruction:
            'Lengkapi fungsi `bacaTeksAman(halaman, selektor)` agar memanggil `halaman.querySelector(selektor)`. Jika hasilnya `null`, kembalikan `"Elemen tidak ditemukan"`. Jika ada, kembalikan `el.textContent`. Output harus:\nTotal: Rp 45000\nElemen tidak ditemukan',
          difficulty: 2,
          starterCode:
            'const halaman = {\n  elemen: [\n    { id: "total-belanja", textContent: "Total: Rp 45000" },\n  ],\n  querySelector(selektor) {\n    if (!selektor.startsWith("#")) {\n      return null;\n    }\n    const id = selektor.slice(1);\n    return this.elemen.find((el) => el.id === id) || null;\n  },\n};\n\nfunction bacaTeksAman(dok, selektor) {\n  // TODO: Ambil elemen lalu cek apakah null sebelum membaca .textContent\n  return "";\n}\n\nconsole.log(bacaTeksAman(halaman, "#total-belanja"));\nconsole.log(bacaTeksAman(halaman, "#elemen-salah-ketik"));\n',
          expectedOutput: ['Total: Rp 45000', 'Elemen tidak ditemukan'],
          hints: [
            'Simpan hasil `const el = dok.querySelector(selektor);`.',
            'Tulis `if (!el) { return "Elemen tidak ditemukan"; }` lalu `return el.textContent;`.',
          ],
          solution:
            'const halaman = {\n  elemen: [\n    { id: "total-belanja", textContent: "Total: Rp 45000" },\n  ],\n  querySelector(selektor) {\n    if (!selektor.startsWith("#")) {\n      return null;\n    }\n    const id = selektor.slice(1);\n    return this.elemen.find((el) => el.id === id) || null;\n  },\n};\n\nfunction bacaTeksAman(dok, selektor) {\n  const el = dok.querySelector(selektor);\n  if (!el) {\n    return "Elemen tidak ditemukan";\n  }\n  return el.textContent;\n}\n\nconsole.log(bacaTeksAman(halaman, "#total-belanja"));\nconsole.log(bacaTeksAman(halaman, "#elemen-salah-ketik"));',
        },
      ],
      pitfalls: [
        {
          title: 'Menaruh <script> di <head> tanpa atribut defer',
          mistake:
            'Menulis <script src="./kasir.js"></script> di <head> lalu bingung mengapa document.querySelector("#judul-toko") selalu menghasilkan null.',
          industryFix:
            'Selalu tambahkan atribut defer (<script defer src="./kasir.js"></script>) agar file JS baru dieksekusi setelah HTML selesai dibaca.',
        },
        {
          title: 'Lupa tanda # atau . pada selektor querySelector',
          mistake:
            'Menulis document.querySelector("judul-toko") padahal maksudnya ID #judul-toko, sehingga browser mencari tag <judul-toko> yang tidak ada.',
          industryFix:
            'Pakai awalan # untuk id, titik (.) untuk class, dan tanpa awalan khusus untuk nama tag HTML.',
        },
      ],
    },
    {
      id: 'f07-m2',
      code: '07.2',
      title: 'Mengubah Halaman (textContent, Atribut, classList & style)',
      summary:
        'Setelah sub-modul ini kamu bisa mengubah isi teks elemen secara aman dengan textContent, membaca/mengubah atribut serta dataset, mengatur kelas CSS memakai classList, dan mengubah gaya inline dengan style.',
      estimatedMinutes: 150,
      architectureBlueprint: {
        whatWeBuild:
          'Panel status stok dan tombol beli Toko Karsa yang teks, warna, atribut disabled, serta kode data-sku-nya bisa diubah dinamis lewat JavaScript.',
        whyArchitecturally:
          'Memisahkan tampilan ke dalam kelas CSS dan cukup menyalakan atau mematikan kelas itu lewat classList membuat gaya tetap konsisten dan mudah dirawat dibandingkan menumpuk banyak properti style inline.',
        componentsNeeded: [
          {
            component: 'elemen.textContent',
            purpose:
              'Mengganti teks polos di dalam elemen tanpa risiko teks tersebut ditafsirkan sebagai tag HTML.',
          },
          {
            component: 'classList (add / remove / toggle / contains)',
            purpose:
              'Menghidupkan atau mematikan kelas CSS (misalnya .stok-habis atau .aktif) secara rapi.',
          },
          {
            component: 'setAttribute / removeAttribute & dataset',
            purpose:
              'Mengontrol atribut HTML seperti disabled serta membaca data kustom seperti data-sku="KPI-01".',
          },
        ],
      },
      paragraphs: [
        'Setelah berhasil memegang referensi sebuah elemen DOM, langkah berikutnya adalah mengubah tampilannya. Untuk mengganti tulisan di dalam elemen (misalnya memperbarui label harga atau status stok), gunakan properti `textContent`. Properti ini cepat, mudah dibaca, dan aman karena browser memperlakukan isinya murni sebagai teks biasa.',
        'Untuk mengubah **tampilan visual** (warna, latar belakang, batas, atau status aktif), biasakan mengatur **kelas CSS** lewat `elemen.classList`. Kamu bisa memakai `classList.add("aktif")`, `classList.remove("aktif")`, `classList.toggle("terpilih")` (menyalakan jika belum ada, mematikan jika sudah ada), serta `classList.contains("aktif")` untuk mengecek statusnya. Properti `elemen.style.color` memang bisa dipakai untuk perubahan kecil yang dinamis, tetapi jangan mengganti 10 properti CSS satu per satu di JS bila cukup diwakili oleh satu kelas CSS.',
        'Elemen HTML juga membawa **atribut**, misalnya `disabled` pada tombol atau `src`/`alt` pada gambar. Kamu bisa mengelolanya memakai `getAttribute(nama)`, `setAttribute(nama, nilai)`, dan `removeAttribute(nama)`. Khusus untuk atribut data buatan sendiri yang diawali `data-` (seperti `<button data-sku="KPI-01">`), JavaScript menyediakan pintasan rapi bernama `elemen.dataset.sku`.',
        'Coba sendiri: buka `kasir.html` Toko Karsa di browser, masuk ke tab `Console` di DevTools, pilih satu tombol lalu jalankan `btn.classList.toggle("aktif")` atau ubah `judul.textContent = "Toko Karsa Live"` dan lihat halaman langsung berubah seketika.',
      ],
      analogy:
        'Anggap `classList` seperti mengganti seragam lengkap karyawan (kelas `.mode-promo` atau `.stok-habis`), sedangkan `style` inline seperti mengecat satu kancing saja. Mengganti seragam jauh lebih cepat dan rapi.',
      bullets: [
        'Gunakan `textContent` untuk membaca atau mengganti teks biasa di dalam elemen.',
        'Utamakan `classList.add`, `remove`, `toggle`, dan `contains` untuk mengubah tampilan visual.',
        'Gunakan `style` inline (format camelCase, misalnya `backgroundColor`) hanya untuk nilai kecil yang memang berubah-ubah.',
        'Gunakan `setAttribute("disabled", "true")` untuk menonaktifkan tombol dan `removeAttribute("disabled")` untuk mengaktifkannya lagi.',
        'Atribut HTML `data-sku="KPI-01"` dibaca di JavaScript lewat `elemen.dataset.sku`.',
      ],
      table: {
        caption: 'Alat Utama untuk Mengubah Elemen DOM',
        headers: ['Properti / Metode', 'Contoh Penggunaan', 'Efek pada Halaman'],
        rows: [
          ['textContent', 'el.textContent = "Rp 45.000"', 'Mengganti isi teks secara aman'],
          ['classList.add / remove', 'el.classList.add("stok-habis")', 'Menambah atau menghapus satu kelas CSS'],
          ['classList.toggle', 'el.classList.toggle("aktif")', 'Membalik status ada/tidaknya kelas CSS'],
          ['setAttribute / removeAttribute', 'btn.setAttribute("disabled", "true")', 'Menambah atau mencabut atribut HTML'],
          ['dataset', 'btn.dataset.sku', 'Membaca nilai atribut kustom data-sku'],
          ['style', 'el.style.color = "#b45309"', 'Mengubah satu properti gaya inline (camelCase)'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Memperbarui Label Stok & Tombol Beli',
        language: 'javascript',
        caption:
          'Satu fungsi kecil perbaruiTampilanStok() menggabungkan textContent, classList, dataset, dan atribut disabled.',
        lines: [
          {
            code: 'const labelStok = document.querySelector("#label-stok");',
            syntaxFocus: 'Referensi elemen teks status',
            explanation: 'Mengambil elemen yang menampilkan tulisan jumlah stok di layar.',
            whyUsed: 'Akan diubah teks dan kelas warnanya sesuai jumlah stok.',
          },
          {
            code: 'const tombolBeli = document.querySelector("#btn-beli");',
            syntaxFocus: 'Referensi elemen tombol aksi',
            explanation: 'Mengambil tombol yang memiliki atribut data-sku="KPI-01".',
            whyUsed: 'Bisa dinonaktifkan bila stok barang sudah 0.',
          },
          {
            code: 'const sku = tombolBeli.dataset.sku;',
            syntaxFocus: 'Membaca atribut data-sku lewat dataset',
            explanation: 'Mengambil string "KPI-01" dari atribut HTML data-sku.',
            whyUsed: 'Cara standar menyimpan identitas barang langsung di elemen HTML.',
          },
          {
            code: 'const stok = 0;',
            syntaxFocus: 'Simulasi kondisi stok habis',
            explanation: 'Menetapkan contoh nilai stok 0 untuk menguji jalur stok habis.',
            whyUsed: 'Memastikan UI bereaksi jujur saat barang tidak tersedia.',
          },
          {
            code: 'if (stok <= 0) {',
            syntaxFocus: 'Percabangan kondisi stok',
            explanation: 'Mengecek apakah barang sudah habis.',
            whyUsed: 'Menentukan tampilan label dan status tombol.',
          },
          {
            code: '  labelStok.textContent = `${sku}: Stok Habis`;',
            syntaxFocus: 'Ubah teks memakai textContent + template literal',
            explanation: 'Mengganti tulisan status menjadi "KPI-01: Stok Habis".',
            whyUsed: 'Aman karena hanya menulis teks polos.',
          },
          {
            code: '  labelStok.classList.add("teks-bahaya");',
            syntaxFocus: 'Tambah kelas CSS dengan classList.add',
            explanation: 'Memasang kelas CSS berwarna merah peringatan dari styles.css.',
            whyUsed: 'Gaya tetap dikelola di CSS, bukan ditumpuk di JS.',
          },
          {
            code: '  tombolBeli.setAttribute("disabled", "true");',
            syntaxFocus: 'Menonaktifkan tombol via setAttribute',
            explanation: 'Memasang atribut HTML disabled agar tombol tidak bisa diklik.',
            whyUsed: 'Mencegah kasir menambahkan barang yang stoknya kosong.',
          },
          {
            code: '} else {',
            syntaxFocus: 'Jalur saat stok masih tersedia',
            explanation: 'Dijalankan ketika stok lebih dari 0.',
            whyUsed: 'Mengembalikan tampilan ke kondisi normal.',
          },
          {
            code: '  labelStok.textContent = `${sku}: Stok ${stok}`;',
            syntaxFocus: 'Perbarui teks jumlah stok',
            explanation: 'Menampilkan angka stok terbaru.',
            whyUsed: 'Memberi informasi akurat kepada kasir.',
          },
          {
            code: '  labelStok.classList.remove("teks-bahaya");',
            syntaxFocus: 'Cabut kelas peringatan',
            explanation: 'Menghapus kelas .teks-bahaya bila stok sudah diisi kembali.',
            whyUsed: 'Mencegah warna merah tertinggal setelah restock.',
          },
          {
            code: '  tombolBeli.removeAttribute("disabled");',
            syntaxFocus: 'Mengaktifkan kembali tombol',
            explanation: 'Mencabut atribut disabled agar tombol bisa diklik lagi.',
            whyUsed: 'Penting karena menulis setAttribute("disabled", "false") tetap membuat tombol nonaktif di HTML!',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup blok percabangan',
            explanation: 'Mengakhiri pembaruan tampilan stok.',
            whyUsed: 'Seluruh perubahan teks, kelas, dan atribut selesai diterapkan.',
          },
        ],
      },
      exercises: [
        {
          id: 'f07-m2-ex1',
          title: 'Ubah textContent dan style.color Status Stok',
          instruction:
            'Ubah `statusEl.textContent` menjadi `"Stok Menipis"` dan `statusEl.style.color` menjadi `"#b45309"`, lalu biarkan dua baris `console.log` mencetak hasilnya. Output harus:\nTeks: Stok Menipis\nWarna: #b45309',
          difficulty: 1,
          starterCode:
            'const statusEl = {\n  textContent: "Stok Aman",\n  style: { color: "#065f46" },\n};\n\n// TODO: Ubah textContent menjadi "Stok Menipis"\n// TODO: Ubah style.color menjadi "#b45309"\n\nconsole.log("Teks:", statusEl.textContent);\nconsole.log("Warna:", statusEl.style.color);\n',
          expectedOutput: ['Teks: Stok Menipis', 'Warna: #b45309'],
          hints: [
            'Tulis `statusEl.textContent = "Stok Menipis";`.',
            'Tulis `statusEl.style.color = "#b45309";`.',
          ],
          solution:
            'const statusEl = {\n  textContent: "Stok Aman",\n  style: { color: "#065f46" },\n};\n\nstatusEl.textContent = "Stok Menipis";\nstatusEl.style.color = "#b45309";\n\nconsole.log("Teks:", statusEl.textContent);\nconsole.log("Warna:", statusEl.style.color);',
        },
        {
          id: 'f07-m2-ex2',
          title: 'Kelola Kelas CSS dengan classList',
          instruction:
            'Gunakan method `classList` pada objek `tombolTab`:\n1. Tambahkan kelas `"aktif"` dengan `add`\n2. Hapus kelas `"nonaktif"` dengan `remove`\n3. Panggil `toggle("sorot")`\nOutput harus:\nKelas: tab, aktif, sorot\nAktif? true',
          difficulty: 2,
          starterCode:
            'function buatClassList(awal) {\n  const daftar = awal.slice();\n  return {\n    add(nama) {\n      if (!daftar.includes(nama)) daftar.push(nama);\n    },\n    remove(nama) {\n      const idx = daftar.indexOf(nama);\n      if (idx >= 0) daftar.splice(idx, 1);\n    },\n    toggle(nama) {\n      if (daftar.includes(nama)) this.remove(nama);\n      else this.add(nama);\n    },\n    contains(nama) {\n      return daftar.includes(nama);\n    },\n    keTeks() {\n      return daftar.join(", ");\n    },\n  };\n}\n\nconst tombolTab = { classList: buatClassList(["tab", "nonaktif"]) };\n\n// TODO: add("aktif"), remove("nonaktif"), dan toggle("sorot")\n\nconsole.log("Kelas:", tombolTab.classList.keTeks());\nconsole.log("Aktif?", tombolTab.classList.contains("aktif"));\n',
          expectedOutput: ['Kelas: tab, aktif, sorot', 'Aktif? true'],
          hints: [
            'Panggil `tombolTab.classList.add("aktif");` dan `tombolTab.classList.remove("nonaktif");`.',
            'Tambahkan `tombolTab.classList.toggle("sorot");`.',
          ],
          solution:
            'function buatClassList(awal) {\n  const daftar = awal.slice();\n  return {\n    add(nama) {\n      if (!daftar.includes(nama)) daftar.push(nama);\n    },\n    remove(nama) {\n      const idx = daftar.indexOf(nama);\n      if (idx >= 0) daftar.splice(idx, 1);\n    },\n    toggle(nama) {\n      if (daftar.includes(nama)) this.remove(nama);\n      else this.add(nama);\n    },\n    contains(nama) {\n      return daftar.includes(nama);\n    },\n    keTeks() {\n      return daftar.join(", ");\n    },\n  };\n}\n\nconst tombolTab = { classList: buatClassList(["tab", "nonaktif"]) };\n\ntombolTab.classList.add("aktif");\ntombolTab.classList.remove("nonaktif");\ntombolTab.classList.toggle("sorot");\n\nconsole.log("Kelas:", tombolTab.classList.keTeks());\nconsole.log("Aktif?", tombolTab.classList.contains("aktif"));',
        },
        {
          id: 'f07-m2-ex3',
          title: 'Atur Atribut disabled & Baca dataset.sku',
          instruction:
            'Lengkapi fungsi `sinkronTombol(tombol, stok)`:\n- Bila `stok <= 0`, panggil `tombol.setAttribute("disabled", "true")` dan kembalikan `"<sku>: NONAKTIF"`.\n- Bila `stok > 0`, panggil `tombol.removeAttribute("disabled")` dan kembalikan `"<sku>: AKTIF"`.\nOutput harus:\nKPI-01: NONAKTIF (disabled=true)\nTEH-01: AKTIF (disabled=false)',
          difficulty: 3,
          starterCode:
            'function buatTombol(sku, terkunci) {\n  return {\n    dataset: { sku: sku },\n    atribut: terkunci ? { disabled: "true" } : {},\n    setAttribute(nama, nilai) {\n      this.atribut[nama] = nilai;\n    },\n    removeAttribute(nama) {\n      delete this.atribut[nama];\n    },\n    hasAttribute(nama) {\n      return nama in this.atribut;\n    },\n  };\n}\n\nfunction sinkronTombol(tombol, stok) {\n  // TODO: Baca tombol.dataset.sku, atur atribut disabled, dan kembalikan teks status\n  return "";\n}\n\nconst btnKopi = buatTombol("KPI-01", false);\nconst btnTeh = buatTombol("TEH-01", true);\n\nconst hasilKopi = sinkronTombol(btnKopi, 0);\nconst hasilTeh = sinkronTombol(btnTeh, 8);\n\nconsole.log(`${hasilKopi} (disabled=${btnKopi.hasAttribute("disabled")})`);\nconsole.log(`${hasilTeh} (disabled=${btnTeh.hasAttribute("disabled")})`);\n',
          expectedOutput: [
            'KPI-01: NONAKTIF (disabled=true)',
            'TEH-01: AKTIF (disabled=false)',
          ],
          hints: [
            'Ambil `const sku = tombol.dataset.sku;` terlebih dahulu.',
            'Jika `stok <= 0`, panggil `tombol.setAttribute("disabled", "true")` dan `return `${sku}: NONAKTIF``.',
            'Selainnya panggil `tombol.removeAttribute("disabled")` dan `return `${sku}: AKTIF``.',
          ],
          solution:
            'function buatTombol(sku, terkunci) {\n  return {\n    dataset: { sku: sku },\n    atribut: terkunci ? { disabled: "true" } : {},\n    setAttribute(nama, nilai) {\n      this.atribut[nama] = nilai;\n    },\n    removeAttribute(nama) {\n      delete this.atribut[nama];\n    },\n    hasAttribute(nama) {\n      return nama in this.atribut;\n    },\n  };\n}\n\nfunction sinkronTombol(tombol, stok) {\n  const sku = tombol.dataset.sku;\n  if (stok <= 0) {\n    tombol.setAttribute("disabled", "true");\n    return `${sku}: NONAKTIF`;\n  }\n  tombol.removeAttribute("disabled");\n  return `${sku}: AKTIF`;\n}\n\nconst btnKopi = buatTombol("KPI-01", false);\nconst btnTeh = buatTombol("TEH-01", true);\n\nconst hasilKopi = sinkronTombol(btnKopi, 0);\nconst hasilTeh = sinkronTombol(btnTeh, 8);\n\nconsole.log(`${hasilKopi} (disabled=${btnKopi.hasAttribute("disabled")})`);\nconsole.log(`${hasilTeh} (disabled=${btnTeh.hasAttribute("disabled")})`);',
        },
      ],
      pitfalls: [
        {
          title: 'Menulis setAttribute("disabled", "false") untuk mengaktifkan tombol',
          mistake:
            'Mengira nilai "false" akan menghidupkan tombol kembali, padahal di HTML keberadaan atribut disabled saja sudah membuat tombol tetap terkunci.',
          industryFix:
            'Selalu gunakan tombol.removeAttribute("disabled") untuk mengaktifkan kembali tombol.',
        },
        {
          title: 'Memakai nama CSS bertanda hubung pada properti style',
          mistake:
            'Menulis elemen.style.background-color = "#fff" yang justru dianggap operasi pengurangan dan menimbulkan error.',
          industryFix:
            'Di JavaScript gunakan camelCase (elemen.style.backgroundColor), atau lebih baik lagi pindahkan gayanya ke kelas CSS lalu panggil classList.',
        },
      ],
    },
    {
      id: 'f07-m3',
      code: '07.3',
      title: 'Membuat & Menghapus Elemen (createElement, append, remove & Render List)',
      summary:
        'Setelah sub-modul ini kamu bisa membuat elemen DOM baru dari data array memakai createElement dan append, menghapus elemen dengan remove, serta merender ulang daftar tanpa duplikasi.',
      estimatedMinutes: 160,
      architectureBlueprint: {
        whatWeBuild:
          'Fungsi renderKeranjang(keranjang) yang membangun baris daftar barang Toko Karsa secara dinamis dari array of objects.',
        whyArchitecturally:
          'Satu sumber kebenaran selalu berasal dari array data JavaScript. Setiap kali isi array berubah, kita cukup mengosongkan kontainer DOM lalu merender ulang daftarnya agar tampilan tidak pernah berbeda dari datanya.',
        componentsNeeded: [
          {
            component: 'document.createElement() + append()',
            purpose:
              'Menciptakan node HTML baru secara aman dan menempelkannya ke dalam elemen induk.',
          },
          {
            component: 'elemen.textContent = "" & elemen.remove()',
            purpose:
              'Membersihkan isi daftar sebelum render ulang (anti duplikasi) atau mencabut elemen tertentu.',
          },
        ],
      },
      paragraphs: [
        'Pada toko nyata, daftar barang di keranjang tidak mungkin ditulis mati satu per satu di file HTML—karena kita tidak tahu barang apa saja yang akan dibeli pelanggan. Solusinya adalah membuat elemen HTML langsung dari JavaScript mengikuti siklus 3 langkah: **buat** dengan `document.createElement("li")`, **isi** properti teks/kelas/dataset-nya (`li.textContent = ...`), lalu **tempel** ke induknya memakai `daftarEl.append(li)`.',
        'Saat data array keranjang berubah (misalnya ada barang baru masuk atau dihapus), pola paling rapi adalah **merender ulang dari array**. Pertama kosongkan wadahnya (`daftarEl.textContent = ""`), lalu lakukan perulangan `.forEach()` pada array untuk membuat ulang semua `<li>`. Jika kita lupa mengosongkan wadah di awal, pemanggilan `renderKeranjang()` kedua kali akan menumpuk baris baru di bawah baris lama sehingga barang tampak ganda!',
        'Untuk menghapus satu elemen tertentu tanpa merender ulang seluruh wadah, kamu bisa memanggil `elemen.remove()`. Namun dalam aplikasi kasir, tetap hapus dulu datanya dari array (misalnya memakai `.filter()`) agar data dan tampilan selalu sinkron.',
        'Catatan keamanan penting: kamu mungkin melihat tutorial di internet memakai `innerHTML` untuk menyuntikkan teks berisi tag HTML sekaligus. Hindari memakai `innerHTML` untuk teks yang diketik pengguna (misalnya nama produk atau catatan pembeli), karena jika seseorang mengetik `<script>` atau tag HTML aneh, browser bisa menafsirkannya sebagai markup. `createElement()` + `textContent` jauh lebih aman. Coba sendiri: buat satu `<li>` baru di tab `Console` DevTools lalu tempel ke `<ul>` yang ada di halaman.',
      ],
      analogy:
        'Bayangkan papan tulis struk kasir. Setiap kali pesanan bertambah atau batal, jauh lebih aman menghapus papan dulu (`textContent = ""`) lalu menulis ulang dari nota utama (array data) daripada mencoret-coret di baris lama.',
      bullets: [
        'Siklus wajib 3 langkah: `createElement(tag)` → isi `textContent`/class/dataset → `induk.append(anak)`.',
        'Kosongkan wadah (`daftarEl.textContent = ""`) sebelum melakukan `.forEach()` render ulang agar item tidak ganda.',
        'Gunakan `elemen.remove()` untuk menghapus satu elemen DOM dari halaman.',
        'Utamakan `createElement` + `textContent` dibanding `innerHTML` saat menampilkan data dinamis agar aman dari sisipan tag HTML.',
      ],
      table: {
        caption: 'Operasi Membuat, Menempel, dan Menghapus Elemen DOM',
        headers: ['Perintah', 'Fungsi Utama', 'Catatan Pemula'],
        rows: [
          ['document.createElement("li")', 'Membuat elemen <li> baru di memori', 'Belum tampil di layar sebelum di-append'],
          ['daftarEl.append(li)', 'Menempelkan elemen ke akhir isi daftarEl', 'Bisa menempel satu atau beberapa elemen sekaligus'],
          ['daftarEl.textContent = ""', 'Mengosongkan seluruh anak elemen di daftarEl', 'Wajib dipanggil di awal fungsi render ulang'],
          ['li.remove()', 'Menghapus elemen li dari halaman', 'Jangan lupa perbarui array datanya juga'],
          ['textContent vs innerHTML', 'textContent = teks aman, innerHTML = parsing HTML', 'Hindari innerHTML untuk teks input pengguna'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Merender Daftar Keranjang dari Array',
        language: 'javascript',
        caption:
          'Pola ini menjadi dasar cara kerja daftar dinamis di seluruh web modern.',
        lines: [
          {
            code: 'function renderKeranjang(keranjang, daftarEl) {',
            syntaxFocus: 'Fungsi render berbasis array data',
            explanation:
              'Menerima array keranjang dan elemen <ul> tujuan sebagai parameter.',
            whyUsed:
              'Tampilan layar selalu diturunkan langsung dari isi array terbaru.',
          },
          {
            code: '  daftarEl.textContent = "";',
            syntaxFocus: 'Kosongkan wadah sebelum render ulang',
            explanation:
              'Menghapus semua baris <li> lama di dalam daftarEl.',
            whyUsed:
              'Mencegah baris barang tampil ganda saat fungsi dipanggil berulang.',
          },
          {
            code: '  if (keranjang.length === 0) {',
            syntaxFocus: 'Kondisi daftar kosong',
            explanation:
              'Mengecek apakah pelanggan belum memilih barang apa pun.',
            whyUsed:
              'Memberi umpan balik ramah daripada menampilkan kotak kosong membingungkan.',
          },
          {
            code: '    const kosong = document.createElement("li");',
            syntaxFocus: 'Buat elemen penanda kosong',
            explanation: 'Membuat satu tag <li> baru untuk pesan status kosong.',
            whyUsed: 'Tetap valid secara struktur HTML di dalam <ul>.',
          },
          {
            code: '    kosong.textContent = "Keranjang masih kosong.";',
            syntaxFocus: 'Isi teks aman via textContent',
            explanation: 'Mengisi kalimat pemberitahuan polos.',
            whyUsed: 'Jelas untuk kasir dan aman dari tag HTML tak diinginkan.',
          },
          {
            code: '    daftarEl.append(kosong);',
            syntaxFocus: 'Tempel elemen ke induk',
            explanation: 'Memasukkan <li> kosong tersebut ke dalam daftarEl.',
            whyUsed: 'Tanpa append(), elemen hanya ada di memori dan tidak muncul di layar.',
          },
          {
            code: '    return;',
            syntaxFocus: 'Early return',
            explanation: 'Langsung menghentikan fungsi karena tidak ada item untuk di-loop.',
            whyUsed: 'Menghindari nesting if/else yang dalam.',
          },
          {
            code: '  }',
            syntaxFocus: 'Penutup blok keranjang kosong',
            explanation: 'Baris di bawahnya pasti berjalan untuk keranjang yang berisi barang.',
            whyUsed: 'Alur fungsi menjadi bersih dan lurus.',
          },
          {
            code: '  keranjang.forEach((item) => {',
            syntaxFocus: 'Iterasi seluruh barang keranjang',
            explanation: 'Mengunjungi setiap object item satu per satu.',
            whyUsed: 'Satu object di array menjadi satu baris <li> di layar.',
          },
          {
            code: '    const li = document.createElement("li");',
            syntaxFocus: 'Buat <li> per item',
            explanation: 'Menciptakan elemen baru di setiap putaran loop.',
            whyUsed: 'Jika dibuat di luar loop, hanya satu <li> yang berpindah-pindah.',
          },
          {
            code: '    li.textContent = `${item.nama} x${item.qty}`;',
            syntaxFocus: 'Format teks item',
            explanation: 'Menuliskan nama barang dan jumlahnya dengan aman.',
            whyUsed: 'Mudah dibaca oleh kasir.',
          },
          {
            code: '    daftarEl.append(li);',
            syntaxFocus: 'Tempel baris ke daftar',
            explanation: 'Menambahkan elemen <li> ke akhir daftarEl.',
            whyUsed: 'Menyelesaikan siklus buat → isi → tempel.',
          },
          {
            code: '  });',
            syntaxFocus: 'Penutup forEach',
            explanation: 'Seluruh item selesai dirender.',
            whyUsed: 'Menutup loop pembuatan elemen.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup fungsi renderKeranjang',
            explanation: 'Fungsi siap dipanggil setiap kali keranjang berubah.',
            whyUsed: 'Satu fungsi untuk menjaga UI tetap sinkron.',
          },
        ],
      },
      exercises: [
        {
          id: 'f07-m3-ex1',
          title: 'Render Array Produk ke Elemen Daftar',
          instruction:
            'Di sandbox ini, `dokumen` meniru `document` (punya `createElement`) dan `daftarEl` meniru `<ul>` (punya `append`).\nGunakan `forEach` pada `produk` untuk membuat elemen `li` lewat `dokumen.createElement("li")`, isi `li.textContent` dengan nama produk, lalu tempel memakai `daftarEl.append(li)`. Output harus:\nJumlah li: 3\n<li>Kopi Arabika</li>\n<li>Teh Melati</li>\n<li>Roti Gandum</li>',
          difficulty: 1,
          starterCode:
            'const dokumen = {\n  createElement(tag) {\n    return { tag: tag, textContent: "" };\n  },\n};\n\nconst daftarEl = {\n  anak: [],\n  append(el) {\n    this.anak.push(el);\n  },\n};\n\nconst produk = ["Kopi Arabika", "Teh Melati", "Roti Gandum"];\n\n// TODO: Buat <li> memakai dokumen.createElement("li") lalu append ke daftarEl\n\nconsole.log(`Jumlah li: ${daftarEl.anak.length}`);\ndaftarEl.anak.forEach((el) => {\n  console.log(`<${el.tag}>${el.textContent}</${el.tag}>`);\n});\n',
          expectedOutput: [
            'Jumlah li: 3',
            '<li>Kopi Arabika</li>',
            '<li>Teh Melati</li>',
            '<li>Roti Gandum</li>',
          ],
          hints: [
            'Di dalam `produk.forEach((nama) => { ... })`, panggil `const li = dokumen.createElement("li");`.',
            'Isi `li.textContent = nama;` lalu panggil `daftarEl.append(li);`.',
          ],
          solution:
            'const dokumen = {\n  createElement(tag) {\n    return { tag: tag, textContent: "" };\n  },\n};\n\nconst daftarEl = {\n  anak: [],\n  append(el) {\n    this.anak.push(el);\n  },\n};\n\nconst produk = ["Kopi Arabika", "Teh Melati", "Roti Gandum"];\n\nproduk.forEach((nama) => {\n  const li = dokumen.createElement("li");\n  li.textContent = nama;\n  daftarEl.append(li);\n});\n\nconsole.log(`Jumlah li: ${daftarEl.anak.length}`);\ndaftarEl.anak.forEach((el) => {\n  console.log(`<${el.tag}>${el.textContent}</${el.tag}>`);\n});',
        },
        {
          id: 'f07-m3-ex2',
          title: 'Cegah Duplikasi Saat Render Ulang',
          instruction:
            'Di sandbox ini, `dokumen` meniru `document` (`createElement`) dan `daftarEl` meniru `<ul>` (`append` serta setter `textContent = ""`).\nFungsi `renderDaftar(itemList, target)` dipanggil DUA kali. Perbaiki agar wadah dikosongkan dulu memakai `target.textContent = "";` sehingga item tidak berlipat ganda! Output harus:\nTotal baris: 2\nKopi x2\nRoti x1',
          difficulty: 2,
          starterCode:
            'const dokumen = {\n  createElement(tag) {\n    return { tag: tag, textContent: "" };\n  },\n};\n\nconst daftarEl = {\n  anak: [],\n  set textContent(nilai) {\n    if (nilai === "") {\n      this.anak = [];\n    }\n  },\n  append(el) {\n    this.anak.push(el);\n  },\n};\n\nfunction renderDaftar(itemList, target) {\n  // TODO: Kosongkan target memakai target.textContent = "" sebelum merender ulang\n  itemList.forEach((item) => {\n    const li = dokumen.createElement("li");\n    li.textContent = `${item.nama} x${item.qty}`;\n    target.append(li);\n  });\n}\n\nconst keranjang = [\n  { nama: "Kopi", qty: 2 },\n  { nama: "Roti", qty: 1 },\n];\n\nrenderDaftar(keranjang, daftarEl);\nrenderDaftar(keranjang, daftarEl);\n\nconsole.log(`Total baris: ${daftarEl.anak.length}`);\ndaftarEl.anak.forEach((el) => {\n  console.log(el.textContent);\n});\n',
          expectedOutput: ['Total baris: 2', 'Kopi x2', 'Roti x1'],
          hints: [
            'Tambahkan satu baris `target.textContent = "";` tepat sebelum `itemList.forEach(...)`.',
          ],
          solution:
            'const dokumen = {\n  createElement(tag) {\n    return { tag: tag, textContent: "" };\n  },\n};\n\nconst daftarEl = {\n  anak: [],\n  set textContent(nilai) {\n    if (nilai === "") {\n      this.anak = [];\n    }\n  },\n  append(el) {\n    this.anak.push(el);\n  },\n};\n\nfunction renderDaftar(itemList, target) {\n  target.textContent = "";\n  itemList.forEach((item) => {\n    const li = dokumen.createElement("li");\n    li.textContent = `${item.nama} x${item.qty}`;\n    target.append(li);\n  });\n}\n\nconst keranjang = [\n  { nama: "Kopi", qty: 2 },\n  { nama: "Roti", qty: 1 },\n];\n\nrenderDaftar(keranjang, daftarEl);\nrenderDaftar(keranjang, daftarEl);\n\nconsole.log(`Total baris: ${daftarEl.anak.length}`);\ndaftarEl.anak.forEach((el) => {\n  console.log(el.textContent);\n});',
        },
        {
          id: 'f07-m3-ex3',
          title: 'Hapus Item dari Array dan Panggil remove()',
          instruction:
            'Lengkapi fungsi `hapusItemBySku(sku)` agar:\n1. Mencari elemen di `daftarEl.anak` dengan `item.dataset.sku === sku` lalu memanggil `el.remove()`.\n2. Memperbarui array `keranjang` memakai `.filter()` agar data dan DOM tetap sinkron.\nOutput harus:\nDOM tersisa: 2\nData tersisa: 2\nSisa SKU: KPI-01, ROT-01',
          difficulty: 3,
          starterCode:
            'let keranjang = [\n  { sku: "KPI-01", nama: "Kopi" },\n  { sku: "TEH-01", nama: "Teh" },\n  { sku: "ROT-01", nama: "Roti" },\n];\n\nconst daftarEl = {\n  anak: [],\n};\n\nkeranjang.forEach((item) => {\n  const el = {\n    dataset: { sku: item.sku },\n    remove() {\n      daftarEl.anak = daftarEl.anak.filter((baris) => baris.dataset.sku !== item.sku);\n    },\n  };\n  daftarEl.anak.push(el);\n});\n\nfunction hapusItemBySku(sku) {\n  // TODO: Panggil remove() pada elemen DOM yang cocok dan filter array keranjang\n}\n\nhapusItemBySku("TEH-01");\nconsole.log(`DOM tersisa: ${daftarEl.anak.length}`);\nconsole.log(`Data tersisa: ${keranjang.length}`);\nconsole.log(`Sisa SKU: ${keranjang.map((x) => x.sku).join(", ")}`);\n',
          expectedOutput: [
            'DOM tersisa: 2',
            'Data tersisa: 2',
            'Sisa SKU: KPI-01, ROT-01',
          ],
          hints: [
            'Cari elemen DOM memakai `const targetEl = daftarEl.anak.find((el) => el.dataset.sku === sku);`.',
            'Jika ketemu (`if (targetEl)`), panggil `targetEl.remove();`.',
            'Perbarui `keranjang = keranjang.filter((item) => item.sku !== sku);`.',
          ],
          solution:
            'let keranjang = [\n  { sku: "KPI-01", nama: "Kopi" },\n  { sku: "TEH-01", nama: "Teh" },\n  { sku: "ROT-01", nama: "Roti" },\n];\n\nconst daftarEl = {\n  anak: [],\n};\n\nkeranjang.forEach((item) => {\n  const el = {\n    dataset: { sku: item.sku },\n    remove() {\n      daftarEl.anak = daftarEl.anak.filter((baris) => baris.dataset.sku !== item.sku);\n    },\n  };\n  daftarEl.anak.push(el);\n});\n\nfunction hapusItemBySku(sku) {\n  const targetEl = daftarEl.anak.find((el) => el.dataset.sku === sku);\n  if (targetEl) {\n    targetEl.remove();\n  }\n  keranjang = keranjang.filter((item) => item.sku !== sku);\n}\n\nhapusItemBySku("TEH-01");\nconsole.log(`DOM tersisa: ${daftarEl.anak.length}`);\nconsole.log(`Data tersisa: ${keranjang.length}`);\nconsole.log(`Sisa SKU: ${keranjang.map((x) => x.sku).join(", ")}`);',
        },
      ],
      pitfalls: [
        {
          title: 'Lupa memanggil append() setelah createElement()',
          mistake:
            'Sudah membuat const li = document.createElement("li") dan mengisi textContent, tetapi heran elemen tidak pernah muncul di layar.',
          industryFix:
            'Elemen baru hanya hidup di memori sampai ditempelkan ke induk yang sudah ada di halaman dengan induk.append(li).',
        },
        {
          title: 'Menumpuk elemen duplikat saat render ulang',
          mistake:
            'Memanggil fungsi renderDaftar() setiap ada barang baru tanpa mengosongkan kontainer <ul> terlebih dahulu, sehingga 1 barang berubah jadi 1 + 2 + 3 baris.',
          industryFix:
            'Selalu tulis wadah.textContent = "" di baris pertama fungsi render ulang.',
        },
      ],
    },
    {
      id: 'f07-m4',
      code: '07.4',
      title: 'Event Browser (click, input, submit, keydown, preventDefault & Event Delegation)',
      summary:
        'Setelah sub-modul ini kamu bisa menangani interaksi pengguna (click, input, submit, keydown), mencegah reload halaman dengan event.preventDefault(), memahami Event Bubbling, serta memakai Event Delegation untuk tombol dinamis.',
      estimatedMinutes: 180,
      architectureBlueprint: {
        whatWeBuild:
          'Sistem penangkap interaksi kasir Toko Karsa: form scan barcode (submit + preventDefault), pintasan keyboard global F2, dan satu listener Event Delegation pada daftar keranjang dinamis.',
        whyArchitecturally:
          'Menempelkan event listener ke setiap tombol hasil render ulang boros memori dan mudah putus. Event Delegation memanfaatkan rambatan naik (Bubbling) agar satu listener induk mampu menangani seluruh tombol yang lahir kapan saja.',
        componentsNeeded: [
          {
            component: 'event.preventDefault() pada submit',
            purpose:
              'Menghentikan aksi bawaan form HTML yang me-reload seluruh tab dan menghapus variabel keranjang di memori.',
          },
          {
            component: 'Event Delegation (event.target.closest("button"))',
            purpose:
              'Menangkap klik dari tombol +, -, dan Hapus yang baru dibuat dinamis hanya lewat satu listener pada <ul> induk.',
          },
          {
            component: 'window keydown Listener (Tombol F2)',
            purpose:
              'Memindahkan kursor kasir langsung ke kotak scan barcode tanpa menyentuh mouse.',
          },
        ],
      },
      windowsPowerShellNote:
        'Pada sebagian besar laptop Windows, tombol F1–F12 dikunci ke fungsi kecerahan atau volume layar secara bawaan. Jika menekan F2 belum memindahkan kursor ke kotak barcode, tekan kombinasi Fn + F2.',
      paragraphs: [
        'Halaman web menjadi interaktif karena JavaScript mendengarkan sinyal kejadian atau **event** memakai `elemen.addEventListener("namaEvent", fungsiHandler)`. Empat event terpenting di aplikasi kasir adalah `click` (klik/ketukan), `input` (setiap karakter yang diketik pada kotak teks), `submit` (form dikirim atau tombol `Enter` ditekan di dalam form), dan `keydown` (tombol keyboard atau scanner ditekan). Saat event terjadi, browser otomatis mengirim objek `event` yang memuat informasi penting seperti `event.target` (elemen terdalam yang benar-benar diklik), `event.currentTarget` (elemen tempat `addEventListener` dipasang), dan `event.key` (nama tombol keyboard yang ditekan).',
        'Perilaku bawaan browser yang paling sering mengejutkan pemula adalah ketika `<form>` dikirim: secara bawaan browser akan **me-reload seluruh halaman web** dan mengosongkan semua data di memori JavaScript! Oleh karena itu, biasakan menulis **`event.preventDefault()`** di baris pertama setiap handler `submit`. Selain itu, pahami sifat **Event Bubbling**: saat kamu mengklik `<button>` di dalam `<li>` yang berada di dalam `<ul>`, sinyal klik tersebut merambat naik dari tombol ke `<li>`, lalu `<ul>`, hingga `window`. Jika suatu saat kamu memang perlu menahan rambatan naik itu (misalnya tombol "Hapus" di dalam kartu yang seluruh permukaannya bisa diklik), gunakan `event.stopPropagation()`.',
        'Kabar baiknya, sifat Bubbling ini sangat menguntungkan lewat pola **Event Delegation**! Alih-alih memasang listener satu per satu di setiap tombol `+` atau `Hapus` yang terus dibuat ulang oleh `renderKeranjang()`, kita cukup memasang **satu** listener `click` di elemen induk `<ul>`. Di dalamnya kita menulis `const tombol = event.target.closest("button");` untuk memastikan yang diklik memang sebuah tombol (termasuk bila ada elemen di dalam tombol tersebut), lalu membaca `tombol.dataset.aksi` dan `tombol.dataset.sku`.',
        'Di Toko Karsa, pola event ini juga langsung mendukung perangkat kasir nyata: **Barcode Scanner USB** bekerja persis seperti keyboard cepat yang mengetik kode SKU lalu mengirim tombol `Enter` (langsung ditangkap event `submit` pada `<form>`). Sementara pintasan global `window.addEventListener("keydown", ...)` membuat tombol `F2` langsung memfokuskan kursor ke kotak scan. Coba sendiri: tekan `F12` di browser, buka tab `Console`, lalu dengarkan `keydown` dan tekan beberapa tombol untuk melihat nilai `event.key`.',
      ],
      analogy:
        'Bayangkan Event Bubbling seperti melempar batu ke dasar kolam: riaknya merambat naik dari elemen terdalam (`<button>`) ke `<li>`, lalu `<ul>`, hingga permukaan (`window`). Event Delegation artinya cukup menaruh satu penjaga di tepi kolam (`<ul>`) untuk melayani semua tombol di dalamnya.',
      bullets: [
        'Gunakan `addEventListener("click" | "input" | "submit" | "keydown", handler)` untuk merespons interaksi.',
        'Jadikan `event.preventDefault()` baris pertama di setiap handler `submit` agar halaman tidak me-reload.',
        'Manfaatkan Event Delegation: pasang 1 listener di induk (`<ul>`) lalu cari tombolnya dengan `event.target.closest("button")`.',
        'Scanner barcode USB mengetik angka SKU lalu menekan `Enter`, sehingga otomatis memicu event `submit` di dalam `<form>`.',
        'Gunakan `event.stopPropagation()` bila klik pada tombol kecil tidak boleh memicu klik pada kartu pembungkusnya.',
      ],
      table: {
        caption: '4 Event Browser Paling Penting dalam Aplikasi Kasir Web',
        headers: ['Nama Event', 'Kapan Terpicu', 'Properti Penting', 'Kegunaan di Toko Karsa'],
        rows: [
          ['submit (pada <form>)', 'Klik tombol submit atau tekan Enter di input', 'event.preventDefault()', 'Memproses scan SKU / tambah barang tanpa reload'],
          ['keydown (pada window)', 'Tombol keyboard atau scanner ditekan', 'event.key ("F2", "Escape", "Enter")', 'Pintasan cepat fokus kotak barcode'],
          ['input (pada <input>)', 'Isi teks kotak berubah', 'event.target.value', 'Menyaring daftar produk langsung saat mengetik'],
          ['click (pada induk)', 'Klik mouse atau ketukan layar sentuh', 'event.target.closest("button"), dataset', 'Event Delegation tombol +, -, dan Hapus'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Scanner Barcode, Shortcut F2 & Event Delegation',
        language: 'javascript',
        caption:
          'Kode JavaScript murni yang langsung bekerja di browser.',
        lines: [
          {
            code: 'const formScan = document.querySelector("#form-scan");',
            syntaxFocus: 'Referensi form scan barcode',
            explanation: 'Mengambil elemen <form> yang membungkus kotak input SKU.',
            whyUsed: 'Mendeteksi klik tombol submit maupun Enter dari scanner barcode.',
          },
          {
            code: 'const inputSku = document.querySelector("#input-sku");',
            syntaxFocus: 'Referensi input teks SKU',
            explanation: 'Mengambil kotak tempat kasir mengetik atau memindai kode barang.',
            whyUsed: 'Untuk membaca .value, mengosongkannya, dan memanggil .focus().',
          },
          {
            code: 'formScan.addEventListener("submit", (event) => {',
            syntaxFocus: 'Listener event submit',
            explanation: 'Menjalankan fungsi setiap kali form dikirim lewat klik atau tombol Enter.',
            whyUsed: 'Menyatukan input keyboard dan klik tombol dalam satu pintu.',
          },
          {
            code: '  event.preventDefault();',
            syntaxFocus: 'Cegah perilaku reload bawaan',
            explanation: 'Membatalkan refresh penuh halaman HTML saat form dikirim.',
            whyUsed: 'Tanpa baris ini, isi keranjang di memori langsung hilang!',
          },
          {
            code: '  const sku = inputSku.value.trim().toUpperCase();',
            syntaxFocus: 'Rapikan input SKU',
            explanation: 'Membuang spasi berlebih dan menyeragamkan huruf menjadi kapital.',
            whyUsed: 'Menghindari gagal cari akibat spasi tak sengaja atau huruf kecil.',
          },
          {
            code: '  if (sku) { tambahBySku(sku); inputSku.value = ""; }',
            syntaxFocus: 'Proses lalu kosongkan kotak scan',
            explanation: 'Memasukkan barang ke keranjang dan mengosongkan input untuk barang berikutnya.',
            whyUsed: 'Kasir dapat memindai banyak barang beruntun tanpa memakai mouse.',
          },
          {
            code: '});',
            syntaxFocus: 'Penutup listener submit',
            explanation: 'Selesai mendaftarkan handler form scan.',
            whyUsed: 'Lanjut memasang Event Delegation pada daftar keranjang.',
          },
          {
            code: 'daftarKeranjang.addEventListener("click", (event) => {',
            syntaxFocus: 'Event Delegation pada <ul> induk',
            explanation: 'Satu listener saja untuk semua tombol yang dibuat ulang di dalam <ul>.',
            whyUsed: 'Tombol baru otomatis bekerja tanpa perlu dipasang listener ulang.',
          },
          {
            code: '  const tombol = event.target.closest("button");',
            syntaxFocus: 'Cari elemen <button> terdekat ke atas',
            explanation: 'Mengembalikan elemen tombol bila yang diklik adalah tombol atau isinya, atau null jika di luar tombol.',
            whyUsed: 'Lebih aman daripada hanya mengecek event.target.tagName === "BUTTON".',
          },
          {
            code: '  if (!tombol) { return; }',
            syntaxFocus: 'Guard klik di area kosong',
            explanation: 'Mengabaikan klik yang mendarat di teks nama produk, bukan tombol aksi.',
            whyUsed: 'Mencegah error saat membaca tombol.dataset.',
          },
          {
            code: '  ubahKeranjang(tombol.dataset.aksi, tombol.dataset.sku);',
            syntaxFocus: 'Baca aksi dan SKU dari dataset',
            explanation: 'Mengirim jenis tombol ("tambah" / "kurang" / "hapus") dan kode barang ke fungsi logika.',
            whyUsed: 'Memisahkan pembacaan event DOM dari logika perhitungan data.',
          },
          {
            code: '});',
            syntaxFocus: 'Penutup listener Event Delegation',
            explanation: 'Seluruh klik keranjang selesai ditangani satu pintu.',
            whyUsed: 'Ringkas dan hemat memori.',
          },
          {
            code: 'window.addEventListener("keydown", (event) => {',
            syntaxFocus: 'Pintasan keyboard global tingkat window',
            explanation: 'Mendengarkan tombol keyboard di mana pun kursor sedang berada.',
            whyUsed: 'Kasir bisa menekan F2 kapan saja.',
          },
          {
            code: '  if (event.key === "F2") { event.preventDefault(); inputSku.focus(); }',
            syntaxFocus: 'Fokuskan kursor ke kotak scan',
            explanation: 'Memindahkan fokus ketikan langsung ke #input-sku saat tombol F2 ditekan.',
            whyUsed: 'Mempercepat alur transaksi kasir.',
          },
          {
            code: '});',
            syntaxFocus: 'Penutup listener keydown',
            explanation: 'Menyelesaikan pendaftaran shortcut kasir.',
            whyUsed: 'Interaksi kasir lengkap siap dipakai.',
          },
        ],
      },
      exercises: [
        {
          id: 'f07-m4-ex1',
          title: 'Handler Submit Scanner dengan preventDefault()',
          instruction:
            'Lengkapi `tanganiScan(event, inputEl, riwayat)` agar:\n1. Memanggil `event.preventDefault()`.\n2. Membaca `inputEl.value.trim().toUpperCase()`.\n3. Jika hasilnya tidak kosong, dorong ke array `riwayat` dan kosongkan `inputEl.value = ""`.\nOutput harus:\nDicegah reload? true\nRiwayat SKU: KPI-01, TEH-02\nInput akhir: ""',
          difficulty: 1,
          starterCode:
            'const riwayat = [];\nconst inputEl = { value: "  kpi-01  " };\nconst eventSimulasi = {\n  dicegah: false,\n  preventDefault() {\n    this.dicegah = true;\n  },\n};\n\nfunction tanganiScan(event, input, daftar) {\n  // TODO: Panggil event.preventDefault(), rapikan SKU, push ke daftar, kosongkan input.value\n}\n\ntanganiScan(eventSimulasi, inputEl, riwayat);\ninputEl.value = "   ";\ntanganiScan(eventSimulasi, inputEl, riwayat);\ninputEl.value = "teh-02";\ntanganiScan(eventSimulasi, inputEl, riwayat);\n\nconsole.log(`Dicegah reload? ${eventSimulasi.dicegah}`);\nconsole.log(`Riwayat SKU: ${riwayat.join(", ")}`);\nconsole.log(`Input akhir: "${inputEl.value}"`);\n',
          expectedOutput: [
            'Dicegah reload? true',
            'Riwayat SKU: KPI-01, TEH-02',
            'Input akhir: ""',
          ],
          hints: [
            'Baris pertama: `event.preventDefault();`.',
            'Tulis `const sku = input.value.trim().toUpperCase();`.',
            'Jika `sku`, jalankan `daftar.push(sku);` lalu kosongkan `input.value = "";`.',
          ],
          solution:
            'const riwayat = [];\nconst inputEl = { value: "  kpi-01  " };\nconst eventSimulasi = {\n  dicegah: false,\n  preventDefault() {\n    this.dicegah = true;\n  },\n};\n\nfunction tanganiScan(event, input, daftar) {\n  event.preventDefault();\n  const sku = input.value.trim().toUpperCase();\n  if (sku) {\n    daftar.push(sku);\n  }\n  input.value = "";\n}\n\ntanganiScan(eventSimulasi, inputEl, riwayat);\ninputEl.value = "   ";\ntanganiScan(eventSimulasi, inputEl, riwayat);\ninputEl.value = "teh-02";\ntanganiScan(eventSimulasi, inputEl, riwayat);\n\nconsole.log(`Dicegah reload? ${eventSimulasi.dicegah}`);\nconsole.log(`Riwayat SKU: ${riwayat.join(", ")}`);\nconsole.log(`Input akhir: "${inputEl.value}"`);',
        },
        {
          id: 'f07-m4-ex2',
          title: 'Filter Produk Real-Time pada Event input',
          instruction:
            'Lengkapi `saringSaatKetik(event, katalog)` agar membaca `event.target.value.trim().toLowerCase()` dan mengembalikan array nama produk yang mengandung kata kunci tersebut (tanpa peduli huruf besar/kecil). Output harus:\nHasil "KOPI": Kopi Arabika, Kopi Robusta\nHasil "teh": Teh Melati',
          difficulty: 2,
          starterCode:
            'const katalog = [\n  { nama: "Kopi Arabika" },\n  { nama: "Teh Melati" },\n  { nama: "Kopi Robusta" },\n  { nama: "Roti Gandum" },\n];\n\nfunction saringSaatKetik(event, daftar) {\n  // TODO: Ambil kata kunci dari event.target.value, lalu filter & map ke nama\n  return [];\n}\n\nconst hasil1 = saringSaatKetik({ target: { value: "  KOPI " } }, katalog);\nconst hasil2 = saringSaatKetik({ target: { value: "teh" } }, katalog);\n\nconsole.log(`Hasil "KOPI": ${hasil1.join(", ")}`);\nconsole.log(`Hasil "teh": ${hasil2.join(", ")}`);\n',
          expectedOutput: [
            'Hasil "KOPI": Kopi Arabika, Kopi Robusta',
            'Hasil "teh": Teh Melati',
          ],
          hints: [
            'Ambil `const kata = event.target.value.trim().toLowerCase();`.',
            'Gunakan `daftar.filter((p) => p.nama.toLowerCase().includes(kata)).map((p) => p.nama)`.',
          ],
          solution:
            'const katalog = [\n  { nama: "Kopi Arabika" },\n  { nama: "Teh Melati" },\n  { nama: "Kopi Robusta" },\n  { nama: "Roti Gandum" },\n];\n\nfunction saringSaatKetik(event, daftar) {\n  const kata = event.target.value.trim().toLowerCase();\n  return daftar\n    .filter((item) => item.nama.toLowerCase().includes(kata))\n    .map((item) => item.nama);\n}\n\nconst hasil1 = saringSaatKetik({ target: { value: "  KOPI " } }, katalog);\nconst hasil2 = saringSaatKetik({ target: { value: "teh" } }, katalog);\n\nconsole.log(`Hasil "KOPI": ${hasil1.join(", ")}`);\nconsole.log(`Hasil "teh": ${hasil2.join(", ")}`);',
        },
        {
          id: 'f07-m4-ex3',
          title: 'Event Delegation dengan closest() & dataset',
          instruction:
            'Lengkapi `tanganiKlikKeranjang(event)` agar:\n1. Mencari `const tombol = event.target.closest("button");` dan langsung `return` jika `!tombol`.\n2. Bila `tombol.dataset.aksi === "tambah"`, tambahkan 1 ke `qty` item dengan `sku` yang cocok.\n3. Bila `tombol.dataset.aksi === "hapus"`, keluarkan item tersebut dari array `keranjang`.\nOutput harus:\nKPI-01: 3\nTEH-01: dihapus\nTotal jenis: 1',
          difficulty: 3,
          starterCode:
            'let keranjang = [\n  { sku: "KPI-01", qty: 2 },\n  { sku: "TEH-01", qty: 1 },\n];\n\nfunction tanganiKlikKeranjang(event) {\n  // TODO: Gunakan event.target.closest("button") + dataset.aksi + dataset.sku\n}\n\nconst klikAreaKosong = {\n  target: { closest() { return null; } },\n};\nconst klikTambahKopi = {\n  target: { closest(tag) { return tag === "button" ? { dataset: { aksi: "tambah", sku: "KPI-01" } } : null; } },\n};\nconst klikHapusTeh = {\n  target: { closest(tag) { return tag === "button" ? { dataset: { aksi: "hapus", sku: "TEH-01" } } : null; } },\n};\n\ntanganiKlikKeranjang(klikAreaKosong);\ntanganiKlikKeranjang(klikTambahKopi);\ntanganiKlikKeranjang(klikHapusTeh);\n\nconst kopi = keranjang.find((x) => x.sku === "KPI-01");\nconst teh = keranjang.find((x) => x.sku === "TEH-01");\nconsole.log(`KPI-01: ${kopi ? kopi.qty : 0}`);\nconsole.log(`TEH-01: ${teh ? teh.qty : "dihapus"}`);\nconsole.log(`Total jenis: ${keranjang.length}`);\n',
          expectedOutput: ['KPI-01: 3', 'TEH-01: dihapus', 'Total jenis: 1'],
          hints: [
            'Tulis `const tombol = event.target.closest("button"); if (!tombol) { return; }`.',
            'Simpan `const aksi = tombol.dataset.aksi;` dan `const sku = tombol.dataset.sku;`.',
            'Untuk `"tambah"`, cari dengan `.find()` lalu naikkan `qty += 1`. Untuk `"hapus"`, saring dengan `.filter()`.',
          ],
          solution:
            'let keranjang = [\n  { sku: "KPI-01", qty: 2 },\n  { sku: "TEH-01", qty: 1 },\n];\n\nfunction tanganiKlikKeranjang(event) {\n  const tombol = event.target.closest("button");\n  if (!tombol) {\n    return;\n  }\n  const aksi = tombol.dataset.aksi;\n  const sku = tombol.dataset.sku;\n  if (aksi === "tambah") {\n    const item = keranjang.find((x) => x.sku === sku);\n    if (item) {\n      item.qty += 1;\n    }\n  } else if (aksi === "hapus") {\n    keranjang = keranjang.filter((x) => x.sku !== sku);\n  }\n}\n\nconst klikAreaKosong = {\n  target: { closest() { return null; } },\n};\nconst klikTambahKopi = {\n  target: { closest(tag) { return tag === "button" ? { dataset: { aksi: "tambah", sku: "KPI-01" } } : null; } },\n};\nconst klikHapusTeh = {\n  target: { closest(tag) { return tag === "button" ? { dataset: { aksi: "hapus", sku: "TEH-01" } } : null; } },\n};\n\ntanganiKlikKeranjang(klikAreaKosong);\ntanganiKlikKeranjang(klikTambahKopi);\ntanganiKlikKeranjang(klikHapusTeh);\n\nconst kopi = keranjang.find((x) => x.sku === "KPI-01");\nconst teh = keranjang.find((x) => x.sku === "TEH-01");\nconsole.log(`KPI-01: ${kopi ? kopi.qty : 0}`);\nconsole.log(`TEH-01: ${teh ? teh.qty : "dihapus"}`);\nconsole.log(`Total jenis: ${keranjang.length}`);',
        },
      ],
      pitfalls: [
        {
          title: 'Lupa memanggil event.preventDefault() pada submit form',
          mistake:
            'Menulis logika tambah barang di listener submit tetapi lupa event.preventDefault(), sehingga browser langsung me-reload halaman dan keranjang kembali kosong.',
          industryFix:
            'Selalu taruh event.preventDefault() pada baris pertama setiap handler submit form.',
        },
        {
          title: 'Memasang addEventListener langsung ke tombol yang di-render ulang',
          mistake:
            'Memakai querySelectorAll(".btn-hapus").forEach(...) sekali di awal halaman; begitu barang baru ditambahkan ke keranjang, tombol Hapus barang baru tidak bereaksi sama sekali.',
          industryFix:
            'Gunakan Event Delegation: pasang 1 listener click di elemen induk (<ul>) dan periksa event.target.closest("button").',
        },
      ],
    },
    {
      id: 'f07-m5',
      code: '07.5',
      title: 'Form & Validasi Sederhana di Browser',
      summary:
        'Setelah sub-modul ini kamu bisa membaca nilai input form dengan aman (trim dan Number), memvalidasi data wajib/angka/batas, menampilkan pesan error yang ramah di DOM, dan mereset form setelah berhasil.',
      estimatedMinutes: 160,
      architectureBlueprint: {
        whatWeBuild:
          'Penjaga kualitas input pada form tambah produk dan pembayaran tunai Toko Karsa sebelum data masuk ke keranjang atau daftar barang.',
        whyArchitecturally:
          'Setiap isi kotak input selalu datang dalam bentuk string. Validasi di JS melindungi hitungan Rupiah dari bug "10000" + "5000" = "100005000", spasi kosong, maupun angka negatif.',
        componentsNeeded: [
          {
            component: 'trim() + Number() + Number.isNaN()',
            purpose:
              'Membersihkan spasi liar dan memastikan input angka benar-benar bernilai numerik yang valid.',
          },
          {
            component: 'Elemen <p id="pesan-error"> & form.reset()',
            purpose:
              'Memberi tahu letak kesalahan input secara jelas tanpa popup alert() yang mengganggu, lalu membersihkan form saat valid.',
          },
        ],
      },
      paragraphs: [
        'Salah satu kejutan paling klasik di JavaScript browser adalah: **nilai `input.value` SELALU bertipe `string`**, bahkan saat kamu memakai `<input type="number">`. Jika kamu lupa mengubahnya ke angka dengan `Number()`, penjumlahan `"15000" + 5000` malah menghasilkan teks `"150005000"`. Lebih hati-hati lagi, `Number("")` menghasilkan `0` (bukan `NaN`), sedangkan `Number("abc")` menghasilkan `NaN`. Karena itu, selalu rapikan input teks dengan `.trim()`, cek input kosong terlebih dahulu (`teks === ""`), baru konversi dan periksa `Number.isNaN(angka)`.',
        'Di Fase 02 kamu sudah mengenal atribut validasi HTML5 seperti `required` dan `min="0"`. Itu tetap bagus sebagai lapisan bantu cepat, namun pesan bawaan browser sering berbeda-beda tampilannya. Jika kamu ingin menampilkan pesan error kustom yang seragam di elemen `<p id="pesan-error">`, kamu boleh menambahkan atribut `novalidate` pada tag `<form>` lalu memeriksa setiap aturan sendiri di dalam handler `submit`.',
        'Alur validasi yang ramah pengguna selalu mengikuti tiga langkah: (1) kumpulkan pesan kesalahan atau kembalikan pesan pertama yang jelas (misal `"Harga harus lebih dari 0"`), (2) bila ada error, tulis ke `pesanErrorEl.textContent`, tambahkan kelas `.aktif`, dan **jangan** mengosongkan input pengguna agar mereka tidak mengetik ulang dari nol, (3) bila semua valid, hapus pesan error, simpan datanya, lalu panggil `form.reset()`.',
        'Coba sendiri: di `kasir.html` Toko Karsa, tambahkan `novalidate` sementara pada form scan lalu coba tekan Enter saat kotak kosong—pastikan muncul pesan error ramah di bawah form tanpa pop-up `alert()`.',
      ],
      analogy:
        'Anggap validasi form seperti petugas penerima barang di gudang Toko Karsa. Sebelum barang dicatat di buku, petugas memastikan namanya tertulis jelas, jumlahnya berupa angka wajar (bukan minus), lalu menempelkan catatan revisi bila ada yang kurang.',
      bullets: [
        'Ingat: `input.value` **selalu string**, termasuk untuk `<input type="number">`.',
        'Gunakan `.trim()` agar input berisi spasi saja (`"   "`) tetap dianggap kosong.',
        'Cek `teks === ""` sebelum `Number(teks)` karena `Number("")` bernilai `0`.',
        'Tampilkan pesan error di elemen DOM (`pesanErrorEl.textContent`) alih-alih memakai popup `alert()`.',
        'Panggil `form.reset()` hanya setelah seluruh validasi lolos.',
      ],
      table: {
        caption: 'Checklist Validasi Form Sederhana di JavaScript Browser',
        headers: ['Kasus Input Pengguna', 'Masalah Jika Tidak Dicek', 'Cara Validasi yang Benar'],
        rows: [
          ['"   " (spasi saja)', 'Dianggap nama produk valid', 'if (namaInput.value.trim() === "")'],
          ['"15000" (dari input number)', 'Terjadi penggabungan teks saat ditambah', 'const harga = Number(hargaTeks);'],
          ['"" (kosong) dikonversi Number()', 'Berubah diam-diam menjadi angka 0', 'Cek hargaTeks === "" sebelum Number()'],
          ['"abc" dikonversi Number()', 'Menghasilkan NaN di total belanja', 'if (Number.isNaN(harga) || harga <= 0)'],
          ['Stok -5', 'Stok menjadi minus tidak masuk akal', 'if (Number.isNaN(stok) || stok < 0)'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Validasi Form Tambah Produk',
        language: 'javascript',
        caption:
          'Pesan error ditampilkan di DOM tanpa alert() dan form hanya di-reset ketika seluruh data valid.',
        lines: [
          {
            code: 'formProduk.addEventListener("submit", (event) => {',
            syntaxFocus: 'Handler submit form',
            explanation: 'Menangkap pengiriman form tambah produk.',
            whyUsed: 'Semua validasi dijalankan sebelum data diterima.',
          },
          {
            code: '  event.preventDefault();',
            syntaxFocus: 'Cegah reload halaman',
            explanation: 'Menjaga data dan pesan error tetap terlihat di layar.',
            whyUsed: 'Wajib pada setiap form berbasis JavaScript.',
          },
          {
            code: '  const nama = inputNama.value.trim();',
            syntaxFocus: 'Ambil dan bersihkan teks nama',
            explanation: 'Menghapus spasi berlebih di awal dan akhir teks.',
            whyUsed: 'Agar input spasi saja tetap terdeteksi kosong.',
          },
          {
            code: '  const hargaTeks = inputHarga.value.trim();',
            syntaxFocus: 'Simpan versi teks sebelum konversi',
            explanation: 'Menjaga kemampuan membedakan kotak kosong dari angka 0.',
            whyUsed: 'Mencegah jebakan Number("") === 0.',
          },
          {
            code: '  const harga = Number(hargaTeks);',
            syntaxFocus: 'Konversi string ke number',
            explanation: 'Mengubah teks angka menjadi tipe number asli.',
            whyUsed: 'Supaya operasi hitung Rupiah berjalan sebagai matematika.',
          },
          {
            code: '  if (nama === "") {',
            syntaxFocus: 'Aturan 1: nama wajib diisi',
            explanation: 'Menolak bila nama produk kosong.',
            whyUsed: 'Mencegah baris katalog tanpa nama.',
          },
          {
            code: '    pesanError.textContent = "Nama produk wajib diisi.";',
            syntaxFocus: 'Tulis pesan error ke DOM',
            explanation: 'Menampilkan petunjuk ramah di bawah form.',
            whyUsed: 'Lebih nyaman daripada pop-up alert().',
          },
          {
            code: '    return;',
            syntaxFocus: 'Hentikan sebelum menyimpan',
            explanation: 'Keluar dari handler bila validasi gagal.',
            whyUsed: 'Isian pengguna tidak ikut terhapus oleh form.reset().',
          },
          {
            code: '  }',
            syntaxFocus: 'Penutup cek nama',
            explanation: 'Jika lolos, lanjut memeriksa harga.',
            whyUsed: 'Validasi berjalan berurutan dan mudah dibaca.',
          },
          {
            code: '  if (hargaTeks === "" || Number.isNaN(harga) || harga <= 0) {',
            syntaxFocus: 'Aturan 2: harga harus angka positif',
            explanation: 'Menangkap kotak kosong, teks bukan angka, serta nilai nol atau negatif.',
            whyUsed: 'Menjaga katalog tidak pernah memuat harga tidak masuk akal.',
          },
          {
            code: '    pesanError.textContent = "Harga harus berupa angka lebih dari 0.";',
            syntaxFocus: 'Pesan error harga jelas',
            explanation: 'Memberi tahu pengguna persis apa yang perlu diperbaiki.',
            whyUsed: 'Mengurangi kebingungan pengguna.',
          },
          {
            code: '    return;',
            syntaxFocus: 'Hentikan proses jika harga invalid',
            explanation: 'Mencegah produk rusak masuk ke daftar.',
            whyUsed: 'Keamanan dasar data aplikasi.',
          },
          {
            code: '  }',
            syntaxFocus: 'Penutup cek harga',
            explanation: 'Seluruh aturan sudah terpenuhi.',
            whyUsed: 'Siap menyimpan data produk baru.',
          },
          {
            code: '  pesanError.textContent = "";',
            syntaxFocus: 'Bersihkan pesan error lama',
            explanation: 'Menghilangkan tulisan merah sebelumnya setelah input benar.',
            whyUsed: 'Agar layar kembali bersih.',
          },
          {
            code: '  tambahProdukKeKatalog(nama, Math.round(harga));',
            syntaxFocus: 'Simpan data valid',
            explanation: 'Memasukkan produk dengan harga Rupiah bulat.',
            whyUsed: 'Data sudah terjamin bersih.',
          },
          {
            code: '  formProduk.reset();',
            syntaxFocus: 'Kosongkan form setelah sukses',
            explanation: 'Mengembalikan semua kotak input ke nilai awalnya.',
            whyUsed: 'Siap menerima input produk berikutnya.',
          },
          {
            code: '});',
            syntaxFocus: 'Penutup listener submit',
            explanation: 'Alur validasi form selesai.',
            whyUsed: 'Rapi dan aman dari input salah.',
          },
        ],
      },
      exercises: [
        {
          id: 'f07-m5-ex1',
          title: 'Rapikan input.value & Konversi Number()',
          instruction:
            'Lengkapi fungsi `bacaItemForm(namaEl, hargaEl)` agar mengembalikan `"TIDAK VALID"` bila nama hasil `.trim()` kosong atau harga kosong/`NaN`/`<= 0`. Bila valid, kembalikan `"VALID: <nama> - Rp <harga>"`. Output harus:\nTIDAK VALID\nTIDAK VALID\nVALID: Kopi - Rp 25000',
          difficulty: 1,
          starterCode:
            'function bacaItemForm(namaEl, hargaEl) {\n  // TODO: trim() nama dan harga, cek kosong/NaN/<= 0\n  return "";\n}\n\nconsole.log(bacaItemForm({ value: "   " }, { value: "25000" }));\nconsole.log(bacaItemForm({ value: "Kopi" }, { value: "" }));\nconsole.log(bacaItemForm({ value: "  Kopi " }, { value: "25000" }));\n',
          expectedOutput: ['TIDAK VALID', 'TIDAK VALID', 'VALID: Kopi - Rp 25000'],
          hints: [
            'Simpan `const nama = namaEl.value.trim();` dan `const hargaTeks = hargaEl.value.trim();`.',
            'Konversi `const harga = Number(hargaTeks);`, lalu cek `if (nama === "" || hargaTeks === "" || Number.isNaN(harga) || harga <= 0) return "TIDAK VALID";`.',
          ],
          solution:
            'function bacaItemForm(namaEl, hargaEl) {\n  const nama = namaEl.value.trim();\n  const hargaTeks = hargaEl.value.trim();\n  const harga = Number(hargaTeks);\n  if (nama === "" || hargaTeks === "" || Number.isNaN(harga) || harga <= 0) {\n    return "TIDAK VALID";\n  }\n  return `VALID: ${nama} - Rp ${harga}`;\n}\n\nconsole.log(bacaItemForm({ value: "   " }, { value: "25000" }));\nconsole.log(bacaItemForm({ value: "Kopi" }, { value: "" }));\nconsole.log(bacaItemForm({ value: "  Kopi " }, { value: "25000" }));',
        },
        {
          id: 'f07-m5-ex2',
          title: 'Kumpulkan Pesan Error Validasi Produk',
          instruction:
            'Lengkapi `validasiProduk(namaMentah, hargaMentah, stokMentah)` agar mengembalikan array berisi semua error yang ditemukan:\n- Nama kosong → `"Nama wajib diisi"`\n- Harga kosong / `NaN` / `<= 0` → `"Harga harus > 0"`\n- Stok kosong / `NaN` / `< 0` → `"Stok minimal 0"`\nOutput harus:\nKasus 1: 3 error -> Nama wajib diisi | Harga harus > 0 | Stok minimal 0\nKasus 2: 0 error -> OK',
          difficulty: 2,
          starterCode:
            'function validasiProduk(namaMentah, hargaMentah, stokMentah) {\n  const errors = [];\n  // TODO: Periksa nama, harga, dan stok lalu push pesan yang sesuai ke errors\n  return errors;\n}\n\nconst e1 = validasiProduk("  ", "abc", "-3");\nconst e2 = validasiProduk("Teh Melati", "15000", "0");\n\nconsole.log(`Kasus 1: ${e1.length} error -> ${e1.join(" | ")}`);\nconsole.log(`Kasus 2: ${e2.length} error -> ${e2.length === 0 ? "OK" : e2.join(" | ")}`);\n',
          expectedOutput: [
            'Kasus 1: 3 error -> Nama wajib diisi | Harga harus > 0 | Stok minimal 0',
            'Kasus 2: 0 error -> OK',
          ],
          hints: [
            'Pastikan mengecek `hargaTeks === ""` dan `stokTeks === ""` sebelum mengecek `Number(...)`.',
            'Stok `0` adalah valid karena aturannya `stok < 0` yang ditolak.',
          ],
          solution:
            'function validasiProduk(namaMentah, hargaMentah, stokMentah) {\n  const errors = [];\n  const nama = namaMentah.trim();\n  const hargaTeks = hargaMentah.trim();\n  const stokTeks = stokMentah.trim();\n  const harga = Number(hargaTeks);\n  const stok = Number(stokTeks);\n\n  if (nama === "") {\n    errors.push("Nama wajib diisi");\n  }\n  if (hargaTeks === "" || Number.isNaN(harga) || harga <= 0) {\n    errors.push("Harga harus > 0");\n  }\n  if (stokTeks === "" || Number.isNaN(stok) || stok < 0) {\n    errors.push("Stok minimal 0");\n  }\n  return errors;\n}\n\nconst e1 = validasiProduk("  ", "abc", "-3");\nconst e2 = validasiProduk("Teh Melati", "15000", "0");\n\nconsole.log(`Kasus 1: ${e1.length} error -> ${e1.join(" | ")}`);\nconsole.log(`Kasus 2: ${e2.length} error -> ${e2.length === 0 ? "OK" : e2.join(" | ")}`);',
        },
        {
          id: 'f07-m5-ex3',
          title: 'Validasi Pembayaran Tunai & Pesan Error DOM',
          instruction:
            'Lengkapi `prosesBayar(totalBelanja, uangMentah, statusEl)`:\n- Jika `totalBelanja <= 0`: isi `textContent = "Keranjang kosong."`, tambah kelas `"error"`.\n- Jika `uangMentah` kosong / `NaN`: isi `textContent = "Masukkan nominal bayar."`, tambah kelas `"error"`.\n- Jika `uang < totalBelanja`: isi `textContent = "Uang kurang."`, tambah kelas `"error"`.\n- Jika cukup: hapus kelas `"error"`, isi `textContent = "Lunas! Kembalian: Rp <selisih>"`.\nOutput harus:\nKeranjang kosong. [error]\nMasukkan nominal bayar. [error]\nUang kurang. [error]\nLunas! Kembalian: Rp 5000 [ok]',
          difficulty: 3,
          starterCode:
            'function buatStatus() {\n  return {\n    textContent: "",\n    kelas: [],\n    classList: {\n      daftar: null,\n      add(n) { if (!this.daftar.includes(n)) this.daftar.push(n); },\n      remove(n) { const i = this.daftar.indexOf(n); if (i >= 0) this.daftar.splice(i, 1); },\n      contains(n) { return this.daftar.includes(n); },\n    },\n  };\n}\n\nfunction siapkanStatus() {\n  const s = buatStatus();\n  s.classList.daftar = s.kelas;\n  return s;\n}\n\nfunction prosesBayar(totalBelanja, uangMentah, statusEl) {\n  // TODO: Validasi keranjang, nominal angka, dan kecukupan uang bayar\n}\n\nconst s1 = siapkanStatus();\nprosesBayar(0, "50000", s1);\nconst s2 = siapkanStatus();\nprosesBayar(45000, "lima puluh", s2);\nconst s3 = siapkanStatus();\nprosesBayar(45000, "30000", s3);\nconst s4 = siapkanStatus();\ns4.classList.add("error");\nprosesBayar(45000, "50000", s4);\n\n[s1, s2, s3, s4].forEach((s) => {\n  const tag = s.classList.contains("error") ? "error" : "ok";\n  console.log(`${s.textContent} [${tag}]`);\n});\n',
          expectedOutput: [
            'Keranjang kosong. [error]',
            'Masukkan nominal bayar. [error]',
            'Uang kurang. [error]',
            'Lunas! Kembalian: Rp 5000 [ok]',
          ],
          hints: [
            'Cek berurutan: `totalBelanja <= 0`, lalu `uangTeks === "" || Number.isNaN(uang)`, lalu `uang < totalBelanja`.',
            'Pada ketiga kasus gagal, panggil `statusEl.classList.add("error");` lalu `return;`.',
            'Saat uang cukup, panggil `statusEl.classList.remove("error");` dan hitung `uang - totalBelanja`.',
          ],
          solution:
            'function buatStatus() {\n  return {\n    textContent: "",\n    kelas: [],\n    classList: {\n      daftar: null,\n      add(n) { if (!this.daftar.includes(n)) this.daftar.push(n); },\n      remove(n) { const i = this.daftar.indexOf(n); if (i >= 0) this.daftar.splice(i, 1); },\n      contains(n) { return this.daftar.includes(n); },\n    },\n  };\n}\n\nfunction siapkanStatus() {\n  const s = buatStatus();\n  s.classList.daftar = s.kelas;\n  return s;\n}\n\nfunction prosesBayar(totalBelanja, uangMentah, statusEl) {\n  if (totalBelanja <= 0) {\n    statusEl.textContent = "Keranjang kosong.";\n    statusEl.classList.add("error");\n    return;\n  }\n  const uangTeks = uangMentah.trim();\n  const uang = Number(uangTeks);\n  if (uangTeks === "" || Number.isNaN(uang)) {\n    statusEl.textContent = "Masukkan nominal bayar.";\n    statusEl.classList.add("error");\n    return;\n  }\n  if (uang < totalBelanja) {\n    statusEl.textContent = "Uang kurang.";\n    statusEl.classList.add("error");\n    return;\n  }\n  statusEl.classList.remove("error");\n  statusEl.textContent = `Lunas! Kembalian: Rp ${uang - totalBelanja}`;\n}\n\nconst s1 = siapkanStatus();\nprosesBayar(0, "50000", s1);\nconst s2 = siapkanStatus();\nprosesBayar(45000, "lima puluh", s2);\nconst s3 = siapkanStatus();\nprosesBayar(45000, "30000", s3);\nconst s4 = siapkanStatus();\ns4.classList.add("error");\nprosesBayar(45000, "50000", s4);\n\n[s1, s2, s3, s4].forEach((s) => {\n  const tag = s.classList.contains("error") ? "error" : "ok";\n  console.log(`${s.textContent} [${tag}]`);\n});',
        },
      ],
      pitfalls: [
        {
          title: 'Mengira input type="number" menghasilkan tipe number di JS',
          mistake:
            'Langsung menghitung inputHarga.value + 5000 sehingga "15000" + 5000 malah menjadi teks "150005000".',
          industryFix:
            'Selalu bungkus nilai teks dengan Number(inputHarga.value.trim()) dan periksa Number.isNaN().',
        },
        {
          title: 'Memanggil form.reset() sebelum validasi selesai',
          mistake:
            'Mengosongkan kotak form di baris akhir bahkan ketika input error, sehingga pengguna kesal karena harus mengetik ulang semuanya.',
          industryFix:
            'Letakkan return di setiap cabang gagal, dan panggil form.reset() hanya setelah semua data dipastikan valid.',
        },
      ],
    },
    {
      id: 'f07-m6',
      code: '07.6',
      title: 'JSON & localStorage (Menyimpan Keranjang Agar Tidak Hilang Saat Refresh)',
      summary:
        'Setelah sub-modul ini kamu bisa mengubah array/object menjadi teks JSON memakai JSON.stringify, menguraikannya kembali memakai JSON.parse, dan menyimpannya ke localStorage agar keranjang tetap ada saat halaman di-refresh.',
      estimatedMinutes: 170,
      architectureBlueprint: {
        whatWeBuild:
          'Lapisan persistensi browser untuk Toko Karsa (`simpanKeranjang`, `muatKeranjang`, dan `kosongkanKeranjang`) memakai JSON dan localStorage.',
        whyArchitecturally:
          'Variabel JavaScript hidup di memori sementara tab dan lenyap saat refresh (F5). localStorage memberi penyimpanan lokal berbentuk pasangan key–value string yang bertahan melintasi refresh tanpa membutuhkan server terlebih dahulu.',
        componentsNeeded: [
          {
            component: 'JSON.stringify() & JSON.parse()',
            purpose:
              'Mengubah array of objects menjadi string JSON yang valid sebelum disimpan, lalu menghidupkannya kembali saat dibaca.',
          },
          {
            component: 'localStorage (setItem / getItem / removeItem)',
            purpose:
              'Menyimpan, mengambil, dan menghapus data string di penyimpanan lokal browser berdasarkan kunci unik.',
          },
        ],
      },
      paragraphs: [
        'Coba tambahkan 2 barang ke keranjang Toko Karsa lalu tekan tombol `F5` (refresh). Seketika keranjang kembali kosong! Itu terjadi karena variabel `let keranjang = []` hanya hidup di memori sementara halaman. Untuk menyimpan data sederhana di laptop pengguna (seperti keranjang belanja atau pilihan tema), browser menyediakan gudang kecil bernama **`localStorage`**.',
        'Aturan terpenting `localStorage` adalah ia **HANYA bisa menyimpan teks (`string`)**. Jika kamu nekat menulis `localStorage.setItem("keranjang", keranjang)` pada array of objects, JavaScript memaksa mengubahnya menjadi teks rusak `"[object Object]"` sehingga seluruh data hilang! Solusinya adalah pasangan dua alat bawaan JavaScript bernama **JSON (JavaScript Object Notation)**: pakai `JSON.stringify(keranjang)` untuk mengubah array menjadi teks JSON sebelum disimpan, dan `JSON.parse(teksJson)` untuk menguraikannya kembali menjadi array asli saat halaman dibuka lagi.',
        'Saat membaca dari `localStorage.getItem(KUNCI)`, selalu ingat bahwa pada kunjungan pertama nilainya adalah **`null`**. Jangan langsung melempar `null` ke `JSON.parse`—selalu cek dulu `if (!teks) { return []; }`, lalu setelah di-parse pastikan bentuknya memang array memakai `Array.isArray(hasil)`. (Catatan jujur: jika suatu saat ada teks JSON rusak yang diedit manual oleh pengguna di DevTools, perlindungan error memakai blok `try/catch` akan kita pelajari secara khusus di Fase 09.)',
        'Kamu bisa mengintip dan menghapus isi `localStorage` kapan saja lewat **DevTools → Application → Local Storage**. Terakhir, pahami batasan keamanannya: isi `localStorage` dapat dibaca oleh skrip apa pun yang berjalan di halaman tersebut, sehingga **JANGAN pernah** menyimpan password, PIN, atau rahasia sensitif di dalamnya. Coba sendiri: simpan satu array keranjang di `Console` DevTools memakai `localStorage.setItem("uji", JSON.stringify(["Kopi"]))`, refresh tab, lalu baca lagi dengan `JSON.parse(localStorage.getItem("uji"))`.',
      ],
      analogy:
        'Bayangkan `localStorage` seperti loker kargo yang hanya mau menerima kotak kardus tipis (string). `JSON.stringify()` adalah mesin pengemas yang merapikan barang menjadi teks datar, dan `JSON.parse()` adalah proses membongkar kemasan itu kembali menjadi barang utuh.',
      bullets: [
        '`localStorage` hanya menyimpan pasangan kunci–nilai bertipe **string** (`setItem`, `getItem`, `removeItem`).',
        'Selalu bungkus array/object dengan `JSON.stringify()` saat menyimpan dan `JSON.parse()` saat memuat.',
        'Periksa `if (!mentah) { return []; }` dan `Array.isArray(hasil)` saat pertama kali memuat keranjang.',
        'Inspeksi atau hapus data tersimpan langsung di **DevTools → Application → Local Storage**.',
        'Jangan pernah menyimpan password, PIN, atau data rahasia di `localStorage`.',
      ],
      table: {
        caption: 'Operasi Utama JSON & localStorage di Browser',
        headers: ['Perintah', 'Tipe Input / Output', 'Kegunaan di Toko Karsa'],
        rows: [
          ['JSON.stringify(keranjang)', 'Array/Object -> String JSON', 'Menyiapkan data keranjang sebelum masuk localStorage'],
          ['JSON.parse(teksJson)', 'String JSON -> Array/Object', 'Mengembalikan teks menjadi array keranjang hidup'],
          ['localStorage.setItem(kunci, teks)', 'Menyimpan string ke browser', 'Menyimpan setiap perubahan tambah/hapus keranjang'],
          ['localStorage.getItem(kunci)', 'String atau null', 'Membaca kembali keranjang saat halaman baru dibuka'],
          ['localStorage.removeItem(kunci)', 'Menghapus satu kunci', 'Mengosongkan keranjang saat klik "Kosongkan"'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Baris demi Baris: Simpan & Muat Keranjang dengan JSON + localStorage',
        language: 'javascript',
        caption:
          'Kunci diberi awalan nama aplikasi ("tokokarsa_keranjang") agar tidak bentrok dengan data lain.',
        lines: [
          {
            code: 'const KUNCI_KERANJANG = "tokokarsa_keranjang";',
            syntaxFocus: 'Konstanta kunci penyimpanan',
            explanation: 'Menaruh nama kunci di satu konstanta agar tidak salah ketik di fungsi berbeda.',
            whyUsed: 'Salah ketik satu huruf saja membuat getItem() mengembalikan null.',
          },
          {
            code: 'function simpanKeranjang(keranjang) {',
            syntaxFocus: 'Fungsi pembungkus penyimpanan',
            explanation: 'Menerima array keranjang terbaru untuk disimpan permanen di browser.',
            whyUsed: 'Cukup dipanggil satu baris setelah setiap perubahan keranjang.',
          },
          {
            code: '  const teksJson = JSON.stringify(keranjang);',
            syntaxFocus: 'Serialisasi ke teks JSON',
            explanation: 'Mengubah array of objects menjadi string JSON yang rapi.',
            whyUsed: 'Mencegah bug data rusak "[object Object]" di localStorage.',
          },
          {
            code: '  localStorage.setItem(KUNCI_KERANJANG, teksJson);',
            syntaxFocus: 'Simpan teks ke localStorage',
            explanation: 'Menulis string JSON di bawah kunci tokokarsa_keranjang.',
            whyUsed: 'Data tetap bertahan meski tab ditutup atau di-refresh.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup simpanKeranjang',
            explanation: 'Penyimpanan selesai.',
            whyUsed: 'Menjaga kode tetap ringkas dan terorganisasi.',
          },
          {
            code: 'function muatKeranjang() {',
            syntaxFocus: 'Fungsi membaca kembali keranjang',
            explanation: 'Dipanggil sekali saat halaman kasir pertama kali dimuat.',
            whyUsed: 'Memulihkan isi keranjang sebelum refresh.',
          },
          {
            code: '  const mentah = localStorage.getItem(KUNCI_KERANJANG);',
            syntaxFocus: 'Baca string mentah dari browser',
            explanation: 'Mengembalikan string JSON jika pernah disimpan, atau null jika belum ada.',
            whyUsed: 'Langkah awal pemulihan data.',
          },
          {
            code: '  if (!mentah) { return []; }',
            syntaxFocus: 'Guard data kosong / null',
            explanation: 'Mengembalikan array kosong bila pengunjung baru pertama kali membuka kasir.',
            whyUsed: 'Mencegah JSON.parse(null) mengembalikan null yang merusak loop forEach.',
          },
          {
            code: '  const hasil = JSON.parse(mentah);',
            syntaxFocus: 'Deserialisasi string JSON',
            explanation: 'Mengubah string JSON kembali menjadi array JavaScript.',
            whyUsed: 'Agar properti .sku, .qty, dan method array bisa dipakai lagi.',
          },
          {
            code: '  return Array.isArray(hasil) ? hasil : [];',
            syntaxFocus: 'Pastikan bentuk data adalah array',
            explanation: 'Mengembalikan array kosong bila data tersimpan bukan berbentuk daftar.',
            whyUsed: 'Melindungi renderKeranjang() dari error saat memanggil .forEach().',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup muatKeranjang',
            explanation: 'Pemulihan data aman selesai.',
            whyUsed: 'Catatan: penanganan teks JSON rusak dengan try/catch dipelajari di Fase 09.',
          },
          {
            code: 'function kosongkanKeranjang() {',
            syntaxFocus: 'Hapus data keranjang tersimpan',
            explanation: 'Menghapus kunci tokokarsa_keranjang dari browser.',
            whyUsed: 'Dipanggil saat transaksi selesai atau tombol Kosongkan ditekan.',
          },
          {
            code: '  localStorage.removeItem(KUNCI_KERANJANG);',
            syntaxFocus: 'removeItem untuk satu kunci',
            explanation: 'Hanya menghapus data keranjang tanpa menghapus pengaturan aplikasi lain.',
            whyUsed: 'Jauh lebih aman daripada menghapus semua isi localStorage.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup kosongkanKeranjang',
            explanation: 'Tiga fungsi persistensi lengkap siap digunakan.',
            whyUsed: 'Dipakai langsung pada lab proyek mini Fase 07.',
          },
        ],
      },
      exercises: [
        {
          id: 'f07-m6-ex1',
          title: 'Ubah Array ke JSON dan Parse Kembali',
          instruction:
            'Gunakan `JSON.stringify(keranjang)` untuk mengisi `teksJson`, lalu gunakan `JSON.parse(teksJson)` untuk mengisi `keranjangPulih`. Output harus:\nTipe teksJson: string\nIsi JSON: [{"sku":"KPI-01","qty":2},{"sku":"ROT-01","qty":1}]\nTotal qty pulih: 3',
          difficulty: 1,
          starterCode:
            'const keranjang = [\n  { sku: "KPI-01", qty: 2 },\n  { sku: "ROT-01", qty: 1 },\n];\n\n// TODO: Ubah ke string JSON memakai JSON.stringify()\nconst teksJson = "";\n// TODO: Uraikan kembali memakai JSON.parse()\nconst keranjangPulih = [];\n\nconst totalQty = keranjangPulih.reduce((acc, item) => acc + item.qty, 0);\nconsole.log(`Tipe teksJson: ${typeof teksJson}`);\nconsole.log(`Isi JSON: ${teksJson}`);\nconsole.log(`Total qty pulih: ${totalQty}`);\n',
          expectedOutput: [
            'Tipe teksJson: string',
            'Isi JSON: [{"sku":"KPI-01","qty":2},{"sku":"ROT-01","qty":1}]',
            'Total qty pulih: 3',
          ],
          hints: [
            'Tulis `const teksJson = JSON.stringify(keranjang);`.',
            'Tulis `const keranjangPulih = JSON.parse(teksJson);`.',
          ],
          solution:
            'const keranjang = [\n  { sku: "KPI-01", qty: 2 },\n  { sku: "ROT-01", qty: 1 },\n];\n\nconst teksJson = JSON.stringify(keranjang);\nconst keranjangPulih = JSON.parse(teksJson);\n\nconst totalQty = keranjangPulih.reduce((acc, item) => acc + item.qty, 0);\nconsole.log(`Tipe teksJson: ${typeof teksJson}`);\nconsole.log(`Isi JSON: ${teksJson}`);\nconsole.log(`Total qty pulih: ${totalQty}`);',
        },
        {
          id: 'f07-m6-ex2',
          title: 'Simpan & Muat Keranjang di Penyimpanan Lokal',
          instruction:
            'Lengkapi `simpanData(toko, kunci, data)` menggunakan `toko.setItem(kunci, JSON.stringify(data))` dan `muatData(toko, kunci)` menggunakan `toko.getItem(kunci)` + `JSON.parse`. Output harus:\nTersimpan sebagai: string\nNama item 1: Kopi Arabika\nJumlah item: 2',
          difficulty: 2,
          starterCode:
            'const penyimpanan = {\n  gudang: {},\n  setItem(kunci, nilai) {\n    this.gudang[kunci] = String(nilai);\n  },\n  getItem(kunci) {\n    return Object.prototype.hasOwnProperty.call(this.gudang, kunci)\n      ? this.gudang[kunci]\n      : null;\n  },\n};\n\nfunction simpanData(toko, kunci, data) {\n  // TODO: Simpan string JSON ke toko\n}\n\nfunction muatData(toko, kunci) {\n  // TODO: Baca dari toko dan parse JSON (atau kembalikan [] bila null)\n  return [];\n}\n\nconst keranjang = [\n  { nama: "Kopi Arabika", qty: 1 },\n  { nama: "Teh Melati", qty: 2 },\n];\nsimpanData(penyimpanan, "tokokarsa_keranjang", keranjang);\nconst hasil = muatData(penyimpanan, "tokokarsa_keranjang");\n\nconsole.log(`Tersimpan sebagai: ${typeof penyimpanan.getItem("tokokarsa_keranjang")}`);\nconsole.log(`Nama item 1: ${hasil[0] ? hasil[0].nama : "-"}`);\nconsole.log(`Jumlah item: ${hasil.length}`);\n',
          expectedOutput: [
            'Tersimpan sebagai: string',
            'Nama item 1: Kopi Arabika',
            'Jumlah item: 2',
          ],
          hints: [
            'Di `simpanData`: `toko.setItem(kunci, JSON.stringify(data));`.',
            'Di `muatData`: `const mentah = toko.getItem(kunci); if (!mentah) { return []; } return JSON.parse(mentah);`.',
          ],
          solution:
            'const penyimpanan = {\n  gudang: {},\n  setItem(kunci, nilai) {\n    this.gudang[kunci] = String(nilai);\n  },\n  getItem(kunci) {\n    return Object.prototype.hasOwnProperty.call(this.gudang, kunci)\n      ? this.gudang[kunci]\n      : null;\n  },\n};\n\nfunction simpanData(toko, kunci, data) {\n  toko.setItem(kunci, JSON.stringify(data));\n}\n\nfunction muatData(toko, kunci) {\n  const mentah = toko.getItem(kunci);\n  if (!mentah) {\n    return [];\n  }\n  return JSON.parse(mentah);\n}\n\nconst keranjang = [\n  { nama: "Kopi Arabika", qty: 1 },\n  { nama: "Teh Melati", qty: 2 },\n];\nsimpanData(penyimpanan, "tokokarsa_keranjang", keranjang);\nconst hasil = muatData(penyimpanan, "tokokarsa_keranjang");\n\nconsole.log(`Tersimpan sebagai: ${typeof penyimpanan.getItem("tokokarsa_keranjang")}`);\nconsole.log(`Nama item 1: ${hasil[0] ? hasil[0].nama : "-"}`);\nconsole.log(`Jumlah item: ${hasil.length}`);',
        },
        {
          id: 'f07-m6-ex3',
          title: 'Guard null, Array.isArray() & removeItem',
          instruction:
            'Lengkapi fungsi `muatKeranjangAman(toko, kunci)` agar mengembalikan `[]` bila data belum ada (`null`) atau hasil parse bukan array, dan lengkapi `hapusKeranjang(toko, kunci)` memakai `toko.removeItem(kunci)`. Output harus:\nBelum ada: [] (panjang 0)\nBukan array: [] (panjang 0)\nValid: panjang 1\nSetelah hapus: null',
          difficulty: 3,
          starterCode:
            'const penyimpanan = {\n  gudang: {},\n  setItem(kunci, nilai) { this.gudang[kunci] = String(nilai); },\n  getItem(kunci) {\n    return Object.prototype.hasOwnProperty.call(this.gudang, kunci) ? this.gudang[kunci] : null;\n  },\n  removeItem(kunci) { delete this.gudang[kunci]; },\n};\n\nfunction muatKeranjangAman(toko, kunci) {\n  // TODO: cek null, JSON.parse, dan Array.isArray()\n  return [];\n}\n\nfunction hapusKeranjang(toko, kunci) {\n  // TODO: hapus kunci dengan removeItem\n}\n\nconst kosong = muatKeranjangAman(penyimpanan, "tokokarsa_keranjang");\nconsole.log(`Belum ada: ${JSON.stringify(kosong)} (panjang ${kosong.length})`);\n\npenyimpanan.setItem("tokokarsa_keranjang", JSON.stringify({ salah: true }));\nconst bukanArray = muatKeranjangAman(penyimpanan, "tokokarsa_keranjang");\nconsole.log(`Bukan array: ${JSON.stringify(bukanArray)} (panjang ${bukanArray.length})`);\n\npenyimpanan.setItem("tokokarsa_keranjang", JSON.stringify([{ sku: "KPI-01", qty: 1 }]));\nconst valid = muatKeranjangAman(penyimpanan, "tokokarsa_keranjang");\nconsole.log(`Valid: panjang ${valid.length}`);\n\nhapusKeranjang(penyimpanan, "tokokarsa_keranjang");\nconsole.log(`Setelah hapus: ${penyimpanan.getItem("tokokarsa_keranjang")}`);\n',
          expectedOutput: [
            'Belum ada: [] (panjang 0)',
            'Bukan array: [] (panjang 0)',
            'Valid: panjang 1',
            'Setelah hapus: null',
          ],
          hints: [
            'Di `muatKeranjangAman`: `const mentah = toko.getItem(kunci); if (!mentah) { return []; }`.',
            'Lanjutkan `const hasil = JSON.parse(mentah); return Array.isArray(hasil) ? hasil : [];`.',
            'Di `hapusKeranjang`: `toko.removeItem(kunci);`.',
          ],
          solution:
            'const penyimpanan = {\n  gudang: {},\n  setItem(kunci, nilai) { this.gudang[kunci] = String(nilai); },\n  getItem(kunci) {\n    return Object.prototype.hasOwnProperty.call(this.gudang, kunci) ? this.gudang[kunci] : null;\n  },\n  removeItem(kunci) { delete this.gudang[kunci]; },\n};\n\nfunction muatKeranjangAman(toko, kunci) {\n  const mentah = toko.getItem(kunci);\n  if (!mentah) {\n    return [];\n  }\n  const hasil = JSON.parse(mentah);\n  return Array.isArray(hasil) ? hasil : [];\n}\n\nfunction hapusKeranjang(toko, kunci) {\n  toko.removeItem(kunci);\n}\n\nconst kosong = muatKeranjangAman(penyimpanan, "tokokarsa_keranjang");\nconsole.log(`Belum ada: ${JSON.stringify(kosong)} (panjang ${kosong.length})`);\n\npenyimpanan.setItem("tokokarsa_keranjang", JSON.stringify({ salah: true }));\nconst bukanArray = muatKeranjangAman(penyimpanan, "tokokarsa_keranjang");\nconsole.log(`Bukan array: ${JSON.stringify(bukanArray)} (panjang ${bukanArray.length})`);\n\npenyimpanan.setItem("tokokarsa_keranjang", JSON.stringify([{ sku: "KPI-01", qty: 1 }]));\nconst valid = muatKeranjangAman(penyimpanan, "tokokarsa_keranjang");\nconsole.log(`Valid: panjang ${valid.length}`);\n\nhapusKeranjang(penyimpanan, "tokokarsa_keranjang");\nconsole.log(`Setelah hapus: ${penyimpanan.getItem("tokokarsa_keranjang")}`);',
        },
      ],
      pitfalls: [
        {
          title: 'Menyimpan array langsung ke localStorage tanpa JSON.stringify()',
          mistake:
            'Menulis localStorage.setItem("keranjang", keranjang) sehingga yang tersimpan hanya teks "[object Object]" dan gagal di-parse kembali.',
          industryFix:
            'Selalu gunakan JSON.stringify(keranjang) saat setItem dan JSON.parse(mentah) saat getItem.',
        },
        {
          title: 'Menyimpan password atau data rahasia di localStorage',
          mistake:
            'Menaruh password kasir atau PIN pemilik toko di localStorage karena dianggap aman di laptop sendiri.',
          industryFix:
            'Gunakan localStorage hanya untuk data non-rahasia seperti preferensi tampilan atau draf keranjang belanja.',
        },
      ],
    },
  ],
  challenge: {
    title: 'Lengkapi Logika DOM, Event & localStorage Keranjang Kasir',
    fileName: 'kasir-dom.js',
    language: 'javascript',
    context:
      'Lengkapi 6 bagian inti script kasir Toko Karsa: memilih form dari DOM, mendaftarkan listener submit, mencegah reload halaman, membuat elemen <li>, mengubah array ke JSON, dan menyimpannya ke localStorage.',
    lines: [
      {
        lineNumber: 1,
        parts: [
          { type: 'text', value: 'const formScan = document.' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: '("#form-scan");' },
        ],
      },
      {
        lineNumber: 2,
        parts: [
          { type: 'text', value: 'formScan.' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: '("submit", (event) => {' },
        ],
      },
      {
        lineNumber: 3,
        parts: [
          { type: 'text', value: '  ' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: ';' },
        ],
      },
      {
        lineNumber: 4,
        parts: [
          { type: 'text', value: '  const li = document.' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: '("li");' },
        ],
      },
      {
        lineNumber: 5,
        parts: [
          { type: 'text', value: '  const teksJson = ' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: '(keranjang);' },
        ],
      },
      {
        lineNumber: 6,
        parts: [
          { type: 'text', value: '  ' },
          { type: 'blank', blankId: 'b6' },
          { type: 'text', value: '("tokokarsa_keranjang", teksJson);' },
        ],
      },
      {
        lineNumber: 7,
        parts: [{ type: 'text', value: '});' }],
      },
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'pilih elemen',
        acceptedAnswers: ['querySelector'],
        hint: 'Metode pada document untuk mengambil 1 elemen pertama memakai selektor CSS.',
        widthCh: 15,
      },
      b2: {
        id: 'b2',
        placeholder: 'pasang event',
        acceptedAnswers: ['addEventListener'],
        hint: 'Metode untuk mendaftarkan fungsi pendengar event submit pada elemen form.',
        widthCh: 18,
      },
      b3: {
        id: 'b3',
        placeholder: 'cegah reload halaman',
        acceptedAnswers: ['event.preventDefault()'],
        hint: 'Perintah pada objek event untuk membatalkan refresh bawaan browser saat form dikirim.',
        widthCh: 24,
      },
      b4: {
        id: 'b4',
        placeholder: 'buat elemen baru',
        acceptedAnswers: ['createElement'],
        hint: 'Metode pada document untuk menciptakan tag <li> baru di memori.',
        widthCh: 18,
      },
      b5: {
        id: 'b5',
        placeholder: 'ubah jadi JSON',
        acceptedAnswers: ['JSON.stringify'],
        hint: 'Fungsi bawaan JS untuk mengubah array keranjang menjadi string JSON.',
        widthCh: 16,
      },
      b6: {
        id: 'b6',
        placeholder: 'simpan ke browser',
        acceptedAnswers: ['localStorage.setItem'],
        hint: 'Metode penyimpanan lokal browser untuk menyimpan string di bawah kunci tertentu.',
        widthCh: 22,
      },
    },
    expectedOutput: [
      'Form #form-scan terhubung tanpa reload halaman.',
      'Baris <li> baru dibuat aman dengan createElement.',
      'Data keranjang tersimpan sebagai string JSON di localStorage.',
    ],
  },
  scratchMission: {
    title: 'Bangun Halaman Keranjang Belanja Vanilla JS Satu File',
    milestoneName: 'Milestone 07 · Keranjang Belanja Vanilla JS (DOM, Event Delegation & localStorage)',
    scenario:
      'Rakit satu file HTML utuh keranjang-dom.html yang berisi form input SKU, daftar keranjang <ul>, dan tag <script> Vanilla JS di akhir <body> (versi satu file; pada Praktik di Laptop nanti kita memisahkannya menjadi kasir.js dengan <script defer>). Periksa rubrik di sebelah kiri — seluruh 8 kriteria diperiksa tanpa menghitung isi komentar HTML.',
    fileName: 'keranjang-dom.html',
    requirements: [
      'Susun struktur HTML berisi elemen <form> untuk input barang dan elemen <ul> untuk daftar keranjang.',
      'Ambil elemen DOM menggunakan document.querySelector(...).',
      'Render daftar item memakai document.createElement(...) dan .append(...).',
      'Isi teks elemen secara aman memakai .textContent (tanpa innerHTML).',
      'Tangani submit form dengan .addEventListener("submit", ...) dan event.preventDefault().',
      'Gunakan Event Delegation (.closest(...) + dataset) pada daftar keranjang untuk tombol aksi.',
      'Simpan perubahan keranjang ke browser memakai JSON.stringify(...) dan localStorage.setItem(...).',
      'Muat kembali keranjang saat halaman dibuka memakai localStorage.getItem(...) dan JSON.parse(...).',
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Susun Kerangka <form>, <ul> & Referensi DOM',
        instruction:
          'Buat halaman HTML5 berisi <form id="form-tambah"> (dengan <input> dan <button type="submit">) serta <ul id="daftar-keranjang">. Di dalam <script>, ambil kedua elemen itu memakai document.querySelector(...).',
        whyItMatters:
          'Struktur HTML yang jelas memberi titik jangkar bagi JavaScript untuk membaca input dan menampilkan baris keranjang.',
        syntaxTip:
          '<form id="form-tambah">...</form>\n<ul id="daftar-keranjang"></ul>\n<script>\n  const form = document.querySelector("#form-tambah");\n</script>',
        ruleIds: ['r1', 'r2'],
      },
      {
        stepNumber: 2,
        title: 'Fungsi Render Aman dengan createElement, textContent & append',
        instruction:
          'Kosongkan daftarEl.textContent = "", lalu buat <li> dan tombol aksi memakai document.createElement(...), isi labelnya dengan .textContent, dan tempelkan lewat .append(...).',
        whyItMatters:
          'Menjaga UI selalu sinkron dari array data dan aman dari sisipan tag HTML tak diinginkan.',
        syntaxTip:
          'daftarEl.textContent = "";\nconst li = document.createElement("li");\nli.textContent = item.nama;\ndaftarEl.append(li);',
        ruleIds: ['r3', 'r4'],
      },
      {
        stepNumber: 3,
        title: 'Submit Form & Event Delegation pada Daftar',
        instruction:
          'Daftarkan listener .addEventListener("submit", ...) dengan event.preventDefault(), serta listener click pada <ul> memakai event.target.closest("button") dan tombol.dataset.',
        whyItMatters:
          'Mencegah halaman me-reload saat form dikirim dan memastikan tombol yang dibuat dinamis selalu merespons klik.',
        syntaxTip:
          'form.addEventListener("submit", (event) => {\n  event.preventDefault();\n});\ndaftarEl.addEventListener("click", (event) => {\n  const btn = event.target.closest("button");\n  if (!btn) { return; }\n  const sku = btn.dataset.sku;\n});',
        ruleIds: ['r5', 'r6'],
      },
      {
        stepNumber: 4,
        title: 'Simpan & Muat Ulang Keranjang dengan JSON + localStorage',
        instruction:
          'Buat fungsi simpan memakai JSON.stringify(...) dan localStorage.setItem(...), lalu muat data awal dengan localStorage.getItem(...) dan JSON.parse(...) (jangan lupa guard null).',
        whyItMatters:
          'Memastikan isi keranjang tidak hilang saat kasir menekan F5 atau membuka ulang tab browser.',
        syntaxTip:
          'localStorage.setItem(KUNCI, JSON.stringify(keranjang));\nconst mentah = localStorage.getItem(KUNCI);\nconst awal = mentah ? JSON.parse(mentah) : [];',
        ruleIds: ['r7', 'r8'],
      },
    ],
    starterCode:
      '<!-- Milestone 07: Keranjang Belanja Vanilla JS Toko Karsa -->\n<!-- Ikuti Langkah 1 sampai 4 pada panduan di sebelah kiri. -->\n',
    solutionCode: `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Keranjang Vanilla JS — Toko Karsa</title>
  </head>
  <body>
    <main>
      <h1>Keranjang Belanja Toko Karsa</h1>
      <form id="form-tambah" novalidate>
        <label for="input-sku">Kode Barang</label>
        <input id="input-sku" type="text" placeholder="Contoh: KPI-01" />
        <button type="submit">Tambah</button>
      </form>
      <p id="pesan-error"></p>
      <ul id="daftar-keranjang"></ul>
      <p id="ringkasan">Total: Rp 0</p>
    </main>

    <script>
      const KUNCI_KERANJANG = "tokokarsa_keranjang_mini";
      const katalog = [
        { sku: "KPI-01", nama: "Kopi Arabika", harga: 45000 },
        { sku: "TEH-01", nama: "Teh Melati", harga: 25000 },
        { sku: "ROT-01", nama: "Roti Gandum", harga: 18000 },
      ];

      function muatKeranjang() {
        const mentah = localStorage.getItem(KUNCI_KERANJANG);
        if (!mentah) {
          return [];
        }
        const hasil = JSON.parse(mentah);
        return Array.isArray(hasil) ? hasil : [];
      }

      function simpanKeranjang(data) {
        localStorage.setItem(KUNCI_KERANJANG, JSON.stringify(data));
      }

      let keranjang = muatKeranjang();
      const formTambah = document.querySelector("#form-tambah");
      const inputSku = document.querySelector("#input-sku");
      const pesanError = document.querySelector("#pesan-error");
      const daftarEl = document.querySelector("#daftar-keranjang");
      const ringkasanEl = document.querySelector("#ringkasan");

      function renderKeranjang() {
        daftarEl.textContent = "";
        if (keranjang.length === 0) {
          const kosong = document.createElement("li");
          kosong.textContent = "Keranjang masih kosong.";
          daftarEl.append(kosong);
          ringkasanEl.textContent = "Total: Rp 0";
          return;
        }

        keranjang.forEach((item) => {
          const li = document.createElement("li");
          const label = document.createElement("span");
          label.textContent = item.nama + " x" + item.qty + " ";

          const tombolHapus = document.createElement("button");
          tombolHapus.type = "button";
          tombolHapus.textContent = "Hapus";
          tombolHapus.dataset.sku = item.sku;

          li.append(label);
          li.append(tombolHapus);
          daftarEl.append(li);
        });

        const total = keranjang.reduce((acc, item) => acc + item.harga * item.qty, 0);
        ringkasanEl.textContent = "Total: Rp " + total;
      }

      formTambah.addEventListener("submit", (event) => {
        event.preventDefault();
        const sku = inputSku.value.trim().toUpperCase();
        const produk = katalog.find((p) => p.sku === sku);
        if (!produk) {
          pesanError.textContent = "SKU tidak ditemukan. Coba KPI-01, TEH-01, atau ROT-01.";
          return;
        }
        pesanError.textContent = "";
        const sudahAda = keranjang.find((item) => item.sku === sku);
        if (sudahAda) {
          sudahAda.qty += 1;
        } else {
          keranjang.push({ sku: produk.sku, nama: produk.nama, harga: produk.harga, qty: 1 });
        }
        simpanKeranjang(keranjang);
        renderKeranjang();
        formTambah.reset();
      });

      daftarEl.addEventListener("click", (event) => {
        const tombol = event.target.closest("button");
        if (!tombol) {
          return;
        }
        const sku = tombol.dataset.sku;
        keranjang = keranjang.filter((item) => item.sku !== sku);
        simpanKeranjang(keranjang);
        renderKeranjang();
      });

      renderKeranjang();
    </script>
  </body>
</html>`,
    rules: [
      {
        id: 'r1',
        label: 'Memiliki struktur HTML <form> dan daftar <ul>',
        anyPatterns: ['<form'],
        allPatterns: ['<form', '<ul'],
      },
      {
        id: 'r2',
        label: 'Memilih elemen DOM memakai document.querySelector(',
        anyPatterns: ['document.queryselector('],
      },
      {
        id: 'r3',
        label: 'Membuat & menempel elemen memakai document.createElement( dan .append(',
        anyPatterns: ['document.createelement('],
        allPatterns: ['document.createelement(', '.append('],
      },
      {
        id: 'r4',
        label: 'Mengisi teks aman memakai .textContent',
        anyPatterns: ['.textcontent'],
      },
      {
        id: 'r5',
        label: 'Menangani event dengan .addEventListener( dan .preventDefault()',
        anyPatterns: ['.addeventlistener('],
        allPatterns: ['.addeventlistener(', '.preventdefault()'],
      },
      {
        id: 'r6',
        label: 'Menerapkan Event Delegation memakai .closest( dan .dataset',
        anyPatterns: ['.closest('],
        allPatterns: ['.closest(', '.dataset'],
      },
      {
        id: 'r7',
        label: 'Menyimpan ke localStorage memakai JSON.stringify( dan localStorage.setItem(',
        anyPatterns: ['localstorage.setitem('],
        allPatterns: ['json.stringify(', 'localstorage.setitem('],
      },
      {
        id: 'r8',
        label: 'Memuat data memakai localStorage.getItem( dan JSON.parse(',
        anyPatterns: ['localstorage.getitem('],
        allPatterns: ['localstorage.getitem(', 'json.parse('],
      },
    ],
    expectedOutput: [
      'Form tambah SKU berhasil mencegah reload halaman dan menampilkan pesan error ramah.',
      'Tombol Hapus pada baris keranjang dinamis bekerja lewat Event Delegation.',
      'Keranjang tetap utuh setelah halaman di-refresh berkat JSON + localStorage.',
    ],
  },
  quiz: [
    {
      id: 'f07-q1',
      question:
        'Mengapa kita menambahkan atribut defer pada <script defer src="./kasir.js"></script> di dalam <head>?',
      options: [
        'Agar file JS baru dijalankan setelah seluruh elemen HTML selesai dibaca menjadi pohon DOM',
        'Agar file JS diunduh hanya ketika pengguna menekan tombol klik pertama di dalam halaman',
        'Agar seluruh variabel di dalam file JS otomatis tersimpan rapi di localStorage browser',
        'Agar pengiriman formulir HTML tidak perlu lagi memanggil perintah event.preventDefault()',
      ],
      correctIndex: 0,
      explanation:
        'Tanpa defer, script di <head> dijalankan sebelum <body> selesai dibaca sehingga querySelector sering mengembalikan null.',
    },
    {
      id: 'f07-q2',
      question: 'Apa perbedaan hasil document.querySelector(".kartu") dan document.querySelectorAll(".kartu")?',
      options: [
        'Keduanya mengembalikan daftar lengkap berisi seluruh elemen .kartu yang ditemukan di halaman',
        'querySelector mengembalikan 1 elemen pertama (atau null), sedangkan querySelectorAll mengembalikan daftar (NodeList)',
        'querySelectorAll hanya bisa dipakai untuk selektor ID (#) sedangkan querySelector khusus class (.)',
        'querySelector otomatis menyembunyikan elemen .kartu lain yang tidak cocok pada urutan pertama',
      ],
      correctIndex: 1,
      explanation:
        'Gunakan querySelector jika butuh satu elemen saja, dan querySelectorAll jika perlu menghitung atau menelusuri semua elemen dengan selektor tersebut.',
    },
    {
      id: 'f07-q3',
      question:
        'Cara paling tepat untuk mengaktifkan kembali tombol yang sebelumnya dinonaktifkan dengan setAttribute("disabled", "true") adalah...',
      options: [
        'Memanggil tombol.setAttribute("disabled", "false") agar nilai teksnya berubah menjadi false',
        'Memanggil tombol.classList.remove("disabled") agar kelas CSS pengunci tombol langsung dicabut',
        'Memanggil tombol.removeAttribute("disabled") agar atribut disabled benar-benar dihapus dari tag',
        'Memanggil tombol.setAttribute("enabled", "true") untuk menimpa status atribut tombol sebelumnya',
      ],
      correctIndex: 2,
      explanation:
        'Di HTML, keberadaan atribut disabled saja sudah mengunci tombol walau nilainya "false". Gunakan removeAttribute("disabled") untuk membukanya kembali.',
    },
    {
      id: 'f07-q4',
      question:
        'Mengapa kita sebaiknya menulis wadah.textContent = "" di awal fungsi renderKeranjang()?',
      options: [
        'Untuk mengosongkan isi data di dalam array keranjang sebelum proses perhitungan ulang dimulai',
        'Untuk menghapus seluruh event listener klik yang pernah dipasang pada wadah daftar keranjang',
        'Untuk membersihkan data kunci keranjang yang tersimpan di localStorage setiap kali halaman dibuka',
        'Untuk mencegah baris item lama dan baru menumpuk ganda saat fungsi render dipanggil ulang',
      ],
      correctIndex: 3,
      explanation:
        'Tanpa mengosongkan wadah terlebih dahulu, setiap panggilan append() akan menambahkan baris baru di bawah baris lama sehingga daftar tampak terduplikasi.',
    },
    {
      id: 'f07-q5',
      question:
        'Ketika menampilkan nama produk hasil ketikan pengguna ke layar, mengapa createElement + textContent lebih aman daripada innerHTML?',
      options: [
        'Karena innerHTML tidak dapat menampilkan karakter huruf besar, simbol mata uang, maupun angka',
        'Karena textContent memperlakukan input sebagai teks biasa sehingga tag HTML tidak dieksekusi browser',
        'Karena textContent otomatis memvalidasi agar kotak input tidak boleh kosong atau berisi spasi saja',
        'Karena createElement secara otomatis merapikan gaya CSS tanpa perlu memanggil classList.add()',
      ],
      correctIndex: 1,
      explanation:
        'Memakai textContent mencegah teks berisi tanda <...> ditafsirkan sebagai elemen HTML atau skrip berbahaya.',
    },
    {
      id: 'f07-q6',
      question:
        'Apa yang terjadi jika kita lupa memanggil event.preventDefault() di dalam handler event submit pada <form>?',
      options: [
        'Browser otomatis membatalkan aksi reload bila mendeteksi adanya listener submit di JavaScript',
        'Tombol Enter di dalam kotak input tidak memicu event submit sehingga hanya tombol klik yang jalan',
        'Browser menjalankan aksi bawaan yaitu me-reload halaman sehingga data keranjang di memori hilang',
        'Nilai input.value di dalam form berubah menjadi null sebelum fungsi handler selesai dijalankan',
      ],
      correctIndex: 2,
      explanation:
        'Perilaku bawaan submit form HTML adalah memuat ulang halaman. Panggil event.preventDefault() di baris pertama agar JS dapat memproses data dengan tenang.',
    },
    {
      id: 'f07-q7',
      question:
        'Pada pola Event Delegation, mengapa kita memasang satu listener click di <ul> induk lalu memanggil event.target.closest("button")?',
      options: [
        'Agar satu listener tetap sanggup menangani tombol yang baru dibuat dinamis berkat Event Bubbling',
        'Agar klik pada teks biasa di dalam <li> tetap ikut menjalankan aksi tombol hapus secara otomatis',
        'Agar fungsi event.stopPropagation() berjalan di semua elemen anak tanpa perlu dipanggil manual',
        'Agar tombol yang diklik langsung dihapus dari DOM setelah listener selesai dijalankan satu kali',
      ],
      correctIndex: 0,
      explanation:
        'Klik pada tombol merambat naik (bubbling) ke <ul> induk. Dengan closest("button"), kita aman mendeteksi tombol meski isinya berubah atau baru ditambahkan.',
    },
    {
      id: 'f07-q8',
      question: 'Apa tipe data asli dari inputHarga.value pada elemen <input type="number">?',
      options: [
        'Selalu number apabila pengguna mengetik digit angka yang valid ke dalam kotak input tersebut',
        'Berubah menjadi null secara otomatis saat kotak input dibiarkan kosong tanpa diisi karakter',
        'Berubah menjadi NaN secara otomatis apabila pengguna tidak sengaja mengetik huruf di kotak input',
        'Selalu string sehingga perlu dicek kosong, dikonversi dengan Number(), dan dicek Number.isNaN()',
      ],
      correctIndex: 3,
      explanation:
        'Semua nilai .value dari input HTML selalu bertipe string. Wajib trim, cek kosong, lalu konversi ke Number() sebelum melakukan perhitungan matematika.',
    },
    {
      id: 'f07-q9',
      question:
        'Apa akibatnya jika kita menjalankan localStorage.setItem("keranjang", keranjang) langsung pada array of objects tanpa JSON.stringify()?',
      options: [
        'Array tersimpan rapi lengkap beserta seluruh propertinya sehingga dapat langsung dibaca ulang',
        'Array diubah paksa menjadi teks seperti "[object Object]" karena localStorage hanya menyimpan string',
        'Browser otomatis memanggil JSON.stringify() di belakang layar lalu memberi peringatan di console',
        'Perintah setItem() dilewati diam-diam sehingga kunci "keranjang" bernilai null saat getItem()',
      ],
      correctIndex: 1,
      explanation:
        'localStorage hanya menerima string. Selalu gunakan JSON.stringify() saat setItem() dan JSON.parse() saat getItem().',
    },
    {
      id: 'f07-q10',
      question:
        'Saat pengunjung pertama kali membuka aplikasi, localStorage.getItem("tokokarsa_keranjang") mengembalikan null. Tindakan mana yang paling tepat?',
      options: [
        'Langsung memanggil keranjang.forEach(...) karena null dianggap sama seperti array kosong []',
        'Memanggil JSON.parse(mentah) langsung tanpa pengecekan lalu mengubah hasilnya menjadi string',
        'Mengecek if (!mentah) { return []; } sebelum JSON.parse(mentah), lalu memastikan Array.isArray()',
        'Menghapus seluruh isi localStorage memakai removeItem() setiap kali halaman selesai dimuat',
      ],
      correctIndex: 2,
      explanation:
        'Guard null dan pengecekan Array.isArray() memastikan aplikasi mulai dengan keranjang kosong yang aman pada kunjungan pertama.',
    },
  ],
};
