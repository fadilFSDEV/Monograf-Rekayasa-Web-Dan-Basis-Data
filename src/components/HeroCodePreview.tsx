import { useState } from 'react';
import { FileCode2 } from 'lucide-react';

interface HeroCodePreviewProps {
  overallAvg: number;
  completedSubmodules: number;
  totalSubmodules: number;
  completedLabPhases: number;
  totalPhases: number;
  completedPhases: number;
  totalQuizQuestions: number;
  activePhaseCode: string;
}

type PreviewTabId = 'kasir' | 'sql' | 'http';

interface CodeToken {
  text: string;
  className: string;
}

const PREVIEW_FILES: Array<{
  id: PreviewTabId;
  label: string;
  caption: string;
  lines: CodeToken[][];
}> = [
  {
    id: 'kasir',
    label: 'kasir.ts',
    caption: 'TypeScript · Logika Checkout TokoKarsa POS',
    lines: [
      [
        { text: 'interface ', className: 'text-sky-300' },
        { text: 'ItemKeranjang ', className: 'text-indigo-300' },
        { text: '{', className: 'text-slate-400' },
      ],
      [
        { text: '  sku: ', className: 'text-slate-200' },
        { text: 'string', className: 'text-sky-300' },
        { text: '; harga: ', className: 'text-slate-200' },
        { text: 'number', className: 'text-sky-300' },
        { text: '; qty: ', className: 'text-slate-200' },
        { text: 'number', className: 'text-sky-300' },
        { text: ';', className: 'text-slate-400' },
      ],
      [{ text: '}', className: 'text-slate-400' }],
      [{ text: '// Hitung subtotal + PPN 11% secara akurat', className: 'text-slate-500 italic' }],
      [
        { text: 'export function ', className: 'text-sky-300' },
        { text: 'hitungTotal', className: 'text-sky-400 font-medium' },
        { text: '(items: ', className: 'text-slate-200' },
        { text: 'ItemKeranjang[]', className: 'text-indigo-300' },
        { text: ') {', className: 'text-slate-400' },
      ],
      [
        { text: '  const ', className: 'text-sky-300' },
        { text: 'subtotal = items.', className: 'text-slate-200' },
        { text: 'reduce', className: 'text-sky-400' },
        { text: '((s, i) => s + i.harga * i.qty, ', className: 'text-slate-200' },
        { text: '0', className: 'text-cyan-300' },
        { text: ');', className: 'text-slate-400' },
      ],
      [
        { text: '  const ', className: 'text-sky-300' },
        { text: 'ppn = Math.', className: 'text-slate-200' },
        { text: 'round', className: 'text-sky-400' },
        { text: '(subtotal * ', className: 'text-slate-200' },
        { text: '0.11', className: 'text-cyan-300' },
        { text: ');', className: 'text-slate-400' },
      ],
      [
        { text: '  return ', className: 'text-sky-300' },
        { text: '{ subtotal, ppn, total: subtotal + ppn };', className: 'text-slate-200' },
      ],
      [{ text: '}', className: 'text-slate-400' }],
    ],
  },
  {
    id: 'sql',
    label: 'pos.sql',
    caption: 'PostgreSQL · Transaksi Aman (ACID)',
    lines: [
      [{ text: '-- Simpan nota & kurangi stok secara atomik', className: 'text-slate-500 italic' }],
      [{ text: 'BEGIN;', className: 'text-sky-300 font-medium' }],
      [
        { text: 'INSERT INTO ', className: 'text-sky-300' },
        { text: 'transaksi ', className: 'text-indigo-300' },
        { text: '(kasir_id, total_rp)', className: 'text-slate-200' },
      ],
      [
        { text: 'VALUES ', className: 'text-sky-300' },
        { text: '($1, ', className: 'text-cyan-300' },
        { text: '55500', className: 'text-cyan-300' },
        { text: ') ', className: 'text-slate-200' },
        { text: 'RETURNING ', className: 'text-sky-300' },
        { text: 'id;', className: 'text-slate-200' },
      ],
      [
        { text: 'UPDATE ', className: 'text-sky-300' },
        { text: 'produk ', className: 'text-indigo-300' },
        { text: 'SET ', className: 'text-sky-300' },
        { text: 'stok = stok - ', className: 'text-slate-200' },
        { text: '2', className: 'text-cyan-300' },
      ],
      [
        { text: 'WHERE ', className: 'text-sky-300' },
        { text: 'sku = ', className: 'text-slate-200' },
        { text: "'KOPI-ARABIKA'", className: 'text-emerald-300' },
        { text: ' AND stok >= ', className: 'text-sky-300' },
        { text: '2', className: 'text-cyan-300' },
        { text: ';', className: 'text-slate-400' },
      ],
      [{ text: 'COMMIT;', className: 'text-emerald-300 font-medium' }],
    ],
  },
  {
    id: 'http',
    label: 'api.http',
    caption: 'REST API · Endpoint Checkout',
    lines: [
      [
        { text: 'POST ', className: 'text-sky-400 font-semibold' },
        { text: '/api/transaksi ', className: 'text-slate-100' },
        { text: 'HTTP/1.1', className: 'text-slate-400' },
      ],
      [
        { text: 'Content-Type: ', className: 'text-indigo-300' },
        { text: 'application/json', className: 'text-emerald-300' },
      ],
      [{ text: '{', className: 'text-slate-400' }],
      [
        { text: '  "metode"', className: 'text-sky-300' },
        { text: ': ', className: 'text-slate-400' },
        { text: '"QRIS"', className: 'text-emerald-300' },
        { text: ',', className: 'text-slate-400' },
      ],
      [
        { text: '  "items"', className: 'text-sky-300' },
        { text: ': [{ ', className: 'text-slate-400' },
        { text: '"sku"', className: 'text-sky-300' },
        { text: ': ', className: 'text-slate-400' },
        { text: '"KOPI-01"', className: 'text-emerald-300' },
        { text: ', ', className: 'text-slate-400' },
        { text: '"qty"', className: 'text-sky-300' },
        { text: ': ', className: 'text-slate-400' },
        { text: '2', className: 'text-cyan-300' },
        { text: ' }]', className: 'text-slate-400' },
      ],
      [{ text: '}', className: 'text-slate-400' }],
      [{ text: '# → 201 Created · { "status": "LUNAS" }', className: 'text-emerald-300/90' }],
    ],
  },
];

