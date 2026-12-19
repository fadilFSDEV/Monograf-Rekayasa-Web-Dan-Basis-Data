import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Code2, List } from 'lucide-react';
import type { DissectedCodeBlock } from '../types';

interface CodeDissectorProps {
  block: DissectedCodeBlock;
  resetKey: string;
}

export function CodeDissector({ block, resetKey }: CodeDissectorProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showAllMode, setShowAllMode] = useState(false);

  useEffect(() => {
    setSelectedIndex(0);
    setShowAllMode(false);
  }, [resetKey]);

  const totalLines = block.lines.length;
  const safeIndex = Math.min(selectedIndex, Math.max(totalLines - 1, 0));
  const activeLine = block.lines[safeIndex];

  if (totalLines === 0) return null;

  return (
    <section className="rounded-md border border-app-border bg-app-elevated p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-app-border pb-3.5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-app-accent">
            Pembahasan Kode Baris demi Baris · {block.language.toUpperCase()}
          </p>
          <h4 className="mt-0.5 font-serif text-lg font-semibold text-app-ink">
            {block.title}
          </h4>
          {block.caption && (
            <p className="mt-1 text-xs leading-relaxed text-app-muted">{block.caption}</p>
          )}
        </div>

        <button
          type="button"
          onClick={() => setShowAllMode((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-md border border-app-border-strong bg-app-surface px-3 py-1.5 text-xs font-medium text-app-brand hover:bg-app-hover"
        >
          {showAllMode ? (
            <>
              <Code2 className="h-3.5 w-3.5" />
              Mode Bedah Interaktif
            </>
          ) : (
            <>
              <List className="h-3.5 w-3.5" />
              Lihat Semua Baris ({totalLines})
            </>
          )}
        </button>
      </div>

      {!showAllMode ? (
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="overflow-hidden rounded-md border border-app-code-border bg-app-code-bg lg:col-span-7">
            <div className="flex items-center justify-between border-b border-app-code-border bg-app-code-bar px-3.5 py-2 font-mono text-[11px] text-app-code-muted">
              <span>Klik baris mana pun untuk lihat penjelasannya</span>
              <span className="text-app-code-accent">
                Baris {safeIndex + 1}/{totalLines}
              </span>
            </div>
            <div className="max-h-[430px] overflow-auto py-2 font-mono text-xs leading-6">
              {block.lines.map((line, idx) => {
                const isSelected = idx === safeIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`flex w-full items-start px-3 py-1 text-left transition-colors ${
                      isSelected
                        ? 'bg-[#1E3A5F] text-white'
                        : 'text-app-code-ink hover:bg-app-code-bar'
                    }`}
                  >
                    <span
                      className={`mr-3 inline-block w-6 shrink-0 select-none text-right tabular-nums ${
                        isSelected ? 'font-semibold text-[#FBBF24]' : 'text-app-muted'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="whitespace-pre-wrap break-words">{line.code}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-md border border-app-border bg-app-surface p-4 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-app-border pb-2.5">
                <span className="font-mono text-xs font-semibold text-app-brand">
                  Bedah Baris {String(safeIndex + 1).padStart(2, '0')} dari{' '}
                  {String(totalLines).padStart(2, '0')}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={safeIndex === 0}
                    onClick={() => setSelectedIndex((i) => Math.max(0, i - 1))}
                    aria-label="Baris sebelumnya"
                    className="inline-flex items-center gap-0.5 rounded border border-app-border bg-app-surface px-2 py-1 font-mono text-[11px] text-app-body hover:bg-app-hover disabled:opacity-40"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>
                  <button
                    type="button"
                    disabled={safeIndex === totalLines - 1}
                    onClick={() => setSelectedIndex((i) => Math.min(totalLines - 1, i + 1))}
                    aria-label="Baris berikutnya"
                    className="inline-flex items-center gap-0.5 rounded border border-app-border bg-app-surface px-2 py-1 font-mono text-[11px] text-app-body hover:bg-app-hover disabled:opacity-40"
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="rounded bg-app-code-bg px-3 py-2 font-mono text-xs text-app-code-accent">
                <code className="break-words">{activeLine.code}</code>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-app-accent">
                  Sintaks / Token Kunci
                </p>
                <p className="mt-1 font-mono text-xs font-semibold text-app-brand">
                  {activeLine.syntaxFocus}
                </p>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-app-muted">
                  Makna &amp; Cara Kerja di Mesin
                </p>
                <p className="mt-1 text-xs leading-relaxed text-app-body">
                  {activeLine.explanation}
                </p>
              </div>

              <div className="rounded-md border border-app-border bg-app-elevated p-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-app-brand">
                  Mengapa Dipakai di Industri / Produksi
                </p>
                <p className="mt-1 text-xs leading-relaxed text-app-body">
                  {activeLine.whyUsed}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-app-border pt-3 font-mono text-[11px] text-app-muted">
              <span>Progres baca kode</span>
              <span>
                {Math.round(((safeIndex + 1) / totalLines) * 100)}% ({safeIndex + 1}/{totalLines})
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-4 overflow-hidden rounded-md border border-app-border bg-app-surface">
          <div className="divide-y divide-app-border">
            {block.lines.map((line, idx) => (
              <div key={idx} className="grid grid-cols-1 gap-3 p-3.5 md:grid-cols-12">
                <div className="md:col-span-5">
                  <div className="flex items-start gap-2 rounded bg-app-code-bg px-2.5 py-2 font-mono text-xs text-app-code-ink">
                    <span className="w-5 shrink-0 select-none text-right text-[#FBBF24]">
                      {idx + 1}
                    </span>
                    <code className="whitespace-pre-wrap break-words">{line.code}</code>
                  </div>
                  <p className="mt-1.5 font-mono text-[11px] font-semibold text-app-brand">
                    {line.syntaxFocus}
                  </p>
                </div>
                <div className="space-y-1.5 text-xs leading-relaxed md:col-span-7">
                  <p className="text-app-body">
                    <span className="font-semibold text-app-ink">Makna:</span>{' '}
                    {line.explanation}
                  </p>
                  <p className="text-app-muted">
                    <span className="font-semibold text-app-brand">Alasan Produksi:</span>{' '}
                    {line.whyUsed}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
