import React, { useState, useMemo } from 'react';
import { Plus, Search, CheckCircle2, Edit3, Trash2, X, Save } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { KOMPLEKSITAS_LABEL, REGISTER_LABEL } from '../../utils/dataset';

function makeNextId(list) {
  let max = 1000;
  list.forEach((u) => {
    const m = /^u(\d+)$/.exec(u.id);
    if (m) max = Math.max(max, Number(m[1]));
  });
  return `u${String(max + 1).padStart(4, '0')}`;
}

export default function UslubEditorTab() {
  const { uslubList, fungsiList, topikList, fungsiById, letters, updateSection } = useData();
  const [query, setQuery] = useState('');
  const [letter, setLetter] = useState('');
  const [onlyUnverified, setOnlyUnverified] = useState(false);
  const [limit, setLimit] = useState(30);

  const [editing, setEditing] = useState(null); // null | object (new or existing)
  const [isNew, setIsNew] = useState(false);
  const [formErr, setFormErr] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return uslubList.filter((u) => {
      if (q && !u.judul.toLowerCase().includes(q)) return false;
      if (letter && u.huruf !== letter) return false;
      if (onlyUnverified && u.diverifikasi) return false;
      return true;
    });
  }, [uslubList, query, letter, onlyUnverified]);

  const quickUpdate = (id, patch) => {
    const next = uslubList.map((u) => (u.id === id ? { ...u, ...patch } : u));
    updateSection('uslub', next);
  };

  const openNew = () => {
    setIsNew(true);
    setFormErr('');
    setEditing({
      id: makeNextId(uslubList),
      judul: '',
      halaman: 1,
      fungsi: fungsiList[0]?.id || '',
      fungsi_tambahan: [],
      topik_cocok: topikList[0] ? [topikList[0].id] : [],
      register: 'netral',
      kompleksitas: 'rendah',
      keluarga: '',
      diverifikasi: true,
      kelompok: [],
    });
  };

  const openEdit = (u) => {
    setIsNew(false);
    setFormErr('');
    setEditing({ ...u, keluarga: u.keluarga || '' });
  };

  const saveForm = () => {
    const judul = editing.judul.trim();
    const halaman = Number(editing.halaman);
    if (!judul) {
      setFormErr('Judul uslub wajib diisi.');
      return;
    }
    if (!halaman || halaman < 1) {
      setFormErr('Nomor halaman harus berupa angka minimal 1.');
      return;
    }
    if (!editing.topik_cocok.length) {
      setFormErr('Pilih minimal 1 topik yang cocok.');
      return;
    }

    const cleanEntry = {
      ...editing,
      judul,
      huruf: judul[0].toUpperCase(),
      halaman,
      memiliki_celah: judul.includes('...'),
      keluarga: editing.keluarga.trim() || null,
    };

    const next = isNew
      ? [cleanEntry, ...uslubList]
      : uslubList.map((u) => (u.id === cleanEntry.id ? cleanEntry : u));

    updateSection('uslub', next);
    setEditing(null);
  };

  const deleteEntry = (id) => {
    updateSection(
      'uslub',
      uslubList.filter((u) => u.id !== id)
    );
    setConfirmDeleteId(null);
  };

  const toggleTopik = (tid) => {
    const cur = editing.topik_cocok;
    if (cur.includes(tid)) {
      setEditing({ ...editing, topik_cocok: cur.filter((x) => x !== tid) });
    } else if (cur.length < 4) {
      setEditing({ ...editing, topik_cocok: [...cur, tid] });
    }
  };

  const toggleExtraFn = (fid) => {
    if (fid === editing.fungsi) return;
    const cur = editing.fungsi_tambahan;
    if (cur.includes(fid)) {
      setEditing({ ...editing, fungsi_tambahan: cur.filter((x) => x !== fid) });
    } else if (cur.length < 2) {
      setEditing({ ...editing, fungsi_tambahan: [...cur, fid] });
    }
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="h-4 w-4 absolute left-3 top-2.5 text-ink-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(30);
              }}
              placeholder="Cari judul uslub..."
              className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep pl-9 pr-3 py-2 text-sm"
            />
          </div>

          <select
            aria-label="Filter huruf"
            value={letter}
            onChange={(e) => {
              setLetter(e.target.value);
              setLimit(30);
            }}
            className="rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-2 text-sm"
          >
            <option value="">Semua huruf</option>
            {letters.map((h) => (
              <option key={h} value={h}>
                Huruf {h}
              </option>
            ))}
          </select>

          <label className="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer px-2">
            <input
              type="checkbox"
              checked={onlyUnverified}
              onChange={(e) => {
                setOnlyUnverified(e.target.checked);
                setLimit(30);
              }}
              className="rounded border-paper-border text-brand-navy"
            />
            Belum diverifikasi
          </label>
        </div>

        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-gold hover:bg-brand-gold-light text-brand-navy font-bold px-4 py-2 text-sm shadow-gold transition shrink-0"
        >
          <Plus className="h-4 w-4" />
          Tambah Uslub Baru
        </button>
      </div>

      <div className="text-xs text-ink-muted dark:text-ink-light-muted">
        Menampilkan {Math.min(limit, filtered.length)} dari {filtered.length} entri. Kamu bisa
        langsung mengubah nomor halaman atau mencentang verifikasi di daftar.
      </div>

      {/* Daftar Edit Cepat */}
      <div className="space-y-2">
        {filtered.slice(0, limit).map((u) => (
          <div
            key={u.id}
            className="rounded-2xl bg-paper/60 dark:bg-brand-navy-deep/50 border border-paper-border dark:border-paper-dark-border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="font-bold text-sm text-brand-navy dark:text-white truncate">
                {u.judul}
              </div>
              <div className="text-xs text-ink-muted dark:text-ink-light-muted mt-0.5">
                {fungsiById[u.fungsi]?.nama} · {REGISTER_LABEL[u.register]} ·{' '}
                {KOMPLEKSITAS_LABEL[u.kompleksitas]}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <label className="inline-flex items-center gap-1 text-xs">
                <span className="text-ink-muted">Hlm:</span>
                <input
                  type="number"
                  min="1"
                  aria-label={`Halaman ${u.judul}`}
                  value={u.halaman}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    if (v >= 1) quickUpdate(u.id, { halaman: v });
                  }}
                  className="w-16 rounded-lg border border-paper-border dark:border-paper-dark-border bg-white dark:bg-paper-dark px-2 py-1 text-xs text-center font-semibold"
                />
              </label>

              <button
                type="button"
                onClick={() => quickUpdate(u.id, { diverifikasi: !u.diverifikasi })}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  u.diverifikasi
                    ? 'bg-accent-sage/15 border-accent-sage/40 text-accent-sage dark:text-emerald-300'
                    : 'bg-white dark:bg-paper-dark border-paper-border dark:border-paper-dark-border text-ink-muted'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {u.diverifikasi ? 'Terverifikasi' : 'Belum dicek'}
              </button>

              <button
                type="button"
                onClick={() => openEdit(u)}
                className="inline-flex items-center gap-1 rounded-lg border border-paper-border dark:border-paper-dark-border bg-white dark:bg-paper-dark px-2.5 py-1 text-xs font-semibold hover:border-brand-navy transition"
              >
                <Edit3 className="h-3.5 w-3.5" />
                Edit
              </button>

              {confirmDeleteId === u.id ? (
                <button
                  type="button"
                  onClick={() => deleteEntry(u.id)}
                  className="rounded-lg bg-accent-terra text-white px-2.5 py-1 text-xs font-bold"
                >
                  Yakin hapus?
                </button>
              ) : (
                <button
                  type="button"
                  aria-label={`Hapus ${u.judul}`}
                  onClick={() => setConfirmDeleteId(u.id)}
                  className="rounded-lg border border-paper-border dark:border-paper-dark-border bg-white dark:bg-paper-dark p-1.5 text-accent-terra hover:bg-accent-terra/10 transition"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filtered.length > limit && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setLimit((l) => l + 30)}
            className="rounded-xl border border-paper-border dark:border-paper-dark-border px-5 py-2 text-xs font-semibold"
          >
            Tampilkan lebih banyak ({filtered.length - limit} lagi)
          </button>
        </div>
      )}

      {/* Modal Tambah / Edit */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white dark:bg-paper-dark w-full sm:max-w-xl max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-brand-navy dark:text-white">
                {isNew ? 'Tambah Uslub Baru' : `Edit: ${editing.judul}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-1.5 rounded-xl hover:bg-paper dark:hover:bg-brand-navy-deep"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {formErr && (
              <div className="rounded-xl bg-accent-terra/15 text-accent-terra px-3 py-2 text-xs font-semibold">
                {formErr}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold mb-1">Judul Uslub</label>
                <input
                  type="text"
                  value={editing.judul}
                  onChange={(e) => setEditing({ ...editing, judul: e.target.value })}
                  placeholder="mis. Ada Baiknya"
                  className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Halaman Buku</label>
                <input
                  type="number"
                  min="1"
                  value={editing.halaman}
                  onChange={(e) => setEditing({ ...editing, halaman: e.target.value })}
                  className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Fungsi Utama</label>
                <select
                  value={editing.fungsi}
                  onChange={(e) => setEditing({ ...editing, fungsi: e.target.value })}
                  className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-2 text-sm"
                >
                  {fungsiList.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.nama}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Keluarga Kata (Opsional)</label>
                <input
                  type="text"
                  value={editing.keluarga}
                  onChange={(e) => setEditing({ ...editing, keluarga: e.target.value })}
                  placeholder="mis. Apa Pun"
                  className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Register Bahasa</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {['santai', 'netral', 'formal'].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setEditing({ ...editing, register: r })}
                      className={`rounded-xl py-1.5 text-xs font-semibold border ${
                        editing.register === r
                          ? 'bg-brand-navy text-white border-brand-navy dark:bg-brand-gold dark:text-brand-navy'
                          : 'bg-paper dark:bg-brand-navy-deep border-paper-border dark:border-paper-dark-border'
                      }`}
                    >
                      {REGISTER_LABEL[r]}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Tingkat Kesulitan</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {['rendah', 'sedang', 'tinggi'].map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setEditing({ ...editing, kompleksitas: k })}
                      className={`rounded-xl py-1.5 text-xs font-semibold border ${
                        editing.kompleksitas === k
                          ? 'bg-brand-navy text-white border-brand-navy dark:bg-brand-gold dark:text-brand-navy'
                          : 'bg-paper dark:bg-brand-navy-deep border-paper-border dark:border-paper-dark-border'
                      }`}
                    >
                      {KOMPLEKSITAS_LABEL[k]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Topik yang Cocok (pilih 1–4)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {topikList.map((t) => {
                  const on = editing.topik_cocok.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => toggleTopik(t.id)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold border ${
                        on
                          ? 'bg-brand-gold text-brand-navy border-brand-gold'
                          : 'bg-paper dark:bg-brand-navy-deep border-paper-border dark:border-paper-dark-border'
                      }`}
                    >
                      {t.nama}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Fungsi Tambahan (opsional, maks. 2)
              </label>
              <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto">
                {fungsiList
                  .filter((f) => f.id !== editing.fungsi)
                  .map((f) => {
                    const on = editing.fungsi_tambahan.includes(f.id);
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => toggleExtraFn(f.id)}
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold border ${
                          on
                            ? 'bg-brand-navy text-white border-brand-navy dark:bg-brand-gold dark:text-brand-navy'
                            : 'bg-paper dark:bg-brand-navy-deep border-paper-border dark:border-paper-dark-border'
                        }`}
                      >
                        {f.nama}
                      </button>
                    );
                  })}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-paper-border dark:border-paper-dark-border">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-xl border border-paper-border dark:border-paper-dark-border px-4 py-2 text-sm font-semibold"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={saveForm}
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-gold hover:bg-brand-gold-light text-brand-navy px-5 py-2 text-sm font-bold shadow-gold"
              >
                <Save className="h-4 w-4" />
                Simpan Uslub
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
