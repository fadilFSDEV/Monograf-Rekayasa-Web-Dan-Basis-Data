import type { RawPhaseModule } from '../../types';
import {
  createDraftChallenge,
  createDraftHandsOnLab,
  createDraftQuiz,
  createDraftScratchMission,
} from './draftPlaceholder';

const TITLE = "JavaScript di Browser: DOM & Event";

export const PHASE_F07: RawPhaseModule = {
  id: 7,
  blockId: "B",
  status: 'partial',
  layer: "Blok B · Frontend Dasar",
  title: TITLE,
  shortTitle: "DOM & Event",
  subtitle: "Menghubungkan JS ke HTML, memanipulasi DOM, event, validasi form, dan localStorage. Saat ini berisi materi awal hasil pemindahan dari kurikulum lama.",
  estimatedMinutes: 960,
  posMilestone: "Keranjang belanja vanilla JS tersimpan di localStorage",
  objectives: [
    "Materi awal hasil pemindahan sudah tersedia. Sub-modul baru, latihan kode, praktik laptop, dan kuis lengkap akan dilengkapi pada sesi S13.",
  ],
  submodules: [
  {
    "id": "f07-m1",
    "code": "07.1",
    "title": "DOM Tree & Browser Events Dasar (Jembatan Penting Sebelum Masuk React)",
    "summary": "Memahami bagaimana browser memodelkan halaman HTML sebagai pohon objek JavaScript, cara kerja Event Bubbling, e.preventDefault(), serta menangkap input keyboard & scanner kasir.",
    "estimatedMinutes": 25,
    "architectureBlueprint": {
      "whatWeBuild": "Penangkap interaksi form scan barcode (`submit` + `event.preventDefault()`) dan pintasan keyboard kasir global (`F2`) di atas pohon DOM browser.",
      "whyArchitecturally": "React berjalan di atas DOM asli browser. Tanpa memahami mengapa form HTML secara bawaan me-reload halaman dan bagaimana event merambat naik (Bubbling), developer sering kehilangan state keranjang atau memicu aksi ganda.",
      "componentsNeeded": [
        {
          "component": "event.preventDefault() pada <form>",
          "purpose": "Mencegah browser me-refresh halaman ketika scanner barcode mengirim tombol Enter."
        },
        {
          "component": "window keydown Listener (Tombol F2)",
          "purpose": "Memungkinkan kasir langsung memindahkan kursor ke kolom scan tanpa menyentuh mouse."
        }
      ]
    },
    "windowsPowerShellNote": "Pada sebagian besar laptop Windows, tombol F1–F12 dikunci ke fungsi kecerahan/volume layar secara bawaan. Jika menekan F2 belum memindahkan kursor ke kotak barcode, tekan kombinasi Fn + F2.",
    "paragraphs": [
      "Sebelum melompat ke React di Fase 03, seorang engineer web wajib mengerti apa yang sebenarnya hidup di dalam browser: **DOM (Document Object Model)**. Ketika browser membaca file HTML, ia mengubah setiap tag (`<form>`, `<input>`, `<button>`) menjadi pohon objek JavaScript hidup di memori. Di JavaScript murni, kita mencari elemen dengan `document.querySelector(\"#barcode-input\")`, membaca nilainya lewat `.value`, dan mendengarkan interaksi pengguna menggunakan `.addEventListener(\"keydown\", handler)`.",
      "Dua perilaku bawaan browser yang paling sering mengejutkan pemula adalah **Default Browser Action** dan **Event Bubbling**. Pertama: saat tombol `<button type=\"submit\">` di dalam `<form>` ditekan (atau user menekan `Enter`), perilaku bawaan browser kuno adalah **me-reload seluruh halaman web** dan mengosongkan semua data di layar! Itulah sebabnya baik di Vanilla JS maupun di React nanti, kita wajib memanggil **`event.preventDefault()`** di awal handler submit form. Kedua: saat Anda mengklik tombol \"Hapus\" yang berada di dalam kartu produk, event klik tersebut **merambat naik ke atas (Bubbling)** memicu klik pada kartu induknya kecuali dihentikan dengan `event.stopPropagation()` atau ditangani lewat pola *Event Delegation*.",
      "Di aplikasi kasir nyata seperti TokoKarsa POS, pemahaman Browser Events sangat vital: alat **Barcode Scanner USB** sebenarnya bekerja persis seperti keyboard super cepat yang mengetik kode angka SKU lalu mengakhirinya dengan tombol `Enter`! Selain itu, kasir profesional mengandalkan pintasan keyboard tingkat `window` (misalnya tombol `F2` untuk langsung fokus ke kolom cari barang, atau `Escape` untuk menutup modal pembayaran) yang dipasang lewat `window.addEventListener(\"keydown\", ...)`."
    ],
    "analogy": "Bayangkan Event Bubbling seperti melempar batu ke dasar kolam: riaknya merambat naik dari elemen terdalam (`<button>`) ke pembungkusnya (`<div>`), lalu ke `<section>`, hingga mencapai permukaan (`document` dan `window`). Memahami arah rambatan ini membuat Anda tahu kapan harus menahan riaknya dan kapan justru memanfaatkannya.",
    "table": {
      "caption": "4 Event Browser Paling Penting dalam Aplikasi Kasir Web",
      "headers": [
        "Nama Event",
        "Kapan Terpicu",
        "Properti Penting pada Objek Event",
        "Kegunaan di TokoKarsa POS"
      ],
      "rows": [
        [
          "submit (pada <form>)",
          "Klik tombol submit atau tekan Enter di input form",
          "e.preventDefault()",
          "Memproses tambah item/bayar via JS tanpa me-reload halaman"
        ],
        [
          "keydown (pada window/input)",
          "Tombol fisik keyboard atau scanner ditekan",
          "e.key (\"Enter\", \"Escape\", \"F2\"), e.ctrlKey",
          "Menangkap akhiran scan barcode & shortcut cepat kasir"
        ],
        [
          "input / change",
          "Isi teks pada <input> atau pilihan <select> berubah",
          "e.target.value",
          "Memfilter daftar produk secara instan saat kasir mengetik"
        ],
        [
          "click",
          "Klik mouse atau ketukan layar sentuh (touch)",
          "e.target, e.currentTarget, e.stopPropagation()",
          "Menambah kuantitas produk atau menghapus baris keranjang"
        ]
      ]
    },
    "dissectedCode": {
      "title": "Bedah Penangkap Barcode Scanner & Shortcut Keyboard Kasir di Browser",
      "language": "ts",
      "caption": "Ilmu DOM murni ini tetap dipakai langsung di dalam useEffect React untuk mendukung perangkat keras kasir.",
      "lines": [
        {
          "code": "const form = document.querySelector<HTMLFormElement>(\"#scan-form\");\nconst input = document.querySelector<HTMLInputElement>(\"#sku-input\");",
          "syntaxFocus": "document.querySelector<T> dengan Tipe DOM",
          "explanation": "Mengambil referensi objek elemen form dan kotak input dari pohon DOM menggunakan selektor ID CSS.",
          "whyUsed": "Generics <HTMLInputElement> memberi tahu TypeScript bahwa elemen tersebut memiliki properti .value dan metode .focus()."
        },
        {
          "code": "form?.addEventListener(\"submit\", (event: SubmitEvent) => {",
          "syntaxFocus": "addEventListener(\"submit\", ...)",
          "explanation": "Mendaftarkan fungsi pendengar yang otomatis jalan saat kasir menekan Enter setelah scan barcode.",
          "whyUsed": "Menangani klik tombol sekaligus tombol Enter keyboard dalam satu pintu standar."
        },
        {
          "code": "  event.preventDefault();",
          "syntaxFocus": "event.preventDefault() — Cegah Reload Halaman",
          "explanation": "Membatalkan aksi tradisional HTML yang me-refresh penuh tab browser saat form dikirim.",
          "whyUsed": "Tanpa baris ini, seluruh isi keranjang belanja di memori JavaScript langsung hilang ter-reset!"
        },
        {
          "code": "  const sku = input?.value.trim().toUpperCase() ?? \"\";\n  if (sku) { addProductBySku(sku); input!.value = \"\"; }",
          "syntaxFocus": "Baca .value, Proses & Kosongkan Input",
          "explanation": "Mengambil kode SKU yang baru dipindai, memasukkannya ke keranjang, lalu langsung mengosongkan kotak untuk scan barang berikutnya.",
          "whyUsed": "Kasir bisa memindai 20 barang berturut-turut tanpa perlu menyentuh mouse sama sekali."
        },
        {
          "code": "});",
          "syntaxFocus": "Penutup Listener Form",
          "explanation": "Menyelesaikan pendaftaran event submit.",
          "whyUsed": "Selanjutnya tambahkan shortcut global F2 di tingkat window."
        },
        {
          "code": "window.addEventListener(\"keydown\", (event: KeyboardEvent) => {\n  if (event.key === \"F2\") { event.preventDefault(); input?.focus(); }\n});",
          "syntaxFocus": "Global Keyboard Shortcut (window keydown)",
          "explanation": "Mendengarkan tombol F2 di mana pun posisi kursor saat itu, lalu langsung memindahkan fokus kursor ke kotak input barcode.",
          "whyUsed": "Pola UX wajib aplikasi kasir & dashboard operasional cepat."
        }
      ]
    },
    "pitfalls": [
      {
        "title": "Lupa event.preventDefault() pada handler onSubmit form",
        "mistake": "Menulis fungsi submit async ke API tetapi lupa memanggil event.preventDefault(), sehingga browser keburu me-reload halaman dan membatalkan request fetch() di tengah jalan!",
        "industryFix": "Jadikan event.preventDefault() baris pertama di setiap fungsi handler submit form, baik di Vanilla JS maupun React."
      }
    ]
  }
],
  challenge: createDraftChallenge(7, TITLE),
  scratchMission: createDraftScratchMission(7, TITLE),
  handsOnLab: createDraftHandsOnLab(7, TITLE),
  quiz: createDraftQuiz(7, TITLE),
};
