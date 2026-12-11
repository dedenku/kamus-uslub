import React from 'react';
import { REGISTER_LABEL, KOMPLEKSITAS_LABEL, getEffectivePage } from '../../utils/dataset';
import { useData } from '../../context/DataContext';
import UslubTag from '../ui/UslubTag';

export default function ModeBedakan({ exercise, pageOverrides, verifiedMap }) {
  const { uslubById, fungsiById } = useData();
  return (
    <div className="rounded-2xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-4 sm:p-5 shadow-card space-y-4">
      <div>
        <div className="text-xs font-bold uppercase tracking-wider text-accent-terra dark:text-orange-300">
          Kelompok Uslub Berdekatan
        </div>
        <h2 className="font-display text-lg sm:text-xl font-bold text-brand-navy dark:text-white mt-0.5">
          Bedakan: {exercise.cl}
        </h2>
        <p className="text-sm text-ink-muted dark:text-ink-light-muted mt-1">
          Uslub-uslub berikut maknanya berdekatan dan sering tertukar saat dipakai.
        </p>
      </div>

      {/* Perbandingan Berdampingan */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {exercise.ids.map((id) => {
          const u = uslubById[id];
          if (!u) return null;
          const fn = fungsiById[u.fungsi];
          return (
            <div
              key={id}
              className="rounded-2xl bg-paper dark:bg-brand-navy-deep/60 border border-paper-border dark:border-paper-dark-border p-3.5 flex flex-col justify-between gap-2"
            >
              <div>
                <UslubTag
                  uslub={u}
                  pageOverrides={pageOverrides}
                  verifiedMap={verifiedMap}
                />
                <div className="text-xs text-ink-muted dark:text-ink-light-muted mt-2">
                  {fn?.nama}
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
                <span className="rounded-md bg-white dark:bg-paper-dark px-2 py-0.5 border border-paper-border dark:border-paper-dark-border">
                  hlm {getEffectivePage(u, pageOverrides)}
                </span>
                <span className="rounded-md bg-white dark:bg-paper-dark px-2 py-0.5 border border-paper-border dark:border-paper-dark-border">
                  {REGISTER_LABEL[u.register]}
                </span>
                <span className="rounded-md bg-white dark:bg-paper-dark px-2 py-0.5 border border-paper-border dark:border-paper-dark-border">
                  {KOMPLEKSITAS_LABEL[u.kompleksitas]}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <ol className="list-decimal pl-5 space-y-2 text-sm">
        <li>
          Buka tiap uslub di buku sesuai nomor halaman. Catat nuansa makna, tingkat keformalan,
          dan posisinya dalam kalimat.
        </li>
        <li>
          Tulis satu kalimat Arab untuk tiap uslub, dengan konteks yang membuat pilihan tersebut
          paling pas.
        </li>
        <li>
          Dalam situasi <i>{exercise.sc.j}</i> di <b>{exercise.sc.tm}</b>, uslub mana yang paling
          tepat? Jelaskan alasannya.
        </li>
        <li>
          Cari satu kalimat yang bisa memakai lebih dari satu uslub di atas, dan satu kalimat yang
          hanya cocok untuk salah satunya.
        </li>
      </ol>
    </div>
  );
}
