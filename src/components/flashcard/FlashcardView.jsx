import React, { useState, useEffect, useCallback } from 'react';
import { RotateCw, BookOpen, Sparkles, CheckCircle2 } from 'lucide-react';
import {
  KOMPLEKSITAS_LABEL,
  REGISTER_LABEL,
  getEffectivePage,
} from '../../utils/dataset';
import { useData } from '../../context/DataContext';
import { createRng, newSeed, shuffle } from '../../utils/generator';
import { markSeen, rateUslub, SRS_BOX_LABELS, SRS_BOX_COLORS } from '../../utils/srs';

const SESSION_MODES = [
  { id: 'mix', label: 'Campuran' },
  { id: 'due', label: 'Jatuh tempo saja' },
  { id: 'new', label: 'Uslub baru saja' },
];

export default function FlashcardView({ progress, setProgress }) {
  const { uslubList, uslubById, fungsiById, kelompokList } = useData();
  const [sessionMode, setSessionMode] = useState('mix');
  const [queue, setQueue] = useState([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const buildQueue = useCallback(
    (mode = sessionMode) => {
      const now = Date.now();
      const due = uslubList.filter(
        (u) => progress.u[u.id] && progress.u[u.id].due <= now
      ).sort((a, b) => progress.u[a.id].due - progress.u[b.id].due);

      const fresh = shuffle(
        uslubList.filter((u) => !progress.u[u.id]),
        createRng(newSeed())
      ).slice(0, 15);

      let list = [];
      if (mode === 'due') list = due.slice(0, 20);
      else if (mode === 'new') list = fresh.slice(0, 20);
      else list = [...due, ...fresh].slice(0, 20);

      return list.map((u) => u.id);
    },
    [progress.u, sessionMode, uslubList]
  );

  useEffect(() => {
    setQueue(buildQueue(sessionMode));
    setIndex(0);
    setFlipped(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionMode]);

  const currentId = queue[index];
  const currentUslub = currentId ? uslubById[currentId] : null;

  const handleRate = useCallback(
    (level) => {
      if (!currentUslub) return;
      const base = progress.u[currentUslub.id]
        ? progress
        : { ...progress, u: markSeen(progress, [currentUslub.id]) };
      setProgress(rateUslub(base, currentUslub.id, level));
      setFlipped(false);
      setIndex((prev) => prev + 1);
    },
    [currentUslub, progress, setProgress]
  );

  // Pintasan keyboard (Space = balik kartu, 1/2/3 = nilai)
  useEffect(() => {
    const onKey = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (e.code === 'Space') {
        e.preventDefault();
        if (currentUslub) setFlipped((f) => !f);
      } else if (flipped && ['1', '2', '3'].includes(e.key)) {
        handleRate(Number(e.key) - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentUslub, flipped, handleRate]);

  const restart = () => {
    setQueue(buildQueue(sessionMode));
    setIndex(0);
    setFlipped(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      {/* Filter Sesi */}
      <div className="rounded-2xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-3 flex flex-wrap items-center justify-between gap-2 shadow-card">
        <div className="flex flex-wrap gap-1.5">
          {SESSION_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setSessionMode(m.id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                sessionMode === m.id
                  ? 'bg-brand-navy text-white dark:bg-brand-gold dark:text-brand-navy'
                  : 'bg-paper dark:bg-brand-navy-deep text-ink-muted dark:text-ink-light-muted'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <span className="text-xs text-ink-muted dark:text-ink-light-muted hidden sm:inline">
          Pintasan: <kbd className="px-1.5 py-0.5 rounded bg-paper dark:bg-brand-navy-deep border border-paper-border dark:border-paper-dark-border">Space</kbd> balik · <kbd className="px-1.5 py-0.5 rounded bg-paper dark:bg-brand-navy-deep border border-paper-border dark:border-paper-dark-border">1-3</kbd> nilai
        </span>
      </div>

      {/* Kartu Selesai / Kosong */}
      {!queue.length || index >= queue.length ? (
        <div className="rounded-3xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-8 text-center shadow-card">
          <div className="mx-auto h-12 w-12 rounded-2xl bg-accent-sage/15 text-accent-sage flex items-center justify-center mb-3">
            {queue.length ? <CheckCircle2 className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
          </div>
          <h2 className="font-display text-xl font-bold text-brand-navy dark:text-white">
            {queue.length ? 'Sesi Kartu Selesai!' : 'Tidak Ada Kartu di Antrean'}
          </h2>
          <p className="text-sm text-ink-muted dark:text-ink-light-muted mt-1 mb-5">
            {queue.length
              ? `Kamu telah menyelesaikan ${queue.length} kartu latihan.`
              : 'Belum ada uslub yang jatuh tempo untuk mode ini.'}
          </p>
          <button
            type="button"
            onClick={restart}
            className="inline-flex items-center gap-2 rounded-2xl bg-brand-gold hover:bg-brand-gold-light text-brand-navy font-display font-bold px-6 py-2.5 text-sm shadow-gold transition"
          >
            <RotateCw className="h-4 w-4" />
            Mulai Sesi Baru
          </button>
        </div>
      ) : (
        /* Kartu 3D Flip */
        <div className="space-y-4">
          {/* Progress Bar Sesi */}
          <div className="flex items-center gap-3 text-xs font-semibold text-ink-muted dark:text-ink-light-muted">
            <span>
              Kartu {index + 1} dari {queue.length}
            </span>
            <div className="flex-1 h-2 rounded-full bg-paper-border dark:bg-paper-dark-border overflow-hidden">
              <div
                className="h-full bg-brand-gold transition-all duration-300"
                style={{ width: `${((index + 1) / queue.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="perspective-1000">
            <div
              className={`relative w-full min-h-[320px] transition-transform duration-500 preserve-3d ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Sisi Depan */}
              <div
                onClick={() => !flipped && setFlipped(true)}
                className="absolute inset-0 backface-hidden rounded-3xl bg-white dark:bg-paper-dark border-2 border-paper-border dark:border-paper-dark-border p-6 sm:p-8 flex flex-col justify-between shadow-card cursor-pointer hover:border-brand-gold/60 transition"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-xl bg-brand-navy/10 dark:bg-brand-gold/20 text-brand-navy dark:text-brand-gold-light px-2.5 py-1 text-xs font-bold">
                    Huruf {currentUslub.huruf}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      SRS_BOX_COLORS[progress.u[currentUslub.id]?.box || 0]
                    }`}
                  >
                    {SRS_BOX_LABELS[progress.u[currentUslub.id]?.box || 0]}
                  </span>
                </div>

                <div className="text-center my-6">
                  <h2 className="font-display text-2xl sm:text-4xl font-bold text-brand-navy dark:text-white">
                    {currentUslub.judul}
                  </h2>
                  <p className="text-sm text-ink-muted dark:text-ink-light-muted mt-3 max-w-md mx-auto">
                    Ingat-ingat: apa maknanya dan bagaimana pola Arabnya di buku? Buat{' '}
                    <b>satu kalimat Arab</b> sebelum membuka petunjuk.
                  </p>
                </div>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setFlipped(true);
                    }}
                    className="inline-flex items-center gap-2 rounded-2xl bg-brand-gold hover:bg-brand-gold-light text-brand-navy font-display font-bold px-6 py-2.5 text-sm shadow-gold transition"
                  >
                    Lihat Petunjuk & Halaman
                  </button>
                </div>
              </div>

              {/* Sisi Belakang */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-brand-navy text-white p-6 sm:p-8 flex flex-col justify-between shadow-card-hover overflow-y-auto">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-brand-gold text-brand-navy px-3 py-1 text-sm font-bold">
                      <BookOpen className="h-4 w-4" />
                      Buka hlm {getEffectivePage(currentUslub, progress.pageOverrides)}
                    </span>
                    <div className="flex gap-1.5 text-xs">
                      <span className="rounded-lg bg-white/15 px-2.5 py-1">
                        {REGISTER_LABEL[currentUslub.register]}
                      </span>
                      <span className="rounded-lg bg-white/15 px-2.5 py-1">
                        {KOMPLEKSITAS_LABEL[currentUslub.kompleksitas]}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-brand-gold-light">
                    {currentUslub.judul}
                  </h3>

                  {fungsiById[currentUslub.fungsi] && (
                    <div className="mt-3 rounded-2xl bg-white/10 p-3.5 text-sm space-y-1">
                      <div className="font-semibold text-brand-gold-light">
                        Fungsi: {fungsiById[currentUslub.fungsi].nama}
                      </div>
                      <p className="text-blue-100/90 text-xs sm:text-sm">
                        {fungsiById[currentUslub.fungsi].fokus_baca}
                      </p>
                    </div>
                  )}

                  {currentUslub.kelompok.length > 0 && (
                    <div className="mt-3 text-xs text-blue-100/85">
                      <span className="font-bold text-brand-gold-light">Mudah tertukar dengan: </span>
                      {currentUslub.kelompok
                        .map((kIdx) => {
                          const cl = kelompokList[kIdx];
                          if (!cl) return '';
                          const others = cl.m
                            .filter((id) => id !== currentUslub.id)
                            .slice(0, 4)
                            .map((id) => uslubById[id]?.judul)
                            .filter(Boolean)
                            .join(', ');
                          return `${cl.n} (${others})`;
                        })
                        .join('; ')}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-white/15 mt-4">
                  <div className="text-xs text-blue-100/75 mb-2 text-center">
                    Seberapa lancar kamu dengan uslub ini?
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { label: 'Belum paham', lv: 0, cls: 'bg-accent-terra hover:bg-accent-terra/90 text-white' },
                      { label: 'Mulai bisa', lv: 1, cls: 'bg-brand-gold hover:bg-brand-gold-light text-brand-navy' },
                      { label: 'Lancar', lv: 2, cls: 'bg-accent-sage hover:bg-emerald-600 text-white' },
                    ].map((btn) => (
                      <button
                        key={btn.label}
                        type="button"
                        onClick={() => handleRate(btn.lv)}
                        className={`rounded-xl py-2.5 px-2 text-xs sm:text-sm font-bold transition ${btn.cls}`}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
