import { useState } from 'react';

interface SimulatorProps {
  onInteract: () => void;
  expressInMemoryOnly?: boolean;
}

interface ApiScenario {
  id: string;
  label: string;
  payloadLabel?: string;
  payload: string;
  steps: Array<{ stage: string; result: 'PASS' | 'BLOCK' | 'OVERRIDE' | 'HANG'; detail: string }>;
  httpStatus: string;
  responseJson: string;
}

const EXPRESS_IN_MEMORY_SCENARIOS: ApiScenario[] = [
  {
    id: 'tamper-price-inmem',
    label: 'Manipulasi Harga (price: 100)',
    payloadLabel: 'POST /api/orders/preview · Body JSON dari Klien',
    payload: JSON.stringify(
      { sku: 'KPI-01', qty: 2, price: 100 },
      null,
      2
    ),
    steps: [
      { stage: '1. requestLogger', result: 'PASS', detail: 'Mencatat method POST dan path /api/orders/preview, lalu memanggil next().' },
      { stage: '2. express.json()', result: 'PASS', detail: 'Mengubah teks JSON menjadi req.body, lalu memanggil next().' },
      { stage: '3. Route Handler (Trust Boundary)', result: 'OVERRIDE', detail: 'Abaikan price: 100 dari klien. Harga resmi KPI-01 diambil dari array products di RAM server: Rp 45.000 × 2 = Rp 90.000.' },
    ],
    httpStatus: '200 OK',
    responseJson: JSON.stringify(
      { data: { sku: 'KPI-01', qty: 2, officialPrice: 45000, trustedTotal: 90000 } },
      null,
      2
    ),
  },
  {
    id: 'create-product-201',
    label: 'Tambah Produk Baru (201)',
    payloadLabel: 'POST /api/products · Body JSON dari Klien',
    payload: JSON.stringify(
      { sku: 'GUL-01', name: 'Gula Aren 500g', price: 25000, stock: 10 },
      null,
      2
    ),
    steps: [
      { stage: '1. requestLogger', result: 'PASS', detail: 'Mencatat request masuk, lalu memanggil next().' },
      { stage: '2. express.json()', result: 'PASS', detail: 'Membaca JSON payload ke req.body, lalu memanggil next().' },
      { stage: '3. validateProduct', result: 'PASS', detail: 'Semua aturan lolos: sku terisi, name ≥ 3 huruf, price > 0, stock ≥ 0. Memanggil next().' },
      { stage: '4. Route Handler (Array In-Memory)', result: 'PASS', detail: 'Menambahkan objek produk baru ke array products di RAM dan mengirim 201 Created.' },
    ],
    httpStatus: '201 Created',
    responseJson: JSON.stringify(
      { data: { id: 5, sku: 'GUL-01', name: 'Gula Aren 500g', price: 25000, stock: 10 } },
      null,
      2
    ),
  },
  {
    id: 'invalid-price-400',
    label: 'Harga Negatif (-5000)',
    payloadLabel: 'POST /api/products · Body JSON dari Klien',
    payload: JSON.stringify(
      { sku: 'GUL-01', name: 'Gula Aren 500g', price: -5000, stock: 10 },
      null,
      2
    ),
    steps: [
      { stage: '1. requestLogger', result: 'PASS', detail: 'Mencatat request masuk, lalu memanggil next().' },
      { stage: '2. express.json()', result: 'PASS', detail: 'JSON valid secara sintaks sehingga ter-parse ke req.body.' },
      { stage: '3. validateProduct', result: 'BLOCK', detail: 'Ditolak karena price (-5000) <= 0. Middleware membalas 400 dan TIDAK memanggil next().' },
    ],
    httpStatus: '400 Bad Request',
    responseJson: JSON.stringify(
      { error: { code: 'INVALID_PRICE', message: 'Harga harus lebih dari 0' } },
      null,
      2
    ),
  },
  {
    id: 'sku-not-found-404',
    label: 'SKU Tidak Ada (404)',
    payloadLabel: 'GET /api/products/XYZ-99 · Tanpa Body',
    payload: '(Tidak ada body — GET memakai req.params.sku = "XYZ-99")',
    steps: [
      { stage: '1. requestLogger', result: 'PASS', detail: 'Mencatat GET /api/products/XYZ-99, lalu memanggil next().' },
      { stage: '2. Route Handler (req.params.sku)', result: 'BLOCK', detail: 'Pencarian products.find() menghasilkan undefined. Server langsung membalas 404 Not Found.' },
    ],
    httpStatus: '404 Not Found',
    responseJson: JSON.stringify(
      { error: { code: 'PRODUCT_NOT_FOUND', message: 'Produk XYZ-99 tidak ditemukan' } },
      null,
      2
    ),
  },
  {
    id: 'forgot-next-hang',
    label: 'Bug: Lupa next()',
    payloadLabel: 'GET /api/products · Tanpa Body',
    payload: '(Tidak ada body — request GET biasa)',
    steps: [
      { stage: '1. requestLogger', result: 'PASS', detail: 'Mencatat GET /api/products, lalu memanggil next().' },
      { stage: '2. brokenMiddleware', result: 'HANG', detail: 'Tidak memanggil next() dan tidak mengirim res.json()! Route handler di bawahnya tidak pernah dijalankan.' },
    ],
    httpStatus: 'TIMEOUT (Menggantung)',
    responseJson: JSON.stringify(
      { note: 'Klien menunggu sampai koneksi timeout karena middleware berhenti tanpa next() dan tanpa respons.' },
      null,
      2
    ),
  },
];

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

export function Phase4RestApiSimulator({
  onInteract,
  expressInMemoryOnly = false,
}: SimulatorProps) {
  const scenarios = expressInMemoryOnly ? EXPRESS_IN_MEMORY_SCENARIOS : API_SCENARIOS;
  const [selectedId, setSelectedId] = useState(scenarios[0].id);
  const active = scenarios.find((s) => s.id === selectedId) ?? scenarios[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 border-b border-app-border pb-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-app-muted">
          {expressInMemoryOnly
            ? 'Uji Skenario Request Express (Array In-Memory):'
            : 'Uji Skenario Request POST /api/orders:'}
        </span>
        {scenarios.map((sc) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => {
              setSelectedId(sc.id);
              onInteract();
            }}
            className={`rounded-md px-3 py-1.5 text-xs ${
              active.id === sc.id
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
            <p className="text-[11px] uppercase text-[#9CA3AF]">
              {active.payloadLabel ?? 'Request Body dari Browser / DevTools'}
            </p>
            <pre className="mt-2 overflow-x-auto text-[11px] text-[#FDE68A]">{active.payload}</pre>
          </div>
          <div className="rounded-md border border-app-border bg-[#070B14] p-3 font-mono text-xs text-[#E5E7EB]">
            <div className="flex items-center justify-between text-[11px]">
              <span className="uppercase text-[#9CA3AF]">Response Akhir Express</span>
              <span
                className={
                  active.httpStatus.startsWith('2')
                    ? 'text-[#34D399]'
                    : active.httpStatus.startsWith('TIMEOUT')
                      ? 'text-[#FBBF24]'
                      : 'text-[#F87171]'
                }
              >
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
                          : step.result === 'HANG'
                            ? 'text-amber-500'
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
