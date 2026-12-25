import type {
  CurriculumBlockMeta,
  PhaseId,
  PhaseMeta,
  PhaseModule,
  RawPhaseModule,
  SubModule,
} from '../types';
import { formatSubmoduleId, isNewSubmoduleId } from '../utils/curriculumIds';

export const CURRICULUM_BLOCKS: CurriculumBlockMeta[] = [
  {
    id: 'A',
    title: 'Fondasi',
    subtitle: 'Orientasi, alat kerja di komputer, terminal dasar, serta cara kerja internet & browser.',
    phaseRangeLabel: 'F00–F01',
  },
  {
    id: 'B',
    title: 'Frontend Dasar',
    subtitle: 'HTML, CSS, layout responsif, logika JavaScript dari nol, DOM, hingga Git & deploy pertama.',
    phaseRangeLabel: 'F02–F08',
  },
  {
    id: 'C',
    title: 'Frontend Modern',
    subtitle: 'JavaScript modern & async, TypeScript, React dasar hingga React lanjutan.',
    phaseRangeLabel: 'F09–F12',
  },
  {
    id: 'D',
    title: 'Backend & Database',
    subtitle: 'HTTP mendalam, Node.js/Express, SQL & PostgreSQL, full-stack pertama, serta keamanan.',
    phaseRangeLabel: 'F13–F17',
  },
  {
    id: 'E',
    title: 'Produksi',
    subtitle: 'Tooling industri, fitur bisnis toko, testing & debugging, hingga deploy & operasional.',
    phaseRangeLabel: 'F18–F21',
  },
  {
    id: 'F',
    title: 'Capstone & Karier',
    subtitle: 'Bekerja bersama AI secara terkendali, proyek akhir TokoKarsa POS, portofolio & langkah karier.',
    phaseRangeLabel: 'F22–F23',
  },
];

