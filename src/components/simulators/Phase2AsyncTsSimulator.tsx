import { useState } from 'react';

interface SimulatorProps {
  onInteract: () => void;
  eventLoopOnly?: boolean;
}

interface LoopStep {
  label: string;
  stack: string[];
  webApi: string[];
  microtask: string[];
  logs: string[];
  note: string;
}

const LOOP_STEPS: LoopStep[] = [
  {
    label: '0. Awal Eksekusi',
    stack: ['main()'],
    webApi: [],
    microtask: [],
    logs: [],
    note: 'Kasir menekan tombol Bayar. Call Stack mulai mengeksekusi fungsi submitCheckout().',
  },
  {
    label: '1. Log Sinkron Pertama',
    stack: ['main()', 'console.log("1. Mulai checkout")'],
    webApi: [],
    microtask: [],
    logs: ['1. Mulai checkout'],
    note: 'Baris sinkron langsung dieksekusi di Call Stack tanpa menunggu jaringan.',
  },
  {
    label: '2. Panggil fetch("/api/orders")',
    stack: ['main()', 'fetch("/api/orders")'],
    webApi: ['HTTP POST /api/orders (Sedang menunggu server...)'],
    microtask: [],
    logs: ['1. Mulai checkout'],
    note: 'Request HTTP dilempar ke Web API browser. Call Stack TIDAK membeku—UI tetap responsif.',
  },
  {
    label: '3. Baris Sinkron Berikutnya Jalan',
    stack: ['main()', 'console.log("2. Tampilkan spinner loading")'],
    webApi: ['HTTP POST /api/orders (40ms tersisa)'],
    microtask: [],
    logs: ['1. Mulai checkout', '2. Tampilkan spinner loading'],
    note: 'Kode di luar await tetap langsung berjalan agar indikator loading langsung terlihat di layar.',
  },
  {
    label: '4. Server Balas -> Masuk Microtask Queue',
    stack: [],
    webApi: [],
    microtask: ['Resume await: cek res.ok & parse res.json()'],
    logs: ['1. Mulai checkout', '2. Tampilkan spinner loading'],
    note: 'HTTP 201 Created tiba. Callback Promise masuk ke Microtask Queue menunggu Call Stack kosong.',
  },
  {
    label: '5. Event Loop Angkat Microtask',
    stack: ['resume submitCheckout()', 'console.log("3. Nota INV-419 sukses!")'],
    webApi: [],
    microtask: [],
    logs: ['1. Mulai checkout', '2. Tampilkan spinner loading', '3. Nota INV-419 sukses!'],
    note: 'Call Stack kosong -> Event Loop mengeksekusi Microtask dan memperbarui struk kasir.',
  },
];

interface TsSample {
  id: string;
  label: string;
  code: string;
  valid: boolean;
  diagnostic: string;
}

const TS_SAMPLES: TsSample[] = [
  {
    id: 'valid',
    label: 'Payload Valid (Lolos TSC)',
    code: `const item: CartItem = { productId: 101, price: 45000, qty: 2 };
const method: PaymentMethod = "QRIS";`,
    valid: true,
    diagnostic: 'TSC OK (0 errors): Semua properti cocok dengan interface CartItem dan union literal PaymentMethod.',
  },
  {
    id: 'string-price',
    label: 'Bug String Price ("45000")',
    code: `const item: CartItem = { productId: 101, price: "45000", qty: 2 };`,
    valid: false,
    diagnostic: 'TS2322: Type "string" is not assignable to type "number". TypeScript mencegah bug penjumlahan string "45000" + 2000!',
  },
  {
    id: 'typo-union',
    label: 'Typo Metode Bayar ("Qris")',
    code: `const method: PaymentMethod = "Qris";`,
    valid: false,
    diagnostic: 'TS2322: Type \'"Qris"\' is not assignable to type \'"CASH" | "QRIS" | "DEBIT"\'. Typo tertangkap sebelum kode dijalankan.',
  },
];

