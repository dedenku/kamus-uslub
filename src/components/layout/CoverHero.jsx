import React from 'react';
import { BookOpen, Flame, Clock } from 'lucide-react';

const FLOATING_ARABIC = [
  { text: 'كلامك', pos: 'top-3 left-6 -rotate-12 text-2xl' },
  { text: 'هناك', pos: 'top-10 left-1/4 rotate-6 text-xl' },
  { text: 'تسأل', pos: 'bottom-4 left-12 -rotate-6 text-2xl' },
  { text: 'هذا ما', pos: 'top-4 right-1/3 rotate-12 text-xl' },
  { text: 'شيء', pos: 'bottom-3 right-1/4 -rotate-12 text-2xl' },
  { text: 'هل العمل', pos: 'top-12 right-8 rotate-6 text-lg' },
  { text: 'تريد', pos: 'bottom-8 left-1/3 rotate-3 text-xl' },
];

export default function CoverHero({ dueCount, streak, seenCount, totalCount, onQuickFlashcard }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-brand-navy text-white shadow-card mb-6 no-print">
      {/* Ornamen kaligrafi Arab dekoratif seperti sampul buku */}
      <div className="pointer-events-none select-none" aria-hidden="true">
        {FLOATING_ARABIC.map((item, idx) => (
          <span
            key={idx}
            className={`absolute font-arabic font-bold text-white/[0.08] ${item.pos}`}
          >
            {item.text}
          </span>
        ))}
      </div>

      {/* Aksen awan emas di sudut kanan atas */}
      <div
        className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full bg-brand-gold/20 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 sm:p-6">
        <div className="flex items-center gap-4">
          <img
            src={`${import.meta.env.BASE_URL}book-cover.avif`}
            alt="Sampul Buku Kamus Uslub Arab Populer"
            className="hidden sm:block h-24 w-16 rounded-xl object-cover shadow-lg ring-2 ring-brand-gold/70 shrink-0"
          />
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-gold px-3 py-0.5 text-xs font-bold text-brand-navy mb-2 shadow-sm">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Pendamping Buku Fisik</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
              Latihan Uslub <span className="text-brand-gold-light">Arab Populer</span>
            </h1>
            <p className="text-sm text-blue-100/85 mt-1 max-w-xl">
              Karya Dr. Nasaruddin Idris Jauhar · 100% offline, tanpa AI, fokus melatih pola kalimat langsung bersama buku.
            </p>
          </div>
        </div>

        {/* Statistik ringkas */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 w-full sm:w-auto">
          <div className="flex items-center gap-2 rounded-2xl bg-white/10 backdrop-blur-sm px-3.5 py-2 border border-white/10">
            <Flame className="h-4 w-4 text-brand-gold-light shrink-0" />
            <div>
              <div className="text-xs text-blue-100/75">Streak</div>
              <div className="text-sm font-bold leading-tight">{streak} hari</div>
            </div>
          </div>

          <button
            type="button"
            onClick={onQuickFlashcard}
            className="flex items-center gap-2 rounded-2xl bg-brand-gold hover:bg-brand-gold-light text-brand-navy px-3.5 py-2 font-semibold transition shadow-gold text-left flex-1 sm:flex-initial justify-center sm:justify-start"
          >
            <Clock className="h-4 w-4 shrink-0" />
            <div>
              <div className="text-[11px] font-semibold opacity-80 leading-none">Jatuh tempo</div>
              <div className="text-sm font-bold leading-tight">{dueCount} kartu</div>
            </div>
          </button>

          <div className="hidden lg:flex items-center gap-2 rounded-2xl bg-white/10 backdrop-blur-sm px-3.5 py-2 border border-white/10">
            <div>
              <div className="text-xs text-blue-100/75">Dikenal</div>
              <div className="text-sm font-bold leading-tight">
                {seenCount}/{totalCount}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
