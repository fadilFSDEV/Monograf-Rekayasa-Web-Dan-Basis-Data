import type { HandsOnLab, PhaseId } from '../types';

export const HANDS_ON_LABS: Record<PhaseId, HandsOnLab> = {
  // ============================================================================
  // FASE 00 — INISIALISASI WORKSPACE LOKAL (POSTGRES :5432 + EXPRESS :4000 + VITE :3000)
  // ============================================================================
  0: {
    title: 'Rakit Proyek tokokarsa-pos dari Folder Kosong & Sambungkan 3 Proses Lokal',
    subtitle:
      'Ikuti langkah demi langkah dari nol di laptop Anda (VS Code / IntelliJ + PowerShell). Setiap file dan setiap kotak terminal sudah dipisah rapi—tidak ada langkah yang disembunyikan.',
    projectFolderStatus:
      'Tahap 00 · Inisialisasi Workspace Lokal (Vite :3000 ↔ Express :4000 ↔ PostgreSQL :5432)',
    folderTree: `tokokarsa-pos/
├── .gitignore
├── docker-compose.yml        # (Opsional jika memilih Jalur B Docker)
├── server/                   # Backend Node.js + Express (:4000)
│   ├── .env                  # DATABASE_URL & rahasia server lokal
│   ├── package.json          # Skrip dev, db:migrate, db:seed, typecheck
│   ├── tsconfig.json         # Aturan ketat TypeScript backend
│   └── src/
│       ├── db.ts             # Kolam koneksi PostgreSQL (pg.Pool)
│       └── index.ts          # Server Express + CORS + GET /api/health
└── client/                   # Frontend React + Vite + TypeScript (:3000)
    ├── package.json
    ├── vite.config.ts        # Port 3000 + Dev Proxy /api -> localhost:4000
    └── src/
        └── App.tsx           # Layar cek koneksi 3-proses pertama`,
    prerequisites: [
      'Node.js v20 atau v22+ sudah terpasang (cek di terminal dengan `node -v`)',
      'Git untuk Windows terpasang (cek dengan `git --version`)',
      'Editor kode VS Code (buka terminal dengan `Ctrl + \\``) atau IntelliJ / WebStorm (`Alt + F12`)',
    ],
    steps: [
      {
        id: 'p0-lab-1',
        title:
          'Buat Folder Induk, Cabang Git "main" & Siapkan Gudang PostgreSQL 16 (User tokokarsa + DB tokokarsa_dev)',
        goal: 'Membuat folder induk proyek dengan cabang Git bernama "main", menyalakan mesin PostgreSQL 16 di port 5432, serta membuat akun khusus aplikasi (tokokarsa) dan ruang database (tokokarsa_dev).',
        whyArchitecturally:
          'Paket "pg" di Node.js nanti hanyalah kabel telepon (driver), bukan mesin gudangnya. Selain itu, prinsip keamanan Least Privilege mewajibkan aplikasi memakai akun khusus "tokokarsa" (bukan akun superuser "postgres") dan mengunci cabang Git ke nama "main" sejak awal agar sinkron dengan GitHub & CI/CD di Fase 08.',
        terminalBlocks: [
          {
            label: 'Blok 1 (PowerShell) — Buat Folder Proyek & Aktifkan Git Cabang "main"',
            shellType: 'powershell',
            command: `mkdir tokokarsa-pos
cd tokokarsa-pos
git init -b main
git branch -M main`,
            breakdowns: [
              {
                command: 'mkdir tokokarsa-pos  →  cd tokokarsa-pos',
                meaning:
                  'Membuat folder induk baru bernama tokokarsa-pos lalu masuk ke dalamnya.',
              },
              {
                command: 'git init -b main  →  git branch -M main',
                meaning:
                  'Mengaktifkan pencatat sejarah kode (.git) dan memastikan nama cabang utamanya "main" (bukan "master").',
              },
            ],
          },
          {
            label:
              'Blok 2 (PowerShell) — Pasang PostgreSQL 16 Windows & Pastikan Port 5432 Menyala',
            shellType: 'powershell',
            command: `winget install -e --id PostgreSQL.PostgreSQL.16
Get-Service *postgres*
Test-NetConnection -ComputerName localhost -Port 5432`,
            warningNote:
              'Jika Anda sudah pernah menginstal PostgreSQL 16 sebelumnya, lewati baris winget install dan cukup jalankan 2 baris pengecekan di bawahnya.',
            breakdowns: [
              {
                command: 'winget install -e --id PostgreSQL.PostgreSQL.16',
                meaning:
                  'Memasang mesin resmi PostgreSQL 16 asli Windows yang ringan di RAM tanpa perlu Docker Desktop.',
              },
              {
                command: 'Get-Service *postgres*  &  Test-NetConnection ... -Port 5432',
                meaning:
                  'Memastikan servis postgresql-x64-16 berstatus Running dan TcpTestSucceeded bernilai True.',
              },
            ],
          },
          {
            label: 'Blok 3 (PowerShell) — Masuk ke Ruang Kendali Admin PostgreSQL (psql.exe)',
            shellType: 'powershell',
            command: `& "C:\\Program Files\\PostgreSQL\\16\\bin\\psql.exe" -U postgres -h localhost -p 5432`,
            warningNote:
              'Saat diminta "Password for user postgres:", ketik password yang Anda masukkan saat setup PostgreSQL lalu tekan Enter. Layar memang sengaja TIDAK menampilkan huruf atau bintang saat mengetik password! Jika winget selesai diam-diam dan Anda tidak tahu password postgres: (1) coba password kosong / "postgres", atau (2) buka Notepad sebagai Administrator untuk mengedit C:\\Program Files\\PostgreSQL\\16\\data\\pg_hba.conf, ubah sementara kolom method baris 127.0.0.1/32 dan ::1 dari scram-sha-256 menjadi trust, jalankan Restart-Service postgresql-x64-16, masuk psql lalu jalankan ALTER USER postgres WITH PASSWORD \'postgres_lokal\'; — setelah selesai wajib kembalikan ke scram-sha-256 dan restart servis lagi! Tunggu kursor berubah menjadi postgres=# sebelum lanjut ke Blok 4.',
          },
          {
            label:
              'Blok 4 (Ketik di Dalam Prompt postgres=#) — Buat User "tokokarsa" & Database "tokokarsa_dev"',
            shellType: 'psql-interactive',
            command: `CREATE USER tokokarsa WITH PASSWORD 'rahasia_lokal';
CREATE DATABASE tokokarsa_dev OWNER tokokarsa;
\\q`,
            warningNote:
              'Jangan lupa titik koma (;) di akhir baris SQL! Perintah \\q di baris ketiga akan membawa Anda keluar kembali ke PowerShell biasa (PS C:\\...>).',
            breakdowns: [
              {
                command: "CREATE USER tokokarsa WITH PASSWORD 'rahasia_lokal';",
                meaning: 'Membuat akun terbatas khusus untuk backend aplikasi TokoKarsa.',
              },
              {
                command: 'CREATE DATABASE tokokarsa_dev OWNER tokokarsa;',
                meaning:
                  'Membuat ruang database kosong bernama tokokarsa_dev yang dimiliki oleh akun tokokarsa.',
              },
              {
                command: '\\q',
                meaning: 'Keluar dari ruang interaktif psql kembali ke terminal PowerShell.',
              },
            ],
          },
          {
            label: 'Blok 5 (PowerShell) — Uji Kalimat Kunci DATABASE_URL Langsung',
            shellType: 'powershell',
            command: `& "C:\\Program Files\\PostgreSQL\\16\\bin\\psql.exe" "postgresql://tokokarsa:rahasia_lokal@localhost:5432/tokokarsa_dev" -c "SELECT current_user, current_database();"`,
            breakdowns: [
              {
                command: 'psql.exe "postgresql://..." -c "SELECT current_user, current_database();"',
                meaning:
                  'Menguji kalimat DATABASE_URL secara langsung, mencetak bukti user tokokarsa & database tokokarsa_dev, lalu otomatis kembali ke PowerShell.',
              },
            ],
          },
        ],
        alternativeTrack: {
          primaryLabel: 'Jalur A: Windows Native via winget (Direkomendasikan · Hemat RAM)',
          secondaryLabel: 'Jalur B: Docker Compose (Khusus Pengguna Docker Desktop)',
          secondaryFileSnippets: [
            {
              filePath: 'tokokarsa-pos/docker-compose.yml',
              language: 'yaml',
              actionLabel: 'BUAT FILE BARU',
              instruction:
                'Simpan file ini di akar folder tokokarsa-pos/ hanya jika Anda memilih Jalur B (Docker Desktop).',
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
  pgdata:`,
            },
          ],
          secondaryTerminalBlocks: [
            {
              label: 'Blok 1 (PowerShell) — Buat Folder Proyek & Nyalakan Kontainer Postgres 16',
              shellType: 'powershell',
              command: `mkdir tokokarsa-pos
cd tokokarsa-pos
git init -b main
git branch -M main
docker compose up -d
docker ps`,
            },
            {
              label: 'Blok 2 (PowerShell) — Verifikasi User & Database di Dalam Kontainer Docker',
              shellType: 'powershell',
              command: `docker exec -it tokokarsa-db psql -U tokokarsa -d tokokarsa_dev -c "SELECT current_user, current_database();"`,
              breakdowns: [
                {
                  command: 'docker exec -it tokokarsa-db psql ...',
                  meaning:
                    'Menjalankan psql langsung di dalam kontainer tokokarsa-db untuk membuktikan user tokokarsa & database tokokarsa_dev aktif (tanpa perlu install psql.exe di Windows).',
                },
              ],
            },
          ],
        },
        practicalTips: [
          'Jika muncul pesan "role tokokarsa already exists", artinya akun tersebut sudah pernah Anda buat sebelumnya—itu aman dan tidak perlu dibuat ulang.',
        ],
        verification:
          'Blok 5 mencetak tabel kecil bertuliskan `current_user: tokokarsa` dan `current_database: tokokarsa_dev` tanpa pesan error autentikasi.',
      },
      {
        id: 'p0-lab-2',
        title:
          'Pasang Pengaman .gitignore & Siapkan Fondasi Folder server/ (package.json, tsconfig.json, .env)',
        goal: 'Membuat daftar larangan Git (.gitignore) di akar proyek, lalu menyiapkan folder backend server/ lengkap dengan skrip npm, aturan TypeScript, dan file konfigurasi rahasia .env.',
        whyArchitecturally:
          'Menyiapkan tsconfig.json dan skrip "dev" / "db:migrate" / "typecheck" sejak awal memastikan backend Express bisa dijalankan live-reload dengan tsx watch sekaligus lolos pemeriksaan tipe ketat npm run typecheck di setiap fase berikutnya.',
        terminalBlocks: [
          {
            label:
              'Blok 1 (PowerShell di dalam folder tokokarsa-pos) — Buat Folder server/',
            shellType: 'powershell',
            command: `mkdir server`,
          },
          {
            label:
              'Blok 2 (PowerShell) — Jalankan SETELAH Anda Menyimpan Keempat File di Bawah Ini!',
            shellType: 'powershell',
            command: `cd server
npm install`,
            warningNote:
              'Simpan dulu file .gitignore, server/package.json, server/tsconfig.json, dan server/.env di editor kode Anda, BARU jalankan perintah cd server dan npm install ini agar semua paket terpasang rapi sesuai daftar resmi!',
            breakdowns: [
              {
                command: 'cd server  →  npm install',
                meaning:
                  'Membaca daftar paket di server/package.json (Express 5, pg, cors, dotenv, TypeScript, tsx) lalu mengunduhnya ke server/node_modules/.',
              },
            ],
          },
        ],
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/.gitignore',
            language: 'gitignore',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Klik kanan folder induk tokokarsa-pos di panel kiri editor -> New File -> beri nama persis .gitignore (diawali titik).',
            code: `node_modules/
dist/
.env
*.local`,
          },
          {
            filePath: 'tokokarsa-pos/server/package.json',
            language: 'json',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Buat file baru (atau timpa seluruh isinya jika sudah ada dari npm init) di tokokarsa-pos/server/package.json.',
            code: `{
  "name": "tokokarsa-server",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "db:migrate": "tsx src/migrate.ts",
    "db:seed": "tsx src/seed.ts",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "cors": "^2.8.5",
    "dotenv": "^16.5.0",
    "express": "^5.1.0",
    "pg": "^8.16.0"
  },
  "devDependencies": {
    "@types/cors": "^2.8.18",
    "@types/express": "^5.0.2",
    "@types/node": "^22.15.0",
    "@types/pg": "^8.15.2",
    "esbuild": "^0.25.0",
    "tsx": "^4.19.4",
    "typescript": "^5.8.3"
  }
}`,
          },
          {
            filePath: 'tokokarsa-pos/server/tsconfig.json',
            language: 'json',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file konfigurasi kompiler TypeScript ini di dalam folder tokokarsa-pos/server/.',
            code: `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "types": ["node"]
  },
  "include": ["src/**/*.ts"]
}`,
          },
          {
            filePath: 'tokokarsa-pos/server/.env',
            language: 'ini',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'PENTING: Buat file ini langsung dari panel kiri editor kode (klik kanan folder server -> New File -> ketik .env). JANGAN lewat Klik Kanan -> New Text Document di Windows Explorer agar namanya tidak berubah menjadi .env.txt!',
            code: `PORT=4000
CLIENT_ORIGIN=http://localhost:3000
DATABASE_URL=postgresql://tokokarsa:rahasia_lokal@localhost:5432/tokokarsa_dev
WEBHOOK_SECRET=whsec_tokokarsa_lokal_2026`,
          },
        ],
        practicalTips: [
          'Jika di Langkah sebelumnya Anda memakai password berbeda untuk user tokokarsa, sesuaikan kata rahasia_lokal pada baris DATABASE_URL di server/.env.',
        ],
        verification:
          'Perintah `npm install` di dalam `tokokarsa-pos/server` selesai dengan `added ... packages` dan folder `server/node_modules` terbentuk.',
      },
      {
        id: 'p0-lab-3',
        title:
          'Buat Modul Koneksi Database (src/db.ts) & Nyalakan Server Express Pertama (src/index.ts)',
        goal: 'Membuat folder server/src/, memisahkan kolam koneksi PostgreSQL ke modul db.ts, lalu menyalakan server Express di port 4000 dengan endpoint pemeriksa kesehatan GET /api/health.',
        whyArchitecturally:
          'Memisahkan objek pool ke dalam server/src/db.ts membuat file rute dan layanan transaksi di fase-fase berikutnya bisa mengimpor koneksi database secara bersih tanpa impor melingkar (circular import).',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/server/src/db.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat subfolder bernama src di dalam server/, lalu buat file db.ts dengan isi lengkap berikut.',
            code: `import 'dotenv/config';
import { Pool } from 'pg';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL belum diatur di dalam file server/.env!');
}

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});`,
          },
          {
            filePath: 'tokokarsa-pos/server/src/index.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat titik masuk utama server Express di tokokarsa-pos/server/src/index.ts.',
            code: `import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { pool } from './db';

const app = express();
const PORT = Number(process.env.PORT ?? 4000);
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN ?? 'http://localhost:3000';

app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(express.json());

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({
      status: 'ok',
      service: 'tokokarsa-api',
      database: 'connected',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown database error';
    res.status(503).json({
      status: 'error',
      database: 'disconnected',
      detail: message,
    });
  }
});

