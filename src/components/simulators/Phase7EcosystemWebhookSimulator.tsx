import { useState } from 'react';

interface SimulatorProps {
  onInteract: () => void;
}

interface WebhookScenario {
  id: string;
  label: string;
  headerSig: string;
  hmacValid: boolean;
  payloadAmount: number;
  isDuplicateRetry: boolean;
  httpStatus: number;
  dbAction: string;
  stockEffect: string;
  explanation: string;
}

const SCENARIOS: WebhookScenario[] = [
  {
    id: 'valid-first',
    label: '1. Callback QRIS Sah (Pertama)',
    headerSig: 'hmac-sha256=9f84c2a1e7b309d4... (Cocok dengan WEBHOOK_SECRET)',
    hmacValid: true,
    payloadAmount: 99900,
    isDuplicateRetry: false,
    httpStatus: 200,
    dbAction: 'BEGIN -> SELECT FOR UPDATE (PENDING) -> UPDATE status = PAID -> COMMIT',
    stockEffect: 'Order INV-2026-091 sah LUNAS; tugas email struk dikirim ke antrian BullMQ.',
    explanation:
      'Tanda tangan HMAC cocok, nominal Rp99.900 sesuai tabel orders, dan status berubah atomik dari PENDING ke PAID.',
  },
  {
    id: 'duplicate-retry',
    label: '2. Retry Duplikat dari Gateway (3 dtk kemudian)',
    headerSig: 'hmac-sha256=9f84c2a1e7b309d4... (Cocok dengan WEBHOOK_SECRET)',
    hmacValid: true,
    payloadAmount: 99900,
    isDuplicateRetry: true,
    httpStatus: 200,
    dbAction: 'BEGIN -> SELECT FOR UPDATE (status sudah PAID!) -> COMMIT tanpa ubah data',
    stockEffect: 'TIDAK ADA pemotongan stok kedua. Server menjawab 200 duplicate: true.',
    explanation:
      'Penjaga idempotensi mendeteksi nota sudah PAID sehingga gateway berhenti melakukan retry tanpa menyebabkan saldo/stok ganda.',
  },
  {
    id: 'forged-hacker',
    label: '3. Serangan cURL Palsu Tanpa Secret',
    headerSig: 'hmac-sha256=0000deadbeef1234... (Palsu / Tidak cocok!)',
    hmacValid: false,
    payloadAmount: 99900,
    isDuplicateRetry: false,
    httpStatus: 401,
    dbAction: 'DITOLAK SEBELUM MENYENTUH DATABASE (timingSafeEqual = false)',
    stockEffect: 'Order tetap PENDING; serangan pelunasan gratis gagal total.',
    explanation:
      'Tanpa WEBHOOK_SECRET yang hanya dimiliki server TokoKarsa dan Payment Gateway, penyerang mustahil memalsukan tanda tangan HMAC-SHA256.',
  },
  {
    id: 'amount-mismatch',
    label: '4. Anomali Nominal Tidak Cocok',
    headerSig: 'hmac-sha256=71ab3e08c412fa90... (HMAC Valid, tapi grossAmount Rp1.000)',
    hmacValid: true,
    payloadAmount: 1000,
    isDuplicateRetry: false,
    httpStatus: 400,
    dbAction: 'BEGIN -> SELECT FOR UPDATE (total DB Rp99.900 != Rp1.000) -> ROLLBACK',
    stockEffect: 'Transaksi ditolak & dicatat ke log peringatan keamanan.',
    explanation:
      'Selalu verifikasi silang grossAmount pada payload pembayaran terhadap total_amount resmi yang tercatat di PostgreSQL.',
  },
];

const UPLOAD_CASES = [
  {
    id: 'webp-ok',
    label: 'menu-arabika.webp (320 KB · image/webp)',
    allowed: true,
    result:
      '200 OK -> Terbit Presigned PUT URL S3/R2 (key: products/8f1c-4a92.webp, kedaluwarsa 120 dtk). Browser unggah langsung ke R2!',
  },
  {
    id: 'svg-xss',
    label: 'promo-banner.svg (14 KB · image/svg+xml berisi <script>)',
    allowed: false,
    result:
      '400 INVALID_FILE -> Ditolak! Format SVG dapat mengeksekusi JavaScript berbahaya (Stored XSS). Hanya JPG/PNG/WebP yang diizinkan.',
  },
  {
    id: 'huge-raw',
    label: 'kamera-mentah.png (18 MB · image/png)',
    allowed: false,
    result:
      '400 FILE_TOO_LARGE -> Ditolak sebelum upload! Melebihi batas Content-Length maksimal 2 MB.',
  },
];

