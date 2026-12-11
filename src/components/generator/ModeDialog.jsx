import React from 'react';
import { useData } from '../../context/DataContext';
import { KonteksCard, UslubChecklist } from './SharedBlocks';
import Timer from '../ui/Timer';

export default function ModeDialog({ exercise, pageOverrides, verifiedMap }) {
  const { uslubById } = useData();
  return (
    <div className="space-y-4">
      <KonteksCard exercise={exercise} />

      <div className="rounded-2xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-4 sm:p-5 shadow-card space-y-4">
        <div>
          <h3 className="font-display text-base font-bold text-brand-navy dark:text-white">
            Tugas Percakapan ({exercise.turns} giliran)
          </h3>
          <p className="text-sm text-ink-muted dark:text-ink-light-muted mt-0.5">
            Susun dan latih percakapan (A memulai). Boleh diucapkan lantang atau ditulis. Sisipkan
            tiap uslub pada giliran yang disarankan.
          </p>
        </div>

        <UslubChecklist
          ids={exercise.ids}
          pageOverrides={pageOverrides}
          verifiedMap={verifiedMap}
        />

        {/* Posisi Giliran Visual */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted dark:text-ink-light-muted mb-2">
            Posisi Giliran yang Disarankan
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {exercise.pl.map((p) => {
              const u = uslubById[p.id];
              if (!u) return null;
              return (
                <div
                  key={p.id}
                  className="flex items-center gap-2.5 rounded-xl bg-paper dark:bg-brand-navy-deep/60 border border-paper-border dark:border-paper-dark-border px-3 py-2 text-sm"
                >
                  <span
                    className={`h-7 w-7 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 ${
                      p.w === 'A'
                        ? 'bg-brand-navy text-white'
                        : 'bg-brand-gold text-brand-navy'
                    }`}
                  >
                    {p.w}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs text-ink-muted dark:text-ink-light-muted">
                      Giliran ke-{p.g}
                    </div>
                    <div className="font-semibold truncate">{u.judul}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Ketentuan */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted dark:text-ink-light-muted mb-1.5">
            Ketentuan Tambahan
          </h4>
          <ul className="list-disc pl-5 text-sm space-y-1">
            {exercise.bt.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>

        <Timer />
      </div>

      <div className="rounded-2xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-4 sm:p-5 shadow-card">
        <h3 className="font-display text-base font-bold text-brand-navy dark:text-white mb-2">
          Cek Diri
        </h3>
        <ul className="list-disc pl-5 text-sm text-ink-muted dark:text-ink-light-muted space-y-1">
          <li>Tiap uslub dipakai pada kalimat yang maknanya memang cocok.</li>
          <li>Sudah dicocokkan dengan contoh pemakaian di buku.</li>
          <li>Bacakan ulang dialog secara lantang tanpa melihat catatan.</li>
        </ul>
      </div>
    </div>
  );
}
