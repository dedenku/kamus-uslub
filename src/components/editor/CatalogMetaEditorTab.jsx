import React, { useState } from 'react';
import { useData } from '../../context/DataContext';

export default function CatalogMetaEditorTab() {
  const { fungsiList, topikList, genreList, updateSection } = useData();
  const [sub, setSub] = useState('fungsi');

  const updateFungsi = (idx, patch) => {
    updateSection(
      'fungsi_katalog',
      fungsiList.map((f, i) => (i === idx ? { ...f, ...patch } : f))
    );
  };

  const updateTopik = (idx, patch) => {
    updateSection(
      'topik_katalog',
      topikList.map((t, i) => (i === idx ? { ...t, ...patch } : t))
    );
  };

  const updateGenre = (idx, patch) => {
    updateSection(
      'genre_tulisan',
      genreList.map((g, i) => (i === idx ? { ...g, ...patch } : g))
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {[
          ['fungsi', `Fungsi (${fungsiList.length})`],
          ['topik', `Topik (${topikList.length})`],
          ['genre', `Genre Tulisan (${genreList.length})`],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setSub(id)}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
              sub === id
                ? 'bg-brand-navy text-white dark:bg-brand-gold dark:text-brand-navy'
                : 'bg-paper dark:bg-brand-navy-deep text-ink-muted'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {sub === 'fungsi' && (
        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
          {fungsiList.map((f, idx) => (
            <div
              key={f.id}
              className="rounded-2xl bg-paper/60 dark:bg-brand-navy-deep/50 border border-paper-border dark:border-paper-dark-border p-3.5 space-y-2"
            >
              <input
                type="text"
                value={f.nama}
                onChange={(e) => updateFungsi(idx, { nama: e.target.value })}
                className="w-full rounded-lg border border-paper-border dark:border-paper-dark-border bg-white dark:bg-paper-dark px-3 py-1.5 text-sm font-bold"
              />
              <textarea
                rows={2}
                value={f.fokus_baca}
                onChange={(e) => updateFungsi(idx, { fokus_baca: e.target.value })}
                placeholder="Fokus baca..."
                className="w-full rounded-lg border border-paper-border dark:border-paper-dark-border bg-white dark:bg-paper-dark px-3 py-1.5 text-xs"
              />
            </div>
          ))}
        </div>
      )}

      {sub === 'topik' && (
        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
          {topikList.map((t, idx) => (
            <div
              key={t.id}
              className="rounded-2xl bg-paper/60 dark:bg-brand-navy-deep/50 border border-paper-border dark:border-paper-dark-border p-3.5 space-y-2"
            >
              <input
                type="text"
                value={t.nama}
                onChange={(e) => updateTopik(idx, { nama: e.target.value })}
                className="w-full rounded-lg border border-paper-border dark:border-paper-dark-border bg-white dark:bg-paper-dark px-3 py-1.5 text-sm font-bold"
              />
              <div>
                <label className="block text-[11px] font-semibold text-ink-muted mb-1">
                  Kosakata yang disiapkan (pisahkan dengan koma)
                </label>
                <input
                  type="text"
                  value={t.kosakata_siapkan.join(', ')}
                  onChange={(e) =>
                    updateTopik(idx, {
                      kosakata_siapkan: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className="w-full rounded-lg border border-paper-border dark:border-paper-dark-border bg-white dark:bg-paper-dark px-3 py-1.5 text-xs"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {sub === 'genre' && (
        <div className="space-y-2.5">
          {genreList.map((g, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-paper/60 dark:bg-brand-navy-deep/50 border border-paper-border dark:border-paper-dark-border p-3.5 flex flex-wrap items-center gap-3"
            >
              <input
                type="text"
                value={g.n}
                onChange={(e) => updateGenre(idx, { n: e.target.value })}
                className="flex-1 min-w-[160px] rounded-lg border border-paper-border dark:border-paper-dark-border bg-white dark:bg-paper-dark px-3 py-1.5 text-sm font-semibold"
              />
              <div className="flex items-center gap-2 text-xs">
                {['Pemula', 'Menengah', 'Lanjut'].map((lbl, kIdx) => (
                  <label key={lbl} className="flex items-center gap-1">
                    <span className="text-ink-muted">{lbl}:</span>
                    <input
                      type="number"
                      min="10"
                      value={g.k[kIdx]}
                      onChange={(e) => {
                        const nextK = [...g.k];
                        nextK[kIdx] = Number(e.target.value) || 30;
                        updateGenre(idx, { k: nextK });
                      }}
                      className="w-16 rounded-lg border border-paper-border dark:border-paper-dark-border bg-white dark:bg-paper-dark px-2 py-1 text-center"
                    />
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
