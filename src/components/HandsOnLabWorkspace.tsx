import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  FolderTree,
  Laptop,
  Square,
  Terminal,
} from 'lucide-react';
import type { PhaseModule, PhaseProgress } from '../types';
import { SCORE_WEIGHTS } from '../utils/storage';

interface HandsOnLabWorkspaceProps {
  phase: PhaseModule;
  progress: PhaseProgress;
  onToggleLabStep: (stepId: string) => void;
  onNextStep: () => void;
}

export function HandsOnLabWorkspace({
  phase,
  progress,
  onToggleLabStep,
  onNextStep,
}: HandsOnLabWorkspaceProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const { handsOnLab } = phase;

  const completedSet = new Set(progress.completedLabSteps);
  const totalSteps = handsOnLab.steps.length;
  const completedCount = handsOnLab.steps.filter((s) => completedSet.has(s.id)).length;
  const percent = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    } catch {
      // Fallback silent if clipboard permission is unavailable
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-md border border-app-border bg-app-elevated p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-app-accent">
              <Laptop className="h-3.5 w-3.5" />
              Praktik Nyata di Laptop Anda · Bobot {SCORE_WEIGHTS.lab} Poin
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-app-ink">
              {handsOnLab.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-app-muted">{handsOnLab.subtitle}</p>
          </div>

          <div className="min-w-[210px] rounded-md border border-app-border bg-app-surface p-3.5">
            <div className="flex items-baseline justify-between font-mono text-xs">
              <span className="text-app-muted">Langkah Laptop</span>
              <span className="font-semibold text-app-brand">
                {completedCount}/{totalSteps} ({percent}%)
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-sm bg-app-border-strong">
              <div
                className="h-full bg-[#047857] transition-all"
                style={{ width: `${percent}%` }}
              />
            </div>
            <p className="mt-2 font-mono text-[11px] text-app-muted">
              {handsOnLab.projectFolderStatus}
            </p>
          </div>
        </div>

        {handsOnLab.prerequisites.length > 0 && (
          <div className="mt-4 border-t border-app-border pt-3.5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-app-brand">
              Prasyarat di Komputer Anda:
            </p>
            <ul className="mt-1.5 flex flex-wrap gap-x-6 gap-y-1 text-xs text-app-body">
              {handsOnLab.prerequisites.map((req, idx) => (
                <li key={idx} className="flex items-center gap-1.5">
                  <span className="font-mono text-app-accent">•</span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
          <div className="overflow-hidden rounded-md border border-[#374151] bg-[#070B14]">
            <div className="flex items-center gap-2 border-b border-[#374151] bg-[#0F172A] px-4 py-2.5 font-mono text-xs text-[#E5E7EB]">
              <FolderTree className="h-3.5 w-3.5 text-[#FBBF24]" />
              <span>Struktur Folder di Laptop</span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-[#D1D5DB]">
              <code>{handsOnLab.folderTree}</code>
            </pre>
          </div>

          {handsOnLab.troubleshooting.length > 0 && (
            <div className="rounded-md border border-app-border bg-app-surface p-4">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-app-danger">
                <AlertTriangle className="h-3.5 w-3.5" />
                P3K Error Lokal di Laptop
              </p>
              <div className="mt-3 divide-y divide-app-border text-xs leading-relaxed">
                {handsOnLab.troubleshooting.map((item, idx) => (
                  <div key={idx} className="py-3 first:pt-0 last:pb-0">
                    <p className="font-mono text-[11px] font-semibold text-app-danger">
                      {item.errorSignature}
                    </p>
                    <p className="mt-1 text-app-muted">
                      <strong className="text-app-ink">Penyebab:</strong> {item.cause}
                    </p>
                    <p className="mt-1 text-app-success">
                      <strong>Solusi:</strong> {item.fix}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>

        <div className="space-y-6 lg:col-span-8">
          {handsOnLab.steps.map((step, index) => {
            const isDone = completedSet.has(step.id);
            const cmdCopyId = `${step.id}-cmd`;
            const fileCopyId = `${step.id}-file`;

            return (
              <article
                key={step.id}
                className={`rounded-md border bg-app-surface p-5 transition-colors ${
                  isDone ? 'border-app-success-border' : 'border-app-border'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-app-border pb-3.5">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-app-accent">
                      Langkah Praktik {String(index + 1).padStart(2, '0')} dari{' '}
                      {String(totalSteps).padStart(2, '0')}
                    </p>
                    <h3 className="mt-0.5 font-serif text-xl font-semibold text-app-ink">
                      {step.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleLabStep(step.id)}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                      isDone
                        ? 'border border-app-success-border bg-app-success-soft text-app-success'
                        : 'border border-app-brand bg-app-surface text-app-brand hover:bg-app-primary hover:text-white'
                    }`}
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Sudah Jalan di Laptop
                      </>
                    ) : (
                      <>
                        <Square className="h-3.5 w-3.5" />
                        Tandai Selesai di Laptop
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-app-body">{step.goal}</p>

                {step.terminalCommand && (
                  <div className="mt-4 overflow-hidden rounded-md border border-[#374151] bg-[#070B14]">
                    <div className="flex items-center justify-between border-b border-[#374151] bg-[#0F172A] px-3.5 py-2 font-mono text-[11px] text-[#D1D5DB]">
                      <span className="inline-flex items-center gap-1.5">
                        <Terminal className="h-3.5 w-3.5 text-[#FBBF24]" />
                        Terminal Laptop (PowerShell / Bash)
                      </span>
                      <button
                        type="button"
                        onClick={() => copyText(cmdCopyId, step.terminalCommand!)}
                        className="inline-flex items-center gap-1 rounded border border-[#4B5563] px-2 py-0.5 text-[11px] text-[#E5E7EB] hover:bg-[#374151]"
                      >
                        {copiedKey === cmdCopyId ? (
                          <>
                            <Check className="h-3 w-3 text-[#34D399]" />
                            Tersalin
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Salin Perintah
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-6 text-[#FDE68A]">
                      <code>{step.terminalCommand}</code>
                    </pre>
                  </div>
                )}

                {step.fileSnippet && (
                  <div className="mt-4 overflow-hidden rounded-md border border-[#374151] bg-[#070B14]">
                    <div className="flex items-center justify-between border-b border-[#374151] bg-[#0F172A] px-3.5 py-2 font-mono text-[11px] text-[#D1D5DB]">
                      <span>{step.fileSnippet.filePath}</span>
                      <button
                        type="button"
                        onClick={() => copyText(fileCopyId, step.fileSnippet!.code)}
                        className="inline-flex items-center gap-1 rounded border border-[#4B5563] px-2 py-0.5 text-[11px] text-[#E5E7EB] hover:bg-[#374151]"
                      >
                        {copiedKey === fileCopyId ? (
                          <>
                            <Check className="h-3 w-3 text-[#34D399]" />
                            Tersalin
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Salin Kode
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="max-h-[380px] overflow-auto p-3.5 font-mono text-xs leading-6 text-[#E5E7EB]">
                      <code>{step.fileSnippet.code}</code>
                    </pre>
                  </div>
                )}

                <div className="mt-4 rounded-md border border-app-border bg-app-elevated p-3.5 text-xs leading-relaxed text-app-body">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-app-success">
                    Verifikasi Berhasil di Laptop:{' '}
                  </span>
                  {step.verification}
                </div>
              </article>
            );
          })}

          <footer className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-app-rule pt-5">
            <span className="font-mono text-xs text-app-muted">
              Progres Praktik Fase {String(phase.id).padStart(2, '0')}: {completedCount}/
              {totalSteps} langkah terverifikasi
            </span>
            <button
              type="button"
              onClick={onNextStep}
              className="inline-flex items-center gap-2 rounded-md bg-app-primary px-5 py-2.5 text-xs font-medium text-white hover:bg-app-primary-hover"
            >
              Lanjut ke Kuis &amp; Catatan
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
}
