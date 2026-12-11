import React, { useState } from 'react';
import { BookOpen, MapPin, Users, Target, Zap } from 'lucide-react';
import { useData } from '../../context/DataContext';
import UslubTag from '../ui/UslubTag';

export function BookReminder() {
  return (
    <p className="flex items-start gap-2 text-xs sm:text-sm text-ink-muted dark:text-ink-light-muted mt-2">
      <BookOpen className="h-4 w-4 shrink-0 mt-0.5 text-brand-navy dark:text-brand-gold-light" />
      <span>
        Cari tiap uslub di bukumu lewat judul dan nomor halaman. Aplikasi ini sengaja tidak
        menampilkan bentuk Arabnya.
      </span>
    </p>
  );
}

export function KonteksCard({ exercise }) {
  const { topikById } = useData();
  const sc = exercise.sc;
  if (!sc) return null;
  const topicObj = sc.tp && topikById[sc.tp] ? topikById[sc.tp] : null;
  const vocab = topicObj ? topicObj.kosakata_siapkan : null;

  return (
    <div className="rounded-2xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-4 sm:p-5 shadow-card">
      <h2 className="font-display text-lg sm:text-xl font-bold text-brand-navy dark:text-white">
        {sc.j}
      </h2>

      {sc.tm !== 'bebas' ? (
        <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs sm:text-sm">
          <div className="flex items-center gap-2 rounded-xl bg-paper dark:bg-brand-navy-deep/60 px-3 py-2">
            <MapPin className="h-4 w-4 text-accent-terra shrink-0" />
            <span>
              Tempat: <b>{sc.tm}</b>
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-paper dark:bg-brand-navy-deep/60 px-3 py-2">
            <Users className="h-4 w-4 text-brand-navy dark:text-brand-gold-light shrink-0" />
            <span>
              Peran: <b>{sc.a}</b> & <b>{sc.b}</b>
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-paper dark:bg-brand-navy-deep/60 px-3 py-2">
            <Target className="h-4 w-4 text-accent-sage shrink-0" />
            <span>{sc.g}</span>
          </div>
        </div>
      ) : (
        <p className="text-sm text-ink-muted dark:text-ink-light-muted mt-1">
          Bahas topik ini secara wajar dengan lawan bicara.
        </p>
      )}

      {exercise.tw && (
        <div className="mt-3 flex items-start gap-2 rounded-xl bg-amber-50 dark:bg-brand-gold/10 border border-brand-gold/30 px-3.5 py-2.5 text-sm">
          <Zap className="h-4 w-4 text-amber-600 dark:text-brand-gold-light shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-amber-800 dark:text-brand-gold-light">Kejutan: </span>
            <span>{exercise.tw}</span>
          </div>
        </div>
      )}

      {vocab && (
        <p className="text-xs sm:text-sm text-ink-muted dark:text-ink-light-muted mt-3">
          <span className="font-semibold">Siapkan kosakata:</span> {vocab.join(', ')} (cari di
          kamus Arab-Indonesia).
        </p>
      )}
    </div>
  );
}

export function UslubChecklist({ ids, pageOverrides, verifiedMap }) {
  const { uslubById, fungsiById } = useData();
  const [checked, setChecked] = useState({});

  return (
    <ul className="space-y-2.5 my-3">
      {ids.map((id) => {
        const u = uslubById[id];
        if (!u) return null;
        const fn = fungsiById[u.fungsi];
        return (
          <li
            key={id}
            className={`rounded-xl border p-3 transition ${
              checked[id]
                ? 'bg-accent-sage-soft/50 dark:bg-emerald-900/20 border-accent-sage/40'
                : 'bg-paper/60 dark:bg-brand-navy-deep/40 border-paper-border dark:border-paper-dark-border'
            }`}
          >
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={!!checked[id]}
                onChange={() => setChecked({ ...checked, [id]: !checked[id] })}
                className="mt-1 h-4 w-4 rounded border-paper-border text-accent-sage focus:ring-accent-sage"
              />
              <div className="flex-1 min-w-0">
                <UslubTag
                  uslub={u}
                  pageOverrides={pageOverrides}
                  verifiedMap={verifiedMap}
                />
                {fn && (
                  <p className="text-xs sm:text-sm text-ink-muted dark:text-ink-light-muted mt-1.5">
                    {fn.fokus_baca}
                  </p>
                )}
              </div>
            </label>
          </li>
        );
      })}
    </ul>
  );
}
