import type { RawPhaseModule } from '../../types';

export const PHASE_F11: RawPhaseModule = {
  id: 11,
  blockId: 'C',
  status: 'ready',
  layer: 'Blok C · Frontend Modern',
  title: 'React Dasar',
  shortTitle: 'React Dasar',
  subtitle:
    'Memahami paradigma deklaratif React & setup Vite, aturan JSX dan pemecahan komponen, Props & children, useState (updater function, immutability, batching), conditional/list rendering dengan key stabil & derived state, controlled form, lifting state up & Thinking in React, hingga styling modern dengan Tailwind CSS v4.',
  estimatedMinutes: 1320,
  posMilestone: 'Layar kasir React + Tailwind (data dummy, tanpa backend)',
  objectives: [
    'Memahami mengapa React menggantikan manipulasi DOM manual dengan paradigma deklaratif UI = f(state) serta menyiapkan proyek React + TypeScript menggunakan Vite.',
    'Menulis JSX yang valid (satu root element/Fragment, className, htmlFor, kurung kurawal) dan memecah antarmuka menjadi komponen fungsional PascalCase yang rapi.',
    'Mengirim data turun lewat Props read-only yang bertipe ketat, mengirim aksi naik lewat callback, dan menyusun antarmuka modular dengan prop children.',
    'Mengelola ingatan hidup komponen memakai useState dengan pola immutability, functional updater anti-stale, serta memahami automatic batching.',
    'Menerapkan conditional rendering yang aman (menghindari bug angka 0), list rendering .map() dengan key stabil (sku/id), serta menghitung Derived State tanpa state duplikat.',
    'Membangun Controlled Form untuk pencarian & input uang tunai, menerapkan Lifting State Up (Thinking in React), serta menata layar kasir responsif dengan Tailwind CSS v4 dan DevTools.',
  ],
  simulatorId: 'react-state',
  simulatorTitle: 'Simulator Re-Render React, Controlled Input & Derived State',
  simulatorSubtitle:
    'Uji bagaimana perubahan state (pencarian dan keranjang) memicu re-render komponen secara deklaratif serta menghitung Derived State otomatis tanpa state duplikat.',
  submodules: [
    // =========================================================================
    // 11.1 — Kenapa React & Setup Vite
    // =========================================================================
    {
      id: 'f11-m1',
      code: '11.1',
      title: 'Kenapa React & Setup Vite (UI = f(state))',
      summary:
        'Setelah ini kamu bisa menjelaskan perbedaan manipulasi DOM manual (imperatif) vs React (deklaratif), alur Virtual DOM & Reconciliation, serta menyiapkan proyek React + TypeScript dengan Vite.',
      estimatedMinutes: 150,
      paragraphs: [
        'Pada F07 kita membangun keranjang belanja dengan JavaScript murni di browser. Setiap kali kasir menambah 1 bungkus kopi, kita harus mencari elemen daftar dengan `document.querySelector`, membuat elemen `<li>` baru, lalu mencari elemen subtotal dan tombol bayar untuk memperbarui teksnya satu per satu. Cara ini disebut **imperatif**: kita memberi instruksi langkah demi langkah *bagaimana* cara mengubah halaman. Saat tampilan makin ramai, satu elemen yang lupa diperbarui akan menimbulkan angka tidak sinkron.',
        'React memperkenalkan cara berpikir **deklaratif** yang diringkas dengan rumus sederhana: `UI = f(state)`. Artinya, tampilan (UI) adalah hasil langsung dari kondisi data saat ini (state). Anda cukup mendeskripsikan bentuk tampilan untuk setiap kemungkinan data, tanpa menyentuh DOM asli secara manual. Saat data berubah, React membuat deskripsi tampilan baru di memori (**Virtual DOM**), membandingkannya dengan deskripsi sebelumnya (**Reconciliation / Diffing**), lalu memperbarui *hanya* bagian DOM asli yang benar-benar berubah.',
        'Untuk memulai proyek React + TypeScript di laptop tanpa konfigurasi rumit, industri modern memakai **Vite**. Vite menyalakan server pengembangan lokal yang sangat cepat (Hot Module Replacement / HMR), sehingga perubahan kode langsung terlihat di browser tanpa memuat ulang seluruh halaman dari nol. Perintah standarnya adalah `npm create vite@latest nama-proyek -- --template react-ts`, lalu masuk ke folder proyek, jalankan `npm install`, dan `npm run dev`.',
        'Di dalam proyek Vite + React, ada dua file awal yang paling penting: `index.html` yang hanya berisi satu wadah `<div id="root"></div>`, dan `src/main.tsx` yang memasang aplikasi React ke dalam wadah tersebut memakai `createRoot(document.getElementById("root")!).render(<App />)`. Mulai titik itu, seluruh tampilan aplikasi dikendalikan oleh React.',
      ],
      analogy:
        'Bayangkan papan skor digital di stadion. Di cara manual (imperatif), petugas harus naik tangga dan mencabut lalu memasang lampu angka satu per satu. Di cara React (deklaratif), petugas cukup mengetik angka skor baru ke komputer pusat, lalu papan skor otomatis menghitung lampu mana saja yang perlu menyala atau padam.',
      bullets: [
        'Imperatif (F07): memerintah DOM langkah demi langkah; rentan lupa menyinkronkan satu bagian layar.',
        'Deklaratif (React): cukup tulis aturan `UI = f(state)`; React mengurus pembaruan DOM lewat Virtual DOM & Reconciliation.',
        'Vite membuat proyek React + TypeScript dengan perintah `npm create vite@latest kasir-react -- --template react-ts`.',
        'File `src/main.tsx` adalah jembatan awal yang menempelkan komponen utama `<App />` ke `<div id="root"></div>` di `index.html`.',
      ],
      table: {
        caption: 'Perbandingan Vanilla DOM (F07) vs React (F11)',
        headers: ['Aspek', 'Vanilla JS / DOM (F07)', 'React Deklaratif (F11)'],
        rows: [
          ['Cara ubah layar', 'Cari elemen lalu ubah manual', 'Ubah data; React hitung ulang tampilan'],
          ['Risiko tidak sinkron', 'Tinggi saat banyak panel terhubung', 'Rendah karena satu sumber data'],
          ['Pembaruan DOM', 'Manual atau ganti seluruh daftar', 'Otomatis lewat diffing Virtual DOM'],
          ['Struktur file', 'Biasanya 1 script panjang', 'Dipecah menjadi komponen kecil'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Titik Masuk Proyek Vite + React (src/main.tsx)',
        language: 'tsx',
        caption: 'Klik tiap baris untuk memahami bagaimana React menempel ke halaman HTML kosong milik Vite.',
        lines: [
          {
            code: 'import { StrictMode } from "react";',
            syntaxFocus: 'StrictMode',
            explanation: 'Mengimpor alat bantu pengembangan React yang membantu mendeteksi pola kode kurang aman.',
            whyUsed: 'Hanya aktif saat mode development; tidak menambah beban maupun mengubah hasil produksi.',
          },
          {
            code: 'import { createRoot } from "react-dom/client";',
            syntaxFocus: 'createRoot',
            explanation: 'Mengimpor fungsi React 18/19 untuk membuat akar (root) pohon tampilan di browser.',
            whyUsed: 'Menjadi penghubung resmi antara React dan DOM browser asli.',
          },
          {
            code: 'import "./index.css";',
            syntaxFocus: 'Import CSS lewat Vite',
            explanation: 'Memuat gaya CSS global proyek langsung dari modul JavaScript.',
            whyUsed: 'Vite otomatis menyuntikkan CSS saat dev dan membundelnya rapi saat build produksi.',
          },
          {
            code: 'import App from "./App";',
            syntaxFocus: 'Komponen utama App',
            explanation: 'Mengimpor fungsi komponen induk aplikasi yang biasanya berada di src/App.tsx.',
            whyUsed: 'Menjadi titik awal seluruh pohon antarmuka TokoKarsa POS.',
          },
          {
            code: 'const rootEl = document.getElementById("root");',
            syntaxFocus: 'document.getElementById("root")',
            explanation: 'Satu-satunya pemanggilan pencarian DOM manual di seluruh aplikasi React.',
            whyUsed: 'Mencari wadah kosong <div id="root"></div> yang ada di file index.html.',
          },
          {
            code: 'if (!rootEl) throw new Error("Elemen #root tidak ditemukan");',
            syntaxFocus: 'Guard null TypeScript',
            explanation: 'Memastikan wadah HTML benar-benar ada sebelum React mulai merender.',
            whyUsed: 'Memenuhi pemeriksaan strict null TypeScript tanpa menipu kompiler dengan tanda seru (!).',
          },
          {
            code: 'createRoot(rootEl).render(<StrictMode><App /></StrictMode>);',
            syntaxFocus: 'render(<StrictMode><App /></StrictMode>)',
            explanation: 'Menyerahkan kendali penuh wadah #root kepada React untuk menggambar komponen App.',
            whyUsed: 'Setelah baris ini berjalan, seluruh pembaruan tampilan ditangani oleh React.',
          },
        ],
      },
      exercises: [
        {
          id: 'f11-m1-ex1',
          title: 'Fungsi Tampilan Murni: UI = f(state)',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi murni `renderBadgeStok(stok: number): string` agar mengembalikan teks `"HABIS"` jika `stok <= 0`, `"MENIPIS"` jika `stok <= 3`, dan `"TERSEDIA"` untuk stok di atas 3.',
          starterCode: `function renderBadgeStok(stok: number): string {
  // Tulis logika deklaratif berdasarkan nilai stok
  return "";
}

console.log(renderBadgeStok(0));
console.log(renderBadgeStok(2));
console.log(renderBadgeStok(10));`,
          expectedOutput: ['HABIS', 'MENIPIS', 'TERSEDIA'],
          hints: [
            'Periksa kondisi paling ketat dulu: apakah stok <= 0?',
            'Jika bukan, periksa apakah stok <= 3 untuk mengembalikan "MENIPIS".',
          ],
          solution: `function renderBadgeStok(stok: number): string {
  if (stok <= 0) return "HABIS";
  if (stok <= 3) return "MENIPIS";
  return "TERSEDIA";
}

console.log(renderBadgeStok(0));
console.log(renderBadgeStok(2));
console.log(renderBadgeStok(10));`,
        },
        {
          id: 'f11-m1-ex2',
          title: 'Ringkasan Layar Deklaratif dari Satu Objek Data',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Lengkapi fungsi `buildCashierSummary(data: KasirData): string` untuk menghitung total dari `data.itemCount * data.unitPrice`, lalu kembalikan ringkasan dengan format polos `"item: <itemCount> | total: <total>"` agar hasilnya seragam di semua komputer.',
          starterCode: `interface KasirData {
  itemCount: number;
  unitPrice: number;
}

function buildCashierSummary(data: KasirData): string {
  // Hitung total langsung dari data, lalu kembalikan format "item: X | total: Y"
  return "";
}

console.log(buildCashierSummary({ itemCount: 0, unitPrice: 18000 }));
console.log(buildCashierSummary({ itemCount: 3, unitPrice: 18000 }));`,
          expectedOutput: ['item: 0 | total: 0', 'item: 3 | total: 54000'],
          hints: [
            'Total adalah data.itemCount * data.unitPrice.',
            'Gunakan template literal: `item: ${data.itemCount} | total: ${total}`.',
          ],
          solution: `interface KasirData {
  itemCount: number;
  unitPrice: number;
}

function buildCashierSummary(data: KasirData): string {
  const total = data.itemCount * data.unitPrice;
  return \`item: \${data.itemCount} | total: \${total}\`;
}

console.log(buildCashierSummary({ itemCount: 0, unitPrice: 18000 }));
console.log(buildCashierSummary({ itemCount: 3, unitPrice: 18000 }));`,
        },
        {
          id: 'f11-m1-ex3',
          title: 'Simulasi Diffing: Deteksi Hanya Bagian yang Berubah',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Mirip cara kerja Reconciliation, lengkapi `findChangedKeys(prev: UiSnapshot, next: UiSnapshot): string[]` agar mengembalikan daftar nama properti (`"judul"`, `"totalText"`, `"tombolAktif"`) yang nilainya berbeda antara tampilan lama dan baru.',
          starterCode: `interface UiSnapshot {
  judul: string;
  totalText: string;
  tombolAktif: boolean;
}

function findChangedKeys(prev: UiSnapshot, next: UiSnapshot): string[] {
  const changed: string[] = [];
  // Bandingkan tiap properti dan masukkan nama properti yang berubah ke array changed
  return changed;
}

const lama: UiSnapshot = { judul: "TokoKarsa", totalText: "Rp 0", tombolAktif: false };
const baru: UiSnapshot = { judul: "TokoKarsa", totalText: "Rp 45.000", tombolAktif: true };
console.log(findChangedKeys(lama, baru).join(", "));`,
          expectedOutput: ['totalText, tombolAktif'],
          hints: [
            'Cek masing-masing: prev.judul !== next.judul, prev.totalText !== next.totalText, prev.tombolAktif !== next.tombolAktif.',
            'Jika berbeda, panggil changed.push("namaProperti").',
          ],
          solution: `interface UiSnapshot {
  judul: string;
  totalText: string;
  tombolAktif: boolean;
}

function findChangedKeys(prev: UiSnapshot, next: UiSnapshot): string[] {
  const changed: string[] = [];
  if (prev.judul !== next.judul) changed.push("judul");
  if (prev.totalText !== next.totalText) changed.push("totalText");
  if (prev.tombolAktif !== next.tombolAktif) changed.push("tombolAktif");
  return changed;
}

const lama: UiSnapshot = { judul: "TokoKarsa", totalText: "Rp 0", tombolAktif: false };
const baru: UiSnapshot = { judul: "TokoKarsa", totalText: "Rp 45.000", tombolAktif: true };
console.log(findChangedKeys(lama, baru).join(", "));`,
        },
      ],
      pitfalls: [
        {
          title: 'Tetap mencoba mencari elemen dengan document.querySelector di dalam komponen React',
          mistake: 'Mengubah teks DOM secara manual membuat data di React dan tampilan asli di layar saling bertabrakan saat React menggambar ulang.',
          industryFix: 'Biarkan React yang mengelola isi elemen di dalam #root; kita cukup mengubah data dan mendeskripsikan bentuk tampilan.',
        },
        {
          title: 'Lupa menjalankan npm install setelah membuat proyek Vite',
          mistake: 'Langsung mengetik npm run dev sesudah create vite sehingga muncul error "vite is not recognized".',
          industryFix: 'Selalu masuk ke folder proyek baru, jalankan npm install untuk mengunduh paket, baru jalankan npm run dev.',
        },
      ],
    },

    // =========================================================================
    // 11.2 — JSX & Komponen
    // =========================================================================
    {
      id: 'f11-m2',
      code: '11.2',
      title: 'JSX & Komponen Fungsional',
      summary:
        'Setelah ini kamu bisa menjelaskan cara kerja JSX, menerapkan aturan wajib JSX (PascalCase, satu root/Fragment, className, htmlFor, kurung kurawal), serta memecah UI besar menjadi komponen kecil.',
      estimatedMinutes: 150,
      paragraphs: [
        'Di file `.tsx`, kamu akan melihat kode yang tampak seperti HTML ditulis langsung di dalam fungsi TypeScript. Sintaks ini disebut **JSX (JavaScript XML)**. JSX sebenarnya bukan HTML asli—saat Vite membangun aplikasi, setiap tag JSX diubah menjadi objek JavaScript biasa yang menggambarkan elemen apa yang ingin ditampilkan di layar.',
        'Karena JSX adalah JavaScript, ada beberapa aturan wajib yang membedakannya dari HTML biasa. Pertama, **satu nilai kembalian root**: sebuah komponen hanya boleh mengembalikan satu tag pembungkus utama; jika ada dua elemen sejajar, bungkus dengan **React Fragment** `<>...</>` tanpa menambah `<div>` tak perlu. Kedua, **nama atribut camelCase**: gunakan `className` (bukan `class` karena `class` adalah kata kunci JS) dan `htmlFor` (bukan `for`). Ketiga, **semua tag wajib ditutup**, termasuk tag tunggal seperti `<img />` dan `<input />`.',
        'Untuk menyisipkan data atau ekspresi JavaScript ke dalam tampilan JSX, gunakan sepasang kurung kurawal `{ ... }`, misalnya `<h3>{namaProduk}</h3>`. Kabar baiknya, React secara otomatis mengamankan teks di dalam kurung kurawal (*auto-escaping*) sehingga karakter `<` atau `>` dalam nama produk tidak berubah menjadi tag HTML berbahaya.',
        '**Komponen** adalah fungsi TypeScript yang mengembalikan JSX. Aturan emasnya: nama fungsi komponen **wajib diawali huruf besar (PascalCase)**, misalnya `HeaderToko` atau `ProductCard`. Jika ditulis huruf kecil (`productCard`), React mengiranya tag HTML bawaan browser sehingga tidak memanggil fungsi buatanmu.',
      ],
      analogy:
        'Bayangkan komponen React seperti balok Lego yang bisa diberi nama. Alih-alih membangun seluruh rumah kasir dari 500 bata lepas di satu file raksasa, kamu merakit balok `HeaderKasir`, `KartuProduk`, dan `PanelStruk`, lalu menyusunnya kembali di `App`.',
      bullets: [
        'Nama komponen wajib PascalCase (`ProductCard`, bukan `productCard`) agar React mengenalinya sebagai komponen.',
        'Kembalikan satu root element; gunakan Fragment `<> ... </>` untuk membungkus elemen sejajar tanpa menambah `<div>` ekstra.',
        'Gunakan `className` (bukan `class`), `htmlFor` (bukan `for`), dan selalu tutup tag tunggal (`<input />`, `<img />`).',
        'Kurung kurawal `{ ... }` di JSX hanya menerima ekspresi yang menghasilkan nilai (variabel, hitungan, ternary), bukan pernyataan `if`/`for` langsung.',
      ],
      table: {
        caption: 'Perbedaan Atribut HTML Biasa vs JSX',
        headers: ['HTML Biasa (F02)', 'JSX di React (.tsx)', 'Alasan'],
        rows: [
          ['`class="kartu"`', '`className="kartu"`', '`class` adalah kata kunci JS'],
          ['`for="cari-sku"`', '`htmlFor="cari-sku"`', '`for` adalah kata kunci perulangan JS'],
          ['`<input type="text">`', '`<input type="text" />`', 'Semua tag JSX wajib ditutup eksplisit'],
          ['`onclick="simpan()"`', '`onClick={simpan}`', 'Event JSX memakai camelCase & referensi fungsi'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Komponen Sederhana & Aturan JSX',
        language: 'tsx',
        caption: 'Perhatikan nama PascalCase, Fragment, className, htmlFor, dan ekspresi kurung kurawal.',
        lines: [
          {
            code: 'export function HeaderToko() {',
            syntaxFocus: 'PascalCase export function',
            explanation: 'Mendefinisikan komponen bernama HeaderToko yang diawali huruf kapital.',
            whyUsed: 'Agar bisa diimpor di App.tsx dan dibedakan React dari tag HTML bawaan.',
          },
          {
            code: '  const namaToko = "TokoKarsa";',
            syntaxFocus: 'Variabel lokal dalam komponen',
            explanation: 'Menyimpan data teks sementara yang akan disisipkan ke dalam markup JSX.',
            whyUsed: 'Nilai bisa ditampilkan langsung lewat kurung kurawal tanpa concat string HTML.',
          },
          {
            code: '  return (',
            syntaxFocus: 'return ( ... )',
            explanation: 'Tanda kurung membungkus beberapa baris JSX agar tidak terpotong oleh titik koma otomatis JS.',
            whyUsed: 'Menjaga keterbacaan struktur pohon tampilan.',
          },
          {
            code: '    <>',
            syntaxFocus: 'React Fragment pembuka',
            explanation: 'Membungkus header dan label pencarian tanpa menciptakan elemen <div> tambahan di DOM.',
            whyUsed: 'Memenuhi aturan satu root element sambil menjaga HTML tetap bersih.',
          },
          {
            code: '      <header className="kepala-toko">',
            syntaxFocus: 'className',
            explanation: 'Memakai className alih-alih class untuk menempelkan nama kelas CSS.',
            whyUsed: 'Menghindari bentrok dengan kata kunci class milik JavaScript.',
          },
          {
            code: '        <h1>{namaToko} POS</h1>',
            syntaxFocus: 'Ekspresi JSX {namaToko}',
            explanation: 'Menyisipkan isi variabel namaToko secara aman ke dalam elemen heading.',
            whyUsed: 'React otomatis melakukan escaping teks sehingga aman dari injeksi tag HTML.',
          },
          {
            code: '      </header>',
            syntaxFocus: 'Penutup tag semantik',
            explanation: 'Menutup tag pembungkus <header>.',
            whyUsed: 'Struktur JSX wajib simetris antara tag pembuka dan penutup.',
          },
          {
            code: '      <label htmlFor="cari-produk">Cari Produk</label>',
            syntaxFocus: 'htmlFor',
            explanation: 'Mengikat label dengan input berdasarkan id agar ramah aksesibilitas.',
            whyUsed: 'Di JSX, atribut HTML for harus ditulis htmlFor.',
          },
          {
            code: '      <input id="cari-produk" type="search" />',
            syntaxFocus: 'Tag tunggal tertutup sendiri />',
            explanation: 'Menutup tag input secara eksplisit dengan garis miring sebelum tanda kurung siku.',
            whyUsed: 'JSX menolak tag yang dibiarkan terbuka tanpa pasangan penutup.',
          },
          {
            code: '    </>',
            syntaxFocus: 'React Fragment penutup',
            explanation: 'Menutup wadah virtual Fragment.',
            whyUsed: 'Menyatukan seluruh elemen yang dikembalikan komponen HeaderToko.',
          },
          {
            code: '  );',
            syntaxFocus: 'Akhir return',
            explanation: 'Mengakhiri deskripsi tampilan komponen.',
            whyUsed: 'React membaca deskripsi ini untuk proses rendering.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup fungsi komponen',
            explanation: 'Menutup definisi fungsi HeaderToko.',
            whyUsed: 'Komponen siap dipakai ulang seperti tag <HeaderToko />.',
          },
        ],
      },
      exercises: [
        {
          id: 'f11-m2-ex1',
          title: 'Representasi Elemen Virtual (Cara Kerja JSX)',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Di balik layar, JSX diubah menjadi objek elemen virtual. Lengkapi `createVirtualElement(tag, className, text)` agar mengembalikan objek `{ tag, props: { className }, text }`, lalu cetak JSON-nya.',
          starterCode: `interface VirtualEl {
  tag: string;
  props: { className: string };
  text: string;
}

function createVirtualElement(tag: string, className: string, text: string): VirtualEl {
  // Kembalikan objek VirtualEl sesuai parameter
  return { tag: "", props: { className: "" }, text: "" };
}

const el = createVirtualElement("h3", "judul-produk", "Kopi Arabika");
console.log(JSON.stringify(el));`,
          expectedOutput: ['{"tag":"h3","props":{"className":"judul-produk"},"text":"Kopi Arabika"}'],
          hints: [
            'Gunakan shorthand object atau tulis lengkap tag: tag, props: { className: className }, text: text.',
          ],
          solution: `interface VirtualEl {
  tag: string;
  props: { className: string };
  text: string;
}

function createVirtualElement(tag: string, className: string, text: string): VirtualEl {
  return { tag, props: { className }, text };
}

const el = createVirtualElement("h3", "judul-produk", "Kopi Arabika");
console.log(JSON.stringify(el));`,
        },
        {
          id: 'f11-m2-ex2',
          title: 'Pemeriksa Aturan Nama Komponen & Atribut JSX',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Lengkapi `checkJsxRule(componentName: string, attrName: string): string`: kembalikan `"ERROR_NAME"` jika huruf pertama `componentName` bukan huruf besar (A–Z), `"ERROR_ATTR"` jika `attrName` adalah `"class"` atau `"for"`, selain itu `"OK"`.',
          starterCode: `function checkJsxRule(componentName: string, attrName: string): string {
  // 1. Cek apakah huruf pertama componentName adalah huruf kapital
  // 2. Cek apakah attrName bernilai "class" atau "for"
  // 3. Jika lolos semua, kembalikan "OK"
  return "";
}

console.log(checkJsxRule("kartuProduk", "className"));
console.log(checkJsxRule("KartuProduk", "class"));
console.log(checkJsxRule("KartuProduk", "for"));
console.log(checkJsxRule("KartuProduk", "htmlFor"));`,
          expectedOutput: ['ERROR_NAME', 'ERROR_ATTR', 'ERROR_ATTR', 'OK'],
          hints: [
            'Untuk mengecek huruf pertama kapital: const first = componentName[0] ?? ""; lalu first !== first.toUpperCase() || first === first.toLowerCase().',
            'Cek attrName === "class" || attrName === "for".',
          ],
          solution: `function checkJsxRule(componentName: string, attrName: string): string {
  const first = componentName[0] ?? "";
  if (first !== first.toUpperCase() || first === first.toLowerCase()) {
    return "ERROR_NAME";
  }
  if (attrName === "class" || attrName === "for") {
    return "ERROR_ATTR";
  }
  return "OK";
}

console.log(checkJsxRule("kartuProduk", "className"));
console.log(checkJsxRule("KartuProduk", "class"));
console.log(checkJsxRule("KartuProduk", "for"));
console.log(checkJsxRule("KartuProduk", "htmlFor"));`,
        },
        {
          id: 'f11-m2-ex3',
          title: 'Fungsi Tampilan Komponen Data dengan Auto-Escaping',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Seperti perilaku aman JSX terhadap teks berbahaya, lengkapi `escapeText(raw: string): string` (ubah `<` menjadi `&lt;` dan `>` menjadi `&gt;`) lalu gunakan di `productCardText(sku, name, price)` agar mengembalikan `"[SKU] <nama aman> - Rp <price>"`.',
          starterCode: `function escapeText(raw: string): string {
  // Ganti semua "<" dengan "&lt;" dan ">" dengan "&gt;"
  return raw;
}

function productCardText(sku: string, name: string, price: number): string {
  const safeName = escapeText(name);
  return "";
}

console.log(productCardText("KPI-01", "Kopi <Spesial>", 45000));`,
          expectedOutput: ['[KPI-01] Kopi &lt;Spesial&gt; - Rp 45000'],
          hints: [
            'Gunakan raw.replace(/</g, "&lt;").replace(/>/g, "&gt;").',
            'Kembalikan `[${sku}] ${safeName} - Rp ${price}`.',
          ],
          solution: `function escapeText(raw: string): string {
  return raw.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function productCardText(sku: string, name: string, price: number): string {
  const safeName = escapeText(name);
  return \`[\${sku}] \${safeName} - Rp \${price}\`;
}

console.log(productCardText("KPI-01", "Kopi <Spesial>", 45000));`,
        },
      ],
      pitfalls: [
        {
          title: 'Menulis nama komponen dengan huruf kecil (function kartuProduk)',
          mistake: 'Saat dipanggil sebagai <kartuProduk />, React mengira itu tag HTML asing dan mengabaikan fungsi komponen buatanmu.',
          industryFix: 'Selalu awali nama komponen dengan huruf kapital (PascalCase): function KartuProduk().',
        },
        {
          title: 'Mengembalikan dua elemen sejajar tanpa pembungkus root',
          mistake: 'Menulis return (<h1>A</h1><p>B</p>) langsung menghasilkan error sintaks karena fungsi JS hanya bisa mengembalikan satu nilai.',
          industryFix: 'Bungkus elemen sejajar dengan Fragment <> ... </> atau elemen semantik yang sesuai.',
        },
      ],
    },

    // =========================================================================
    // 11.3 — Props & children
    // =========================================================================
    {
      id: 'f11-m3',
      code: '11.3',
      title: 'Props & Komposisi dengan children',
      summary:
        'Setelah ini kamu bisa mengirim data dari komponen induk ke anak lewat Props bertipe TypeScript, menjaga Props tetap read-only, mengirim event naik lewat callback, dan memakai prop children.',
      estimatedMinutes: 150,
      paragraphs: [
        'Agar satu komponen `ProductCard` bisa dipakai menampilkan Kopi Arabika, Teh Melati, dan Roti Sourdough dengan isi berbeda, kita mengirim data lewat **Props** (singkatan dari *properties*). Di JSX, props terlihat seperti atribut HTML: `<ProductCard sku="KPI-01" name="Kopi Arabika" price={45000} />`. Di dalam fungsi komponen, semua nilai tersebut diterima sebagai satu objek parameter.',
        'Aturan sakral React adalah **One-Way Data Flow** (aliran data satu arah dari Induk turun ke Anak) dan **Props bersifat Read-Only** (hanya baca). Komponen anak dilarang mengubah props langsung seperti `props.price = 0`. Jika komponen anak perlu memberi tahu induk bahwa sebuah tombol diklik, induk mengirim fungsi **callback** lewat props (misalnya `onAdd: (sku: string) => void`), lalu anak cukup memanggil `onAdd(sku)` saat tombol ditekan.',
        'Dengan TypeScript, kita mendefinisikan kontrak props lewat `interface` atau `type`. Properti yang boleh tidak diisi diberi tanda `?` (opsional), lalu diberi nilai default saat destructuring parameter, misalnya `function ProductCard({ badge = "Reguler" }: ProductCardProps)`.',
        'Saat membuat komponen pembungkus seperti kotak panel atau kartu bagian, kita tidak ingin membatasi isinya hanya teks biasa. React menyediakan prop bawaan khusus bernama **`children`** bertipe `ReactNode`. Apa pun yang ditaruh di antara tag pembuka dan penutup `<PanelBox title="Katalog">...isi bebas...</PanelBox>` otomatis masuk ke prop `children`. Pola komposisi ini jauh lebih luwes daripada mengirim puluhan props teks.',
      ],
      analogy:
        'Props seperti formulir pesanan cetak yang diberikan manajer (komponen Induk) kepada staf (komponen Anak). Staf boleh membaca formulir itu untuk bekerja, tetapi tidak boleh mencoret-coret formulir asli milik manajer. Jika ada permintaan perubahan, staf mengangkat tangan melapor lewat saluran komunikasi (`callback`).',
      bullets: [
        'Data mengalir satu arah: Induk → Anak melalui Props; aksi mengalir naik: Anak → Induk melalui fungsi callback.',
        'Props bersifat read-only: jangan pernah mengubah properti objek props di dalam komponen anak.',
        'Gunakan tanda `?` dan nilai default saat destructuring untuk prop opsional (`badge = "Reguler"`).',
        'Gunakan prop `children: ReactNode` untuk komponen pembungkus (layout/kartu) yang isinya bisa berubah-ubah.',
      ],
      dissectedCode: {
        title: 'Bedah Props Read-Only, Callback & Komposisi children',
        language: 'tsx',
        caption: 'Lihat bagaimana PanelBox menerima children dan ProductCard mengirim event klik ke induk lewat callback.',
        lines: [
          {
            code: 'import type { ReactNode } from "react";',
            syntaxFocus: 'import type { ReactNode }',
            explanation: 'Mengimpor tipe khusus React untuk segala isi valid yang bisa dirender (JSX, teks, angka, null).',
            whyUsed: 'Kata kunci type memastikan impor dihapus bersih saat kompilasi ke JavaScript.',
          },
          {
            code: 'interface PanelBoxProps { title: string; children: ReactNode; }',
            syntaxFocus: 'Kontrak prop children',
            explanation: 'Menetapkan bahwa komponen pembungkus wajib menerima judul teks dan isi bebas di dalamnya.',
            whyUsed: 'Membuat komponen layout bisa dipakai ulang untuk panel Katalog maupun panel Struk.',
          },
          {
            code: 'export function PanelBox({ title, children }: PanelBoxProps) {',
            syntaxFocus: 'Destructuring { title, children }',
            explanation: 'Mengambil prop title dan children langsung di parameter fungsi komponen.',
            whyUsed: 'Kode lebih ringkas dan jelas prop apa saja yang dibutuhkan komponen.',
          },
          {
            code: '  return (<section><h2>{title}</h2>{children}</section>);',
            syntaxFocus: 'Render {children}',
            explanation: 'Menempatkan isi apa pun yang dikirim induk tepat di bawah judul <h2>.',
            whyUsed: 'Mendukung komposisi komponen yang fleksibel tanpa menumpuk props.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup PanelBox',
            explanation: 'Mengakhiri komponen pembungkus PanelBox.',
            whyUsed: 'Siap dipakai membungkus daftar produk atau ringkasan keranjang.',
          },
          {
            code: 'interface ProductCardProps {',
            syntaxFocus: 'interface ProductCardProps',
            explanation: 'Kontrak tipe data yang diterima komponen kartu produk.',
            whyUsed: 'Mencegah salah ketik nama prop atau lupa mengirim fungsi onAdd.',
          },
          {
            code: '  sku: string; name: string; price: number; badge?: string;',
            syntaxFocus: 'Properti opsional badge?: string',
            explanation: 'Data produk bersifat hanya baca; badge boleh dikosongkan oleh induk.',
            whyUsed: 'Memberi fleksibilitas tampilan tanpa memaksa semua produk memakai label promo.',
          },
          {
            code: '  onAdd: (sku: string) => void;',
            syntaxFocus: 'Callback prop onAdd',
            explanation: 'Fungsi kiriman induk yang dipanggil saat tombol tambah diklik.',
            whyUsed: 'Menjaga aliran data tetap satu arah.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup interface',
            explanation: 'Menutup kontrak ProductCardProps.',
            whyUsed: 'Tipe siap dipasang ke parameter fungsi.',
          },
          {
            code: 'export function ProductCard({ sku, name, price, badge = "Reguler", onAdd }: ProductCardProps) {',
            syntaxFocus: 'Nilai default badge = "Reguler"',
            explanation: 'Jika induk tidak mengirim badge, otomatis bernilai "Reguler".',
            whyUsed: 'Menghindari tampilan teks kosong atau undefined di layar kasir.',
          },
          {
            code: '  return (',
            syntaxFocus: 'return JSX',
            explanation: 'Mengembalikan tampilan kartu produk berdasarkan props.',
            whyUsed: 'Input props yang sama selalu menghasilkan tampilan yang sama.',
          },
          {
            code: '    <article><span>{badge}</span><h3>{name}</h3><p>Rp {price}</p>',
            syntaxFocus: 'Interpolasi props',
            explanation: 'Menampilkan label promo, nama barang, dan harga dari props.',
            whyUsed: 'Seluruh isi berasal dari data kiriman induk.',
          },
          {
            code: '      <button type="button" onClick={() => onAdd(sku)}>+ Tambah</button></article>',
            syntaxFocus: 'onClick={() => onAdd(sku)}',
            explanation: 'Membungkus pemanggilan onAdd(sku) dalam arrow function agar baru berjalan saat klik terjadi.',
            whyUsed: 'Jika ditulis onClick={onAdd(sku)}, fungsi langsung terpanggil ketika komponen digambar.',
          },
          {
            code: '  );',
            syntaxFocus: 'Penutup return',
            explanation: 'Mengakhiri JSX ProductCard.',
            whyUsed: 'Menutup deskripsi UI kartu produk.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup ProductCard',
            explanation: 'Mengakhiri definisi komponen.',
            whyUsed: 'Siap dipakai berulang kali di katalog.',
          },
        ],
      },
      exercises: [
        {
          id: 'f11-m3-ex1',
          title: 'Interface Props dengan Properti Opsional & Default',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Lengkapi `formatProductLabel({ sku, name, badge = "Reguler" }: ProductProps): string` agar mengembalikan `"[<badge>] <sku> - <name>"`. Pastikan ketika `badge` tidak dikirim, nilainya otomatis `"Reguler"`.',
          starterCode: `interface ProductProps {
  sku: string;
  name: string;
  badge?: string;
}

function formatProductLabel(props: ProductProps): string {
  // Gunakan destructuring dengan nilai default badge = "Reguler"
  return "";
}

console.log(formatProductLabel({ sku: "KPI-01", name: "Kopi Arabika" }));
console.log(formatProductLabel({ sku: "TEH-01", name: "Teh Melati", badge: "Promo" }));`,
          expectedOutput: ['[Reguler] KPI-01 - Kopi Arabika', '[Promo] TEH-01 - Teh Melati'],
          hints: [
            'Destructuring: const { sku, name, badge = "Reguler" } = props;',
            'Kembalikan `[${badge}] ${sku} - ${name}`.',
          ],
          solution: `interface ProductProps {
  sku: string;
  name: string;
  badge?: string;
}

function formatProductLabel({ sku, name, badge = "Reguler" }: ProductProps): string {
  return \`[\${badge}] \${sku} - \${name}\`;
}

console.log(formatProductLabel({ sku: "KPI-01", name: "Kopi Arabika" }));
console.log(formatProductLabel({ sku: "TEH-01", name: "Teh Melati", badge: "Promo" }));`,
        },
        {
          id: 'f11-m3-ex2',
          title: 'Props Read-Only & Mengirim Aksi lewat Callback',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Buat pemanggilan callback yang benar di dalam `simulateCardClick(props: CardProps)`: jangan mengubah `props.price`, tetapi panggil `props.onAdd(props.sku)`.',
          starterCode: `interface CardProps {
  readonly sku: string;
  readonly price: number;
  onAdd: (sku: string) => void;
}

function simulateCardClick(props: CardProps): void {
  // Laporkan klik ke induk dengan memanggil callback onAdd beserta sku
}

const logAksi: string[] = [];
simulateCardClick({
  sku: "ROT-01",
  price: 28000,
  onAdd: (sku) => logAksi.push(\`tambah:\${sku}\`),
});
console.log(logAksi.join(", "));`,
          expectedOutput: ['tambah:ROT-01'],
          hints: [
            'Panggil props.onAdd(props.sku); di dalam badan simulateCardClick.',
          ],
          solution: `interface CardProps {
  readonly sku: string;
  readonly price: number;
  onAdd: (sku: string) => void;
}

function simulateCardClick(props: CardProps): void {
  props.onAdd(props.sku);
}

const logAksi: string[] = [];
simulateCardClick({
  sku: "ROT-01",
  price: 28000,
  onAdd: (sku) => logAksi.push(\`tambah:\${sku}\`),
});
console.log(logAksi.join(", "));`,
        },
        {
          id: 'f11-m3-ex3',
          title: 'Komposisi Pola children untuk Pembungkus Panel',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Lengkapi `renderPanel(props: PanelProps): string` yang menggabungkan `title` dan setiap baris di array `children` menjadi format multi-baris: baris pertama `"=== <title> ==="`, diikuti setiap item `children` dengan awalan `"- "`.',
          starterCode: `interface PanelProps {
  title: string;
  children: readonly string[];
}

function renderPanel({ title, children }: PanelProps): string {
  // Kembalikan string dengan baris judul lalu daftar "- <item>"
  return "";
}

console.log(renderPanel({ title: "Katalog", children: ["Kopi", "Teh"] }));`,
          expectedOutput: ['=== Katalog ===', '- Kopi', '- Teh'],
          hints: [
            'Ubah setiap item children menjadi `- ${item}` memakai .map().',
            'Gabungkan [`=== ${title} ===`, ...baris].join("\\n").',
          ],
          solution: `interface PanelProps {
  title: string;
  children: readonly string[];
}

function renderPanel({ title, children }: PanelProps): string {
  const rows = children.map((child) => \`- \${child}\`);
  return [\`=== \${title} ===\`, ...rows].join("\\n");
}

console.log(renderPanel({ title: "Katalog", children: ["Kopi", "Teh"] }));`,
        },
      ],
      pitfalls: [
        {
          title: 'Menulis onClick={onAdd(sku)} tanpa arrow function',
          mistake: 'Fungsi onAdd langsung dieksekusi saat komponen sedang digambar (render), bukan menunggu tombol diklik pengguna.',
          industryFix: 'Kirim referensi fungsi (onClick={handleReset}) atau bungkus dengan arrow function: onClick={() => onAdd(sku)}.',
        },
        {
          title: 'Mencoba mengubah props secara langsung di dalam komponen anak',
          mistake: 'Menulis props.stock = props.stock - 1 melanggar aturan read-only dan tidak akan memicu pembaruan layar yang benar.',
          industryFix: 'Panggil fungsi callback dari induk (onAdd(sku)) agar komponen pemilik data yang memperbarui nilainya.',
        },
      ],
    },

    // =========================================================================
    // 11.4 — State & Event (useState, Updater Function, Batching)
    // =========================================================================
    {
      id: 'f11-m4',
      code: '11.4',
      title: 'State & Event (useState, Updater Function & Batching)',
      summary:
        'Setelah ini kamu bisa memakai hook useState, menjelaskan mengapa mutasi langsung gagal memperbarui layar, memakai functional updater anti-stale, serta memahami automatic batching.',
      estimatedMinutes: 180,
      paragraphs: [
        'Mengapa variabel biasa seperti `let qty = 0` tidak bisa dipakai menyimpan data keranjang di komponen React? Ada dua sebab: pertama, setiap kali React menggambar ulang komponen, seluruh fungsi dijalankan lagi dari atas sehingga variabel biasa akan di-reset kembali ke `0`. Kedua, mengubah variabel biasa tidak memberi tahu React bahwa layar perlu diperbarui. Solusinya adalah hook **`useState`**, misalnya `const [cart, setCart] = useState<CartItem[]>([])`. React menyimpan nilai state di luar fungsi komponen dan menjadwalkan render ulang setiap kali fungsi setter (`setCart`) dipanggil.',
        'Aturan terpenting `useState` adalah **Immutability** (jangan mengubah array/objek lama secara langsung). React membandingkan referensi memori lama dan baru memakai `Object.is`. Jika kamu memanggil `cart.push(item); setCart(cart);`, alamat memori array masih sama persis sehingga React mengira tidak ada perubahan dan tampilan layar membeku! Selalu buat array atau objek *baru* memakai spread (`[...prev, item]`), `.map()`, atau `.filter()`.',
        'Nilai state dalam satu siklus render bersifat seperti **snapshot** (foto diam). Jika kamu menulis `setCount(count + 1)` tiga kali berturut-turut dalam satu klik ketika `count` bernilai `0`, ketiganya membaca snapshot `0` yang sama sehingga hasil akhirnya tetap `1`, bukan `3`. Ketika nilai baru bergantung pada nilai sebelumnya, wajib gunakan **Functional Updater**: `setCount((prev) => prev + 1)`.',
        'React 18+ juga menerapkan **Automatic Batching**: jika dalam satu fungsi klik tombol kamu memanggil beberapa setter sekaligus (misalnya `setCart(...)` dan `setLastAdded("KPI-01")`), React tidak menggambar ulang layar berkali-kali, melainkan menggabungkannya menjadi satu kali render efisien di akhir event handler.',
      ],
      analogy:
        'Functional updater seperti menulis instruksi di buku antrean kasir: bukan "tulis angka 1 di papan" (mengandalkan foto lama), melainkan "baca angka paling terakhir di papan, lalu tambahkan 1". Walau 3 pesanan masuk beruntun dalam sekejap, tidak ada satu pun angka yang hilang.',
      bullets: [
        'Panggil `useState` di tingkat paling atas komponen (bukan di dalam `if` atau `for`).',
        'Jangan memutasi state langsung dengan `.push()` atau `.splice()`; buat salinan baru dengan spread, `.map()`, dan `.filter()`.',
        'Jika nilai baru bergantung pada nilai lama, selalu gunakan functional updater: `setCart((prev) => ...)`.',
        'Automatic Batching menggabungkan beberapa pembaruan state dalam satu klik menjadi satu siklus render.',
      ],
      table: {
        caption: 'Perbandingan Pembaruan State Array & Objek yang Salah vs Benar',
        headers: ['Operasi', 'Salah (Mutasi)', 'Benar (Immutabel)'],
        rows: [
          ['Tambah item', '`cart.push(item); setCart(cart);`', '`setCart((prev) => [...prev, item]);`'],
          ['Ubah qty', '`item.qty += 1; setCart(cart);`', '`setCart((prev) => prev.map((i) => i.sku === sku ? { ...i, qty: i.qty + 1 } : i));`'],
          ['Hapus item', '`cart.splice(idx, 1); setCart(cart);`', '`setCart((prev) => prev.filter((i) => i.sku !== sku));`'],
          ['Ubah properti objek', '`item.name = val; setItem(item);`', '`setItem((prev) => ({ ...prev, name: val }));`'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Handler Tambah Keranjang dengan useState & Functional Updater',
        language: 'tsx',
        caption: 'Pola immutabel aman saat kasir mengklik tombol tambah dengan sangat cepat.',
        lines: [
          {
            code: 'import { useState } from "react";',
            syntaxFocus: 'Import useState',
            explanation: 'Mengimpor hook useState bawaan React untuk menyimpan data hidup komponen.',
            whyUsed: 'Tanpa useState, perubahan data tidak akan diingat atau memicu render ulang.',
          },
          {
            code: 'const [cart, setCart] = useState<CartItem[]>([]);',
            syntaxFocus: 'useState<CartItem[]>([])',
            explanation: 'Mendeklarasikan state keranjang bertipe array CartItem dengan nilai awal kosong.',
            whyUsed: 'Generic <CartItem[]> mencegah TypeScript mengira array kosong bertipe never[].',
          },
          {
            code: 'const [lastSku, setLastSku] = useState("");',
            syntaxFocus: 'State tambahan (Automatic Batching)',
            explanation: 'Menyimpan SKU terakhir yang baru saja ditambahkan ke keranjang.',
            whyUsed: 'Ketika setCart dan setLastSku dipanggil bersama, React tetap hanya merender satu kali.',
          },
          {
            code: 'function handleAdd(product: Product) {',
            syntaxFocus: 'Event handler tambah barang',
            explanation: 'Fungsi yang dijalankan saat kasir mengklik tombol tambah produk.',
            whyUsed: 'Memusatkan logika perubahan keranjang di satu tempat.',
          },
          {
            code: '  setCart((prev) => {',
            syntaxFocus: 'Functional Updater (prev) => ...',
            explanation: 'Membaca nilai keranjang paling mutakhir dari antrean React, bukan snapshot lama.',
            whyUsed: 'Mencegah item tertimpa saat klik terjadi beruntun dengan cepat.',
          },
          {
            code: '    const found = prev.find((item) => item.sku === product.sku);',
            syntaxFocus: 'prev.find(...)',
            explanation: 'Mengecek apakah SKU produk sudah ada di dalam keranjang.',
            whyUsed: 'Produk yang sama seharusnya menaikkan qty, bukan membuat baris kembar.',
          },
          {
            code: '    if (found) {',
            syntaxFocus: 'Cabang item sudah ada',
            explanation: 'Jika barang sudah ditemukan, periksa batas stok lalu buat salinan array baru.',
            whyUsed: 'Menjaga data keranjang tetap rapi dan tidak melebihi stok tersedia.',
          },
          {
            code: '      if (found.qty >= product.stock) return prev;',
            syntaxFocus: 'Return referensi prev jika penuh',
            explanation: 'Mengembalikan array lama persis tanpa perubahan jika qty sudah sama dengan stok.',
            whyUsed: 'React melewati re-render yang tidak perlu karena referensi objek tidak berubah.',
          },
          {
            code: '      return prev.map((item) =>',
            syntaxFocus: 'prev.map(...)',
            explanation: 'Membuat array baru dengan memperbarui hanya baris yang SKU-nya cocok.',
            whyUsed: 'Menjaga array asli prev tetap utuh (immutabel).',
          },
          {
            code: '        item.sku === product.sku ? { ...item, qty: item.qty + 1 } : item',
            syntaxFocus: '{ ...item, qty: item.qty + 1 }',
            explanation: 'Spread operator menyalin properti lama ke objek baru dengan nilai qty bertambah 1.',
            whyUsed: 'Objek item lama tidak dimutasi secara langsung.',
          },
          {
            code: '      );',
            syntaxFocus: 'Akhir map()',
            explanation: 'Mengembalikan array baru hasil pembaruan kuantitas.',
            whyUsed: 'Menjadi nilai state cart berikutnya.',
          },
          {
            code: '    }',
            syntaxFocus: 'Penutup blok if',
            explanation: 'Jika belum ada di keranjang, alur lanjut ke penambahan item baru.',
            whyUsed: 'Pola early return menjaga kode datar dan mudah dibaca.',
          },
          {
            code: '    return [...prev, { sku: product.sku, name: product.name, price: product.price, qty: 1 }];',
            syntaxFocus: '[...prev, newItem]',
            explanation: 'Membuat array baru berisi seluruh item lama ditambah satu item baru di akhir.',
            whyUsed: 'Pengganti .push() yang aman secara immutabel di React.',
          },
          {
            code: '  });',
            syntaxFocus: 'Akhir setCart',
            explanation: 'Menutup pemanggilan setter state keranjang.',
            whyUsed: 'React menjadwalkan pembaruan tampilan di akhir event handler.',
          },
          {
            code: '  setLastSku(product.sku);',
            syntaxFocus: 'Setter kedua di handler sama',
            explanation: 'Memperbarui label SKU terakhir dalam satu klik yang sama.',
            whyUsed: 'Digabung otomatis oleh Automatic Batching React menjadi 1 kali render.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup handleAdd',
            explanation: 'Mengakhiri fungsi handler penambahan barang.',
            whyUsed: 'Siap dipasangkan ke event tombol onClick.',
          },
        ],
      },
      exercises: [
        {
          id: 'f11-m4-ex1',
          title: 'Snapshot Langsung vs Functional Updater',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Simulasikan antrean pembaruan React memakai `runQueue(...)` yang sudah tersedia! Isi array `updaterQueue` dengan 3 fungsi updater `(prev) => prev + 1` agar `updaterResult` bernilai `3` saat dimulai dari `0`, `13` saat dimulai dari `10`, dan `fnCount` bernilai `3`.',
          starterCode: `type StateUpdate = number | ((prev: number) => number);

function runQueue(initial: number, updates: ReadonlyArray<StateUpdate>): number {
  let state = initial;
  for (const next of updates) {
    state = typeof next === "function" ? next(state) : next;
  }
  return state;
}

const initial = 0;
const snapshotResult = runQueue(initial, [initial + 1, initial + 1, initial + 1]);
// Ganti isi updaterQueue dengan 3 fungsi updater (prev) => prev + 1
const updaterQueue: ReadonlyArray<StateUpdate> = [initial + 1];
const updaterResult = runQueue(initial, updaterQueue);
const updaterFromTen = runQueue(10, updaterQueue);
const fnCount = updaterQueue.filter((u) => typeof u === "function").length;

console.log(\`snapshot: \${snapshotResult}\`);
console.log(\`updater: \${updaterResult} | dari10: \${updaterFromTen} | fnCount: \${fnCount}\`);`,
          expectedOutput: ['snapshot: 1', 'updater: 3 | dari10: 13 | fnCount: 3'],
          hints: [
            'Isi updaterQueue dengan 3 fungsi panah: [(prev) => prev + 1, (prev) => prev + 1, (prev) => prev + 1].',
            'Karena setiap elemen membaca prev terbaru, dari awal 0 hasilnya 3 dan dari awal 10 hasilnya 13.',
          ],
          solution: `type StateUpdate = number | ((prev: number) => number);

function runQueue(initial: number, updates: ReadonlyArray<StateUpdate>): number {
  let state = initial;
  for (const next of updates) {
    state = typeof next === "function" ? next(state) : next;
  }
  return state;
}

const initial = 0;
const snapshotResult = runQueue(initial, [initial + 1, initial + 1, initial + 1]);
const updaterQueue: ReadonlyArray<StateUpdate> = [
  (prev) => prev + 1,
  (prev) => prev + 1,
  (prev) => prev + 1,
];
const updaterResult = runQueue(initial, updaterQueue);
const updaterFromTen = runQueue(10, updaterQueue);
const fnCount = updaterQueue.filter((u) => typeof u === "function").length;

console.log(\`snapshot: \${snapshotResult}\`);
console.log(\`updater: \${updaterResult} | dari10: \${updaterFromTen} | fnCount: \${fnCount}\`);`,
        },
        {
          id: 'f11-m4-ex2',
          title: 'Updater Immutabel addItemToCart (Tanpa .push)',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Lengkapi `addItemToCart(prevCart, product)` tanpa memutasi `prevCart`! Jika SKU sudah ada, naikkan `qty`-nya selama belum melebihi `product.stock` memakai `.map()`. Jika belum ada, tambahkan dengan spread `[...prevCart, ...]`.',
          starterCode: `interface Product {
  sku: string;
  name: string;
  price: number;
  stock: number;
}

interface CartItem {
  sku: string;
  name: string;
  price: number;
  qty: number;
}

function addItemToCart(prevCart: readonly CartItem[], product: Product): CartItem[] {
  // Tulis pembaruan immutabel di sini (jangan gunakan .push)
  return [...prevCart];
}

const kopi: Product = { sku: "KPI-01", name: "Kopi Arabika", price: 45000, stock: 2 };
const awal: CartItem[] = [];
const satu = addItemToCart(awal, kopi);
const dua = addItemToCart(satu, kopi);
const tiga = addItemToCart(dua, kopi);

console.log(\`awal:\${awal.length} satu:\${satu[0]?.qty ?? 0} dua:\${dua[0]?.qty ?? 0} tiga:\${tiga[0]?.qty ?? 0}\`);`,
          expectedOutput: ['awal:0 satu:1 dua:2 tiga:2'],
          hints: [
            'Cari dulu: const existing = prevCart.find((i) => i.sku === product.sku);',
            'Jika existing dan existing.qty >= product.stock, kembalikan [...prevCart] atau prevCart.map((i) => i).',
            'Jika existing dan stok cukup, gunakan prevCart.map((i) => i.sku === product.sku ? { ...i, qty: i.qty + 1 } : i).',
          ],
          solution: `interface Product {
  sku: string;
  name: string;
  price: number;
  stock: number;
}

interface CartItem {
  sku: string;
  name: string;
  price: number;
  qty: number;
}

function addItemToCart(prevCart: readonly CartItem[], product: Product): CartItem[] {
  const existing = prevCart.find((item) => item.sku === product.sku);
  if (existing) {
    if (existing.qty >= product.stock) return [...prevCart];
    return prevCart.map((item) =>
      item.sku === product.sku ? { ...item, qty: item.qty + 1 } : item
    );
  }
  return [...prevCart, { sku: product.sku, name: product.name, price: product.price, qty: 1 }];
}

const kopi: Product = { sku: "KPI-01", name: "Kopi Arabika", price: 45000, stock: 2 };
const awal: CartItem[] = [];
const satu = addItemToCart(awal, kopi);
const dua = addItemToCart(satu, kopi);
const tiga = addItemToCart(dua, kopi);

console.log(\`awal:\${awal.length} satu:\${satu[0]?.qty ?? 0} dua:\${dua[0]?.qty ?? 0} tiga:\${tiga[0]?.qty ?? 0}\`);`,
        },
        {
          id: 'f11-m4-ex3',
          title: 'Ubah Kuantitas & Hapus Otomatis dengan .map() + .filter()',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Lengkapi `updateCartQty(prevCart, sku, delta, maxStock)`: tambahkan `delta` ke `qty` item yang cocok (batasi maksimal `maxStock`), lalu hapus item jika `qty <= 0` memakai `.filter()`. Array `prevCart` asli tidak boleh berubah.',
          starterCode: `interface CartItem {
  sku: string;
  qty: number;
}

function updateCartQty(
  prevCart: readonly CartItem[],
  sku: string,
  delta: number,
  maxStock: number
): CartItem[] {
  // Gunakan .map() untuk memperbarui qty lalu .filter() untuk membuang qty <= 0
  return [...prevCart];
}

const keranjang: CartItem[] = [
  { sku: "KPI-01", qty: 2 },
  { sku: "TEH-01", qty: 1 },
];
const setelahKurang = updateCartQty(keranjang, "TEH-01", -1, 5);
const setelahTambah = updateCartQty(setelahKurang, "KPI-01", 10, 4);
const objekTerpisah = setelahTambah[0] !== keranjang[0];

console.log(\`asliLen:\${keranjang.length} asliKopiQty:\${keranjang[0].qty} teh:\${setelahKurang.length} kopiQty:\${setelahTambah[0]?.qty ?? 0} terpisah:\${objekTerpisah}\`);`,
          expectedOutput: ['asliLen:2 asliKopiQty:2 teh:1 kopiQty:4 terpisah:true'],
          hints: [
            'Dalam .map(), jika item.sku === sku kembalikan { ...item, qty: Math.min(item.qty + delta, maxStock) }.',
            'Lanjutkan dengan .filter((item) => item.qty > 0).',
          ],
          solution: `interface CartItem {
  sku: string;
  qty: number;
}

function updateCartQty(
  prevCart: readonly CartItem[],
  sku: string,
  delta: number,
  maxStock: number
): CartItem[] {
  return prevCart
    .map((item) =>
      item.sku === sku ? { ...item, qty: Math.min(item.qty + delta, maxStock) } : item
    )
    .filter((item) => item.qty > 0);
}

const keranjang: CartItem[] = [
  { sku: "KPI-01", qty: 2 },
  { sku: "TEH-01", qty: 1 },
];
const setelahKurang = updateCartQty(keranjang, "TEH-01", -1, 5);
const setelahTambah = updateCartQty(setelahKurang, "KPI-01", 10, 4);
const objekTerpisah = setelahTambah[0] !== keranjang[0];

console.log(\`asliLen:\${keranjang.length} asliKopiQty:\${keranjang[0].qty} teh:\${setelahKurang.length} kopiQty:\${setelahTambah[0]?.qty ?? 0} terpisah:\${objekTerpisah}\`);`,
        },
      ],
      pitfalls: [
        {
          title: 'Memutasi state array memakai .push() lalu setCart(cart)',
          mistake: 'Karena alamat memori array tidak berubah, React menganggap state sama dan layar tidak ikut diperbarui.',
          industryFix: 'Gunakan spread ([...prev, item]), .map(), atau .filter() untuk selalu menghasilkan referensi array baru.',
        },
        {
          title: 'Memanggil setCount(count + 1) berulang dalam satu handler',
          mistake: 'Semua panggilan membaca snapshot count yang sama sehingga angka hanya bertambah 1, bukan sejumlah pemanggilan.',
          industryFix: 'Gunakan functional updater: setCount((prev) => prev + 1).',
        },
      ],
    },

    // =========================================================================
    // 11.5 — Conditional & List Rendering (key Stabil, Derived State)
    // =========================================================================
    {
      id: 'f11-m5',
      code: '11.5',
      title: 'Conditional Rendering, List Rendering (key Stabil) & Derived State',
      summary:
        'Setelah ini kamu bisa menulis tampilan bersyarat tanpa bug angka 0, merender daftar memakai .map() dengan key stabil, serta menghitung Derived State langsung saat render.',
      estimatedMinutes: 165,
      paragraphs: [
        'Tampilan kasir selalu berubah mengikuti kondisi data: bila keranjang kosong tampilkan pesan ajakan, bila berisi tampilkan daftar barang. Di JSX, kita memakai **ternary** (`isKosong ? <p>Kosong</p> : <ul>...</ul>`) atau operator `&&`. Hati-hati dengan jebakan klasik: menulis `{cart.length && <Daftar />}` akan mencetak **angka `0` mentah** di layar saat keranjang kosong, karena di JavaScript `0` langsung dikembalikan oleh operator `&&`! Selalu ubah menjadi boolean tegas: `{cart.length > 0 && <Daftar />}`.',
        'Untuk menampilkan banyak data produk atau baris keranjang, kita memetakan array memakai **`.map()`**. Setiap elemen paling luar yang dikembalikan `.map()` wajib diberi atribut **`key`** yang unik dan stabil di antara saudara-saudaranya, seperti `key={item.sku}` atau `key={item.id}`.',
        'Jangan memakai indeks array (`key={index}`) pada daftar yang bisa dihapus, ditambah di awal, atau diurutkan! Saat baris ke-0 dihapus, baris ke-1 bergeser menjadi indeks `0`, sehingga React mengira itu masih baris lama dan dapat menukar catatan atau fokus input ke produk yang salah.',
        'Prinsip emas berikutnya adalah **Derived State** (nilai turunan). Jika sebuah angka bisa dihitung langsung dari state yang sudah ada—misalnya `subtotal`, `ppn`, `grandTotal`, atau daftar `filteredProducts`—**jangan** menyimpannya ke dalam `useState` terpisah! Hitung langsung dengan variabel `const` biasa saat render, misalnya `const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)`. Dengan begitu angkanya mustahil selisih dari isi keranjang.',
      ],
      analogy:
        'Prop `key` seperti nomor KTP di meja antrean, bukan nomor kursi. Kalau orang di kursi 1 pulang dan semua orang bergeser maju satu kursi, catatan milik orang pertama tidak boleh tertempel pada orang kedua yang baru menempati kursi 1.',
      bullets: [
        'Hindari `{cart.length && ...}` karena angka `0` ikut tercetak di layar; tulis `{cart.length > 0 && ...}`.',
        'Selalu pasang `key={item.sku}` atau `key={item.id}` yang stabil pada hasil `.map()`, bukan `key={index}`.',
        'Hitung nilai turunan (`subtotal`, `taxAmount`, `grandTotal`, `filteredProducts`) langsung saat render sebagai `const`.',
        'Jangan menyimpan duplikat hasil hitungan ke dalam `useState` baru agar sumber kebenaran tetap satu.',
      ],
      table: {
        caption: 'Perlu useState Baru atau Cukup Derived State?',
        headers: ['Data di Layar Kasir', 'Simpan di Mana?', 'Alasan'],
        rows: [
          ['Daftar isi `cart`', '`useState`', 'Data mentah yang diubah langsung aksi user'],
          ['`subtotal` & `grandTotal`', 'Derived State (`const`)', 'Bisa dihitung langsung dari `cart`'],
          ['`totalQty` di judul struk', 'Derived State (`const`)', 'Jumlah seluruh `item.qty` di `cart`'],
          ['`filteredProducts`', 'Derived State (`const`)', 'Gabungan `products` dan `searchQuery`'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Derived State, Conditional Rendering Aman & List key Stabil',
        language: 'tsx',
        caption: 'Perhatikan tidak ada useState tambahan untuk subtotal maupun hasil penyaringan.',
        lines: [
          {
            code: 'const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);',
            syntaxFocus: 'Derived State totalQty',
            explanation: 'Menjumlahkan kuantitas seluruh barang langsung dari state cart saat render.',
            whyUsed: 'Total item di judul struk selalu otomatis akurat tanpa state tambahan.',
          },
          {
            code: 'const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);',
            syntaxFocus: 'Derived State subtotal',
            explanation: 'Menghitung total harga seluruh item keranjang dari satu sumber kebenaran.',
            whyUsed: 'Mustahil terjadi bug total belanja tertinggal dari isi daftar keranjang.',
          },
          {
            code: 'const taxAmount = Math.round(subtotal * 0.11);',
            syntaxFocus: 'PPN 11% dengan Math.round',
            explanation: 'Membulatkan pajak ke Rupiah bulat agar tidak muncul angka desimal panjang.',
            whyUsed: 'Konsisten dengan prinsip uang bulat Rupiah di modul sebelumnya.',
          },
          {
            code: 'const grandTotal = subtotal + taxAmount;',
            syntaxFocus: 'Derived grandTotal',
            explanation: 'Menjumlahkan subtotal dan pajak secara langsung.',
            whyUsed: 'Menghindari duplikasi state total akhir.',
          },
          {
            code: 'return (',
            syntaxFocus: 'return JSX',
            explanation: 'Menampilkan bagian daftar keranjang sesuai kondisi saat ini.',
            whyUsed: 'React otomatis mengganti pesan kosong dengan daftar begitu item bertambah.',
          },
          {
            code: '  <section>',
            syntaxFocus: 'Root semantik',
            explanation: 'Membungkus judul, daftar barang, dan ringkasan angka.',
            whyUsed: 'Struktur dokumen tetap rapi dan ramah pembaca layar.',
          },
          {
            code: '    <h2>Keranjang ({totalQty})</h2>',
            syntaxFocus: 'Interpolasi Derived State',
            explanation: 'Menampilkan jumlah barang terbaru dari variabel turunan.',
            whyUsed: 'Selalu sinkron dengan daftar <li> di bawahnya.',
          },
          {
            code: '    {cart.length === 0 ? (',
            syntaxFocus: 'Kondisional boolean eksplisit',
            explanation: 'Membandingkan cart.length === 0 agar tidak terjadi bug cetak angka 0 mentah.',
            whyUsed: 'Jauh lebih aman daripada menulis {cart.length && ...}.',
          },
          {
            code: '      <p>Keranjang masih kosong.</p>',
            syntaxFocus: 'Tampilan saat kosong',
            explanation: 'Memberi informasi ramah ketika kasir belum menambahkan barang.',
            whyUsed: 'Mencegah tampilan kosong membingungkan pengguna.',
          },
          {
            code: '    ) : (',
            syntaxFocus: 'Cabang ternary berisi item',
            explanation: 'Menampilkan daftar <ul> hanya ketika keranjang memiliki minimal 1 barang.',
            whyUsed: 'Memisahkan kondisi kosong dan berisi secara bersih.',
          },
          {
            code: '      <ul>',
            syntaxFocus: 'Tag daftar semantik',
            explanation: 'Wadah untuk seluruh baris item keranjang.',
            whyUsed: 'Pasangan semantik yang tepat untuk elemen <li>.',
          },
          {
            code: '        {cart.map((item) => (',
            syntaxFocus: 'List Rendering .map()',
            explanation: 'Mengubah setiap objek item keranjang menjadi satu baris JSX.',
            whyUsed: 'Tampilan daftar otomatis bertambah atau berkurang mengikuti isi state.',
          },
          {
            code: '          <li key={item.sku}>',
            syntaxFocus: 'key={item.sku} (Stabil)',
            explanation: 'Memakai kode SKU unik sebagai identitas setiap baris.',
            whyUsed: 'Mencegah state/fokus tertukar saat ada item dihapus di awal atau tengah.',
          },
          {
            code: '            {item.name} x {item.qty}',
            syntaxFocus: 'Teks baris item',
            explanation: 'Menampilkan nama dan kuantitas produk pada satu baris ringkas.',
            whyUsed: 'Mudah dipindai mata saat antrean ramai.',
          },
          {
            code: '          </li>',
            syntaxFocus: 'Penutup baris',
            explanation: 'Menutup satu item dalam daftar keranjang.',
            whyUsed: 'Menjaga pohon JSX tetap valid.',
          },
          {
            code: '        ))}',
            syntaxFocus: 'Akhir .map()',
            explanation: 'Mengakhiri ekspresi pemetaan array ke JSX.',
            whyUsed: 'React menerima array elemen beserta key uniknya.',
          },
          {
            code: '      </ul>',
            syntaxFocus: 'Penutup <ul>',
            explanation: 'Menutup wadah daftar item.',
            whyUsed: 'Melengkapi struktur cabang berisi.',
          },
          {
            code: '    )}',
            syntaxFocus: 'Akhir ternary',
            explanation: 'Menutup percabangan tampilan keranjang.',
            whyUsed: 'Menutup ekspresi kondisional JSX.',
          },
          {
            code: '    <p>Total: Rp {grandTotal}</p>',
            syntaxFocus: 'Tampilkan grandTotal',
            explanation: 'Menampilkan nominal akhir hasil perhitungan Derived State.',
            whyUsed: 'Selalu sesuai dengan isi daftar di atasnya.',
          },
          {
            code: '  </section>',
            syntaxFocus: 'Penutup <section>',
            explanation: 'Menutup pembungkus utama panel.',
            whyUsed: 'Memenuhi aturan satu root element JSX.',
          },
          {
            code: ');',
            syntaxFocus: 'Akhir return',
            explanation: 'Mengakhiri pengembalian tampilan komponen.',
            whyUsed: 'Siap diproses oleh Reconciliation React.',
          },
        ],
      },
      exercises: [
        {
          id: 'f11-m5-ex1',
          title: 'Penjaga Conditional Rendering (Anti Bug Angka 0)',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Lengkapi `renderCartNotice(count: number): string` agar TIDAK pernah mengembalikan `"0"`. Jika `count > 0`, kembalikan `"Ada <count> barang"`; jika `0` (atau kurang), kembalikan `"Keranjang kosong"`.',
          starterCode: `function renderCartNotice(count: number): string {
  // Hindari bug "count && ..." yang mencetak 0!
  return "";
}

console.log(renderCartNotice(0));
console.log(renderCartNotice(3));`,
          expectedOutput: ['Keranjang kosong', 'Ada 3 barang'],
          hints: [
            'Gunakan ternary boolean eksplisit: count > 0 ? `Ada ${count} barang` : "Keranjang kosong".',
          ],
          solution: `function renderCartNotice(count: number): string {
  return count > 0 ? \`Ada \${count} barang\` : "Keranjang kosong";
}

console.log(renderCartNotice(0));
console.log(renderCartNotice(3));`,
        },
        {
          id: 'f11-m5-ex2',
          title: 'Derived State Ringkasan Keranjang dengan .reduce()',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Lengkapi `calculateCartDerived(cart)` untuk menghitung `totalQty`, `subtotal`, `tax11` (`Math.round(subtotal * 0.11)`), dan `grandTotal` langsung dari array `cart`.',
          starterCode: `interface CartItem {
  sku: string;
  price: number;
  qty: number;
}

interface CartDerived {
  totalQty: number;
  subtotal: number;
  tax11: number;
  grandTotal: number;
}

function calculateCartDerived(cart: readonly CartItem[]): CartDerived {
  // Hitung keempat nilai turunan langsung dengan .reduce() dan Math.round()
  return { totalQty: 0, subtotal: 0, tax11: 0, grandTotal: 0 };
}

const hasil = calculateCartDerived([
  { sku: "KPI-01", price: 45000, qty: 1 },
  { sku: "TEH-01", price: 22000, qty: 2 },
]);
console.log(JSON.stringify(hasil));`,
          expectedOutput: ['{"totalQty":3,"subtotal":89000,"tax11":9790,"grandTotal":98790}'],
          hints: [
            'totalQty = cart.reduce((sum, item) => sum + item.qty, 0).',
            'subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0).',
            'tax11 = Math.round(subtotal * 0.11), lalu grandTotal = subtotal + tax11.',
          ],
          solution: `interface CartItem {
  sku: string;
  price: number;
  qty: number;
}

interface CartDerived {
  totalQty: number;
  subtotal: number;
  tax11: number;
  grandTotal: number;
}

function calculateCartDerived(cart: readonly CartItem[]): CartDerived {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax11 = Math.round(subtotal * 0.11);
  return { totalQty, subtotal, tax11, grandTotal: subtotal + tax11 };
}

const hasil = calculateCartDerived([
  { sku: "KPI-01", price: 45000, qty: 1 },
  { sku: "TEH-01", price: 22000, qty: 2 },
]);
console.log(JSON.stringify(hasil));`,
        },
        {
          id: 'f11-m5-ex3',
          title: 'Bukti Bahaya key={index} vs key={item.sku}',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Sebuah catatan kasir disimpan per `key` baris. Ketika item pertama (`KPI-01`) dihapus, lengkapi `matchNotesByKey` agar mode `"sku"` mencocokkan catatan ke barang yang benar, sehingga `ROT-01` tidak mewarisi catatan milik `KPI-01`.',
          starterCode: `interface RowItem {
  sku: string;
  name: string;
}

function matchNotesByKey(
  rows: readonly RowItem[],
  notesMap: Record<string, string>,
  mode: "index" | "sku"
): string[] {
  // Jika mode === "index", cari notesMap[String(idx)]; jika "sku", cari notesMap[row.sku]
  return [];
}

const sebelum: RowItem[] = [
  { sku: "KPI-01", name: "Kopi" },
  { sku: "ROT-01", name: "Roti" },
];
const sesudahHapusPertama = sebelum.filter((r) => r.sku !== "KPI-01");

const notesByIndex: Record<string, string> = { "0": "Tanpa gula", "1": "Hangatkan" };
const notesBySku: Record<string, string> = { "KPI-01": "Tanpa gula", "ROT-01": "Hangatkan" };

console.log(\`index: \${matchNotesByKey(sesudahHapusPertama, notesByIndex, "index").join(", ")}\`);
console.log(\`sku: \${matchNotesByKey(sesudahHapusPertama, notesBySku, "sku").join(", ")}\`);`,
          expectedOutput: ['index: Roti -> Tanpa gula', 'sku: Roti -> Hangatkan'],
          hints: [
            'Gunakan rows.map((row, idx) => ...).',
            'Pilih key = mode === "index" ? String(idx) : row.sku, lalu kembalikan `${row.name} -> ${notesMap[key] ?? "-"}`.',
          ],
          solution: `interface RowItem {
  sku: string;
  name: string;
}

function matchNotesByKey(
  rows: readonly RowItem[],
  notesMap: Record<string, string>,
  mode: "index" | "sku"
): string[] {
  return rows.map((row, idx) => {
    const key = mode === "index" ? String(idx) : row.sku;
    return \`\${row.name} -> \${notesMap[key] ?? "-"}\`;
  });
}

const sebelum: RowItem[] = [
  { sku: "KPI-01", name: "Kopi" },
  { sku: "ROT-01", name: "Roti" },
];
const sesudahHapusPertama = sebelum.filter((r) => r.sku !== "KPI-01");

const notesByIndex: Record<string, string> = { "0": "Tanpa gula", "1": "Hangatkan" };
const notesBySku: Record<string, string> = { "KPI-01": "Tanpa gula", "ROT-01": "Hangatkan" };

console.log(\`index: \${matchNotesByKey(sesudahHapusPertama, notesByIndex, "index").join(", ")}\`);
console.log(\`sku: \${matchNotesByKey(sesudahHapusPertama, notesBySku, "sku").join(", ")}\`);`,
        },
      ],
      pitfalls: [
        {
          title: 'Menulis {cart.length && <CartList />} saat keranjang kosong',
          mistake: 'React merender angka "0" di pojok layar karena ekspresi 0 && <CartList /> mengembalikan angka 0.',
          industryFix: 'Gunakan perbandingan boolean tegas: {cart.length > 0 && <CartList />} atau ternary.',
        },
        {
          title: 'Memakai key={index} pada daftar yang bisa dihapus atau difilter',
          mistake: 'Penghapusan item menggeser indeks sehingga catatan/fokus input menempel pada produk yang salah.',
          industryFix: 'Gunakan ID unik yang melekat pada data seperti item.sku atau item.id.',
        },
      ],
    },

    // =========================================================================
    // 11.6 — Controlled Form & Validasi Input
    // =========================================================================
    {
      id: 'f11-m6',
      code: '11.6',
      title: 'Controlled Form & Validasi Input Kasir',
      summary:
        'Setelah ini kamu bisa membuat kotak input terkendali (Controlled Input) dengan value & onChange, menyanitasi input angka Rupiah sebagai string, serta memvalidasi form pembayaran lokal.',
      estimatedMinutes: 165,
      paragraphs: [
        'Di HTML biasa, kotak `<input>` menyimpan nilainya sendiri di dalam DOM. Di React, pola standarnya adalah **Controlled Component** (komponen terkendali): nilai yang tampil di kotak input (`value={cashText}`) 100% dikendalikan oleh state React, dan setiap ketikan pengguna memperbarui state itu lewat `onChange={(e) => setCashText(e.target.value)}`.',
        'Keuntungan pola ini sangat terasa di layar kasir. Pertama, kamu bisa mengosongkan input kapan saja hanya dengan `setCashText("")` (misalnya sesudah menekan tombol Reset). Kedua, validasi uang tunai bisa dihitung secara langsung setiap kali kasir mengetik satu digit—jika uang kurang dari total belanja, tombol Bayar otomatis nonaktif dan pesan kekurangan langsung muncul.',
        'Tips penting untuk input nominal uang: **simpan teks input sebagai `string`**, jangan langsung `number`. Jika langsung diubah ke angka saat diketik, kasir akan kesal saat menghapus digit terakhir karena kotak input membandel kembali menjadi `"0"`. Bersihkan karakter selain digit (seperti spasi atau titik) dengan `.replace(/[^0-9]/g, "")` tepat saat menghitung kembalian.',
        'Saat form dibungkus tag `<form onSubmit={handleSubmit}>`, jangan lupa memanggil **`event.preventDefault()`** di baris pertama agar browser tidak me-refresh seluruh halaman (yang akan menghapus isi keranjang di memori). Selain itu, untuk tombol non-submit di dalam form (seperti tombol Reset), wajib tulis `type="button"` secara eksplisit.',
      ],
      analogy:
        'Controlled Input seperti papan tulis yang hanya boleh diubah melalui sekretaris (`setState`). Kasir tidak langsung mencoret-coret papan, melainkan menyebut huruf yang diketik (`onChange`), lalu sekretaris memperbarui catatan resmi dan menampilkannya kembali di papan (`value`).',
      bullets: [
        'Pasangkan `value={state}` dengan `onChange={(e) => setState(e.target.value)}` untuk setiap Controlled Input.',
        'Simpan input nominal uang sebagai `string`, lalu bersihkan menjadi angka bulat saat menghitung.',
        'Selalu panggil `event.preventDefault()` di `onSubmit` agar halaman tidak me-refresh.',
        'Beri `type="button"` pada tombol biasa di dalam `<form>` agar tidak tidak sengaja mengirim form.',
      ],
      dissectedCode: {
        title: 'Bedah Controlled Form Pencarian & Input Uang Tunai',
        language: 'tsx',
        caption: 'Perhatikan sanitasi input uang sebagai string, preventDefault(), dan validasi langsung.',
        lines: [
          {
            code: 'import { useState, type FormEvent } from "react";',
            syntaxFocus: 'import type FormEvent',
            explanation: 'Mengimpor tipe event pengiriman form bawaan React untuk TypeScript.',
            whyUsed: 'Memberi autocomplete tepat saat memanggil event.preventDefault().',
          },
          {
            code: 'const [cashText, setCashText] = useState("");',
            syntaxFocus: 'Input uang disimpan sebagai string',
            explanation: 'Memudahkan kasir mengosongkan input tanpa terjebak angka 0 yang sulit dihapus.',
            whyUsed: 'Menghindari pengalaman mengetik yang kaku pada input nominal.',
          },
          {
            code: 'const [notice, setNotice] = useState("");',
            syntaxFocus: 'State pesan hasil bayar',
            explanation: 'Menyimpan pesan konfirmasi pembayaran atau alasan penolakan validasi.',
            whyUsed: 'Memberi umpan balik jelas langsung di bawah form tanpa alert browser.',
          },
          {
            code: 'const cashValue = Number(cashText.replace(/[^0-9]/g, "")) || 0;',
            syntaxFocus: 'Sanitasi digit & fallback || 0',
            explanation: 'Membuang semua karakter bukan angka lalu mengubah ke number dengan pengaman 0.',
            whyUsed: 'Mencegah munculnya "Rp NaN" jika kasir mengetik titik atau huruf.',
          },
          {
            code: 'const changeDue = cashValue - grandTotal;',
            syntaxFocus: 'Derived changeDue',
            explanation: 'Menghitung kembalian (atau kekurangan bila negatif) langsung setiap render.',
            whyUsed: 'Selalu sinkron dengan nominal yang baru saja diketik.',
          },
          {
            code: 'const canPay = grandTotal > 0 && changeDue >= 0;',
            syntaxFocus: 'Derived validasi tombol',
            explanation: 'Menentukan apakah transaksi layak diproses saat ini.',
            whyUsed: 'Menghindari kondisi tombol aktif saat keranjang kosong atau uang kurang.',
          },
          {
            code: 'function handlePaySubmit(event: FormEvent<HTMLFormElement>) {',
            syntaxFocus: 'FormEvent<HTMLFormElement>',
            explanation: 'Handler yang dipanggil saat kasir menekan tombol submit atau tombol Enter.',
            whyUsed: 'Menangani validasi akhir sebelum mengonfirmasi pembayaran lokal.',
          },
          {
            code: '  event.preventDefault();',
            syntaxFocus: 'event.preventDefault()',
            explanation: 'Mencegah perilaku bawaan HTML yang me-refresh halaman saat form dikirim.',
            whyUsed: 'Tanpa baris ini, seluruh state keranjang langsung hilang seketika.',
          },
          {
            code: '  if (!canPay) { setNotice("Uang tunai belum mencukupi."); return; }',
            syntaxFocus: 'Guard clause validasi',
            explanation: 'Menolak transaksi jika tombol ditekan lewat Enter saat nominal masih kurang.',
            whyUsed: 'Perlindungan ganda selain atribut disabled pada tombol.',
          },
          {
            code: '  setNotice(\`Pembayaran diterima. Kembalian: Rp \${changeDue}\`);',
            syntaxFocus: 'Umpan balik sukses',
            explanation: 'Menampilkan hasil kembalian dengan jelas untuk kasir.',
            whyUsed: 'Kasir langsung mengetahui uang kembalian yang harus diserahkan.',
          },
          {
            code: '  setCashText("");',
            syntaxFocus: 'Reset input terkendali',
            explanation: 'Mengosongkan kembali kotak input uang tunai cukup lewat setter state.',
            whyUsed: 'Membuktikan keunggulan Controlled Component untuk mengontrol isi input.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup handlePaySubmit',
            explanation: 'Mengakhiri fungsi submit form pembayaran.',
            whyUsed: 'Siap dipasang pada atribut onSubmit form.',
          },
          {
            code: 'return (',
            syntaxFocus: 'return form JSX',
            explanation: 'Menampilkan form uang tunai terkendali dan pesan validasi.',
            whyUsed: 'Semua tampilan langsung mengikuti state cashText dan notice.',
          },
          {
            code: '  <form onSubmit={handlePaySubmit}>',
            syntaxFocus: 'onSubmit={handlePaySubmit}',
            explanation: 'Mengaitkan pengiriman form ke handler React.',
            whyUsed: 'Mendukung klik tombol maupun penekanan tombol Enter dari keyboard.',
          },
          {
            code: '    <label htmlFor="uang-tunai">Uang Tunai (Rp)</label>',
            syntaxFocus: 'htmlFor="uang-tunai"',
            explanation: 'Menghubungkan label secara aksesibel dengan input uang tunai.',
            whyUsed: 'Klik pada teks label otomatis memfokuskan kotak input.',
          },
          {
            code: '    <input id="uang-tunai" value={cashText} onChange={(e) => setCashText(e.target.value)} />',
            syntaxFocus: 'Pasangan value + onChange',
            explanation: 'Mengikat penuh isi kotak input ke state cashText.',
            whyUsed: 'Inti dari pola Controlled Component di React.',
          },
          {
            code: '    <button type="submit" disabled={!canPay}>Konfirmasi Bayar</button>',
            syntaxFocus: 'type="submit" & disabled',
            explanation: 'Menonaktifkan tombol selama keranjang kosong atau uang kurang.',
            whyUsed: 'Mencegah kasir mengonfirmasi pembayaran yang tidak valid.',
          },
          {
            code: '    <button type="button" onClick={() => setCashText("")}>Reset</button>',
            syntaxFocus: 'type="button" eksplisit',
            explanation: 'Mencegah tombol Reset dianggap sebagai tombol kirim form.',
            whyUsed: 'Aturan wajib untuk tombol non-submit di dalam tag <form>.',
          },
          {
            code: '    {notice && <p>{notice}</p>}',
            syntaxFocus: 'Render pesan bila tidak kosong',
            explanation: 'Menampilkan teks pemberitahuan hanya saat notice berisi karakter.',
            whyUsed: 'String kosong "" tidak merender angka atau elemen mengganggu.',
          },
          {
            code: '  </form>',
            syntaxFocus: 'Penutup <form>',
            explanation: 'Menutup wadah formulir pembayaran.',
            whyUsed: 'Melengkapi elemen root tunggal.',
          },
          {
            code: ');',
            syntaxFocus: 'Akhir return',
            explanation: 'Mengakhiri pengembalian JSX.',
            whyUsed: 'Komponen siap digabungkan ke layar kasir.',
          },
        ],
      },
      exercises: [
        {
          id: 'f11-m6-ex1',
          title: 'Sanitasi Controlled Input Uang Tunai',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Lengkapi `parseCashInput(raw: string): number` agar menghapus seluruh karakter non-angka (huruf, spasi, titik, `"Rp"`) lalu mengembalikan angka bulat (atau `0` jika kosong).',
          starterCode: `function parseCashInput(raw: string): number {
  // Bersihkan selain digit 0-9 lalu ubah ke Number (fallback 0)
  return 0;
}

console.log(parseCashInput("Rp 50.000"));
console.log(parseCashInput("100000"));
console.log(parseCashInput(""));`,
          expectedOutput: ['50000', '100000', '0'],
          hints: [
            'Gunakan raw.replace(/[^0-9]/g, "") untuk menyisakan angka saja.',
            'Ubah dengan Number(cleaned) || 0.',
          ],
          solution: `function parseCashInput(raw: string): number {
  const digits = raw.replace(/[^0-9]/g, "");
  return digits ? Number(digits) : 0;
}

console.log(parseCashInput("Rp 50.000"));
console.log(parseCashInput("100000"));
console.log(parseCashInput(""));`,
        },
        {
          id: 'f11-m6-ex2',
          title: 'Validator Controlled Form Tambah Produk',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Lengkapi `validateProductForm(values)` agar mengembalikan daftar pesan error: `"SKU wajib diisi"` jika `sku.trim()` kosong, `"Nama minimal 3 huruf"` jika `name.trim().length < 3`, dan `"Harga harus positif"` jika angka hasil parse `<= 0`.',
          starterCode: `interface ProductFormValues {
  sku: string;
  name: string;
  priceText: string;
}

function validateProductForm(values: ProductFormValues): string[] {
  const errors: string[] = [];
  // Periksa ketiga aturan validasi dan push pesan ke array errors
  return errors;
}

console.log(validateProductForm({ sku: " ", name: "Es", priceText: "0" }).join(" | "));
console.log(validateProductForm({ sku: "KPI-01", name: "Kopi", priceText: "45000" }).length);`,
          expectedOutput: ['SKU wajib diisi | Nama minimal 3 huruf | Harga harus positif', '0'],
          hints: [
            'Gunakan .trim() pada sku dan name.',
            'Untuk priceText, bersihkan digit dulu lalu cek price <= 0.',
          ],
          solution: `interface ProductFormValues {
  sku: string;
  name: string;
  priceText: string;
}

function validateProductForm(values: ProductFormValues): string[] {
  const errors: string[] = [];
  if (!values.sku.trim()) errors.push("SKU wajib diisi");
  if (values.name.trim().length < 3) errors.push("Nama minimal 3 huruf");
  const price = Number(values.priceText.replace(/[^0-9]/g, "")) || 0;
  if (price <= 0) errors.push("Harga harus positif");
  return errors;
}

console.log(validateProductForm({ sku: " ", name: "Es", priceText: "0" }).join(" | "));
console.log(validateProductForm({ sku: "KPI-01", name: "Kopi", priceText: "45000" }).length);`,
        },
        {
          id: 'f11-m6-ex3',
          title: 'Evaluasi Pembayaran Real-Time',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Lengkapi `evaluatePayment(subtotal: number, cashText: string): PaymentEval`: jika `subtotal <= 0` return `{ valid: false, changeDue: 0, message: "Keranjang kosong" }`. Jika uang kurang dari `subtotal`, return `valid: false`, `changeDue` negatif, `message: "Uang kurang Rp <selisih>"`. Jika cukup, return `valid: true`, `changeDue >= 0`, `message: "Kembalian Rp <changeDue>"`.',
          starterCode: `interface PaymentEval {
  valid: boolean;
  changeDue: number;
  message: string;
}

function evaluatePayment(subtotal: number, cashText: string): PaymentEval {
  const cash = Number(cashText.replace(/[^0-9]/g, "")) || 0;
  // Tulis 3 cabang: keranjang kosong, uang kurang, dan pembayaran cukup
  return { valid: false, changeDue: 0, message: "" };
}

console.log(JSON.stringify(evaluatePayment(0, "50000")));
console.log(JSON.stringify(evaluatePayment(45000, "30000")));
console.log(JSON.stringify(evaluatePayment(45000, "Rp 50.000")));`,
          expectedOutput: [
            '{"valid":false,"changeDue":0,"message":"Keranjang kosong"}',
            '{"valid":false,"changeDue":-15000,"message":"Uang kurang Rp 15000"}',
            '{"valid":true,"changeDue":5000,"message":"Kembalian Rp 5000"}',
          ],
          hints: [
            'Hitung const changeDue = cash - subtotal; setelah memeriksa subtotal <= 0.',
            'Jika changeDue < 0, selisih positif adalah Math.abs(changeDue) atau subtotal - cash.',
          ],
          solution: `interface PaymentEval {
  valid: boolean;
  changeDue: number;
  message: string;
}

function evaluatePayment(subtotal: number, cashText: string): PaymentEval {
  const cash = Number(cashText.replace(/[^0-9]/g, "")) || 0;
  if (subtotal <= 0) {
    return { valid: false, changeDue: 0, message: "Keranjang kosong" };
  }
  const changeDue = cash - subtotal;
  if (changeDue < 0) {
    return { valid: false, changeDue, message: \`Uang kurang Rp \${Math.abs(changeDue)}\` };
  }
  return { valid: true, changeDue, message: \`Kembalian Rp \${changeDue}\` };
}

console.log(JSON.stringify(evaluatePayment(0, "50000")));
console.log(JSON.stringify(evaluatePayment(45000, "30000")));
console.log(JSON.stringify(evaluatePayment(45000, "Rp 50.000")));`,
        },
      ],
      pitfalls: [
        {
          title: 'Lupa event.preventDefault() pada onSubmit form',
          mistake: 'Saat kasir menekan tombol Enter atau Bayar, browser me-refresh halaman sehingga seluruh keranjang hilang.',
          industryFix: 'Selalu panggil event.preventDefault() di baris pertama fungsi onSubmit.',
        },
        {
          title: 'Memasang value={state} tanpa onChange',
          mistake: 'Kotak input menjadi terkunci (read-only) sehingga tidak ada karakter yang masuk saat pengguna mengetik.',
          industryFix: 'Selalu pasangkan value dengan onChange={(e) => setState(e.target.value)}.',
        },
      ],
    },

    // =========================================================================
    // 11.7 — Lifting State Up & Thinking in React
    // =========================================================================
    {
      id: 'f11-m7',
      code: '11.7',
      title: 'Lifting State Up & Thinking in React',
      summary:
        'Setelah ini kamu bisa menerapkan 5 langkah Thinking in React untuk merancang antarmuka kasir, menentukan lokasi state minimal, dan memindahkan state ke induk bersama (Lifting State Up).',
      estimatedMinutes: 165,
      includeSimulator: true,
      paragraphs: [
        'Bagaimana cara merancang layar kasir lengkap tanpa kebingungan? Dokumentasi resmi React menyarankan pola **Thinking in React** yang terdiri dari lima langkah berurutan: (1) pecah tampilan menjadi hierarki komponen kecil, (2) bangun versi statis dari data dummy dulu, (3) tentukan daftar **state minimal** yang tidak bisa dihitung ulang, (4) tentukan komponen mana yang harus **memiliki** state tersebut, lalu (5) tambahkan aliran data balik (callback) agar komponen anak bisa meminta perubahan ke induk.',
        'Pada langkah ke-4, kita sering bertemu masalah dua komponen bersaudara (*sibling*): panel `CatalogPanel` di kiri perlu tahu sisa stok barang di keranjang, sementara `CartPanel` di kanan perlu menampilkan isi keranjang dan mengubah kuantitasnya. Karena di React data tidak bisa dikirim ke samping, solusinya adalah **Lifting State Up**—naikkan state `cart` ke induk bersama terdekat (`App`).',
        'Dengan menyimpan `cart` hanya di `App` (**Single Source of Truth**), kita cukup mengirim `cart` turun ke kedua panel lewat props dan mengirim fungsi handler (`onAdd`, `onChangeQty`, `onRemove`) ke komponen yang membutuhkannya. Begitu `CatalogPanel` memanggil `onAdd(produk)`, `App` memperbarui `cart`, dan kedua panel otomatis ikut ter-update bersamaan.',
        'Cobalah **Simulator Re-Render React** tepat di bawah sub-modul ini: ketik di kotak pencarian dan klik `+ Tambah` pada produk. Perhatikan bagaimana satu state `cart` dan satu `searchQuery` di panel Inspektor menggerakkan seluruh katalog, sisa stok, dan total tagihan secara serentak tanpa duplikasi state.',
      ],
      analogy:
        'Bayangkan dapur dan kasir dalam satu rumah makan kecil. Kalau kasir dan koki masing-masing menulis buku pesanan sendiri-sendiri, catatan cepat berbeda. Solusinya: taruh satu papan pesanan bersama di tengah (`Lifting State Up`) yang dibaca keduanya secara serentak.',
      bullets: [
        'Selalu cari **state minimal**: bila suatu nilai bisa dihitung dari state/props lain, itu bukan state (itu Derived State).',
        'Lifting State Up = pindahkan state ke induk terdekat yang menaungi seluruh komponen yang membutuhkannya.',
        'Satu sumber kebenaran (*Single Source of Truth*) membuat katalog dan struk mustahil tidak sinkron.',
        'Coba **Simulator** di bawah untuk melihat siklus render dan inspektor JSON state secara langsung.',
      ],
      table: {
        caption: 'Pemetaan Tanggung Jawab Komponen pada Layar Kasir F11',
        headers: ['Komponen', 'Tanggung Jawab', 'Memiliki State?'],
        rows: [
          ['`App` (Induk)', 'Simpan `searchQuery`, `cart`, `cashText`; hitung Derived State', 'Ya (sumber tunggal)'],
          ['`CatalogPanel` (Anak kiri)', 'Tampilkan input cari & daftar produk tersaring', 'Tidak (lewat Props)'],
          ['`CartPanel` (Anak kanan)', 'Tampilkan isi keranjang, tombol `+/-`, & form bayar', 'Tidak (lewat Props)'],
          ['`PanelBox` (Pembungkus)', 'Bingkai judul & slot `children`', 'Tidak (murni UI)'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Lifting State Up pada Induk App.tsx',
        language: 'tsx',
        caption: 'Satu state cart di induk mengendalikan panel Katalog dan panel Struk sekaligus.',
        lines: [
          {
            code: 'export function PosParent() {',
            syntaxFocus: 'Komponen induk bersama',
            explanation: 'Menaungi CatalogPanel dan CartPanel agar keduanya bisa berbagi data keranjang.',
            whyUsed: 'Menjadi lokasi resmi state yang dibutuhkan lebih dari satu komponen anak.',
          },
          {
            code: '  const [searchQuery, setSearchQuery] = useState("");',
            syntaxFocus: 'State minimal pencarian',
            explanation: 'Satu-satunya sumber kebenaran kata kunci kotak pencarian.',
            whyUsed: 'Dipakai menghitung filteredProducts saat render.',
          },
          {
            code: '  const [cart, setCart] = useState<CartItem[]>([]);',
            syntaxFocus: 'Single Source of Truth',
            explanation: 'Menyimpan seluruh isi keranjang belanja di induk.',
            whyUsed: 'Dipakai CatalogPanel (sisa stok) dan CartPanel (daftar & total).',
          },
          {
            code: '  const filteredProducts = DUMMY_PRODUCTS.filter((p) =>',
            syntaxFocus: 'Derived filteredProducts',
            explanation: 'Menyaring daftar produk langsung dari data dummy dan searchQuery.',
            whyUsed: 'Tidak perlu membuat state kedua untuk hasil pencarian.',
          },
          {
            code: '    p.name.toLowerCase().includes(searchQuery.trim().toLowerCase())',
            syntaxFocus: 'Normalisasi huruf & spasi',
            explanation: 'Menghindari pencarian gagal akibat huruf kapital atau spasi di tepi.',
            whyUsed: 'Pengalaman mengetik kasir jauh lebih nyaman.',
          },
          {
            code: '  );',
            syntaxFocus: 'Akhir filter',
            explanation: 'Menutup pemetaan produk tersaring.',
            whyUsed: 'Siap dikirim turun ke CatalogPanel.',
          },
          {
            code: '  function handleAdd(product: Product) {',
            syntaxFocus: 'Handler di pemilik state',
            explanation: 'Karena state cart tinggal di PosParent, fungsi pengubahnya juga tinggal di sini.',
            whyUsed: 'Menegakkan aturan bahwa hanya pemilik state yang memanggil setCart.',
          },
          {
            code: '    setCart((prev) => addItemToCart(prev, product));',
            syntaxFocus: 'Delegasi ke fungsi murni',
            explanation: 'Memanggil fungsi pembantu immutabel dari utilitas agar komponen tetap bersih.',
            whyUsed: 'Logika keranjang mudah dibaca dan diuji terpisah dari UI.',
          },
          {
            code: '  }',
            syntaxFocus: 'Penutup handleAdd',
            explanation: 'Mengakhiri handler tambah produk.',
            whyUsed: 'Akan diteruskan sebagai prop onAdd ke CatalogPanel.',
          },
          {
            code: '  return (',
            syntaxFocus: 'Komposisi dua saudara',
            explanation: 'Merender dua panel berdampingan yang sama-sama membaca cart dari induk.',
            whyUsed: 'Keduanya otomatis ikut berubah setiap kali cart diperbarui.',
          },
          {
            code: '    <>',
            syntaxFocus: 'Fragment',
            explanation: 'Membungkus kedua komponen saudara tanpa menambah div berlebih.',
            whyUsed: 'Menjaga struktur JSX tetap rapi.',
          },
          {
            code: '      <CatalogPanel products={filteredProducts} cart={cart} query={searchQuery} onQueryChange={setSearchQuery} onAdd={handleAdd} />',
            syntaxFocus: 'Props turun & callback naik (Kiri)',
            explanation: 'Mengirim daftar tersaring, keranjang untuk hitung sisa stok, dan callback ke kiri.',
            whyUsed: 'CatalogPanel tidak menyimpan duplikat state keranjang sendiri.',
          },
          {
            code: '      <CartPanel cart={cart} onClear={() => setCart([])} />',
            syntaxFocus: 'Props turun & callback naik (Kanan)',
            explanation: 'Mengirim keranjang yang persis sama ke panel struk kanan.',
            whyUsed: 'Dijamin 100% sinkron dengan sisa stok di panel kiri.',
          },
          {
            code: '    </>',
            syntaxFocus: 'Penutup Fragment',
            explanation: 'Menutup pembungkus dua panel.',
            whyUsed: 'Melengkapi return tunggal.',
          },
          {
            code: '  );',
            syntaxFocus: 'Akhir return',
            explanation: 'Mengakhiri tampilan induk PosParent.',
            whyUsed: 'Siap dipanggil sebagai halaman utama aplikasi.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup PosParent',
            explanation: 'Mengakhiri definisi komponen induk.',
            whyUsed: 'Pola arsitektur utama aplikasi React.',
          },
        ],
      },
      exercises: [
        {
          id: 'f11-m7-ex1',
          title: 'Thinking in React: Klasifikasi State Minimal vs Derived',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Lengkapi `classifyField(name: string): "state" | "derived"` untuk menentukan mana data yang wajib disimpan sebagai state (`"cart"`, `"searchQuery"`, `"cashText"`) dan mana yang cukup dihitung sebagai derived (`"subtotal"`, `"filteredProducts"`, `"changeDue"`).',
          starterCode: `function classifyField(name: string): "state" | "derived" {
  // Kembalikan "state" untuk data mentah input/aksi user, "derived" untuk hasil hitungan
  return "derived";
}

console.log(classifyField("cart"));
console.log(classifyField("subtotal"));
console.log(classifyField("searchQuery"));
console.log(classifyField("filteredProducts"));`,
          expectedOutput: ['state', 'derived', 'state', 'derived'],
          hints: [
            'Simpan daftar state minimal dalam array: const rawState = ["cart", "searchQuery", "cashText"];',
            'Gunakan rawState.includes(name) ? "state" : "derived".',
          ],
          solution: `function classifyField(name: string): "state" | "derived" {
  const rawState = ["cart", "searchQuery", "cashText"];
  return rawState.includes(name) ? "state" : "derived";
}

console.log(classifyField("cart"));
console.log(classifyField("subtotal"));
console.log(classifyField("searchQuery"));
console.log(classifyField("filteredProducts"));`,
        },
        {
          id: 'f11-m7-ex2',
          title: 'Single Source of Truth: Sisa Stok & Total dari Satu Cart',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Lengkapi dua fungsi pembaca satu array `cart`: `getRemainingStock(product, cart)` (stok awal dikurangi qty produk tsb di cart) dan `getCartTotal(cart)` (total harga seluruh isi cart).',
          starterCode: `interface Product {
  sku: string;
  price: number;
  stock: number;
}

interface CartItem {
  sku: string;
  price: number;
  qty: number;
}

function getRemainingStock(product: Product, cart: readonly CartItem[]): number {
  return product.stock;
}

function getCartTotal(cart: readonly CartItem[]): number {
  return 0;
}

const kopi: Product = { sku: "KPI-01", price: 45000, stock: 5 };
const sharedCart: CartItem[] = [{ sku: "KPI-01", price: 45000, qty: 2 }];

console.log(\`sisa:\${getRemainingStock(kopi, sharedCart)} total:\${getCartTotal(sharedCart)}\`);`,
          expectedOutput: ['sisa:3 total:90000'],
          hints: [
            'Cari item: const found = cart.find((i) => i.sku === product.sku);',
            'Kembalikan product.stock - (found?.qty ?? 0).',
            'getCartTotal memakai cart.reduce((sum, i) => sum + i.price * i.qty, 0).',
          ],
          solution: `interface Product {
  sku: string;
  price: number;
  stock: number;
}

interface CartItem {
  sku: string;
  price: number;
  qty: number;
}

function getRemainingStock(product: Product, cart: readonly CartItem[]): number {
  const found = cart.find((item) => item.sku === product.sku);
  return product.stock - (found?.qty ?? 0);
}

function getCartTotal(cart: readonly CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

const kopi: Product = { sku: "KPI-01", price: 45000, stock: 5 };
const sharedCart: CartItem[] = [{ sku: "KPI-01", price: 45000, qty: 2 }];

console.log(\`sisa:\${getRemainingStock(kopi, sharedCart)} total:\${getCartTotal(sharedCart)}\`);`,
        },
        {
          id: 'f11-m7-ex3',
          title: 'Simulasi Interaksi 2 Saudara lewat Induk PosParent',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Simulasikan pola Lifting State Up: lengkapi `createPosStore` agar `onAddFromCatalog(sku)` menambah barang ke `cart` bersama, `onRemoveFromCart(sku)` menghapusnya, dan `snapshot()` mengembalikan ringkasan kedua panel secara serentak.',
          starterCode: `interface Product {
  sku: string;
  price: number;
  stock: number;
}

interface CartItem {
  sku: string;
  price: number;
  qty: number;
}

function createPosStore(products: readonly Product[]) {
  let cart: CartItem[] = [];

  function onAddFromCatalog(sku: string): void {
    const product = products.find((p) => p.sku === sku);
    if (!product) return;
    // Perbarui cart secara immutabel (cek stok dulu)
  }

  function onRemoveFromCart(sku: string): void {
    // Hapus item dengan .filter()
  }

  function snapshot(): string {
    const qty = cart.reduce((s, i) => s + i.qty, 0);
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const sisaKopi = (products.find((p) => p.sku === "KPI-01")?.stock ?? 0) -
      (cart.find((i) => i.sku === "KPI-01")?.qty ?? 0);
    return \`sisaKopi:\${sisaKopi} | cartQty:\${qty} | total:\${total}\`;
  }

  function getCart(): readonly CartItem[] {
    return cart;
  }

  return { onAddFromCatalog, onRemoveFromCart, snapshot, getCart };
}

const store = createPosStore([
  { sku: "KPI-01", price: 45000, stock: 3 },
  { sku: "TEH-01", price: 20000, stock: 5 },
]);
const cart0 = store.getCart();
store.onAddFromCatalog("KPI-01");
const cart1 = store.getCart();
const item1 = cart1[0];
store.onAddFromCatalog("KPI-01");
const cart2 = store.getCart();
store.onAddFromCatalog("TEH-01");
const cart3 = store.getCart();
console.log(store.snapshot());
store.onRemoveFromCart("TEH-01");
const cart4 = store.getCart();
console.log(store.snapshot());
const immutableOk =
  cart0.length === 0 &&
  cart0 !== cart1 &&
  cart1 !== cart2 &&
  item1?.qty === 1 &&
  cart2[0] !== item1 &&
  cart3 !== cart4 &&
  cart3.length === 2;
console.log(\`immutable:\${immutableOk}\`);`,
          expectedOutput: [
            'sisaKopi:1 | cartQty:3 | total:110000',
            'sisaKopi:1 | cartQty:2 | total:90000',
            'immutable:true',
          ],
          hints: [
            'Di onAddFromCatalog: cek apakah existing = cart.find((i) => i.sku === sku). Jika ada dan stok cukup, map +1; jika belum, spread [...cart, { sku, price: product.price, qty: 1 }].',
            'Di onRemoveFromCart: cart = cart.filter((i) => i.sku !== sku).',
          ],
          solution: `interface Product {
  sku: string;
  price: number;
  stock: number;
}

interface CartItem {
  sku: string;
  price: number;
  qty: number;
}

function createPosStore(products: readonly Product[]) {
  let cart: CartItem[] = [];

  function onAddFromCatalog(sku: string): void {
    const product = products.find((p) => p.sku === sku);
    if (!product) return;
    const existing = cart.find((item) => item.sku === sku);
    if (existing) {
      if (existing.qty >= product.stock) return;
      cart = cart.map((item) =>
        item.sku === sku ? { ...item, qty: item.qty + 1 } : item
      );
      return;
    }
    cart = [...cart, { sku: product.sku, price: product.price, qty: 1 }];
  }

  function onRemoveFromCart(sku: string): void {
    cart = cart.filter((item) => item.sku !== sku);
  }

  function snapshot(): string {
    const qty = cart.reduce((s, i) => s + i.qty, 0);
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const sisaKopi = (products.find((p) => p.sku === "KPI-01")?.stock ?? 0) -
      (cart.find((i) => i.sku === "KPI-01")?.qty ?? 0);
    return \`sisaKopi:\${sisaKopi} | cartQty:\${qty} | total:\${total}\`;
  }

  function getCart(): readonly CartItem[] {
    return cart;
  }

  return { onAddFromCatalog, onRemoveFromCart, snapshot, getCart };
}

const store = createPosStore([
  { sku: "KPI-01", price: 45000, stock: 3 },
  { sku: "TEH-01", price: 20000, stock: 5 },
]);
const cart0 = store.getCart();
store.onAddFromCatalog("KPI-01");
const cart1 = store.getCart();
const item1 = cart1[0];
store.onAddFromCatalog("KPI-01");
const cart2 = store.getCart();
store.onAddFromCatalog("TEH-01");
const cart3 = store.getCart();
console.log(store.snapshot());
store.onRemoveFromCart("TEH-01");
const cart4 = store.getCart();
console.log(store.snapshot());
const immutableOk =
  cart0.length === 0 &&
  cart0 !== cart1 &&
  cart1 !== cart2 &&
  item1?.qty === 1 &&
  cart2[0] !== item1 &&
  cart3 !== cart4 &&
  cart3.length === 2;
console.log(\`immutable:\${immutableOk}\`);`,
        },
      ],
      pitfalls: [
        {
          title: 'Menduplikasi state cart di CatalogPanel dan CartPanel',
          mistake: 'Setiap panel menyimpan salinan keranjang sendiri sehingga sisa stok dan total struk cepat tidak cocok.',
          industryFix: 'Angkat state ke induk bersama (Lifting State Up) dan kirim data lewat props.',
        },
        {
          title: 'Mengangkat semua state langsung ke App padahal hanya dipakai 1 komponen kecil',
          mistake: 'Membuat file induk membengkak dan sulit dirawat ketika state sebenarnya lokal (misalnya teks bantuan satu kotak).',
          industryFix: 'Angkat state hanya setinggi induk terdekat yang benar-benar membutuhkannya.',
        },
      ],
    },

    // =========================================================================
    // 11.8 — Styling dengan Tailwind CSS v4 & Inspeksi DevTools
    // =========================================================================
    {
      id: 'f11-m8',
      code: '11.8',
      title: 'Styling dengan Tailwind CSS v4 & Inspeksi DevTools',
      summary:
        'Setelah ini kamu bisa memasang Tailwind CSS v4 di Vite, memetakan kelas utilitas ke properti CSS murni, mencegah bug kelas dinamis, memakai min-w-0 & tabular-nums, serta mengaudit tampilan di DevTools.',
      estimatedMinutes: 180,
      paragraphs: [
        'Setelah menguasai dasar CSS dan Layout di F03–F04, kini kita mengenal **Tailwind CSS v4**. Tailwind bukan pengganti ilmu CSS—setiap kelasnya memetakan langsung 1-ke-1 ke properti CSS biasa. Contohnya, `flex items-center justify-between` adalah `display: flex; align-items: center; justify-content: space-between;`, sedangkan `gap-4` adalah `gap: 1rem;`. Dengan Tailwind, kita menata komponen React langsung pada `className` tanpa bolak-balik mencari nama class di file `.css` terpisah.',
        'Pada **Tailwind CSS v4** di proyek Vite, pemasangannya jauh lebih ringkas: cukup jalankan `npm install -D tailwindcss @tailwindcss/vite`, tambahkan plugin `tailwindcss()` di `vite.config.ts`, lalu tulis satu baris `@import "tailwindcss";` di file `src/index.css`. Tidak perlu lagi membuat file `tailwind.config.js` terpisah untuk penggunaan standar.',
        'Ada dua kelas penyelamat wajib pada aplikasi kasir. Pertama, **`min-w-0`** pada anak Grid atau Flex agar teks panjang (`truncate`) dan daftar bisa menyusut rapi tanpa mendorong kolom meluber. Kedua, **`tabular-nums`** pada nominal Rupiah dan kuantitas agar lebar digit `1` sama persis dengan digit `8`, sehingga deretan angka di struk kasir lurus sejajar vertikal.',
        'Waspadai satu jebakan fatal: **jangan merangkai nama kelas Tailwind lewat template string dinamis**, seperti ``className={`bg-${warna}-500`}``. Compiler Tailwind memindai kode sumber sebagai teks statis saat build; kelas setengah jadi tidak terdeteksi dan warnanya hilang di hasil produksi! Selalu tulis nama kelas **utuh** di dalam objek peta (`STATUS_CLASSES`). Terakhir, gunakan tab **Elements → Styles & Computed** di DevTools browser untuk memeriksa kotak piksel Box Model dan aturan mana yang sedang aktif.',
      ],
      analogy:
        'Kalau CSS tradisional seperti menjahit seragam dari kain meteran dengan nama pola buatan sendiri, Tailwind seperti rak kancing dan saku standar siap pasang: kamu langsung merakit `p-4 flex justify-between` tepat di komponen React, cepat dan konsisten di seluruh tim.',
      bullets: [
        'Setup Tailwind v4 di Vite: paket `tailwindcss` + `@tailwindcss/vite`, plugin di `vite.config.ts`, dan `@import "tailwindcss";` di `src/index.css`.',
        'Pasang `min-w-0` pada anak Grid/Flex dan `tabular-nums` pada deretan harga/nominal Rupiah.',
        'Hindari ``bg-${color}-500``; selalu tulis nama kelas lengkap dalam peta objek (anti Purge Bug).',
        'Gunakan Chrome/Edge DevTools tab **Elements** → **Styles** & **Computed** untuk mengaudit Box Model nyata.',
      ],
      table: {
        caption: 'Terjemahan Cepat Properti CSS (F03–F04) ke Kelas Tailwind v4',
        headers: ['CSS Murni', 'Kelas Tailwind', 'Kegunaan di Kasir'],
        rows: [
          ['`display: flex; align-items: center;`', '`flex items-center`', 'Menyejajarkan ikon, judul, & tombol'],
          ['`padding: 1rem; gap: 1rem;`', '`p-4 gap-4`', 'Ruang dalam panel & jarak antar kartu'],
          ['`min-width: 0px;`', '`min-w-0`', 'Cegah kolom Grid/Flex meluber'],
          ['`font-variant-numeric: tabular-nums;`', '`tabular-nums`', 'Angka Rupiah lurus sejajar ke bawah'],
          ['`@media (min-width: 1024px) { grid-template-columns: minmax(0,1fr) 360px }`', '`lg:grid-cols-[minmax(0,1fr)_360px]`', 'Layar kasir 2 kolom di laptop'],
        ],
      },
      dissectedCode: {
        title: 'Bedah Layout Kasir Responsif & Peta Kelas Utuh Tailwind v4',
        language: 'tsx',
        caption: 'Perhatikan penggunaan objek peta kelas utuh (tanpa string terpotong), min-w-0, dan tabular-nums.',
        lines: [
          {
            code: 'const STOCK_BADGE_CLASS = {',
            syntaxFocus: 'Peta objek kelas utuh',
            explanation: 'Mendefinisikan kelas Tailwind lengkap untuk setiap status stok produk.',
            whyUsed: 'Compiler Tailwind dapat memindai seluruh nama kelas sehingga tidak terbuang saat build.',
          },
          {
            code: '  ok: "bg-emerald-50 text-emerald-800 border-emerald-200",',
            syntaxFocus: 'Status stok aman',
            explanation: 'String kelas lengkap untuk latar hijau lembut, teks gelap, dan border tipis.',
            whyUsed: 'Memberi kontras nyaman dan cepat terbaca oleh kasir.',
          },
          {
            code: '  low: "bg-amber-50 text-amber-800 border-amber-200",',
            syntaxFocus: 'Status stok menipis',
            explanation: 'String kelas lengkap bernuansa kuning sebagai penanda peringatan stok.',
            whyUsed: 'Semua nama kelas tertulis utuh secara statis.',
          },
          {
            code: '  out: "bg-rose-50 text-rose-800 border-rose-200",',
            syntaxFocus: 'Status stok habis',
            explanation: 'String kelas lengkap bernuansa merah untuk barang yang tidak bisa dijual.',
            whyUsed: 'Menghindari jebakan string template dinamis bg-${warna}-50.',
          },
          {
            code: '} as const;',
            syntaxFocus: 'as const',
            explanation: 'Mengunci peta objek agar bersifat readonly dan tipenya ketat.',
            whyUsed: 'Mencegah salah ketik kunci status di TypeScript.',
          },
          {
            code: 'export function CashierShell() {',
            syntaxFocus: 'Komponen rangka layar kasir',
            explanation: 'Menyusun area katalog dan area struk memakai utilitas Grid Tailwind.',
            whyUsed: 'Menunjukkan penerapan praktis responsif mobile-first di JSX.',
          },
          {
            code: '  return (',
            syntaxFocus: 'return JSX',
            explanation: 'Mengembalikan kerangka dua kolom responsif.',
            whyUsed: 'Di ponsel otomatis menumpuk 1 kolom, di laptop 1024px melebar menjadi 2 kolom.',
          },
          {
            code: '    <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 p-6 lg:grid-cols-[minmax(0,1fr)_360px]">',
            syntaxFocus: 'lg:grid-cols-[minmax(0,1fr)_360px]',
            explanation: 'Container terpusat (mx-auto max-w-6xl) dengan 1 kolom di HP dan 2 kolom presisi di laptop.',
            whyUsed: 'Sama persis dengan pola layar kasir 2 kolom di F04 namun jauh lebih ringkas.',
          },
          {
            code: '      <section className="min-w-0 rounded-xl border border-slate-200 bg-white p-5">',
            syntaxFocus: 'min-w-0 penyelamat Grid',
            explanation: 'Mengizinkan panel kiri menyusut bila ada teks nama produk yang panjang.',
            whyUsed: 'Mencegah horizontal overflow di layar laptop kecil atau tablet.',
          },
          {
            code: '        <span className={STOCK_BADGE_CLASS.ok}>Tersedia</span>',
            syntaxFocus: 'Pakai peta kelas utuh',
            explanation: 'Memilih string kelas lengkap dari objek STOCK_BADGE_CLASS.',
            whyUsed: 'Aman terhadap pemindaian statis Tailwind saat build produksi.',
          },
          {
            code: '        <p className="mt-3 font-mono text-sm font-semibold tabular-nums text-slate-900">Rp 45.000</p>',
            syntaxFocus: 'tabular-nums',
            explanation: 'Menyamakan lebar seluruh digit angka agar harga tersusun sejajar ke bawah.',
            whyUsed: 'Wajib untuk struk kasir dan ringkasan pembayaran.',
          },
          {
            code: '      </section>',
            syntaxFocus: 'Penutup panel',
            explanation: 'Menutup elemen panel katalog.',
            whyUsed: 'Melengkapi satu sel dalam grid utama.',
          },
          {
            code: '    </main>',
            syntaxFocus: 'Penutup <main>',
            explanation: 'Menutup wadah grid layar kasir.',
            whyUsed: 'Struktur semantik dan responsif selesai.',
          },
          {
            code: '  );',
            syntaxFocus: 'Akhir return',
            explanation: 'Mengakhiri tampilan komponen.',
            whyUsed: 'Siap diperiksa lewat DevTools Elements & Computed.',
          },
          {
            code: '}',
            syntaxFocus: 'Penutup CashierShell',
            explanation: 'Mengakhiri definisi komponen.',
            whyUsed: 'Pola yang sama dipakai di proyek mini laptop F11.',
          },
        ],
      },
      exercises: [
        {
          id: 'f11-m8-ex1',
          title: 'Peta Kelas Tailwind Utuh (Anti Purge Bug)',
          difficulty: 1,
          language: 'typescript',
          instruction:
            'Lengkapi `getStockBadgeClass(status)` memakai objek peta kelas lengkap agar tidak merakit nama kelas lewat template string terpotong. Kembalikan kelas utuh untuk `"ok"`, `"low"`, dan `"out"`.',
          starterCode: `type StockStatus = "ok" | "low" | "out";

const BADGE_CLASSES: Record<StockStatus, string> = {
  ok: "bg-emerald-50 text-emerald-800",
  low: "bg-amber-50 text-amber-800",
  out: "bg-rose-50 text-rose-800",
};

function getStockBadgeClass(status: StockStatus): string {
  // Kembalikan kelas utuh dari BADGE_CLASSES berdasarkan status
  return "";
}

console.log(getStockBadgeClass("ok"));
console.log(getStockBadgeClass("out"));`,
          expectedOutput: [
            'bg-emerald-50 text-emerald-800',
            'bg-rose-50 text-rose-800',
          ],
          hints: [
            'Cukup return BADGE_CLASSES[status]; agar seluruh nama kelas selalu tertulis utuh.',
          ],
          solution: `type StockStatus = "ok" | "low" | "out";

const BADGE_CLASSES: Record<StockStatus, string> = {
  ok: "bg-emerald-50 text-emerald-800",
  low: "bg-amber-50 text-amber-800",
  out: "bg-rose-50 text-rose-800",
};

function getStockBadgeClass(status: StockStatus): string {
  return BADGE_CLASSES[status];
}

console.log(getStockBadgeClass("ok"));
console.log(getStockBadgeClass("out"));`,
        },
        {
          id: 'f11-m8-ex2',
          title: 'Pembangun Kelas Layout Kasir Responsif',
          difficulty: 2,
          language: 'typescript',
          instruction:
            'Lengkapi `getLayoutClass(mode: "mobile-stack" | "cashier-2col")` agar selalu menyertakan `"grid gap-6"`, memakai `"grid-cols-1"` untuk `"mobile-stack"`, dan `"grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px]"` untuk `"cashier-2col"`.',
          starterCode: `function getLayoutClass(mode: "mobile-stack" | "cashier-2col"): string {
  // Kembalikan kombinasi kelas grid Tailwind yang lengkap
  return "";
}

console.log(getLayoutClass("mobile-stack"));
console.log(getLayoutClass("cashier-2col"));`,
          expectedOutput: [
            'grid gap-6 grid-cols-1',
            'grid gap-6 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px]',
          ],
          hints: [
            'Simpan kedua string utuh dalam kondisi if/else atau objek peta.',
          ],
          solution: `function getLayoutClass(mode: "mobile-stack" | "cashier-2col"): string {
  if (mode === "mobile-stack") {
    return "grid gap-6 grid-cols-1";
  }
  return "grid gap-6 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px]";
}

console.log(getLayoutClass("mobile-stack"));
console.log(getLayoutClass("cashier-2col"));`,
        },
        {
          id: 'f11-m8-ex3',
          title: 'Kelas Tombol Kasir Berdasarkan Variant & Disabled',
          difficulty: 3,
          language: 'typescript',
          instruction:
            'Lengkapi `getButtonClass(variant: "primary" | "ghost", disabled: boolean): string`. Mulai dari base `"px-3 py-1.5 rounded-lg text-sm font-semibold tabular-nums"`, lalu tambahkan warna varian lengkap (primary: `"bg-teal-700 text-white"`, ghost: `"border border-slate-300 text-slate-700"`), serta `"opacity-50 cursor-not-allowed"` jika `disabled` bernilai `true`.',
          starterCode: `function getButtonClass(variant: "primary" | "ghost", disabled: boolean): string {
  const base = "px-3 py-1.5 rounded-lg text-sm font-semibold tabular-nums";
  // Gabungkan kelas base + varian + status disabled bila true
  return base;
}

console.log(getButtonClass("primary", false));
console.log(getButtonClass("ghost", true));`,
          expectedOutput: [
            'px-3 py-1.5 rounded-lg text-sm font-semibold tabular-nums bg-teal-700 text-white',
            'px-3 py-1.5 rounded-lg text-sm font-semibold tabular-nums border border-slate-300 text-slate-700 opacity-50 cursor-not-allowed',
          ],
          hints: [
            'Siapkan const VARIANT = { primary: "bg-teal-700 text-white", ghost: "border border-slate-300 text-slate-700" };',
            'Rangkai ke array bagian lalu gabungkan dengan .join(" ").',
          ],
          solution: `function getButtonClass(variant: "primary" | "ghost", disabled: boolean): string {
  const base = "px-3 py-1.5 rounded-lg text-sm font-semibold tabular-nums";
  const variantClasses = {
    primary: "bg-teal-700 text-white",
    ghost: "border border-slate-300 text-slate-700",
  };
  const parts = [base, variantClasses[variant]];
  if (disabled) parts.push("opacity-50 cursor-not-allowed");
  return parts.join(" ");
}

console.log(getButtonClass("primary", false));
console.log(getButtonClass("ghost", true));`,
        },
      ],
      pitfalls: [
        {
          title: 'Merakit nama kelas Tailwind secara dinamis (Purge Bug)',
          mistake: 'Menulis `bg-${warna}-500` membuat compiler Tailwind gagal mengenali kelas saat build produksi sehingga tampilan polos tanpa warna.',
          industryFix: 'Selalu tulis nama kelas lengkap lewat objek peta statis seperti BADGE_CLASSES[status].',
        },
        {
          title: 'Memasang aturan Tailwind v3 (tailwind.config.js) pada proyek Tailwind v4',
          mistake: 'Menjalankan perintah lama `npx tailwindcss init -p` pada paket Tailwind v4 gagal dan membingungkan pemula.',
          industryFix: 'Untuk Tailwind v4 di Vite, cukup pasang `@tailwindcss/vite`, daftarkan plugin di `vite.config.ts`, dan tulis `@import "tailwindcss";` di `src/index.css`.',
        },
      ],
    },
  ],

  // ===========================================================================
  // CHALLENGE (6 blank berurutan b1–b6)
  // ===========================================================================
  challenge: {
    title: 'Lengkapi Komponen Layar Kasir Reaktif React + Tailwind',
    fileName: 'PosCashierPanel.tsx',
    language: 'tsx',
    context:
      'Potongan komponen layar kasir TokoKarsa berikut membutuhkan 6 kata kunci inti React Dasar: deklarasi state, perhitungan Derived State, penghapusan immutabel, atribut kelas JSX, Controlled Input, dan prop key stabil. Lengkapi b1–b6 di bawah ini.',
    lines: [
      {
        lineNumber: 1,
        parts: [
          { type: 'text', value: 'const [cart, setCart] = ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: '<CartItem[]>([]);' },
        ],
      },
      {
        lineNumber: 2,
        parts: [
          { type: 'text', value: 'const subtotal = cart.' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: '((sum, item) => sum + item.price * item.qty, 0);' },
        ],
      },
      {
        lineNumber: 3,
        parts: [
          { type: 'text', value: 'const removeItem = (sku: string) => setCart((prev) => prev.' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: '((i) => i.sku !== sku));' },
        ],
      },
      {
        lineNumber: 4,
        parts: [
          { type: 'text', value: 'return (' },
        ],
      },
      {
        lineNumber: 5,
        parts: [
          { type: 'text', value: '  <section ' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: '="grid gap-4 p-4">' },
        ],
      },
      {
        lineNumber: 6,
        parts: [
          { type: 'text', value: '    <input ' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: '={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />' },
        ],
      },
      {
        lineNumber: 7,
        parts: [
          { type: 'text', value: '    <ul>{cart.map((item) => <li key={item.' },
          { type: 'blank', blankId: 'b6' },
          { type: 'text', value: '}>{item.name}</li>)}</ul>' },
        ],
      },
      {
        lineNumber: 8,
        parts: [
          { type: 'text', value: '  </section>' },
        ],
      },
      {
        lineNumber: 9,
        parts: [
          { type: 'text', value: ');' },
        ],
      },
    ],
    blanks: {
      b1: {
        id: 'b1',
        placeholder: 'nama hook',
        acceptedAnswers: ['useState'],
        hint: 'Hook bawaan React untuk menyimpan data hidup komponen (keranjang).',
        widthCh: 12,
      },
      b2: {
        id: 'b2',
        placeholder: 'method array',
        acceptedAnswers: ['reduce'],
        hint: 'Method array untuk meringkas seluruh baris keranjang menjadi satu angka subtotal.',
        widthCh: 14,
      },
      b3: {
        id: 'b3',
        placeholder: 'method hapus',
        acceptedAnswers: ['filter'],
        hint: 'Method immutabel yang membentuk array baru tanpa item dengan SKU yang dihapus.',
        widthCh: 14,
      },
      b4: {
        id: 'b4',
        placeholder: 'atribut CSS',
        acceptedAnswers: ['className'],
        hint: 'Pengganti atribut class di dalam sintaks JSX.',
        widthCh: 13,
      },
      b5: {
        id: 'b5',
        placeholder: 'atribut input',
        acceptedAnswers: ['value'],
        hint: 'Atribut yang mengikat isi kotak input ke state pada pola Controlled Component.',
        widthCh: 15,
      },
      b6: {
        id: 'b6',
        placeholder: 'field unik',
        acceptedAnswers: ['sku'],
        hint: 'Kode unik produk TokoKarsa untuk menjaga identitas stabil setiap baris.',
        widthCh: 12,
      },
    },
    expectedOutput: [
      '[OK] State keranjang dideklarasikan dengan useState<CartItem[]>([]).',
      '[OK] Derived State subtotal dihitung langsung memakai .reduce().',
      '[OK] Penghapusan item memakai .filter() immutabel dan functional updater.',
      '[OK] JSX memakai className, Controlled Input value, serta key={item.sku}.',
    ],
  },

  // ===========================================================================
  // SCRATCH MISSION (8 rubrik anti-komentar, luwes, zero any & zero useEffect)
  // ===========================================================================
  scratchMission: {
    title: 'Bangun Layar Kasir React + Tailwind (Data Dummy) dari Nol',
    milestoneName: 'Milestone 11 · Layar Kasir React Dasar',
    scenario:
      'Tulis komponen PosCashierPage.tsx lengkap dengan tipe TypeScript ketat (tanpa any), state keranjang & pencarian (useState), pembaruan immutabel memakai functional updater + .filter(), perhitungan subtotal Derived State (.reduce()), Controlled Input, daftar ber-key stabil (sku/id), serta kelas layout responsif Tailwind.',
    fileName: 'src/pages/PosCashierPage.tsx',
    requirements: [
      'Gunakan useState untuk menyimpan state keranjang dan kata kunci pencarian/input.',
      'Perbarui keranjang secara immutabel memakai functional updater (prev => ...) dengan spread atau .map().',
      'Sediakan fitur hapus item immutabel memakai .filter() (tanpa .push() atau .splice()).',
      'Hitung subtotal sebagai Derived State menggunakan .reduce().',
      'Pasangkan Controlled Input dengan value={...} dan onChange={... target.value}.',
      'Render daftar item memakai .map() dengan key stabil berbasis sku atau id.',
      'Gunakan styling Tailwind (className dengan grid/flex dan min-w-0 atau tabular-nums).',
      'Gunakan kontrak interface/type TypeScript ketat tanpa tipe any dan tetap murni React Dasar.',
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Definisikan Kontrak Tipe & Deklarasikan State',
        instruction:
          'Buat interface Product dan CartItem (tanpa tipe any), lalu deklarasikan state cart dan searchQuery memakai useState di dalam PosCashierPage.',
        whyItMatters:
          'Kontrak tipe ketat mencegah salah properti sejak awal, sementara useState menjadi sumber kebenaran tunggal layar kasir.',
        syntaxTip:
          'interface CartItem { sku: string; name: string; price: number; qty: number; }\nconst [cart, setCart] = useState<CartItem[]>([]);\nconst [searchQuery, setSearchQuery] = useState("");',
        ruleIds: ['r1', 'r8'],
      },
      {
        stepNumber: 2,
        title: 'Tulis Handler Tambah & Hapus Immutabel',
        instruction:
          'Tambahkan item memakai functional updater setCart((prev) => ...) dengan .map() / spread, serta fungsi hapus memakai .filter(). Hindari .push() dan .splice().',
        whyItMatters:
          'Pembaruan immutabel menjamin React mengenali perubahan referensi memori dan tidak kehilangan item saat klik cepat.',
        syntaxTip:
          'setCart((prev) => [...prev, { sku: p.sku, name: p.name, price: p.price, qty: 1 }]);\nsetCart((prev) => prev.filter((item) => item.sku !== sku));',
        ruleIds: ['r2', 'r3'],
      },
      {
        stepNumber: 3,
        title: 'Hitung Subtotal sebagai Derived State',
        instruction:
          'Hitung total belanja langsung di tubuh komponen menggunakan .reduce() dari state cart tanpa membuat state duplikat.',
        whyItMatters:
          'Menjaga angka total selalu 100% sinkron dengan daftar keranjang di setiap siklus render.',
        syntaxTip:
          'const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);',
        ruleIds: ['r4'],
      },
      {
        stepNumber: 4,
        title: 'Pasang Controlled Input & Daftar Ber-key Stabil',
        instruction:
          'Buat kotak pencarian terkendali (value + onChange memakai target.value) dan tampilkan daftar item dengan .map() serta key={item.sku} (atau item.id).',
        whyItMatters:
          'Controlled Input memudahkan reset & filter langsung, sedangkan key stabil menjaga identitas tiap baris saat item dihapus.',
        syntaxTip:
          '<input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />\n{cart.map((item) => <li key={item.sku}>{item.name}</li>)}',
        ruleIds: ['r5', 'r6'],
      },
      {
        stepNumber: 5,
        title: 'Tata Layar Kasir dengan Tailwind (grid/flex, min-w-0, tabular-nums)',
        instruction:
          'Pasang kelas utilitas Tailwind lengkap memakai className pada kerangka layar (grid/flex), tambahkan min-w-0 pada kolom agar tidak meluber, dan tabular-nums pada nominal harga.',
        whyItMatters:
          'Tampilan tetap rapi di HP maupun laptop dan kolom angka Rupiah selalu sejajar vertikal.',
        syntaxTip:
          '<main className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-[minmax(0,1fr)_360px]">\n  <section className="min-w-0">...</section>\n  <span className="tabular-nums">Rp {subtotal}</span>\n</main>',
        ruleIds: ['r7'],
      },
    ],
    starterCode: `import { useState } from 'react';

// Langkah 1: Buat interface Product & CartItem (tanpa tipe any)

export function PosCashierPage() {
  // Langkah 1: Deklarasikan state cart dan searchQuery dengan useState

  // Langkah 2: Handler tambah (functional updater + spread/map) & hapus (.filter)

  // Langkah 3: Derived State subtotal dengan .reduce()

  // Langkah 4 & 5: Return JSX Controlled Input, list key stabil, dan layout Tailwind
  return (
    <main>
      <h1>Layar Kasir TokoKarsa</h1>
    </main>
  );
}
`,
    solutionCode: `import { useState } from 'react';

interface Product {
  readonly sku: string;
  readonly name: string;
  readonly price: number;
  readonly stock: number;
}

interface CartItem {
  readonly sku: string;
  readonly name: string;
  readonly price: number;
  readonly qty: number;
}

const DUMMY_PRODUCTS: readonly Product[] = [
  { sku: 'KPI-01', name: 'Kopi Arabika 250g', price: 45000, stock: 8 },
  { sku: 'TEH-01', name: 'Teh Melati 100g', price: 22000, stock: 6 },
  { sku: 'ROT-01', name: 'Roti Sourdough', price: 28000, stock: 4 },
];

export function PosCashierPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const normalized = searchQuery.trim().toLowerCase();
  const filteredProducts = normalized
    ? DUMMY_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(normalized) ||
          p.sku.toLowerCase().includes(normalized)
      )
    : DUMMY_PRODUCTS;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  function handleAdd(product: Product): void {
    setCart((prev) => {
      const existing = prev.find((item) => item.sku === product.sku);
      if (existing) {
        if (existing.qty >= product.stock) return prev;
        return prev.map((item) =>
          item.sku === product.sku ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { sku: product.sku, name: product.name, price: product.price, qty: 1 }];
    });
  }

  function handleRemove(sku: string): void {
    setCart((prev) => prev.filter((item) => item.sku !== sku));
  }

  return (
    <main className="mx-auto grid max-w-5xl grid-cols-1 gap-6 p-6 lg:grid-cols-[minmax(0,1fr)_340px]">
      <section className="min-w-0 space-y-4 rounded-xl border border-slate-200 bg-white p-5">
        <h1 className="text-lg font-bold text-slate-900">Katalog TokoKarsa</h1>
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari nama atau SKU..."
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {filteredProducts.map((product) => (
            <article
              key={product.sku}
              className="flex flex-col justify-between rounded-lg border border-slate-200 p-4"
            >
              <div>
                <p className="font-mono text-xs text-slate-500">{product.sku}</p>
                <h2 className="font-semibold text-slate-900">{product.name}</h2>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-mono text-sm font-semibold tabular-nums text-teal-700">
                  Rp {product.price.toLocaleString('id-ID')}
                </span>
                <button
                  type="button"
                  onClick={() => handleAdd(product)}
                  className="rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  + Tambah
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <aside className="min-w-0 space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
        <h2 className="text-base font-bold text-slate-900">Struk Aktif</h2>
        {cart.length === 0 ? (
          <p className="text-sm text-slate-500">Keranjang masih kosong.</p>
        ) : (
          <ul className="divide-y divide-slate-200">
            {cart.map((item) => (
              <li key={item.sku} className="flex items-center justify-between py-2 text-sm">
                <span className="min-w-0 truncate">
                  {item.name} x {item.qty}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemove(item.sku)}
                  className="text-xs font-semibold text-rose-700"
                >
                  Hapus
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="flex items-center justify-between border-t border-slate-300 pt-3 font-bold">
          <span>Subtotal</span>
          <span className="font-mono tabular-nums text-teal-800">
            Rp {subtotal.toLocaleString('id-ID')}
          </span>
        </div>
      </aside>
    </main>
  );
}
`,
    rules: [
      {
        id: 'r1',
        label: 'Menggunakan useState untuk state keranjang dan input pencarian',
        anyPatterns: ['usestate'],
        patternGroups: [['const [', 'let ['], ['usestate<', 'usestate(']],
      },
      {
        id: 'r2',
        label: 'Memperbarui state keranjang secara immutabel memakai functional updater (prev => ...)',
        anyPatterns: ['=>'],
        patternGroups: [['...', '.map(']],
        allRegexPatterns: ['\\bset[a-z0-9_]+\\s*\\(\\s*\\(?\\s*[a-z_$][a-z0-9_$]*\\s*\\)?\\s*=>'],
      },
      {
        id: 'r3',
        label: 'Menghapus item memakai .filter() tanpa mutasi (.push / .splice)',
        anyPatterns: ['.filter('],
        forbiddenPatterns: ['.push(', '.splice('],
      },
      {
        id: 'r4',
        label: 'Menghitung subtotal sebagai Derived State memakai .reduce()',
        anyPatterns: ['.reduce('],
      },
      {
        id: 'r5',
        label: 'Memakai Controlled Input (value + onChange + target.value)',
        anyPatterns: ['onchange='],
        allPatterns: ['value=', 'target.value'],
      },
      {
        id: 'r6',
        label: 'Merender daftar dengan .map() dan key stabil berbasis sku atau id',
        anyPatterns: ['.map('],
        allRegexPatterns: ['key\\s*=\\s*\\{\\s*[a-z_$][a-z0-9_$]*\\.(?:sku|id)\\b\\s*\\}'],
      },
      {
        id: 'r7',
        label: 'Memakai styling Tailwind lengkap (className dengan grid/flex dan min-w-0/tabular-nums)',
        anyPatterns: ['classname='],
        patternGroups: [
          ['grid', 'flex'],
          ['tabular-nums', 'min-w-0'],
        ],
      },
      {
        id: 'r8',
        label: 'Memakai kontrak interface/type TypeScript ketat tanpa any',
        anyPatterns: ['interface ', 'type '],
        forbiddenPatterns: [': any', ':any', 'as any', '<any>', ', any>', ',any>', 'any[]', 'array<any>', 'useeffect'],
      },
    ],
    expectedOutput: [
      '[PASS] Layar kasir memakai useState, functional updater immutabel, dan .filter().',
      '[PASS] Subtotal dihitung sebagai Derived State memakai .reduce().',
      '[PASS] Controlled Input, key stabil, dan styling Tailwind terverifikasi tanpa tipe any.',
    ],
  },

  // ===========================================================================
  // QUIZ (10 soal, sebaran A/B/C/D tepat 2/3/3/2, panjang opsi seimbang)
  // ===========================================================================
  quiz: [
    {
      id: 'f11-q1',
      question: 'Apa inti makna rumus deklaratif UI = f(state) pada React?',
      options: [
        'Tampilan mengikuti data tanpa manipulasi DOM manual di layar',
        'Pengembang wajib memanggil querySelector saat tombol diklik',
        'Halaman HTML dimuat ulang tiap kali isi keranjang berubah',
        'React menyimpan tampilan di basis data lokal browser Anda',
      ],
      correctIndex: 0,
      explanation:
        'Dalam paradigma deklaratif React, kita cukup mengubah data (state) dan mendeskripsikan bentuk tampilan untuk data tersebut; React memperbarui DOM asli secara efisien.',
    },
    {
      id: 'f11-q2',
      question: 'Manakah pasangan aturan penulisan JSX yang valid di dalam komponen React?',
      options: [
        'Nama komponen huruf kecil dan atribut class seperti HTML biasa',
        'Nama komponen PascalCase, satu root element, dan atribut className',
        'Dua tag sejajar dikembalikan langsung tanpa pembungkus Fragment',
        'Tag input dan img dibiarkan terbuka tanpa tanda penutup eksplisit',
      ],
      correctIndex: 1,
      explanation:
        'Nama komponen wajib PascalCase, nilai kembalian JSX harus punya satu root element (atau Fragment <>...</>), dan atribut CSS memakai className.',
    },
    {
      id: 'f11-q3',
      question: 'Mengapa tombol di JSX sebaiknya ditulis onClick={() => onAdd(sku)} dan bukan onClick={onAdd(sku)}?',
      options: [
        'Agar browser mempercepat animasi klik pada semua tombol di layar',
        'Karena callback onAdd dilarang menerima parameter berupa string sku',
        'Agar fungsi onAdd baru dipanggil saat diklik, bukan waktu render',
        'Supaya React menghapus nilai sku setelah komponen selesai digambar',
      ],
      correctIndex: 2,
      explanation:
        'Menulis onClick={onAdd(sku)} langsung menjalankan fungsi di tengah proses render. Membungkusnya dengan arrow function menunda eksekusi sampai tombol benar-benar diklik.',
    },
    {
      id: 'f11-q4',
      question: 'Mengapa cart.push(item); setCart(cart); membuat layar React sering tidak ikut diperbarui?',
      options: [
        'Karena perintah .push() tidak lagi didukung oleh bundler Vite',
        'Karena setCart hanya menerima data berupa teks string biasa',
        'Karena isi array di dalam state wajib diurutkan sebelum disimpan',
        'Karena referensi memori sama sehingga React tidak render ulang',
      ],
      correctIndex: 3,
      explanation:
        'React membandingkan state lama dan baru lewat referensi memori (Object.is). Mutasi langsung mempertahankan alamat memori yang sama sehingga React melewati re-render.',
    },
    {
      id: 'f11-q5',
      question: 'Di dalam satu klik tombol saat count bernilai 0, kode memanggil setCount(count + 1) tiga kali berturut-turut. Berapa nilai akhir count?',
      options: [
        'Menjadi 3 karena tiap panggilan langsung membaca nilai terbaru',
        'Tetap 1 karena ketiganya membaca snapshot count yang sama',
        'Menjadi 0 karena Automatic Batching membatalkan semua setter',
        'Error runtime karena handler hanya boleh memanggil setter sekali',
      ],
      correctIndex: 1,
      explanation:
        'Dalam satu siklus render, state bersifat snapshot (0). Jika nilai baru bergantung pada nilai sebelumnya, gunakan functional updater: setCount((prev) => prev + 1).',
    },
    {
      id: 'f11-q6',
      question: 'Apa yang terjadi jika kita menulis {cart.length && <CartList />} saat keranjang kosong (length = 0)?',
      options: [
        'React otomatis menyembunyikan blok tanpa menampilkan teks apa pun',
        'Browser menghentikan script lalu menampilkan halaman peringatan',
        'React mencetak angka 0 mentah di layar tempat ekspresi ditulis',
        'Komponen CartList tetap tampil penuh dengan warna teks abu-abu',
      ],
      correctIndex: 2,
      explanation:
        'Operator && mengembalikan nilai 0 ketika cart.length bernilai 0. Selalu ubah menjadi boolean tegas seperti {cart.length > 0 && <CartList />}.',
    },
    {
      id: 'f11-q7',
      question: 'Mengapa subtotal keranjang sebaiknya dihitung sebagai Derived State dan tidak disimpan di useState terpisah?',
      options: [
        'Agar selalu sinkron dengan isi cart tanpa state duplikat',
        'Karena useState hanya boleh dipanggil sekali per file',
        'Karena operasi hitung tidak diizinkan memakai nilai dari state',
        'Supaya nominal harga tersimpan otomatis saat browser ditutup',
      ],
      correctIndex: 0,
      explanation:
        'Nilai yang bisa dihitung langsung dari state yang sudah ada cukup ditulis sebagai const biasa saat render agar tidak pernah tidak sinkron.',
    },
    {
      id: 'f11-q8',
      question: 'Apa tujuan memanggil event.preventDefault() di baris pertama handler onSubmit pada Controlled Form?',
      options: [
        'Menghapus seluruh spasi dan huruf pada setiap kotak input form',
        'Mengirim data formulir langsung ke server tanpa proses validasi',
        'Mengubah tombol type="button" menjadi tombol submit halaman penuh',
        'Mencegah refresh halaman agar data keranjang tidak hilang',
      ],
      correctIndex: 3,
      explanation:
        'Perilaku bawaan formulir HTML adalah memuat ulang halaman saat dikirim. event.preventDefault() menjaga aplikasi tetap di memori React sehingga validasi berjalan mulus.',
    },
    {
      id: 'f11-q9',
      question: 'Dua komponen sejajar (CatalogPanel dan CartPanel) membutuhkan data keranjang yang sama. Apa langkah arsitektur yang tepat?',
      options: [
        'Buat dua state cart terpisah lalu salin manual di tiap panel',
        'Lifting State Up: pindahkan cart ke induk bersama terdekat',
        'Simpan daftar keranjang di variabel global document.title saja',
        'Kirim state ke samping memakai import langsung antar komponen',
      ],
      correctIndex: 1,
      explanation:
        'Lifting State Up menempatkan state di komponen induk terdekat agar ada satu sumber kebenaran yang dibagikan turun melalui props.',
    },
    {
      id: 'f11-q10',
      question: 'Mengapa penulisan kelas Tailwind dinamis seperti className={`bg-${warna}-500`} berisiko gagal di hasil build produksi?',
      options: [
        'Karena JSX melarang pemakaian tanda kutip backtick di atribut',
        'Karena browser modern memblokir kelas warna berakhiran angka',
        'Karena Tailwind memindai nama kelas utuh secara statis saat build',
        'Karena plugin Vite hanya menerima nama kelas berhuruf kapital',
      ],
      correctIndex: 2,
      explanation:
        'Compiler Tailwind membaca teks kode secara statis untuk menyusun file CSS akhir. Selalu tulis nama kelas secara utuh melalui peta objek agar tidak hilang saat build.',
    },
  ],
};
