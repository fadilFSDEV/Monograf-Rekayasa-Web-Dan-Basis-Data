import { useState } from 'react';

interface SimulatorProps {
  onInteract: () => void;
}

type CorsConfig = 'exact-3000' | 'missing-cors' | 'wildcard-with-creds';
type DbEnvConfig = 'valid' | 'wrong-password' | 'missing-env';

export function Phase0LocalSetupSimulator({ onInteract }: SimulatorProps) {
  const [tab, setTab] = useState<'stack' | 'dom'>('stack');
  const [pgRunning, setPgRunning] = useState(true);
  const [expressRunning, setExpressRunning] = useState(true);
  const [corsMode, setCorsMode] = useState<CorsConfig>('exact-3000');
  const [dbEnv, setDbEnv] = useState<DbEnvConfig>('valid');

  const [usePreventDefault, setUsePreventDefault] = useState(true);
  const [scannedItems, setScannedItems] = useState<string[]>(['KOPI-01']);
  const [pageReloadCount, setPageReloadCount] = useState(0);
  const [skuDraft, setSkuDraft] = useState('SUSU-01');

  const diagnosis = (() => {
    if (!expressRunning) {
      return {
        ok: false,
        badge: 'ERR_CONNECTION_REFUSED',
        browserLog:
          'GET http://localhost:4000/api/products net::ERR_CONNECTION_REFUSED (Failed to fetch)',
        serverLog: '[Proses server belum dijalankan di terminal folder server/]',
        fix: 'Buka terminal di folder server/ lalu jalankan `npx tsx watch src/index.ts` agar port 4000 aktif.',
      };
    }
    if (dbEnv === 'missing-env') {
      return {
        ok: false,
        badge: 'SERVER CRASH ON START',
        browserLog: 'GET http://localhost:4000/api/products net::ERR_CONNECTION_REFUSED',
        serverLog:
          'Error: DATABASE_URL belum diatur di server/.env! (Proses berhenti secara fail-fast)',
        fix: 'Buat file `server/.env` dan isi `DATABASE_URL=postgresql://tokokarsa:rahasia_lokal@localhost:5432/tokokarsa_dev`.',
      };
    }
    if (corsMode === 'missing-cors') {
      return {
        ok: false,
        badge: 'CORS BLOCKED',
        browserLog:
          'Access to fetch at "http://localhost:4000/api/products" from origin "http://localhost:3000" has been blocked by CORS policy: No "Access-Control-Allow-Origin" header is present.',
        serverLog: '[INFO] GET /api/products 200 OK (Server menjawab, tetapi ditahan browser karena tanpa header izin CORS)',
        fix: 'Pasang `app.use(cors({ origin: "http://localhost:3000", credentials: true }))` di Express atau gunakan Vite Proxy `/api`.',
      };
    }
    if (corsMode === 'wildcard-with-creds') {
      return {
        ok: false,
        badge: 'CORS WILDCARD ERROR',
        browserLog:
          'CORS policy: The value of the "Access-Control-Allow-Origin" header must not be the wildcard "*" when the request\'s credentials mode is "include".',
        serverLog: '[WARN] Mengirim Access-Control-Allow-Origin: * bersama credentials: true',
        fix: 'Ganti wildcard `"*"` dengan origin eksplisit `"http://localhost:3000"` agar Cookie sesi diizinkan browser.',
      };
    }
    if (!pgRunning) {
      return {
        ok: false,
        badge: 'HTTP 503 · DB ECONNREFUSED',
        browserLog: 'GET http://localhost:4000/api/products -> 503 Service Unavailable',
        serverLog: '[ERROR] pg Pool: connect ECONNREFUSED 127.0.0.1:5432 (PostgreSQL belum hidup)',
        fix: 'Nyalakan Docker Desktop lalu jalankan `docker compose up -d` di akar folder `tokokarsa-pos/`.',
      };
    }
    if (dbEnv === 'wrong-password') {
      return {
        ok: false,
        badge: 'HTTP 500 · AUTH FAILED',
        browserLog: 'GET http://localhost:4000/api/products -> 500 Internal Server Error',
        serverLog:
          '[ERROR] error: password authentication failed for user "tokokarsa" (code 28P01)',
        fix: 'Samakan password di `server/.env` (`DATABASE_URL`) dengan `POSTGRES_PASSWORD` pada `docker-compose.yml`.',
      };
    }
    return {
      ok: true,
      badge: '200 OK · 3 PROSES TERSAMBUNG',
      browserLog:
        '200 OK · Origin http://localhost:3000 diizinkan · Payload: [{ "sku": "KOPI-01", "price": 45000, "stock": 12 }]',
      serverLog:
        '[INFO] GET /api/products -> Query PostgreSQL :5432 sukses dalam 4ms -> 200 OK',
      fix: 'Seluruh 3 proses lokal (Vite :3000, Express :4000, PostgreSQL :5432) berjalan harmonis!',
    };
  })();

  const handleSimulateScan = () => {
    onInteract();
    const cleaned = skuDraft.trim().toUpperCase() || 'KOPI-02';
    if (!usePreventDefault) {
      setScannedItems([]);
      setPageReloadCount((c) => c + 1);
    } else {
      setScannedItems((prev) => [...prev, cleaned]);
    }
  };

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
          1. Koneksi 3-Proses Lokal (:3000 ↔ :4000 ↔ :5432)
        </button>
        <button
          type="button"
          onClick={() => {
            onInteract();
            setTab('dom');
          }}
          className={`rounded px-3 py-1.5 font-mono text-xs font-medium ${
            tab === 'dom'
              ? 'bg-app-primary text-white'
              : 'border border-app-border-strong bg-app-surface text-app-body'
          }`}
        >
          2. Uji Event Form Barcode (e.preventDefault)
        </button>
      </div>

      {tab === 'stack' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded border border-app-border bg-app-surface p-3.5 text-xs">
              <p className="font-mono text-[11px] font-semibold uppercase text-app-brand">
                Sakelar Proses di Laptop
              </p>
              <div className="mt-2.5 space-y-2">
                <label className="flex items-center justify-between">
                  <span>Kontainer PostgreSQL (:5432)</span>
                  <button
                    type="button"
                    onClick={() => {
                      onInteract();
                      setPgRunning((v) => !v);
                    }}
                    className={`rounded px-2.5 py-1 font-mono text-[11px] font-semibold ${
                      pgRunning ? 'bg-app-success-soft text-app-success' : 'bg-app-danger-soft text-app-danger'
                    }`}
                  >
                    {pgRunning ? 'HIDUP (UP)' : 'MATI (STOPPED)'}
                  </button>
                </label>
                <label className="flex items-center justify-between">
                  <span>Server Express (:4000)</span>
                  <button
                    type="button"
                    onClick={() => {
                      onInteract();
                      setExpressRunning((v) => !v);
                    }}
                    className={`rounded px-2.5 py-1 font-mono text-[11px] font-semibold ${
                      expressRunning ? 'bg-app-success-soft text-app-success' : 'bg-app-danger-soft text-app-danger'
                    }`}
                  >
                    {expressRunning ? 'HIDUP (UP)' : 'MATI (STOPPED)'}
                  </button>
                </label>
              </div>
            </div>

            <div className="rounded border border-app-border bg-app-surface p-3.5 text-xs">
              <p className="font-mono text-[11px] font-semibold uppercase text-app-brand">
                Konfigurasi CORS &amp; server/.env
              </p>
              <div className="mt-2 space-y-2">
                <select
                  value={corsMode}
                  onChange={(e) => {
                    onInteract();
                    setCorsMode(e.target.value as CorsConfig);
                  }}
                  className="w-full rounded border border-app-border-strong bg-app-elevated px-2.5 py-1.5 font-mono text-[11px]"
                >
                  <option value="exact-3000">CORS: origin "http://localhost:3000" + credentials</option>
                  <option value="missing-cors">CORS: Lupa pasang middleware cors()</option>
                  <option value="wildcard-with-creds">CORS: origin "*" + credentials: true</option>
                </select>

                <select
                  value={dbEnv}
                  onChange={(e) => {
                    onInteract();
                    setDbEnv(e.target.value as DbEnvConfig);
                  }}
                  className="w-full rounded border border-app-border-strong bg-app-elevated px-2.5 py-1.5 font-mono text-[11px]"
                >
                  <option value="valid">server/.env: DATABASE_URL Valid</option>
                  <option value="wrong-password">server/.env: Password DB Salah Ketik</option>
                  <option value="missing-env">server/.env: File .env Belum Dibuat</option>
                </select>
              </div>
            </div>
          </div>

          <div className="rounded border border-[#374151] bg-[#070B14] p-4 font-mono text-xs text-[#E5E7EB]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#374151] pb-2">
              <span className="text-[11px] text-[#9CA3AF]">
                Hasil Uji fetch(&quot;http://localhost:4000/api/products&quot;) dari Vite :3000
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
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase text-app-accent">
                Simulasi Barcode Scanner Mengirim Tombol Enter di Dalam &lt;form&gt;
              </p>
              <p className="mt-0.5 text-app-muted">
                Bandingkan efek memanggil <code>event.preventDefault()</code> vs melupakannya.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onInteract();
                setUsePreventDefault((v) => !v);
              }}
              className={`rounded px-3 py-1.5 font-mono text-[11px] font-semibold ${
                usePreventDefault
                  ? 'bg-app-success-soft text-app-success'
                  : 'bg-app-danger-soft text-app-danger'
              }`}
            >
              {usePreventDefault ? 'e.preventDefault(): AKTIF' : 'e.preventDefault(): LUPA DIPASANG'}
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              value={skuDraft}
              onChange={(e) => setSkuDraft(e.target.value)}
              className="rounded border border-app-border-strong px-3 py-1.5 font-mono text-xs"
              placeholder="Ketik SKU..."
            />
            <button
              type="button"
              onClick={handleSimulateScan}
              className="rounded bg-app-primary px-3.5 py-1.5 font-medium text-white hover:bg-app-primary-hover"
            >
              Simulasikan Scan + Tombol Enter
            </button>
          </div>

          <div className="rounded bg-[#070B14] p-3 font-mono text-xs text-[#E5E7EB]">
            <p className="text-[#9CA3AF]">
              Isi Memori Keranjang Saat Ini ({scannedItems.length} item) · Jumlah Reload Halaman
              Paksa: {pageReloadCount}x
            </p>
            <p className="mt-1.5 text-[#A7F3D0]">
              {scannedItems.length > 0
                ? `[ ${scannedItems.join(', ')} ]`
                : '[] (Kosong ter-reset akibat form reload bawaan browser!)'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
