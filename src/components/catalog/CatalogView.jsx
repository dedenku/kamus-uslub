import React, { useState, useMemo } from 'react';
import { Search, CheckCircle2, Play, RotateCcw } from 'lucide-react';
import {
  KOMPLEKSITAS_LABEL,
  REGISTER_LABEL,
  getEffectivePage,
} from '../../utils/dataset';
import { useData } from '../../context/DataContext';
import { SRS_BOX_LABELS, setUslubBox } from '../../utils/srs';
import UslubTag from '../ui/UslubTag';

export default function CatalogView({
  progress,
  setProgress,
  options,
  setOptions,
  onGoToGenerator,
  initialLetter = '',
}) {
  const { uslubList, fungsiList, topikList, fungsiById, topikById, letters } = useData();
  const [query, setQuery] = useState('');
  const [fnFilter, setFnFilter] = useState('');
  const [topicFilter, setTopicFilter] = useState('');
  const [boxFilter, setBoxFilter] = useState('');
  const [letterFilter, setLetterFilter] = useState(initialLetter);
  const [limit, setLimit] = useState(40);

  const getBox = (u) => (progress.u[u.id] ? progress.u[u.id].box : 0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return uslubList.filter((u) => {
      if (q && !u.judul.toLowerCase().includes(q)) return false;
      if (letterFilter && u.huruf !== letterFilter) return false;
      if (fnFilter && u.fungsi !== fnFilter && !u.fungsi_tambahan.includes(fnFilter)) return false;
      if (topicFilter && !u.topik_cocok.includes(topicFilter)) return false;
      if (boxFilter !== '' && getBox(u) !== Number(boxFilter)) return false;
      return true;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, fnFilter, topicFilter, boxFilter, letterFilter, progress.u, uslubList]);

  const toggleVerified = (id) => {
    const next = { ...(progress.verified || {}) };
    if (next[id]) delete next[id];
    else next[id] = true;
    setProgress({ ...progress, verified: next });
  };

  const updatePageOverride = (id, val) => {
    const num = Number(val);
    const next = { ...(progress.pageOverrides || {}) };
    if (!val || Number.isNaN(num) || num <= 0) delete next[id];
    else next[id] = num;
    setProgress({ ...progress, pageOverrides: next });
  };

  const resetFilters = () => {
    setQuery('');
    setFnFilter('');
    setTopicFilter('');
    setBoxFilter('');
    setLetterFilter('');
    setLimit(40);
  };

  return (
    <div className="space-y-4">
      {/* Panel Filter */}
      <div className="rounded-2xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-4 shadow-card space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          <div className="relative">
            <Search className="h-4 w-4 absolute left-3 top-2.5 text-ink-muted" />
            <input
              type="text"
              aria-label="Cari judul uslub"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(40);
              }}
              placeholder="Cari judul uslub..."
              className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep pl-9 pr-3 py-2 text-sm"
            />
          </div>

          <select
            aria-label="Filter fungsi"
            value={fnFilter}
            onChange={(e) => {
              setFnFilter(e.target.value);
              setLimit(40);
            }}
            className="rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-2 text-sm"
          >
            <option value="">Semua fungsi</option>
            {fungsiList.map((f) => (
              <option key={f.id} value={f.id}>
                {f.nama}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter topik"
            value={topicFilter}
            onChange={(e) => {
              setTopicFilter(e.target.value);
              setLimit(40);
            }}
            className="rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-2 text-sm"
          >
            <option value="">Semua topik</option>
            {topikList.map((t) => (
              <option key={t.id} value={t.id}>
                {t.nama}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter status penguasaan"
            value={boxFilter}
            onChange={(e) => {
              setBoxFilter(e.target.value);
              setLimit(40);
            }}
            className="rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-2 text-sm"
          >
            <option value="">Semua status</option>
            {SRS_BOX_LABELS.map((lbl, idx) => (
              <option key={lbl} value={idx}>
                {lbl}
              </option>
            ))}
          </select>
        </div>

        {/* Bar Huruf A-Z */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => {
              setLetterFilter('');
              setLimit(40);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold shrink-0 transition ${
              letterFilter === ''
                ? 'bg-brand-navy text-white dark:bg-brand-gold dark:text-brand-navy'
                : 'bg-paper dark:bg-brand-navy-deep text-ink-muted'
            }`}
          >
            Semua
          </button>
          {letters.map((h) => (
            <button
              key={h}
              type="button"
              onClick={() => {
                setLetterFilter(h === letterFilter ? '' : h);
                setLimit(40);
              }}
              className={`h-7 w-7 rounded-lg text-xs font-bold shrink-0 transition ${
                letterFilter === h
                  ? 'bg-brand-navy text-white dark:bg-brand-gold dark:text-brand-navy'
                  : 'bg-paper dark:bg-brand-navy-deep text-ink-muted hover:text-ink-primary'
              }`}
            >
              {h}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs text-ink-muted dark:text-ink-light-muted">
          <span>Menampilkan {filtered.length} uslub</span>
          {(query || fnFilter || topicFilter || boxFilter !== '' || letterFilter) && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 font-semibold text-brand-navy dark:text-brand-gold-light hover:underline"
            >
              <RotateCcw className="h-3 w-3" />
              Reset filter
            </button>
          )}
        </div>
      </div>

      {/* Daftar Kartu Katalog */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        {filtered.slice(0, limit).map((u) => {
          const isVerified = !!progress.verified?.[u.id];
          const currentPage = getEffectivePage(u, progress.pageOverrides);

          return (
            <div
              key={u.id}
              className="rounded-2xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-4 shadow-card flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <UslubTag
                    uslub={u}
                    pageOverrides={progress.pageOverrides}
                    verifiedMap={progress.verified}
                  />
                  {u.keluarga && (
                    <span className="rounded-lg bg-brand-navy/10 dark:bg-brand-gold/15 text-brand-navy dark:text-brand-gold-light px-2 py-0.5 text-[11px] font-semibold">
                      Keluarga: {u.keluarga}
                    </span>
                  )}
                </div>

                <div className="mt-2 text-xs text-ink-muted dark:text-ink-light-muted">
                  <span className="font-semibold text-ink-primary dark:text-ink-light">
                    {fungsiById[u.fungsi]?.nama}
                  </span>{' '}
                  · {REGISTER_LABEL[u.register]} · {KOMPLEKSITAS_LABEL[u.kompleksitas]}
                </div>
                <div className="mt-1 text-xs text-ink-muted dark:text-ink-light-muted">
                  {u.topik_cocok.map((t) => topikById[t]?.nama).filter(Boolean).join(' · ')}
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-paper-border dark:border-paper-dark-border">
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    aria-label="Status uslub"
                    value={getBox(u)}
                    onChange={(e) => setProgress(setUslubBox(progress, u.id, Number(e.target.value)))}
                    className="rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-2.5 py-1.5 text-xs font-semibold"
                  >
                    {SRS_BOX_LABELS.map((lbl, idx) => (
                      <option key={lbl} value={idx}>
                        {lbl}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => {
                      setOptions({ ...options, src: 'manual', manual: [u.id] });
                      onGoToGenerator();
                    }}
                    className="inline-flex items-center gap-1 rounded-xl bg-brand-gold hover:bg-brand-gold-light text-brand-navy px-3 py-1.5 text-xs font-bold transition"
                  >
                    <Play className="h-3 w-3" />
                    Latih ini
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleVerified(u.id)}
                    className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition ${
                      isVerified
                        ? 'bg-accent-sage/15 border-accent-sage/40 text-accent-sage dark:text-emerald-300'
                        : 'border-paper-border dark:border-paper-dark-border text-ink-muted'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {isVerified ? 'Sudah dicek' : 'Tandai dicek'}
                  </button>

                  <div className="flex items-center gap-1 ml-auto text-xs">
                    <span className="text-ink-muted">Hlm:</span>
                    <input
                      type="number"
                      min="1"
                      aria-label={`Koreksi halaman untuk ${u.judul}`}
                      value={currentPage}
                      onChange={(e) => updatePageOverride(u.id, e.target.value)}
                      className="w-16 rounded-lg border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-2 py-1 text-xs text-center"
                    />
                  </div>
                </div>

                <input
                  type="text"
                  aria-label={`Catatan pribadi untuk ${u.judul}`}
                  value={progress.note?.[u.id] || ''}
                  onChange={(e) =>
                    setProgress({
                      ...progress,
                      note: { ...(progress.note || {}), [u.id]: e.target.value },
                    })
                  }
                  placeholder="Catatan pribadi (contoh di buku, nuansa, dll)..."
                  className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-1.5 text-xs"
                />
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length > limit && (
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => setLimit((prev) => prev + 40)}
            className="rounded-2xl border border-paper-border dark:border-paper-dark-border bg-white dark:bg-paper-dark px-6 py-2.5 text-sm font-semibold hover:bg-paper dark:hover:bg-brand-navy-deep transition"
          >
            Tampilkan lebih banyak ({filtered.length - limit} tersisa)
          </button>
        </div>
      )}
    </div>
  );
}