export function Phase7EcosystemWebhookSimulator({ onInteract }: SimulatorProps) {
  const [mode, setMode] = useState<'webhook' | 'upload'>('webhook');
  const [selectedId, setSelectedId] = useState<string>(SCENARIOS[0].id);
  const [uploadId, setUploadId] = useState<string>(UPLOAD_CASES[0].id);

  const active = SCENARIOS.find((s) => s.id === selectedId) ?? SCENARIOS[0];
  const activeUpload = UPLOAD_CASES.find((u) => u.id === uploadId) ?? UPLOAD_CASES[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 border-b border-app-border pb-3">
        <button
          type="button"
          onClick={() => {
            onInteract();
            setMode('webhook');
          }}
          className={`rounded px-3 py-1.5 font-mono text-xs font-medium ${
            mode === 'webhook'
              ? 'bg-app-primary text-white'
              : 'border border-app-border-strong bg-app-surface text-app-body'
          }`}
        >
          1. Simulator Webhook QRIS (HMAC &amp; Idempotensi)
        </button>
        <button
          type="button"
          onClick={() => {
            onInteract();
            setMode('upload');
          }}
          className={`rounded px-3 py-1.5 font-mono text-xs font-medium ${
            mode === 'upload'
              ? 'bg-app-primary text-white'
              : 'border border-app-border-strong bg-app-surface text-app-body'
          }`}
        >
          2. Simulator Gatekeeper Upload S3 / R2 Presigned URL
        </button>
      </div>

      {mode === 'webhook' ? (
        <div className="space-y-3.5">
          <div className="flex flex-wrap gap-2">
            {SCENARIOS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onInteract();
                  setSelectedId(item.id);
                }}
                className={`rounded border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active.id === item.id
                    ? 'border-app-brand bg-app-primary text-white'
                    : 'border-app-border-strong bg-app-surface text-app-body hover:bg-app-hover'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="rounded border border-[#374151] bg-[#070B14] p-4 font-mono text-xs text-[#E5E7EB]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#374151] pb-2">
              <span>POST /api/webhooks/qris · Nota INV-2026-091 (Tagihan DB: Rp99.900)</span>
              <span
                className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                  active.httpStatus === 200
                    ? 'bg-[#064E3B] text-[#A7F3D0]'
                    : 'bg-[#7F1D1D] text-[#FECACA]'
                }`}
              >
                HTTP {active.httpStatus}
              </span>
            </div>
            <p className="mt-2.5 text-[#9CA3AF]">X-Signature: {active.headerSig}</p>
            <p className="mt-1 text-[#FDE68A]">
              Payload: {`{ "orderId": "INV-2026-091", "grossAmount": ${active.payloadAmount}, "status": "PAID" }`}
            </p>
            <p className="mt-2.5 text-[#9CA3AF]">[Alur Eksekusi Server &amp; PostgreSQL]</p>
            <p className={active.httpStatus === 200 ? 'text-[#A7F3D0]' : 'text-[#FCA5A5]'}>
              {active.dbAction}
            </p>
            <p className="mt-1.5 text-[#D1D5DB]">Dampak Bisnis: {active.stockEffect}</p>
          </div>

          <p className="rounded border border-app-border bg-app-surface p-3 text-xs leading-relaxed text-app-body">
            <strong className="font-mono text-[11px] uppercase text-app-brand">Analisis: </strong>
            {active.explanation}
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          <div className="flex flex-wrap gap-2">
            {UPLOAD_CASES.map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => {
                  onInteract();
                  setUploadId(u.id);
                }}
                className={`rounded border px-3 py-1.5 text-xs font-medium ${
                  activeUpload.id === u.id
                    ? 'border-app-brand bg-app-primary text-white'
                    : 'border-app-border-strong bg-app-surface text-app-body'
                }`}
              >
                {u.label}
              </button>
            ))}
          </div>

          <div className="rounded border border-[#374151] bg-[#070B14] p-4 font-mono text-xs">
            <p className="text-[#9CA3AF]">POST /api/uploads/presign</p>
            <p className={`mt-2 ${activeUpload.allowed ? 'text-[#A7F3D0]' : 'text-[#FCA5A5]'}`}>
              {activeUpload.result}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
