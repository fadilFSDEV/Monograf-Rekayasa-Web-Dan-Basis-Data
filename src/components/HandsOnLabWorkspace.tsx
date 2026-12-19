import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  FolderTree,
  Info,
  Laptop,
  Layers,
  Square,
  Terminal,
} from 'lucide-react';
import { PHASE_ARCHITECTURE_GUIDES } from '../data/phaseArchitectureGuides';
import type { LabCommandBreakdown, PhaseModule, PhaseProgress } from '../types';
import { SCORE_WEIGHTS } from '../utils/storage';

interface HandsOnLabWorkspaceProps {
  phase: PhaseModule;
  progress: PhaseProgress;
  onToggleLabStep: (stepId: string) => void;
  onNextStep: () => void;
}

function parseAutoBreakdowns(terminalCommand: string): LabCommandBreakdown[] {
  const dictionary: Array<{ test: RegExp; explain: (line: string) => string }> = [
    {
      test: /^mkdir\s+/i,
      explain: (l) => `Membuat folder/direktori baru bernama "${l.replace(/^mkdir\s+/i, '').trim()}".`,
    },
    {
      test: /^cd\s+\.\./i,
      explain: () => 'Keluar / naik satu tingkat dari subfolder saat ini kembali ke folder induk di atasnya.',
    },
    {
      test: /^cd\s+/i,
      explain: (l) => `Memindahkan posisi kursor terminal masuk ke dalam folder "${l.replace(/^cd\s+/i, '').trim()}".`,
    },
    {
      test: /^git\s+init/i,
      explain: () => 'Mengaktifkan pelacakan riwayat perubahan Git (.git/) di dalam folder proyek sejak awal.',
    },
    {
      test: /^git\s+status/i,
      explain: () => 'Memeriksa daftar file yang baru dibuat/diubah dan memastikan file rahasia (.env) tidak ikut terlacak.',
    },
    {
      test: /^git\s+add\s+/i,
      explain: () => 'Menandai perubahan file yang sudah siap untuk dikunci ke dalam satu titik riwayat (staging).',
    },
    {
      test: /^git\s+commit\s+/i,
      explain: () => 'Menyimpan snapshot permanen kode yang sudah berhasil ke dalam riwayat Git lokal.',
    },
    {
      test: /^git\s+checkout\s+-b\s+/i,
      explain: (l) =>
        `Membuat sekaligus berpindah ke cabang (branch) eksperimen terisolasi "${l.replace(/^git\s+checkout\s+-b\s+/i, '').trim()}".`,
    },
    {
      test: /^git\s+checkout\s+/i,
      explain: (l) => `Berpindah kembali ke cabang "${l.replace(/^git\s+checkout\s+/i, '').trim()}".`,
    },
    {
      test: /^git\s+merge\s+/i,
      explain: () => 'Menggabungkan kode fitur dari branch eksperimen yang sudah lolos audit ke branch utama.',
    },
    {
      test: /^git\s+diff/i,
      explain: () => 'Menampilkan perbandingan baris-demi-baris seluruh perubahan kode untuk diaudit sebelum di-commit.',
    },
    {
      test: /^npm\s+init\s+-y/i,
      explain: () => 'Membuat file KTP proyek Node.js (package.json) secara instan dengan jawaban standar (-y).',
    },
    {
      test: /^npm\s+install\s+-D\s+/i,
      explain: (l) =>
        `Memasang alat bantu khusus tahap pengembangan (devDependencies: ${l.replace(/^npm\s+install\s+-D\s+/i, '').trim()}).`,
    },
    {
      test: /^npm\s+install$/i,
      explain: () => 'Mengunduh seluruh paket pustaka yang tercatat di package.json ke dalam folder node_modules/.',
    },
    {
      test: /^npm\s+install\s+/i,
      explain: (l) =>
        `Memasang paket utama runtime aplikasi (${l.replace(/^npm\s+install\s+/i, '').trim()}) ke dalam dependencies.`,
    },
    {
      test: /^npm\s+create\s+vite/i,
      explain: () => 'Memanggil generator resmi Vite untuk merakit kerangka proyek frontend React + TypeScript di folder client/.',
    },
    {
      test: /^npx\s+tsc\s+--noEmit/i,
      explain: () => 'Menjalankan pemeriksa tipe TypeScript ketat untuk memastikan 0 salah tipe tanpa menghasilkan file JS.',
    },
    {
      test: /^npx\s+vitest\s+run/i,
      explain: () => 'Menjalankan seluruh pengujian otomatis (unit test) satu kali sampai tuntas di terminal.',
    },
    {
      test: /^npx\s+tsx\s+/i,
      explain: () => 'Mengeksekusi file TypeScript (.ts) secara langsung menggunakan runner tsx di Node.js.',
    },
    {
      test: /^curl\s+/i,
      explain: () => 'Mengirim request HTTP uji langsung dari terminal untuk memeriksa status code, header, dan respons JSON API.',
    },
    {
      test: /^node\s+-e\s+/i,
      explain: () => 'Menjalankan skrip singkat Node.js satu baris untuk membangkitkan tanda tangan kriptografi HMAC uji.',
    },
  ];

  return terminalCommand
    .split('\n')
    .map((raw) => raw.trim())
    .filter((line) => line.length > 0 && !line.startsWith('#'))
    .map((line) => {
      const matched = dictionary.find((d) => d.test.test(line));
      return {
        command: line,
        meaning: matched
          ? matched.explain(line)
          : 'Menjalankan perintah langkah ini pada terminal sesuai direktori kerja aktif.',
      };
    });
}

