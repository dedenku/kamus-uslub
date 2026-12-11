import React from 'react';
import { getEffectivePage } from '../../utils/dataset';
import { useData } from '../../context/DataContext';
import UslubTag from '../ui/UslubTag';

export default function ModeMikro({ exercise, pageOverrides, verifiedMap }) {
  const { uslubById, fungsiById } = useData();
  return (
    <div className="space-y-4">
      {exercise.items.map((item, idx) => {
        const u = uslubById[item.id];
        if (!u) return null;
        const fn = fungsiById[u.fungsi];
        const page = getEffectivePage(u, pageOverrides);

        return (
          <div
            key={item.id}
            className="rounded-2xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-4 sm:p-5 shadow-card"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-ink-muted dark:text-ink-light-muted">
                Tantangan {idx + 1} dari {exercise.items.length}
              </span>
              <span className="text-xs font-semibold text-brand-navy dark:text-brand-gold-light">
                {fn?.nama}
              </span>
            </div>

            <div className="mb-3">
              <UslubTag
                uslub={u}
                pageOverrides={pageOverrides}
                verifiedMap={verifiedMap}
              />
            </div>

            <ol className="list-decimal pl-5 space-y-2 text-sm">
              <li>
                Buka bukumu di <b>hlm {page}</b> dan baca bagian uslub ini.{' '}
                <span className="text-ink-muted dark:text-ink-light-muted">{fn?.fokus_baca}</span>
              </li>
              <li>
                {item.ide} Gunakan situasi: <i>{item.sc.j}</i> di <b>{item.sc.tm}</b>.
              </li>
              <li>Tulis atau ucapkan 2 kalimat Arab dengan uslub ini.</li>
              <li>
                <span className="font-semibold text-accent-terra dark:text-orange-300">
                  Variasi:
                </span>{' '}
                {item.v}
              </li>
            </ol>
          </div>
        );
      })}
    </div>
  );
}
