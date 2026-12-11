import React, { useState } from 'react';
import { Plus, Search, X } from 'lucide-react';
import { useData } from '../../context/DataContext';

export default function GroupEditorTab() {
  const { kelompokList, uslubList, uslubById, updateSection } = useData();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [searchUslub, setSearchUslub] = useState('');
  const [newGroupName, setNewGroupName] = useState('');

  const current = kelompokList[selectedIdx];

  const searchResults = searchUslub.trim()
    ? uslubList
        .filter(
          (u) =>
            u.judul.toLowerCase().includes(searchUslub.trim().toLowerCase()) &&
            !current?.m.includes(u.id)
        )
        .slice(0, 10)
    : [];

  const updateGroup = (idx, patch) => {
    const next = kelompokList.map((g, i) => (i === idx ? { ...g, ...patch } : g));
    updateSection('kelompok', next);
  };

  const addGroup = () => {
    if (!newGroupName.trim()) return;
    const next = [...kelompokList, { n: newGroupName.trim(), m: [] }];
    updateSection('kelompok', next);
    setSelectedIdx(next.length - 1);
    setNewGroupName('');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
      {/* Daftar Kelompok */}
      <div className="md:col-span-5 space-y-2.5">
        <div className="flex gap-2">
          <input
            type="text"
            value={newGroupName}
            onChange={(e) => setNewGroupName(e.target.value)}
            placeholder="Nama kelompok baru..."
            className="flex-1 rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-1.5 text-xs"
          />
          <button
            type="button"
            onClick={addGroup}
            className="inline-flex items-center gap-1 rounded-xl bg-brand-gold text-brand-navy px-3 py-1.5 text-xs font-bold"
          >
            <Plus className="h-3.5 w-3.5" />
            Buat
          </button>
        </div>

        <div className="space-y-1.5 max-h-96 overflow-y-auto pr-1">
          {kelompokList.map((g, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`w-full text-left rounded-xl px-3 py-2 text-xs font-semibold border transition flex items-center justify-between gap-2 ${
                selectedIdx === idx
                  ? 'bg-brand-navy text-white border-brand-navy dark:bg-brand-gold dark:text-brand-navy'
                  : 'bg-paper/60 dark:bg-brand-navy-deep/50 border-paper-border dark:border-paper-dark-border'
              }`}
            >
              <span className="truncate">{g.n}</span>
              <span className="opacity-75 shrink-0">{g.m.length}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Detail Anggota Kelompok */}
      <div className="md:col-span-7">
        {current ? (
          <div className="rounded-2xl bg-paper/60 dark:bg-brand-navy-deep/50 border border-paper-border dark:border-paper-dark-border p-4 space-y-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Nama Kelompok</label>
              <input
                type="text"
                value={current.n}
                onChange={(e) => updateGroup(selectedIdx, { n: e.target.value })}
                className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-white dark:bg-paper-dark px-3 py-2 text-sm font-semibold"
              />
            </div>

            <div>
              <div className="text-xs font-semibold mb-1.5">
                Anggota Uslub ({current.m.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {current.m.map((id) => {
                  const u = uslubById[id];
                  if (!u) return null;
                  return (
                    <span
                      key={id}
                      className="inline-flex items-center gap-1 rounded-full bg-brand-gold-soft dark:bg-brand-gold/20 border border-brand-gold/40 text-brand-navy dark:text-brand-gold-light px-3 py-1 text-xs font-semibold"
                    >
                      {u.judul} (hlm {u.halaman})
                      <button
                        type="button"
                        aria-label={`Keluarkan ${u.judul}`}
                        onClick={() =>
                          updateGroup(selectedIdx, {
                            m: current.m.filter((x) => x !== id),
                          })
                        }
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 border-t border-paper-border dark:border-paper-dark-border">
              <label className="block text-xs font-semibold mb-1">
                Tambah Uslub ke Kelompok Ini
              </label>
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3 top-2.5 text-ink-muted" />
                <input
                  type="text"
                  value={searchUslub}
                  onChange={(e) => setSearchUslub(e.target.value)}
                  placeholder="Ketik judul uslub untuk ditambahkan..."
                  className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-white dark:bg-paper-dark pl-9 pr-3 py-2 text-xs"
                />
              </div>
              {searchResults.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {searchResults.map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => {
                        updateGroup(selectedIdx, { m: [...current.m, u.id] });
                        setSearchUslub('');
                      }}
                      className="rounded-full bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border px-2.5 py-1 text-xs font-semibold hover:border-brand-navy"
                    >
                      + {u.judul} (hlm {u.halaman})
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="text-sm text-ink-muted">Pilih kelompok di sebelah kiri.</div>
        )}
      </div>
    </div>
  );
}
