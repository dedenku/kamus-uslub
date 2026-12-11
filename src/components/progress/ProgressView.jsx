import React from 'react';
import { useData } from '../../context/DataContext';
import { SRS_BOX_LABELS, calculateStreak } from '../../utils/srs';

export default function ProgressView({ progress, onOpenLetterInCatalog }) {
  const { uslubList, fungsiList, letters } = useData();
  const now = Date.now();
  const seen = uslubList.filter((u) => progress.u[u.id]);
  const due = seen.filter((u) => progress.u[u.id].due <= now);
  const mastered = seen.filter((u) => progress.u[u.id].box >= 4);
  const streak = calculateStreak(progress.activeDays);

  const boxCounts = SRS_BOX_LABELS.map((_, idx) =>
    idx === 0
      ? uslubList.length - seen.length
      : seen.filter((u) => progress.u[u.id].box === idx).length
  );

  return (
    <div className="space-y-4">
      {/* Ringkasan Angka */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: `Dilatih dari ${uslubList.length}`, value: seen.length, cls: 'text-brand-navy dark:text-white' },
          { label: 'Jatuh tempo hari ini', value: due.length, cls: 'text-accent-terra dark:text-orange-300' },
          { label: 'Hampir lancar / lancar', value: mastered.length, cls: 'text-accent-sage dark:text-emerald-300' },
          { label: 'Streak harian', value: `${streak} hr`, cls: 'text-amber-600 dark:text-brand-gold-light' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-4 text-center shadow-card"
          >
            <div className={`font-display text-2xl sm:text-3xl font-bold ${stat.cls}`}>
              {stat.value}
            </div>
            <div className="text-xs text-ink-muted dark:text-ink-light-muted mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Distribusi 6 Kotak SRS */}
      <div className="rounded-2xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-4 sm:p-5 shadow-card">
        <h3 className="font-display text-base font-bold text-brand-navy dark:text-white mb-3">
          Distribusi Penguasaan (6 Kotak SRS)
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {SRS_BOX_LABELS.map((lbl, idx) => (
            <div
              key={lbl}
              className="rounded-xl bg-paper dark:bg-brand-navy-deep/60 border border-paper-border dark:border-paper-dark-border p-3 text-center"
            >
              <div className="font-display text-xl font-bold text-brand-navy dark:text-brand-gold-light">
                {boxCounts[idx]}
              </div>
              <div className="text-[11px] font-semibold text-ink-muted dark:text-ink-light-muted mt-0.5">
                {lbl}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progres Per Fungsi */}
      <div className="rounded-2xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-4 sm:p-5 shadow-card">
        <h3 className="font-display text-base font-bold text-brand-navy dark:text-white mb-3">
          Progres Per Fungsi Bahasa
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
          {fungsiList.map((f) => {
            const total = uslubList.filter((u) => u.fungsi === f.id);
            const done = total.filter((u) => progress.u[u.id]).length;
            const pct = total.length ? Math.round((100 * done) / total.length) : 0;

            return (
              <div key={f.id}>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="truncate pr-2">{f.nama}</span>
                  <span className="text-ink-muted dark:text-ink-light-muted shrink-0">
                    {done}/{total.length}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-paper-border dark:bg-paper-dark-border overflow-hidden">
                  <div
                    className="h-full bg-brand-navy dark:bg-brand-gold rounded-full transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Progres Per Huruf */}
      <div className="rounded-2xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-4 sm:p-5 shadow-card">
        <h3 className="font-display text-base font-bold text-brand-navy dark:text-white mb-1">
          Peta Huruf A–Z
        </h3>
        <p className="text-xs text-ink-muted dark:text-ink-light-muted mb-3">
          Klik huruf untuk melihat daftar uslub di Katalog.
        </p>
        <div className="flex flex-wrap gap-2">
          {letters.map((h) => {
            const total = uslubList.filter((u) => u.huruf === h);
            const done = total.filter((u) => progress.u[u.id]).length;
            const complete = done === total.length && total.length > 0;
            return (
              <button
                key={h}
                type="button"
                onClick={() => onOpenLetterInCatalog(h)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                  complete
                    ? 'bg-accent-sage text-white border-accent-sage'
                    : done > 0
                    ? 'bg-brand-gold-soft dark:bg-brand-gold/20 border-brand-gold/40 text-brand-navy dark:text-brand-gold-light'
                    : 'bg-paper dark:bg-brand-navy-deep border-paper-border dark:border-paper-dark-border text-ink-muted'
                }`}
              >
                {h} · {done}/{total.length}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
