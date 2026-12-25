import { useState } from 'react';

interface SimulatorProps {
  onInteract: () => void;
}

type ConnectionMode = 'vite-proxy' | 'cors-whitelist' | 'cors-missing' | 'cors-mismatch';
type DbEnvConfig = 'valid' | 'missing-db-url' | 'wrong-password';
type EnvAuditId = 'server-env' | 'server-example' | 'client-public' | 'client-secret';

interface EnvAuditScenario {
  id: EnvAuditId;
  filePath: string;
  sample: string;
  safe: boolean;
  badge: string;
  location: string;
  reason: string;
  fix: string;
}

const ENV_AUDIT_SCENARIOS: readonly EnvAuditScenario[] = [
  {
    id: 'server-env',
    filePath: 'server/.env',
    sample: 'DATABASE_URL=postgresql://tokokarsa:rahasia_lokal@localhost:5432/tokokarsa_dev\nALLOWED_ORIGIN=http://localhost:5173',
    safe: true,
    badge: 'AMAN · WAJIB DI .gitignore',
    location: 'Hanya dibaca server Node.js lewat process.env (tidak dikirim ke browser)',
    reason:
      'Kredensial database tetap terkurung di komputer/server backend. Selama file `.env` masuk ke `.gitignore`, password tidak akan bocor ke Git maupun ke browser.',
    fix: 'Pastikan baris `.env` sudah tercantum di file `.gitignore` folder induk dan jangan pernah salin isinya ke chat publik.',
  },
  {
    id: 'server-example',
    filePath: 'server/.env.example',
    sample: 'PORT=4000\nDATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/tokokarsa_dev\nALLOWED_ORIGIN=http://localhost:5173',
    safe: true,
    badge: 'AMAN · BOLEH DI-COMMIT KE GIT',
    location: 'Template dokumentasi di repositori Git (tanpa password asli)',
    reason:
      'Rekan tim atau laptop baru langsung tahu nama variabel wajib apa saja yang harus diisi saat membuat `server/.env` lokal sendiri.',
    fix: 'Perbarui `server/.env.example` setiap kali menambah kunci konfigurasi baru di `server/src/config/env.ts`, tanpa pernah menulis password asli.',
  },
  {
    id: 'client-public',
    filePath: 'client/.env',
    sample: 'VITE_APP_NAME=TokoKarsa POS\nVITE_API_PREFIX=/api/v1',
    safe: true,
    badge: 'AMAN · NILAI PUBLIK BROWSER',
    location: 'Dibundle ke JavaScript browser lewat import.meta.env',
    reason:
      'Semua variabel berawalan `VITE_` memang sengaja terbuka ke browser pengguna. Nama aplikasi dan prefix path `/api/v1` bukan rahasia.',
    fix: 'Gunakan prefix `VITE_` hanya untuk pengaturan tampilan atau URL API publik yang aman dilihat siapa pun di DevTools.',
  },
  {
    id: 'client-secret',
    filePath: 'client/.env',
    sample: 'VITE_DATABASE_URL=postgresql://tokokarsa:rahasia_lokal@localhost:5432/tokokarsa_dev',
    safe: false,
    badge: 'BAHAYA: BOCOR KE BROWSER',
    location: 'Tertulis mentah di dalam file JS hasil build Vite yang diunduh semua pengunjung!',
    reason:
      'Siapa pun cukup membuka DevTools → Sources di browser untuk membaca password PostgreSQL asli toko secara utuh!',
    fix: 'Hapus segera dari `client/.env`. Pindahkan `DATABASE_URL` hanya ke `server/.env` dan biarkan React memanggil `/api/v1/products` lewat Express.',
  },
];

