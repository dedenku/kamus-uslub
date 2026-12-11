import React from 'react';
import { useData } from '../../context/DataContext';
import { SRS_BOX_LABELS, SRS_BOX_COLORS, rateUslub } from '../../utils/srs';
import UslubTag from './UslubTag';

const LEVELS = [
  { label: 'Belum paham', tone: 'hover:border-accent-terra hover:text-accent-terra' },
  { label: 'Mulai bisa', tone: 'hover:border-brand-gold hover:text-amber-700 dark:hover:text-brand-gold-light' },
  { label: 'Lancar', tone: 'hover:border-accent-sage hover:text-accent-sage dark:hover:text-emerald-300' },
];

export default function RateBar({ exercise, progress, setProgress }) {
  const { uslubById } = useData();
  return (
    <div className="rounded-2xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-4 sm:p-5 shadow-card">
      <h3 className="font-display text-base font-bold text-brand-navy dark:text-white">
        Penilaian Diri (Spaced Repetition)
      </h3>
      <p className="text-xs sm:text-sm text-ink-muted dark:text-ink-light-muted mt-0.5 mb-3">
        Setelah selesai berlatih, nilai tiap uslub untuk menjadwalkan kapan muncul lagi.
      </p>

      <div className="divide-y divide-paper-border dark:divide-paper-dark-border">
        {exercise.ids.map((id) => {
          const uslub = uslubById[id];
          if (!uslub) return null;
          const p = progress.u[id];
          const box = p ? p.box : 0;

          return (
            <div
              key={id}
              className="py-3 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <UslubTag
                  uslub={uslub}
                  pageOverrides={progress.pageOverrides}
                  verifiedMap={progress.verified}
                />
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${SRS_BOX_COLORS[box]}`}>
                  {SRS_BOX_LABELS[box]}
                </span>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                {LEVELS.map((lv, idx) => (
                  <button
                    key={lv.label}
                    type="button"
                    onClick={() => setProgress(rateUslub(progress, id, idx))}
                    className={`rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-1.5 text-xs font-semibold transition ${lv.tone}`}
                  >
                    {lv.label}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
