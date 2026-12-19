import { useState } from 'react';

interface SimulatorProps {
  onInteract: () => void;
}

interface IncidentCase {
  id: string;
  title: string;
  networkLog: string;
  serverLog: string;
  gitDiff: string;
  options: Array<{ id: string; label: string; correct: boolean; feedback: string }>;
}

const INCIDENTS: IncidentCase[] = [
  {
    id: 'pool-leak',
    title: 'Insiden 01 · Checkout Timeout Setelah 20 Transaksi',
    networkLog: 'POST /api/orders -> (pending 30.000ms) -> 504 Gateway Timeout',
    serverLog:
      '[ERROR] TimeoutError: timeout exceeded when trying to connect to PostgreSQL pool (active: 20/20, waiting: 14)',
    gitDiff: `+ const client = await pool.connect();\n+ await client.query('BEGIN');\n+ if (stock < qty) return res.status(409).json({ error: 'Habis' });\n  // client.release() hanya ada di akhir, tidak di blok finally!`,
    options: [
      {
        id: 'a',
        label: 'Pindahkan client.release() ke blok finally & pastikan ROLLBACK sebelum return 409',
        correct: true,
        feedback:
          'Tepat! Karena return 409 keluar lebih awal tanpa melepas koneksi pool, 20 transaksi gagal langsung menghabiskan seluruh slot pool database.',
      },
      {
        id: 'b',
        label: 'Naikkan timeout browser menjadi 5 menit',
        correct: false,
        feedback:
          'Salah. Menaikkan timeout tidak menutup kebocoran koneksi pool—server tetap akan macet permanen.',
      },
      {
        id: 'c',
        label: 'Hapus transaksi BEGIN/COMMIT dari checkout',
        correct: false,
        feedback:
          'Salah. Menghapus transaksi justru membuka risiko stok minus dan data korup.',
      },
    ],
  },
  {
    id: 'cors-prod',
    title: 'Insiden 02 · Login Gagal di Domain Produksi (CORS)',
    networkLog:
      'POST https://api.tokokarsa.id/api/login -> Status: (failed) net::ERR_FAILED | Console: Blocked by CORS policy: Access-Control-Allow-Origin mismatch',
    serverLog: '[INFO] Server menerima preflight OPTIONS /api/login dari Origin: https://pos.tokokarsa.id (CORS whitelist hanya http://localhost:3000)',
    gitDiff: `  app.use(cors({\n-   origin: process.env.ALLOWED_ORIGIN,\n+   origin: 'http://localhost:3000',\n    credentials: true\n  }));`,
    options: [
      {
        id: 'a',
        label: 'Ganti origin ke process.env.ALLOWED_ORIGIN ("https://pos.tokokarsa.id") dan pertahankan credentials: true',
        correct: true,
        feedback:
          'Tepat! Domain produksi harus diatur lewat environment variable ALLOWED_ORIGIN, bukan hardcoded localhost.',
      },
      {
        id: 'b',
        label: 'Matikan HTTPS di server produksi',
        correct: false,
        feedback:
          'Salah. Mematikan HTTPS sangat berbahaya dan tidak menyelesaikan perbedaan origin CORS.',
      },
      {
        id: 'c',
        label: 'Pasang origin: "*" bersamaan dengan credentials: true',
        correct: false,
        feedback:
          'Salah. Browser menolak keras wildcard "*" jika credentials: true (cookie HttpOnly) diaktifkan.',
      },
    ],
  },
  {
    id: 'jwt-env',
    title: 'Insiden 03 · Semua Kasir Tiba-Tiba Ter-Logout (401) Pasca Deploy',
    networkLog: 'GET /api/products -> 401 Unauthorized { "error": "Token tidak valid" }',
    serverLog: '[WARN] JsonWebTokenError: invalid signature | process.env.JWT_SECRET undefined -> fallback "dev-secret" dipakai di instance baru',
    gitDiff: `+ const secret = process.env.JWT_SECRET || 'dev-secret';`,
    options: [
      {
        id: 'a',
        label: 'Set JWT_SECRET di Secret Manager produksi & buat server fail-fast saat startup jika JWT_SECRET kosong',
        correct: true,
        feedback:
          'Tepat! Jangan pernah pakai fallback rahasia hardcoded. Jika env wajib kosong, aplikasi harus gagal start seketika agar langsung terdeteksi saat deploy.',
      },
      {
        id: 'b',
        label: 'Hapus middleware requireAuth sementara',
        correct: false,
        feedback:
          'Salah fatal! Menghapus autentikasi membuka seluruh data toko ke internet publik.',
      },
      {
        id: 'c',
        label: 'Ganti status 401 menjadi 200 OK',
        correct: false,
        feedback:
          'Salah. Menyembunyikan error autentikasi tidak memperbaiki ketidakcocokan kunci tanda tangan.',
      },
    ],
  },
];

