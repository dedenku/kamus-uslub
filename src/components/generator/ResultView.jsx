import React, { useState } from 'react';
import { Copy, Check, Printer, RefreshCw, Shuffle } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { MODES } from '../../utils/generator';
import { formatExerciseToText } from '../../utils/exportText';
import UslubTag from '../ui/UslubTag';
import RateBar from '../ui/RateBar';
import { BookReminder } from './SharedBlocks';
import ModeDialog from './ModeDialog';
import ModeTulis from './ModeTulis';
import ModeMikro from './ModeMikro';
import ModeBedakan from './ModeBedakan';

const MODE_COMPONENTS = {
  dialog: ModeDialog,
  tulis: ModeTulis,
  mikro: ModeMikro,
  bedakan: ModeBedakan,
};

export default function ResultView({
  exercise,
  progress,
  setProgress,
  onRegenerate,
  onSwapSituation,
}) {
  const { uslubById } = useData();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        formatExerciseToText(exercise, progress.pageOverrides, uslubById)
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Abaikan error clipboard
    }
  };

  const ModeView = MODE_COMPONENTS[exercise.mode] || ModeDialog;

  return (
    <div id="hasil" className="mt-6 space-y-4">
      {/* Header Hasil */}
      <div className="rounded-2xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border px-4 py-3 flex flex-wrap items-center justify-between gap-2 shadow-card">
        <div className="flex items-center gap-2.5">
          <span className="rounded-xl bg-brand-navy text-white dark:bg-brand-gold dark:text-brand-navy px-3 py-1 text-xs font-bold">
            {MODES[exercise.mode]}
          </span>
          <span className="text-xs font-mono text-ink-muted dark:text-ink-light-muted">
            kode: {exercise.seed}
          </span>
        </div>

        <div className="flex items-center gap-2 no-print">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-xl border border-paper-border dark:border-paper-dark-border px-3 py-1.5 text-xs font-semibold hover:bg-paper dark:hover:bg-brand-navy-deep transition"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-accent-sage" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Tersalin' : 'Salin teks'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-paper-border dark:border-paper-dark-border px-3 py-1.5 text-xs font-semibold hover:bg-paper dark:hover:bg-brand-navy-deep transition"
          >
            <Printer className="h-3.5 w-3.5" />
            Cetak
          </button>
        </div>
      </div>

      {/* Ringkasan Uslub */}
      <div className="rounded-2xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-4 sm:p-5 shadow-card">
        <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink-muted dark:text-ink-light-muted mb-2.5">
          Uslub yang Dilatih
        </h3>
        <div className="flex flex-wrap gap-2">
          {exercise.ids.map((id) => (
            <UslubTag
              key={id}
              uslub={uslubById[id]}
              pageOverrides={progress.pageOverrides}
              verifiedMap={progress.verified}
            />
          ))}
        </div>
        <BookReminder />
      </div>

      {/* Konten Spesifik Mode */}
      <ModeView
        exercise={exercise}
        pageOverrides={progress.pageOverrides}
        verifiedMap={progress.verified}
      />

      {/* Penilaian Diri SRS */}
      <div className="no-print">
        <RateBar exercise={exercise} progress={progress} setProgress={setProgress} />
      </div>

      {/* Aksi Bawah */}
      <div className="flex flex-wrap gap-2.5 no-print">
        <button
          type="button"
          onClick={onRegenerate}
          className="inline-flex items-center gap-2 rounded-2xl bg-brand-navy hover:bg-brand-navy-light dark:bg-brand-gold dark:hover:bg-brand-gold-light text-white dark:text-brand-navy font-semibold px-5 py-2.5 text-sm transition"
        >
          <RefreshCw className="h-4 w-4" />
          Buat latihan baru
        </button>
        <button
          type="button"
          onClick={onSwapSituation}
          className="inline-flex items-center gap-2 rounded-2xl border border-paper-border dark:border-paper-dark-border bg-white dark:bg-paper-dark px-5 py-2.5 text-sm font-semibold hover:bg-paper dark:hover:bg-brand-navy-deep transition"
        >
          <Shuffle className="h-4 w-4" />
          Ganti situasi, uslub sama
        </button>
      </div>
    </div>
  );
}