export function Phase0LocalSetupSimulator({ onInteract }: SimulatorProps) {
  const [tab, setTab] = useState<'stack' | 'env'>('stack');
  const [viteRunning, setViteRunning] = useState(true);
  const [expressRunning, setExpressRunning] = useState(true);
  const [pgRunning, setPgRunning] = useState(true);
  const [connectionMode, setConnectionMode] = useState<ConnectionMode>('vite-proxy');
  const [dbEnv, setDbEnv] = useState<DbEnvConfig>('valid');
  const [selectedAudit, setSelectedAudit] = useState<EnvAuditId>('server-env');

  const activeAudit =
    ENV_AUDIT_SCENARIOS.find((item) => item.id === selectedAudit) ?? ENV_AUDIT_SCENARIOS[0];

  const requestTarget =
    connectionMode === 'vite-proxy'
      ? 'http://localhost:5173/api/v1/products (proxy -> :4000)'
      : 'http://localhost:4000/api/v1/products (lintas origin)';

  const diagnosis = (() => {
    if (!viteRunning) {
      return {
        ok: false,
        badge: 'VITE :5173 MATI',
        browserLog: 'This site can’t be reached — localhost:5173 refused to connect.',
        serverLog: '[Express tidak menerima permintaan apa pun karena UI Vite belum berjalan]',
        fix: 'Buka tab terminal di folder `client/` lalu jalankan `npm.cmd run dev` agar Vite aktif di `http://localhost:5173`.',
      };
    }
    if (dbEnv === 'missing-db-url') {
      return {
        ok: false,
        badge: 'BOOT_FATAL (FAIL-FAST)',
        browserLog:
          connectionMode === 'vite-proxy'
            ? 'GET /api/v1/products -> 502 Bad Gateway (proxy ECONNREFUSED 127.0.0.1:4000)'
            : 'GET http://localhost:4000/api/v1/products -> net::ERR_CONNECTION_REFUSED',
        serverLog:
          '[BOOT_FATAL] Environment variable DATABASE_URL wajib diisi! Server menolak menyala di detik ke-0.',
        fix: 'Salin template `server/.env.example` menjadi `server/.env` lewat VS Code (UTF-8), lalu isi `DATABASE_URL` PostgreSQL lokalmu.',
      };
    }
    if (!expressRunning) {
      return {
        ok: false,
        badge: 'ERR_CONNECTION_REFUSED',
        browserLog:
          connectionMode === 'vite-proxy'
            ? 'GET /api/v1/products -> 500/502 (Vite proxy gagal meneruskan ke localhost:4000)'
            : 'GET http://localhost:4000/api/v1/products -> net::ERR_CONNECTION_REFUSED',
        serverLog: '[Proses Express belum dijalankan di tab terminal folder server/]',
        fix: 'Buka tab terminal baru di folder `server/`, lalu jalankan `npm.cmd run dev` agar API mendengar di port `4000`.',
      };
    }
    if (connectionMode === 'cors-missing') {
      return {
        ok: false,
        badge: 'CORS BLOCKED',
        browserLog:
          'Access to fetch at "http://localhost:4000/api/v1/products" from origin "http://localhost:5173" has been blocked by CORS policy: No "Access-Control-Allow-Origin" header is present.',
        serverLog:
          '[INFO] GET /api/v1/products 200 OK (Express menjawab, tetapi browser memblokir hasilnya karena tidak ada header izin CORS)',
        fix: 'Di development gunakan Vite proxy (`/api` -> `http://localhost:4000`), atau di lintas origin pasang middleware `cors()` dengan whitelist eksplisit `ALLOWED_ORIGIN=http://localhost:5173`.',
      };
    }
    if (connectionMode === 'cors-mismatch') {
      return {
        ok: false,
        badge: 'CORS ORIGIN MISMATCH',
        browserLog:
          'CORS policy: The "Access-Control-Allow-Origin" header has value "http://localhost:8080" that is not equal to the supplied origin "http://localhost:5173".',
        serverLog:
          '[WARN] Request dari http://localhost:5173 ditolak karena whitelist ALLOWED_ORIGIN hanya berisi http://localhost:8080.',
        fix: 'Samakan nilai `ALLOWED_ORIGIN` di `server/.env` dengan origin frontend yang tepat (`http://localhost:5173` saat lokal, atau domain HTTPS resmi di produksi).',
      };
    }
    if (!pgRunning) {
      return {
        ok: false,
        badge: 'HTTP 503 · DB ECONNREFUSED',
        browserLog: `GET ${requestTarget} -> 503 Service Unavailable`,
        serverLog:
          '[ERROR] pg.Pool: connect ECONNREFUSED 127.0.0.1:5432 (servis PostgreSQL 16 belum aktif)',
        fix: 'Nyalakan servis PostgreSQL 16 di komputer lokal (atau `Start-Service postgresql-x64-16` di PowerShell Admin) lalu ulangi request.',
      };
    }
    if (dbEnv === 'wrong-password') {
      return {
        ok: false,
        badge: 'HTTP 500 · PG 28P01',
        browserLog:
          `GET ${requestTarget} -> 500 Internal Server Error {"error":{"code":"INTERNAL_ERROR","message":"Terjadi gangguan pada server."}}`,
        serverLog:
          '[ERROR] PG code 28P01: password authentication failed for user "tokokarsa" (detail disembunyikan dari browser)',
        fix: 'Cocokkan password pada `DATABASE_URL` di `server/.env` dengan password user `tokokarsa` di PostgreSQL lokalmu.',
      };
    }
    return {
      ok: true,
      badge: '200 OK · 3 PROSES TERSAMBUNG',
      browserLog:
        connectionMode === 'vite-proxy'
          ? '200 OK (same-origin via Vite proxy /api -> :4000) · data: [{ sku: "KPI-01", price: 45000, stock: 12 }, { sku: "TEH-01", price: 22000, stock: 20 }]'
          : '200 OK (Access-Control-Allow-Origin: http://localhost:5173) · data: [{ sku: "ROT-01", price: 18000, stock: 15 }, { sku: "SUS-01", price: 35000, stock: 8 }]',
      serverLog:
        '[INFO] {"level":"INFO","event":"http_request","method":"GET","path":"/api/v1/products","status":200,"durationMs":4}',
      fix:
        connectionMode === 'vite-proxy'
          ? 'Ideal untuk development lokal! Browser cukup memanggil path relatif `/api/v1/products` tanpa error CORS.'
          : 'Siap untuk lintas origin produksi! Header `Access-Control-Allow-Origin` hanya mengizinkan domain pada whitelist `ALLOWED_ORIGIN`.',
    };
  })();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 border-b border-app-border pb-3">
        <button
          type="button"
          onClick={() => {
            onInteract();
            setTab('stack');
          }}
          className={`rounded px-3 py-1.5 font-mono text-xs font-medium ${
            tab === 'stack'
              ? 'bg-app-primary text-white'
              : 'border border-app-border-strong bg-app-surface text-app-body'
          }`}
        >
          1. Koneksi 3-Proses Lokal (:5173 ↔ :4000 ↔ :5432)
        </button>
        <button
          type="button"
          onClick={() => {
            onInteract();
            setTab('env');
          }}
          className={`rounded px-3 py-1.5 font-mono text-xs font-medium ${
            tab === 'env'
              ? 'bg-app-primary text-white'
              : 'border border-app-border-strong bg-app-surface text-app-body'
          }`}
        >
          2. Audit .env vs .env.example &amp; Prefix VITE_
        </button>
      </div>

      {tab === 'stack' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded border border-app-border bg-app-surface p-3.5 text-xs">
              <p className="font-mono text-[11px] font-semibold uppercase text-app-brand">
                Sakelar 3 Proses di Laptop
              </p>
              <div className="mt-2.5 space-y-2">
                <div className="flex items-center justify-between">
                  <span>Vite Dev Server (:5173)</span>
                  <button
                    type="button"
                    onClick={() => {
                      onInteract();
                      setViteRunning((v) => !v);
                    }}
                    className={`rounded px-2.5 py-1 font-mono text-[11px] font-semibold ${
                      viteRunning
                        ? 'bg-app-success-soft text-app-success'
                        : 'bg-app-danger-soft text-app-danger'
                    }`}
                  >
                    {viteRunning ? 'HIDUP (UP)' : 'MATI (STOPPED)'}
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span>Server Express (:4000)</span>
                  <button
                    type="button"
                    onClick={() => {
                      onInteract();
                      setExpressRunning((v) => !v);
                    }}
                    className={`rounded px-2.5 py-1 font-mono text-[11px] font-semibold ${
                      expressRunning
                        ? 'bg-app-success-soft text-app-success'
                        : 'bg-app-danger-soft text-app-danger'
                    }`}
                  >
                    {expressRunning ? 'HIDUP (UP)' : 'MATI (STOPPED)'}
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span>PostgreSQL 16 (:5432)</span>
                  <button
                    type="button"
                    onClick={() => {
                      onInteract();
                      setPgRunning((v) => !v);
                    }}
                    className={`rounded px-2.5 py-1 font-mono text-[11px] font-semibold ${
                      pgRunning
                        ? 'bg-app-success-soft text-app-success'
                        : 'bg-app-danger-soft text-app-danger'
                    }`}
                  >
                    {pgRunning ? 'HIDUP (UP)' : 'MATI (STOPPED)'}
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded border border-app-border bg-app-surface p-3.5 text-xs">
              <p className="font-mono text-[11px] font-semibold uppercase text-app-brand">
                Mode Sambungan &amp; server/.env
              </p>
              <div className="mt-2 space-y-2">
                <select
                  value={connectionMode}
                  onChange={(e) => {
                    onInteract();
                    setConnectionMode(e.target.value as ConnectionMode);
                  }}
                  className="w-full rounded border border-app-border-strong bg-app-elevated px-2.5 py-1.5 font-mono text-[11px]"
                >
                  <option value="vite-proxy">Dev: Vite Proxy /api → http://localhost:4000</option>
                  <option value="cors-whitelist">
                    Produksi: CORS Whitelist (ALLOWED_ORIGIN=http://localhost:5173)
                  </option>
                  <option value="cors-missing">Salah: Fetch langsung :4000 tanpa cors()</option>
                  <option value="cors-mismatch">
                    Salah: Whitelist beda port (ALLOWED_ORIGIN=http://localhost:8080)
                  </option>
                </select>

                <select
                  value={dbEnv}
                  onChange={(e) => {
                    onInteract();
                    setDbEnv(e.target.value as DbEnvConfig);
                  }}
                  className="w-full rounded border border-app-border-strong bg-app-elevated px-2.5 py-1.5 font-mono text-[11px]"
                >
                  <option value="valid">server/.env: DATABASE_URL &amp; ALLOWED_ORIGIN Valid</option>
                  <option value="missing-db-url">
                    server/.env: DATABASE_URL Kosong (Fail-Fast)
                  </option>
                  <option value="wrong-password">server/.env: Password User tokokarsa Salah</option>
                </select>
              </div>
            </div>
          </div>

          <div className="rounded border border-[#374151] bg-[#070B14] p-4 font-mono text-xs text-[#E5E7EB]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#374151] pb-2">
              <span className="text-[11px] text-[#9CA3AF]">
                Uji fetch(&quot;{requestTarget}&quot;)
              </span>
              <span
                className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                  diagnosis.ok ? 'bg-[#064E3B] text-[#A7F3D0]' : 'bg-[#7F1D1D] text-[#FECACA]'
                }`}
              >
                {diagnosis.badge}
              </span>
            </div>
            <p className="mt-3 text-[11px] text-[#9CA3AF]">[Browser DevTools Console / Network]</p>
            <p className={diagnosis.ok ? 'text-[#A7F3D0]' : 'text-[#FCA5A5]'}>
              {diagnosis.browserLog}
            </p>
            <p className="mt-2.5 text-[11px] text-[#9CA3AF]">[Terminal Server Express :4000]</p>
            <p className="text-[#FDE68A]">{diagnosis.serverLog}</p>
          </div>

          <div className="rounded border border-app-border bg-app-surface p-3.5 text-xs">
            <span className="font-mono text-[11px] font-semibold uppercase text-app-accent">
              Cara Perbaikan di Laptop:{' '}
            </span>
            <span className="text-app-body">{diagnosis.fix}</span>
          </div>
        </div>
      ) : (
        <div className="space-y-4 rounded border border-app-border bg-app-surface p-4 text-xs">
          <div>
            <p className="font-mono text-[11px] uppercase text-app-accent">
              Pilih Skenario File Konfigurasi untuk Diaudit
            </p>
            <p className="mt-0.5 text-app-muted">
              Bandingkan file rahasia server (`.env`), template Git (`.env.example`), dan variabel
              publik browser (`VITE_*`).
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {ENV_AUDIT_SCENARIOS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onInteract();
                  setSelectedAudit(item.id);
                }}
                className={`rounded border px-3 py-2 text-left font-mono text-[11px] transition ${
                  selectedAudit === item.id
                    ? 'border-app-primary bg-app-primary/10 font-semibold text-app-title'
                    : 'border-app-border-strong bg-app-elevated text-app-body hover:bg-app-surface'
                }`}
              >
                <div>{item.filePath}</div>
                <div
                  className={`mt-0.5 text-[10px] ${
                    item.safe ? 'text-app-success' : 'text-app-danger'
                  }`}
                >
                  {item.safe ? 'AMAN' : 'BAHAYA'}
                </div>
              </button>
            ))}
          </div>

          <div className="rounded border border-[#374151] bg-[#070B14] p-4 font-mono text-xs text-[#E5E7EB]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#374151] pb-2">
              <span className="text-[#9CA3AF]">{activeAudit.filePath}</span>
              <span
                className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                  activeAudit.safe ? 'bg-[#064E3B] text-[#A7F3D0]' : 'bg-[#7F1D1D] text-[#FECACA]'
                }`}
              >
                {activeAudit.badge}
              </span>
            </div>
            <pre className="mt-3 overflow-x-auto whitespace-pre-wrap text-[11px] text-[#E5E7EB]">
              {activeAudit.sample}
            </pre>
            <p className="mt-2.5 text-[11px] text-[#9CA3AF]">[Ke Mana Nilai Ini Pergi]</p>
            <p className={activeAudit.safe ? 'text-[#A7F3D0]' : 'text-[#FCA5A5]'}>
              {activeAudit.location}
            </p>
          </div>

          <div className="space-y-1.5 rounded border border-app-border bg-app-elevated p-3.5 text-xs">
            <p className="text-app-body">
              <strong className="text-app-title">Alasan Keamanan: </strong>
              {activeAudit.reason}
            </p>
            <p className="text-app-body">
              <strong className="text-app-accent">Tindakan Disarankan: </strong>
              {activeAudit.fix}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