export function HandsOnLabWorkspace({
  phase,
  progress,
  onToggleLabStep,
  onNextStep,
}: HandsOnLabWorkspaceProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [altModeByStep, setAltModeByStep] = useState<Record<string, 'primary' | 'secondary'>>({});
  const { handsOnLab } = phase;

  const archOverview = handsOnLab.architectureOverview ?? PHASE_ARCHITECTURE_GUIDES[phase.id];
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
      <section className="rounded-xl border border-app-border bg-app-elevated p-5 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-app-accent">
              <Laptop className="h-3.5 w-3.5" />
              Praktik Mandiri di Laptop Anda · Bobot {SCORE_WEIGHTS.lab} Poin
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-app-ink">
              {handsOnLab.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-app-muted">{handsOnLab.subtitle}</p>
          </div>

          <div className="min-w-[210px] rounded-lg border border-app-border bg-app-surface p-3.5">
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

        <div className="rounded-xl border border-app-brand/40 bg-app-surface p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-app-brand">
              <Layers className="h-4 w-4 text-app-accent" />
              Cetak Biru Arsitektur Praktik Fase {String(phase.id).padStart(2, '0')}
            </span>
            <span className="font-mono text-[11px] text-app-muted">
              Pahami &ldquo;Apa · Butuh Apa · Kenapa&rdquo; sebelum mengetik di terminal
            </span>
          </div>

          <div className="rounded-lg border border-app-border bg-app-elevated px-3.5 py-2 font-mono text-xs text-app-brand overflow-x-auto">
            {archOverview.flowSummary}
          </div>

          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 text-xs leading-relaxed">
            <div className="rounded-lg border border-app-border bg-app-elevated/55 p-3.5">
              <p className="font-mono text-[11px] font-semibold uppercase text-app-brand">
                1. Apa yang Kita Rakit Sekarang?
              </p>
              <p className="mt-1 text-app-body">{archOverview.whatWeBuild}</p>
            </div>
            <div className="rounded-lg border border-app-border bg-app-elevated/55 p-3.5">
              <p className="font-mono text-[11px] font-semibold uppercase text-app-accent">
                2. Kenapa Arsitektur Industri Mewajibkan Ini?
              </p>
              <p className="mt-1 text-app-body">{archOverview.whyItMatters}</p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-app-border">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-app-border bg-app-elevated font-mono text-app-ink">
                <tr>
                  <th className="px-3.5 py-2 font-semibold">3. Komponen yang Dibutuhkan</th>
                  <th className="px-3.5 py-2 font-semibold">Untuk Apa Dibutuhkan?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-app-border bg-app-surface">
                {archOverview.components.map((comp, idx) => (
                  <tr key={idx}>
                    <td className="px-3.5 py-2 align-top font-mono font-semibold text-app-brand">
                      {comp.component}
                    </td>
                    <td className="px-3.5 py-2 align-top leading-relaxed text-app-body">
                      {comp.purpose}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {handsOnLab.prerequisites.length > 0 && (
          <div className="border-t border-app-border pt-3.5">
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
          <div className="overflow-hidden rounded-lg border border-[#374151] bg-[#070B14]">
            <div className="flex items-center gap-2 border-b border-[#374151] bg-[#0F172A] px-4 py-2.5 font-mono text-xs text-[#E5E7EB]">
              <FolderTree className="h-3.5 w-3.5 text-[#FBBF24]" />
              <span>Struktur Folder di Laptop</span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-[#D1D5DB]">
              <code>{handsOnLab.folderTree}</code>
            </pre>
          </div>

          <div className="rounded-lg border border-app-accent/40 bg-app-accent-soft p-4 text-xs leading-relaxed text-app-body">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-app-accent">
              <Info className="h-3.5 w-3.5" />
              Aturan Emas Terminal di Windows / IDE
            </p>
            <ul className="mt-2 space-y-1.5">
              <li>
                • <strong>Perintah ditulis per baris</strong> (tanpa <code>&amp;&amp;</code>) agar
                bebas error di Windows PowerShell 5.1.
              </li>
              <li>
                • <strong>Terminal &ldquo;terkunci&rdquo; saat server hidup:</strong> Jangan
                dimatikan—klik tombol <strong>+</strong> (New Terminal) untuk membuka tab baru!
              </li>
            </ul>
          </div>

          {handsOnLab.troubleshooting.length > 0 && (
            <div className="rounded-lg border border-app-border bg-app-surface p-4">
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
            const selectedMode = altModeByStep[step.id] ?? 'primary';
            const useSecondary = Boolean(step.alternativeTerminal && selectedMode === 'secondary');
            const activeCommand = useSecondary
              ? step.alternativeTerminal!.command
              : step.terminalCommand;
            const activeBreakdowns = useSecondary
              ? (step.alternativeTerminal!.breakdowns ??
                parseAutoBreakdowns(step.alternativeTerminal!.command))
              : step.terminalCommand
                ? (step.commandBreakdowns ?? parseAutoBreakdowns(step.terminalCommand))
                : [];

            const cmdCopyId = `${step.id}-cmd-${selectedMode}`;
            const fileCopyId = `${step.id}-file`;

            return (
              <article
                key={step.id}
                className={`rounded-xl border bg-app-surface p-5 transition-colors ${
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

                {step.whyArchitecturally && (
                  <div className="mt-3 rounded-lg border-l-4 border-app-brand bg-app-elevated/75 px-3.5 py-2.5 text-xs leading-relaxed text-app-body">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-app-brand">
                      Alasan Arsitektur:{' '}
                    </span>
                    {step.whyArchitecturally}
                  </div>
                )}

                {step.alternativeTerminal && (
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] text-app-muted">Pilih Jalur Laptop:</span>
                    <button
                      type="button"
                      onClick={() =>
                        setAltModeByStep((prev) => ({ ...prev, [step.id]: 'primary' }))
                      }
                      className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                        selectedMode === 'primary'
                          ? 'border-app-brand bg-app-primary text-white'
                          : 'border-app-border bg-app-elevated text-app-body hover:bg-app-hover'
                      }`}
                    >
                      {step.alternativeTerminal.primaryLabel}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setAltModeByStep((prev) => ({ ...prev, [step.id]: 'secondary' }))
                      }
                      className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                        selectedMode === 'secondary'
                          ? 'border-app-brand bg-app-primary text-white'
                          : 'border-app-border bg-app-elevated text-app-body hover:bg-app-hover'
                      }`}
                    >
                      {step.alternativeTerminal.secondaryLabel}
                    </button>
                  </div>
                )}

                {activeCommand && (
                  <div className="mt-4 overflow-hidden rounded-lg border border-[#374151] bg-[#070B14]">
                    <div className="flex items-center justify-between border-b border-[#374151] bg-[#0F172A] px-3.5 py-2 font-mono text-[11px] text-[#D1D5DB]">
                      <span className="inline-flex items-center gap-1.5">
                        <Terminal className="h-3.5 w-3.5 text-[#FBBF24]" />
                        Terminal Laptop (Aman untuk Windows PowerShell &amp; Bash)
                      </span>
                      <button
                        type="button"
                        onClick={() => copyText(cmdCopyId, activeCommand)}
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
                      <code>{activeCommand}</code>
                    </pre>

                    {activeBreakdowns.length > 0 && (
                      <div className="border-t border-[#1E293B] bg-[#0B1220] px-3.5 py-3">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#93C5FD]">
                          Bedah Fungsi Tiap Baris Perintah:
                        </p>
                        <ul className="mt-2 space-y-1.5 text-xs">
                          {activeBreakdowns.map((item, bIdx) => (
                            <li key={bIdx} className="flex flex-col gap-0.5 sm:flex-row sm:gap-2.5">
                              <code className="shrink-0 font-mono text-[11px] font-semibold text-[#FDE68A]">
                                {item.command}
                              </code>
                              <span className="text-[#CBD5E1] leading-relaxed">
                                — {item.meaning}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {step.fileSnippet && (
                  <div className="mt-4 overflow-hidden rounded-lg border border-[#374151] bg-[#070B14]">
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

                {step.practicalTips && step.practicalTips.length > 0 && (
                  <div className="mt-4 rounded-lg border border-app-accent/40 bg-app-accent-soft p-3.5 text-xs leading-relaxed text-app-body">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-app-accent">
                      Catatan Lapangan (Supaya Tidak Bingung):
                    </p>
                    <ul className="mt-1.5 space-y-1">
                      {step.practicalTips.map((tip, tIdx) => (
                        <li key={tIdx}>• {tip}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-4 rounded-lg border border-app-border bg-app-elevated p-3.5 text-xs leading-relaxed text-app-body">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-app-success">
                    Tanda Berhasil di Laptop:{' '}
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