export function HeroCodePreview({
  overallAvg,
  completedSubmodules,
  totalSubmodules,
  completedLabPhases,
  totalPhases,
  completedPhases,
  totalQuizQuestions,
  activePhaseCode,
}: HeroCodePreviewProps) {
  const [activeTab, setActiveTab] = useState<PreviewTabId>('kasir');
  const currentFile = PREVIEW_FILES.find((f) => f.id === activeTab) ?? PREVIEW_FILES[0];

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-tr from-sky-500/15 via-indigo-500/10 to-cyan-400/10 blur-2xl"
      />

      <div className="app-card-shadow overflow-hidden rounded-2xl border border-app-border-strong/80 bg-app-surface/75 backdrop-blur-xl ring-1 ring-app-brand/15">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-app-code-border bg-app-code-bar/90 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>

          <div
            role="tablist"
            aria-label="Pratinjau file kode TokoKarsa POS"
            className="flex items-center gap-1"
          >
            {PREVIEW_FILES.map((file) => {
              const active = file.id === activeTab;
              return (
                <button
                  key={file.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(file.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] transition-all ${
                    active
                      ? 'bg-app-brand/15 font-medium text-app-brand ring-1 ring-app-brand/30'
                      : 'text-app-code-muted hover:bg-app-hover/60 hover:text-app-code-ink'
                  }`}
                >
                  <FileCode2 className="h-3 w-3" />
                  {file.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-app-code-bg/95 px-4 py-4 font-mono text-xs leading-6 sm:px-5">
          <div className="mb-3 flex items-center justify-between gap-2 text-[11px] text-app-code-muted">
            <span>{currentFile.caption}</span>
            <span className="rounded-full border border-app-brand/25 bg-app-brand/10 px-2 py-0.5 text-[10px] text-app-brand">
              Fase aktif {activePhaseCode}
            </span>
          </div>

          <div className="devdocs-scroll overflow-x-auto pb-1">
            {currentFile.lines.map((tokens, lineIdx) => (
              <div key={lineIdx} className="flex whitespace-pre">
                <span className="mr-4 inline-block w-5 shrink-0 select-none text-right text-slate-600 tabular-nums">
                  {lineIdx + 1}
                </span>
                <span>
                  {tokens.map((tok, tIdx) => (
                    <span key={tIdx} className={tok.className}>
                      {tok.text}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-app-border bg-app-surface/85 px-4 py-4 sm:px-5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-app-ink">Ringkasan progres belajarmu</span>
            <span className="font-mono text-xs font-semibold tabular-nums text-app-brand">
              {overallAvg}/100
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-app-elevated">
            <div
              className="h-full rounded-full bg-app-brand transition-all duration-300"
              style={{ width: `${Math.max(overallAvg, 2)}%` }}
            />
          </div>
          <dl className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2 text-[11px] sm:grid-cols-4">
            <div className="rounded-lg border border-app-border bg-app-elevated/50 px-2.5 py-1.5">
              <dt className="text-app-muted">Materi</dt>
              <dd className="mt-0.5 font-mono font-semibold tabular-nums text-app-ink">
                {completedSubmodules}/{totalSubmodules}
              </dd>
            </div>
            <div className="rounded-lg border border-app-border bg-app-elevated/50 px-2.5 py-1.5">
              <dt className="text-app-muted">Laptop</dt>
              <dd className="mt-0.5 font-mono font-semibold tabular-nums text-app-ink">
                {completedLabPhases}/{totalPhases}
              </dd>
            </div>
            <div className="rounded-lg border border-app-border bg-app-elevated/50 px-2.5 py-1.5">
              <dt className="text-app-muted">Lulus</dt>
              <dd className="mt-0.5 font-mono font-semibold tabular-nums text-app-ink">
                {completedPhases}/{totalPhases}
              </dd>
            </div>
            <div className="rounded-lg border border-app-border bg-app-elevated/50 px-2.5 py-1.5">
              <dt className="text-app-muted">Soal Kuis</dt>
              <dd className="mt-0.5 font-mono font-semibold tabular-nums text-app-ink">
                {totalQuizQuestions}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
