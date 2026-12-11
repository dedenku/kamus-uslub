import React from 'react';
import { History, ExternalLink, Trash2 } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { MODES } from '../../utils/generator';
import UslubTag from '../ui/UslubTag';

export default function HistoryView({ progress, setProgress, onOpenExercise }) {
  const { uslubById } = useData();
  const history = progress.hist || [];

  if (!history.length) {
    return (
      <div className="rounded-3xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-8 text-center shadow-card">
        <History className="h-10 w-10 mx-auto text-ink-muted/50 mb-2" />
        <h2 className="font-display text-lg font-bold text-brand-navy dark:text-white">
          Belum Ada Riwayat Latihan
        </h2>
        <p className="text-sm text-ink-muted dark:text-ink-light-muted mt-1">
          Latihan yang kamu buat akan tersimpan otomatis di sini agar mudah dibuka ulang.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {history.map((item, idx) => (
        <div
          key={`${item.seed}-${idx}`}
          className="rounded-2xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-4 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-lg bg-brand-navy text-white dark:bg-brand-gold dark:text-brand-navy px-2.5 py-0.5 font-bold">
                {MODES[item.mode]}
              </span>
              <span className="font-mono text-ink-muted dark:text-ink-light-muted">
                kode {item.seed}
              </span>
              <span className="text-ink-muted dark:text-ink-light-muted">
                · {new Date(item.t).toLocaleString('id-ID')}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {item.ids.map((id) => (
                <UslubTag
                  key={id}
                  size="sm"
                  uslub={uslubById[id]}
                  pageOverrides={progress.pageOverrides}
                  verifiedMap={progress.verified}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenExercise(item)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-gold hover:bg-brand-gold-light text-brand-navy px-3.5 py-2 text-xs font-bold transition"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Buka lagi
            </button>
            <button
              type="button"
              aria-label="Hapus riwayat"
              onClick={() =>
                setProgress({
                  ...progress,
                  hist: history.filter((_, j) => j !== idx),
                })
              }
              className="inline-flex items-center gap-1 rounded-xl border border-paper-border dark:border-paper-dark-border px-3 py-2 text-xs font-semibold text-accent-terra hover:bg-accent-terra/10 transition"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