export const PHASE_META: PhaseMeta[] = [
  {
    "id": 0,
    "blockId": "A",
    "status": "ready",
    "edition": "new",
    "layer": "Blok A · Fondasi",
    "title": "Orientasi, Komputer & Alat Kerja",
    "shortTitle": "Orientasi & Alat Kerja",
    "subtitle": "Mengenal website dan aplikasi web, peta belajar 24 fase, dasar file/folder/path, instalasi VS Code & Node.js LTS, terminal dasar dari nol, serta cara membaca pesan error dan bertanya ke AI sebagai tutor.",
    "estimatedMinutes": 420,
    "posMilestone": "Folder belajar-web/ dibuat lewat terminal + VS Code & Node.js LTS terpasang",
    "hasSimulator": false,
    "submoduleCount": 6,
    "labStepCount": 4,
    "quizCount": 10,
    "submodules": [
      {
        "id": "f00-m1",
        "code": "00.1",
        "title": "Apa Itu Website & Aplikasi Web"
      },
      {
        "id": "f00-m2",
        "code": "00.2",
        "title": "Peta Perjalanan & Ekspektasi"
      },
      {
        "id": "f00-m3",
        "code": "00.3",
        "title": "Dasar Komputer untuk Programmer"
      },
      {
        "id": "f00-m4",
        "code": "00.4",
        "title": "Instal & Mengenal VS Code & Node.js LTS"
      },
      {
        "id": "f00-m5",
        "code": "00.5",
        "title": "Terminal dari Nol"
      },
      {
        "id": "f00-m6",
        "code": "00.6",
        "title": "Cara Belajar & Mencari Bantuan"
      }
    ]
  },
  {
    "id": 1,
    "blockId": "A",
    "status": "ready",
    "edition": "new",
    "layer": "Blok A · Fondasi",
    "title": "Cara Kerja Internet & Browser",
    "shortTitle": "Internet & Browser",
    "subtitle": "Memahami hubungan client–server (request–response), anatomi URL, domain & DNS, HTTP versi ringan (GET/POST, status 200/404/500, HTTPS), pengenalan DevTools (Elements, Console, Network), dan alur lengkap dari mengetik URL hingga halaman tampil di layar.",
    "estimatedMinutes": 480,
    "posMilestone": "Investigasi 1 situs nyata di DevTools (catatan 5 request & status code)",
    "hasSimulator": false,
    "submoduleCount": 5,
    "labStepCount": 4,
    "quizCount": 10,
    "submodules": [
      {
        "id": "f01-m1",
        "code": "01.1",
        "title": "Client & Server: Pola Request–Response"
      },
      {
        "id": "f01-m2",
        "code": "01.2",
        "title": "Anatomi URL, Domain & DNS"
      },
      {
        "id": "f01-m3",
        "code": "01.3",
        "title": "HTTP Versi Ringan: GET, POST, Status Code & HTTPS"
      },
      {
        "id": "f01-m4",
        "code": "01.4",
        "title": "Mengenal DevTools Browser (Elements, Console & Network)"
      },
      {
        "id": "f01-m5",
        "code": "01.5",
        "title": "Apa yang Terjadi Saat Mengetik URL Hingga Halaman Tampil"
      }
    ]
  },
  {
    "id": 2,
    "blockId": "B",
    "status": "ready",
    "edition": "new",
    "layer": "Blok B · Frontend Dasar",
    "title": "HTML dari Nol",
    "shortTitle": "HTML dari Nol",
    "subtitle": "Memahami dasar pembuatan halaman web statis dengan HTML5: dokumen pertama & Live Server, teks/link/gambar dengan path relatif, struktur semantik, tabel katalog produk, form & input lengkap, serta meta, aksesibilitas & SEO dasar.",
    "estimatedMinutes": 720,
    "posMilestone": "Halaman statis Toko Karsa: profil, katalog produk (tabel), dan form kontak",
    "hasSimulator": false,
    "submoduleCount": 6,
    "labStepCount": 4,
    "quizCount": 10,
    "submodules": [
      {
        "id": "f02-m1",
        "code": "02.1",
        "title": "Dokumen HTML Pertama: Tag, Elemen, Atribut & Live Server"
      },
      {
        "id": "f02-m2",
        "code": "02.2",
        "title": "Teks, Link & Gambar (Plus Path Relatif)"
      },
      {
        "id": "f02-m3",
        "code": "02.3",
        "title": "Struktur Semantik (header, nav, main, section, article, aside, footer)"
      },
      {
        "id": "f02-m4",
        "code": "02.4",
        "title": "Tabel Daftar Produk (thead, tbody, th, td, colspan)"
      },
      {
        "id": "f02-m5",
        "code": "02.5",
        "title": "Form & Input Lengkap (form, label, input, select, textarea, button)"
      },
      {
        "id": "f02-m6",
        "code": "02.6",
        "title": "Meta, Aksesibilitas & SEO Dasar"
      }
    ]
  },
  {
    "id": 3,
    "blockId": "B",
    "status": "ready",
    "edition": "new",
    "layer": "Blok B · Frontend Dasar",
    "title": "CSS Dasar",
    "shortTitle": "CSS Dasar",
    "subtitle": "Memahami dasar penataan tampilan web dengan CSS: cara memasang CSS & selector, warna/teks/font, unit ukuran, Box Model, cascade/specificity/inheritance, display & position, serta interaksi visual dan CSS Variables.",
    "estimatedMinutes": 840,
    "posMilestone": "Halaman Toko Karsa dari F02 diberi gaya CSS yang rapi",
    "hasSimulator": false,
    "submoduleCount": 7,
    "labStepCount": 4,
    "quizCount": 10,
    "submodules": [
      {
        "id": "f03-m1",
        "code": "03.1",
        "title": "Cara Memasang CSS & Selector (Tag, Class, ID & Kombinator)"
      },
      {
        "id": "f03-m2",
        "code": "03.2",
        "title": "Warna, Teks & Font (Hex, RGB, HSL, Font Stack & Google Fonts)"
      },
      {
        "id": "f03-m3",
        "code": "03.3",
        "title": "Unit Ukuran CSS (px, %, rem, em, vw, vh & dvh)"
      },
      {
        "id": "f03-m4",
        "code": "03.4",
        "title": "Box Model: Content, Padding, Border, Margin & box-sizing"
      },
      {
        "id": "f03-m5",
        "code": "03.5",
        "title": "Cascade, Specificity & Inheritance (Kenapa Style Tidak Berubah)"
      },
      {
        "id": "f03-m6",
        "code": "03.6",
        "title": "Display & Position (block, inline, inline-block, position & z-index)"
      },
      {
        "id": "f03-m7",
        "code": "03.7",
        "title": "Interaksi Visual: Pseudo-class, Transition & CSS Variables"
      }
    ]
  },
  {
    "id": 4,
    "blockId": "B",
    "status": "ready",
    "edition": "new",
    "layer": "Blok B · Frontend Dasar",
    "title": "Layout & Responsive",
    "shortTitle": "Layout & Responsive",
    "subtitle": "Menguasai tata letak CSS modern secara bertahap: Flexbox I & II untuk satu sumbu, CSS Grid I & II untuk dua dimensi, Responsive Design Mobile-First beserta gambar responsif, dan pola layout umum Toko Karsa hingga layar kasir 2 kolom.",
    "estimatedMinutes": 840,
    "posMilestone": "Landing page Toko Karsa yang responsif (HP & laptop) + pratinjau layar kasir 2 kolom",
    "hasSimulator": true,
    "simulatorId": "http-layout",
    "submoduleCount": 6,
    "labStepCount": 4,
    "quizCount": 10,
    "submodules": [
      {
        "id": "f04-m1",
        "code": "04.1",
        "title": "Flexbox I: Container, Item, Arah & Perataan Sumbu"
      },
      {
        "id": "f04-m2",
        "code": "04.2",
        "title": "Flexbox II: flex-wrap, gap, flex-grow/shrink/basis & Pola Navbar"
      },
      {
        "id": "f04-m3",
        "code": "04.3",
        "title": "CSS Grid I: Kolom, Baris, fr, repeat, gap & minmax"
      },
      {
        "id": "f04-m4",
        "code": "04.4",
        "title": "CSS Grid II: grid-template-areas, auto-fit vs auto-fill & Layout Halaman Utuh"
      },
      {
        "id": "f04-m5",
        "code": "04.5",
        "title": "Responsive Design: Mobile-First, Media Query, Breakpoint & Gambar Responsif"
      },
      {
        "id": "f04-m6",
        "code": "04.6",
        "title": "Pola Layout Umum: Header–Sidebar–Konten, Grid Kartu & Layar Kasir 2 Kolom"
      }
    ]
  },
  {
    "id": 5,
    "blockId": "B",
    "status": "ready",
    "edition": "new",
    "layer": "Blok B · Frontend Dasar",
    "title": "Logika Pemrograman I: Dasar JavaScript",
    "shortTitle": "Logika JS I",
    "subtitle": "Variabel, tipe data, operator, string & number, percabangan if/switch/ternary, perulangan loop, dan debugging dasar dengan 30 latihan kecil.",
    "estimatedMinutes": 1080,
    "posMilestone": "Kasir Console: hitung total belanja, diskon, dan kembalian di console",
    "hasSimulator": false,
    "submoduleCount": 7,
    "labStepCount": 4,
    "quizCount": 10,
    "submodules": [
      {
        "id": "f05-m1",
        "code": "05.1",
        "title": "Apa Itu Program & Menjalankan JavaScript Pertama Kali"
      },
      {
        "id": "f05-m2",
        "code": "05.2",
        "title": "Variabel (const & let) serta Tipe Data Dasar"
      },
      {
        "id": "f05-m3",
        "code": "05.3",
        "title": "Operator Aritmetika, Perbandingan (===) & Logika (&&, ||, !)"
      },
      {
        "id": "f05-m4",
        "code": "05.4",
        "title": "Mengolah Teks (String), Angka (Number) & Format Rupiah"
      },
      {
        "id": "f05-m5",
        "code": "05.5",
        "title": "Percabangan: if / else, switch, Ternary & Truthy/Falsy"
      },
      {
        "id": "f05-m6",
        "code": "05.6",
        "title": "Perulangan: for, while, do...while, break & continue"
      },
      {
        "id": "f05-m7",
        "code": "05.7",
        "title": "Debugging Dasar: Membaca Error, console.log Strategis & DevTools"
      }
    ]
  },
  {
    "id": 6,
    "blockId": "B",
    "status": "ready",
    "edition": "new",
    "layer": "Blok B · Frontend Dasar",
    "title": "Logika Pemrograman II: Fungsi, Array & Object",
    "shortTitle": "Logika JS II",
    "subtitle": "Fungsi, scope, arrow function, array, object, array of objects, method array (forEach, map, filter, find, reduce, sort, some, every), dan pemecahan masalah bertahap dengan 32 latihan kecil.",
    "estimatedMinutes": 1080,
    "posMilestone": "Modul data toko: cari produk, total stok, produk terlaris & isi keranjang",
    "hasSimulator": false,
    "submoduleCount": 8,
    "labStepCount": 4,
    "quizCount": 10,
    "submodules": [
      {
        "id": "f06-m1",
        "code": "06.1",
        "title": "Fungsi: Membuat Mesin Kecil yang Bisa Dipakai Ulang"
      },
      {
        "id": "f06-m2",
        "code": "06.2",
        "title": "Scope Dasar (Lokal vs Global) & Arrow Function"
      },
      {
        "id": "f06-m3",
        "code": "06.3",
        "title": "Array: Menyimpan & Mengolah Daftar Berurutan"
      },
      {
        "id": "f06-m4",
        "code": "06.4",
        "title": "Object: Mengelompokkan Data Satu Barang dengan Label"
      },
      {
        "id": "f06-m5",
        "code": "06.5",
        "title": "Array of Objects: Mengolah Data Produk TokoKarsa"
      },
      {
        "id": "f06-m6",
        "code": "06.6",
        "title": "Method Array I: forEach, map, filter & find"
      },
      {
        "id": "f06-m7",
        "code": "06.7",
        "title": "Method Array II: reduce, sort Aman, some & every"
      },
      {
        "id": "f06-m8",
        "code": "06.8",
        "title": "Memecahkan Masalah: Dari Soal ke Pseudocode lalu Kode"
      }
    ]
  },
  {
    "id": 7,
    "blockId": "B",
    "status": "ready",
    "edition": "new",
    "layer": "Blok B · Frontend Dasar",
    "title": "JavaScript di Browser: DOM & Event",
    "shortTitle": "DOM & Event",
    "subtitle": "Menghubungkan JavaScript ke HTML dengan <script defer>, membaca pohon DOM, mengubah teks/atribut/classList/style, membuat dan menghapus elemen, menangani event (click, input, submit, keydown) & Event Delegation, validasi form sederhana, serta menyimpan keranjang di localStorage dengan JSON.",
    "estimatedMinutes": 960,
    "posMilestone": "Keranjang belanja vanilla JS (tambah, ubah jumlah, hapus, total) tersimpan di localStorage",
    "hasSimulator": false,
    "submoduleCount": 6,
    "labStepCount": 4,
    "quizCount": 10,
    "submodules": [
      {
        "id": "f07-m1",
        "code": "07.1",
        "title": "Menghubungkan JS ke HTML (<script defer>, querySelector & DOM Tree)"
      },
      {
        "id": "f07-m2",
        "code": "07.2",
        "title": "Mengubah Halaman (textContent, Atribut, classList & style)"
      },
      {
        "id": "f07-m3",
        "code": "07.3",
        "title": "Membuat & Menghapus Elemen (createElement, append, remove & Render List)"
      },
      {
        "id": "f07-m4",
        "code": "07.4",
        "title": "Event Browser (click, input, submit, keydown, preventDefault & Event Delegation)"
      },
      {
        "id": "f07-m5",
        "code": "07.5",
        "title": "Form & Validasi Sederhana di Browser"
      },
      {
        "id": "f07-m6",
        "code": "07.6",
        "title": "JSON & localStorage (Menyimpan Keranjang Agar Tidak Hilang Saat Refresh)"
      }
    ]
  },
  {
    "id": 8,
    "blockId": "B",
    "status": "ready",
    "edition": "new",
    "layer": "Blok B · Frontend Dasar",
    "title": "Git, GitHub & Online Pertama Kali",
    "shortTitle": "Git & Deploy Statis",
    "subtitle": "Menguasai version control Git dari nol: instalasi & konfigurasi, siklus init/status/add/commit/log/diff, membatalkan kesalahan & .gitignore, branch/merge & menyelesaikan conflict, GitHub (remote, push, pull, clone, README.md), hingga deploy statis pertama di GitHub Pages dan Git sebagai sabuk pengaman kerja bersama AI.",
    "estimatedMinutes": 720,
    "posMilestone": "Website Toko Karsa (landing page responsif F04 + kasir interaktif F07) online dengan URL publik",
    "hasSimulator": false,
    "submoduleCount": 6,
    "labStepCount": 4,
    "quizCount": 10,
    "submodules": [
      {
        "id": "f08-m1",
        "code": "08.1",
        "title": "Kenapa Version Control, Instal & Konfigurasi Git"
      },
      {
        "id": "f08-m2",
        "code": "08.2",
        "title": "Siklus Dasar Git: init, status, add, commit, log & diff"
      },
      {
        "id": "f08-m3",
        "code": "08.3",
        "title": "Membatalkan Kesalahan & .gitignore (restore, reset Aman, revert & stash)"
      },
      {
        "id": "f08-m4",
        "code": "08.4",
        "title": "Branch, Merge & Menyelesaikan Merge Conflict"
      },
      {
        "id": "f08-m5",
        "code": "08.5",
        "title": "GitHub: Remote, Push, Pull, Clone & README.md"
      },
      {
        "id": "f08-m6",
        "code": "08.6",
        "title": "Deploy Statis Pertama & Git sebagai Sabuk Pengaman Kerja Bersama AI"
      }
    ]
  },
  {
    "id": 9,
    "blockId": "C",
    "status": "ready",
    "edition": "new",
    "layer": "Blok C · Frontend Modern",
    "title": "JavaScript Modern & Asynchronous",
    "shortTitle": "JS Modern & Async",
    "subtitle": "Pendalaman JavaScript modern sebelum masuk framework: memori primitif vs referensi & closure, sintaks ES6+ harian (destructuring, spread/rest, ?., ??), transformasi data imutabel, ES Modules & npm, error handling (try/catch/finally & custom Error), Event Loop & Promise, hingga async/await, fetch(), dan AbortController.",
    "estimatedMinutes": 1080,
    "posMilestone": "Katalog produk TokoKarsa yang mengambil data dari API publik (loading, error, empty, ready)",
    "hasSimulator": true,
    "simulatorId": "async-ts",
    "submoduleCount": 7,
    "labStepCount": 4,
    "quizCount": 10,
    "submodules": [
      {
        "id": "f09-m1",
        "code": "09.1",
        "title": "Memori Primitif vs Referensi, Scope & Closure"
      },
      {
        "id": "f09-m2",
        "code": "09.2",
        "title": "Sintaks ES6+ Harian: Destructuring, Spread/Rest, ?. & ??"
      },
      {
        "id": "f09-m3",
        "code": "09.3",
        "title": "Transformasi Data Imutabel: map, filter, reduce, find, some & sort Aman"
      },
      {
        "id": "f09-m4",
        "code": "09.4",
        "title": "ES Modules (import/export) & npm (package.json, npm install, node_modules)"
      },
      {
        "id": "f09-m5",
        "code": "09.5",
        "title": "Error Handling: try/catch/finally, throw & Custom Error"
      },
      {
        "id": "f09-m6",
        "code": "09.6",
        "title": "Event Loop, Call Stack, Web API, Promise & Microtask Queue"
      },
      {
        "id": "f09-m7",
        "code": "09.7",
        "title": "async/await, fetch() API, Guard res.ok, try/catch/finally & AbortController"
      }
    ]
  },
  {
    "id": 10,
    "blockId": "C",
    "status": "ready",
    "edition": "new",
    "layer": "Blok C · Frontend Modern",
    "title": "TypeScript",
    "shortTitle": "TypeScript",
    "subtitle": "Lapisan keamanan tipe statis di atas JavaScript: setup tsc & tipe dasar, object/array/optional/readonly serta type vs interface, union/literal/discriminated union & narrowing, fungsi bertipe & generics, utility types & unknown vs any, hingga migrasi proyek keranjang JS ke TS.",
    "estimatedMinutes": 720,
    "posMilestone": "Mesin keranjang TypeScript ketat (Zero any) hasil migrasi dari proyek JS",
    "hasSimulator": false,
    "submoduleCount": 6,
    "labStepCount": 4,
    "quizCount": 10,
    "submodules": [
      {
        "id": "f10-m1",
        "code": "10.1",
        "title": "Kenapa TypeScript & Setup (tsc, Tipe Dasar & Type Inference)"
      },
      {
        "id": "f10-m2",
        "code": "10.2",
        "title": "Object, Array, Optional (?), readonly & type vs interface"
      },
      {
        "id": "f10-m3",
        "code": "10.3",
        "title": "Union Type, Literal Union, Discriminated Union & Type Narrowing"
      },
      {
        "id": "f10-m4",
        "code": "10.4",
        "title": "Fungsi Bertipe & Generics Dasar (<T>)"
      },
      {
        "id": "f10-m5",
        "code": "10.5",
        "title": "Utility Types (Pick, Omit, Partial, Record), unknown vs any & Respons API"
      },
      {
        "id": "f10-m6",
        "code": "10.6",
        "title": "Migrasi Proyek JS → TS (Mesin Keranjang TokoKarsa)"
      }
    ]
  },
  {
    "id": 11,
    "blockId": "C",
    "status": "ready",
    "edition": "new",
    "layer": "Blok C · Frontend Modern",
    "title": "React Dasar",
    "shortTitle": "React Dasar",
    "subtitle": "Memahami paradigma deklaratif React & setup Vite, aturan JSX dan pemecahan komponen, Props & children, useState (updater function, immutability, batching), conditional/list rendering dengan key stabil & derived state, controlled form, lifting state up & Thinking in React, hingga styling modern dengan Tailwind CSS v4.",
    "estimatedMinutes": 1320,
    "posMilestone": "Layar kasir React + Tailwind (data dummy, tanpa backend)",
    "hasSimulator": true,
    "simulatorId": "react-state",
    "submoduleCount": 8,
    "labStepCount": 4,
    "quizCount": 10,
    "submodules": [
      {
        "id": "f11-m1",
        "code": "11.1",
        "title": "Kenapa React & Setup Vite (UI = f(state))"
      },
      {
        "id": "f11-m2",
        "code": "11.2",
        "title": "JSX & Komponen Fungsional"
      },
      {
        "id": "f11-m3",
        "code": "11.3",
        "title": "Props & Komposisi dengan children"
      },
      {
        "id": "f11-m4",
        "code": "11.4",
        "title": "State & Event (useState, Updater Function & Batching)"
      },
      {
        "id": "f11-m5",
        "code": "11.5",
        "title": "Conditional Rendering, List Rendering (key Stabil) & Derived State"
      },
      {
        "id": "f11-m6",
        "code": "11.6",
        "title": "Controlled Form & Validasi Input Kasir"
      },
      {
        "id": "f11-m7",
        "code": "11.7",
        "title": "Lifting State Up & Thinking in React"
      },
      {
        "id": "f11-m8",
        "code": "11.8",
        "title": "Styling dengan Tailwind CSS v4 & Inspeksi DevTools"
      }
    ]
  },
  {
    "id": 12,
    "blockId": "C",
    "status": "ready",
    "edition": "new",
    "layer": "Blok C · Frontend Modern",
    "title": "React Lanjutan",
    "shortTitle": "React Lanjutan",
    "subtitle": "Menguasai pola React tingkat lanjut untuk aplikasi kasir multi-halaman: useEffect & cleanup, Custom Hooks, useReducer keranjang, Context & pengenalan Zustand, React Router + halaman 404, 4 kondisi UI & anti double-submit, form react-hook-form, Error Boundary/lazy/Suspense/performa dasar, serta perbandingan jujur React SPA vs Next.js.",
    "estimatedMinutes": 1320,
    "posMilestone": "Aplikasi kasir multi-halaman TokoKarsa dengan API tiruan (json-server)",
    "hasSimulator": false,
    "submoduleCount": 9,
    "labStepCount": 4,
    "quizCount": 10,
    "submodules": [
      {
        "id": "f12-m1",
        "code": "12.1",
        "title": "useEffect & Cleanup (Sinkronisasi Dunia Luar & AbortController)"
      },
      {
        "id": "f12-m2",
        "code": "12.2",
        "title": "Custom Hooks & Rules of Hooks"
      },
      {
        "id": "f12-m3",
        "code": "12.3",
        "title": "useReducer untuk State Kompleks (Reducer Keranjang)"
      },
      {
        "id": "f12-m4",
        "code": "12.4",
        "title": "Context API & Pengenalan Zustand (State Global Terkendali)"
      },
      {
        "id": "f12-m5",
        "code": "12.5",
        "title": "Routing Multi-Halaman (React Router, Detail Dinamis & 404)"
      },
      {
        "id": "f12-m6",
        "code": "12.6",
        "title": "4 Kondisi UI Produksi & Penguncian Anti Double-Submit"
      },
      {
        "id": "f12-m7",
        "code": "12.7",
        "title": "Form Serius dengan react-hook-form & Validasi"
      },
      {
        "id": "f12-m8",
        "code": "12.8",
        "title": "Error Boundary, lazy/Suspense & Performa Dasar (memo, useMemo)"
      },
      {
        "id": "f12-m9",
        "code": "12.9",
        "title": "React SPA vs Next.js (Panduan Arsitektur Jujur)"
      }
    ]
  },
  {
    "id": 13,
    "blockId": "D",
    "status": "ready",
    "edition": "new",
    "layer": "Blok D · Backend & Database",
    "title": "HTTP Mendalam & Node.js / Express",
    "shortTitle": "HTTP, Node & Express",
    "subtitle": "Anatomi HTTP lengkap & caching, runtime Node.js (fs, path, process.env) dan prinsip Never Trust the Client, server HTTP pertama tanpa framework (node:http), routing & middleware Express, hingga menguji API dengan Thunder Client, Postman, curl.exe, Invoke-RestMethod, dan file .http.",
    "estimatedMinutes": 1080,
    "posMilestone": "CRUD API produk TokoKarsa in-memory (Express + array, belum database)",
    "hasSimulator": true,
    "simulatorId": "rest-api",
    "submoduleCount": 6,
    "labStepCount": 4,
    "quizCount": 10,
    "submodules": [
      {
        "id": "f13-m1",
        "code": "13.1",
        "title": "Anatomi Lengkap HTTP: Method, Headers, Body, Status Code & Caching"
      },
      {
        "id": "f13-m2",
        "code": "13.2",
        "title": "Node.js Runtime (fs, path, process.env) & \"Never Trust the Client\""
      },
      {
        "id": "f13-m3",
        "code": "13.3",
        "title": "Server HTTP Pertama Tanpa Framework (node:http)"
      },
      {
        "id": "f13-m4",
        "code": "13.4",
        "title": "Express: Routing, req.params, req.query, req.body & express.Router()"
      },
      {
        "id": "f13-m5",
        "code": "13.5",
        "title": "Middleware & next(): Pipa Eksekusi, Urutan & Error Handler 4-Argumen"
      },
      {
        "id": "f13-m6",
        "code": "13.6",
        "title": "Menguji API: Thunder Client, Postman, curl.exe, Invoke-RestMethod & File .http"
      }
    ]
  },
  {
    "id": 14,
    "blockId": "D",
    "status": "ready",
    "edition": "new",
    "layer": "Blok D · Backend & Database",
    "title": "SQL & PostgreSQL dari Nol",
    "shortTitle": "SQL & PostgreSQL",
    "subtitle": "Belajar database relasional PostgreSQL dari nol: tabel/baris/kolom, instalasi lokal & alat GUI (psql, pgAdmin 4, DBeaver), CREATE TABLE dengan tipe uang eksak & TIMESTAMPTZ, INSERT/SELECT/UPDATE/DELETE & soft delete, agregasi GROUP BY/HAVING, relasi ERD 1:N & M:N, INNER/LEFT JOIN laporan penjualan, hingga constraints, normalisasi 1NF–3NF, dan pola snapshot harga.",
    "estimatedMinutes": 1320,
    "posMilestone": "Skema database TokoKarsa + 20 query laporan penjualan",
    "hasSimulator": false,
    "submoduleCount": 9,
    "labStepCount": 4,
    "quizCount": 10,
    "submodules": [
      {
        "id": "f14-m1",
        "code": "14.1",
        "title": "Apa Itu Database Relasional: Tabel, Baris, Kolom & SQL vs NoSQL"
      },
      {
        "id": "f14-m2",
        "code": "14.2",
        "title": "Instal PostgreSQL & Alat GUI: psql, pgAdmin/DBeaver & Docker Opsional"
      },
      {
        "id": "f14-m3",
        "code": "14.3",
        "title": "CREATE TABLE & Tipe Data: Uang Eksak (NUMERIC / BIGINT) & TIMESTAMPTZ"
      },
      {
        "id": "f14-m4",
        "code": "14.4",
        "title": "INSERT & SELECT Dasar: WHERE, ORDER BY, LIMIT & LIKE / ILIKE"
      },
      {
        "id": "f14-m5",
        "code": "14.5",
        "title": "UPDATE & DELETE: Bahaya Tanpa WHERE & Pola Soft Delete (deleted_at)"
      },
      {
        "id": "f14-m6",
        "code": "14.6",
        "title": "Agregasi: COUNT, SUM, AVG, MIN, MAX, GROUP BY & HAVING"
      },
      {
        "id": "f14-m7",
        "code": "14.7",
        "title": "Relasi & ERD: PRIMARY KEY, FOREIGN KEY, Relasi 1:N & M:N"
      },
      {
        "id": "f14-m8",
        "code": "14.8",
        "title": "JOIN: INNER JOIN, LEFT JOIN & Latihan Laporan Penjualan TokoKarsa"
      },
      {
        "id": "f14-m9",
        "code": "14.9",
        "title": "Constraints & Normalisasi (1NF–3NF) serta Pola Snapshot Harga"
      }
    ]
  },
  {
    "id": 15,
    "blockId": "D",
    "status": "ready",
    "edition": "new",
    "layer": "Blok D · Backend & Database",
    "title": "Database Lanjutan",
    "shortTitle": "Database Lanjutan",
    "subtitle": "Mengelola perubahan skema secara aman lewat migrasi & seed berurutan, menyusun analitik bisnis dengan CTE & Window Function, membuat VIEW/UPSERT/TRIGGER audit stok, mempercepat pencarian produk (ILIKE, pg_trgm, Full-Text Search), mengoptimalkan Index & EXPLAIN ANALYZE + konsep N+1 query, mengamankan transaksi checkout ACID & locking (SELECT ... FOR UPDATE, anti-deadlock), serta backup & restore aman dengan pg_dump -f dan pg_restore.",
    "estimatedMinutes": 960,
    "posMilestone": "Database TokoKarsa produksi: migrasi berurutan, analitik, pencarian cepat, audit stok, transaksi ACID & backup aman",
    "hasSimulator": true,
    "simulatorId": "postgres-acid",
    "submoduleCount": 7,
    "labStepCount": 4,
    "quizCount": 10,
    "submodules": [
      {
        "id": "f15-m1",
        "code": "15.1",
        "title": "Migrasi & Seed: File Migrasi Berurutan & Data Awal Idempoten"
      },
      {
        "id": "f15-m2",
        "code": "15.2",
        "title": "CTE (WITH) & Window Function (ROW_NUMBER, RANK & Ranking Produk Terlaris)"
      },
      {
        "id": "f15-m3",
        "code": "15.3",
        "title": "VIEW, UPSERT (ON CONFLICT) & TRIGGER Audit Stok Otomatis"
      },
      {
        "id": "f15-m4",
        "code": "15.4",
        "title": "Pencarian Produk: ILIKE, pg_trgm (Trigram) & Full-Text Search"
      },
      {
        "id": "f15-m5",
        "code": "15.5",
        "title": "Index (B-Tree, GIN), EXPLAIN ANALYZE & Konsep N+1 Query"
      },
      {
        "id": "f15-m6",
        "code": "15.6",
        "title": "Transaksi ACID & Locking: Isolation, BEGIN/COMMIT/ROLLBACK, FOR UPDATE & Deadlock"
      },
      {
        "id": "f15-m7",
        "code": "15.7",
        "title": "Backup & Restore Dasar: pg_dump (-f / -Fc) & pg_restore"
      }
    ]
  },
  {
    "id": 16,
    "blockId": "D",
    "status": "ready",
    "edition": "new",
    "layer": "Blok D · Backend & Database",
    "title": "Full-Stack Pertama: Menyambungkan Semuanya",
    "shortTitle": "Full-Stack Pertama",
    "subtitle": "Menyambungkan seluruh lapisan menjadi aplikasi full-stack nyata TokoKarsa: struktur client/server & 3 proses lokal, koneksi pg Pool & BIGINT, kontrak REST API, validasi manual & error handler, arsitektur berlapis 4 lapis, .env fail-fast + CORS whitelist + Vite proxy, CRUD React ↔ API, pagination/filter/search end-to-end (useSearchParams & AbortController), serta dokumentasi OpenAPI 3.1/Swagger UI di /api/docs dan versioning /api/v1.",
    "estimatedMinutes": 1440,
    "posMilestone": "Aplikasi Manajemen Produk TokoKarsa Full-Stack (React + Express + PostgreSQL + Swagger /api/docs)",
    "hasSimulator": true,
    "simulatorId": "local-setup",
    "submoduleCount": 9,
    "labStepCount": 4,
    "quizCount": 10,
    "submodules": [
      {
        "id": "f16-m1",
        "code": "16.1",
        "title": "Struktur Proyek Full-Stack: client/, server/ & 3 Proses Lokal"
      },
      {
        "id": "f16-m2",
        "code": "16.2",
        "title": "Node.js ke PostgreSQL: pg Pool, Parameter $1, Tipe BIGINT & Transaksi Aman"
      },
      {
        "id": "f16-m3",
        "code": "16.3",
        "title": "Desain Kontrak REST API: Resource, Pagination, Error Schema & Idempotensi Dasar"
      },
      {
        "id": "f16-m4",
        "code": "16.4",
        "title": "Validasi Manual Bertipe TypeScript & Centralized Error Handler (Express 4 + PG Error)"
      },
      {
        "id": "f16-m5",
        "code": "16.5",
        "title": "Arsitektur Berlapis: Route → Controller → Service → Repository"
      },
      {
        "id": "f16-m6",
        "code": "16.6",
        "title": ".env Fail-Fast, CORS Whitelist & Vite Proxy (/api)"
      },
      {
        "id": "f16-m7",
        "code": "16.7",
        "title": "React ↔ API: CRUD Lengkap Produk (Tanpa Library Berat)"
      },
      {
        "id": "f16-m8",
        "code": "16.8",
        "title": "Pagination, Filter & Search End-to-End (useSearchParams & AbortController)"
      },
      {
        "id": "f16-m9",
        "code": "16.9",
        "title": "Dokumentasi API (OpenAPI 3.1 + Swagger UI /api/docs) & Versioning /api/v1"
      }
    ]
  },
  {
    "id": 17,
    "blockId": "D",
    "status": "ready",
    "edition": "migrated",
    "layer": "Blok D · Backend & Database",
    "title": "Autentikasi & Keamanan Produksi",
    "shortTitle": "Auth & Keamanan",
    "subtitle": "AuthN vs AuthZ, hashing password bcrypt/Argon2, session cookie vs JWT, OAuth 2.0, RBAC, IDOR, dan pertahanan OWASP Top 10. Memuat simulator, tantangan, misi, praktik laptop, dan kuis dari Fase 06 lama.",
    "estimatedMinutes": 1200,
    "posMilestone": "Gerbang autentikasi, RBAC 3 peran & audit pertahanan OWASP",
    "hasSimulator": true,
    "simulatorId": "auth-security",
    "submoduleCount": 6,
    "labStepCount": 5,
    "quizCount": 8,
    "submodules": [
      {
        "id": "f17-m1",
        "code": "17.1",
        "title": "AuthN vs AuthZ & Password Hashing (bcrypt / Argon2id vs SHA-256)"
      },
      {
        "id": "f17-m3",
        "code": "17.3",
        "title": "Session Cookie (HttpOnly/Secure/SameSite) vs JWT + Refresh Token"
      },
      {
        "id": "f17-m5",
        "code": "17.5",
        "title": "Otorisasi RBAC (Kasir / Gudang / Owner) & Pencegahan IDOR"
      },
      {
        "id": "f17-m7",
        "code": "17.7",
        "title": "Alur OAuth 2.0 & Login Eksternal yang Aman"
      },
      {
        "id": "f17-m8",
        "code": "17.8",
        "title": "Pertahanan OWASP I: SQL Injection ($1) & Cross-Site Scripting (XSS)"
      },
      {
        "id": "f17-m9",
        "code": "17.9",
        "title": "Pertahanan OWASP II: CSRF, Mass Assignment, Rate Limiting & Security Headers"
      }
    ]
  },
  {
    "id": 18,
    "blockId": "E",
    "status": "partial",
    "layer": "Blok E · Produksi",
    "title": "Tooling Industri (Zod, TanStack Query, ORM & S3)",
    "shortTitle": "Tooling Industri",
    "subtitle": "Validasi skema Zod, server-state TanStack Query, Raw SQL vs ORM, dan upload file S3/R2. Saat ini berisi materi awal hasil pemindahan dari kurikulum lama.",
    "estimatedMinutes": 960,
    "posMilestone": "Integrasi Zod, TanStack Query & upload foto produk aman",
    "hasSimulator": false,
    "submoduleCount": 4,
    "labStepCount": 1,
    "quizCount": 1,
    "submodules": [
      {
        "id": "f18-m1",
        "code": "18.1",
        "title": "Validasi Skema End-to-End & Type Inference Otomatis dengan Zod"
      },
      {
        "id": "f18-m2",
        "code": "18.2",
        "title": "Server-State di React dengan TanStack Query (Menggantikan useEffect Fetch)"
      },
      {
        "id": "f18-m3",
        "code": "18.3",
        "title": "Raw SQL (pg) vs Query Builder & ORM (Drizzle / Prisma): Kapan Pakai Mana?"
      },
      {
        "id": "f18-m4",
        "code": "18.4",
        "title": "Upload File Aman ke Object Storage (S3 / Cloudflare R2 & Presigned URL)"
      }
    ]
  },
  {
    "id": 19,
    "blockId": "E",
    "status": "ready",
    "edition": "migrated",
    "layer": "Blok E · Produksi",
    "title": "Fitur Bisnis TokoKarsa (QRIS Webhook & Background Job)",
    "shortTitle": "Webhook & Fitur Bisnis",
    "subtitle": "Integrasi pembayaran QRIS dengan verifikasi webhook HMAC, idempotensi, background job, dan queue. Memuat simulator, tantangan, misi, praktik laptop, dan kuis dari Fase 07 lama.",
    "estimatedMinutes": 1080,
    "posMilestone": "Alur bayar QRIS anti-palsu & antrian background job",
    "hasSimulator": true,
    "simulatorId": "ecosystem-webhook",
    "submoduleCount": 2,
    "labStepCount": 4,
    "quizCount": 8,
    "submodules": [
      {
        "id": "f19-m1",
        "code": "19.1",
        "title": "Integrasi Pembayaran QRIS & Keamanan Webhook (Verifikasi HMAC & Idempotensi)"
      },
      {
        "id": "f19-m2",
        "code": "19.2",
        "title": "Background Jobs, Message Queue (BullMQ / Redis) & Penjadwalan Cron"
      }
    ]
  },
  {
    "id": 20,
    "blockId": "E",
    "status": "partial",
    "layer": "Blok E · Produksi",
    "title": "Testing & Debugging",
    "shortTitle": "Testing & Debugging",
    "subtitle": "Metodologi debugging end-to-end, unit test, integration test, component test, dan E2E. Saat ini berisi materi awal hasil pemindahan dari kurikulum lama.",
    "estimatedMinutes": 960,
    "posMilestone": "Rangkaian pengujian otomatis fitur checkout TokoKarsa",
    "hasSimulator": false,
    "submoduleCount": 2,
    "labStepCount": 1,
    "quizCount": 1,
    "submodules": [
      {
        "id": "f20-m1",
        "code": "20.1",
        "title": "Metodologi Debugging End-to-End (Tanpa Menebak-nebak)"
      },
      {
        "id": "f20-m2",
        "code": "20.2",
        "title": "Pengujian Otomatis: Unit Test Domain & Integration Test API"
      }
    ]
  },
  {
    "id": 21,
    "blockId": "E",
    "status": "ready",
    "edition": "migrated",
    "layer": "Blok E · Produksi",
    "title": "Deploy & Operasional Produksi",
    "shortTitle": "Deploy & Operasional",
    "subtitle": "Build produksi, caching, Docker multi-stage, CI/CD GitHub Actions, migrasi zero-downtime, backup & observabilitas. Memuat simulator, tantangan, misi, praktik laptop, dan kuis dari Fase 08 lama.",
    "estimatedMinutes": 1200,
    "posMilestone": "Pipeline CI/CD, image Docker produksi & rencana migrasi aman",
    "hasSimulator": true,
    "simulatorId": "debug-deploy",
    "submoduleCount": 3,
    "labStepCount": 3,
    "quizCount": 8,
    "submodules": [
      {
        "id": "f21-m1",
        "code": "21.1",
        "title": "Build Produksi, Bundling, Caching HTTP & Optimasi Aset"
      },
      {
        "id": "f21-m5",
        "code": "21.5",
        "title": "Docker Multi-Stage, CI/CD GitHub Actions, Topologi Deploy & Health Check"
      },
      {
        "id": "f21-m7",
        "code": "21.7",
        "title": "Migrasi Database Zero-Downtime, Backup Otomatis & Observabilitas"
      }
    ]
  },
  {
    "id": 22,
    "blockId": "F",
    "status": "ready",
    "edition": "migrated",
    "layer": "Blok F · Capstone & Karier",
    "title": "Bekerja dengan AI & Kode Orang Lain",
    "shortTitle": "Kendali AI & Refactor",
    "subtitle": "Spec-first prompting, 7-point AI code audit checklist, membaca & refactor kode legacy buatan AI. Memuat simulator, tantangan, misi, praktik laptop, dan kuis dari Fase 09 lama.",
    "estimatedMinutes": 840,
    "posMilestone": "Audit 7-titik keamanan & refactor kode fitur laporan TokoKarsa",
    "hasSimulator": true,
    "simulatorId": "ai-audit",
    "submoduleCount": 3,
    "labStepCount": 4,
    "quizCount": 8,
    "submodules": [
      {
        "id": "f22-m1",
        "code": "22.1",
        "title": "Spec-First Prompting: Mengubah AI dari Generator Acak Menjadi Eksekutor"
      },
      {
        "id": "f22-m2",
        "code": "22.2",
        "title": "7-Point Production AI Code Audit Checklist"
      },
      {
        "id": "f22-m3",
        "code": "22.3",
        "title": "Membaca, Memahami & Me-refactor Kode Asing/Legacy Buatan AI Tanpa Panik"
      }
    ]
  },
  {
    "id": 23,
    "blockId": "F",
    "status": "partial",
    "layer": "Blok F · Capstone & Karier",
    "title": "Capstone TokoKarsa POS & Langkah Karier",
    "shortTitle": "Capstone & Karier",
    "subtitle": "Dokumen kontrak mini (PRD/ERD/REST), strategi vertical slice, checklist peluncuran, portofolio & langkah karier. Saat ini berisi materi awal hasil pemindahan dari kurikulum lama.",
    "estimatedMinutes": 2160,
    "posMilestone": "Capstone utuh TokoKarsa POS siap dipamerkan di portofolio",
    "hasSimulator": false,
    "submoduleCount": 3,
    "labStepCount": 1,
    "quizCount": 1,
    "submodules": [
      {
        "id": "f23-m1",
        "code": "23.1",
        "title": "Menulis Dokumen Kontrak Mini: PRD + ERD SQL + Kontrak REST API"
      },
      {
        "id": "f23-m2",
        "code": "23.2",
        "title": "Strategi Vertical Slice: Membangun Fitur Tipis Ujung-ke-Ujung"
      },
      {
        "id": "f23-m3",
        "code": "23.3",
        "title": "Cetak Biru Capstone Utuh TokoKarsa POS & Checklist Peluncuran Produksi"
      }
    ]
  }
];

