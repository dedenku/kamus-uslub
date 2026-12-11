import React, { useState } from 'react';
import { Plus, Trash2, Edit3, Save, X } from 'lucide-react';
import { useData } from '../../context/DataContext';

export default function ScenarioEditorTab() {
  const { situasiList, twistList, batasanList, topikList, topikById, updateSection } = useData();
  const [topicFilter, setTopicFilter] = useState('');
  const [editingSit, setEditingSit] = useState(null);
  const [sitIdx, setSitIdx] = useState(-1);

  const [newTwist, setNewTwist] = useState('');
  const [newBatasan, setNewBatasan] = useState('');

  const filteredSituasi = situasiList
    .map((s, idx) => ({ ...s, _idx: idx }))
    .filter((s) => !topicFilter || s.tp === topicFilter);

  const saveSituasi = () => {
    if (!editingSit.j.trim() || !editingSit.tm.trim()) return;
    const clean = {
      tp: editingSit.tp,
      j: editingSit.j.trim(),
      tm: editingSit.tm.trim(),
      a: editingSit.a.trim() || 'Penutur A',
      b: editingSit.b.trim() || 'Penutur B',
      g: editingSit.g.trim() || 'berkomunikasi secara wajar',
    };
    const next =
      sitIdx === -1
        ? [clean, ...situasiList]
        : situasiList.map((item, i) => (i === sitIdx ? clean : item));
    updateSection('situasi', next);
    setEditingSit(null);
  };

  return (
    <div className="space-y-6">
      {/* Bagian Situasi */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <h3 className="font-display text-base font-bold text-brand-navy dark:text-white">
              Kartu Situasi ({situasiList.length})
            </h3>
            <select
              aria-label="Filter topik situasi"
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              className="rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-1.5 text-xs font-semibold"
            >
              <option value="">Semua topik</option>
              {topikList.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.nama}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => {
              setSitIdx(-1);
              setEditingSit({
                tp: topikList[0]?.id || '',
                j: '',
                tm: '',
                a: '',
                b: '',
                g: '',
              });
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-gold hover:bg-brand-gold-light text-brand-navy font-bold px-3.5 py-2 text-xs shadow-gold"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah Situasi
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-80 overflow-y-auto pr-1">
          {filteredSituasi.map((s) => (
            <div
              key={`${s.j}-${s._idx}`}
              className="rounded-2xl bg-paper/60 dark:bg-brand-navy-deep/50 border border-paper-border dark:border-paper-dark-border p-3 flex items-start justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-brand-navy dark:text-brand-gold-light">
                  {topikById[s.tp]?.nama || s.tp} · {s.tm}
                </div>
                <div className="font-bold text-sm truncate">{s.j}</div>
                <div className="text-xs text-ink-muted dark:text-ink-light-muted truncate">
                  {s.a} & {s.b} — {s.g}
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  aria-label="Edit situasi"
                  onClick={() => {
                    setSitIdx(s._idx);
                    setEditingSit(s);
                  }}
                  className="p-1.5 rounded-lg border border-paper-border dark:border-paper-dark-border bg-white dark:bg-paper-dark"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Hapus situasi"
                  onClick={() =>
                    updateSection(
                      'situasi',
                      situasiList.filter((_, i) => i !== s._idx)
                    )
                  }
                  className="p-1.5 rounded-lg border border-paper-border dark:border-paper-dark-border bg-white dark:bg-paper-dark text-accent-terra"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bagian Kejutan & Ketentuan */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-paper-border dark:border-paper-dark-border">
        <div className="space-y-2.5">
          <h3 className="font-display text-base font-bold text-brand-navy dark:text-white">
            Kejutan / Twist ({twistList.length})
          </h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={newTwist}
              onChange={(e) => setNewTwist(e.target.value)}
              placeholder="Tambah kejutan baru..."
              className="flex-1 rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-1.5 text-sm"
            />
            <button
              type="button"
              onClick={() => {
                if (!newTwist.trim()) return;
                updateSection('twist', [newTwist.trim(), ...twistList]);
                setNewTwist('');
              }}
              className="rounded-xl bg-brand-navy text-white px-3 py-1.5 text-xs font-bold"
            >
              Tambah
            </button>
          </div>
          <ul className="space-y-1.5 max-h-56 overflow-y-auto">
            {twistList.map((tw, idx) => (
              <li
                key={idx}
                className="flex items-center justify-between gap-2 rounded-xl bg-paper/60 dark:bg-brand-navy-deep/50 px-3 py-2 text-xs"
              >
                <span>{tw}</span>
                <button
                  type="button"
                  aria-label="Hapus kejutan"
                  onClick={() =>
                    updateSection(
                      'twist',
                      twistList.filter((_, i) => i !== idx)
                    )
                  }
                  className="text-accent-terra shrink-0"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2.5">
          <h3 className="font-display text-base font-bold text-brand-navy dark:text-white">
            Ketentuan / Batasan ({batasanList.length})
          </h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={newBatasan}
              onChange={(e) => setNewBatasan(e.target.value)}
              placeholder="Tambah ketentuan baru..."
              className="flex-1 rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-1.5 text-sm"
            />
            <button
              type="button"
              onClick={() => {
                if (!newBatasan.trim()) return;
                updateSection('batasan', [newBatasan.trim(), ...batasanList]);
                setNewBatasan('');
              }}
              className="rounded-xl bg-brand-navy text-white px-3 py-1.5 text-xs font-bold"
            >
              Tambah
            </button>
          </div>
          <ul className="space-y-1.5 max-h-56 overflow-y-auto">
            {batasanList.map((bt, idx) => (
              <li
                key={idx}
                className="flex items-center justify-between gap-2 rounded-xl bg-paper/60 dark:bg-brand-navy-deep/50 px-3 py-2 text-xs"
              >
                <span>{bt}</span>
                <button
                  type="button"
                  aria-label="Hapus ketentuan"
                  onClick={() =>
                    updateSection(
                      'batasan',
                      batasanList.filter((_, i) => i !== idx)
                    )
                  }
                  className="text-accent-terra shrink-0"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Modal Edit Situasi */}
      {editingSit && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white dark:bg-paper-dark w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 shadow-2xl space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-brand-navy dark:text-white">
                {sitIdx === -1 ? 'Tambah Situasi Baru' : 'Edit Situasi'}
              </h3>
              <button type="button" onClick={() => setEditingSit(null)}>
                <X className="h-5 w-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Topik</label>
              <select
                value={editingSit.tp}
                onChange={(e) => setEditingSit({ ...editingSit, tp: e.target.value })}
                className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-2 text-sm"
              >
                {topikList.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.nama}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Judul Situasi</label>
                <input
                  type="text"
                  value={editingSit.j}
                  onChange={(e) => setEditingSit({ ...editingSit, j: e.target.value })}
                  placeholder="mis. Rencana akhir pekan"
                  className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Tempat</label>
                <input
                  type="text"
                  value={editingSit.tm}
                  onChange={(e) => setEditingSit({ ...editingSit, tm: e.target.value })}
                  placeholder="mis. kafe"
                  className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Peran A</label>
                <input
                  type="text"
                  value={editingSit.a}
                  onChange={(e) => setEditingSit({ ...editingSit, a: e.target.value })}
                  placeholder="mis. mahasiswa"
                  className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Peran B</label>
                <input
                  type="text"
                  value={editingSit.b}
                  onChange={(e) => setEditingSit({ ...editingSit, b: e.target.value })}
                  placeholder="mis. dosen"
                  className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Tujuan Percakapan</label>
              <input
                type="text"
                value={editingSit.g}
                onChange={(e) => setEditingSit({ ...editingSit, g: e.target.value })}
                placeholder="mis. menyepakati jadwal pertemuan"
                className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-2 text-sm"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingSit(null)}
                className="rounded-xl border border-paper-border px-4 py-2 text-xs font-semibold"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={saveSituasi}
                className="inline-flex items-center gap-1 rounded-xl bg-brand-gold text-brand-navy px-4 py-2 text-xs font-bold"
              >
                <Save className="h-3.5 w-3.5" />
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