export function Phase8DebugDeploySimulator({ onInteract }: SimulatorProps) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [picked, setPicked] = useState<Record<string, string>>({});

  const incident = INCIDENTS[caseIdx];
  const selectedOpt = incident.options.find((o) => o.id === picked[incident.id]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 border-b border-app-border pb-3">
        {INCIDENTS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setCaseIdx(idx);
              onInteract();
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              caseIdx === idx
                ? 'bg-app-primary text-white'
                : 'border border-app-border bg-app-surface text-app-muted'
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        <div className="rounded-md bg-[#070B14] p-3 font-mono text-xs text-[#E5E7EB]">
          <p className="text-[11px] uppercase text-[#9CA3AF]">1. Chrome DevTools (Network)</p>
          <p className="mt-2 leading-relaxed text-[#FCA5A5]">{incident.networkLog}</p>
        </div>
        <div className="rounded-md bg-[#070B14] p-3 font-mono text-xs text-[#E5E7EB]">
          <p className="text-[11px] uppercase text-[#9CA3AF]">2. Backend Structured Logs</p>
          <p className="mt-2 leading-relaxed text-[#FDE68A]">{incident.serverLog}</p>
        </div>
        <div className="rounded-md bg-[#070B14] p-3 font-mono text-xs text-[#E5E7EB]">
          <p className="text-[11px] uppercase text-[#9CA3AF]">3. Git Diff Terakhir</p>
          <pre className="mt-2 overflow-x-auto whitespace-pre-wrap text-[11px] text-[#A7F3D0]">
            {incident.gitDiff}
          </pre>
        </div>
      </div>

      <div className="space-y-2 rounded-md border border-app-border bg-app-surface p-4">
        <p className="font-mono text-[11px] uppercase tracking-wider text-app-accent">
          Pilih Perbaikan Akar Masalah (Root-Cause Fix):
        </p>
        <div className="space-y-2">
          {incident.options.map((opt) => {
            const active = picked[incident.id] === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setPicked((prev) => ({ ...prev, [incident.id]: opt.id }));
                  onInteract();
                }}
                className={`block w-full rounded-md border px-3 py-2 text-left text-xs transition-colors ${
                  active
                    ? 'border-app-brand bg-app-elevated font-semibold text-app-brand'
                    : 'border-app-border bg-app-surface text-app-body hover:bg-app-hover'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {selectedOpt && (
          <div
            className={`mt-3 rounded-md border p-3 text-xs ${
              selectedOpt.correct
                ? 'border-app-success-border bg-app-success-soft text-app-success'
                : 'border-app-danger-border bg-app-danger-soft text-app-danger'
            }`}
          >
            <strong>{selectedOpt.correct ? '[DIAGNOSIS BENAR]' : '[BELUM TEPAT]'}</strong>{' '}
            {selectedOpt.feedback}
          </div>
        )}
      </div>
    </div>
  );
}
