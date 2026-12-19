import { type ChangeEvent, useRef, useState } from 'react';
import { ArrowLeft, Download, RotateCcw, Upload } from 'lucide-react';
import { PHASES } from '../data/curriculum';
import type { MasteryProgressState, PhaseId } from '../types';
import {
  calculateOverallAverage,
  calculatePhaseBreakdown,
  countCompletedPhases,
  countCompletedSubmodules,
  exportProgressJson,
  MASTERY_SCALE,
  parseImportedProgress,
  SCORE_WEIGHTS,
  SUBMODULES_PER_PHASE,
  TOTAL_PHASES,
  TOTAL_SUBMODULES,
} from '../utils/storage';

interface GradebookViewProps {
  state: MasteryProgressState;
  onOpenPhase: (id: PhaseId) => void;
  onBackHome: () => void;
  onImportState: (next: MasteryProgressState) => void;
  onResetAll: () => void;
}

export function GradebookView({
  state,
  onOpenPhase,
  onBackHome,
  onImportState,
  onResetAll,
}: GradebookViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const overallAvg = calculateOverallAverage(state);
  const completedPhases = countCompletedPhases(state);
  const completedSubmodules = countCompletedSubmodules(state);
  const completedLabs = PHASES.filter(
    (p) => state.phases[p.id].completedLabSteps.length >= p.handsOnLab.steps.length
  ).length;

  const handleExport = () => {
    const json = exportProgressJson(state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `tokokarsa-mastery-backup-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    setStatusMessage(
      'Cadangan progres 10 fase, checklist praktik laptop, kode jawaban, dan catatan berhasil diekspor ke JSON.'
    );
  };

  const handleImportFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const parsed = parseImportedProgress(text);
      if (!parsed) {
        setStatusMessage(
          'Gagal memuat cadangan: format file JSON tidak sesuai dengan struktur progres aplikasi ini.'
        );
        return;
      }
      onImportState(parsed);
      setStatusMessage('Progres belajar dan catatan pribadi berhasil dipulihkan dari file JSON.');
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-app-border pb-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-app-muted hover:text-app-brand"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Daftar Fase
        </button>
        <span className="font-mono text-xs text-app-muted">
          Penyimpanan Lokal Browser (Auto-Save)
        </span>
      </div>

      <header className="mt-8 pb-6">
        <p className="font-mono text-xs uppercase tracking-wider text-app-accent">
          Transkrip Penguasaan · TokoKarsa POS Curriculum
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-app-ink sm:text-4xl">
          Laporan Progres {TOTAL_PHASES} Fase ({TOTAL_SUBMODULES} Sub-Modul) &amp; Praktik Laptop
        </h1>
      </header>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="app-card-shadow rounded-xl border border-app-border bg-app-surface p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-app-muted">
            Rata-Rata Penguasaan
          </p>
          <p className="mt-1.5 font-mono text-3xl font-semibold tabular-nums text-app-brand">
            {overallAvg}
            <span className="text-sm font-normal text-app-muted"> / 100</span>
          </p>
        </div>
        <div className="app-card-shadow rounded-xl border border-app-border bg-app-surface p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-app-muted">
            Sub-Modul Tuntas
          </p>
          <p className="mt-1.5 font-mono text-3xl font-semibold tabular-nums text-app-ink">
            {completedSubmodules}
            <span className="text-sm font-normal text-app-muted"> / {TOTAL_SUBMODULES}</span>
          </p>
        </div>
        <div className="app-card-shadow rounded-xl border border-app-border bg-app-surface p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-app-muted">
            Praktik Laptop Tuntas
          </p>
          <p className="mt-1.5 font-mono text-3xl font-semibold tabular-nums text-app-success">
            {completedLabs}
            <span className="text-sm font-normal text-app-muted"> / {TOTAL_PHASES} Fase</span>
          </p>
        </div>
        <div className="app-card-shadow rounded-xl border border-app-border bg-app-surface p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-app-muted">
            Fase Tuntas (&ge; 70 Poin)
          </p>
          <p className="mt-1.5 font-mono text-3xl font-semibold tabular-nums text-app-accent">
            {completedPhases}
            <span className="text-sm font-normal text-app-muted"> / {TOTAL_PHASES} Fase</span>
          </p>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-app-ink">
          Rincian Skor, Sub-Modul &amp; Praktik Laptop per Fase
        </h2>
        <div className="app-card-shadow mt-4 overflow-x-auto rounded-xl border border-app-border bg-app-surface">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-app-border-strong bg-app-elevated font-mono text-app-ink">
              <tr>
                <th className="px-4 py-3.5">Fase</th>
                <th className="px-3 py-3.5 text-right">Sub-Modul</th>
                <th className="px-3 py-3.5 text-right">Materi ({SCORE_WEIGHTS.lesson})</th>
                <th className="px-3 py-3.5 text-right">Sim ({SCORE_WEIGHTS.simulator})</th>
                <th className="px-3 py-3.5 text-right">Tantangan ({SCORE_WEIGHTS.challenge})</th>
                <th className="px-3 py-3.5 text-right">Dari Nol ({SCORE_WEIGHTS.scratch})</th>
                <th className="px-3 py-3.5 text-right">Laptop ({SCORE_WEIGHTS.lab})</th>
                <th className="px-3 py-3.5 text-right">Kuis ({SCORE_WEIGHTS.quiz})</th>
                <th className="px-3 py-3.5 text-right">Total</th>
                <th className="px-4 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-app-border font-mono tabular-nums">
              {PHASES.map((phase) => {
                const b = calculatePhaseBreakdown(
                  state.phases[phase.id],
                  phase.handsOnLab.steps.length
                );
                return (
                  <tr key={phase.id} className="transition-colors hover:bg-app-elevated/60">
                    <td className="px-4 py-3 font-sans">
                      <span className="mr-2 font-mono font-semibold text-app-accent">
                        {String(phase.id).padStart(2, '0')}
                      </span>
                      <span className="font-medium text-app-ink">{phase.shortTitle}</span>
                    </td>
                    <td className="px-3 py-3 text-right text-app-body">
                      {b.completedSubmoduleCount}/{SUBMODULES_PER_PHASE}
                    </td>
                    <td className="px-3 py-3 text-right text-app-body">{b.lesson}</td>
                    <td className="px-3 py-3 text-right text-app-body">{b.simulator}</td>
                    <td className="px-3 py-3 text-right text-app-body">{b.challenge}</td>
                    <td className="px-3 py-3 text-right text-app-body">{b.scratch}</td>
                    <td className="px-3 py-3 text-right text-app-success">{b.lab}</td>
                    <td className="px-3 py-3 text-right text-app-body">{b.quiz}</td>
                    <td className="px-3 py-3 text-right font-semibold text-app-brand">
                      {b.total} ({b.grade})
                    </td>
                    <td className="px-4 py-3 text-right font-sans">
                      <button
                        type="button"
                        onClick={() => onOpenPhase(phase.id)}
                        className="text-xs font-medium text-app-brand underline hover:text-app-accent"
                      >
                        Buka
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {MASTERY_SCALE.map((tier) => (
          <div
            key={tier.code}
            className="rounded-xl border border-app-border bg-app-surface p-3.5"
          >
            <div className="flex items-baseline justify-between font-mono">
              <span className="text-base font-semibold text-app-brand">{tier.code}</span>
              <span className="text-[11px] text-app-muted">{tier.range}</span>
            </div>
            <p className="mt-1 text-xs text-app-body">{tier.label}</p>
          </div>
        ))}
      </section>

      <section className="app-card-shadow mt-10 rounded-2xl border border-app-border bg-app-surface p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-wider text-app-accent">
              Cadangan Data Lokal (JSON)
            </p>
            <h3 className="mt-1 font-serif text-lg font-semibold text-app-ink">
              Ekspor &amp; Impor Progres Belajar Anda
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-app-body">
              Karena progres disimpan langsung di browser tanpa login, Anda dapat mengekspor seluruh
              skor {TOTAL_SUBMODULES} sub-modul, checklist praktik laptop, kode latihan, dan catatan
              pribadi kapan saja untuk dipindahkan ke perangkat lain.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-2 rounded-lg bg-app-primary px-4 py-2 text-xs font-semibold text-white hover:bg-app-primary-hover"
            >
              <Download className="h-3.5 w-3.5" />
              Ekspor JSON
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-lg border border-app-border-strong bg-app-elevated px-4 py-2 text-xs font-medium text-app-ink hover:border-app-brand"
            >
              <Upload className="h-3.5 w-3.5" />
              Impor JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="hidden"
            />
          </div>
        </div>

        {statusMessage && (
          <p className="mt-4 rounded-lg border border-app-border bg-app-elevated px-3.5 py-2 text-xs text-app-ink">
            {statusMessage}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-app-border pt-4">
          <span className="text-xs text-app-muted">
            Ingin mengulang seluruh {TOTAL_PHASES} fase &amp; {TOTAL_SUBMODULES} sub-modul dari
            awal?
          </span>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-app-danger-border bg-app-danger-soft px-3 py-1.5 text-xs font-medium text-app-danger hover:brightness-110"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Semua Progres
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-app-danger">
                Hapus permanen seluruh skor &amp; catatan?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                  setStatusMessage('Seluruh progres dan catatan telah direset ke kondisi awal.');
                }}
                className="rounded-lg bg-[#BE123C] px-3 py-1.5 text-xs font-semibold text-white"
              >
                Ya, Hapus Semua
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-app-border-strong bg-app-elevated px-3 py-1.5 text-xs text-app-body"
              >
                Batal
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
