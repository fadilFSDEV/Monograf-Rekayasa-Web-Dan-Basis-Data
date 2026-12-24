import type { RawPhaseModule } from '../../types';
import {
  createDraftChallenge,
  createDraftHandsOnLab,
  createDraftQuiz,
  createDraftScratchMission,
} from './draftPlaceholder';

const TITLE = "TypeScript";

export const PHASE_F10: RawPhaseModule = {
  id: 10,
  blockId: "C",
  status: 'partial',
  layer: "Blok C · Frontend Modern",
  title: TITLE,
  shortTitle: "TypeScript",
  subtitle: "Tipe statis, interface, union/narrowing, generics, utility types, dan migrasi JS ke TS. Saat ini berisi materi awal hasil pemindahan dari kurikulum lama.",
  estimatedMinutes: 720,
  posMilestone: "Mesin keranjang TypeScript ketat (Zero any)",
  objectives: [
    "Materi awal hasil pemindahan sudah tersedia. Sub-modul baru, latihan kode, praktik laptop, dan kuis lengkap akan dilengkapi pada sesi S15.",
  ],
  submodules: [
  {
    "id": "f10-m3",
    "code": "10.3",
    "title": "TypeScript Mendalam: Interface, Union, Narrowing, Generics & Utility Types",
    "summary": "Menjadikan TypeScript sebagai pagar pengaman terkuat Anda untuk mengendalikan proyek besar dan langsung menolak kode halusinasi AI sebelum dijalankan.",
    "estimatedMinutes": 30,
    "paragraphs": [
      "Di proyek besar atau saat berkolaborasi dengan AI, TypeScript adalah penyelamat waktu terbesar. TypeScript adalah superset JavaScript yang menambahkan pemeriksaan tipe statis saat kode ditulis dan dikompilasi (compile-time). Begitu dikompilasi ke JavaScript untuk browser, seluruh anotasi tipe dihapus (zero runtime overhead). Artinya: TypeScript melindungi seluruh kode internal Anda, tetapi data mentah dari luar (input user / JSON API) tetap wajib divalidasi saat runtime!",
      "Lima fitur TypeScript yang wajib dikuasai engineer full-stack: (1) Interface & Type untuk mengunci bentuk entitas bisnis (`Product`, `CartItem`); (2) Literal Union (`\"CASH\" | \"QRIS\" | \"DEBIT\"`) untuk membasmi typo string; (3) Discriminated Union + Type Narrowing agar cabang sukses & error wajib dicek sebelum mengakses data; (4) Generics (`ApiResponse<T>`) agar satu kontrak pembungkus dapat dipakai ulang untuk berbagai tipe data tanpa kehilangan type-safety; dan (5) Utility Types bawaan (`Pick`, `Omit`, `Partial`, `Record`) untuk menurunkan tipe DTO baru (misal `Omit<Product, \"id\">` saat membuat produk baru) tanpa duplikasi.",
      "Aturan keras industri: LARANG tipe `: any`! Setiap kali AI menulis `: any` untuk membungkam error merah, ia sebenarnya mematikan sabuk pengaman TypeScript. Gunakan tipe eksplisit atau `unknown` (yang memaksa Anda memeriksa `typeof` / `instanceof` terlebih dahulu sebelum menggunakannya)."
    ],
    "dissectedCode": {
      "title": "Bedah Baris demi Baris: Kontrak TypeScript Produksi (Generics, Union & Utility Types)",
      "language": "typescript",
      "caption": "Pelajari makna <T>, Omit<>, Discriminated Union, dan Type Narrowing.",
      "lines": [
        {
          "code": "export type PaymentMethod = \"CASH\" | \"QRIS\" | \"DEBIT\";",
          "syntaxFocus": "String Literal Union Type (|)",
          "explanation": "Membatasi nilai yang sah hanya pada tepat 3 string tersebut; menulis \"cash\" huruf kecil langsung error saat kompilasi.",
          "whyUsed": "Menyelaraskan kontrak frontend dengan constraint CHECK di tabel PostgreSQL."
        },
        {
          "code": "export interface Product { id: number; sku: string; name: string; price: number; stock: number; }",
          "syntaxFocus": "Interface Entitas Domain",
          "explanation": "Mendefinisikan bentuk baku satu baris produk di seluruh aplikasi.",
          "whyUsed": "Satu sumber kebenaran tipe data; autocomplete editor otomatis membantu dan mencegah salah ketik nama properti."
        },
        {
          "code": "export type CreateProductInput = Omit<Product, \"id\">;",
          "syntaxFocus": "Utility Type Omit<T, Keys>",
          "explanation": "Menurunkan tipe baru dari Product namun membuang kolom \"id\" (karena id dibuat otomatis oleh PostgreSQL SERIAL).",
          "whyUsed": "Menghindari duplikasi deklarasi interface sehingga jika kolom baru ditambah ke Product, form create otomatis ikut tahu."
        },
        {
          "code": "export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string };",
          "syntaxFocus": "Generics <T> + Discriminated Union",
          "explanation": "<T> adalah \"parameter tipe\" yang diisi saat dipakai (misal ApiResult<Product[]>). Properti ok menjadi pembeda tegas antara cabang sukses dan gagal.",
          "whyUsed": "Memaksa programmer mengecek if (res.ok) terlebih dahulu; mustahil tidak sengaja membaca res.data saat gagal."
        },
        {
          "code": "function handleResult(res: ApiResult<Product[]>) { if (res.ok) return res.data.length; return 0; }",
          "syntaxFocus": "Control-Flow Type Narrowing",
          "explanation": "Di dalam blok if (res.ok), TypeScript secara otomatis mempersempit tipe res menjadi { ok: true; data: Product[] }.",
          "whyUsed": "Menghapus kebutuhan type casting berbahaya (as any) dan menjamin keamanan null/undefined."
        }
      ]
    },
    "pitfalls": [
      {
        "title": "Bug pembulatan floating-point (0.1 + 0.2 === 0.30000000000000004)",
        "mistake": "Menyimpan dan mengalikan uang dalam pecahan desimal tanpa pembulatan integer eksplisit.",
        "industryFix": "Simpan uang dalam bilangan bulat satuan terkecil (Rupiah integer utuh) dan bungkus kalkulasi persentase pajak/diskon dengan Math.round()."
      },
      {
        "title": "Mengira TypeScript memvalidasi JSON yang masuk dari user/API",
        "mistake": "Menulis `const body = req.body as OrderPayload;` lalu menganggap body.qty pasti angka positif di runtime.",
        "industryFix": "TypeScript hilang saat menjadi JS! Gunakan validasi runtime nyata (guard manual atau Zod) di perbatasan API."
      }
    ]
  }
],
  challenge: createDraftChallenge(10, TITLE),
  scratchMission: createDraftScratchMission(10, TITLE),
  handsOnLab: createDraftHandsOnLab(10, TITLE),
  quiz: createDraftQuiz(10, TITLE),
};
