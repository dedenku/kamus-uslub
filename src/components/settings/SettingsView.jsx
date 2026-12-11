import React, { useState, useRef } from 'react';
import { Download, Upload, Trash2, Info } from 'lucide-react';

export default function SettingsView({ progress, setProgress, theme, setTheme }) {
  const [importText, setImportText] = useState('');
  const [message, setMessage] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);
  const fileInputRef = useRef(null);

  const exportPayload = JSON.stringify(
    {
      u: progress.u,
      note: progress.note || {},
      verified: progress.verified || {},
      pageOverrides: progress.pageOverrides || {},
      activeDays: progress.activeDays || [],
    },
    null,
    2
  );

  const applyImportedJson = (raw) => {
    try {
      const parsed = JSON.parse(raw);
      if (!parsed.u || typeof parsed.u !== 'object') throw new Error('Invalid');
      setProgress({
        ...progress,
        u: parsed.u,
        note: parsed.note || {},
        verified: parsed.verified || {},
        pageOverrides: parsed.pageOverrides || {},
        activeDays: parsed.activeDays || [],
      });
      setMessage('Progres berhasil dipulihkan.');
      setImportText('');
    } catch {
      setMessage('Format JSON tidak valid.');
    }
  };

  const handleDownloadFile = () => {
    const blob = new Blob([exportPayload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cadangan-uslub-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => applyImportedJson(String(ev.target?.result || ''));
    reader.readAsText(file);
  };

  return (
    <div className="max-w-2xl space-y-4">
      {/* Tema */}
      <div className="rounded-2xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-4 sm:p-5 shadow-card">
        <label
          htmlFor="set-tema"
          className="block font-display text-base font-bold text-brand-navy dark:text-white mb-2"
        >
          Tema Tampilan
        </label>
        <select
          id="set-tema"
          value={theme.t}
          onChange={(e) => setTheme({ t: e.target.value })}
          className="rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3.5 py-2 text-sm font-semibold"
        >
          <option value="auto">Ikuti perangkat</option>
          <option value="light">Terang (Kertas & Emas Buku)</option>
          <option value="dark">Gelap (Malam Biru Navy)</option>
        </select>
      </div>

      {/* Cadangkan & Pulihkan */}
      <div className="rounded-2xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-4 sm:p-5 shadow-card space-y-3">
        <h3 className="font-display text-base font-bold text-brand-navy dark:text-white">
          Cadangkan & Pulihkan Progres
        </h3>
        <p className="text-xs sm:text-sm text-ink-muted dark:text-ink-light-muted">
          Unduh file cadangan `.json` atau salin teks di bawah untuk dipindahkan ke perangkat lain.
        </p>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleDownloadFile}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-navy hover:bg-brand-navy-light text-white px-4 py-2 text-xs font-bold transition"
          >
            <Download className="h-4 w-4" />
            Unduh File (.json)
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-gold hover:bg-brand-gold-light text-brand-navy px-4 py-2 text-xs font-bold transition"
          >
            <Upload className="h-4 w-4" />
            Unggah File (.json)
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>

        <textarea
          rows={3}
          readOnly
          value={exportPayload}
          onFocus={(e) => e.target.select()}
          aria-label="Data ekspor JSON"
          className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep p-2.5 text-xs font-mono"
        />

        <div className="pt-2">
          <label
            htmlFor="set-impor"
            className="block text-xs font-semibold text-ink-muted dark:text-ink-light-muted mb-1"
          >
            Atau tempel teks JSON cadangan di sini:
          </label>
          <textarea
            id="set-impor"
            rows={3}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder='{"u": {...}}'
            className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep p-2.5 text-xs font-mono"
          />
          <div className="flex items-center gap-3 mt-2">
            <button
              type="button"
              onClick={() => applyImportedJson(importText)}
              className="rounded-xl border border-paper-border dark:border-paper-dark-border px-4 py-1.5 text-xs font-bold hover:bg-paper dark:hover:bg-brand-navy-deep transition"
            >
              Impor Teks
            </button>
            {message && (
              <span className="text-xs font-semibold text-accent-sage dark:text-emerald-300">
                {message}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Hapus Data */}
      <div className="rounded-2xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-4 sm:p-5 shadow-card space-y-2">
        <h3 className="font-display text-base font-bold text-accent-terra dark:text-orange-300">
          Hapus Semua Data
        </h3>
        <p className="text-xs sm:text-sm text-ink-muted dark:text-ink-light-muted">
          Menghapus seluruh progres SRS, catatan pribadi, koreksi halaman, dan riwayat di browser ini.
        </p>
        <button
          type="button"
          onClick={() => {
            if (confirmClear) {
              setProgress({
                u: {},
                recent: [],
                hist: [],
                note: {},
                verified: {},
                pageOverrides: {},
                activeDays: [],
              });
              setConfirmClear(false);
            } else {
              setConfirmClear(true);
            }
          }}
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
            confirmClear
              ? 'bg-accent-terra text-white'
              : 'border border-accent-terra/40 text-accent-terra hover:bg-accent-terra/10'
          }`}
        >
          <Trash2 className="h-3.5 w-3.5" />
          {confirmClear ? 'Yakin? Klik sekali lagi untuk menghapus permanen' : 'Hapus semua progres'}
        </button>
      </div>

      {/* Tentang */}
      <div className="rounded-2xl bg-brand-navy/5 dark:bg-white/5 border border-paper-border dark:border-paper-dark-border p-4 flex items-start gap-3 text-xs sm:text-sm text-ink-muted dark:text-ink-light-muted">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-brand-navy dark:text-brand-gold-light" />
        <p>
          Aplikasi ini bekerja sepenuhnya di browser tanpa AI. Kategori uslub dibuat dari daftar isi
          buku <i>Kamus Uslub Arab Populer</i> karya Dr. Nasaruddin Idris Jauhar. Nomor halaman
          mungkin meleset 1 halaman dan dapat dikoreksi langsung di menu Katalog. Buku fisik tetap
          menjadi rujukan utama.
        </p>
      </div>
    </div>
  );
}