export function Phase2AsyncTsSimulator({ onInteract, eventLoopOnly = false }: SimulatorProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [tsSampleId, setTsSampleId] = useState(TS_SAMPLES[0].id);

  const step = LOOP_STEPS[stepIdx];
  const sample = TS_SAMPLES.find((s) => s.id === tsSampleId) ?? TS_SAMPLES[0];

  const moveStep = (next: number) => {
    setStepIdx(Math.max(0, Math.min(LOOP_STEPS.length - 1, next)));
    onInteract();
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-app-border pb-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-app-accent">
              Bagian A · Visualizer Event Loop (Async Checkout)
            </p>
            <p className="text-xs text-app-muted">Langkah {stepIdx + 1} dari {LOOP_STEPS.length}: {step.label}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => moveStep(stepIdx - 1)}
              disabled={stepIdx === 0}
              className="rounded-md border border-app-border bg-app-surface px-3 py-1 text-xs font-medium text-app-ink disabled:opacity-40"
            >
              Sebelumnya
            </button>
            <button
              type="button"
              onClick={() => moveStep(stepIdx + 1)}
              disabled={stepIdx === LOOP_STEPS.length - 1}
              className="rounded-md bg-app-primary px-3 py-1 text-xs font-medium text-white disabled:opacity-40"
            >
              Langkah Berikutnya
            </button>
            <button
              type="button"
              onClick={() => moveStep(0)}
              className="rounded-md border border-app-border bg-app-surface px-2.5 py-1 text-xs text-app-muted"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <div className="rounded-md border border-app-border bg-app-surface p-3">
            <p className="font-mono text-[11px] uppercase text-app-muted">Call Stack</p>
            <div className="mt-2 space-y-1.5 font-mono text-xs">
              {step.stack.length === 0 ? (
                <p className="text-[#9CA3AF]">(Kosong)</p>
              ) : (
                step.stack.map((item) => (
                  <div key={item} className="rounded bg-app-primary px-2 py-1 text-white">
                    {item}
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-md border border-app-border bg-app-surface p-3">
            <p className="font-mono text-[11px] uppercase text-app-muted">Web API (Browser)</p>
            <div className="mt-2 space-y-1.5 font-mono text-xs">
              {step.webApi.length === 0 ? (
                <p className="text-[#9CA3AF]">(Tidak ada tugas)</p>
              ) : (
                step.webApi.map((item) => (
                  <div key={item} className="rounded border border-app-accent bg-app-accent-soft px-2 py-1 text-app-accent">
                    {item}
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-md border border-app-border bg-app-surface p-3">
            <p className="font-mono text-[11px] uppercase text-app-muted">Microtask Queue</p>
            <div className="mt-2 space-y-1.5 font-mono text-xs">
              {step.microtask.length === 0 ? (
                <p className="text-[#9CA3AF]">(Kosong)</p>
              ) : (
                step.microtask.map((item) => (
                  <div key={item} className="rounded border border-app-brand bg-app-elevated px-2 py-1 text-app-brand">
                    {item}
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-md border border-app-border bg-[#070B14] p-3 font-mono text-xs text-[#E5E7EB]">
            <p className="text-[11px] uppercase text-[#9CA3AF]">Console Output</p>
            <div className="mt-2 space-y-1">
              {step.logs.length === 0 ? (
                <p className="text-app-muted">// menunggu output...</p>
              ) : (
                step.logs.map((line) => (
                  <p key={line} className="text-[#A7F3D0]">
                    &gt; {line}
                  </p>
                ))
              )}
            </div>
          </div>
        </div>

        <p className="rounded-md border border-app-border bg-app-surface px-3 py-2 text-xs text-app-body">
          <strong className="text-app-brand">Penjelasan:</strong> {step.note}
        </p>
      </div>

      {!eventLoopOnly && (
        <div className="space-y-3 border-t border-app-border pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[11px] uppercase tracking-wider text-app-accent">
              Bagian B · Uji Kontrak TypeScript (Compile-Time Safety)
            </p>
            <div className="flex flex-wrap gap-2">
              {TS_SAMPLES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTsSampleId(item.id);
                    onInteract();
                  }}
                  className={`rounded-md px-2.5 py-1 text-xs ${
                    tsSampleId === item.id
                      ? 'bg-app-primary text-white'
                      : 'border border-app-border bg-app-surface text-app-muted'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <pre className="overflow-x-auto rounded-md bg-[#070B14] p-3 font-mono text-xs text-[#E5E7EB]">
            {sample.code}
          </pre>
          <div
            className={`rounded-md border px-3 py-2 font-mono text-xs ${
              sample.valid
                ? 'border-app-success-border bg-app-success-soft text-app-success'
                : 'border-app-danger-border bg-app-danger-soft text-app-danger'
            }`}
          >
            <strong>{sample.valid ? '[LULUS KOMPILASI]' : '[DITOLAK COMPILER]'}</strong> {sample.diagnostic}
          </div>
        </div>
      )}
    </div>
  );
}
