import type { HandsOnLab, PhaseId } from '../types';

export const HANDS_ON_LABS: Record<PhaseId, HandsOnLab> = {
  0: {
    title: 'Rakit Proyek tokokarsa-pos dari Folder Kosong & Sambungkan 3 Proses Lokal',
    subtitle:
      'Buka terminal dan IDE (VS Code / IntelliJ) di laptop Anda sekarang. Kita akan membangun folder proyek nyata yang akan terus Anda kembangkan dari Fase 00 sampai ter-deploy di Fase 08–09.',
    projectFolderStatus: 'Tahap 00 · Inisialisasi Workspace Lokal (Vite :3000 + Express :4000 + Postgres :5432)',
    folderTree: `tokokarsa-pos/
├── .gitignore
├── docker-compose.yml        # Mesin PostgreSQL 16 lokal (:5432)
├── server/                   # Backend Node.js + Express (:4000)
│   ├── .env                  # DATABASE_URL rahasia lokal
│   ├── package.json
│   └── src/
│       └── index.ts          # Endpoint GET /api/health + CORS
└── client/                   # Frontend React + TypeScript (:3000)
    ├── package.json
    ├── vite.config.ts        # Dev proxy /api -> localhost:4000
    └── src/
        └── App.tsx`,
    prerequisites: [
      'Node.js v20+ terpasang di laptop (cek dengan perintah `node -v`)',
      'PostgreSQL 16 lokal (pilih salah satu di Langkah 01: PostgreSQL Windows Native via `winget` yang hemat RAM, ATAU Docker Desktop)',
      'Code Editor (VS Code / IntelliJ / WebStorm) dan browser modern (Chrome / Edge / Firefox)'
    ],
    steps: [
      {
        id: 'p0-lab-1',
        title: 'Buat Folder Induk, Git & Siapkan Gudang PostgreSQL 16 (User tokokarsa + DB tokokarsa_dev)',
        goal: 'Membuat direktori proyek dari nol, menghidupkan mesin PostgreSQL 16 di port 5432, serta membuat akun khusus aplikasi (tokokarsa) dan database terisolasi (tokokarsa_dev).',
        whyArchitecturally:
          'Paket "pg" di Node.js hanyalah kabel telepon (driver), bukan mesin databasenya. Sesuai prinsip keamanan Least Privilege, aplikasi web tidak boleh memakai akun dewa "postgres", melainkan dibuatkan user khusus "tokokarsa" yang hanya menguasai database "tokokarsa_dev".',
        terminalCommand: `mkdir tokokarsa-pos
cd tokokarsa-pos
git init
winget install -e --id PostgreSQL.PostgreSQL.16
Get-Service *postgres*
Test-NetConnection -ComputerName localhost -Port 5432
& "C:\\Program Files\\PostgreSQL\\16\\bin\\psql.exe" -U postgres -h localhost -p 5432
# Saat kursor berubah jadi postgres=#, jalankan 3 baris SQL ini:
# CREATE USER tokokarsa WITH PASSWORD 'rahasia_lokal';
# CREATE DATABASE tokokarsa_dev OWNER tokokarsa;
# \\q
& "C:\\Program Files\\PostgreSQL\\16\\bin\\psql.exe" "postgresql://tokokarsa:rahasia_lokal@localhost:5432/tokokarsa_dev"`,
        commandBreakdowns: [
          {
            command: 'mkdir tokokarsa-pos  →  cd tokokarsa-pos  →  git init',
            meaning: 'Membuat folder induk proyek, masuk ke dalamnya, dan mengaktifkan pelacakan riwayat Git (.git/).',
          },
          {
            command: 'winget install -e --id PostgreSQL.PostgreSQL.16',
            meaning: 'Mengunduh & memasang mesin resmi PostgreSQL 16 Windows (hemat RAM, tanpa perlu Docker Desktop).',
          },
          {
            command: 'Get-Service *postgres*  &  Test-NetConnection ... -Port 5432',
            meaning: 'Memastikan servis latar belakang postgresql-x64-16 berstatus Running dan pintu jaringan TCP 5432 terbuka (TcpTestSucceeded: True).',
          },
          {
            command: '& "C:\\Program Files\\...\\psql.exe" -U postgres -h localhost -p 5432',
            meaning: 'Masuk pertama kali ke ruang kendali PostgreSQL memakai akun admin utama (postgres).',
          },
          {
            command: "CREATE USER tokokarsa ...  &  CREATE DATABASE tokokarsa_dev OWNER tokokarsa;",
            meaning: 'Membuat akun khusus aplikasi beserta ruang database proyek, lalu \\q untuk keluar.',
          },
          {
            command: 'psql.exe "postgresql://tokokarsa:rahasia_lokal@localhost:5432/tokokarsa_dev"',
            meaning: 'Menguji langsung kalimat DATABASE_URL yang nanti akan dipakai oleh server Express Anda.',
          },
        ],
        alternativeTerminal: {
          primaryLabel: 'Jalur A: Windows Native via winget (Hemat RAM, Tanpa Docker)',
          secondaryLabel: 'Jalur B: Docker Compose (Jika Sudah Pakai Docker Desktop)',
          command: `mkdir tokokarsa-pos
cd tokokarsa-pos
git init
docker compose up -d
docker ps`,
          breakdowns: [
            {
              command: 'mkdir tokokarsa-pos  →  cd tokokarsa-pos  →  git init',
              meaning: 'Membuat folder induk proyek, masuk ke dalamnya, dan mengaktifkan pelacakan Git.',
            },
            {
              command: 'docker compose up -d',
              meaning: 'Membaca docker-compose.yml dan menyalakan kontainer PostgreSQL 16 di latar belakang (-d = detached, tidak mengunci terminal).',
            },
            {
              command: 'docker ps',
              meaning: 'Memastikan kontainer tokokarsa-db berstatus Up dan memetakan port 0.0.0.0:5432->5432/tcp.',
            },
          ],
        },
        fileSnippet: {
          filePath: 'tokokarsa-pos/docker-compose.yml (Khusus jika memilih Jalur B Docker)',
          language: 'yaml',
          code: `services:
  postgres:
    image: postgres:16-alpine
    container_name: tokokarsa-db
    ports:
      - "5432:5432"
    environment:
      POSTGRES_USER: tokokarsa
      POSTGRES_PASSWORD: rahasia_lokal
      POSTGRES_DB: tokokarsa_dev
    volumes:
      - pgdata:/var/lib/postgresql/data
volumes:
  pgdata:`
        },
        practicalTips: [
          'Saat mengetik password di psql, layar terminal memang sengaja tetap kosong (tidak muncul huruf maupun bintang). Tetap ketik password Anda (atau "postgres" jika instalasi winget berjalan otomatis) lalu tekan Enter.',
          'Begitu kursor berubah menjadi "tokokarsa_dev=>", ketik \\q lalu Enter untuk kembali ke PowerShell biasa.'
        ],
        verification:
          'Pada Jalur A: perintah uji DATABASE_URL berhasil masuk menampilkan prompt `tokokarsa_dev=>`. Pada Jalur B: `docker ps` menampilkan `tokokarsa-db` berstatus `Up` di port `5432`.'
      },
      {
        id: 'p0-lab-2',
        title: 'Inisialisasi Folder server/ Express + TypeScript + Koneksi Pool DB',
        goal: 'Membangun backend API di port 4000 yang membaca server/.env dan menguji koneksi nyata ke PostgreSQL lokal.',
        whyArchitecturally:
          'Hanya folder server/ yang boleh memegang driver "pg" dan file rahasia ".env". Browser pengunjung tidak pernah berbicara langsung ke port 5432, melainkan selalu melewati penjaga API di port 4000.',
        terminalCommand: `mkdir server
cd server
npm init -y
npm install express pg cors dotenv
npm install -D typescript tsx @types/node @types/express @types/pg @types/cors`,
        fileSnippet: {
          filePath: 'tokokarsa-pos/server/src/index.ts',
          language: 'ts',
          code: `import "dotenv/config";
import express from "express";
import cors from "cors";
import { Pool } from "pg";

// Pastikan buat file server/.env berisi:
// DATABASE_URL=postgresql://tokokarsa:rahasia_lokal@localhost:5432/tokokarsa_dev
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL belum diatur di server/.env");
}

export const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const app = express();

app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());

app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.status(200).json({ status: "ok", db: "connected" });
  } catch (err) {
    console.error(err);
    res.status(503).json({ status: "error", db: "disconnected" });
  }
});

app.listen(4000, () => {
  console.log("Backend TokoKarsa aktif di http://localhost:4000");
});`
        },
        practicalTips: [
          'Saat Anda menjalankan "npx tsx watch src/index.ts", tab terminal ini memang sengaja "terkunci" (standby) menjaga server port 4000. Jangan dimatikan—klik ikon "+" di panel terminal IDE untuk membuka tab baru!',
        ],
        verification:
          'Buat file `server/.env`, jalankan `npx tsx watch src/index.ts`, lalu buka `http://localhost:4000/api/health` di browser. Pastikan muncul JSON `{"status":"ok","db":"connected"}`!'
      },
      {
        id: 'p0-lab-3',
        title: 'Inisialisasi Folder client/ React + Vite & Sambungkan Proxy ke Port 4000',
        goal: 'Membangkitkan proyek React TypeScript di port 3000 dan menghubungkannya ke server Express tanpa hambatan CORS.',
        whyArchitecturally:
          'Wajib naik dulu ke folder induk ("cd ..") agar folder client/ sejajar dengan server/ (bukan bersarang di dalam server/client/). Proxy "/api" di vite.config.ts membuat browser merasa berbicara ke satu origin yang sama.',
        terminalCommand: `cd ..
npm create vite@latest client -- --template react-ts
cd client
npm install`,
        fileSnippet: {
          filePath: 'tokokarsa-pos/client/vite.config.ts',
          language: 'ts',
          code: `import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      "/api": {
        target: "http://localhost:4000",
        changeOrigin: true,
      },
    },
  },
});`
        },
        practicalTips: [
          'Secara default Vite pertama kali menyala di port :5173. Setelah Anda menyimpan client/vite.config.ts di atas dan menjalankan ulang npm run dev, Vite otomatis pindah ke http://localhost:3000.',
          'Jika muncul peringatan kuning "npm warn EBADENGINE", itu hanya selisih versi patch minor sub-paket linter dan aman diabaikan.'
        ],
        verification:
          'Buka tab terminal khusus di folder `client/`, jalankan `npm run dev`, lalu akses `http://localhost:3000/api/health` di browser—respons JSON dari Express harus langsung muncul melalui port 3000!'
      },
      {
        id: 'p0-lab-4',
        title: 'Pasang .gitignore Aman & Simpan Checkpoint Git Pertama',
        goal: 'Memastikan node_modules dan server/.env tidak pernah bocor ke Git, lalu menyimpan fondasi proyek yang sudah menyala.',
        whyArchitecturally:
          'Mencadangkan setiap milestone bersih ke Git memastikan Anda selalu punya titik kembali yang aman, sementara .gitignore membentengi password database lokal agar tidak pernah bocor ke GitHub publik.',
        terminalCommand: `cd ..
git status
git add .
git commit -m "chore: bootstrap client, server, and local postgres"`,
        fileSnippet: {
          filePath: 'tokokarsa-pos/.gitignore',
          language: 'gitignore',
          code: `node_modules/
dist/
.env
.env.*
*.log
.DS_Store`
        },
        verification:
          'Saat menjalankan `git status` sebelum commit, pastikan `server/.env` dan `node_modules/` TIDAK muncul dalam daftar file yang dilacak Git.'
      }
    ],
    troubleshooting: [
      {
        errorSignature: "The token '&&' is not a valid statement separator in this version",
        cause: 'Windows PowerShell 5.1 bawaan belum mendukung operator penggabung perintah `&&` ala Bash.',
        fix: 'Jalankan perintah satu baris demi satu baris dengan menekan Enter (seluruh perintah di halaman ini sudah dirapikan satu per baris).'
      },
      {
        errorSignature: "The term 'psql' is not recognized as the name of a cmdlet",
        cause: 'Folder `bin` PostgreSQL Windows belum masuk ke variabel PATH sistem secara otomatis.',
        fix: 'Panggil memakai alamat lengkapnya: `& "C:\\Program Files\\PostgreSQL\\16\\bin\\psql.exe" -U postgres -h localhost -p 5432`.'
      },
      {
        errorSignature: 'Error: bind: address already in use :::5432',
        cause: 'Port 5432 sudah dipakai oleh servis PostgreSQL Windows bawaan ketika Anda mencoba menyalakan Docker di port yang sama.',
        fix: 'Cukup pakai salah satu saja (PostgreSQL Windows Native ATAU Docker), atau ubah ports kiri Docker menjadi `"5433:5432"`.'
      },
      {
        errorSignature: 'connect ECONNREFUSED 127.0.0.1:5432',
        cause: 'Mesin PostgreSQL belum menyala ketika server Express dijalankan.',
        fix: 'Cek `Get-Service *postgres*` (nyalakan dengan `Start-Service postgresql-x64-16`), atau jalankan `docker compose up -d` bila memakai Docker.'
      },
      {
        errorSignature: 'Blocked by CORS policy: No Access-Control-Allow-Origin',
        cause: 'Frontend masih berjalan di port `:5173` sedangkan Express hanya mengizinkan `http://localhost:3000`.',
        fix: 'Pastikan `server: { port: 3000 }` di `client/vite.config.ts` sudah disimpan lalu restart `npm run dev`.'
      }
    ]
  },

  1: {
    title: 'Bangun Layar Kasir HTML5 Semantik & Tata Letak Grid 2-Kolom di client/',
    subtitle:
      'Kita lanjutkan proyek `tokokarsa-pos/client` di laptop Anda: memasang Tailwind CSS dan merancang struktur antarmuka kasir responsif yang bisa dioperasikan lewat keyboard.',
    projectFolderStatus: 'Tahap 01 · Kerangka UI Semantik & Grid Kasir Responsif di client/',
    folderTree: `tokokarsa-pos/client/
├── index.html
├── vite.config.ts            # Tambahkan plugin @tailwindcss/vite
└── src/
    ├── index.css             # @import "tailwindcss";
    ├── App.tsx
    └── components/
        └── PosLayout.tsx     # Landmark header, main Grid 2-kolom & form bayar`,
    prerequisites: [
      'Workspace `tokokarsa-pos/client` dari Fase 00 sudah berjalan di port 3000'
    ],
    steps: [
      {
        id: 'p1-lab-1',
        title: 'Pasang Tailwind CSS v4 pada Proyek Vite Client',
        goal: 'Menambahkan engine utilitas CSS modern tanpa file konfigurasi berbelit.',
        terminalCommand: `cd client
npm install -D tailwindcss @tailwindcss/vite`,
        fileSnippet: {
          filePath: 'tokokarsa-pos/client/src/index.css',
          language: 'css',
          code: `@import "tailwindcss";

*, *::before, *::after {
  box-sizing: border-box;
}`
        },
        verification:
          'Tambahkan `import tailwindcss from "@tailwindcss/vite"` dan `tailwindcss()` ke array `plugins` di `client/vite.config.ts`, lalu pastikan Vite reload tanpa error.'
      },
      {
        id: 'p1-lab-2',
        title: 'Buat Komponen Kerangka Semantik PosLayout.tsx (Grid 12-Kolom)',
        goal: 'Menerapkan landmark HTML5 (<header>, <main>, <section>, <aside>, <form>) dengan CSS Grid responsif (7 kolom katalog + 5 kolom struk).',
        fileSnippet: {
          filePath: 'tokokarsa-pos/client/src/components/PosLayout.tsx',
          language: 'tsx',
          code: `export function PosLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <h1 className="text-lg font-bold">TokoKarsa POS</h1>
          <span className="font-mono text-xs text-emerald-700">Shift Kasir #01</span>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 p-6 lg:grid-cols-12">
        <section aria-labelledby="katalog-heading" className="space-y-4 lg:col-span-7">
          <h2 id="katalog-heading" className="text-base font-semibold">Katalog Produk</h2>
          <form role="search" className="flex gap-2">
            <label htmlFor="sku-search" className="sr-only">Cari atau Scan SKU</label>
            <input
              id="sku-search"
              type="search"
              placeholder="Scan barcode atau ketik nama produk (F2)..."
              className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm"
            />
          </form>
        </section>

        <aside aria-labelledby="struk-heading" className="rounded border border-slate-200 bg-white p-5 lg:col-span-5">
          <h2 id="struk-heading" className="border-b border-slate-200 pb-3 text-base font-semibold">
            Struk Belanja Aktif
          </h2>
          <p className="py-8 text-center text-sm text-slate-500">Belum ada produk dipilih.</p>
          <button
            type="button"
            className="w-full rounded bg-slate-900 py-2.5 text-sm font-semibold text-white"
          >
            Proses Pembayaran
          </button>
        </aside>
      </main>
    </div>
  );
}`
        },
        verification:
          'Render `<PosLayout />` di `client/src/App.tsx` dan buka `http://localhost:3000`. Pastikan di layar lebar muncul 2 kolom berdampingan dan di ukuran ponsel otomatis menumpuk 1 kolom rapi.'
      },
      {
        id: 'p1-lab-3',
        title: 'Inspeksi Header HTTP & Box Model Menggunakan cURL dan DevTools',
        goal: 'Melatih kebiasaan memeriksa protokol HTTP dan perhitungan piksel Box Model langsung dari alat standar.',
        terminalCommand: `curl -i http://localhost:4000/api/health`,
        verification:
          'Perhatikan output terminal menampilkan `HTTP/1.1 200 OK` dan `Content-Type: application/json`, lalu tekan `F12 -> Elements -> Computed` di browser untuk melihat diagram Box Model elemen `<aside>`.'
      },
      {
        id: 'p1-lab-4',
        title: 'Simpan Commit Kerangka Antarmuka Kasir',
        goal: 'Mengunci progres Fase 01 ke riwayat Git lokal.',
        terminalCommand: `cd ..
git add client/
git commit -m "feat(client): add Tailwind v4 and responsive semantic POS layout"`,
        verification: '`git log --oneline` menampilkan commit kedua Anda dengan bersih.'
      }
    ],
    troubleshooting: [
      {
        errorSignature: 'Kelas Tailwind sudah ditulis tetapi tampilan masih polos tanpa warna/jarak',
        cause: 'Plugin `@tailwindcss/vite` belum dimasukkan ke `client/vite.config.ts` atau `index.css` belum diimpor di `main.tsx`.',
        fix: 'Pastikan `import "./index.css"` ada di `client/src/main.tsx` dan restart `npm run dev` setelah mengubah `vite.config.ts`.'
      }
    ]
  },

  2: {
    title: 'Tulis Kontrak Tipe TypeScript & Mesin Hitung Keranjang Imutabel di client/',
    subtitle:
      'Tambahkan logika perhitungan uang Rupiah bulat, fungsi keranjang imutabel, dan wrapper fetch() aman dengan pemeriksaan `res.ok` pada proyek lokal Anda.',
    projectFolderStatus: 'Tahap 02 · Kontrak Tipe Domain (`Zero any`) & Utilitas Fetch Aman',
    folderTree: `tokokarsa-pos/client/src/
├── types/
│   └── pos.ts                # Interface Product, CartItem, OrderSummary
├── utils/
│   └── cartMath.ts           # Fungsi murni add/update keranjang & PPN 11%
└── api/
    └── http.ts               # Wrapper fetch() + guard res.ok + AbortSignal`,
    prerequisites: [
      'Layout kasir Fase 01 di `tokokarsa-pos/client` sudah berjalan'
    ],
    steps: [
      {
        id: 'p2-lab-1',
        title: 'Buat Kontrak Tipe Domain Kasir (client/src/types/pos.ts)',
        goal: 'Mengunci struktur data produk, baris keranjang, dan metode bayar menggunakan Union Type tanpa satu pun `any`.',
        fileSnippet: {
          filePath: 'tokokarsa-pos/client/src/types/pos.ts',
          language: 'ts',
          code: `export type PaymentMethod = "CASH" | "QRIS" | "DEBIT";

export interface Product {
  id: number;
  sku: string;
  name: string;
  price: number;
  stock: number;
}

export interface CartItem {
  sku: string;
  name: string;
  unitPrice: number;
  qty: number;
  maxStock: number;
}

export interface OrderSummary {
  subtotal: number;
  taxAmount: number;
  grandTotal: number;
}`
        },
        verification: 'Simpan file dan pastikan IDE tidak menampilkan garis merah sintaks TypeScript.'
      },
      {
        id: 'p2-lab-2',
        title: 'Tulis Mesin Hitung Keranjang Imutabel (client/src/utils/cartMath.ts)',
        goal: 'Memanipulasi array keranjang dengan map/filter/reduce tanpa pernah memutasi array asli (`.push` dilarang) serta membulatkan pajak Rupiah.',
        fileSnippet: {
          filePath: 'tokokarsa-pos/client/src/utils/cartMath.ts',
          language: 'ts',
          code: `import type { CartItem, OrderSummary, Product } from "../types/pos";

export function addProductToCart(cart: CartItem[], product: Product): CartItem[] {
  if (product.stock <= 0) return cart;
  const existing = cart.find((item) => item.sku === product.sku);
  if (existing) {
    return cart.map((item) =>
      item.sku === product.sku
        ? { ...item, qty: Math.min(item.qty + 1, product.stock) }
        : item
    );
  }
  return [
    ...cart,
    {
      sku: product.sku,
      name: product.name,
      unitPrice: product.price,
      qty: 1,
      maxStock: product.stock,
    },
  ];
}

export function calculateCartSummary(cart: CartItem[], taxRate = 0.11): OrderSummary {
  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const taxAmount = Math.round(subtotal * taxRate);
  return { subtotal, taxAmount, grandTotal: subtotal + taxAmount };
}`
        },
        verification:
          'Perhatikan penggunaan `Math.round` menjaga angka pajak tetap bilangan bulat Rupiah murni bebas pecahan `0.000000004`.'
      },
      {
        id: 'p2-lab-3',
        title: 'Buat Pembungkus Pemanggil API Aman (client/src/api/http.ts)',
        goal: 'Menangani jebakan `fetch()` yang tidak melempar error otomatis pada status HTTP 4xx/5xx.',
        fileSnippet: {
          filePath: 'tokokarsa-pos/client/src/api/http.ts',
          language: 'ts',
          code: `export async function apiRequest<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = typeof body?.error === "string" ? body.error : \`HTTP Error \${response.status}\`;
    throw new Error(message);
  }
  return body as T;
}`
        },
        verification:
          'Masuk ke folder `client` lalu jalankan `npx tsc --noEmit` di terminal laptop Anda dan pastikan keluar bersih tanpa satu pun pesan error!'
      },
      {
        id: 'p2-lab-4',
        title: 'Commit Lapisan Domain & HTTP Client',
        goal: 'Menyimpan modul logika murni TypeScript ke Git.',
        terminalCommand: `cd ..
git add client/src/
git commit -m "feat(client): add strict POS domain types, immutable cart math, and typed fetch helper"`,
        verification: '`npx tsc --noEmit` sukses dengan exit code 0.'
      }
    ],
    troubleshooting: [
      {
        errorSignature: 'TS1484: Product is a type and must be imported using a type-only import',
        cause: 'tsconfig Vite baru mengaktifkan `verbatimModuleSyntax: true` yang mewajibkan kata kunci `import type` untuk interface.',
        fix: 'Selalu tulis `import type { Product } from "../types/pos"` saat mengimpor interface atau type alias.'
      }
    ]
  },

  3: {
    title: 'Hidupkan Layar Kasir React Reaktif, Shortcut F2 & Pengunci Anti Double-Submit',
    subtitle:
      'Hubungkan komponen UI Fase 01 dengan mesin keranjang Fase 02 menggunakan React Hooks, Derived State, dan perlindungan tombol bayar.',
    projectFolderStatus: 'Tahap 03 · Aplikasi Kasir Interaktif dengan 4 Kondisi UI Produksi',
    folderTree: `tokokarsa-pos/client/src/
├── hooks/
│   └── useBarcodeShortcut.ts # Listener window keydown F2 & cleanup
├── components/
│   └── PosLayout.tsx         # Daftar katalog, keranjang reaktif & submit terkunci
└── App.tsx`,
    prerequisites: [
      'File `pos.ts`, `cartMath.ts`, dan `http.ts` dari Fase 02 sudah lulus `tsc --noEmit`'
    ],
    steps: [
      {
        id: 'p3-lab-1',
        title: 'Buat Custom Hook Shortcut Keyboard Kasir (F2) dengan Cleanup',
        goal: 'Mempraktikkan `useEffect` yang mendaftarkan event listener DOM global dan membersihkannya saat unmount.',
        fileSnippet: {
          filePath: 'tokokarsa-pos/client/src/hooks/useBarcodeShortcut.ts',
          language: 'ts',
          code: `import { type RefObject, useEffect } from "react";

export function useBarcodeShortcut(inputRef: RefObject<HTMLInputElement | null>) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "F2") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [inputRef]);
}`
        },
        verification: 'Saat menekan tombol `F2` di browser, kursor langsung melompat masuk ke kotak pencarian SKU.'
      },
      {
        id: 'p3-lab-2',
        title: 'Rakit State Keranjang, Derived Subtotal & Submit Anti-Dobel di App.tsx',
        goal: 'Menghitung total belanja langsung saat render (tanpa state duplikat) dan mengunci tombol bayar menggunakan `try/finally`.',
        fileSnippet: {
          filePath: 'tokokarsa-pos/client/src/App.tsx',
          language: 'tsx',
          code: `import { useEffect, useRef, useState } from "react";
import { apiRequest } from "./api/http";
import { useBarcodeShortcut } from "./hooks/useBarcodeShortcut";
import type { CartItem, Product } from "./types/pos";
import { addProductToCart, calculateCartSummary } from "./utils/cartMath";

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastInvoice, setLastInvoice] = useState<string | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useBarcodeShortcut(searchRef);
  const summary = calculateCartSummary(cart);

  useEffect(() => {
    const controller = new AbortController();
    apiRequest<{ data: Product[] }>("/api/products", { signal: controller.signal })
      .then((res) => { setProducts(res.data); setError(null); })
      .catch((err: Error) => { if (err.name !== "AbortError") setError(err.message); })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);

  const handleCheckout = async () => {
    if (cart.length === 0 || isSubmitting) return;
    setIsSubmitting(true);
    setError(null);
    try {
      const res = await apiRequest<{ invoiceNo: string }>("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          paymentMethod: "QRIS",
          items: cart.map((i) => ({ sku: i.sku, qty: i.qty })),
        }),
      });
      setLastInvoice(res.invoiceNo);
      setCart([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memproses transaksi");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl p-6">
      <h1 className="text-xl font-bold">TokoKarsa POS</h1>
      {error && <p className="mt-3 rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {lastInvoice && <p className="mt-3 rounded bg-emerald-50 p-3 text-sm text-emerald-800">Transaksi sukses: {lastInvoice}</p>}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
        <section className="space-y-3 md:col-span-7">
          <input ref={searchRef} placeholder="Tekan F2 untuk fokus scan..." className="w-full rounded border p-2 text-sm" />
          {loading ? <p className="text-sm text-slate-500">Memuat katalog...</p> : (
            <div className="grid grid-cols-2 gap-3">
              {products.map((p) => (
                <button key={p.sku} type="button" onClick={() => setCart((prev) => addProductToCart(prev, p))}
                  className="rounded border bg-white p-3 text-left hover:border-slate-900">
                  <p className="font-mono text-xs text-slate-500">{p.sku} · Stok {p.stock}</p>
                  <p className="font-semibold">{p.name}</p>
                  <p className="font-mono text-sm">Rp{p.price.toLocaleString("id-ID")}</p>
                </button>
              ))}
            </div>
          )}
        </section>
        <aside className="rounded border bg-white p-4 md:col-span-5">
          <h2 className="font-semibold">Keranjang ({cart.length})</h2>
          <ul className="my-4 divide-y text-sm">
            {cart.map((item) => (
              <li key={item.sku} className="flex justify-between py-2">
                <span>{item.name} × {item.qty}</span>
                <span className="font-mono">Rp{(item.unitPrice * item.qty).toLocaleString("id-ID")}</span>
              </li>
            ))}
          </ul>
          <p className="border-t pt-3 font-mono text-sm font-bold">
            Total (+PPN 11%): Rp{summary.grandTotal.toLocaleString("id-ID")}
          </p>
          <button type="button" disabled={cart.length === 0 || isSubmitting} onClick={handleCheckout}
            className="mt-4 w-full rounded bg-slate-900 py-2.5 text-sm font-semibold text-white disabled:opacity-40">
            {isSubmitting ? "Memproses..." : "Bayar Sekarang"}
          </button>
        </aside>
      </div>
    </div>
  );
}`
        },
        verification:
          'Buka `http://localhost:3000`: saat ini layar akan menampilkan pesan error jujur `HTTP Error 404` karena endpoint `/api/products` di backend baru akan kita bangun di Fase 04—itu membuktikan kondisi Error UI Anda sudah bekerja benar!'
      },
      {
        id: 'p3-lab-3',
        title: 'Uji Shortcut F2, Derived State & Pengunci Tombol di Browser DevTools',
        goal: 'Memverifikasi siklus hidup event listener dan ketahanan UI menghadapi jaringan lambat di laptop Anda.',
        verification:
          'Buka DevTools -> Network, ubah kecepatan jaringan ke "Slow 4G", tekan F2 untuk memastikan fokus pindah ke input, lalu uji klik tombol Bayar cepat-cepat (pastikan tombol langsung terkunci "Memproses..." dan tidak mengirim request ganda).'
      },
      {
        id: 'p3-lab-4',
        title: 'Commit Antarmuka Reaktif Layar Kasir',
        goal: 'Menyimpan kode komponen React yang sudah bebas duplikasi state.',
        terminalCommand: `cd ..
git add client/
git commit -m "feat(client): wire reactive cart state, F2 shortcut, and double-submit guard"`,
        verification: '`npx tsc --noEmit` di folder `client/` tetap lulus bersih.'
      }
    ],
    troubleshooting: [
      {
        errorSignature: 'Permintaan /api/products terpanggil 2 kali saat mode dev di DevTools Network',
        cause: 'React `<StrictMode>` sengaja memasang-lepas-memasang ulang efek satu kali di mode development untuk mengetes apakah fungsi cleanup Anda bekerja.',
        fix: 'Jika request pertama bertuliskan `(canceled)` berkat `controller.abort()`, berarti kode cleanup `useEffect` Anda sudah 100% benar!'
      }
    ]
  },

  4: {
    title: 'Bangun Endpoint REST API Produk & Transaksi Berlapis di server/',
    subtitle:
      'Sekarang berpindahlah ke folder `tokokarsa-pos/server`: kita bangun kontrak endpoint `/api/products` dan `/api/orders` dengan prinsip Never Trust the Client dan Error Handler terpusat.',
    projectFolderStatus: 'Tahap 04 · REST API Express Berlapis + Perhitungan Harga Server-Side',
    folderTree: `tokokarsa-pos/server/src/
├── errors/
│   └── AppError.ts           # Kelas error operasional berstatus HTTP
├── middleware/
│   └── errorHandler.ts       # Centralized error handler 4-argumen
├── routes/
│   └── posRoutes.ts          # GET /api/products & POST /api/orders
└── index.ts`,
    prerequisites: [
      'Server Express dari Fase 00 berjalan dengan `npx tsx watch src/index.ts`'
    ],
    steps: [
      {
        id: 'p4-lab-1',
        title: 'Buat Kelas AppError & Centralized Error Handler 4-Argumen',
        goal: 'Menstandarkan seluruh format respons JSON error aplikasi agar seragam dan tidak membocorkan stack trace ke publik.',
        fileSnippet: {
          filePath: 'tokokarsa-pos/server/src/errors/AppError.ts',
          language: 'ts',
          code: `import type { NextFunction, Request, Response } from "express";

export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly code: string,
    message: string
  ) {
    super(message);
  }
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ error: err.message, code: err.code });
  }
  console.error("[UNHANDLED_ERROR]", err);
  return res.status(500).json({ error: "Terjadi gangguan internal pada server", code: "INTERNAL_ERROR" });
}`
        },
        verification: 'Perhatikan parameter ke-4 `_next: NextFunction` wajib tetap ditulis agar Express mengenalinya sebagai error middleware.'
      },
      {
        id: 'p4-lab-2',
        title: 'Buat Rute Katalog & Checkout yang Menghitung Harga Resmi di Server',
        goal: 'Menghubungkan frontend React ke API nyata sembari menolak mentah-mentah manipulasi harga atau kuantitas negatif dari klien.',
        fileSnippet: {
          filePath: 'tokokarsa-pos/server/src/routes/posRoutes.ts',
          language: 'ts',
          code: `import { Router } from "express";
import { AppError } from "../errors/AppError";

export const posRouter = Router();

const TEMP_CATALOG = [
  { id: 1, sku: "KOPI-01", name: "Kopi Arabika Gayo 250g", price: 45000, stock: 12 },
  { id: 2, sku: "KOPI-02", name: "Espresso Blend House", price: 38000, stock: 8 },
  { id: 3, sku: "SUSU-01", name: "Susu Oat Barista 1L", price: 32000, stock: 15 },
];

posRouter.get("/products", (_req, res) => {
  res.status(200).json({ data: TEMP_CATALOG });
});

posRouter.post("/orders", (req, res, next) => {
  try {
    const items = req.body?.items;
    if (!Array.isArray(items) || items.length === 0) {
      throw new AppError(400, "EMPTY_CART", "Daftar item belanja wajib diisi");
    }
    let subtotal = 0;
    for (const raw of items) {
      if (typeof raw?.sku !== "string" || !Number.isInteger(raw?.qty) || raw.qty <= 0) {
        throw new AppError(400, "INVALID_ITEM", "SKU dan qty bilangan bulat positif wajib valid");
      }
      const product = TEMP_CATALOG.find((p) => p.sku === raw.sku);
      if (!product) throw new AppError(404, "PRODUCT_NOT_FOUND", \`Produk \${raw.sku} tidak ditemukan\`);
      if (product.stock < raw.qty) throw new AppError(409, "OUT_OF_STOCK", \`Stok \${product.name} tidak cukup\`);
      subtotal += product.price * raw.qty;
    }
    const grandTotal = subtotal + Math.round(subtotal * 0.11);
    return res.status(201).json({
      invoiceNo: \`INV-\${Date.now()}\`,
      grandTotal,
    });
  } catch (err) {
    return next(err);
  }
});`
        },
        verification:
          'Daftarkan `app.use("/api", posRouter)` dan `app.use(errorHandler)` (paling bawah!) di `server/src/index.ts`. Refresh `http://localhost:3000`—3 produk langsung muncul di layar React dan tombol Bayar sudah berfungsi!'
      },
      {
        id: 'p4-lab-3',
        title: 'Uji Serangan Manipulasi Harga & Qty Negatif lewat Terminal cURL',
        goal: 'Membuktikan langsung di laptop bahwa server Anda kebal terhadap kiriman harga palsu `unitPrice: 1` dari penyerang.',
        terminalCommand: `curl -i -X POST http://localhost:4000/api/orders -H "Content-Type: application/json" -d "{\\"items\\":[{\\"sku\\":\\"KOPI-01\\",\\"qty\\":2,\\"unitPrice\\":1}]}"`,
        verification:
          'Pastikan respons JSON mengembalikan `grandTotal: 99900` (bukan Rp2!) karena server menghitung dari harga resmi Rp45.000 × 2 + PPN 11%.'
      },
      {
        id: 'p4-lab-4',
        title: 'Commit Rute API & Error Handler Backend',
        goal: 'Menyimpan jembatan penuh frontend-backend pertama ke Git.',
        terminalCommand: `git add server/
git commit -m "feat(server): add POS REST endpoints, runtime validation, and centralized error handler"`,
        verification: 'Frontend `:3000` dan Backend `:4000` sudah berkomunikasi penuh ujung-ke-ujung.'
      }
    ],
    troubleshooting: [
      {
        errorSignature: 'req.body selalu bernilai undefined di dalam handler POST',
        cause: 'Middleware `app.use(express.json())` lupa dipasang atau diletakkan SETELAH pendaftaran `app.use("/api", posRouter)`.',
        fix: 'Urutan middleware Express menentukan segalanya: pastikan `app.use(express.json())` berada di atas semua rute, dan `app.use(errorHandler)` berada paling bawah setelah semua rute.'
      }
    ]
  },

  5: {
    title: 'Jalankan Migrasi Tabel PostgreSQL Nyata & Transaksi Checkout ACID di Laptop',
    subtitle:
      'Saatnya membuang array sementara `TEMP_CATALOG` dan menggantinya dengan tabel PostgreSQL sungguhan lengkap dengan constraint ketat dan penguncian baris `SELECT ... FOR UPDATE`.',
    projectFolderStatus: 'Tahap 05 · Skema Relasional PostgreSQL + Checkout ACID Anti Stok Minus',
    folderTree: `tokokarsa-pos/server/
├── db/
│   └── migrations/
│       └── 001_init_pos.sql  # Tabel products, orders, order_items + seed
└── src/
    ├── migrate.ts            # Eksekutor migrasi SQL ke Postgres lokal
    └── services/
        └── checkoutService.ts # Transaksi BEGIN + FOR UPDATE + COMMIT/ROLLBACK`,
    prerequisites: [
      'Kontainer PostgreSQL `tokokarsa-db` menyala di port 5432'
    ],
    steps: [
      {
        id: 'p5-lab-1',
        title: 'Tulis File Migrasi SQL Skema Relasional & Data Awal Produk',
        goal: 'Menciptakan tabel dengan tipe INTEGER untuk uang Rupiah, TIMESTAMPTZ, Foreign Key RESTRICT, dan CHECK (stock >= 0).',
        fileSnippet: {
          filePath: 'tokokarsa-pos/server/db/migrations/001_init_pos.sql',
          language: 'sql',
          code: `CREATE TABLE IF NOT EXISTS products (
  id BIGSERIAL PRIMARY KEY,
  sku VARCHAR(32) NOT NULL UNIQUE,
  name VARCHAR(160) NOT NULL,
  price INTEGER NOT NULL CHECK (price >= 0),
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id BIGSERIAL PRIMARY KEY,
  invoice_no VARCHAR(40) NOT NULL UNIQUE,
  total_amount INTEGER NOT NULL CHECK (total_amount >= 0),
  status VARCHAR(20) NOT NULL DEFAULT 'PAID',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  id BIGSERIAL PRIMARY KEY,
  order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  qty INTEGER NOT NULL CHECK (qty > 0),
  unit_price_at_sale INTEGER NOT NULL CHECK (unit_price_at_sale >= 0)
);

CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_order_items_product_id ON order_items (product_id);

INSERT INTO products (sku, name, price, stock) VALUES
  ('KOPI-01', 'Kopi Arabika Gayo 250g', 45000, 12),
  ('KOPI-02', 'Espresso Blend House', 38000, 8),
  ('SUSU-01', 'Susu Oat Barista 1L', 32000, 15)
ON CONFLICT (sku) DO NOTHING;`
        },
        verification: 'Perhatikan `ON CONFLICT (sku) DO NOTHING` membuat skrip migrasi ini aman dijalankan berulang kali (idempoten).'
      },
      {
        id: 'p5-lab-2',
        title: 'Jalankan Skrip Migrasi ke PostgreSQL Lokal Anda',
        goal: 'Mengeksekusi file SQL dari Node.js untuk membangun tabel nyata di dalam database lokal.',
        terminalCommand: `cd server
npx tsx src/migrate.ts`,
        fileSnippet: {
          filePath: 'tokokarsa-pos/server/src/migrate.ts',
          language: 'ts',
          code: `import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { Pool } from "pg";

async function run() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const sqlPath = path.resolve("db/migrations/001_init_pos.sql");
  const sql = fs.readFileSync(sqlPath, "utf8");
  await pool.query(sql);
  console.log("Migrasi 001_init_pos.sql berhasil diterapkan!");
  await pool.end();
}

run().catch((err) => {
  console.error("Migrasi gagal:", err);
  process.exit(1);
});`
        },
        verification:
          'Cek tabel nyata di dalam Postgres: pada Windows Native jalankan `& "C:\\Program Files\\PostgreSQL\\16\\bin\\psql.exe" "postgresql://tokokarsa:rahasia_lokal@localhost:5432/tokokarsa_dev" -c "SELECT sku, name, price, stock FROM products;"` (atau `docker exec -it tokokarsa-db psql -U tokokarsa -d tokokarsa_dev -c "SELECT sku, name, price, stock FROM products;"` pada Docker)!'
      },
      {
        id: 'p5-lab-3',
        title: 'Ganti Rute Produk & Checkout agar Memakai Transaksi ACID PostgreSQL',
        goal: 'Mengunci baris produk dengan `SELECT ... FOR UPDATE ORDER BY sku ASC`, menyimpan snapshot `unit_price_at_sale`, dan mengurangi stok secara atomik.',
        fileSnippet: {
          filePath: 'tokokarsa-pos/server/src/services/checkoutService.ts',
          language: 'ts',
          code: `import type { Pool } from "pg";
import { AppError } from "../errors/AppError";

export async function executePosCheckout(
  pool: Pool,
  rawItems: Array<{ sku: string; qty: number }>
) {
  const sorted = [...rawItems].sort((a, b) => a.sku.localeCompare(b.sku));
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const skus = sorted.map((i) => i.sku);
    const { rows } = await client.query<{ id: string; sku: string; name: string; price: number; stock: number }>(
      "SELECT id, sku, name, price, stock FROM products WHERE sku = ANY($1::text[]) AND is_active = TRUE ORDER BY sku ASC FOR UPDATE",
      [skus]
    );

    let subtotal = 0;
    for (const item of sorted) {
      const prod = rows.find((r) => r.sku === item.sku);
      if (!prod) throw new AppError(404, "NOT_FOUND", \`Produk \${item.sku} tidak ditemukan\`);
      if (prod.stock < item.qty) throw new AppError(409, "OUT_OF_STOCK", \`Stok \${prod.name} tersisa \${prod.stock}\`);
      subtotal += prod.price * item.qty;
    }

    const grandTotal = subtotal + Math.round(subtotal * 0.11);
    const invoiceNo = \`INV-\${Date.now()}\`;
    const orderRes = await client.query<{ id: string }>(
      "INSERT INTO orders (invoice_no, total_amount) VALUES ($1, $2) RETURNING id",
      [invoiceNo, grandTotal]
    );

    for (const item of sorted) {
      const prod = rows.find((r) => r.sku === item.sku)!;
      await client.query(
        "INSERT INTO order_items (order_id, product_id, qty, unit_price_at_sale) VALUES ($1, $2, $3, $4)",
        [orderRes.rows[0].id, prod.id, item.qty, prod.price]
      );
      await client.query("UPDATE products SET stock = stock - $1 WHERE id = $2", [item.qty, prod.id]);
    }

    await client.query("COMMIT");
    return { invoiceNo, grandTotal };
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}`
        },
        verification:
          'Hubungkan `GET /api/products` ke `pool.query("SELECT id, sku, name, price, stock FROM products WHERE is_active = TRUE ORDER BY id")` dan `POST /api/orders` ke `executePosCheckout`. Lakukan pembayaran di browser `:3000`, refresh halaman, dan saksikan angka stok benar-benar berkurang permanen di database!'
      },
      {
        id: 'p5-lab-4',
        title: 'Commit Skema PostgreSQL & Transaksi Checkout ACID',
        goal: 'Menyimpan jantung transaksi database toko ke Git.',
        terminalCommand: `cd ..
git add server/
git commit -m "feat(db): add PostgreSQL schema migration and ACID row-locked checkout"`,
        verification: 'Data stok bertahan permanen meskipun server Express maupun browser Anda matikan dan nyalakan kembali.'
      }
    ],
    troubleshooting: [
      {
        errorSignature: 'error: relation "products" does not exist',
        cause: 'Skrip `migrate.ts` belum dijalankan atau `DATABASE_URL` menunjuk ke nama database yang berbeda.',
        fix: 'Masuk ke folder `server` lalu jalankan `npx tsx src/migrate.ts`, dan pastikan nama database di ujung `DATABASE_URL` sama dengan database yang telah dibuat (`tokokarsa_dev`).'
      }
    ]
  },

  6: {
    title: 'Pasang Login bcrypt, Cookie Sesi HttpOnly & Middleware RBAC di Proyek Lokal',
    subtitle:
      'Kunci pintu API TokoKarsa di laptop Anda sehingga hanya kasir dan pemilik toko resmi yang sudah login yang dapat memproses transaksi atau mengubah stok.',
    projectFolderStatus: 'Tahap 06 · Autentikasi bcrypt + Cookie HttpOnly + Otorisasi RBAC',
    folderTree: `tokokarsa-pos/server/
├── db/migrations/
│   └── 002_auth_users.sql    # Tabel users & sessions
└── src/
    ├── middleware/
    │   └── auth.ts           # requireAuth & requireRole('OWNER' | 'CASHIER')
    └── routes/
        └── authRoutes.ts     # POST /api/auth/login & logout`,
    prerequisites: [
      'Tabel produk & transaksi Fase 05 sudah berjalan di PostgreSQL lokal'
    ],
    steps: [
      {
        id: 'p6-lab-1',
        title: 'Instal bcryptjs & cookie-parser serta Buat Tabel Users & Sessions',
        goal: 'Menyiapkan penyimpanan hash password adaptif dan sesi server-side yang bisa dicabut seketika.',
        terminalCommand: `cd server
npm install bcryptjs cookie-parser
npm install -D @types/bcryptjs @types/cookie-parser`,
        fileSnippet: {
          filePath: 'tokokarsa-pos/server/db/migrations/002_auth_users.sql',
          language: 'sql',
          code: `CREATE TABLE IF NOT EXISTS users (
  id BIGSERIAL PRIMARY KEY,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('CASHIER', 'WAREHOUSE', 'OWNER')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL
);`
        },
        verification: 'Jalankan migrasi `002_auth_users.sql` ke PostgreSQL lokal dan pasang `app.use(cookieParser())` di `server/src/index.ts`.'
      },
      {
        id: 'p6-lab-2',
        title: 'Buat Endpoint Login dengan bcrypt (Cost 12) & Cookie HttpOnly',
        goal: 'Menerbitkan cookie sesi yang tidak dapat dicuri oleh JavaScript (`HttpOnly`) serta menolak Account Enumeration.',
        fileSnippet: {
          filePath: 'tokokarsa-pos/server/src/routes/authRoutes.ts',
          language: 'ts',
          code: `import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { Router } from "express";
import { AppError } from "../errors/AppError";
import { pool } from "../index";

export const authRouter = Router();
const DUMMY_HASH = "$2a$12$CwTycUXWue0Thq9StjUM0uJ8p3b6V1S4o1/2wG7mP5vE9R1K6j0aG";

authRouter.post("/login", async (req, res, next) => {
  try {
    const email = String(req.body?.email ?? "").trim().toLowerCase();
    const password = String(req.body?.password ?? "");
    const { rows } = await pool.query(
      "SELECT id, email, password_hash, role, is_active FROM users WHERE email = $1",
      [email]
    );
    const user = rows[0];
    const ok = await bcrypt.compare(password, user?.password_hash ?? DUMMY_HASH);
    if (!user || !ok || !user.is_active) {
      throw new AppError(401, "INVALID_LOGIN", "Email atau kata sandi salah");
    }

    const rawToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
    await pool.query(
      "INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1, $2, NOW() + INTERVAL '8 hours')",
      [tokenHash, user.id]
    );

    res.cookie("pos_sid", rawToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 8 * 60 * 60 * 1000,
    });
    return res.status(200).json({ user: { id: user.id, email: user.email, role: user.role } });
  } catch (err) {
    return next(err);
  }
});`
        },
        verification:
          'Buat 1 akun uji dengan `bcrypt.hash("kasir12345", 12)`, uji login, lalu buka DevTools -> Application -> Cookies: pastikan kolom `HttpOnly` pada cookie `pos_sid` tercentang!'
      },
      {
        id: 'p6-lab-3',
        title: 'Pasang Middleware RBAC requireRole pada Endpoint Transaksi',
        goal: 'Membedakan penolakan 401 (belum login) dan 403 (peran tidak berhak) di tingkat server.',
        fileSnippet: {
          filePath: 'tokokarsa-pos/server/src/middleware/auth.ts',
          language: 'ts',
          code: `import crypto from "node:crypto";
import type { NextFunction, Request, Response } from "express";
import { AppError } from "../errors/AppError";
import { pool } from "../index";

export async function requireAuth(req: Request, _res: Response, next: NextFunction) {
  try {
    const raw = req.cookies?.pos_sid;
    if (!raw) throw new AppError(401, "UNAUTHENTICATED", "Silakan login terlebih dahulu");
    const tokenHash = crypto.createHash("sha256").update(String(raw)).digest("hex");
    const { rows } = await pool.query(
      \`SELECT u.id, u.role FROM sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = $1 AND s.expires_at > NOW() AND u.is_active = TRUE\`,
      [tokenHash]
    );
    if (!rows[0]) throw new AppError(401, "SESSION_EXPIRED", "Sesi berakhir, silakan login kembali");
    res.locals.user = rows[0];
    return next();
  } catch (err) {
    return next(err);
  }
}

export const requireRole = (...roles: string[]) => (_req: Request, res: Response, next: NextFunction) => {
  if (!roles.includes(res.locals.user?.role)) {
    return next(new AppError(403, "FORBIDDEN", "Peran Anda tidak diizinkan mengakses fitur ini"));
  }
  return next();
};`
        },
        verification:
          'Pasang `requireAuth, requireRole("CASHIER", "OWNER")` di `POST /api/orders`. Uji panggil `curl -i -X POST http://localhost:4000/api/orders` tanpa cookie—server harus langsung menolak dengan `401 Unauthorized`!'
      },
      {
        id: 'p6-lab-4',
        title: 'Commit Sistem Autentikasi & RBAC',
        goal: 'Menyimpan lapisan keamanan aplikasi ke Git.',
        terminalCommand: `cd ..
git add server/ client/
git commit -m "feat(auth): add bcrypt session auth, HttpOnly cookie, and RBAC middleware"`,
        verification: 'Ketik `document.cookie` di Console browser—nilai `pos_sid` tidak muncul karena terlindungi oleh `HttpOnly`.'
      }
    ],
    troubleshooting: [
      {
        errorSignature: 'Login sukses 200 OK tetapi request berikutnya tetap ditolak 401 (Cookie tidak ikut terkirim)',
        cause: '`fetch()` di frontend lupa menyertakan `credentials: "include"` atau CORS Express lupa `credentials: true`.',
        fix: 'Pastikan `credentials: "include"` ada di `client/src/api/http.ts` (atau gunakan Vite proxy `/api` sehingga satu origin).'
      }
    ]
  },

  7: {
    title: 'Upgrade Proyek Lokal dengan Zod, TanStack Query & Endpoint Webhook QRIS HMAC',
    subtitle:
      'Modernisasi kode lokal Anda memakai perkakas industri sesungguhnya: validasi skema Zod di backend, cache otomatis TanStack Query di React, dan simulasi Webhook QRIS bertanda tangan kriptografi.',
    projectFolderStatus: 'Tahap 07 · Zod + TanStack Query + Webhook Pembayaran QRIS Terverifikasi HMAC',
    folderTree: `tokokarsa-pos/
├── server/src/
│   ├── schemas/orderSchema.ts # Skema Zod + z.infer
│   └── routes/webhookRoutes.ts # POST /api/webhooks/qris (HMAC + Idempoten)
└── client/src/
    ├── main.tsx               # QueryClientProvider
    └── App.tsx                # useQuery(['products']) + useMutation`,
    prerequisites: [
      'Backend Express + PostgreSQL + Auth dari Fase 05–06 berjalan normal'
    ],
    steps: [
      {
        id: 'p7-lab-1',
        title: 'Pasang Zod di server/ & Ganti Validasi Manual pada Checkout',
        goal: 'Menghapus blok if-else panjang dan memastikan properti penyusup otomatis dibuang oleh Zod.',
        terminalCommand: `cd server
npm install zod`,
        fileSnippet: {
          filePath: 'tokokarsa-pos/server/src/schemas/orderSchema.ts',
          language: 'ts',
          code: `import { z } from "zod";

export const CheckoutBodySchema = z.object({
  paymentMethod: z.enum(["CASH", "QRIS", "DEBIT"]),
  items: z
    .array(
      z.object({
        sku: z.string().trim().min(2).max(32),
        qty: z.number().int().min(1).max(500),
      })
    )
    .min(1, "Keranjang tidak boleh kosong"),
});

export type CheckoutBody = z.infer<typeof CheckoutBodySchema>;`
        },
        verification: 'Gunakan `CheckoutBodySchema.safeParse(req.body)` di rute `/orders` dan balas `400` beserta `parsed.error.flatten().fieldErrors` bila tidak valid.'
      },
      {
        id: 'p7-lab-2',
        title: 'Pasang TanStack Query di client/ untuk Sinkronisasi Stok Otomatis',
        goal: 'Mengganti `useEffect` fetch katalog dengan `useQuery` dan menyegarkan sisa stok otomatis lewat `invalidateQueries` saat checkout sukses.',
        terminalCommand: `cd ../client
npm install @tanstack/react-query`,
        fileSnippet: {
          filePath: 'tokokarsa-pos/client/src/main.tsx',
          language: 'tsx',
          code: `import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "./App";
import "./index.css";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>
);`
        },
        verification: 'Gunakan `useQuery({ queryKey: ["products"], queryFn: ... })` dan panggil `queryClient.invalidateQueries({ queryKey: ["products"] })` pada `onSuccess` mutasi bayar.'
      },
      {
        id: 'p7-lab-3',
        title: 'Tambahkan Endpoint Webhook QRIS dengan Verifikasi HMAC-SHA256 & Uji via Terminal',
        goal: 'Menambahkan `WEBHOOK_SECRET` di `server/.env` dan membuktikan webhook palsu tertolak 401 sedangkan webhook bertanda tangan sah diterima 200.',
        terminalCommand: `node -e "const c=require('crypto'); const body=JSON.stringify({invoiceNo:'INV-1',status:'PAID'}); const sig=c.createHmac('sha256','rahasia_webhook_lokal').update(body).digest('hex'); console.log('Body:',body,'\\nX-Signature:',sig);"`,
        verification:
          'Kirim `curl -i -X POST http://localhost:4000/api/webhooks/qris` dengan header `X-Signature` hasil perintah di atas (harus `200 OK`), lalu ubah 1 huruf signature-nya dan kirim ulang (harus ditolak `401 Unauthorized`)!'
      },
      {
        id: 'p7-lab-4',
        title: 'Commit Integrasi Zod, TanStack Query & Webhook',
        goal: 'Menyimpan pembaruan ekosistem modern ke Git.',
        terminalCommand: `cd ..
git add .
git commit -m "feat: integrate Zod validation, TanStack Query cache, and HMAC QRIS webhook"`,
        verification: 'Baik `client/` maupun `server/` lulus `npx tsc --noEmit` tanpa error.'
      }
    ],
    troubleshooting: [
      {
        errorSignature: 'Tanda tangan HMAC selalu tidak cocok padahal WEBHOOK_SECRET sudah sama',
        cause: 'Menghitung HMAC dari `JSON.stringify(req.body)` yang urutannya sudah diubah parser, bukan dari byte `rawBody` asli.',
        fix: 'Simpan buffer asli lewat opsi `express.json({ verify: (req, _res, buf) => { (req as any).rawBody = buf; } })` lalu hitung HMAC atas `rawBody` tersebut.'
      }
    ]
  },

  8: {
    title: 'Tulis Unit Test Vitest, Bungkus Dockerfile, Pasang CI GitHub & Deploy ke Internet',
    subtitle:
      'Inilah momen mengubah proyek di laptop Anda menjadi aplikasi produksi nyata yang teruji otomatis, terbungkus kontainer Docker, dan bisa diakses lewat URL HTTPS publik!',
    projectFolderStatus: 'Tahap 08 · Suite Tes Otomatis + Multi-Stage Dockerfile + GitHub Actions CI + Live Deploy',
    folderTree: `tokokarsa-pos/
├── .dockerignore
├── Dockerfile                # Multi-stage build (client dist + server runtime)
├── .github/
│   └── workflows/
│       └── ci.yml            # Otomasi typecheck, unit test & build di tiap push
└── server/
    └── tests/
        └── checkoutMath.test.ts`,
    prerequisites: [
      'Akun GitHub gratis untuk repositori & GitHub Actions',
      'Opsional untuk live deploy: akun gratis Neon/Supabase (Managed Postgres) + Railway/Render/Fly.io (Node/Docker hosting)'
    ],
    steps: [
      {
        id: 'p8-lab-1',
        title: 'Pasang Vitest & Tulis Unit Test Aturan Bisnis Kasir',
        goal: 'Memastikan perhitungan subtotal, pajak PPN 11%, dan penolakan stok kurang terkunci oleh tes otomatis.',
        terminalCommand: `cd client
npm install -D vitest
npx vitest run`,
        fileSnippet: {
          filePath: 'tokokarsa-pos/client/src/utils/cartMath.test.ts',
          language: 'ts',
          code: `import { describe, expect, it } from "vitest";
import { addProductToCart, calculateCartSummary } from "./cartMath";

describe("Mesin Hitung Keranjang TokoKarsa", () => {
  const kopi = { id: 1, sku: "KOPI-01", name: "Arabika", price: 45000, stock: 2 };

  it("menghitung subtotal dan PPN 11% bulat dengan akurat", () => {
    const cart = addProductToCart([], kopi);
    expect(calculateCartSummary(cart)).toEqual({
      subtotal: 45000,
      taxAmount: 4950,
      grandTotal: 49950,
    });
  });

  it("membatasi kuantitas agar tidak pernah melebihi stok tersedia", () => {
    let cart = addProductToCart([], kopi);
    cart = addProductToCart(cart, kopi);
    cart = addProductToCart(cart, kopi); // klik ke-3 padahal stok cuma 2
    expect(cart[0].qty).toBe(2);
  });
});`
        },
        verification: 'Terminal mencetak `2 passed (2)` berwarna hijau dalam waktu kurang dari 1 detik.'
      },
      {
        id: 'p8-lab-2',
        title: 'Buat Multi-Stage Dockerfile & .dockerignore untuk Rilis Produksi',
        goal: 'Membuat server Express menyajikan hasil build statis `client/dist` sekaligus `/api` dalam satu image kontainer ramping non-root.',
        fileSnippet: {
          filePath: 'tokokarsa-pos/Dockerfile',
          language: 'dockerfile',
          code: `FROM node:22-alpine AS client-build
WORKDIR /app/client
COPY client/package*.json ./
RUN npm ci
COPY client/ ./
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app/server
ENV NODE_ENV=production
COPY server/package*.json ./
RUN npm ci
COPY server/ ./
COPY --from=client-build /app/client/dist ./public
USER node
EXPOSE 4000
CMD ["npx", "tsx", "src/index.ts"]`
        },
        verification:
          'Buat `.dockerignore` berisi `node_modules`, `.env`, `.git`, `dist`. Tambahkan `express.static(path.resolve("public"))` di `server/src/index.ts`, lalu uji `docker build -t tokokarsa-pos .` di laptop Anda!'
      },
      {
        id: 'p8-lab-3',
        title: 'Pasang Pipa Otomasi CI GitHub Actions (.github/workflows/ci.yml)',
        goal: 'Menjalankan pemeriksaan tipe TypeScript, unit test, dan build secara otomatis setiap kali Anda melakukan `git push` ke GitHub.',
        fileSnippet: {
          filePath: 'tokokarsa-pos/.github/workflows/ci.yml',
          language: 'yaml',
          code: `name: TokoKarsa CI
on:
  push:
    branches: [main]
  pull_request:

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - name: Verify Client Typecheck, Test & Build
        working-directory: client
        run: |
          npm ci
          npx tsc --noEmit
          npx vitest run
          npm run build
      - name: Verify Server Typecheck
        working-directory: server
        run: |
          npm ci
          npx tsc --noEmit`
        },
        verification: 'Push repositori ke GitHub dan buka tab **Actions**—pastikan muncul centang hijau pada workflow `TokoKarsa CI`!'
      },
      {
        id: 'p8-lab-4',
        title: 'Deploy ke Cloud + Managed PostgreSQL & Verifikasi Health Check Publik',
        goal: 'Menghubungkan repositori GitHub Anda ke layanan PaaS (Railway / Render / Fly.io) dan database Managed PostgreSQL (Neon / Supabase).',
        terminalCommand: `curl -i https://NAMA-APP-ANDA.up.railway.app/api/health`,
        verification:
          'Set variabel `DATABASE_URL` (dengan `?sslmode=require`), `NODE_ENV=production`, dan `CLIENT_ORIGIN` di dashboard Secrets hosting Anda, jalankan migrasi SQL, lalu pastikan `/api/health` publik menjawab `200 OK {"status":"ok","db":"connected"}`!'
      }
    ],
    troubleshooting: [
      {
        errorSignature: 'Error koneksi PostgreSQL di cloud: SSL/TLS required',
        cause: 'Managed PostgreSQL modern (Neon, Supabase, RDS) mewajibkan koneksi terenkripsi SSL, sedangkan driver `pg` secara default mematikan SSL.',
        fix: 'Pastikan ujung `DATABASE_URL` produksi memakai `?sslmode=require` atau tambahkan opsi `ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false` pada konfigurasi `new Pool(...)`.'
      }
    ]
  },

  9: {
    title: 'Tulis ARCHITECTURE_SPEC.md & Bangun 1 Fitur Baru End-to-End dengan Kendali AI',
    subtitle:
      'Ujian kelulusan sejati di laptop Anda: gunakan seluruh fondasi Fase 00–08 untuk memimpin asisten AI membangun fitur baru "Laporan Omzet Harian Owner" tanpa merusak satu pun kode lama.',
    projectFolderStatus: 'Tahap 09 · Spec-First Engineering & Audit Produksi 7-Titik di Proyek Nyata',
    folderTree: `tokokarsa-pos/
├── ARCHITECTURE_SPEC.md      # Konstitusi arsitektur pengarah AI di repo Anda
├── server/src/routes/
│   └── reportRoutes.ts       # GET /api/reports/daily (RBAC OWNER + CTE SQL)
└── client/src/components/
    └── DailyReportCard.tsx   # Ringkasan omzet harian via TanStack Query`,
    prerequisites: [
      'Repositori `tokokarsa-pos` bersih (`git status` working tree clean) dan unit test hijau'
    ],
    steps: [
      {
        id: 'p9-lab-1',
        title: 'Tulis Konstitusi Proyek ARCHITECTURE_SPEC.md di Akar Repositori',
        goal: 'Memberikan pagar arsitektur tertulis agar setiap asisten AI di IDE Anda patuh pada standar database, keamanan, dan struktur folder Anda.',
        fileSnippet: {
          filePath: 'tokokarsa-pos/ARCHITECTURE_SPEC.md',
          language: 'markdown',
          code: `# Konstitusi Arsitektur TokoKarsa POS

1. **Stack & Tipe:** TypeScript strict (dilarang \`any\`), React + TanStack Query di \`client/\`, Express + \`pg\` + Zod di \`server/\`.
2. **Aturan Uang & Waktu:** Semua nominal Rupiah wajib \`INTEGER\` (bukan float). Semua kolom waktu wajib \`TIMESTAMPTZ\`.
3. **Keamanan & SQL:** Wajib Parameterized Query (\`$1, $2\`), dilarang interpolasi string SQL. Harga selalu dihitung di server.
4. **Transaksi & Pool:** Operasi multi-langkah wajib \`pool.connect()\` -> \`BEGIN\` -> \`FOR UPDATE\` -> \`COMMIT/ROLLBACK\` -> \`finally { client.release() }\`.
5. **Otorisasi:** Setiap endpoint baru wajib memasang \`requireAuth\` dan \`requireRole(...)\`.`
        },
        verification: 'Simpan `ARCHITECTURE_SPEC.md` di akar proyek agar otomatis terbaca oleh AI coding assistant di IDE Anda.'
      },
      {
        id: 'p9-lab-2',
        title: 'Buat Branch Fitur Terisolasi Sebelum Memberi Prompt ke AI',
        goal: 'Memasang sabuk pengaman Git sehingga Anda bisa membatalkan eksperimen dalam 1 detik bila hasil AI melenceng.',
        terminalCommand: `git checkout -b feat/owner-daily-report`,
        verification: '`git branch` menunjukkan tanda bintang pada `* feat/owner-daily-report`.'
      },
      {
        id: 'p9-lab-3',
        title: 'Bangun Vertical Slice "Laporan Omzet Harian Owner" & Audit dengan git diff',
        goal: 'Membuat endpoint `GET /api/reports/daily` (khusus peran `OWNER`) yang menjumlahkan `COALESCE(SUM(total_amount), 0)` hari ini, lalu menampilkannya di UI.',
        terminalCommand: `git diff
cd client
npx tsc --noEmit
npx vitest run
cd ../server
npx tsc --noEmit`,
        verification:
          'Periksa `git diff` dengan 7-Point Audit Checklist: (1) pakai `$1` parameterized query? (2) terpasang `requireRole("OWNER")`? (3) tidak memakai `WHERE DATE(created_at)` yang mematikan index, melainkan rentang `>=` dan `<`? (4) semua tes tetap hijau?'
      },
      {
        id: 'p9-lab-4',
        title: 'Merge Fitur Terverifikasi ke Branch main & Rilis Pembaruan!',
        goal: 'Menyelesaikan siklus hidup rekayasa perangkat lunak profesional ujung-ke-ujung.',
        terminalCommand: `git add .
git commit -m "feat(reports): add RBAC-protected daily revenue summary for store owner"
git checkout main
git merge feat/owner-daily-report`,
        verification:
          'Selamat! Anda telah merakit, mengamankan, menguji, mengontainerisasi, dan mengembangkan aplikasi web full-stack PostgreSQL dari folder kosong di laptop Anda sendiri!'
      }
    ],
    troubleshooting: [
      {
        errorSignature: 'Query SUM(total_amount) mengembalikan null saat belum ada penjualan hari ini',
        cause: 'Di SQL standar, `SUM()` pada 0 baris menghasilkan `NULL` (bukan `0`), yang sering membuat UI menampilkan `RpNaN`.',
        fix: 'Selalu bungkus agregasi uang dengan `COALESCE(SUM(total_amount), 0)::int AS revenue` agar selalu mengembalikan bilangan bulat `0` ketika toko baru buka.'
      }
    ]
  }
};
