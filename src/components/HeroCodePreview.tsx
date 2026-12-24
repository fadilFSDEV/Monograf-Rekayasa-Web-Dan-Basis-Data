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
        { text: 'ItemKeranjang ', className: 'text-slate-100' },
        { text: '{', className: 'text-slate-400' },
      ],
      [
        { text: '  sku: ', className: 'text-slate-300' },
        { text: 'string', className: 'text-sky-300' },
        { text: '; harga: ', className: 'text-slate-300' },
        { text: 'number', className: 'text-sky-300' },
        { text: '; qty: ', className: 'text-slate-300' },
        { text: 'number', className: 'text-sky-300' },
        { text: ';', className: 'text-slate-400' },
      ],
      [{ text: '}', className: 'text-slate-400' }],
      [{ text: '// Hitung subtotal + PPN 11% secara akurat', className: 'text-slate-500 italic' }],
      [
        { text: 'export function ', className: 'text-sky-300' },
        { text: 'hitungTotal', className: 'text-slate-100 font-medium' },
        { text: '(items: ', className: 'text-slate-300' },
        { text: 'ItemKeranjang[]', className: 'text-sky-200' },
        { text: ') {', className: 'text-slate-400' },
      ],
      [
        { text: '  const ', className: 'text-sky-300' },
        { text: 'subtotal = items.', className: 'text-slate-300' },
        { text: 'reduce', className: 'text-sky-300' },
        { text: '((s, i) => s + i.harga * i.qty, ', className: 'text-slate-300' },
        { text: '0', className: 'text-sky-200' },
        { text: ');', className: 'text-slate-400' },
      ],
      [
        { text: '  const ', className: 'text-sky-300' },
        { text: 'ppn = Math.', className: 'text-slate-300' },
        { text: 'round', className: 'text-sky-300' },
        { text: '(subtotal * ', className: 'text-slate-300' },
        { text: '0.11', className: 'text-sky-200' },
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
        { text: 'transaksi ', className: 'text-slate-100' },
        { text: '(kasir_id, total_rp)', className: 'text-slate-300' },
      ],
      [
        { text: 'VALUES ', className: 'text-sky-300' },
        { text: '($1, ', className: 'text-sky-200' },
        { text: '55500', className: 'text-sky-200' },
        { text: ') ', className: 'text-slate-300' },
        { text: 'RETURNING ', className: 'text-sky-300' },
        { text: 'id;', className: 'text-slate-200' },
      ],
      [
        { text: 'UPDATE ', className: 'text-sky-300' },
        { text: 'produk ', className: 'text-slate-100' },
        { text: 'SET ', className: 'text-sky-300' },
        { text: 'stok = stok - ', className: 'text-slate-300' },
        { text: '2', className: 'text-sky-200' },
      ],
      [
        { text: 'WHERE ', className: 'text-sky-300' },
        { text: 'sku = ', className: 'text-slate-300' },
        { text: "'KOPI-ARABIKA'", className: 'text-emerald-300' },
        { text: ' AND stok >= ', className: 'text-sky-300' },
        { text: '2', className: 'text-sky-200' },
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
        { text: 'POST ', className: 'text-sky-300 font-semibold' },
        { text: '/api/transaksi ', className: 'text-slate-100' },
        { text: 'HTTP/1.1', className: 'text-slate-400' },
      ],
      [
        { text: 'Content-Type: ', className: 'text-slate-400' },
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
        { text: '2', className: 'text-sky-200' },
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
    <div className="app-card-shadow overflow-hidden rounded-xl border border-app-border-strong bg-app-code-bg">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-app-code-border bg-app-code-bar px-2 pt-2">
        <div
          role="tablist"
          aria-label="Pratinjau file kode TokoKarsa POS"
          className="flex items-center gap-0.5"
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
                className={`-mb-px inline-flex items-center gap-1.5 rounded-t-md border-b-2 px-3 py-2 font-mono text-[11px] transition-colors ${
                  active
                    ? 'border-sky-300 bg-app-code-bg font-medium text-slate-100'
                    : 'border-transparent text-app-code-muted hover:text-slate-200'
                }`}
              >
                <FileCode2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                {file.label}
              </button>
            );
          })}
        </div>

        <span className="mb-1.5 mr-2 rounded-full border border-app-code-border bg-app-code-bg px-2.5 py-0.5 font-mono text-[10px] tabular-nums text-sky-300">
          F{activePhaseCode}
        </span>
      </div>

      <div key={activeTab} className="studio-enter bg-app-code-bg px-4 py-4 font-mono text-xs leading-6 sm:px-5">
        <p className="mb-3 text-[11px] text-app-code-muted">{currentFile.caption}</p>

        <div className="devdocs-scroll overflow-x-auto pb-1">
          {currentFile.lines.map((tokens, lineIdx) => (
            <div key={lineIdx} className="flex whitespace-pre">
              <span className="mr-4 inline-block w-5 shrink-0 select-none text-right tabular-nums text-slate-600">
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

      <div className="border-t border-app-code-border bg-app-code-bar px-4 py-3.5 sm:px-5">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[11px] sm:grid-cols-4">
          <div>
            <dt className="font-mono uppercase tracking-wider text-slate-500">Materi</dt>
            <dd className="mt-0.5 font-mono font-semibold tabular-nums text-slate-100">
              {completedSubmodules}/{totalSubmodules}
            </dd>
          </div>
          <div>
            <dt className="font-mono uppercase tracking-wider text-slate-500">Laptop</dt>
            <dd className="mt-0.5 font-mono font-semibold tabular-nums text-slate-100">
              {completedLabPhases}/{totalPhases}
            </dd>
          </div>
          <div>
            <dt className="font-mono uppercase tracking-wider text-slate-500">Lulus</dt>
            <dd className="mt-0.5 font-mono font-semibold tabular-nums text-slate-100">
              {completedPhases}/{totalPhases}
            </dd>
          </div>
          <div>
            <dt className="font-mono uppercase tracking-wider text-slate-500">Skor / Kuis</dt>
            <dd className="mt-0.5 font-mono font-semibold tabular-nums text-sky-300">
              {overallAvg}% · {totalQuizQuestions}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