app.listen(PORT, () => {
  console.log(\`[SERVER] Express siap di http://localhost:\${PORT}\`);
});`,
          },
        ],
        terminalBlocks: [
          {
            label:
              'Blok 1 (Tab Terminal 1 — Posisi di tokokarsa-pos/server) — Cek Tipe & Nyalakan Server',
            shellType: 'powershell',
            command: `npm run typecheck
npm run dev`,
            warningNote:
              'Setelah muncul tulisan "[SERVER] Express siap di http://localhost:4000", BIARKAN Tab Terminal 1 ini tetap menyala! Klik ikon "+" di pojok kanan atas panel terminal IDE untuk membuka Tab Terminal 2 baru.',
          },
          {
            label: 'Blok 2 (Tab Terminal 2 Baru) — Tes Endpoint /api/health memakai curl.exe',
            shellType: 'powershell',
            command: `curl.exe -i http://localhost:4000/api/health`,
            breakdowns: [
              {
                command: 'curl.exe -i http://localhost:4000/api/health',
                meaning:
                  'Memanggil endpoint kesehatan Express memakai curl.exe asli Windows (-i menampilkan kode HTTP 200 OK beserta isi JSON).',
              },
            ],
          },
        ],
        verification:
          'Tab Terminal 2 menampilkan `HTTP/1.1 200 OK` beserta JSON `{"status":"ok","service":"tokokarsa-api","database":"connected"}`.',
      },
      {
        id: 'p0-lab-4',
        title:
          'Rakit Frontend client/ (React + Vite + TypeScript) & Sambungkan Port 3000 ke Port 4000',
        goal: 'Membuat ruang kerja frontend client/, mengatur vite.config.ts agar berjalan di port 3000 dengan proxy /api ke port 4000, dan merender layar pemantau koneksi 3-proses di browser.',
        whyArchitecturally:
          'Dengan mengarahkan "/api" lewat Vite Proxy di vite.config.ts, kode React cukup memanggil fetch("/api/health") seolah berada di satu rumah yang sama—bebas dari blokir CORS maupun masalah pengiriman Cookie sesi lintas port.',
        terminalBlocks: [
          {
            label:
              'Blok 1 (Tab Terminal 2 — Pastikan berada di folder induk tokokarsa-pos) — Buat Proyek client/',
            shellType: 'powershell',
            command: `npm create vite@latest client -- --template react-ts
cd client
npm install`,
            warningNote:
              'Jika saat menjalankan npm create vite muncul pertanyaan interaktif "Install with npm and start now?", pilih "No" dulu supaya kita bisa menimpa vite.config.ts dan App.tsx di bawah ini. (Kalau sudah terlanjur pilih Yes dan Vite menyala di port 5173, tekan Ctrl + C sekali di tab tersebut untuk mematikannya sebentar).',
          },
          {
            label:
              'Blok 2 (Tab Terminal 2 di tokokarsa-pos/client) — Jalankan SETELAH Menyimpan 3 File di Bawah!',
            shellType: 'powershell',
            command: `npm run typecheck
npm run dev`,
            warningNote:
              'Biarkan Tab Terminal 2 ini tetap menyala menjaga frontend Vite di http://localhost:3000!',
          },
        ],
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/client/package.json',
            language: 'json',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'PENTING: tsconfig.json bawaan Vite berisi "files": [] dengan project references, sehingga "npx tsc --noEmit" TIDAK memeriksa file src/*.tsx! Tambahkan script "typecheck": "tsc -b" (dan "test": "vitest run" yang akan dipakai di Fase 08) di client/package.json.',
            code: `{
  "name": "tokokarsa-client",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "typecheck": "tsc -b",
    "test": "vitest run",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^6.0.0",
    "typescript": "^5.8.3",
    "vite": "^8.0.0"
  }
}`,
          },
          {
            filePath: 'tokokarsa-pos/client/vite.config.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Buka file tokokarsa-pos/client/vite.config.ts, hapus seluruh isi bawaannya, dan timpa penuh dengan kode ini.',
            code: `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
});`,
          },
          {
            filePath: 'tokokarsa-pos/client/src/App.tsx',
            language: 'tsx',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Buka tokokarsa-pos/client/src/App.tsx, hapus semua kode contoh bawaan Vite, dan timpa penuh dengan layar diagnostik Fase 00 berikut.',
            code: `import { useEffect, useRef, useState } from 'react';

interface HealthResponse {
  status: string;
  service?: string;
  database: string;
  detail?: string;
}

export default function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastScanned, setLastScanned] = useState<string>('');
  const scanInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    fetch('/api/health')
      .then(async (res) => {
        const data = (await res.json()) as HealthResponse;
        if (!res.ok) {
          throw new Error(data.detail ?? 'Server mengembalikan status tidak sehat');
        }
        setHealth(data);
      })
      .catch((err: unknown) => {
        setErrorMsg(err instanceof Error ? err.message : 'Gagal menghubungi server :4000');
      });
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'F2') {
        event.preventDefault();
        scanInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div style={{ maxWidth: 680, margin: '40px auto', fontFamily: 'system-ui, sans-serif', padding: 24 }}>
      <h1>TokoKarsa POS · Diagnostik Dapur Lokal Fase 00</h1>
      <p>Memeriksa sambungan nyata Vite (:3000) → Express (:4000) → PostgreSQL (:5432):</p>

      {health && (
        <div style={{ padding: 16, borderRadius: 10, background: '#dcfce7', color: '#14532d', marginBottom: 20 }}>
          <strong>3 Proses Lokal Tersambung Utuh!</strong>
          <div>API Status: {health.status} · Database: {health.database}</div>
        </div>
      )}

      {errorMsg && (
        <div style={{ padding: 16, borderRadius: 10, background: '#fee2e2', color: '#7f1d1d', marginBottom: 20 }}>
          <strong>Koneksi Belum Tersambung:</strong> {errorMsg}
        </div>
      )}

      <form
        onSubmit={(event) => {
          event.preventDefault();
          const val = scanInputRef.current?.value.trim().toUpperCase() ?? '';
          if (val) {
            setLastScanned(val);
            if (scanInputRef.current) scanInputRef.current.value = '';
          }
        }}
        style={{ padding: 16, border: '1px solid #cbd5e1', borderRadius: 10 }}
      >
        <label htmlFor="barcode-test" style={{ display: 'block', fontWeight: 600, marginBottom: 8 }}>
          Uji Tangkap Form Barcode Tanpa Reload (Tekan tombol F2 untuk fokus cepat):
        </label>
        <input
          ref={scanInputRef}
          id="barcode-test"
          placeholder="Ketik KOPI-001 lalu tekan Enter..."
          style={{ padding: '8px 12px', width: '70%', marginRight: 8 }}
        />
        <button type="submit" style={{ padding: '8px 14px' }}>
          Simulasi Scan
        </button>
        {lastScanned && (
          <p style={{ marginTop: 10, marginBottom: 0 }}>
            SKU terakhir tertangkap tanpa reload halaman: <strong>{lastScanned}</strong>
          </p>
        )}
      </form>
    </div>
  );
}`,
          },
        ],
        verification:
          'Buka `http://localhost:3000` di browser: muncul kotak hijau **"3 Proses Lokal Tersambung Utuh! API Status: ok · Database: connected"**, tombol `F2` langsung memindahkan kursor ke kotak input, dan menekan `Enter` tidak me-reload halaman.',
      },
      {
        id: 'p0-lab-5',
        title: 'Kunci Checkpoint Fase 00 ke Git di Tab Terminal 3',
        goal: 'Memastikan node_modules dan server/.env tidak bocor ke Git, lalu menyimpan titik aman pertama proyek Anda.',
        whyArchitecturally:
          'Menyimpan commit bersih di akhir setiap fase memastikan Anda selalu punya titik balik aman jika di fase berikutnya salah mengedit file.',
        terminalBlocks: [
          {
            label:
              'Blok 1 (Buka Tab Terminal 3 Baru di folder induk tokokarsa-pos) — Cek Status & Commit',
            shellType: 'powershell',
            command: `git status
git add .
git commit -m "chore(phase-0): initialize full-stack workspace with express and postgres health check"`,
            warningNote:
              'Perhatikan daftar git status: pastikan server/.env dan node_modules/ TIDAK muncul di daftar file yang akan di-commit!',
          },
        ],
        verification:
          'Perintah `git commit` berhasil mencatat commit pertama pada cabang `[main (root-commit) ...]`.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'error: password authentication failed for user "tokokarsa"',
        cause: 'Password di dalam server/.env tidak sama dengan password saat menjalankan CREATE USER di psql.',
        fix: 'Samakan password di server/.env, atau masuk kembali ke psql sebagai postgres lalu jalankan: ALTER USER tokokarsa WITH PASSWORD \'rahasia_lokal\';',
      },
      {
        errorSignature: 'DATABASE_URL belum diatur di dalam file server/.env!',
        cause: 'File .env terbuat di folder yang salah atau diam-diam bernama .env.txt di Windows.',
        fix: 'Jalankan perintah `dir server` di PowerShell untuk melihat nama asli filenya. Pastikan namanya persis `.env` di dalam `tokokarsa-pos/server/.env`.',
      },
      {
        errorSignature: 'connect ECONNREFUSED 127.0.0.1:4000 (di terminal Vite)',
        cause: 'Tab Terminal 1 yang menjalankan server Express di port 4000 belum dinyalakan atau tertutup.',
        fix: 'Buka Tab Terminal 1 di `tokokarsa-pos/server` lalu jalankan `npm run dev`.',
      },
    ],
  },

  // ============================================================================
  // FASE 01 — TATA LETAK SEMANTIK KASIR 2-KOLOM & TAILWIND CSS V4
  // ============================================================================
  1: {
    title: 'Bangun Antarmuka Semantik Kasir 2-Kolom dengan Tailwind CSS v4',
    subtitle:
      'Kita memasang mesin styling Tailwind CSS v4 di folder client/, mengatur warna hangat ramah mata (tanpa putih menyilaukan #FFFFFF), dan merakit komponen tata letak PosLayout.tsx yang akan terus dipakai sampai Fase 09.',
    projectFolderStatus:
      'Tahap 01 · Kerangka Visual Kasir Responsif & Ramah Keyboard di client/',
    folderTree: `tokokarsa-pos/client/
├── vite.config.ts            # Ditambah plugin @tailwindcss/vite + tetap jaga proxy /api
└── src/
    ├── index.css             # @import "tailwindcss" + warna dasar ramah mata
    ├── App.tsx               # Merender komponen <PosLayout />
    └── components/
        └── PosLayout.tsx     # Kerangka semantik 2-kolom (Katalog Kiri + Struk Kanan)`,
    prerequisites: [
      'Fase 00 selesai (PostgreSQL :5432 dan server Express :4000 sudah siap)',
    ],
    steps: [
      {
        id: 'p1-lab-1',
        title: 'Pasang Tailwind CSS v4 di client/ & Perbarui Penuh vite.config.ts + src/index.css',
        goal: 'Menginstal paket resmi Tailwind CSS v4 untuk Vite tanpa merusak pengaturan port 3000 maupun proxy /api yang sudah kita pasang di Fase 00.',
        whyArchitecturally:
          'Plugin @tailwindcss/vite memproses kelas utilitas CSS langsung di dalam jalur kompilasi Vite dengan kecepatan milidetik tanpa butuh file konfigurasi PostCSS lama.',
        terminalBlocks: [
          {
            label:
              'Blok 1 (Tab Terminal 3 — Masuk ke tokokarsa-pos/client) — Instal Tailwind CSS v4',
            shellType: 'powershell',
            command: `cd client
npm install tailwindcss@^4.3.0 @tailwindcss/vite@^4.3.0`,
          },
        ],
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/client/vite.config.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi client/vite.config.ts agar plugin tailwindcss() aktif berdampingan dengan react() dan proxy /api.',
            code: `import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
});`,
          },
          {
            filePath: 'tokokarsa-pos/client/src/index.css',
            language: 'css',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Hapus seluruh CSS bawaan Vite di client/src/index.css (yang sering membatasi lebar layar di tengah), lalu ganti penuh dengan kode ini.',
            code: `@import "tailwindcss";

@layer base {
  body {
    background-color: #f1f5f9;
    color: #0f172a;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    margin: 0;
  }
}`,
          },
        ],
        practicalTips: [
          'Setelah mengubah vite.config.ts, Vite biasanya otomatis me-restart dirinya sendiri di Tab Terminal 2. Jika belum, tekan Ctrl + C di Tab Terminal 2 lalu ketik npm run dev lagi.',
        ],
        verification:
          'Tab Terminal 2 tetap menyala hijau di `http://localhost:3000/` tanpa pesan error plugin Tailwind.',
      },
      {
        id: 'p1-lab-2',
        title:
          'Buat Komponen Kerangka Semantik Kasir (PosLayout.tsx) & Hubungkan Penuh di App.tsx',
        goal: 'Membangun kerangka HTML5 semantik 2-kolom (<header>, <main>, <section>, <aside>) dengan deretan nominal tabular-nums dan menampilkannya lewat App.tsx.',
        whyArchitecturally:
          'Kita merancang PosLayout.tsx dengan struktur bersih sejak Fase 01 agar komponen ini TIDAK dibuang di fase berikutnya, melainkan terus ditingkatkan menjadi antarmuka kasir produksi penuh.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/client/src/components/PosLayout.tsx',
            language: 'tsx',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat folder baru bernama components di dalam client/src/, lalu buat file PosLayout.tsx dengan isi lengkap berikut.',
            code: `const PREVIEW_PRODUCTS = [
  { sku: 'KOPI-001', name: 'Kopi Susu Gula Aren', price: 'Rp 18.000', stock: 24 },
  { sku: 'MATC-002', name: 'Matcha Latte Dingin', price: 'Rp 24.000', stock: 15 },
  { sku: 'CROI-003', name: 'Croissant Mentega', price: 'Rp 22.000', stock: 9 },
  { sku: 'TEHM-004', name: 'Teh Melati Seduh', price: 'Rp 12.000', stock: 30 },
];

export function PosLayout() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-300 bg-slate-50 px-6 py-4">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-teal-700">
              TokoKarsa POS · Terminal Kasir
            </span>
            <h1 className="text-xl font-bold text-slate-900">Meja Kasir Utama</h1>
          </div>
          <span className="rounded-full border border-teal-300 bg-teal-50 px-3 py-1 font-mono text-xs font-semibold text-teal-800">
            Tahap 01 · Kerangka Semantik UI
          </span>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 p-6 lg:grid-cols-12">
        <section aria-labelledby="catalog-heading" className="space-y-4 lg:col-span-8">
          <div className="flex items-center justify-between">
            <h2 id="catalog-heading" className="text-lg font-semibold text-slate-900">
              Katalog Produk
            </h2>
            <span className="font-mono text-xs text-slate-600">
              {PREVIEW_PRODUCTS.length} SKU Terdaftar
            </span>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="rounded-xl border border-slate-300 bg-slate-50 p-4"
          >
            <label
              htmlFor="sku-search"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700"
            >
              Cari Nama Produk / Scan Barcode SKU
            </label>
            <input
              id="sku-search"
              type="search"
              placeholder="Ketik nama produk atau kode SKU..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
            />
          </form>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {PREVIEW_PRODUCTS.map((item) => (
              <article
                key={item.sku}
                className="flex flex-col justify-between rounded-xl border border-slate-300 bg-slate-50 p-4 transition hover:border-teal-700"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs text-slate-500">
                    <span>{item.sku}</span>
                    <span>Stok: {item.stock}</span>
                  </div>
                  <h3 className="mt-1 text-base font-semibold text-slate-900">{item.name}</h3>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
                  <span className="font-mono text-sm font-bold tabular-nums text-teal-800">
                    {item.price}
                  </span>
                  <button
                    type="button"
                    className="rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-1"
                  >
                    + Tambah
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside
          aria-label="Struk belanja aktif"
          className="flex flex-col justify-between rounded-xl border border-slate-300 bg-slate-50 p-5 lg:sticky lg:top-6 lg:col-span-4 lg:h-fit"
        >
          <div>
            <h2 className="border-b border-slate-200 pb-3 text-lg font-semibold text-slate-900">
              Struk Belanja Aktif
            </h2>
            <p className="py-8 text-center text-sm text-slate-500">
              Keranjang siap dihubungkan ke mesin logika TypeScript &amp; React pada Fase 02–03.
            </p>
          </div>

          <div className="space-y-2 border-t border-slate-300 pt-4 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-mono tabular-nums">Rp 0</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>PPN (11%)</span>
              <span className="font-mono tabular-nums">Rp 0</span>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
              <span>Total Tagihan</span>
              <span className="font-mono tabular-nums text-teal-800">Rp 0</span>
            </div>
            <button
              type="button"
              className="mt-3 w-full rounded-lg bg-teal-700 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2"
            >
              Bayar Sekarang
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
}`,
          },
          {
            filePath: 'tokokarsa-pos/client/src/App.tsx',
            language: 'tsx',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi client/src/App.tsx agar langsung merender komponen PosLayout yang baru kita buat.',
            code: `import { PosLayout } from './components/PosLayout';

export default function App() {
  return <PosLayout />;
}`,
          },
        ],
        verification:
          'Buka `http://localhost:3000`: tampilan langsung berubah menjadi meja kasir 2-kolom berwarna slate hangat dengan 4 kartu produk di kiri dan panel Struk Belanja Aktif di kanan.',
      },
      {
        id: 'p1-lab-3',
        title: 'Uji Header HTTP dengan curl.exe, Cek Tipe TypeScript & Simpan Commit Fase 01',
        goal: 'Memeriksa header HTTP asli menggunakan curl.exe, memastikan kode JSX bebas error TypeScript, dan menyimpan checkpoint Git.',
        terminalBlocks: [
          {
            label: 'Blok 1 (Tab Terminal 3 di tokokarsa-pos/client) — Cek Tipe & Inspeksi HTTP',
            shellType: 'powershell',
            command: `npm run typecheck
curl.exe -i http://localhost:4000/api/health`,
          },
          {
            label: 'Blok 2 (Tab Terminal 3) — Kembali ke Induk & Simpan Commit Fase 01',
            shellType: 'powershell',
            command: `cd ..
git add .
git commit -m "feat(phase-1): build semantic 2-column pos layout with tailwind v4"`,
          },
        ],
        verification:
          '`npm run typecheck` (`tsc -b`) keluar bersih tanpa teks error merah, `curl.exe` menampilkan header `Content-Type: application/json`, dan commit Fase 01 tersimpan.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'Tampilan di browser masih polos tanpa warna / garis kotak Tailwind',
        cause: 'Plugin tailwindcss() belum tersimpan di client/vite.config.ts atau server Vite belum me-reload.',
        fix: 'Pastikan client/vite.config.ts dan client/src/index.css sudah di-Save (Ctrl+S), lalu restart `npm run dev` di Tab Terminal 2.',
      },
    ],
  },

  // ============================================================================
  // FASE 02 — KONTRAK TYPESCRIPT KETAT, MATEMATIKA KERANJANG & HTTP CLIENT
  // ============================================================================
  2: {
    title: 'Bangun Kontrak Tipe Kasir, Matematika Keranjang Imutabel & HTTP Client Generik',
    subtitle:
      'Sebelum menyentuh state React yang kompleks, kita merakit pondasi logika murni TypeScript (0% tipe any): kontrak data pos.ts, mesin hitung Rupiah bulat cartMath.ts, dan pembungkus jaringan http.ts.',
    projectFolderStatus:
      'Tahap 02 · Lapisan Domain & Jaringan TypeScript Ketat di client/src/',
    folderTree: `tokokarsa-pos/client/src/
├── api/
│   └── http.ts               # Pembungkus fetchJson<T>() + guard res.ok
├── types/
│   └── pos.ts                # Kontrak interface Product, CartItem, OrderReceipt
├── utils/
│   └── cartMath.ts           # Fungsi murni imutabel keranjang & format Rupiah
├── components/
│   └── PosLayout.tsx
└── App.tsx`,
    prerequisites: ['Fase 01 selesai dengan `npm run typecheck` (`tsc -b`) bersih di `client/`'],
    steps: [
      {
        id: 'p2-lab-1',
        title: 'Buat Kontrak Tipe Domain Kasir Bebas-any (client/src/types/pos.ts)',
        goal: 'Mendefinisikan bentuk pasti data Produk, Item Keranjang, Ringkasan Tagihan, dan Bukti Struk Pesanan menggunakan TypeScript interface.',
        whyArchitecturally:
          'Menetapkan satu sumber kontrak tipe membuat editor langsung memberi garis merah otomatis bila ada komponen yang salah mengeja nama properti atau mencampur teks dengan angka harga.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/client/src/types/pos.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat subfolder types di dalam client/src/, lalu buat file pos.ts dengan isi lengkap berikut.',
            code: `export interface Product {
  id: number;
  sku: string;
  name: string;
  price: number;
  stock: number;
}

export interface CartItem {
  productId: number;
  sku: string;
  name: string;
  unitPrice: number;
  qty: number;
}

export interface CartSummary {
  totalQty: number;
  subtotal: number;
  taxAmount: number;
  grandTotal: number;
}

export interface CreateOrderPayload {
  items: Array<{
    sku: string;
    qty: number;
  }>;
  paymentMethod?: 'CASH' | 'QRIS';
}

export interface OrderReceipt {
  orderId: number;
  invoiceNumber: string;
  status: 'PENDING' | 'PAID' | 'VOID';
  totalAmount: number;
  createdAt: string;
}`,
          },
        ],
        verification: 'File `client/src/types/pos.ts` tersimpan tanpa garis merah di editor.',
      },
      {
        id: 'p2-lab-2',
        title: 'Tulis Mesin Matematika Keranjang Imutabel (client/src/utils/cartMath.ts)',
        goal: 'Membuat fungsi murni penambah item (dibatasi sisa stok), pengubah kuantitas, penghitung PPN 11% bilangan bulat Rupiah, dan pemformat mata uang.',
        whyArchitecturally:
          'Memisahkan rumus bisnis keranjang ke fungsi TypeScript murni di luar komponen React membuat rumus ini tidak mungkin merusak state lama (imutabel) dan sangat mudah diuji otomatis dengan Vitest pada Fase 08.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/client/src/utils/cartMath.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat subfolder utils di dalam client/src/, lalu buat file cartMath.ts dengan isi lengkap berikut.',
            code: `import type { CartItem, CartSummary, Product } from '../types/pos';

export function addItemToCart(cart: readonly CartItem[], product: Product): CartItem[] {
  if (product.stock <= 0) {
    return [...cart];
  }

  const existing = cart.find((item) => item.sku === product.sku);
  if (!existing) {
    return [
      ...cart,
      {
        productId: product.id,
        sku: product.sku,
        name: product.name,
        unitPrice: product.price,
        qty: 1,
      },
    ];
  }

  if (existing.qty >= product.stock) {
    return [...cart];
  }

  return cart.map((item) =>
    item.sku === product.sku ? { ...item, qty: item.qty + 1 } : item
  );
}

export function updateItemQty(
  cart: readonly CartItem[],
  sku: string,
  nextQty: number,
  maxStock?: number
): CartItem[] {
  if (nextQty <= 0) {
    return cart.filter((item) => item.sku !== sku);
  }

  const cappedQty =
    typeof maxStock === 'number' && maxStock >= 0 ? Math.min(nextQty, maxStock) : nextQty;

  if (cappedQty <= 0) {
    return cart.filter((item) => item.sku !== sku);
  }

  return cart.map((item) =>
    item.sku === sku ? { ...item, qty: cappedQty } : item
  );
}

export function calculateCartSummary(
  cart: readonly CartItem[],
  taxRate = 0.11
): CartSummary {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const taxAmount = Math.round(subtotal * taxRate);

  return {
    totalQty,
    subtotal,
    taxAmount,
    grandTotal: subtotal + taxAmount,
  };
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}`,
          },
        ],
        verification:
          'Seluruh fungsi menggunakan `import type` dan transformasi imutabel (`map`, `filter`, `reduce`) tanpa pernah memanggil `.push()` atau mengubah objek asli.',
      },
      {
        id: 'p2-lab-3',
        title:
          'Rakit Pembungkus Fetch Generik dengan Guard res.ok (client/src/api/http.ts) & Verifikasi tsc',
        goal: 'Membuat fungsi tunggal fetchJson<T> yang otomatis mengirim Cookie sesi (credentials: "include") dan selalu melempar pesan error rapi jika server membalas status 4xx/5xx.',
        whyArchitecturally:
          'Fungsi fetch() bawaan browser tidak menganggap error 400/401/500 sebagai kegagalan Promise. Memusatkan pemeriksaan !res.ok di satu file mencegah duplikasi kode penanganan error di seluruh komponen UI.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/client/src/api/http.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat subfolder api di dalam client/src/, lalu buat file http.ts dengan isi lengkap berikut.',
            code: `export class ApiClientError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.code = code;
  }
}

interface ErrorEnvelope {
  error?: {
    code?: string;
    message?: string;
  };
}

export async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  if (init?.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(url, {
    ...init,
    credentials: 'include',
    headers,
  });

  const text = await response.text();
  const parsed: unknown = text ? JSON.parse(text) : null;

  if (!response.ok) {
    const errBody = (parsed ?? {}) as ErrorEnvelope;
    throw new ApiClientError(
      response.status,
      errBody.error?.code ?? 'HTTP_ERROR',
      errBody.error?.message ?? \`Permintaan gagal dengan kode HTTP \${response.status}\`
    );
  }

  return parsed as T;
}`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (Tab Terminal 3 di tokokarsa-pos/client) — Audit Ketat TypeScript',
            shellType: 'powershell',
            command: `cd client
npm run typecheck`,
          },
          {
            label: 'Blok 2 (Tab Terminal 3) — Simpan Commit Fase 02',
            shellType: 'powershell',
            command: `cd ..
git add .
git commit -m "feat(phase-2): add strict pos domain types, immutable cart math, and typed http client"`,
          },
        ],
        verification:
          'Perintah `npm run typecheck` (`tsc -b`) keluar dengan kode sukses (kosong tanpa satu pun pesan error merah).',
      },
    ],
    troubleshooting: [
      {
        errorSignature: "error TS1484: 'Product' is a type and must be imported using a type-only import",
        cause: 'Template Vite terbaru mengaktifkan aturan verbatimModuleSyntax: true di tsconfig.app.json.',
        fix: 'Gunakan `import type { Product } ...` persis seperti pada kotak kode di atas setiap kali mengimpor interface atau type.',
      },
    ],
  },

  // ============================================================================
  // FASE 03 — INTERAKTIVITAS REACT: FILTER LIVE, SCANNER F2 & KERANJANG HIDUP
  // ============================================================================
  3: {
    title: 'Hidupkan Interaktivitas Kasir React: Filter SKU Live, Shortcut F2 & Keranjang Aktif',
    subtitle:
      'Kita membuat Custom Hook useBarcodeShortcut, meningkatkan komponen PosLayout.tsx (bukan membuangnya!) agar menerima Props terkendali, memfungsikan kotak pencarian secara live, dan menghubungkan seluruh aksi keranjang di App.tsx.',
    projectFolderStatus:
      'Tahap 03 · UI Kasir React Interaktif Penuh (State, Derived Filter, Custom Hook & Anti-Double-Submit)',
    folderTree: `tokokarsa-pos/client/src/
├── hooks/
│   └── useBarcodeShortcut.ts # Custom hook tombol F2 -> fokus input barcode
├── components/
│   └── PosLayout.tsx         # Ditingkatkan menjadi komponen Props interaktif penuh
├── types/
│   └── pos.ts
├── utils/
│   └── cartMath.ts
└── App.tsx                   # Mengelola state keranjang, filter pencarian & submit`,
    prerequisites: ['Fase 02 selesai (`pos.ts`, `cartMath.ts`, dan `http.ts` sudah siap)'],
    steps: [
      {
        id: 'p3-lab-1',
        title: 'Buat Custom Hook Pintasan Scanner Kasir (client/src/hooks/useBarcodeShortcut.ts)',
        goal: 'Merangkum pemasangan dan pembersihan listener tombol keyboard global (F2) ke dalam Custom Hook yang bersih.',
        whyArchitecturally:
          'Memulangkan fungsi cleanup () => window.removeEventListener(...) mencegah kebocoran memori (memory leak) dan penumpukan listener saat komponen di-render ulang.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/client/src/hooks/useBarcodeShortcut.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat subfolder hooks di dalam client/src/, lalu buat file useBarcodeShortcut.ts.',
            code: `import { useEffect, type RefObject } from 'react';

export function useBarcodeShortcut(inputRef: RefObject<HTMLInputElement | null>): void {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'F2') {
        event.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputRef]);
}`,
          },
        ],
        verification: 'File `useBarcodeShortcut.ts` tersimpan bersih tanpa peringatan TypeScript.',
      },
      {
        id: 'p3-lab-2',
        title:
          'Tingkatkan PosLayout.tsx Menjadi Komponen Props Interaktif (Filter Pencarian, Scan Enter & Slot Header)',
        goal: 'Memperbarui PosLayout.tsx agar merender katalog dinamis, kotak pencarian terkendali (value + onChange + submit Enter), tombol +/- keranjang, serta slot tambahan untuk panel Login (Fase 06) dan Laporan Owner (Fase 09).',
        whyArchitecturally:
          'Dengan memisahkan komponen presentasi (PosLayout.tsx) dari komponen pengelola state/data (App.tsx), tampilan meja kasir tetap rapi meskipun nanti sumber datanya berganti dari array lokal ke Express API dan TanStack Query.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/client/src/components/PosLayout.tsx',
            language: 'tsx',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Buka client/src/components/PosLayout.tsx dari Fase 01 lalu timpa seluruh isinya dengan versi interaktif lengkap ini.',
            code: `import type { FormEvent, ReactNode, RefObject } from 'react';
import type { CartItem, CartSummary, Product } from '../types/pos';
import { formatRupiah } from '../utils/cartMath';

export interface PosLayoutProps {
  products: readonly Product[];
  cart: readonly CartItem[];
  summary: CartSummary;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onScanSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onAddProduct: (product: Product) => void;
  onChangeQty: (sku: string, nextQty: number) => void;
  onClearCart: () => void;
  onCheckout: () => void;
  isLoadingProducts?: boolean;
  productsError?: string | null;
  onRetryProducts?: () => void;
  isSubmitting: boolean;
  feedbackMessage: { type: 'success' | 'error'; text: string } | null;
  searchInputRef: RefObject<HTMLInputElement | null>;
  headerSlot?: ReactNode;
  topBannerSlot?: ReactNode;
}

export function PosLayout({
  products,
  cart,
  summary,
  searchQuery,
  onSearchChange,
  onScanSubmit,
  onAddProduct,
  onChangeQty,
  onClearCart,
  onCheckout,
  isLoadingProducts = false,
  productsError = null,
  onRetryProducts,
  isSubmitting,
  feedbackMessage,
  searchInputRef,
  headerSlot,
  topBannerSlot,
}: PosLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-300 bg-slate-50 px-6 py-4">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-teal-700">
              TokoKarsa POS · Sistem Kasir Operasional
            </span>
            <h1 className="text-xl font-bold text-slate-900">Meja Kasir Utama</h1>
          </div>
          {headerSlot ?? (
            <span className="rounded-full border border-teal-300 bg-teal-50 px-3 py-1 font-mono text-xs font-semibold text-teal-800">
              Pintasan Scanner: Tekan F2
            </span>
          )}
        </div>
      </header>

      {topBannerSlot && (
        <div className="mx-auto max-w-6xl px-6 pt-5">{topBannerSlot}</div>
      )}

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 p-6 lg:grid-cols-12">
        <section aria-labelledby="catalog-heading" className="space-y-4 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="catalog-heading" className="text-lg font-semibold text-slate-900">
              Katalog Produk Aktif
            </h2>
            <span className="font-mono text-xs text-slate-600">
              Menampilkan {products.length} produk
            </span>
          </div>

          <form
            onSubmit={onScanSubmit}
            className="rounded-xl border border-slate-300 bg-slate-50 p-4"
          >
            <label
              htmlFor="sku-search"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700"
            >
              Filter Nama Produk / Scan Barcode SKU (Tekan F2 untuk fokus · Enter untuk tambah SKU)
            </label>
            <div className="flex gap-2">
              <input
                ref={searchInputRef}
                id="sku-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Contoh: ketik Kopi atau KOPI-001 lalu tekan Enter..."
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Reset
                </button>
              )}
            </div>
          </form>

          {isLoadingProducts ? (
            <div className="rounded-xl border border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-600">
              Memuat katalog produk dari server...
            </div>
          ) : productsError ? (
            <div
              role="alert"
              className="rounded-xl border border-red-300 bg-red-50 p-5 text-sm text-red-900"
            >
              <p className="font-semibold">Gagal memuat katalog produk:</p>
              <p className="mt-1">{productsError}</p>
              {onRetryProducts && (
                <button
                  type="button"
                  onClick={onRetryProducts}
                  className="mt-3 rounded-lg bg-red-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-red-800"
                >
                  Coba Muat Ulang
                </button>
              )}
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-xl border border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-600">
              Tidak ada produk yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {products.map((item) => {
                const inCartQty = cart.find((c) => c.sku === item.sku)?.qty ?? 0;
                const remainingStock = item.stock - inCartQty;
                const isOut = remainingStock <= 0;

                return (
                  <article
                    key={item.sku}
                    className="flex flex-col justify-between rounded-xl border border-slate-300 bg-slate-50 p-4 transition hover:border-teal-700"
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="font-semibold text-slate-600">{item.sku}</span>
                        <span
                          className={
                            isOut ? 'font-semibold text-red-700' : 'text-slate-600'
                          }
                        >
                          Sisa Stok: {remainingStock}
                        </span>
                      </div>
                      <h3 className="mt-1 text-base font-semibold text-slate-900">
                        {item.name}
                      </h3>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
                      <span className="font-mono text-sm font-bold tabular-nums text-teal-800">
                        {formatRupiah(item.price)}
                      </span>
                      <button
                        type="button"
                        disabled={isOut}
                        onClick={() => onAddProduct(item)}
                        className="rounded-lg bg-teal-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
                      >
                        {isOut ? 'Stok Habis' : '+ Tambah'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <aside
          aria-label="Struk belanja aktif"
          className="flex flex-col justify-between rounded-xl border border-slate-300 bg-slate-50 p-5 lg:sticky lg:top-6 lg:col-span-4 lg:h-fit"
        >
          <div>
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="text-lg font-semibold text-slate-900">
                Struk Aktif ({summary.totalQty})
              </h2>
              {cart.length > 0 && (
                <button
                  type="button"
                  onClick={onClearCart}
                  className="text-xs font-semibold text-red-700 hover:underline"
                >
                  Kosongkan
                </button>
              )}
            </div>

            {cart.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">
                Belum ada item. Klik <strong>+ Tambah</strong> atau ketik SKU lalu tekan{' '}
                <strong>Enter</strong>.
              </p>
            ) : (
              <ul className="divide-y divide-slate-200 py-2">
                {cart.map((item) => (
                  <li key={item.sku} className="flex items-center justify-between gap-2 py-2.5 text-sm">
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-slate-900">{item.name}</p>
                      <p className="font-mono text-xs tabular-nums text-slate-500">
                        {formatRupiah(item.unitPrice)} × {item.qty} ={' '}
                        <strong className="text-slate-800">
                          {formatRupiah(item.unitPrice * item.qty)}
                        </strong>
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label={\`Kurangi \${item.name}\`}
                        onClick={() => onChangeQty(item.sku, item.qty - 1)}
                        className="h-7 w-7 rounded border border-slate-300 bg-white font-mono text-sm font-bold hover:bg-slate-100"
                      >
                        -
                      </button>
                      <span className="w-6 text-center font-mono text-xs font-semibold tabular-nums">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={\`Tambah \${item.name}\`}
                        onClick={() => onChangeQty(item.sku, item.qty + 1)}
                        className="h-7 w-7 rounded border border-slate-300 bg-white font-mono text-sm font-bold hover:bg-slate-100"
                      >
                        +
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-2 border-t border-slate-300 pt-4 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-mono tabular-nums">{formatRupiah(summary.subtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>PPN (11%)</span>
              <span className="font-mono tabular-nums">{formatRupiah(summary.taxAmount)}</span>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
              <span>Total Tagihan</span>
              <span className="font-mono tabular-nums text-teal-800">
                {formatRupiah(summary.grandTotal)}
              </span>
            </div>

            {feedbackMessage && (
              <div
                role="status"
                aria-live="polite"
                className={\`mt-2 rounded-lg border p-3 text-xs leading-relaxed \${
                  feedbackMessage.type === 'success'
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                    : 'border-red-300 bg-red-50 text-red-900'
                }\`}
              >
                {feedbackMessage.text}
              </div>
            )}

            <button
              type="button"
              disabled={cart.length === 0 || isSubmitting}
              onClick={onCheckout}
              className="mt-3 w-full rounded-lg bg-teal-700 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
            >
              {isSubmitting ? 'Memproses Transaksi...' : 'Bayar Sekarang'}
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
}`,
          },
        ],
        verification: 'File `PosLayout.tsx` tersimpan bersih dan siap dikendalikan dari `App.tsx`.',
      },
      {
        id: 'p3-lab-3',
        title:
          'Hubungkan State Keranjang, Filter Pencarian Live & Guard Anti-Double-Submit di App.tsx',
        goal: 'Menghidupkan seluruh interaksi kasir di client/src/App.tsx menggunakan useState, derived state filter produk & calculateCartSummary, serta penguncian tombol selama transaksi diproses.',
        whyArchitecturally:
          'Baik daftar produk hasil saringan (filteredProducts) maupun total tagihan (summary) dihitung langsung saat render sebagai Derived State—tanpa useState tambahan—sehingga angka di struk mustahil tidak sinkron dengan isi keranjang.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/client/src/App.tsx',
            language: 'tsx',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi client/src/App.tsx dengan pengelola state kasir interaktif berikut.',
            code: `import { useRef, useState, type FormEvent } from 'react';
import { PosLayout } from './components/PosLayout';
import { useBarcodeShortcut } from './hooks/useBarcodeShortcut';
import type { CartItem, Product } from './types/pos';
import {
  addItemToCart,
  calculateCartSummary,
  formatRupiah,
  updateItemQty,
} from './utils/cartMath';

const INITIAL_PRODUCTS: Product[] = [
  { id: 1, sku: 'KOPI-001', name: 'Kopi Susu Gula Aren', price: 18000, stock: 24 },
  { id: 2, sku: 'MATC-002', name: 'Matcha Latte Dingin', price: 24000, stock: 15 },
  { id: 3, sku: 'CROI-003', name: 'Croissant Mentega', price: 22000, stock: 9 },
  { id: 4, sku: 'TEHM-004', name: 'Teh Melati Seduh', price: 12000, stock: 30 },
];

export default function App() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  useBarcodeShortcut(searchInputRef);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = normalizedQuery
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(normalizedQuery) ||
          p.sku.toLowerCase().includes(normalizedQuery)
      )
    : products;

  const summary = calculateCartSummary(cart);

  const handleAddProduct = (product: Product) => {
    setFeedback(null);
    setCart((prev) => addItemToCart(prev, product));
  };

  const handleChangeQty = (sku: string, nextQty: number) => {
    const product = products.find((p) => p.sku === sku);
    setCart((prev) => updateItemQty(prev, sku, nextQty, product?.stock));
  };

  const handleScanSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const raw = searchQuery.trim().toUpperCase();
    if (!raw) return;

    const exactProduct =
      products.find((p) => p.sku.toUpperCase() === raw) ??
      (filteredProducts.length === 1 ? filteredProducts[0] : undefined);

    if (!exactProduct) {
      setFeedback({
        type: 'error',
        text: \`SKU "\${raw}" tidak ditemukan di katalog.\`,
      });
      return;
    }

    handleAddProduct(exactProduct);
    setSearchQuery('');
  };

  const handleCheckout = async () => {
    if (cart.length === 0 || isSubmitting) return;
    setIsSubmitting(true);
    setFeedback(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 450));
      setProducts((prev) =>
        prev.map((p) => {
          const bought = cart.find((c) => c.sku === p.sku);
          return bought ? { ...p, stock: Math.max(0, p.stock - bought.qty) } : p;
        })
      );
      setCart([]);
      setFeedback({
        type: 'success',
        text: \`Simulasi pembayaran lokal berhasil (\${formatRupiah(summary.grandTotal)}). Di Fase 04–05 kita sambungkan ke API Express & PostgreSQL!\`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PosLayout
      products={filteredProducts}
      cart={cart}
      summary={summary}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      onScanSubmit={handleScanSubmit}
      onAddProduct={handleAddProduct}
      onChangeQty={handleChangeQty}
      onClearCart={() => setCart([])}
      onCheckout={handleCheckout}
      isSubmitting={isSubmitting}
      feedbackMessage={feedback}
      searchInputRef={searchInputRef}
    />
  );
}`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (Tab Terminal 3) — Cek Tipe TypeScript & Simpan Commit Fase 03',
            shellType: 'powershell',
            command: `cd client
npm run typecheck
cd ..
git add .
git commit -m "feat(phase-3): connect interactive react cart state, live sku filter, and f2 shortcut"`,
          },
        ],
        verification:
          'Uji di `http://localhost:3000`: (1) Ketik `Matcha` di kotak cari -> daftar produk langsung tersaring live; (2) Tekan `F2`, ketik `KOPI-001` lalu `Enter` -> Kopi masuk ke struk kanan tanpa me-reload halaman; (3) Klik `+`, `-`, dan `Bayar Sekarang` -> stok berkurang dan ringkasan PPN 11% terhitung akurat.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'Menekan tombol F2 di laptop malah meredupkan layar / menyalakan mode pesawat',
        cause: 'Banyak keyboard laptop Windows mengunci baris tombol atas ke fungsi multimedia secara default.',
        fix: 'Tekan kombinasi `Fn + F2` di keyboard laptop Anda untuk mengirim sinyal tombol F2 standar ke browser.',
      },
    ],
  },
  // ============================================================================
  // FASE 04 — REST API EXPRESS BERLAPIS, APPERROR & ANTI-MANIPULASI HARGA
  // ============================================================================
  4: {
    title: 'Bangun REST API Express Berlapis, Penanganan Error Terpusat & Anti-Manipulasi Harga',
    subtitle:
      'Kita memindahkan sumber katalog dan perhitungan total tagihan ke server Express (:4000). Browser hanya boleh mengirim kode SKU dan jumlah beli—harga resmi wajib dihitung ulang di server (Never Trust the Client).',
    projectFolderStatus:
      'Tahap 04 · React (:3000) Tersambung Penuh ke Endpoint GET /api/products & POST /api/orders (:4000)',
    folderTree: `tokokarsa-pos/
├── server/src/
│   ├── db.ts
│   ├── errors/
│   │   └── AppError.ts          # Kelas error operasional ber-kode HTTP
│   ├── middleware/
│   │   └── errorHandler.ts      # Pintu tunggal pembungkus respons JSON error
│   ├── routes/
│   │   └── posRoutes.ts         # GET /api/products & POST /api/orders
│   └── index.ts                 # Mendaftarkan posRouter + errorHandler paling bawah
└── client/src/
    └── App.tsx                  # Mengambil produk & mengirim checkout ke API nyata`,
    prerequisites: [
      'Fase 03 selesai',
      'Tab Terminal 1 menjalankan `npm run dev` di `server/` dan Tab Terminal 2 menjalankan `npm run dev` di `client/`',
    ],
    steps: [
      {
        id: 'p4-lab-1',
        title:
          'Buat Kelas AppError (server/src/errors/AppError.ts) & Middleware errorHandler Terpusat',
        goal: 'Membuat standar error operasional tunggal di server Express sehingga setiap pelanggaran aturan bisnis otomatis dibalas dalam amplop JSON { error: { code, message } } yang rapi.',
        whyArchitecturally:
          'Memisahkan Operational Error (seperti 400 input salah atau 409 stok kurang) dari Unexpected Crash (500) mencegah bocornya stack trace internal kode server ke layar pengguna luar.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/server/src/errors/AppError.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat subfolder errors di dalam server/src/, lalu simpan file AppError.ts berikut.',
            code: `export class AppError extends Error {
  readonly statusCode: number;
  readonly code: string;

  constructor(statusCode: number, code: string, message: string) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
  }
}`,
          },
          {
            filePath: 'tokokarsa-pos/server/src/middleware/errorHandler.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat subfolder middleware di dalam server/src/, lalu simpan file errorHandler.ts berikut.',
            code: `import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../errors/AppError';

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
      },
    });
    return;
  }

  console.error('[UNEXPECTED_SERVER_ERROR]', err);
  res.status(500).json({
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Terjadi gangguan internal pada server.',
    },
  });
}`,
          },
        ],
        verification: 'Kedua file error tersimpan di dalam `server/src/` tanpa error kompilasi.',
      },
      {
        id: 'p4-lab-2',
        title:
          'Buat Rute Kasir Anti-Manipulasi Harga (posRoutes.ts) & Perbarui Penuh server/src/index.ts',
        goal: 'Menyediakan endpoint GET /api/products dan POST /api/orders yang menghitung ulang harga resmi + PPN 11% di sisi server, lalu mendaftarkannya secara eksplisit di server/src/index.ts.',
        whyArchitecturally:
          'Walaupun penyerang memodifikasi paket JSON di F12 dan menyelundupkan "unitPrice": 1, server sama sekali tidak membaca properti harga dari req.body—server mengambil harga asli dari katalog server.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/server/src/routes/posRoutes.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat subfolder routes di dalam server/src/, lalu buat file posRoutes.ts dengan isi lengkap berikut.',
            code: `import { Router } from 'express';
import { AppError } from '../errors/AppError';

export const posRouter = Router();

const TEMP_CATALOG = [
  { id: 1, sku: 'KOPI-001', name: 'Kopi Susu Gula Aren', price: 18000, stock: 24 },
  { id: 2, sku: 'MATC-002', name: 'Matcha Latte Dingin', price: 24000, stock: 15 },
  { id: 3, sku: 'CROI-003', name: 'Croissant Mentega', price: 22000, stock: 9 },
  { id: 4, sku: 'TEHM-004', name: 'Teh Melati Seduh', price: 12000, stock: 30 },
];

posRouter.get('/products', (_req, res) => {
  res.status(200).json({ data: TEMP_CATALOG });
});

posRouter.post('/orders', (req, res) => {
  const rawItems: unknown = req.body?.items;
  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    throw new AppError(400, 'EMPTY_ITEMS', 'Daftar item pesanan tidak boleh kosong.');
  }

  let subtotal = 0;
  const validatedItems: Array<{ sku: string; qty: number }> = [];

  for (const raw of rawItems) {
    const sku = typeof raw?.sku === 'string' ? raw.sku.trim().toUpperCase() : '';
    const qty = typeof raw?.qty === 'number' ? raw.qty : Number.NaN;

    if (!sku || !Number.isInteger(qty) || qty <= 0) {
      throw new AppError(
        400,
        'INVALID_ITEM_PAYLOAD',
        'Setiap item wajib memiliki kode SKU teks dan qty bilangan bulat positif.'
      );
    }

    const product = TEMP_CATALOG.find((p) => p.sku === sku);
    if (!product) {
      throw new AppError(404, 'SKU_NOT_FOUND', \`Produk dengan SKU \${sku} tidak terdaftar.\`);
    }
    if (product.stock < qty) {
      throw new AppError(
        409,
        'OUT_OF_STOCK',
        \`Stok \${product.name} tidak mencukupi (tersisa \${product.stock}).\`
      );
    }

    subtotal += product.price * qty;
    validatedItems.push({ sku, qty });
  }

  for (const item of validatedItems) {
    const target = TEMP_CATALOG.find((p) => p.sku === item.sku);
    if (target) {
      target.stock -= item.qty;
    }
  }

  const taxAmount = Math.round(subtotal * 0.11);
  const totalAmount = subtotal + taxAmount;

  res.status(201).json({
    data: {
      orderId: Date.now(),
      invoiceNumber: \`INV-TEMP-\${Date.now()}\`,
      status: 'PAID',
      totalAmount,
      createdAt: new Date().toISOString(),
    },
  });
});`,
          },
          {
            filePath: 'tokokarsa-pos/server/src/index.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi server/src/index.ts agar posRouter terdaftar di /api dan errorHandler berada tepat di urutan paling bawah sebelum app.listen.',
            code: `import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { pool } from './db';
import { errorHandler } from './middleware/errorHandler';
import { posRouter } from './routes/posRoutes';

const app = express();
const PORT = Number(process.env.PORT ?? 4000);
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN ?? 'http://localhost:3000';

app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(express.json());

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({
      status: 'ok',
      service: 'tokokarsa-api',
      database: 'connected',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown database error';
    res.status(503).json({
      status: 'error',
      database: 'disconnected',
      detail: message,
    });
  }
});

app.use('/api', posRouter);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(\`[SERVER] Express siap di http://localhost:\${PORT}\`);
});`,
          },
        ],
        verification:
          'Tab Terminal 1 (tsx watch) otomatis me-reload server Express tanpa pesan error merah.',
      },
      {
        id: 'p4-lab-3',
        title:
          'Sambungkan React App.tsx ke Endpoint Nyata GET /api/products & POST /api/orders',
        goal: 'Mengganti data produk statis di client/src/App.tsx menjadi pemanggilan jaringan nyata menggunakan fetchJson<T>() yang sudah kita buat di Fase 02.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/client/src/App.tsx',
            language: 'tsx',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi client/src/App.tsx agar katalog dan tombol Bayar Sekarang berbicara langsung dengan server Express di port 4000.',
            code: `import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { fetchJson } from './api/http';
import { PosLayout } from './components/PosLayout';
import { useBarcodeShortcut } from './hooks/useBarcodeShortcut';
import type { CartItem, OrderReceipt, Product } from './types/pos';
import {
  addItemToCart,
  calculateCartSummary,
  formatRupiah,
  updateItemQty,
} from './utils/cartMath';

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [productsError, setProductsError] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  useBarcodeShortcut(searchInputRef);

  const loadProducts = useCallback(async () => {
    setIsLoadingProducts(true);
    setProductsError(null);
    try {
      const res = await fetchJson<{ data: Product[] }>('/api/products');
      setProducts(res.data);
    } catch (err) {
      setProductsError(
        err instanceof Error ? err.message : 'Gagal memuat katalog dari server.'
      );
    } finally {
      setIsLoadingProducts(false);
    }
  }, []);

  useEffect(() => {
    void loadProducts();
  }, [loadProducts]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = normalizedQuery
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(normalizedQuery) ||
          p.sku.toLowerCase().includes(normalizedQuery)
      )
    : products;

  const summary = calculateCartSummary(cart);

  const handleAddProduct = (product: Product) => {
    setFeedback(null);
    setCart((prev) => addItemToCart(prev, product));
  };

  const handleChangeQty = (sku: string, nextQty: number) => {
    const product = products.find((p) => p.sku === sku);
    setCart((prev) => updateItemQty(prev, sku, nextQty, product?.stock));
  };

  const handleScanSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const raw = searchQuery.trim().toUpperCase();
    if (!raw) return;

    const exactProduct =
      products.find((p) => p.sku.toUpperCase() === raw) ??
      (filteredProducts.length === 1 ? filteredProducts[0] : undefined);

    if (!exactProduct) {
      setFeedback({
        type: 'error',
        text: \`SKU "\${raw}" tidak ditemukan di katalog.\`,
      });
      return;
    }

    handleAddProduct(exactProduct);
    setSearchQuery('');
  };

  const handleCheckout = async () => {
    if (cart.length === 0 || isSubmitting) return;
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetchJson<{ data: OrderReceipt }>('/api/orders', {
        method: 'POST',
        body: JSON.stringify({
          items: cart.map((item) => ({ sku: item.sku, qty: item.qty })),
        }),
      });
      setCart([]);
      await loadProducts();
      setFeedback({
        type: 'success',
        text: \`Nota \${res.data.invoiceNumber} lunas! Total resmi server: \${formatRupiah(res.data.totalAmount)}\`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal memproses pesanan.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PosLayout
      products={filteredProducts}
      cart={cart}
      summary={summary}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      onScanSubmit={handleScanSubmit}
      onAddProduct={handleAddProduct}
      onChangeQty={handleChangeQty}
      onClearCart={() => setCart([])}
      onCheckout={handleCheckout}
      isLoadingProducts={isLoadingProducts}
      productsError={productsError}
      onRetryProducts={() => void loadProducts()}
      isSubmitting={isSubmitting}
      feedbackMessage={feedback}
      searchInputRef={searchInputRef}
    />
  );
}`,
          },
        ],
        verification:
          'Buka `http://localhost:3000`: katalog dimuat dari `GET /api/products`, dan saat tombol **Bayar Sekarang** diklik muncul nomor nota `INV-TEMP-...` dari server Express!',
      },
      {
        id: 'p4-lab-4',
        title:
          'Uji Serangan Manipulasi Harga (unitPrice: 1) dengan curl.exe & Simpan Commit Fase 04',
        goal: 'Membuktikan langsung dari PowerShell bahwa server mengabaikan harga palsu kiriman klien dan menolak kuantitas negatif dengan HTTP 400.',
        terminalBlocks: [
          {
            label:
              'Blok 1 (Tab Terminal 3) — Simulasi Penyerang Mengirim Harga Palsu Rp 1 lewat File JSON & curl.exe',
            shellType: 'powershell',
            command: `[IO.File]::WriteAllText("$PWD\\body-price.json", '{"items":[{"sku":"KOPI-001","qty":1,"unitPrice":1}]}', [Text.UTF8Encoding]::new($false))
curl.exe -i -X POST http://localhost:4000/api/orders -H "Content-Type: application/json" --data-binary "@body-price.json"
Remove-Item body-price.json -ErrorAction SilentlyContinue`,
            breakdowns: [
              {
                command: '[IO.File]::WriteAllText(... UTF8Encoding($false)) + --data-binary "@body-price.json"',
                meaning:
                  'Menulis body JSON tanpa BOM agar aman dari bug escaping tanda kutip di Windows PowerShell 5.1, lalu mengirimkannya utuh. Perhatikan balasan server: totalAmount tetap Rp 19.980 (Rp 18.000 + PPN 11%), BUKAN Rp 1!',
              },
            ],
          },
          {
            label: 'Blok 2 (Tab Terminal 3) — Uji Penolakan Kuantitas Negatif (HTTP 400)',
            shellType: 'powershell',
            command: `[IO.File]::WriteAllText("$PWD\\body-neg.json", '{"items":[{"sku":"KOPI-001","qty":-3}]}', [Text.UTF8Encoding]::new($false))
curl.exe -i -X POST http://localhost:4000/api/orders -H "Content-Type: application/json" --data-binary "@body-neg.json"
Remove-Item body-neg.json -ErrorAction SilentlyContinue`,
          },
          {
            label: 'Blok 3 (Tab Terminal 3 di akar tokokarsa-pos) — Cek Tipe Kedua Sisi & Commit',
            shellType: 'powershell',
            command: `npm --prefix server run typecheck
npm --prefix client run typecheck
git add .
git commit -m "feat(phase-4): implement express pos routes, centralized error handler, and server price calculation"`,
          },
        ],
        verification:
          'Blok 1 membalas `201 Created` dengan `"totalAmount":19980` (anti-manipulasi harga terbukti!), Blok 2 membalas `400 Bad Request`, dan kedua `typecheck` bersih.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'Invoke-WebRequest : A parameter cannot be found that matches parameter name "i"',
        cause: 'Mengetik `curl` tanpa akhiran `.exe` di Windows PowerShell 5.1.',
        fix: 'Selalu ketik `curl.exe` lengkap dengan `.exe` di PowerShell Windows.',
      },
    ],
  },

  // ============================================================================
  // FASE 05 — DATABASE POSTGRESQL RELASIONAL, MIGRASI DINAMIS & TRANSAKSI ACID
  // ============================================================================
  5: {
    title: 'Ganti Array Memori dengan PostgreSQL Asli, Migrasi Dinamis & Transaksi ACID FOR UPDATE',
    subtitle:
      'Saat server di-restart pada Fase 04, perubahan stok kembali ke angka awal karena masih di RAM. Sekarang kita membuat tabel PostgreSQL permanen dengan pengaman CHECK (stock >= 0), skrip migrasi dinamis berpelacak, dan transaksi pengunci stok SELECT ... FOR UPDATE.',
    projectFolderStatus:
      'Tahap 05 · Data Produk & Transaksi Tersimpan Permanen di PostgreSQL 16 (ACID)',
    folderTree: `tokokarsa-pos/server/
├── db/
│   └── migrations/
│       └── 001_init_pos.sql       # DDL tabel products, orders, order_items + seed produk
└── src/
    ├── db.ts
    ├── migrate.ts                 # Eksekutor semua file .sql berpelacak schema_migrations
    ├── services/
    │   └── checkoutService.ts     # Transaksi BEGIN + SELECT FOR UPDATE + COMMIT/ROLLBACK
    └── routes/
        └── posRoutes.ts           # Diperbarui penuh membaca/menulis ke PostgreSQL`,
    prerequisites: [
      'Fase 04 selesai dan servis PostgreSQL 16 menyala di `localhost:5432`',
    ],
    steps: [
      {
        id: 'p5-lab-1',
        title:
          'Tulis File Migrasi SQL Pertama & Data Produk Awal (server/db/migrations/001_init_pos.sql)',
        goal: 'Merancang skema relasional 3 tabel (products, orders, order_items) dengan tipe INTEGER bulat untuk uang Rupiah, CHECK constraint anti-stok-minus, indeks waktu transaksi, dan 4 produk awal.',
        whyArchitecturally:
          'Menerapkan CHECK (stock >= 0) dan ON DELETE RESTRICT langsung pada skema PostgreSQL memberikan jaminan integritas data terakhir apabila terjadi kesalahan logika pada aplikasi.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/server/db/migrations/001_init_pos.sql',
            language: 'sql',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat folder db di dalam server/, buat subfolder migrations di dalamnya, lalu simpan file 001_init_pos.sql berikut.',
            code: `CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  sku TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  price INTEGER NOT NULL CHECK (price >= 0),
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  invoice_number TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'PAID' CHECK (status IN ('PENDING', 'PAID', 'VOID')),
  total_amount INTEGER NOT NULL CHECK (total_amount >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE RESTRICT,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  qty INTEGER NOT NULL CHECK (qty > 0),
  unit_price INTEGER NOT NULL CHECK (unit_price >= 0),
  UNIQUE (order_id, product_id)
);

CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);

INSERT INTO products (sku, name, price, stock)
VALUES
  ('KOPI-001', 'Kopi Susu Gula Aren', 18000, 24),
  ('MATC-002', 'Matcha Latte Dingin', 24000, 15),
  ('CROI-003', 'Croissant Mentega', 22000, 9),
  ('TEHM-004', 'Teh Melati Seduh', 12000, 30)
ON CONFLICT (sku) DO NOTHING;`,
          },
        ],
        practicalTips: [
          'Catatan arsitektur tipe angka pg: SERIAL menggunakan INTEGER 32-bit (hingga 2,14 miliar baris) sehingga driver pg mengembalikannya langsung sebagai number JavaScript. Jika suatu saat Anda memakai BIGSERIAL/BIGINT (64-bit), driver pg mengembalikannya sebagai string karena melebihi batas Number.MAX_SAFE_INTEGER.',
        ],
        verification: 'File `001_init_pos.sql` tersimpan di `server/db/migrations/`.',
      },
      {
        id: 'p5-lab-2',
        title:
          'Buat Eksekutor Migrasi Dinamis Berpelacak (server/src/migrate.ts) & Jalankan Migrasi',
        goal: 'Membuat skrip migrate.ts yang otomatis membaca seluruh file .sql di folder db/migrations/ secara berurutan dan mencatat file mana saja yang sudah pernah terpasang di tabel schema_migrations.',
        whyArchitecturally:
          'Berbeda dengan skrip mainan yang meng-hardcode satu nama file, pemindai dinamis + tabel schema_migrations ini membuat perintah npm run db:migrate aman dijalankan berulang kali ketika kita menambah 002_auth_users.sql di Fase 06!',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/server/src/migrate.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file migrate.ts di dalam tokokarsa-pos/server/src/ dengan isi lengkap berikut.',
            code: `import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pool } from './db';

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const migrationsDir = path.resolve(currentDir, '../db/migrations');

async function runMigrations(): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query(\`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        filename TEXT PRIMARY KEY,
        applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    \`);

    const files = fs
      .readdirSync(migrationsDir)
      .filter((file) => file.endsWith('.sql'))
      .sort();

    for (const file of files) {
      const alreadyApplied = await client.query(
        'SELECT 1 FROM schema_migrations WHERE filename = $1',
        [file]
      );

      if ((alreadyApplied.rowCount ?? 0) > 0) {
        console.log(\`[SKIP] \${file} sudah pernah dijalankan.\`);
        continue;
      }

      const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
      await client.query('BEGIN');
      await client.query(sql);
      await client.query('INSERT INTO schema_migrations (filename) VALUES ($1)', [file]);
      await client.query('COMMIT');
      console.log(\`[MIGRATED] \${file} berhasil diterapkan!\`);
    }
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

runMigrations().catch((err: unknown) => {
  console.error('[MIGRATION_FAILED]', err);
  process.exit(1);
});`,
          },
        ],
        terminalBlocks: [
          {
            label: 'Blok 1 (Tab Terminal 3 — Masuk ke tokokarsa-pos/server) — Jalankan Migrasi SQL',
            shellType: 'powershell',
            command: `cd server
npm run db:migrate`,
          },
        ],
        verification:
          'Terminal mencetak `[MIGRATED] 001_init_pos.sql berhasil diterapkan!`. Jika dijalankan sekali lagi, terminal mencetak `[SKIP] 001_init_pos.sql sudah pernah dijalankan.`.',
      },
      {
        id: 'p5-lab-3',
        title:
          'Bangun Layanan Transaksi Checkout ACID Anti-Balapan Stok (server/src/services/checkoutService.ts)',
        goal: 'Menulis fungsi transaksi database sejati (BEGIN -> urutkan SKU anti-deadlock -> SELECT ... FOR UPDATE -> potong stok -> simpan nota & snapshot unit_price -> COMMIT / ROLLBACK).',
        whyArchitecturally:
          'Klausa FOR UPDATE mengunci baris produk yang sedang dibeli hingga transaksi selesai, sehingga dua kasir yang menekan tombol Bayar di milidetik bersamaan mustahil menjual stok melebihi sisa gudang.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/server/src/services/checkoutService.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat subfolder services di dalam server/src/, lalu buat file checkoutService.ts berikut.',
            code: `import crypto from 'node:crypto';
import { pool } from '../db';
import { AppError } from '../errors/AppError';

export interface CheckoutItemInput {
  sku: string;
  qty: number;
}

export interface CheckoutReceiptResult {
  orderId: number;
  invoiceNumber: string;
  status: 'PENDING' | 'PAID';
  totalAmount: number;
  createdAt: string;
}

interface LockedProductRow {
  id: number;
  sku: string;
  name: string;
  price: number;
  stock: number;
}

export async function executePosCheckout(
  rawItems: readonly CheckoutItemInput[],
  paymentMethod: 'CASH' | 'QRIS' = 'CASH'
): Promise<CheckoutReceiptResult> {
  // Gabungkan SKU kembar jika ada, lalu urutkan abjad SKU demi mencegah Deadlock
  const mergedMap = new Map<string, number>();
  for (const item of rawItems) {
    const cleanSku = item.sku.trim().toUpperCase();
    mergedMap.set(cleanSku, (mergedMap.get(cleanSku) ?? 0) + item.qty);
  }

  const sortedItems = Array.from(mergedMap.entries())
    .map(([sku, qty]) => ({ sku, qty }))
    .sort((a, b) => a.sku.localeCompare(b.sku));

  const dbClient = await pool.connect();
  try {
    await dbClient.query('BEGIN');

    let subtotal = 0;
    const snapshots: Array<{ productId: number; qty: number; unitPrice: number }> = [];

    for (const item of sortedItems) {
      const productRes = await dbClient.query<LockedProductRow>(
        \`SELECT id, sku, name, price, stock
         FROM products
         WHERE sku = $1 AND is_active = TRUE
         FOR UPDATE\`,
        [item.sku]
      );

      const product = productRes.rows[0];
      if (!product) {
        throw new AppError(
          404,
          'SKU_NOT_FOUND',
          \`Produk dengan SKU \${item.sku} tidak ditemukan.\`
        );
      }

      if (product.stock < item.qty) {
        throw new AppError(
          409,
          'OUT_OF_STOCK',
          \`Stok \${product.name} tidak cukup (tersisa \${product.stock}, diminta \${item.qty}).\`
        );
      }

      await dbClient.query('UPDATE products SET stock = stock - $1 WHERE id = $2', [
        item.qty,
        product.id,
      ]);

      subtotal += product.price * item.qty;
      snapshots.push({
        productId: product.id,
        qty: item.qty,
        unitPrice: product.price,
      });
    }

    const taxAmount = Math.round(subtotal * 0.11);
    const totalAmount = subtotal + taxAmount;
    const initialStatus: 'PENDING' | 'PAID' =
      paymentMethod === 'QRIS' ? 'PENDING' : 'PAID';
    const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
    const invoiceNumber = \`INV-\${Date.now()}-\${suffix}\`;

    const orderRes = await dbClient.query<{ id: number; created_at: Date }>(
      \`INSERT INTO orders (invoice_number, status, total_amount)
       VALUES ($1, $2, $3)
       RETURNING id, created_at\`,
      [invoiceNumber, initialStatus, totalAmount]
    );

    const orderRow = orderRes.rows[0];

    for (const snap of snapshots) {
      await dbClient.query(
        \`INSERT INTO order_items (order_id, product_id, qty, unit_price)
         VALUES ($1, $2, $3, $4)\`,
        [orderRow.id, snap.productId, snap.qty, snap.unitPrice]
      );
    }

    await dbClient.query('COMMIT');

    return {
      orderId: orderRow.id,
      invoiceNumber,
      status: initialStatus,
      totalAmount,
      createdAt: new Date(orderRow.created_at).toISOString(),
    };
  } catch (err) {
    await dbClient.query('ROLLBACK');
    throw err;
  } finally {
    dbClient.release();
  }
}`,
          },
        ],
        verification: 'File `checkoutService.ts` tersimpan tanpa peringatan tipe.',
      },
      {
        id: 'p5-lab-4',
        title:
          'Hubungkan Penuh posRoutes.ts ke PostgreSQL Asli & Uji Ketahanan Stok Permanen',
        goal: 'Menimpa server/src/routes/posRoutes.ts agar menghapus TEMP_CATALOG dan membaca/menyimpan seluruh data langsung ke tabel PostgreSQL melalui pool dan executePosCheckout.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/server/src/routes/posRoutes.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi server/src/routes/posRoutes.ts dengan kode yang sudah terhubung penuh ke PostgreSQL ini.',
            code: `import { Router } from 'express';
import { pool } from '../db';
import { AppError } from '../errors/AppError';
import { executePosCheckout } from '../services/checkoutService';

export const posRouter = Router();

posRouter.get('/products', async (_req, res) => {
  const result = await pool.query(
    \`SELECT id, sku, name, price, stock
     FROM products
     WHERE is_active = TRUE
     ORDER BY id ASC\`
  );
  res.status(200).json({ data: result.rows });
});

posRouter.post('/orders', async (req, res) => {
  const rawItems: unknown = req.body?.items;
  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    throw new AppError(400, 'EMPTY_ITEMS', 'Daftar item pesanan tidak boleh kosong.');
  }

  const cleanItems: Array<{ sku: string; qty: number }> = [];
  for (const raw of rawItems) {
    const sku = typeof raw?.sku === 'string' ? raw.sku.trim().toUpperCase() : '';
    const qty = typeof raw?.qty === 'number' ? raw.qty : Number.NaN;
    if (!sku || !Number.isInteger(qty) || qty <= 0) {
      throw new AppError(
        400,
        'INVALID_ITEM_PAYLOAD',
        'Setiap item wajib memiliki kode SKU teks dan qty bilangan bulat positif.'
      );
    }
    cleanItems.push({ sku, qty });
  }

  const paymentMethod = req.body?.paymentMethod === 'QRIS' ? 'QRIS' : 'CASH';
  const receipt = await executePosCheckout(cleanItems, paymentMethod);
  res.status(201).json({ data: receipt });
});`,
          },
        ],
        terminalBlocks: [
          {
            label:
              'Blok 1 (Tab Terminal 3 di tokokarsa-pos/server) — Cek Tipe & Uji Transaksi Rollback Stok Berlebih',
            shellType: 'powershell',
            command: `npm run typecheck
[IO.File]::WriteAllText("$PWD\\body-overstock.json", '{"items":[{"sku":"CROI-003","qty":999}]}', [Text.UTF8Encoding]::new($false))
curl.exe -i -X POST http://localhost:4000/api/orders -H "Content-Type: application/json" --data-binary "@body-overstock.json"
Remove-Item body-overstock.json -ErrorAction SilentlyContinue`,
            breakdowns: [
              {
                command: 'curl.exe --data-binary "@body-overstock.json"',
                meaning:
                  'Meminta 999 Croissant (melebihi stok 9). File JSON bebas BOM memastikan PowerShell 5.1 mengirim JSON valid. Server membalas 409 OUT_OF_STOCK dan melakukan ROLLBACK sehingga stok di PostgreSQL tetap utuh 9!',
              },
            ],
          },
          {
            label: 'Blok 2 (Tab Terminal 3) — Kembali ke Induk & Simpan Commit Fase 05',
            shellType: 'powershell',
            command: `cd ..
git add .
git commit -m "feat(phase-5): add postgresql schema migration and acid checkout transaction with row locking"`,
          },
        ],
        verification:
          'Buka `http://localhost:3000`, beli 2 Kopi Susu lalu klik **Bayar Sekarang**. Sisa stok Kopi berkurang menjadi `22`—dan walaupun Anda me-restart server Express atau me-refresh browser (`F5`), stoknya tetap `22` karena tersimpan permanen di PostgreSQL!',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'error: relation "products" does not exist',
        cause: 'Perintah `npm run db:migrate` di Langkah 02 belum dijalankan.',
        fix: 'Masuk ke `tokokarsa-pos/server` lalu jalankan `npm run db:migrate`.',
      },
    ],
  },

  // ============================================================================
  // FASE 06 — AUTENTIKASI BCRYPT + COOKIE HTTPONLY, RBAC & UI LOGIN REACT
  // ============================================================================
  6: {
    title: 'Pasang Autentikasi Cookie HttpOnly, Otorisasi RBAC & Form Login Kasir/Owner di React',
    subtitle:
      'Kita mengamankan sistem dari ujung ke ujung: membuat tabel users & sessions, skrip seed akun uji Kasir & Owner dengan bcrypt, middleware requireAuth + requireRole di Express, SERTA komponen Form Login nyata di React agar pembayaran di browser tetap berfungsi mulus!',
    projectFolderStatus:
      'Tahap 06 · Login Pegawai Aktif End-to-End (Cookie HttpOnly pos_sid + RBAC CASHIER/OWNER + UI Login)',
    folderTree: `tokokarsa-pos/
├── server/
│   ├── db/migrations/
│   │   └── 002_auth_users.sql      # Tabel users, sessions & kolom cashier_user_id
│   └── src/
│       ├── seed.ts                 # Pembuat akun uji Kasir & Owner (bcrypt cost 12)
│       ├── middleware/auth.ts      # requireAuth & requireRole
│       ├── routes/authRoutes.ts    # POST /login, GET /me, POST /logout
│       ├── routes/posRoutes.ts     # POST /orders dikunci requireAuth
│       ├── services/checkoutService.ts
│       └── index.ts                # Memasang cookieParser() + /api/auth
└── client/src/
    ├── types/pos.ts                # Ditambah tipe UserRole & AuthUser
    ├── components/LoginPanel.tsx   # Bar form login & info sesi pegawai di header
    └── App.tsx                     # Memulihkan sesi /api/auth/me & alur login/logout`,
    prerequisites: ['Fase 05 selesai (migrasi `001_init_pos.sql` sudah terpasang di PostgreSQL)'],
    steps: [
      {
        id: 'p6-lab-1',
        title:
          'Instal bcryptjs & cookie-parser, Tambah Migrasi 002_auth_users.sql, & Jalankan seed.ts',
        goal: 'Menambahkan tabel users dan sessions ke PostgreSQL lewat skrip migrasi dinamis kita, lalu menanam 2 akun resmi siap pakai: Kasir (kasir@tokokarsa.id) dan Owner (owner@tokokarsa.id).',
        whyArchitecturally:
          'Password digiling satu-arah memakai bcrypt dengan cost factor 12 sehingga teks password asli tidak pernah tersimpan di tabel database.',
        terminalBlocks: [
          {
            label:
              'Blok 1 (Tab Terminal 3 — Masuk ke tokokarsa-pos/server) — Instal Paket Keamanan',
            shellType: 'powershell',
            command: `cd server
npm install bcryptjs@^2.4.3 cookie-parser@^1.4.7
npm install -D @types/bcryptjs@^2.4.6 @types/cookie-parser@^1.4.8`,
          },
          {
            label:
              'Blok 2 (Tab Terminal 3 di tokokarsa-pos/server) — Jalankan SETELAH Menyimpan 2 File di Bawah!',
            shellType: 'powershell',
            command: `npm run db:migrate
npm run db:seed`,
          },
        ],
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/server/db/migrations/002_auth_users.sql',
            language: 'sql',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Simpan file migrasi kedua ini di dalam tokokarsa-pos/server/db/migrations/.',
            code: `CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('CASHIER', 'OWNER')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS cashier_user_id INTEGER REFERENCES users(id) ON DELETE RESTRICT;`,
          },
          {
            filePath: 'tokokarsa-pos/server/src/seed.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat skrip penanam akun uji di tokokarsa-pos/server/src/seed.ts dengan isi lengkap berikut.',
            code: `import bcrypt from 'bcryptjs';
import { pool } from './db';

async function seedUsers(): Promise<void> {
  const cashierHash = await bcrypt.hash('kasir12345', 12);
  const ownerHash = await bcrypt.hash('owner12345', 12);

  await pool.query(
    \`INSERT INTO users (name, email, password_hash, role)
     VALUES
       ('Sinta (Kasir Utama)', 'kasir@tokokarsa.id', $1, 'CASHIER'),
       ('Budi (Pemilik Toko)', 'owner@tokokarsa.id', $2, 'OWNER')
     ON CONFLICT (email) DO UPDATE
       SET name = EXCLUDED.name,
           password_hash = EXCLUDED.password_hash,
           role = EXCLUDED.role\`,
    [cashierHash, ownerHash]
  );

  console.log('[SEED_OK] Akun uji berhasil disiapkan:');
  console.log('  1. Kasir -> kasir@tokokarsa.id  | password: kasir12345');
  console.log('  2. Owner -> owner@tokokarsa.id  | password: owner12345');
  await pool.end();
}

seedUsers().catch((err: unknown) => {
  console.error('[SEED_FAILED]', err);
  process.exit(1);
});`,
          },
        ],
        verification:
          '`npm run db:migrate` mencetak `[SKIP] 001_init_pos.sql` dan `[MIGRATED] 002_auth_users.sql`, lalu `npm run db:seed` mencetak `[SEED_OK]` beserta daftar 2 akun uji.',
      },
      {
        id: 'p6-lab-2',
        title:
          'Buat Middleware requireAuth & requireRole (auth.ts) serta Endpoint Sesi (authRoutes.ts)',
        goal: 'Membangun verifikator sesi Cookie HttpOnly di server, pembatas peran RBAC, serta endpoint POST /api/auth/login (dilengkapi pembatas percobaan login), GET /api/auth/me, dan POST /api/auth/logout.',
        whyArchitecturally:
          'Tiket sesi pos_sid dikirim dalam Cookie bersegel HttpOnly + SameSite=Lax sehingga browser otomatis melampirkannya ke API, namun kode JavaScript berbahaya (XSS) mustahil membacanya lewat document.cookie.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/server/src/middleware/auth.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file auth.ts di dalam tokokarsa-pos/server/src/middleware/.',
            code: `import type { NextFunction, Request, Response } from 'express';
import { pool } from '../db';
import { AppError } from '../errors/AppError';

export type UserRole = 'CASHIER' | 'OWNER';

export interface AuthenticatedUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

export async function requireAuth(
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> {
  const sid: unknown = req.cookies?.pos_sid;
  if (typeof sid !== 'string' || sid.length === 0) {
    throw new AppError(401, 'UNAUTHENTICATED', 'Silakan login terlebih dahulu.');
  }

  const result = await pool.query<AuthenticatedUser>(
    \`SELECT u.id, u.name, u.email, u.role
     FROM sessions s
     INNER JOIN users u ON u.id = s.user_id
     WHERE s.id = $1 AND s.expires_at > NOW()\`,
    [sid]
  );

  const user = result.rows[0];
  if (!user) {
    throw new AppError(
      401,
      'SESSION_EXPIRED',
      'Sesi login tidak valid atau sudah kedaluwarsa. Silakan login kembali.'
    );
  }

  req.user = user;
  next();
}

export function requireRole(...allowedRoles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      throw new AppError(401, 'UNAUTHENTICATED', 'Silakan login terlebih dahulu.');
    }
    if (!allowedRoles.includes(req.user.role)) {
      throw new AppError(
        403,
        'FORBIDDEN',
        \`Akses ditolak: fitur ini hanya untuk peran \${allowedRoles.join(' / ')}.\`
      );
    }
    next();
  };
}`,
          },
          {
            filePath: 'tokokarsa-pos/server/src/routes/authRoutes.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file authRoutes.ts di dalam tokokarsa-pos/server/src/routes/.',
            code: `import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { pool } from '../db';
import { AppError } from '../errors/AppError';
import { requireAuth, type UserRole } from '../middleware/auth';

export const authRouter = Router();

const DUMMY_BCRYPT_HASH =
  '$2a$12$CwTycUXWue0Thq9StjUM0uJ8p4K1aF0Y1x0pW6vF5mR9O0yS8mK2e';

const loginAttempts = new Map<string, { count: number; resetAt: number }>();

interface DbUserRow {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  role: UserRole;
}

authRouter.post('/login', async (req, res) => {
  const clientIp = req.ip ?? 'unknown';
  const now = Date.now();
  const attempt = loginAttempts.get(clientIp);
  if (attempt && now < attempt.resetAt && attempt.count >= 12) {
    throw new AppError(
      429,
      'TOO_MANY_ATTEMPTS',
      'Terlalu banyak percobaan login. Tunggu beberapa menit lagi.'
    );
  }

  const email =
    typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!email || !password) {
    throw new AppError(400, 'MISSING_CREDENTIALS', 'Email dan password wajib diisi.');
  }

  const userRes = await pool.query<DbUserRow>(
    'SELECT id, name, email, password_hash, role FROM users WHERE email = $1',
    [email]
  );
  const user = userRes.rows[0];

  const isPasswordValid = await bcrypt.compare(
    password,
    user ? user.password_hash : DUMMY_BCRYPT_HASH
  );

  if (!user || !isPasswordValid) {
    const nextCount = attempt && now < attempt.resetAt ? attempt.count + 1 : 1;
    loginAttempts.set(clientIp, {
      count: nextCount,
      resetAt: attempt && now < attempt.resetAt ? attempt.resetAt : now + 15 * 60 * 1000,
    });
    throw new AppError(401, 'INVALID_CREDENTIALS', 'Email atau password salah.');
  }

  loginAttempts.delete(clientIp);

  const sessionId = crypto.randomBytes(32).toString('hex');
  await pool.query(
    \`INSERT INTO sessions (id, user_id, expires_at)
     VALUES ($1, $2, NOW() + INTERVAL '8 hours')\`,
    [sessionId, user.id]
  );

  res.cookie('pos_sid', sessionId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 8 * 60 * 60 * 1000,
    path: '/',
  });

  res.status(200).json({
    data: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

authRouter.get('/me', requireAuth, (req, res) => {
  res.status(200).json({ data: req.user });
});

authRouter.post('/logout', async (req, res) => {
  const sid: unknown = req.cookies?.pos_sid;
  if (typeof sid === 'string' && sid.length > 0) {
    await pool.query('DELETE FROM sessions WHERE id = $1', [sid]);
  }
  res.clearCookie('pos_sid', { path: '/' });
  res.status(200).json({ data: { loggedOut: true } });
});`,
          },
        ],
        verification: 'File `auth.ts` dan `authRoutes.ts` tersimpan bersih.',
      },
      {
        id: 'p6-lab-3',
        title:
          'Kunci Endpoint Checkout dengan requireAuth & Perbarui Penuh checkoutService.ts, posRoutes.ts, dan index.ts',
        goal: 'Mencatat ID pegawai yang melayani transaksi pada kolom cashier_user_id, melindungi POST /api/orders dengan requireAuth + requireRole, dan mengaktifkan cookieParser() di server/src/index.ts.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/server/src/services/checkoutService.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi server/src/services/checkoutService.ts agar ikut mencatat cashierUserId pada tabel orders.',
            code: `import crypto from 'node:crypto';
import { pool } from '../db';
import { AppError } from '../errors/AppError';

export interface CheckoutItemInput {
  sku: string;
  qty: number;
}

export interface CheckoutReceiptResult {
  orderId: number;
  invoiceNumber: string;
  status: 'PENDING' | 'PAID';
  totalAmount: number;
  createdAt: string;
}

interface LockedProductRow {
  id: number;
  sku: string;
  name: string;
  price: number;
  stock: number;
}

export async function executePosCheckout(
  rawItems: readonly CheckoutItemInput[],
  paymentMethod: 'CASH' | 'QRIS' = 'CASH',
  cashierUserId: number | null = null
): Promise<CheckoutReceiptResult> {
  const mergedMap = new Map<string, number>();
  for (const item of rawItems) {
    const cleanSku = item.sku.trim().toUpperCase();
    mergedMap.set(cleanSku, (mergedMap.get(cleanSku) ?? 0) + item.qty);
  }

  const sortedItems = Array.from(mergedMap.entries())
    .map(([sku, qty]) => ({ sku, qty }))
    .sort((a, b) => a.sku.localeCompare(b.sku));

  const dbClient = await pool.connect();
  try {
    await dbClient.query('BEGIN');

    let subtotal = 0;
    const snapshots: Array<{ productId: number; qty: number; unitPrice: number }> = [];

    for (const item of sortedItems) {
      const productRes = await dbClient.query<LockedProductRow>(
        \`SELECT id, sku, name, price, stock
         FROM products
         WHERE sku = $1 AND is_active = TRUE
         FOR UPDATE\`,
        [item.sku]
      );

      const product = productRes.rows[0];
      if (!product) {
        throw new AppError(
          404,
          'SKU_NOT_FOUND',
          \`Produk dengan SKU \${item.sku} tidak ditemukan.\`
        );
      }

      if (product.stock < item.qty) {
        throw new AppError(
          409,
          'OUT_OF_STOCK',
          \`Stok \${product.name} tidak cukup (tersisa \${product.stock}, diminta \${item.qty}).\`
        );
      }

      await dbClient.query('UPDATE products SET stock = stock - $1 WHERE id = $2', [
        item.qty,
        product.id,
      ]);

      subtotal += product.price * item.qty;
      snapshots.push({
        productId: product.id,
        qty: item.qty,
        unitPrice: product.price,
      });
    }

    const taxAmount = Math.round(subtotal * 0.11);
    const totalAmount = subtotal + taxAmount;
    const initialStatus: 'PENDING' | 'PAID' =
      paymentMethod === 'QRIS' ? 'PENDING' : 'PAID';
    const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
    const invoiceNumber = \`INV-\${Date.now()}-\${suffix}\`;

    const orderRes = await dbClient.query<{ id: number; created_at: Date }>(
      \`INSERT INTO orders (invoice_number, status, total_amount, cashier_user_id)
       VALUES ($1, $2, $3, $4)
       RETURNING id, created_at\`,
      [invoiceNumber, initialStatus, totalAmount, cashierUserId]
    );

    const orderRow = orderRes.rows[0];

    for (const snap of snapshots) {
      await dbClient.query(
        \`INSERT INTO order_items (order_id, product_id, qty, unit_price)
         VALUES ($1, $2, $3, $4)\`,
        [orderRow.id, snap.productId, snap.qty, snap.unitPrice]
      );
    }

    await dbClient.query('COMMIT');

    return {
      orderId: orderRow.id,
      invoiceNumber,
      status: initialStatus,
      totalAmount,
      createdAt: new Date(orderRow.created_at).toISOString(),
    };
  } catch (err) {
    await dbClient.query('ROLLBACK');
    throw err;
  } finally {
    dbClient.release();
  }
}`,
          },
          {
            filePath: 'tokokarsa-pos/server/src/routes/posRoutes.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi server/src/routes/posRoutes.ts agar POST /orders dijaga oleh requireAuth dan requireRole.',
            code: `import { Router } from 'express';
import { pool } from '../db';
import { AppError } from '../errors/AppError';
import { requireAuth, requireRole } from '../middleware/auth';
import { executePosCheckout } from '../services/checkoutService';

export const posRouter = Router();

posRouter.get('/products', async (_req, res) => {
  const result = await pool.query(
    \`SELECT id, sku, name, price, stock
     FROM products
     WHERE is_active = TRUE
     ORDER BY id ASC\`
  );
  res.status(200).json({ data: result.rows });
});

posRouter.post(
  '/orders',
  requireAuth,
  requireRole('CASHIER', 'OWNER'),
  async (req, res) => {
    const rawItems: unknown = req.body?.items;
    if (!Array.isArray(rawItems) || rawItems.length === 0) {
      throw new AppError(400, 'EMPTY_ITEMS', 'Daftar item pesanan tidak boleh kosong.');
    }

    const cleanItems: Array<{ sku: string; qty: number }> = [];
    for (const raw of rawItems) {
      const sku = typeof raw?.sku === 'string' ? raw.sku.trim().toUpperCase() : '';
      const qty = typeof raw?.qty === 'number' ? raw.qty : Number.NaN;
      if (!sku || !Number.isInteger(qty) || qty <= 0) {
        throw new AppError(
          400,
          'INVALID_ITEM_PAYLOAD',
          'Setiap item wajib memiliki kode SKU teks dan qty bilangan bulat positif.'
        );
      }
      cleanItems.push({ sku, qty });
    }

    const paymentMethod = req.body?.paymentMethod === 'QRIS' ? 'QRIS' : 'CASH';
    const receipt = await executePosCheckout(
      cleanItems,
      paymentMethod,
      req.user?.id ?? null
    );
    res.status(201).json({ data: receipt });
  }
);`,
          },
          {
            filePath: 'tokokarsa-pos/server/src/index.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi server/src/index.ts agar cookieParser() dan rute /api/auth terdaftar resmi.',
            code: `import 'dotenv/config';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import { pool } from './db';
import { errorHandler } from './middleware/errorHandler';
import { authRouter } from './routes/authRoutes';
import { posRouter } from './routes/posRoutes';

const app = express();
const PORT = Number(process.env.PORT ?? 4000);
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN ?? 'http://localhost:3000';

app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(cookieParser());
app.use(express.json());

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({
      status: 'ok',
      service: 'tokokarsa-api',
      database: 'connected',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown database error';
    res.status(503).json({
      status: 'error',
      database: 'disconnected',
      detail: message,
    });
  }
});

app.use('/api/auth', authRouter);
app.use('/api', posRouter);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(\`[SERVER] Express siap di http://localhost:\${PORT}\`);
});`,
          },
        ],
        verification: 'Server Express di Tab Terminal 1 me-reload bersih tanpa error.',
      },
      {
        id: 'p6-lab-4',
        title:
          'Bangun Form Login Pegawai di React (LoginPanel.tsx, types/pos.ts & App.tsx)',
        goal: 'Menambahkan antarmuka Login/Logout pegawai di bagian kepala halaman kasir sehingga Anda bisa langsung masuk sebagai Kasir atau Owner dan memproses pembayaran di browser tanpa terhalang 401!',
        whyArchitecturally:
          'Saat halaman di-refresh (F5), App.tsx memanggil GET /api/auth/me; karena browser otomatis mengirim Cookie HttpOnly pos_sid, sesi pegawai langsung pulih tanpa pernah menyimpan token di localStorage.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/client/src/types/pos.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi client/src/types/pos.ts untuk menambahkan tipe UserRole dan AuthUser.',
            code: `export type UserRole = 'CASHIER' | 'OWNER';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

export interface Product {
  id: number;
  sku: string;
  name: string;
  price: number;
  stock: number;
}

export interface CartItem {
  productId: number;
  sku: string;
  name: string;
  unitPrice: number;
  qty: number;
}

export interface CartSummary {
  totalQty: number;
  subtotal: number;
  taxAmount: number;
  grandTotal: number;
}

export interface CreateOrderPayload {
  items: Array<{
    sku: string;
    qty: number;
  }>;
  paymentMethod?: 'CASH' | 'QRIS';
}

export interface OrderReceipt {
  orderId: number;
  invoiceNumber: string;
  status: 'PENDING' | 'PAID' | 'VOID';
  totalAmount: number;
  createdAt: string;
}`,
          },
          {
            filePath: 'tokokarsa-pos/client/src/components/LoginPanel.tsx',
            language: 'tsx',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat komponen LoginPanel.tsx di dalam tokokarsa-pos/client/src/components/.',
            code: `import { useState, type FormEvent } from 'react';
import type { AuthUser } from '../types/pos';

interface LoginPanelProps {
  currentUser: AuthUser | null;
  onLogin: (email: string, password: string) => Promise<void>;
  onLogout: () => Promise<void>;
}

export function LoginPanel({ currentUser, onLogin, onLogout }: LoginPanelProps) {
  const [email, setEmail] = useState('kasir@tokokarsa.id');
  const [password, setPassword] = useState('kasir12345');
  const [isBusy, setIsBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  if (currentUser) {
    return (
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs">
        <div>
          <span className="font-semibold text-slate-900">{currentUser.name}</span>
          <span className="ml-2 rounded bg-teal-100 px-2 py-0.5 font-mono text-[11px] font-bold text-teal-800">
            {currentUser.role}
          </span>
        </div>
        <button
          type="button"
          disabled={isBusy}
          onClick={async () => {
            setIsBusy(true);
            try {
              await onLogout();
            } finally {
              setIsBusy(false);
            }
          }}
          className="rounded-md border border-slate-300 px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-100"
        >
          Keluar
        </button>
      </div>
    );
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsBusy(true);
    setAuthError(null);
    try {
      await onLogin(email, password);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Gagal login.');
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <div className="space-y-1.5">
      <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2">
        <input
          type="email"
          aria-label="Email Pegawai"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email pegawai"
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
        />
        <input
          type="password"
          aria-label="Password Pegawai"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-32 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
        />
        <button
          type="submit"
          disabled={isBusy}
          className="rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-800 disabled:bg-slate-400"
        >
          {isBusy ? 'Masuk...' : 'Masuk Sesi'}
        </button>
        <button
          type="button"
          onClick={() => {
            setEmail('kasir@tokokarsa.id');
            setPassword('kasir12345');
          }}
          className="rounded border border-slate-300 bg-white px-2 py-1 font-mono text-[11px] text-slate-600 hover:bg-slate-100"
        >
          Isi Kasir
        </button>
        <button
          type="button"
          onClick={() => {
            setEmail('owner@tokokarsa.id');
            setPassword('owner12345');
          }}
          className="rounded border border-slate-300 bg-white px-2 py-1 font-mono text-[11px] text-slate-600 hover:bg-slate-100"
        >
          Isi Owner
        </button>
      </form>
      {authError && <p className="text-xs font-medium text-red-700">{authError}</p>}
    </div>
  );
}`,
          },
          {
            filePath: 'tokokarsa-pos/client/src/App.tsx',
            language: 'tsx',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi client/src/App.tsx agar menampilkan LoginPanel di header dan menghubungkan sesi autentikasi.',
            code: `import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { fetchJson } from './api/http';
import { LoginPanel } from './components/LoginPanel';
import { PosLayout } from './components/PosLayout';
import { useBarcodeShortcut } from './hooks/useBarcodeShortcut';
import type { AuthUser, CartItem, OrderReceipt, Product } from './types/pos';
import {
  addItemToCart,
  calculateCartSummary,
  formatRupiah,
  updateItemQty,
} from './utils/cartMath';

export default function App() {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [productsError, setProductsError] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  useBarcodeShortcut(searchInputRef);

  const loadProducts = useCallback(async () => {
    setIsLoadingProducts(true);
    setProductsError(null);
    try {
      const res = await fetchJson<{ data: Product[] }>('/api/products');
      setProducts(res.data);
    } catch (err) {
      setProductsError(
        err instanceof Error ? err.message : 'Gagal memuat katalog dari server.'
      );
    } finally {
      setIsLoadingProducts(false);
    }
  }, []);

  useEffect(() => {
    void loadProducts();
    fetchJson<{ data: AuthUser }>('/api/auth/me')
      .then((res) => setCurrentUser(res.data))
      .catch(() => setCurrentUser(null));
  }, [loadProducts]);

  const handleLogin = async (email: string, password: string) => {
    const res = await fetchJson<{ data: AuthUser }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setCurrentUser(res.data);
    setFeedback({
      type: 'success',
      text: \`Selamat bertugas, \${res.data.name} (\${res.data.role})!\`,
    });
  };

  const handleLogout = async () => {
    await fetchJson<{ data: { loggedOut: boolean } }>('/api/auth/logout', {
      method: 'POST',
    });
    setCurrentUser(null);
    setFeedback(null);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = normalizedQuery
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(normalizedQuery) ||
          p.sku.toLowerCase().includes(normalizedQuery)
      )
    : products;

  const summary = calculateCartSummary(cart);

  const handleAddProduct = (product: Product) => {
    setFeedback(null);
    setCart((prev) => addItemToCart(prev, product));
  };

  const handleChangeQty = (sku: string, nextQty: number) => {
    const product = products.find((p) => p.sku === sku);
    setCart((prev) => updateItemQty(prev, sku, nextQty, product?.stock));
  };

  const handleScanSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const raw = searchQuery.trim().toUpperCase();
    if (!raw) return;

    const exactProduct =
      products.find((p) => p.sku.toUpperCase() === raw) ??
      (filteredProducts.length === 1 ? filteredProducts[0] : undefined);

    if (!exactProduct) {
      setFeedback({
        type: 'error',
        text: \`SKU "\${raw}" tidak ditemukan di katalog.\`,
      });
      return;
    }

    handleAddProduct(exactProduct);
    setSearchQuery('');
  };

  const handleCheckout = async () => {
    if (cart.length === 0 || isSubmitting) return;
    if (!currentUser) {
      setFeedback({
        type: 'error',
        text: 'Silakan klik "Masuk Sesi" pada bar login di kanan atas sebelum memproses pembayaran.',
      });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetchJson<{ data: OrderReceipt }>('/api/orders', {
        method: 'POST',
        body: JSON.stringify({
          items: cart.map((item) => ({ sku: item.sku, qty: item.qty })),
        }),
      });
      setCart([]);
      await loadProducts();
      setFeedback({
        type: 'success',
        text: \`Nota \${res.data.invoiceNumber} berhasil dicatat oleh \${currentUser.name} (\${formatRupiah(res.data.totalAmount)})!\`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal memproses pesanan.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PosLayout
      products={filteredProducts}
      cart={cart}
      summary={summary}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      onScanSubmit={handleScanSubmit}
      onAddProduct={handleAddProduct}
      onChangeQty={handleChangeQty}
      onClearCart={() => setCart([])}
      onCheckout={handleCheckout}
      isLoadingProducts={isLoadingProducts}
      productsError={productsError}
      onRetryProducts={() => void loadProducts()}
      isSubmitting={isSubmitting}
      feedbackMessage={feedback}
      searchInputRef={searchInputRef}
      headerSlot={
        <LoginPanel
          currentUser={currentUser}
          onLogin={handleLogin}
          onLogout={handleLogout}
        />
      }
    />
  );
}`,
          },
        ],
        verification:
          'Buka `http://localhost:3000`: di pojok kanan atas muncul bar Login Pegawai. Klik **Masuk Sesi**, tambahkan produk, lalu klik **Bayar Sekarang**—transaksi berhasil `201 Created` atas nama `Sinta (Kasir Utama)`! Tekan `F5` (refresh halaman), sesi Sinta tetap bertahan otomatis.',
      },
      {
        id: 'p6-lab-5',
        title:
          'Verifikasi Penolakan 401 Tanpa Cookie lewat curl.exe & Simpan Commit Fase 06',
        goal: 'Membuktikan bahwa tembakan langsung ke POST /api/orders tanpa Cookie sesi ditolak keras oleh server, serta memeriksa kedua proyek bebas error TypeScript.',
        terminalBlocks: [
          {
            label:
              'Blok 1 (Tab Terminal 3) — Buktikan Checkout Tanpa Login Ditolak HTTP 401',
            shellType: 'powershell',
            command: `[IO.File]::WriteAllText("$PWD\\body-unauth.json", '{"items":[{"sku":"KOPI-001","qty":1}]}', [Text.UTF8Encoding]::new($false))
curl.exe -i -X POST http://localhost:4000/api/orders -H "Content-Type: application/json" --data-binary "@body-unauth.json"
Remove-Item body-unauth.json -ErrorAction SilentlyContinue`,
          },
          {
            label: 'Blok 2 (Tab Terminal 3 — Kembali ke akar tokokarsa-pos) — Cek Tipe & Commit',
            shellType: 'powershell',
            command: `cd ..
npm --prefix server run typecheck
npm --prefix client run typecheck
git add .
git commit -m "feat(phase-6): add bcrypt auth, httponly session cookie, rbac middleware, and react login ui"`,
          },
        ],
        verification:
          '`curl.exe` tanpa cookie ditolak `HTTP/1.1 401 Unauthorized` (`Silakan login terlebih dahulu`), dan bila Anda mengecek `document.cookie` di Console F12 browser saat login, hasilnya string kosong `""` (bukti `HttpOnly` melindungi sesi!).',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'Sudah login tapi saat refresh F5 sesi langsung hilang',
        cause: 'Memanggil URL lintas origin tanpa credentials: "include" atau tanpa proxy /api Vite.',
        fix: 'Pastikan client/src/api/http.ts menyertakan `credentials: "include"` dan memanggil path relatif `/api/...` lewat Vite Proxy di port 3000.',
      },
    ],
  },
  // ============================================================================
  // FASE 07 — SKEMA ZOD, WEBHOOK QRIS BER-HMAC & TANSTACK QUERY REACT
  // ============================================================================
  7: {
    title: 'Pasang Validasi Zod, Webhook QRIS Anti-Palsu (HMAC-SHA256) & TanStack Query',
    subtitle:
      'Kita mengganti pengecekan if manual di server dengan skema deklaratif Zod, membangun pintu penerima pembayaran QRIS (/api/webhooks/qris) dengan verifikasi tanda tangan HMAC atas teks mentah (rawBody), dan memigrasikan data React ke TanStack Query.',
    projectFolderStatus:
      'Tahap 07 · Validasi Zod + Webhook QRIS Idempoten Ber-HMAC + Auto-Refetch Stok TanStack Query',
    folderTree: `tokokarsa-pos/
├── server/src/
│   ├── rawBody.ts                 # Penyimpan Buffer mentah bebas-any (WeakMap)
│   ├── schemas/
│   │   └── orderSchema.ts         # Kontrak Zod pesanan & payload webhook QRIS
│   ├── routes/
│   │   ├── posRoutes.ts           # Diperbarui memakai CreateOrderSchema.safeParse
│   │   └── webhookRoutes.ts       # POST /api/webhooks/qris (HMAC + Idempoten ACID)
│   └── index.ts                   # express.json({ verify: saveRawBody }) + /api/webhooks
└── client/src/
    ├── main.tsx                   # Dibungkus QueryClientProvider
    └── App.tsx                    # useQuery(['products']) + useMutation + invalidateQueries`,
    prerequisites: [
      'Fase 06 selesai (`WEBHOOK_SECRET=whsec_tokokarsa_lokal_2026` sudah tercatat di `server/.env`)',
    ],
    steps: [
      {
        id: 'p7-lab-1',
        title:
          'Instal Zod di server/, Buat Skema orderSchema.ts & Perbarui Penuh posRoutes.ts',
        goal: 'Mengganti perulangan validasi manual dengan skema Zod yang memeriksa format SKU, bilangan bulat qty (1..999), serta pilihan metode pembayaran (CASH / QRIS).',
        whyArchitecturally:
          'Satu definisi skema Zod sekaligus bertindak sebagai penjaga runtime di pintu HTTP dan penghasil tipe TypeScript otomatis lewat z.infer.',
        terminalBlocks: [
          {
            label: 'Blok 1 (Tab Terminal 3 — Masuk ke tokokarsa-pos/server) — Instal Zod',
            shellType: 'powershell',
            command: `cd server
npm install zod@^3.24.4`,
          },
        ],
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/server/src/schemas/orderSchema.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat subfolder schemas di dalam server/src/, lalu buat file orderSchema.ts berikut.',
            code: `import { z } from 'zod';

export const CreateOrderSchema = z.object({
  items: z
    .array(
      z.object({
        sku: z
          .string()
          .trim()
          .min(3, 'SKU minimal 3 karakter')
          .max(32, 'SKU maksimal 32 karakter')
          .transform((val) => val.toUpperCase()),
        qty: z
          .number()
          .int('Kuantitas harus bilangan bulat')
          .min(1, 'Kuantitas minimal 1')
          .max(999, 'Kuantitas maksimal 999 per baris'),
      })
    )
    .min(1, 'Daftar item pesanan tidak boleh kosong'),
  paymentMethod: z.enum(['CASH', 'QRIS']).default('CASH'),
});

export type CreateOrderInput = z.infer<typeof CreateOrderSchema>;

export const QrisWebhookSchema = z.object({
  invoiceNumber: z.string().trim().min(5),
  status: z.enum(['PAID', 'VOID']),
});

export type QrisWebhookInput = z.infer<typeof QrisWebhookSchema>;`,
          },
          {
            filePath: 'tokokarsa-pos/server/src/routes/posRoutes.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi server/src/routes/posRoutes.ts agar memakai CreateOrderSchema.safeParse.',
            code: `import { Router } from 'express';
import { pool } from '../db';
import { AppError } from '../errors/AppError';
import { requireAuth, requireRole } from '../middleware/auth';
import { CreateOrderSchema } from '../schemas/orderSchema';
import { executePosCheckout } from '../services/checkoutService';

export const posRouter = Router();

posRouter.get('/products', async (_req, res) => {
  const result = await pool.query(
    \`SELECT id, sku, name, price, stock
     FROM products
     WHERE is_active = TRUE
     ORDER BY id ASC\`
  );
  res.status(200).json({ data: result.rows });
});

posRouter.post(
  '/orders',
  requireAuth,
  requireRole('CASHIER', 'OWNER'),
  async (req, res) => {
    const parsed = CreateOrderSchema.safeParse(req.body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message ?? 'Payload pesanan tidak valid.';
      throw new AppError(400, 'VALIDATION_ERROR', firstIssue);
    }

    const receipt = await executePosCheckout(
      parsed.data.items,
      parsed.data.paymentMethod,
      req.user?.id ?? null
    );
    res.status(201).json({ data: receipt });
  }
);`,
          },
        ],
        verification: 'Server Express di Tab Terminal 1 me-reload bersih dengan validasi Zod aktif.',
      },
      {
        id: 'p7-lab-2',
        title:
          'Bangun Endpoint Webhook QRIS Ber-HMAC (rawBody.ts, webhookRoutes.ts & index.ts)',
        goal: 'Menyimpan Buffer body mentah sebelum diparsing JSON, memverifikasi tanda tangan kriptografi HMAC-SHA256 menggunakan crypto.timingSafeEqual, dan memperbarui status pesanan secara idempoten.',
        whyArchitecturally:
          'Kita menyimpan rawBody di dalam WeakMap<IncomingMessage, Buffer> agar 100% bebas tipe any dan otomatis dibersihkan memori begitu request selesai. Transaksi FOR UPDATE memastikan kiriman ulang webhook dari Payment Gateway tidak pernah dieksekusi dua kali.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/server/src/rawBody.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file rawBody.ts di dalam tokokarsa-pos/server/src/.',
            code: `import type { IncomingMessage } from 'node:http';

const rawBodyStore = new WeakMap<IncomingMessage, Buffer>();

export function saveRawBody(req: IncomingMessage, buf: Buffer): void {
  rawBodyStore.set(req, Buffer.from(buf));
}

export function getRawBody(req: IncomingMessage): Buffer | undefined {
  return rawBodyStore.get(req);
}`,
          },
          {
            filePath: 'tokokarsa-pos/server/src/routes/webhookRoutes.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file webhookRoutes.ts di dalam tokokarsa-pos/server/src/routes/ dengan isi lengkap berikut.',
            code: `import crypto from 'node:crypto';
import { Router } from 'express';
import { pool } from '../db';
import { AppError } from '../errors/AppError';
import { getRawBody } from '../rawBody';
import { QrisWebhookSchema } from '../schemas/orderSchema';

export const webhookRouter = Router();

function isValidHmacSignature(rawPayload: Buffer, headerSig: string, secret: string): boolean {
  const expectedHex = crypto
    .createHmac('sha256', secret)
    .update(rawPayload)
    .digest('hex');

  const expectedBuf = Buffer.from(expectedHex, 'utf8');
  const receivedBuf = Buffer.from(headerSig.trim(), 'utf8');

  if (expectedBuf.length !== receivedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, receivedBuf);
}

webhookRouter.post('/qris', async (req, res) => {
  const secret = process.env.WEBHOOK_SECRET;
  if (!secret) {
    throw new AppError(
      500,
      'WEBHOOK_SECRET_MISSING',
      'WEBHOOK_SECRET belum diatur di server/.env.'
    );
  }

  const signature = req.header('x-qris-signature') ?? '';
  const rawBuf = getRawBody(req);

  if (!rawBuf || !signature || !isValidHmacSignature(rawBuf, signature, secret)) {
    throw new AppError(
      401,
      'INVALID_WEBHOOK_SIGNATURE',
      'Tanda tangan HMAC webhook tidak sah!'
    );
  }

  const parsed = QrisWebhookSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new AppError(400, 'INVALID_WEBHOOK_PAYLOAD', 'Format payload webhook QRIS tidak valid.');
  }

  const { invoiceNumber, status } = parsed.data;
  const dbClient = await pool.connect();

  try {
    await dbClient.query('BEGIN');

    const orderRes = await dbClient.query<{ id: number; status: string }>(
      'SELECT id, status FROM orders WHERE invoice_number = $1 FOR UPDATE',
      [invoiceNumber]
    );
    const order = orderRes.rows[0];

    if (!order) {
      throw new AppError(404, 'ORDER_NOT_FOUND', \`Nota \${invoiceNumber} tidak ditemukan.\`);
    }

    if (order.status === status) {
      await dbClient.query('COMMIT');
      res.status(200).json({
        data: { invoiceNumber, status: order.status, idempotent: true },
      });
      return;
    }

    await dbClient.query('UPDATE orders SET status = $1 WHERE id = $2', [
      status,
      order.id,
    ]);
    await dbClient.query('COMMIT');

    res.status(200).json({
      data: { invoiceNumber, status, idempotent: false },
    });
  } catch (err) {
    await dbClient.query('ROLLBACK');
    throw err;
  } finally {
    dbClient.release();
  }
});`,
          },
          {
            filePath: 'tokokarsa-pos/server/src/index.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi server/src/index.ts agar express.json menyimpan rawBody dan mendaftarkan /api/webhooks.',
            code: `import 'dotenv/config';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import { pool } from './db';
import { errorHandler } from './middleware/errorHandler';
import { saveRawBody } from './rawBody';
import { authRouter } from './routes/authRoutes';
import { posRouter } from './routes/posRoutes';
import { webhookRouter } from './routes/webhookRoutes';

const app = express();
const PORT = Number(process.env.PORT ?? 4000);
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN ?? 'http://localhost:3000';

app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(cookieParser());
app.use(
  express.json({
    verify: (req, _res, buf) => {
      saveRawBody(req, buf);
    },
  })
);

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({
      status: 'ok',
      service: 'tokokarsa-api',
      database: 'connected',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown database error';
    res.status(503).json({
      status: 'error',
      database: 'disconnected',
      detail: message,
    });
  }
});

app.use('/api/auth', authRouter);
app.use('/api/webhooks', webhookRouter);
app.use('/api', posRouter);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(\`[SERVER] Express siap di http://localhost:\${PORT}\`);
});`,
          },
        ],
        verification: 'Endpoint `POST /api/webhooks/qris` aktif dan server bebas error kompilasi.',
      },
      {
        id: 'p7-lab-3',
        title:
          'Instal TanStack Query di client/ & Perbarui Penuh main.tsx serta App.tsx',
        goal: 'Mengganti pengambilan data useEffect manual dengan useQuery dan useMutation agar katalog stok otomatis disegarkan (invalidateQueries) setiap selesai checkout.',
        terminalBlocks: [
          {
            label:
              'Blok 1 (Tab Terminal 3 — Pindah ke tokokarsa-pos/client) — Instal TanStack React Query',
            shellType: 'powershell',
            command: `cd ..
cd client
npm install @tanstack/react-query@^5.76.0`,
          },
        ],
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/client/src/main.tsx',
            language: 'tsx',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi client/src/main.tsx agar membungkus aplikasi dengan QueryClientProvider.',
            code: `import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 15_000,
      retry: 1,
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>
);`,
          },
          {
            filePath: 'tokokarsa-pos/client/src/App.tsx',
            language: 'tsx',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi client/src/App.tsx dengan kode ringkas berbasis useQuery dan useMutation berikut.',
            code: `import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { fetchJson } from './api/http';
import { LoginPanel } from './components/LoginPanel';
import { PosLayout } from './components/PosLayout';
import { useBarcodeShortcut } from './hooks/useBarcodeShortcut';
import type {
  AuthUser,
  CartItem,
  CreateOrderPayload,
  OrderReceipt,
  Product,
} from './types/pos';
import {
  addItemToCart,
  calculateCartSummary,
  formatRupiah,
  updateItemQty,
} from './utils/cartMath';

export default function App() {
  const queryClient = useQueryClient();
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  useBarcodeShortcut(searchInputRef);

  useEffect(() => {
    fetchJson<{ data: AuthUser }>('/api/auth/me')
      .then((res) => setCurrentUser(res.data))
      .catch(() => setCurrentUser(null));
  }, []);

  const productsQuery = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const res = await fetchJson<{ data: Product[] }>('/api/products');
      return res.data;
    },
  });

  const checkoutMutation = useMutation({
    mutationFn: async (payload: CreateOrderPayload) => {
      const res = await fetchJson<{ data: OrderReceipt }>('/api/orders', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      return res.data;
    },
    onSuccess: async (receipt) => {
      setCart([]);
      await queryClient.invalidateQueries({ queryKey: ['products'] });
      setFeedback({
        type: 'success',
        text: \`Nota \${receipt.invoiceNumber} sukses (\${receipt.status})! Total: \${formatRupiah(receipt.totalAmount)}\`,
      });
    },
    onError: (err: unknown) => {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal memproses pesanan.',
      });
    },
  });

  const products = productsQuery.data ?? [];

  const handleLogin = async (email: string, password: string) => {
    const res = await fetchJson<{ data: AuthUser }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setCurrentUser(res.data);
    setFeedback({
      type: 'success',
      text: \`Selamat bertugas, \${res.data.name} (\${res.data.role})!\`,
    });
  };

  const handleLogout = async () => {
    await fetchJson<{ data: { loggedOut: boolean } }>('/api/auth/logout', {
      method: 'POST',
    });
    setCurrentUser(null);
    setFeedback(null);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = normalizedQuery
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(normalizedQuery) ||
          p.sku.toLowerCase().includes(normalizedQuery)
      )
    : products;

  const summary = calculateCartSummary(cart);

  const handleAddProduct = (product: Product) => {
    setFeedback(null);
    setCart((prev) => addItemToCart(prev, product));
  };

  const handleChangeQty = (sku: string, nextQty: number) => {
    const product = products.find((p) => p.sku === sku);
    setCart((prev) => updateItemQty(prev, sku, nextQty, product?.stock));
  };

  const handleScanSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const raw = searchQuery.trim().toUpperCase();
    if (!raw) return;

    const exactProduct =
      products.find((p) => p.sku.toUpperCase() === raw) ??
      (filteredProducts.length === 1 ? filteredProducts[0] : undefined);

    if (!exactProduct) {
      setFeedback({
        type: 'error',
        text: \`SKU "\${raw}" tidak ditemukan di katalog.\`,
      });
      return;
    }

    handleAddProduct(exactProduct);
    setSearchQuery('');
  };

  const handleCheckout = () => {
    if (cart.length === 0 || checkoutMutation.isPending) return;
    if (!currentUser) {
      setFeedback({
        type: 'error',
        text: 'Silakan login terlebih dahulu di pojok kanan atas sebelum membayar.',
      });
      return;
    }
    setFeedback(null);
    checkoutMutation.mutate({
      items: cart.map((item) => ({ sku: item.sku, qty: item.qty })),
      paymentMethod: 'CASH',
    });
  };

  return (
    <PosLayout
      products={filteredProducts}
      cart={cart}
      summary={summary}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      onScanSubmit={handleScanSubmit}
      onAddProduct={handleAddProduct}
      onChangeQty={handleChangeQty}
      onClearCart={() => setCart([])}
      onCheckout={handleCheckout}
      isLoadingProducts={productsQuery.isLoading}
      productsError={
        productsQuery.error instanceof Error ? productsQuery.error.message : null
      }
      onRetryProducts={() => void productsQuery.refetch()}
      isSubmitting={checkoutMutation.isPending}
      feedbackMessage={feedback}
      searchInputRef={searchInputRef}
      headerSlot={
        <LoginPanel
          currentUser={currentUser}
          onLogin={handleLogin}
          onLogout={handleLogout}
        />
      }
    />
  );
}`,
          },
        ],
        verification:
          'Buka `http://localhost:3000`, login dan lakukan 1 transaksi: angka sisa stok langsung menyegar otomatis berkat `invalidateQueries(["products"])`.',
      },
      {
        id: 'p7-lab-4',
        title:
          'Uji Serangan Webhook Palsu (401) vs Webhook Resmi Ber-HMAC lewat PowerShell & Commit',
        goal: 'Membuktikan bahwa tembakan webhook tanpa segel HMAC asli ditolak 401, sedangkan segel HMAC-SHA256 resmi diterima oleh verifikator kriptografi server.',
        terminalBlocks: [
          {
            label:
              'Blok 1 (Tab Terminal 3) — Simulasi Peretas Menembak Webhook dengan Segel Palsu (Ditolak 401)',
            shellType: 'powershell',
            command: `[IO.File]::WriteAllText("$PWD\\webhook-fake.json", '{"invoiceNumber":"INV-UJI-001","status":"PAID"}', [Text.UTF8Encoding]::new($false))
curl.exe -i -X POST http://localhost:4000/api/webhooks/qris -H "Content-Type: application/json" -H "x-qris-signature: segel_palsu_buatan_hacker" --data-binary "@webhook-fake.json"
Remove-Item webhook-fake.json -ErrorAction SilentlyContinue`,
          },
          {
            label:
              'Blok 2 (Tab Terminal 3) — Tulis File JSON Tanpa BOM, Hitung HMAC dari Byte File yang SAMA & Kirim',
            shellType: 'powershell',
            command: `[IO.File]::WriteAllText("$PWD\\webhook-body.json", '{"invoiceNumber":"INV-TIDAK-ADA","status":"PAID"}', [Text.UTF8Encoding]::new($false))
$bytes = [IO.File]::ReadAllBytes("$PWD\\webhook-body.json")
$hmac = New-Object System.Security.Cryptography.HMACSHA256
$hmac.Key = [Text.Encoding]::UTF8.GetBytes('whsec_tokokarsa_lokal_2026')
$sig = ($hmac.ComputeHash($bytes) | ForEach-Object { $_.ToString('x2') }) -join ''
curl.exe -i -X POST http://localhost:4000/api/webhooks/qris -H "Content-Type: application/json" -H "x-qris-signature: $sig" --data-binary "@webhook-body.json"
Remove-Item webhook-body.json -ErrorAction SilentlyContinue`,
            breakdowns: [
              {
                command: '[IO.File]::ReadAllBytes + HMACSHA256 + --data-binary "@webhook-body.json"',
                meaning:
                  'Menghitung segel HMAC-SHA256 dari byte file yang PERSIS SAMA dengan yang dikirim curl.exe (anti rusak tanda kutip PowerShell 5.1 & anti mismatch BOM/CRLF). Server memvalidasi segel sebagai sah lalu membalas 404 ORDER_NOT_FOUND untuk INV-TIDAK-ADA.',
              },
            ],
          },
          {
            label: 'Blok 3 (Tab Terminal 3 — Kembali ke akar tokokarsa-pos) — Cek Tipe & Commit',
            shellType: 'powershell',
            command: `cd ..
npm --prefix server run typecheck
npm --prefix client run typecheck
git add .
git commit -m "feat(phase-7): integrate zod validation, hmac qris webhook, and tanstack query"`,
          },
        ],
        verification:
          'Blok 1 ditolak `401 INVALID_WEBHOOK_SIGNATURE`, Blok 2 lolos pengecekan HMAC (`404 ORDER_NOT_FOUND`), dan kedua proyek bebas error TypeScript.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: '401 INVALID_WEBHOOK_SIGNATURE padahal sudah menghitung HMAC',
        cause: 'WEBHOOK_SECRET di server/.env belum disetel ke whsec_tokokarsa_lokal_2026 atau server Express belum di-restart setelah mengedit .env.',
        fix: 'Pastikan baris `WEBHOOK_SECRET=whsec_tokokarsa_lokal_2026` ada di `server/.env`, lalu tekan Ctrl+C dan jalankan `npm run dev` ulang di Tab Terminal 1.',
      },
    ],
  },

  // ============================================================================
  // FASE 08 — UNIT TEST VITEST, MULTI-STAGE DOCKERFILE & PIPELINE CI GITHUB ACTIONS
  // ============================================================================
  8: {
    title: 'Pasang Unit Test Otomatis Vitest, Multi-Stage Dockerfile & Pipeline CI/CD GitHub Actions',
    subtitle:
      'Kita memasang sabuk pengaman rekayasa produksi: pengujian otomatis logika keranjang dengan Vitest, pengemasan satu pintu produksi dengan Multi-Stage Dockerfile, dan robot pemeriksa otomatis GitHub Actions.',
    projectFolderStatus:
      'Tahap 08 · Terlindungi Unit Test Vitest + Siap Kontainer Docker + CI GitHub Actions',
    folderTree: `tokokarsa-pos/
├── .dockerignore
├── Dockerfile                         # Multi-stage build (Client dist + Server bundle)
├── .github/
│   └── workflows/
│       └── ci.yml                     # Robot CI: Typecheck + Vitest + Production Build
├── server/src/
│   └── index.ts                       # Menyajikan aset statis public/ saat NODE_ENV=production
└── client/src/utils/
    └── cartMath.test.ts               # Pengujian otomatis matematika Rupiah & batas stok`,
    prerequisites: ['Fase 07 selesai dengan `typecheck` bersih di `server/` dan `client/`'],
    steps: [
      {
        id: 'p8-lab-1',
        title:
          'Instal Vitest di client/ & Tulis Unit Test Otomatis Matematika Keranjang (cartMath.test.ts)',
        goal: 'Memasang mesin uji cepat Vitest dan memverifikasi imutabilitas keranjang, batas maksimum stok, penghapusan baris qty <= 0, serta perhitungan PPN 11% bulat.',
        whyArchitecturally:
          'Unit test pada fungsi bisnis murni berjalan dalam hitungan milidetik dan langsung menggagalkan build bila suatu saat ada perubahan kode yang merusak rumus uang.',
        terminalBlocks: [
          {
            label: 'Blok 1 (Tab Terminal 3 — Masuk ke tokokarsa-pos/client) — Instal Vitest',
            shellType: 'powershell',
            command: `cd client
npm install -D vitest@^5.1.0`,
            warningNote:
              'Terverifikasi kompatibel dengan Vite 8: vitest@5.1.x mendukung peer dependency vite ^6.4.0 || ^7.0.0 || ^8.0.0, dan @tailwindcss/vite@4.3.x mendukung vite ^5.2.0 || ^6 || ^7 || ^8.',
          },
          {
            label:
              'Blok 2 (Tab Terminal 3 di tokokarsa-pos/client) — Jalankan SETELAH Menyimpan cartMath.test.ts!',
            shellType: 'powershell',
            command: `npm test`,
          },
        ],
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/client/src/utils/cartMath.test.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file pengujian otomatis ini tepat di sebelah cartMath.ts di dalam client/src/utils/.',
            code: `import { describe, expect, it } from 'vitest';
import type { CartItem, Product } from '../types/pos';
import { addItemToCart, calculateCartSummary, updateItemQty } from './cartMath';

const SAMPLE_PRODUCT: Product = {
  id: 1,
  sku: 'KOPI-001',
  name: 'Kopi Susu Gula Aren',
  price: 18000,
  stock: 2,
};

describe('cartMath domain rules', () => {
  it('menambah produk secara imutabel tanpa memutasi array asal dan menahan di batas stok', () => {
    const initial: CartItem[] = [];
    const first = addItemToCart(initial, SAMPLE_PRODUCT);
    const second = addItemToCart(first, SAMPLE_PRODUCT);
    const thirdOverStock = addItemToCart(second, SAMPLE_PRODUCT);

    expect(initial).toHaveLength(0);
    expect(first[0]?.qty).toBe(1);
    expect(second[0]?.qty).toBe(2);
    expect(thirdOverStock[0]?.qty).toBe(2);
  });

  it('menghapus item dari keranjang ketika kuantitas diubah menjadi 0 atau negatif', () => {
    const cart = addItemToCart([], SAMPLE_PRODUCT);
    const afterRemove = updateItemQty(cart, 'KOPI-001', 0);

    expect(afterRemove).toHaveLength(0);
  });

  it('menghitung subtotal, PPN 11% bulat, dan grandTotal secara presisi', () => {
    const cart = updateItemQty(addItemToCart([], SAMPLE_PRODUCT), 'KOPI-001', 2, 5);
    const summary = calculateCartSummary(cart);

    expect(summary.totalQty).toBe(2);
    expect(summary.subtotal).toBe(36000);
    expect(summary.taxAmount).toBe(3960);
    expect(summary.grandTotal).toBe(39960);
  });
});`,
          },
        ],
        verification:
          '`npm test` (`vitest run`) keluar hijau dengan `1 passed (3 tests)` dalam waktu kurang dari 2 detik!',
      },
      {
        id: 'p8-lab-2',
        title:
          'Siapkan Mode Produksi Satu Pintu di server/src/index.ts, .dockerignore & Multi-Stage Dockerfile',
        goal: 'Mengatur agar server Express otomatis menyajikan hasil build React (folder public/) saat NODE_ENV=production, serta menyediakan resep kontainer produksi Multi-Stage yang ramping dan aman (non-root user).',
        whyArchitecturally:
          'Menyajikan bundel statis React dan endpoint /api dari satu proses Express yang sama di produksi menghilangkan kebutuhan dua domain terpisah serta menghapus kerumitan CORS lintas domain.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/server/src/index.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi server/src/index.ts untuk menambahkan penyajian folder statis public/ saat berjalan di lingkungan produksi.',
            code: `import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import { pool } from './db';
import { errorHandler } from './middleware/errorHandler';
import { saveRawBody } from './rawBody';
import { authRouter } from './routes/authRoutes';
import { posRouter } from './routes/posRoutes';
import { webhookRouter } from './routes/webhookRoutes';

const app = express();
const PORT = Number(process.env.PORT ?? 4000);
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN ?? 'http://localhost:3000';

app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(cookieParser());
app.use(
  express.json({
    verify: (req, _res, buf) => {
      saveRawBody(req, buf);
    },
  })
);

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({
      status: 'ok',
      service: 'tokokarsa-api',
      database: 'connected',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown database error';
    res.status(503).json({
      status: 'error',
      database: 'disconnected',
      detail: message,
    });
  }
});

app.use('/api/auth', authRouter);
app.use('/api/webhooks', webhookRouter);
app.use('/api', posRouter);

if (process.env.NODE_ENV === 'production') {
  const currentDir = path.dirname(fileURLToPath(import.meta.url));
  const publicDir = path.resolve(currentDir, '../public');
  app.use(express.static(publicDir));
  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api')) {
      res.sendFile(path.join(publicDir, 'index.html'));
      return;
    }
    next();
  });
}

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(\`[SERVER] Express siap di http://localhost:\${PORT}\`);
});`,
          },
          {
            filePath: 'tokokarsa-pos/.dockerignore',
            language: 'gitignore',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file .dockerignore di akar folder tokokarsa-pos/ agar node_modules lokal dan rahasia .env tidak pernah masuk ke dalam image Docker.',
            code: `**/node_modules
**/dist
.git
**/.env
*.log`,
          },
          {
            filePath: 'tokokarsa-pos/Dockerfile',
            language: 'dockerfile',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file bernama persis Dockerfile (tanpa ekstensi) di akar folder tokokarsa-pos/.',
            code: `# Tahap 1: Build bundel statis frontend React + Vite
FROM node:22-alpine AS client-builder
WORKDIR /build/client
COPY client/package*.json ./
RUN npm ci
COPY client/ ./
RUN npm run build

# Tahap 2: Cek tipe & bundel kode server TypeScript menjadi ESM produksi
FROM node:22-alpine AS server-builder
WORKDIR /build/server
COPY server/package*.json ./
RUN npm ci
COPY server/ ./
RUN npm run typecheck
RUN ./node_modules/.bin/esbuild src/index.ts --bundle --platform=node --format=esm --packages=external --outfile=dist/index.mjs

# Tahap 3: Image produksi ramping & non-root
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY server/package*.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=server-builder /build/server/dist ./dist
COPY --from=server-builder /build/server/db ./db
COPY --from=client-builder /build/client/dist ./public
USER node
EXPOSE 4000
CMD ["node", "dist/index.mjs"]`,
          },
        ],
        terminalBlocks: [
          {
            label:
              'Blok 1 (Tab Terminal 3 di akar tokokarsa-pos) — Pastikan esbuild Terdaftar & Uji Build Image Docker',
            shellType: 'powershell',
            command: `npm --prefix server install -D esbuild
docker build -t tokokarsa-pos .`,
            warningNote:
              'Lewati perintah docker build/run hanya jika laptop Anda tidak memasang Docker Desktop (Jalur A Windows Native). Pastikan esbuild tetap terdaftar di server/package.json agar Dockerfile selalu deterministik.',
          },
          {
            label:
              'Blok 2 (PowerShell) — Jalankan Kontainer Produksi Tersambung ke PostgreSQL Lokal',
            shellType: 'powershell',
            command: `docker run --rm -p 4000:4000 -e DATABASE_URL=postgresql://tokokarsa:rahasia_lokal@host.docker.internal:5432/tokokarsa_dev -e WEBHOOK_SECRET=whsec_tokokarsa_lokal_2026 tokokarsa-pos`,
            breakdowns: [
              {
                command: 'host.docker.internal:5432',
                meaning:
                  'Alamat khusus dari dalam kontainer Docker untuk menjangkau PostgreSQL yang sedang berjalan di komputer Windows host Anda. Matikan dulu Tab Terminal 1 (Express dev) agar port 4000 tidak bentrok!',
              },
            ],
          },
        ],
        verification:
          'Ketiga file kesiapan kontainer tersimpan rapi; jika Docker Desktop aktif, `docker build` sukses dan `http://localhost:4000/api/health` menjawab 200 OK dari dalam kontainer.',
      },
      {
        id: 'p8-lab-3',
        title:
          'Pasang Pipeline CI GitHub Actions (.github/workflows/ci.yml) & Jalankan 4 Gerbang Verifikasi',
        goal: 'Membuat konfigurasi robot pemeriksa kualitas otomatis untuk GitHub, lalu menjalankan keempat gerbangnya langsung di laptop Anda.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/.github/workflows/ci.yml',
            language: 'yaml',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat folder .github di akar tokokarsa-pos/, buat subfolder workflows di dalamnya, lalu simpan file ci.yml berikut.',
            code: `name: TokoKarsa POS Quality Gate

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22

      - name: Install & Typecheck Server
        working-directory: server
        run: |
          npm ci
          npm run typecheck

      - name: Install, Typecheck, Test & Build Client
        working-directory: client
        run: |
          npm ci
          npm run typecheck
          npm test
          npm run build`,
          },
        ],
        terminalBlocks: [
          {
            label:
              'Blok 1 (Tab Terminal 3 — Kembali ke akar tokokarsa-pos) — Jalankan 4 Gerbang CI Lokal & Commit',
            shellType: 'powershell',
            command: `cd ..
npm --prefix server run typecheck
npm --prefix client run typecheck
npm --prefix client test
npm --prefix client run build
git add .
git commit -m "chore(phase-8): add vitest domain unit tests, multi-stage dockerfile, and github actions ci"`,
          },
          {
            label:
              'Blok 2 (PowerShell) — Hubungkan ke Repositori GitHub Baru & Push agar CI Benar-Benar Jalan',
            shellType: 'powershell',
            command: `git remote add origin https://github.com/USERNAME_ANDA/tokokarsa-pos.git
git push -u origin main`,
            warningNote:
              'Buat dulu repositori kosong bernama "tokokarsa-pos" di github.com (tanpa mencentang README/.gitignore), lalu ganti USERNAME_ANDA dengan username GitHub Anda. Setelah push, buka tab Actions di GitHub untuk melihat centang hijau CI!',
          },
        ],
        verification:
          'Keempat gerbang (`server typecheck`, `client typecheck`, `client test`, dan `client build`) sukses 100%, commit Fase 08 tercatat, dan tab **Actions** di repositori GitHub menampilkan workflow hijau setelah `git push`.',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'client/dist ikut muncul saat mengetik git status',
        cause: 'File .gitignore di akar proyek belum mencantumkan dist/.',
        fix: 'Pastikan `dist/` ada di dalam `tokokarsa-pos/.gitignore` seperti yang sudah kita buat pada Fase 00.',
      },
    ],
  },

  // ============================================================================
  // FASE 09 — CAPSTONE VERTICAL SLICE: SPEC-FIRST & LAPORAN OMZET HARIAN OWNER
  // ============================================================================
  9: {
    title: 'Capstone Spec-First & Vertical Slice: Bangun Fitur Laporan Omzet Harian Khusus Owner',
    subtitle:
      'Sebagai ujian puncak kelulusan rekayasa web utuh, Anda menulis spesifikasi kontrak fitur (ARCHITECTURE_SPEC.md), lalu merakit satu fitur baru menembus PostgreSQL -> Express RBAC OWNER -> Komponen Kartu Analitik React!',
    projectFolderStatus:
      'Tahap 09 · Aplikasi Full-Stack TokoKarsa POS Utuh (Katalog + Transaksi ACID + Auth RBAC + Webhook HMAC + Laporan Owner)',
    folderTree: `tokokarsa-pos/
├── ARCHITECTURE_SPEC.md               # Kontrak Spec-First (PRD + SQL + REST API)
├── server/src/
│   ├── routes/
│   │   └── reportRoutes.ts            # GET /api/reports/daily (Khusus peran OWNER)
│   └── index.ts                       # Mendaftarkan /api/reports
└── client/src/
    ├── types/pos.ts                   # Ditambah kontrak DailyReport
    ├── components/
    │   └── DailyReportCard.tsx        # Kartu analitik omzet harian + pemilih tanggal
    └── App.tsx                        # Menampilkan DailyReportCard saat login sebagai OWNER`,
    prerequisites: [
      'Fase 08 selesai (seluruh gerbang TypeScript, Vitest, dan Vite Build lulus)',
    ],
    steps: [
      {
        id: 'p9-lab-1',
        title:
          'Tulis Dokumen Kontrak Spesifikasi Fitur (tokokarsa-pos/ARCHITECTURE_SPEC.md)',
        goal: 'Mengunci aturan bisnis, batasan indeks SQL, keamanan RBAC, dan bentuk JSON endpoint sebelum menulis satu baris pun kode implementasi.',
        whyArchitecturally:
          'Dokumen kontrak 1 halaman ini adalah cetak biru resmi seorang Arsitek Perangkat Lunak—baik saat bekerja bersama rekan tim maupun saat mengarahkan asisten AI agar tidak menghasilkan kode asal jalan.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/ARCHITECTURE_SPEC.md',
            language: 'markdown',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Simpan dokumen spesifikasi ini di akar folder tokokarsa-pos/ARCHITECTURE_SPEC.md.',
            code: `# Spesifikasi Vertical Slice: Laporan Ringkasan Omzet Harian Owner

## 1. Tujuan & Aturan Bisnis
- Menyediakan ringkasan jumlah nota lunas (\`PAID\`) dan total omzet kotor Rupiah pada tanggal tertentu.
- Hanya pengguna terautentikasi dengan jabatan **\`OWNER\`** yang berhak mengakses data ini.
- Pengguna tidak login wajib ditolak \`401\`, dan pengguna \`CASHIER\` wajib ditolak \`403\` di sisi server.
- Jika belum ada transaksi lunas pada tanggal tersebut, angka omzet wajib kembali \`0\` (bukan \`null\`).

## 2. Strategi Query PostgreSQL Ramah Indeks
- Memanfaatkan indeks \`idx_orders_created_at\` dengan rentang waktu \`created_at >= start AND created_at < next_day\` (pantang membungkus kolom dengan \`DATE(created_at)\` agar B-Tree Index tetap terpakai).
- Menggunakan \`COUNT(*)::int\` dan \`COALESCE(SUM(total_amount), 0)::int\` agar tipe kembalian murni \`number\`.

## 3. Kontrak REST API
- **Endpoint**: \`GET /api/reports/daily?date=YYYY-MM-DD\`
- **Middleware**: \`requireAuth\`, \`requireRole('OWNER')\`
- **Validasi**: Zod regex \`^\\d{4}-\\d{2}-\\d{2}$\` (default tanggal hari ini bila dikosongkan).
- **Respons 200 OK**:
  \`\`\`json
  {
    "data": {
      "reportDate": "2026-12-19",
      "paidOrderCount": 4,
      "grossRevenue": 159840
    }
  }
  \`\`\``,
          },
        ],
        verification: 'Dokumen `ARCHITECTURE_SPEC.md` tersimpan di akar repositori.',
      },
      {
        id: 'p9-lab-2',
        title:
          'Bangun Endpoint Backend GET /api/reports/daily Khusus OWNER (reportRoutes.ts & index.ts)',
        goal: 'Mengimplementasikan rute agregasi laporan harian sesuai spesifikasi kontrak dan mendaftarkannya di server/src/index.ts.',
        whyArchitecturally:
          'Keamanan RBAC ditegakkan langsung pada router Express memakai requireRole("OWNER") sehingga kasir tidak mungkin membocorkan omzet toko meskipun memanggil API lewat curl.exe.',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/server/src/routes/reportRoutes.ts',
            language: 'ts',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat file reportRoutes.ts di dalam tokokarsa-pos/server/src/routes/.',
            code: `import { Router } from 'express';
import { z } from 'zod';
import { pool } from '../db';
import { AppError } from '../errors/AppError';
import { requireAuth, requireRole } from '../middleware/auth';

export const reportRouter = Router();

const DateQuerySchema = z
  .string()
  .regex(/^\\d{4}-\\d{2}-\\d{2}$/, 'Format parameter date wajib YYYY-MM-DD');

interface DailySummaryRow {
  paidOrderCount: number;
  grossRevenue: number;
}

function todayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return \`\${year}-\${month}-\${day}\`;
}

reportRouter.get(
  '/daily',
  requireAuth,
  requireRole('OWNER'),
  async (req, res) => {
    const rawDate =
      typeof req.query.date === 'string' && req.query.date.trim().length > 0
        ? req.query.date.trim()
        : todayIsoDate();

    const parsedDate = DateQuerySchema.safeParse(rawDate);
    if (!parsedDate.success) {
      throw new AppError(
        400,
        'INVALID_REPORT_DATE',
        parsedDate.error.issues[0]?.message ?? 'Tanggal laporan tidak valid.'
      );
    }

    const reportDate = parsedDate.data;

    const result = await pool.query<DailySummaryRow>(
      \`SELECT
         COUNT(*)::int AS "paidOrderCount",
         COALESCE(SUM(total_amount), 0)::int AS "grossRevenue"
       FROM orders
       WHERE status = 'PAID'
         AND created_at >= ($1::date)::timestamptz
         AND created_at < (($1::date + INTERVAL '1 day'))::timestamptz\`,
      [reportDate]
    );

    const row = result.rows[0] ?? { paidOrderCount: 0, grossRevenue: 0 };

    res.status(200).json({
      data: {
        reportDate,
        paidOrderCount: row.paidOrderCount,
        grossRevenue: row.grossRevenue,
      },
    });
  }
);`,
          },
          {
            filePath: 'tokokarsa-pos/server/src/index.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi server/src/index.ts versi final lengkap ini untuk mendaftarkan /api/reports.',
            code: `import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import { pool } from './db';
import { errorHandler } from './middleware/errorHandler';
import { saveRawBody } from './rawBody';
import { authRouter } from './routes/authRoutes';
import { posRouter } from './routes/posRoutes';
import { reportRouter } from './routes/reportRoutes';
import { webhookRouter } from './routes/webhookRoutes';

const app = express();
const PORT = Number(process.env.PORT ?? 4000);
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN ?? 'http://localhost:3000';

app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(cookieParser());
app.use(
  express.json({
    verify: (req, _res, buf) => {
      saveRawBody(req, buf);
    },
  })
);

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({
      status: 'ok',
      service: 'tokokarsa-api',
      database: 'connected',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown database error';
    res.status(503).json({
      status: 'error',
      database: 'disconnected',
      detail: message,
    });
  }
});

app.use('/api/auth', authRouter);
app.use('/api/webhooks', webhookRouter);
app.use('/api/reports', reportRouter);
app.use('/api', posRouter);

if (process.env.NODE_ENV === 'production') {
  const currentDir = path.dirname(fileURLToPath(import.meta.url));
  const publicDir = path.resolve(currentDir, '../public');
  app.use(express.static(publicDir));
  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api')) {
      res.sendFile(path.join(publicDir, 'index.html'));
      return;
    }
    next();
  });
}

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(\`[SERVER] Express siap di http://localhost:\${PORT}\`);
});`,
          },
        ],
        verification: 'Server Express di Tab Terminal 1 me-reload bersih dengan rute `/api/reports/daily` aktif.',
      },
      {
        id: 'p9-lab-3',
        title:
          'Bangun Komponen Kartu Laporan Owner (DailyReportCard.tsx) & Sambungkan di App.tsx',
        goal: 'Menampilkan ringkasan omzet harian live di bagian atas meja kasir khusus ketika pengguna login menggunakan akun OWNER.',
        whyArchitecturally:
          'Saat checkoutMutation sukses, kita memanggil invalidateQueries(["daily-report"]) sekaligus invalidateQueries(["products"]) sehingga begitu Owner melakukan transaksi, angka total omzet harian di atas layar langsung bertambah detik itu juga!',
        fileSnippets: [
          {
            filePath: 'tokokarsa-pos/client/src/types/pos.ts',
            language: 'ts',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi client/src/types/pos.ts versi final lengkap dengan kontrak DailyReport.',
            code: `export type UserRole = 'CASHIER' | 'OWNER';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

export interface Product {
  id: number;
  sku: string;
  name: string;
  price: number;
  stock: number;
}

export interface CartItem {
  productId: number;
  sku: string;
  name: string;
  unitPrice: number;
  qty: number;
}

export interface CartSummary {
  totalQty: number;
  subtotal: number;
  taxAmount: number;
  grandTotal: number;
}

export interface CreateOrderPayload {
  items: Array<{
    sku: string;
    qty: number;
  }>;
  paymentMethod?: 'CASH' | 'QRIS';
}

export interface OrderReceipt {
  orderId: number;
  invoiceNumber: string;
  status: 'PENDING' | 'PAID' | 'VOID';
  totalAmount: number;
  createdAt: string;
}

export interface DailyReport {
  reportDate: string;
  paidOrderCount: number;
  grossRevenue: number;
}`,
          },
          {
            filePath: 'tokokarsa-pos/client/src/components/DailyReportCard.tsx',
            language: 'tsx',
            actionLabel: 'BUAT FILE BARU',
            instruction:
              'Buat komponen DailyReportCard.tsx di dalam tokokarsa-pos/client/src/components/.',
            code: `import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { fetchJson } from '../api/http';
import type { DailyReport } from '../types/pos';
import { formatRupiah } from '../utils/cartMath';

function getTodayLocalIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return \`\${year}-\${month}-\${day}\`;
}

export function DailyReportCard() {
  const [selectedDate, setSelectedDate] = useState<string>(getTodayLocalIso);

  const reportQuery = useQuery({
    queryKey: ['daily-report', selectedDate],
    queryFn: async () => {
      const res = await fetchJson<{ data: DailyReport }>(
        \`/api/reports/daily?date=\${encodeURIComponent(selectedDate)}\`
      );
      return res.data;
    },
  });

  return (
    <section
      aria-label="Ringkasan Omzet Harian Owner"
      className="rounded-xl border border-teal-300 bg-teal-50/70 p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-teal-800">
            Panel Eksekutif OWNER · Laporan Real-Time PostgreSQL
          </span>
          <h2 className="text-base font-bold text-slate-900">
            Ringkasan Omzet Harian TokoKarsa
          </h2>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <label htmlFor="report-date" className="font-semibold text-slate-700">
            Tanggal:
          </label>
          <input
            id="report-date"
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs"
          />
        </div>
      </div>

      {reportQuery.isLoading ? (
        <p className="mt-3 text-xs text-slate-600">Menghitung agregasi transaksi...</p>
      ) : reportQuery.error instanceof Error ? (
        <p className="mt-3 text-xs font-semibold text-red-700">
          {reportQuery.error.message}
        </p>
      ) : (
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-teal-200 bg-white p-3">
            <span className="text-xs text-slate-500">Jumlah Transaksi Lunas (PAID)</span>
            <p className="mt-0.5 font-mono text-lg font-bold tabular-nums text-slate-900">
              {reportQuery.data?.paidOrderCount ?? 0} Nota
            </p>
          </div>
          <div className="rounded-lg border border-teal-200 bg-white p-3">
            <span className="text-xs text-slate-500">Total Omzet Kotor (Termasuk PPN)</span>
            <p className="mt-0.5 font-mono text-lg font-bold tabular-nums text-teal-800">
              {formatRupiah(reportQuery.data?.grossRevenue ?? 0)}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}`,
          },
          {
            filePath: 'tokokarsa-pos/client/src/App.tsx',
            language: 'tsx',
            actionLabel: 'TIMPA SELURUH ISI FILE',
            instruction:
              'Timpa seluruh isi client/src/App.tsx versi puncak Capstone yang menyatukan Login RBAC, Katalog TanStack Query, Keranjang, dan Kartu Laporan Owner.',
            code: `import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { fetchJson } from './api/http';
import { DailyReportCard } from './components/DailyReportCard';
import { LoginPanel } from './components/LoginPanel';
import { PosLayout } from './components/PosLayout';
import { useBarcodeShortcut } from './hooks/useBarcodeShortcut';
import type {
  AuthUser,
  CartItem,
  CreateOrderPayload,
  OrderReceipt,
  Product,
} from './types/pos';
import {
  addItemToCart,
  calculateCartSummary,
  formatRupiah,
  updateItemQty,
} from './utils/cartMath';

export default function App() {
  const queryClient = useQueryClient();
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  useBarcodeShortcut(searchInputRef);

  useEffect(() => {
    fetchJson<{ data: AuthUser }>('/api/auth/me')
      .then((res) => setCurrentUser(res.data))
      .catch(() => setCurrentUser(null));
  }, []);

  const productsQuery = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const res = await fetchJson<{ data: Product[] }>('/api/products');
      return res.data;
    },
  });

  const checkoutMutation = useMutation({
    mutationFn: async (payload: CreateOrderPayload) => {
      const res = await fetchJson<{ data: OrderReceipt }>('/api/orders', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      return res.data;
    },
    onSuccess: async (receipt) => {
      setCart([]);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['products'] }),
        queryClient.invalidateQueries({ queryKey: ['daily-report'] }),
      ]);
      setFeedback({
        type: 'success',
        text: \`Nota \${receipt.invoiceNumber} sukses (\${receipt.status})! Total: \${formatRupiah(receipt.totalAmount)}\`,
      });
    },
    onError: (err: unknown) => {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal memproses pesanan.',
      });
    },
  });

  const products = productsQuery.data ?? [];

  const handleLogin = async (email: string, password: string) => {
    const res = await fetchJson<{ data: AuthUser }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setCurrentUser(res.data);
    setFeedback({
      type: 'success',
      text: \`Selamat bertugas, \${res.data.name} (\${res.data.role})!\`,
    });
  };

  const handleLogout = async () => {
    await fetchJson<{ data: { loggedOut: boolean } }>('/api/auth/logout', {
      method: 'POST',
    });
    setCurrentUser(null);
    setFeedback(null);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = normalizedQuery
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(normalizedQuery) ||
          p.sku.toLowerCase().includes(normalizedQuery)
      )
    : products;

  const summary = calculateCartSummary(cart);

  const handleAddProduct = (product: Product) => {
    setFeedback(null);
    setCart((prev) => addItemToCart(prev, product));
  };

  const handleChangeQty = (sku: string, nextQty: number) => {
    const product = products.find((p) => p.sku === sku);
    setCart((prev) => updateItemQty(prev, sku, nextQty, product?.stock));
  };

  const handleScanSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const raw = searchQuery.trim().toUpperCase();
    if (!raw) return;

    const exactProduct =
      products.find((p) => p.sku.toUpperCase() === raw) ??
      (filteredProducts.length === 1 ? filteredProducts[0] : undefined);

    if (!exactProduct) {
      setFeedback({
        type: 'error',
        text: \`SKU "\${raw}" tidak ditemukan di katalog.\`,
      });
      return;
    }

    handleAddProduct(exactProduct);
    setSearchQuery('');
  };

  const handleCheckout = () => {
    if (cart.length === 0 || checkoutMutation.isPending) return;
    if (!currentUser) {
      setFeedback({
        type: 'error',
        text: 'Silakan login terlebih dahulu di pojok kanan atas sebelum membayar.',
      });
      return;
    }
    setFeedback(null);
    checkoutMutation.mutate({
      items: cart.map((item) => ({ sku: item.sku, qty: item.qty })),
      paymentMethod: 'CASH',
    });
  };

  return (
    <PosLayout
      products={filteredProducts}
      cart={cart}
      summary={summary}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      onScanSubmit={handleScanSubmit}
      onAddProduct={handleAddProduct}
      onChangeQty={handleChangeQty}
      onClearCart={() => setCart([])}
      onCheckout={handleCheckout}
      isLoadingProducts={productsQuery.isLoading}
      productsError={
        productsQuery.error instanceof Error ? productsQuery.error.message : null
      }
      onRetryProducts={() => void productsQuery.refetch()}
      isSubmitting={checkoutMutation.isPending}
      feedbackMessage={feedback}
      searchInputRef={searchInputRef}
      headerSlot={
        <LoginPanel
          currentUser={currentUser}
          onLogin={handleLogin}
          onLogout={handleLogout}
        />
      }
      topBannerSlot={currentUser?.role === 'OWNER' ? <DailyReportCard /> : null}
    />
  );
}`,
          },
        ],
        verification:
          'Buka `http://localhost:3000`: saat login sebagai **Kasir** (`Klik Isi Kasir -> Masuk Sesi`), panel Laporan Eksekutif tersembunyi. Klik **Keluar**, lalu klik **Isi Owner -> Masuk Sesi**: panel **Ringkasan Omzet Harian TokoKarsa** langsung muncul menampilkan jumlah nota dan omzet Rupiah hari ini—dan saat Anda menambah transaksi baru, angka omzetnya langsung naik secara real-time!',
      },
      {
        id: 'p9-lab-4',
        title:
          'Uji RBAC Kasir (403) vs Owner (200), Jalankan Audit Akhir Produksi & Final Commit',
        goal: 'Memverifikasi pembatasan hak akses laporan di server, memastikan 0 penggunaan tipe any, serta lulus seluruh pemeriksaan tipe, unit test, dan production build.',
        terminalBlocks: [
          {
            label:
              'Blok 1 (Tab Terminal 3 di akar tokokarsa-pos) — Jalankan Seluruh Gerbang Kualitas Produksi Final',
            shellType: 'powershell',
            command: `npm --prefix server run typecheck
npm --prefix client run typecheck
npm --prefix client test
npm --prefix client run build`,
          },
          {
            label: 'Blok 2 (Tab Terminal 3) — Kunci Commit Puncak Capstone Fase 09',
            shellType: 'powershell',
            command: `git status
git add .
git commit -m "feat(phase-9): deliver owner daily revenue vertical slice and architecture spec"`,
          },
        ],
        verification:
          'Seluruh pemeriksaan lulus 100% hijau dan Anda resmi merampungkan pembangunan aplikasi web full-stack TokoKarsa POS dari folder kosong hingga arsitektur siap produksi!',
      },
    ],
    troubleshooting: [
      {
        errorSignature: 'Akses ditolak: fitur ini hanya untuk peran OWNER (HTTP 403)',
        cause: 'Sedang login menggunakan akun kasir@tokokarsa.id ketika memanggil /api/reports/daily.',
        fix: 'Itu bukti RBAC Anda bekerja sempurna! Klik Keluar di kanan atas lalu login memakai akun owner@tokokarsa.id (password: owner12345).',
      },
    ],
  },
};
