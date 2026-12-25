import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  FileCode2,
  FolderTree,
  Info,
  Laptop,
  Layers,
  Square,
  Terminal,
} from 'lucide-react';
import { PHASE_ARCHITECTURE_GUIDES } from '../data/phaseArchitectureGuides';
import type {
  LabCodeSnippet,
  LabCommandBreakdown,
  LabTerminalBlock,
  PhaseModule,
  PhaseProgress,
} from '../types';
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
      explain: (l) => `Membuat folder baru bernama "${l.replace(/^mkdir\s+/i, '').trim()}".`,
    },
    {
      test: /^cd\s+\.\./i,
      explain: () => 'Keluar / naik satu tingkat kembali ke folder induk di atasnya.',
    },
    {
      test: /^cd\s+/i,
      explain: (l) => `Masuk ke dalam folder "${l.replace(/^cd\s+/i, '').trim()}".`,
    },
    {
      test: /^git\s+init\s+-b\s+main/i,
      explain: () =>
        'Mengaktifkan Git (.git/) dan langsung menamai cabang utamanya "main" (bukan master).',
    },
    {
      test: /^git\s+branch\s+-M\s+main/i,
      explain: () => 'Memastikan nama cabang aktif adalah "main" agar konsisten sampai Fase 09.',
    },
    {
      test: /^git\s+status/i,
      explain: () =>
        'Mengecek file yang berubah dan memastikan file rahasia (.env) tidak ikut terlacak.',
    },
    {
      test: /^git\s+add\s+/i,
      explain: () => 'Menandai perubahan file yang siap disimpan ke riwayat Git (staging).',
    },
    {
      test: /^git\s+commit\s+/i,
      explain: () => 'Mengunci titik simpanan permanen (commit) ke riwayat Git lokal.',
    },
    {
      test: /^git\s+checkout\s+-b\s+/i,
      explain: (l) =>
        `Membuat dan berpindah ke cabang eksperimen baru "${l.replace(/^git\s+checkout\s+-b\s+/i, '').trim()}".`,
    },
    {
      test: /^git\s+checkout\s+/i,
      explain: (l) => `Berpindah kembali ke cabang "${l.replace(/^git\s+checkout\s+/i, '').trim()}".`,
    },
    {
      test: /^git\s+merge\s+/i,
      explain: () => 'Menggabungkan kode fitur dari cabang eksperimen yang sudah lulus audit ke main.',
    },
    {
      test: /^git\s+diff/i,
      explain: () => 'Menampilkan rincian setiap baris kode yang berubah untuk diaudit.',
    },
    {
      test: /^npm\s+init\s+-y/i,
      explain: () => 'Membuat file KTP proyek Node.js (package.json) awal secara otomatis.',
    },
    {
      test: /^npm\s+install\s+-D\s+/i,
      explain: (l) =>
        `Memasang perkakas pengembangan (devDependencies: ${l.replace(/^npm\s+install\s+-D\s+/i, '').trim()}).`,
    },
    {
      test: /^npm\s+install$/i,
      explain: () => 'Mengunduh seluruh paket dari package.json ke dalam folder node_modules/.',
    },
    {
      test: /^npm\s+install\s+/i,
      explain: (l) =>
        `Memasang paket utama aplikasi (${l.replace(/^npm\s+install\s+/i, '').trim()}).`,
    },
    {
      test: /^npm\s+run\s+db:migrate/i,
      explain: () => 'Menjalankan skrip migrasi untuk membangun semua tabel .sql di PostgreSQL lokal.',
    },
    {
      test: /^npm\s+run\s+db:seed/i,
      explain: () => 'Menjalankan skrip pengisi akun uji kasir & owner ber-password hash bcrypt.',
    },
    {
      test: /^npm\s+run\s+dev/i,
      explain: () =>
        'Menyalakan server lokal dalam mode pantau otomatis (mengunci tab terminal ini selama server hidup).',
    },
    {
      test: /^npm\s+create\s+vite/i,
      explain: () =>
        'Memanggil generator resmi Vite untuk membuat proyek React + TypeScript di folder client/.',
    },
    {
      test: /^npx\s+tsc\s+--noEmit/i,
      explain: () => 'Memeriksa ketepatan seluruh tipe data TypeScript (harus bersih 0 error).',
    },
    {
      test: /^npx\s+vitest\s+run/i,
      explain: () => 'Menjalankan seluruh pengujian unit otomatis (Vitest) satu kali sampai selesai.',
    },
    {
      test: /^curl\.exe\s+/i,
      explain: () =>
        'Memanggil program cURL asli Windows (curl.exe, bukan alias PowerShell) untuk menguji respons HTTP API.',
    },
    {
      test: /^node\s+-e\s+/i,
      explain: () =>
        'Menjalankan skrip singkat Node.js untuk menghitung tanda tangan kriptografi HMAC-SHA256.',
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
          : 'Menjalankan instruksi langkah ini pada terminal aktif.',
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
              <Laptop className="h-3.5 w-3.5" strokeWidth={1.5} />
              Praktik Mandiri dari Nol di Laptop Anda · Bobot {SCORE_WEIGHTS.lab} Poin
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-app-ink">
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
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-app-elevated">
              <div
                className="h-full rounded-full bg-app-brand transition-all"
                style={{ width: `${percent}%` }}
              />
            </div>
            <p className="mt-2 font-mono text-[11px] text-app-muted">
              {handsOnLab.projectFolderStatus}
            </p>
          </div>
        </div>

        {archOverview && (
          <div className="rounded-xl border border-app-brand/40 bg-app-surface p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-app-brand">
                <Layers className="h-4 w-4 text-app-brand" strokeWidth={1.5} />
                Cetak Biru Arsitektur Praktik Fase {String(phase.id).padStart(2, '0')}
              </span>
              <span className="font-mono text-[11px] text-app-muted">
                Semua file ditulis UTUH 100% — tidak ada kode setengah-setengah
              </span>
            </div>

            <div className="rounded-lg border border-app-border bg-app-elevated px-3.5 py-2 font-mono text-xs text-app-brand overflow-x-auto">
              {archOverview.flowSummary}
            </div>

            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 text-xs leading-relaxed">
              <div className="rounded-lg border border-app-border bg-app-elevated/55 p-3.5">
                <p className="font-mono text-[11px] font-semibold uppercase text-app-brand">
                  1. Apa yang Kita Rakit di Fase Ini?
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
        )}

        {handsOnLab.prerequisites.length > 0 && (
          <div className="border-t border-app-border pt-3.5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-app-brand">
              Prasyarat Sebelum Memulai Fase Ini:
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
          <div className="overflow-hidden rounded-lg border border-app-code-border bg-app-code-bg">
            <div className="flex items-center gap-2 border-b border-app-code-border bg-app-code-bar px-4 py-2.5 font-mono text-xs text-app-code-ink">
              <FolderTree className="h-3.5 w-3.5 text-app-code-accent" strokeWidth={1.5} />
              <span>Struktur Folder Fase {String(phase.id).padStart(2, '0')}</span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-app-code-ink">
              <code>{handsOnLab.folderTree}</code>
            </pre>
          </div>

          <div className="rounded-lg border border-app-accent/40 bg-app-accent-soft p-4 text-xs leading-relaxed text-app-body">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-app-accent">
              <Info className="h-3.5 w-3.5" strokeWidth={1.5} />
              3 Aturan Anti-Bingung bagi Pemula Windows
            </p>
            {phase.id === 0 ? (
              <ul className="mt-2 space-y-1.5">
                <li>
                  • <strong>Buka terminal di VS Code:</strong> Tekan <code>Ctrl + `</code> (tombol
                  di bawah <code>Esc</code>, sebelah kiri angka <code>1</code>) atau klik menu{' '}
                  <strong>Terminal → New Terminal</strong>.
                </li>
                <li>
                  • <strong>Ketik satu baris per Enter (tanpa <code>&&</code>):</strong> Windows
                  PowerShell bawaan menolak penggabungan perintah memakai <code>&&</code>, jadi
                  jalankan tiap perintah di baris terpisah.
                </li>
                <li>
                  • <strong>Pakai <code>npm.cmd</code> bila <code>npm</code> diblokir:</strong> Jika
                  muncul pesan merah soal <code>npm.ps1</code> di PowerShell, cukup ganti{' '}
                  <code>npm</code> menjadi <code>npm.cmd</code> (100% aman).
                </li>
              </ul>
            ) : phase.id <= 4 ? (
              <ul className="mt-2 space-y-1.5">
                <li>
                  • <strong>Buka terminal di VS Code:</strong> Tekan <code>Ctrl + `</code> (tombol
                  di bawah <code>Esc</code>, sebelah kiri angka <code>1</code>) atau klik menu{' '}
                  <strong>Terminal → New Terminal</strong>.
                </li>
                <li>
                  • <strong>Ketik satu baris per Enter (tanpa <code>&&</code>):</strong> Windows
                  PowerShell bawaan menolak penggabungan perintah memakai <code>&&</code>.
                </li>
                <li>
                  • <strong>Pakai <code>curl.exe</code> bila menguji alamat web:</strong> Di Windows
                  PowerShell, tambahkan <code>.exe</code> agar memakai alat pengambil halaman asli,
                  bukan perintah bawaan lain.
                </li>
              </ul>
            ) : (
              <ul className="mt-2 space-y-1.5">
                <li>
                  • <strong>Cara buka terminal di editor kode (VS Code):</strong> Tekan{' '}
                  <code>Ctrl + `</code> atau klik menu <strong>Terminal → New Terminal</strong>.
                </li>
                <li>
                  • <strong>Terminal &ldquo;terkunci&rdquo; saat server jalan:</strong> Biarkan
                  hidup, klik tombol <strong>+</strong> untuk membuka tab terminal baru.
                </li>
                <li>
                  • <strong>Pakai <code>curl.exe</code> (bukan <code>curl</code>):</strong> Di
                  Windows PowerShell 5.1, wajib tulis <code>curl.exe</code> agar tidak bentrok
                  dengan alias <code>Invoke-WebRequest</code>.
                </li>
              </ul>
            )}
          </div>

          {handsOnLab.troubleshooting.length > 0 && (
            <div className="rounded-lg border border-app-border bg-app-surface p-4">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-app-danger">
                <AlertTriangle className="h-3.5 w-3.5" strokeWidth={1.5} />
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

            const hasAltTrack = Boolean(step.alternativeTrack);
            const hasLegacyAlt = Boolean(step.alternativeTerminal);
            const useSecondary = selectedMode === 'secondary' && (hasAltTrack || hasLegacyAlt);

            let resolvedTerminalBlocks: LabTerminalBlock[] = [];
            if (hasAltTrack && useSecondary) {
              resolvedTerminalBlocks = step.alternativeTrack!.secondaryTerminalBlocks;
            } else if (hasLegacyAlt && useSecondary) {
              const secLabel = step.alternativeTerminal!.secondaryLabel.toLowerCase();
              resolvedTerminalBlocks = [
                {
                  label: step.alternativeTerminal!.secondaryLabel,
                  shellType:
                    secLabel.includes('mac') || secLabel.includes('linux') || secLabel.includes('bash')
                      ? 'bash'
                      : 'powershell',
                  command: step.alternativeTerminal!.command,
                  breakdowns: step.alternativeTerminal!.breakdowns,
                },
              ];
            } else if (step.terminalBlocks && step.terminalBlocks.length > 0) {
              resolvedTerminalBlocks = step.terminalBlocks;
            } else if (step.terminalCommand) {
              resolvedTerminalBlocks = [
                {
                  label: 'Terminal Laptop (PowerShell / Bash)',
                  shellType: 'powershell',
                  command: step.terminalCommand,
                  breakdowns: step.commandBreakdowns,
                },
              ];
            }

            let resolvedSnippets: LabCodeSnippet[] = [];
            if (hasAltTrack && useSecondary && step.alternativeTrack!.secondaryFileSnippets) {
              resolvedSnippets = step.alternativeTrack!.secondaryFileSnippets;
            } else if (step.fileSnippets && step.fileSnippets.length > 0) {
              resolvedSnippets = step.fileSnippets;
            } else if (step.fileSnippet) {
              resolvedSnippets = [step.fileSnippet];
            }

            const primaryTrackLabel =
              step.alternativeTrack?.primaryLabel ?? step.alternativeTerminal?.primaryLabel;
            const secondaryTrackLabel =
              step.alternativeTrack?.secondaryLabel ?? step.alternativeTerminal?.secondaryLabel;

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
                    <h3 className="mt-0.5 text-xl font-bold tracking-tight text-app-ink">
                      {step.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleLabStep(step.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
                      isDone
                        ? 'border border-app-success-border bg-app-success-soft text-app-success'
                        : 'border border-app-brand/45 bg-app-surface text-app-brand hover:bg-app-primary hover:text-app-primary-ink'
                    }`}
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                        Sudah Jalan di Laptop
                      </>
                    ) : (
                      <>
                        <Square className="h-3.5 w-3.5" strokeWidth={1.5} />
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

                {primaryTrackLabel && secondaryTrackLabel && (
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] text-app-muted">Pilih Jalur Laptop:</span>
                    <button
                      type="button"
                      onClick={() =>
                        setAltModeByStep((prev) => ({ ...prev, [step.id]: 'primary' }))
                      }
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                        selectedMode === 'primary'
                          ? 'border-app-brand bg-app-primary text-app-primary-ink'
                          : 'border-app-border bg-app-elevated text-app-body hover:bg-app-hover'
                      }`}
                    >
                      {primaryTrackLabel}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setAltModeByStep((prev) => ({ ...prev, [step.id]: 'secondary' }))
                      }
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                        selectedMode === 'secondary'
                          ? 'border-app-brand bg-app-primary text-app-primary-ink'
                          : 'border-app-border bg-app-elevated text-app-body hover:bg-app-hover'
                      }`}
                    >
                      {secondaryTrackLabel}
                    </button>
                  </div>
                )}

                {resolvedTerminalBlocks.map((block, blockIdx) => {
                  const isPsql = block.shellType === 'psql-interactive';
                  const blockCopyId = `${step.id}-term-${selectedMode}-${blockIdx}`;
                  const breakdowns = block.breakdowns ?? parseAutoBreakdowns(block.command);

                  return (
                    <div
                      key={blockCopyId}
                      className={`mt-4 overflow-hidden rounded-lg border bg-app-code-bg ${
                        isPsql ? 'border-emerald-500/50' : 'border-app-code-border'
                      }`}
                    >
                      <div
                        className={`flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2 font-mono text-[11px] ${
                          isPsql
                            ? 'border-emerald-500/40 bg-emerald-950/60 text-emerald-200'
                            : 'border-app-code-border bg-app-code-bar text-app-code-ink'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 font-semibold">
                          <Terminal
                            className={`h-3.5 w-3.5 ${
                              isPsql ? 'text-emerald-400' : 'text-sky-400'
                            }`}
                          />
                          {block.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyText(blockCopyId, block.command)}
                          className="inline-flex items-center gap-1 rounded border border-app-code-border bg-app-code-bg px-2 py-0.5 text-[11px] text-app-code-ink hover:bg-app-code-bar"
                        >
                          {copiedKey === blockCopyId ? (
                            <>
                              <Check className="h-3 w-3 text-[#34D399]" />
                              Tersalin
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              Salin Perintah Ini
                            </>
                          )}
                        </button>
                      </div>

                      {block.warningNote && (
                        <div className="border-b border-[#1E293B] bg-amber-950/40 px-3.5 py-2 text-xs text-amber-200">
                          {block.warningNote}
                        </div>
                      )}

                      <pre
                        className={`devdocs-scroll overflow-x-auto p-3.5 font-mono text-xs leading-6 ${
                          isPsql ? 'text-emerald-200' : 'text-sky-200'
                        }`}
                      >
                        <code>{block.command}</code>
                      </pre>

                      {breakdowns.length > 0 && (
                        <div className="border-t border-[#1E293B] bg-[#0B1220] px-3.5 py-3">
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#93C5FD]">
                            Bedah Fungsi Tiap Baris Perintah:
                          </p>
                          <ul className="mt-2 space-y-1.5 text-xs">
                            {breakdowns.map((item, bIdx) => (
                              <li key={bIdx} className="flex flex-col gap-0.5 sm:flex-row sm:gap-2.5">
                                <code className="shrink-0 font-mono text-[11px] font-semibold text-sky-300">
                                  {item.command}
                                </code>
                                <span className="leading-relaxed text-slate-300">
                                  — {item.meaning}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}

                {resolvedSnippets.map((snippet, sIdx) => {
                  const snippetCopyId = `${step.id}-file-${selectedMode}-${sIdx}`;
                  const badge = snippet.actionLabel ?? 'ISI LENGKAP FILE';
                  const isReplace = badge === 'TIMPA SELURUH ISI FILE';
                  const isAppend = badge === 'TAMBAHKAN DI BAGIAN BAWAH';

                  return (
                    <div
                      key={snippetCopyId}
                      className="mt-4 overflow-hidden rounded-lg border border-app-code-border bg-app-code-bg"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-app-code-border bg-app-code-bar px-3.5 py-2 font-mono text-[11px] text-app-code-ink">
                        <div className="flex flex-wrap items-center gap-2">
                          <FileCode2 className="h-3.5 w-3.5 text-app-code-accent" />
                          <span className="font-semibold">{snippet.filePath}</span>
                          <span
                            className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                              isReplace
                                ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                                : isAppend
                                  ? 'bg-sky-500/20 text-sky-300 border border-sky-400/40'
                                  : 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                            }`}
                          >
                            {badge}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyText(snippetCopyId, snippet.code)}
                          className="inline-flex items-center gap-1 rounded border border-app-code-border px-2 py-0.5 text-[11px] text-app-code-ink hover:bg-app-code-bg"
                        >
                          {copiedKey === snippetCopyId ? (
                            <>
                              <Check className="h-3 w-3 text-[#34D399]" />
                              {isAppend ? 'Tersalin' : 'Tersalin Utuh'}
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              {isAppend ? 'Salin Tambahan' : 'Salin Seluruh File'}
                            </>
                          )}
                        </button>
                      </div>

                      {snippet.instruction && (
                        <div className="border-b border-[#1E293B] bg-[#0B1220] px-3.5 py-2 text-xs leading-relaxed text-[#CBD5E1]">
                          {snippet.instruction}
                        </div>
                      )}

                      <pre className="max-h-[420px] overflow-auto p-3.5 font-mono text-xs leading-6 text-[#E5E7EB]">
                        <code>{snippet.code}</code>
                      </pre>
                    </div>
                  );
                })}

                {step.practicalTips && step.practicalTips.length > 0 && (
                  <div className="mt-4 rounded-lg border border-app-accent/40 bg-app-accent-soft p-3.5 text-xs leading-relaxed text-app-body">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-app-accent">
                      Catatan Ramah Pemula (Supaya Tidak Terjebak):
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
              className="inline-flex items-center gap-2 rounded-full bg-app-cta-bg px-5 py-2.5 text-xs font-semibold text-app-cta-ink transition-colors hover:bg-app-cta-hover"
            >
              Lanjut ke Kuis &amp; Catatan
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
}
