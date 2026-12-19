import { useState } from 'react';

interface SimulatorProps {
  onInteract: () => void;
}

type Role = 'KASIR' | 'GUDANG' | 'OWNER';

const RBAC_ENDPOINTS: Array<{ endpoint: string; allowed: Role[]; desc: string }> = [
  { endpoint: 'GET /api/products', allowed: ['KASIR', 'GUDANG', 'OWNER'], desc: 'Lihat katalog & stok' },
  { endpoint: 'POST /api/orders', allowed: ['KASIR', 'OWNER'], desc: 'Proses checkout kasir' },
  { endpoint: 'PATCH /api/products/:id/stock', allowed: ['GUDANG', 'OWNER'], desc: 'Tambah stok barang masuk' },
  { endpoint: 'GET /api/reports/daily', allowed: ['OWNER'], desc: 'Laporan omzet & profit rahasia' },
];

export function Phase6AuthSecuritySimulator({ onInteract }: SimulatorProps) {
  const [tab, setTab] = useState<'sqli' | 'rbac' | 'jwt'>('sqli');
  const [sqliInput, setSqliInput] = useState("' OR '1'='1");
  const [parameterized, setParameterized] = useState(true);
  const [role, setRole] = useState<Role>('KASIR');
  const [tamperedJwt, setTamperedJwt] = useState(false);

  const isInjectionPayload = sqliInput.includes("'") || sqliInput.toLowerCase().includes(' or ');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 border-b border-app-border pb-3">
        {(
          [
            ['sqli', '1. Lab SQL Injection vs Parameterized ($1)'],
            ['rbac', '2. Matriks Otorisasi RBAC (403 Guard)'],
            ['jwt', '3. Inspektor JWT & Tamper Check'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setTab(id);
              onInteract();
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              tab === id ? 'bg-app-primary text-white' : 'border border-app-border bg-app-surface text-app-muted'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'sqli' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-app-border bg-app-surface p-3">
            <div className="flex flex-1 flex-wrap items-center gap-2">
              <label htmlFor="sqli-email" className="font-mono text-xs text-app-body">
                Input Email Login:
              </label>
              <input
                id="sqli-email"
                type="text"
                value={sqliInput}
                onChange={(e) => {
                  setSqliInput(e.target.value);
                  onInteract();
                }}
                className="min-w-[200px] flex-1 rounded-md border border-app-border-strong px-2.5 py-1 font-mono text-xs text-app-ink"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setParameterized(true);
                  onInteract();
                }}
                className={`rounded-md px-2.5 py-1 text-xs ${
                  parameterized ? 'bg-app-primary text-white' : 'border border-app-border text-app-muted'
                }`}
              >
                Parameterized ($1)
              </button>
              <button
                type="button"
                onClick={() => {
                  setParameterized(false);
                  onInteract();
                }}
                className={`rounded-md px-2.5 py-1 text-xs ${
                  !parameterized ? 'bg-[#991B1B] text-white' : 'border border-app-border text-app-muted'
                }`}
              >
                String Concat (Rentan)
              </button>
            </div>
          </div>

          <div className="rounded-md bg-[#070B14] p-4 font-mono text-xs text-[#E5E7EB]">
            <p className="text-[11px] uppercase text-[#9CA3AF]">Query yang Diterima PostgreSQL</p>
            {parameterized ? (
              <div className="mt-2 space-y-1">
                <p className="text-[#A7F3D0]">
                  SQL: SELECT id, email, role FROM users WHERE email = $1;
                </p>
                <p className="text-[#FDE68A]">PARAMS: $1 = {JSON.stringify(sqliInput)}</p>
              </div>
            ) : (
              <p className="mt-2 text-[#FCA5A5]">
                SQL: SELECT id, email, role FROM users WHERE email = '{sqliInput}';
              </p>
            )}
          </div>

          <div
            className={`rounded-md border p-3 font-mono text-xs ${
              !parameterized && isInjectionPayload
                ? 'border-app-danger-border bg-app-danger-soft text-app-danger'
                : 'border-app-success-border bg-app-success-soft text-app-success'
            }`}
          >
            {!parameterized && isInjectionPayload ? (
              <p>
                <strong>[TERBOBOL — SQL INJECTION BERHASIL]</strong> Kondisi &apos;1&apos;=&apos;1&apos; selalu TRUE! Server membocorkan seluruh akun (termasuk akun OWNER) tanpa password.
              </p>
            ) : (
              <p>
                <strong>[AMAN — PARAMETER TERIKAT]</strong> PostgreSQL memperlakukan input sebagai teks email biasa, bukan perintah SQL. Hasil: 0 baris cocok (401 Unauthorized).
              </p>
            )}
          </div>
        </div>
      )}

      {tab === 'rbac' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-app-muted">Simulasikan Peran Login:</span>
            {(['KASIR', 'GUDANG', 'OWNER'] as Role[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => {
                  setRole(r);
                  onInteract();
                }}
                className={`rounded-md px-3 py-1 font-mono text-xs ${
                  role === r ? 'bg-app-primary text-white' : 'border border-app-border bg-app-surface text-app-muted'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto rounded-md border border-app-border bg-app-surface">
            <table className="w-full text-left text-xs">
              <thead className="border-b-2 border-app-rule bg-app-elevated">
                <tr>
                  <th className="px-3 py-2 font-mono">Endpoint</th>
                  <th className="px-3 py-2">Fungsi</th>
                  <th className="px-3 py-2 font-mono">Keputusan Server untuk {role}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-app-border">
                {RBAC_ENDPOINTS.map((ep) => {
                  const ok = ep.allowed.includes(role);
                  return (
                    <tr key={ep.endpoint}>
                      <td className="px-3 py-2 font-mono text-app-ink">{ep.endpoint}</td>
                      <td className="px-3 py-2 text-app-muted">{ep.desc}</td>
                      <td className={`px-3 py-2 font-mono font-semibold ${ok ? 'text-app-success' : 'text-app-danger'}`}>
                        {ok ? '200 OK · DIIZINKAN' : '403 FORBIDDEN · DITOLAK BACKEND'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'jwt' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-app-border bg-app-surface p-3">
            <p className="text-xs text-app-body">
              Coba ubah klaim payload token dari <code className="font-mono">KASIR</code> menjadi{' '}
              <code className="font-mono">OWNER</code> tanpa mengetahui <code className="font-mono">JWT_SECRET</code> server:
            </p>
            <button
              type="button"
              onClick={() => {
                setTamperedJwt((prev) => !prev);
                onInteract();
              }}
              className="rounded-md bg-app-primary px-3 py-1.5 text-xs font-medium text-white"
            >
              {tamperedJwt ? 'Kembalikan Token Asli' : 'Ubah Payload ke OWNER (Tamper)'}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="rounded-md bg-[#070B14] p-3 font-mono text-xs text-[#E5E7EB]">
              <p className="text-[11px] uppercase text-[#9CA3AF]">1. Header (Base64)</p>
              <pre className="mt-2 text-[#93C5FD]">{`{\n  "alg": "HS256",\n  "typ": "JWT"\n}`}</pre>
            </div>
            <div className="rounded-md bg-[#070B14] p-3 font-mono text-xs text-[#E5E7EB]">
              <p className="text-[11px] uppercase text-[#9CA3AF]">2. Payload (Terbaca Publik!)</p>
              <pre className={`mt-2 ${tamperedJwt ? 'text-[#FCA5A5]' : 'text-[#FDE68A]'}`}>
                {`{\n  "sub": 4,\n  "role": "${tamperedJwt ? 'OWNER' : 'KASIR'}",\n  "exp": 1787022900\n}`}
              </pre>
            </div>
            <div className="rounded-md bg-[#070B14] p-3 font-mono text-xs text-[#E5E7EB]">
              <p className="text-[11px] uppercase text-[#9CA3AF]">3. Verifikasi Signature Server</p>
              <p className={`mt-2 font-semibold ${tamperedJwt ? 'text-[#F87171]' : 'text-[#34D399]'}`}>
                {tamperedJwt
                  ? 'INVALID SIGNATURE -> 401 Unauthorized! Hash HMAC-SHA256 tidak cocok dengan JWT_SECRET.'
                  : 'SIGNATURE VALID -> Token utuh, sesi diterima sebagai KASIR.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