const phaseCache = new Map<PhaseId, PhaseModule>();
const inFlightPhaseLoads = new Map<PhaseId, Promise<PhaseModule>>();
let handsOnLabsPromise: Promise<typeof import('./handsOnLabs')> | null = null;

function loadHandsOnLabs(): Promise<typeof import('./handsOnLabs')> {
  if (!handsOnLabsPromise) {
    handsOnLabsPromise = import('./handsOnLabs');
  }
  return handsOnLabsPromise;
}

async function loadRawPhase(id: PhaseId): Promise<RawPhaseModule> {
  switch (id) {
    case 0:
      return (await import('./phases/f00')).PHASE_F00;
    case 1:
      return (await import('./phases/f01')).PHASE_F01;
    case 2:
      return (await import('./phases/f02')).PHASE_F02;
    case 3:
      return (await import('./phases/f03')).PHASE_F03;
    case 4:
      return (await import('./phases/f04')).PHASE_F04;
    case 5:
      return (await import('./phases/f05')).PHASE_F05;
    case 6:
      return (await import('./phases/f06')).PHASE_F06;
    case 7:
      return (await import('./phases/f07')).PHASE_F07;
    case 8:
      return (await import('./phases/f08')).PHASE_F08;
    case 9:
      return (await import('./phases/f09')).PHASE_F09;
    case 10:
      return (await import('./phases/f10')).PHASE_F10;
    case 11:
      return (await import('./phases/f11')).PHASE_F11;
    case 12:
      return (await import('./phases/f12')).PHASE_F12;
    case 13:
      return (await import('./phases/f13')).PHASE_F13;
    case 14:
      return (await import('./phases/f14')).PHASE_F14;
    case 15:
      return (await import('./phases/f15')).PHASE_F15;
    case 16:
      return (await import('./phases/f16')).PHASE_F16;
    case 17:
      return (await import('./phases/f17')).PHASE_F17;
    case 18:
      return (await import('./phases/f18')).PHASE_F18;
    case 19:
      return (await import('./phases/f19')).PHASE_F19;
    case 20:
      return (await import('./phases/f20')).PHASE_F20;
    case 21:
      return (await import('./phases/f21')).PHASE_F21;
    case 22:
      return (await import('./phases/f22')).PHASE_F22;
    case 23:
      return (await import('./phases/f23')).PHASE_F23;
    default:
      throw new Error(`Materi untuk Fase ${id} belum tersedia.`);
  }
}

