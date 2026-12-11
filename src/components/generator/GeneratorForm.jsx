import React, { useState } from 'react';
import {
  MessageSquare,
  PenTool,
  Zap,
  GitCompare,
  Sparkles,
  Search,
  X,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { MODES, MODE_DESCRIPTIONS } from '../../utils/generator';

const MODE_ICONS = {
  dialog: MessageSquare,
  tulis: PenTool,
  mikro: Zap,
  bedakan: GitCompare,
};

export default function GeneratorForm({ options, setOptions, onGenerate }) {
  const { fungsiList, topikList, uslubList, uslubById, letters } = useData();
  const [query, setQuery] = useState('');

  const update = (key, val) => setOptions({ ...options, [key]: val });
  const toggleItem = (arr, item) =>
    arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];

  const searchResults = query.trim()
    ? uslubList.filter((u) => u.judul.toLowerCase().includes(query.trim().toLowerCase())).slice(
        0,
        18
      )
    : [];

  return (
    <div className="rounded-3xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-5 sm:p-6 shadow-card no-print">
      {/* Pilihan Mode Latihan */}
      <div className="mb-4">
        <div className="text-xs font-bold uppercase tracking-wider text-ink-muted dark:text-ink-light-muted mb-2.5">
          Pilih Mode Latihan
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {Object.entries(MODES).map(([key, label]) => {
            const Icon = MODE_ICONS[key];
            const active = options.mode === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => update('mode', key)}
                className={`flex items-center gap-2 rounded-2xl border px-3 py-2.5 text-left text-sm font-semibold transition ${
                  active
                    ? 'bg-brand-navy text-white border-brand-navy dark:bg-brand-gold dark:text-brand-navy dark:border-brand-gold shadow-sm'
                    : 'bg-paper dark:bg-brand-navy-deep/50 border-paper-border dark:border-paper-dark-border text-ink-primary dark:text-ink-light hover:border-brand-navy/40'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </div>
        <p className="text-xs sm:text-sm text-ink-muted dark:text-ink-light-muted mt-2">
          {MODE_DESCRIPTIONS[options.mode]}
        </p>
      </div>

      {/* Parameter Latihan */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label
            htmlFor="gen-topik"
            className="block text-xs font-semibold text-ink-muted dark:text-ink-light-muted mb-1"
          >
            Topik
          </label>
          <select
            id="gen-topik"
            value={options.topik}
            onChange={(e) => update('topik', e.target.value)}
            className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-2 text-sm"
          >
            <option value="">Semua topik</option>
            {topikList.map((t) => (
              <option key={t.id} value={t.id}>
                {t.nama}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="gen-bebas"
            className="block text-xs font-semibold text-ink-muted dark:text-ink-light-muted mb-1"
          >
            Atau topik bebas (opsional)
          </label>
          <input
            id="gen-bebas"
            type="text"
            value={options.bebas}
            onChange={(e) => update('bebas', e.target.value)}
            placeholder="mis. kehilangan dompet di stasiun"
            className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="gen-tingkat"
            className="block text-xs font-semibold text-ink-muted dark:text-ink-light-muted mb-1"
          >
            Tingkat Kesulitan
          </label>
          <select
            id="gen-tingkat"
            value={options.tingkat}
            onChange={(e) => update('tingkat', e.target.value)}
            className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-2 text-sm"
          >
            <option value="pemula">Pemula</option>
            <option value="menengah">Menengah</option>
            <option value="lanjut">Lanjut</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="gen-jumlah"
            className="block text-xs font-semibold text-ink-muted dark:text-ink-light-muted mb-1"
          >
            Jumlah Uslub
          </label>
          <select
            id="gen-jumlah"
            value={options.n}
            onChange={(e) => update('n', Number(e.target.value))}
            className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-2 text-sm"
          >
            {[1, 2, 3, 4, 5].map((num) => (
              <option key={num} value={num}>
                {num} uslub
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="gen-sumber"
            className="block text-xs font-semibold text-ink-muted dark:text-ink-light-muted mb-1"
          >
            Sumber Uslub
          </label>
          <select
            id="gen-sumber"
            value={options.src}
            onChange={(e) => update('src', e.target.value)}
            className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-2 text-sm"
          >
            <option value="terarah">Terarah sesuai topik</option>
            <option value="fungsi">Per fungsi</option>
            <option value="huruf">Per huruf</option>
            <option value="manual">Pilih sendiri</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="gen-register"
            className="block text-xs font-semibold text-ink-muted dark:text-ink-light-muted mb-1"
          >
            Register Bahasa
          </label>
          <select
            id="gen-register"
            value={options.reg}
            onChange={(e) => update('reg', e.target.value)}
            className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-2 text-sm"
          >
            <option value="auto">Otomatis</option>
            <option value="santai">Santai</option>
            <option value="formal">Formal</option>
          </select>
        </div>
      </div>

      {/* Sub-filter Per Fungsi */}
      {options.src === 'fungsi' && (
        <div className="mt-4 pt-3 border-t border-paper-border dark:border-paper-dark-border">
          <div className="text-xs font-semibold text-ink-muted dark:text-ink-light-muted mb-2">
            Pilih Fungsi (boleh lebih dari satu)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {fungsiList.map((f) => {
              const active = options.fungsi.includes(f.id);
              return (
                <button
                  key={f.id}
                  type="button"
                  title={f.deskripsi}
                  onClick={() => update('fungsi', toggleItem(options.fungsi, f.id))}
                  className={`rounded-full px-3 py-1 text-xs font-semibold border transition ${
                    active
                      ? 'bg-brand-gold text-brand-navy border-brand-gold'
                      : 'bg-paper dark:bg-brand-navy-deep border-paper-border dark:border-paper-dark-border hover:border-brand-navy/40'
                  }`}
                >
                  {f.nama}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Sub-filter Per Huruf */}
      {options.src === 'huruf' && (
        <div className="mt-4 pt-3 border-t border-paper-border dark:border-paper-dark-border">
          <label
            htmlFor="gen-huruf"
            className="block text-xs font-semibold text-ink-muted dark:text-ink-light-muted mb-1.5"
          >
            Huruf Awal Uslub
          </label>
          <div className="flex flex-wrap gap-1.5">
            {letters.map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => update('huruf', h)}
                className={`h-8 w-8 rounded-xl text-xs font-bold border transition ${
                  options.huruf === h
                    ? 'bg-brand-navy text-white border-brand-navy dark:bg-brand-gold dark:text-brand-navy'
                    : 'bg-paper dark:bg-brand-navy-deep border-paper-border dark:border-paper-dark-border'
                }`}
              >
                {h}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Sub-filter Manual */}
      {options.src === 'manual' && (
        <div className="mt-4 pt-3 border-t border-paper-border dark:border-paper-dark-border">
          <label
            htmlFor="gen-cari"
            className="block text-xs font-semibold text-ink-muted dark:text-ink-light-muted mb-1.5"
          >
            Cari & Pilih Uslub (maks. 5)
          </label>
          <div className="relative">
            <Search className="h-4 w-4 absolute left-3 top-2.5 text-ink-muted" />
            <input
              id="gen-cari"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ketik judul uslub, mis. meskipun"
              className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep pl-9 pr-3 py-2 text-sm"
            />
          </div>

          {searchResults.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2.5">
              {searchResults.map((u) => {
                const picked = options.manual.includes(u.id);
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => {
                      if (picked) {
                        update(
                          'manual',
                          options.manual.filter((x) => x !== u.id)
                        );
                      } else if (options.manual.length < 5) {
                        update('manual', [...options.manual, u.id]);
                      }
                    }}
                    className={`rounded-full px-3 py-1 text-xs font-semibold border transition ${
                      picked
                        ? 'bg-brand-gold text-brand-navy border-brand-gold'
                        : 'bg-paper dark:bg-brand-navy-deep border-paper-border dark:border-paper-dark-border'
                    }`}
                  >
                    {u.judul} · hlm {u.halaman}
                  </button>
                );
              })}
            </div>
          )}

          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs text-ink-muted dark:text-ink-light-muted">
            <span>Terpilih ({options.manual.length}/5):</span>
            {options.manual.length === 0 && <span className="italic">belum ada</span>}
            {options.manual.map((id) => {
              const u = uslubById[id];
              if (!u) return null;
              return (
                <span
                  key={id}
                  className="inline-flex items-center gap-1 rounded-full bg-brand-navy/10 dark:bg-brand-gold/20 text-brand-navy dark:text-brand-gold-light px-2.5 py-0.5 font-semibold"
                >
                  {u.judul}
                  <button
                    type="button"
                    aria-label={`Hapus ${u.judul}`}
                    onClick={() =>
                      update(
                        'manual',
                        options.manual.filter((x) => x !== id)
                      )
                    }
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Preferensi SRS & Tombol Buat */}
      <div className="mt-4 pt-3 border-t border-paper-border dark:border-paper-dark-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <label className="inline-flex items-center gap-2 text-xs sm:text-sm cursor-pointer select-none">
          <input
            type="checkbox"
            checked={options.prefer}
            onChange={(e) => update('prefer', e.target.checked)}
            className="h-4 w-4 rounded border-paper-border text-brand-navy focus:ring-brand-gold"
          />
          <span>Utamakan uslub baru atau yang waktunya diulang</span>
        </label>

        <button
          type="button"
          onClick={onGenerate}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-gold hover:bg-brand-gold-light text-brand-navy font-display font-bold px-6 py-3 text-sm sm:text-base shadow-gold transition w-full sm:w-auto"
        >
          <Sparkles className="h-4 w-4" />
          Buat Latihan
        </button>
      </div>
    </div>
  );
}
