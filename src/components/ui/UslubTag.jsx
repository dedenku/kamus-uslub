import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { getEffectivePage } from '../../utils/dataset';
import { useData } from '../../context/DataContext';

export default function UslubTag({ uslub, pageOverrides = {}, verifiedMap = {}, size = 'md' }) {
  const { fungsiById } = useData();
  if (!uslub) return null;
  const fn = fungsiById[uslub.fungsi];
  const page = getEffectivePage(uslub, pageOverrides);
  const isVerified = !!verifiedMap[uslub.id] || !!uslub.diverifikasi;

  return (
    <span
      title={fn ? `${fn.nama} — ${fn.deskripsi}` : uslub.judul}
      className={`inline-flex items-center gap-1.5 rounded-xl bg-brand-gold-soft dark:bg-brand-gold/15 border border-brand-gold/40 dark:border-brand-gold/30 text-brand-navy dark:text-brand-gold-light font-semibold ${
        size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm'
      }`}
    >
      <span>{uslub.judul}</span>
      <span className="text-xs font-medium opacity-75">· hlm {page}</span>
      {isVerified && (
        <CheckCircle2
          className="h-3.5 w-3.5 text-accent-sage dark:text-emerald-400 shrink-0"
          aria-label="Terverifikasi di buku"
        />
      )}
    </span>
  );
}
