import { useState } from 'react';

interface SimulatorProps {
  onInteract: () => void;
}

interface ApiScenario {
  id: string;
  label: string;
  payload: string;
  steps: Array<{ stage: string; result: 'PASS' | 'BLOCK' | 'OVERRIDE'; detail: string }>;
  httpStatus: string;
  responseJson: string;
}

const API_SCENARIOS: ApiScenario[] = [
  {
    id: 'tamper-price',
    label: 'Serangan Manipulasi Harga (price: 100)',
    payload: JSON.stringify(
      { items: [{ productId: 101, qty: 2, price: 100 }], totalPrice: 200, paymentMethod: 'QRIS' },
      null,
      2
    ),
    steps: [
      { stage: '1. CORS & express.json()', result: 'PASS', detail: 'Origin pos.tokokarsa.id diizinkan; JSON ter-parse.' },
      { stage: '2. Auth Middleware', result: 'PASS', detail: 'Token sesi sah (Kasir #4 · role: KASIR).' },
      { stage: '3. Schema Validator', result: 'PASS', detail: 'Field price & totalPrice dari client dibuang (strip unknown fields).' },
      { stage: '4. OrderService (Trust Boundary)', result: 'OVERRIDE', detail: 'Harga diambil dari DB: Rp 45.000 × 2 = Rp 90.000 (mengabaikan Rp 200 dari client!).' },
    ],
    httpStatus: '201 Created',
    responseJson: JSON.stringify(
      { orderId: 'INV-2026-00420', trustedTotalAmount: 90000, ignoredClientPrice: true },
      null,
      2
    ),
  },
  {
    id: 'invalid-qty',
    label: 'Payload Qty Negatif (-5)',
    payload: JSON.stringify({ items: [{ productId: 101, qty: -5 }], paymentMethod: 'CASH' }, null, 2),
    steps: [
      { stage: '1. CORS & express.json()', result: 'PASS', detail: 'Payload JSON valid secara sintaks.' },
      { stage: '2. Auth Middleware', result: 'PASS', detail: 'Token sesi sah.' },
      { stage: '3. Schema Validator', result: 'BLOCK', detail: 'Gagal aturan: qty harus integer positif (>= 1). Eksekusi dihentikan sebelum Service/DB.' },
    ],
    httpStatus: '400 Bad Request',
    responseJson: JSON.stringify({ error: 'Quantity harus bilangan bulat positif' }, null, 2),
  },
  {
    id: 'stock-short',
    label: 'Stok Tidak Cukup (qty: 99)',
    payload: JSON.stringify({ items: [{ productId: 101, qty: 99 }], paymentMethod: 'DEBIT' }, null, 2),
    steps: [
      { stage: '1. CORS & express.json()', result: 'PASS', detail: 'JSON ter-parse rapi.' },
      { stage: '2. Auth Middleware', result: 'PASS', detail: 'Token sesi sah.' },
      { stage: '3. Schema Validator', result: 'PASS', detail: 'Format qty = 99 valid secara tipe.' },
      { stage: '4. OrderService (Cek DB)', result: 'BLOCK', detail: 'Stok DB hanya 12 < 99. Service melempar ConflictError.' },
    ],
    httpStatus: '409 Conflict',
    responseJson: JSON.stringify({ error: 'Stok Kopi Arabika 250g hanya tersisa 12' }, null, 2),
  },
];

export function Phase4RestApiSimulator({ onInteract }: SimulatorProps) {
  const [selectedId, setSelectedId] = useState(API_SCENARIOS[0].id);
  const active = API_SCENARIOS.find((s) => s.id === selectedId) ?? API_SCENARIOS[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 border-b border-app-border pb-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-app-muted">
          Uji Skenario Request POST /api/orders:
        </span>
        {API_SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => {
              setSelectedId(sc.id);
              onInteract();
            }}
            className={`rounded-md px-3 py-1.5 text-xs ${
              selectedId === sc.id
                ? 'bg-app-primary text-white'
                : 'border border-app-border bg-app-surface text-app-muted'
            }`}
          >
            {sc.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          <div className="rounded-md border border-app-border bg-[#070B14] p-3 font-mono text-xs text-[#E5E7EB]">
            <p className="text-[11px] uppercase text-[#9CA3AF]">Request Body dari Browser / DevTools</p>
            <pre className="mt-2 overflow-x-auto text-[11px] text-[#FDE68A]">{active.payload}</pre>
          </div>
          <div className="rounded-md border border-app-border bg-[#070B14] p-3 font-mono text-xs text-[#E5E7EB]">
            <div className="flex items-center justify-between text-[11px]">
              <span className="uppercase text-[#9CA3AF]">Response Akhir Express</span>
              <span className={active.httpStatus.startsWith('2') ? 'text-[#34D399]' : 'text-[#F87171]'}>
                {active.httpStatus}
              </span>
            </div>
            <pre className="mt-2 overflow-x-auto text-[11px] text-[#A7F3D0]">{active.responseJson}</pre>
          </div>
        </div>

        <div className="rounded-md border border-app-border bg-app-surface p-4 lg:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-wider text-app-accent">
            Jejak Pipa Middleware Express (Atas → Bawah)
          </p>
          <div className="mt-3 divide-y divide-app-border">
            {active.steps.map((step) => (
              <div key={step.stage} className="py-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-app-ink">{step.stage}</span>
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      step.result === 'PASS'
                        ? 'text-app-success'
                        : step.result === 'OVERRIDE'
                          ? 'text-app-accent'
                          : 'text-app-danger'
                    }`}
                  >
                    [{step.result}]
                  </span>
                </div>
                <p className="mt-1 text-xs text-app-muted">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