/**
 * Bernilai true apabila kurikulum aktif sudah berpindah ke struktur baru
 * (lebih dari 10 fase atau sudah menggunakan ID sub-modul format `fXX-mY`).
 */
export function isNewCurriculumActive(): boolean {
  return (
    PHASE_META.length > 10 ||
    PHASE_META.some((phase) =>
      phase.submodules.some((sub) => isNewSubmoduleId(sub.id))
    )
  );
}

export function getPhaseMetaById(id: PhaseId): PhaseMeta {
  return PHASE_META.find((phase) => phase.id === id) ?? PHASE_META[0];
}

export function getDefaultSubmoduleId(id: PhaseId): string {
  return getPhaseMetaById(id).submodules[0]?.id ?? formatSubmoduleId(id, 1);
}

export function getCachedPhase(id: PhaseId): PhaseModule | undefined {
  return phaseCache.get(id);
}

export function loadPhase(id: PhaseId): Promise<PhaseModule> {
  const cached = phaseCache.get(id);
  if (cached) {
    return Promise.resolve(cached);
  }

  const inFlight = inFlightPhaseLoads.get(id);
  if (inFlight) {
    return inFlight;
  }

  const loadPromise = (async () => {
    const raw = await loadRawPhase(id);
    const handsOnLab =
      raw.handsOnLab ?? (await loadHandsOnLabs()).HANDS_ON_LABS[raw.id];
    if (!handsOnLab) {
      throw new Error(`Praktik laptop untuk Fase ${raw.id} belum tersedia.`);
    }
    const resolved: PhaseModule = {
      ...raw,
      status: raw.status ?? 'ready',
      handsOnLab,
    };
    phaseCache.set(id, resolved);
    return resolved;
  })().finally(() => {
    inFlightPhaseLoads.delete(id);
  });

  inFlightPhaseLoads.set(id, loadPromise);
  return loadPromise;
}

export function loadAllPhases(): Promise<PhaseModule[]> {
  return Promise.all(PHASE_META.map((meta) => loadPhase(meta.id)));
}

export function getSubmoduleById(
  phase: PhaseModule,
  submoduleId: string
): SubModule {
  return (
    phase.submodules.find((sub) => sub.id === submoduleId) ??
    phase.submodules[0]
  );
}
