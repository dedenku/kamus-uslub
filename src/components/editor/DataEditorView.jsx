import React, { useState, useRef } from 'react';
import {
  Download,
  Upload,
  RotateCcw,
  BookOpen,
  MessageSquare,
  GitCompare,
  Sliders,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import UslubEditorTab from './UslubEditorTab';
import ScenarioEditorTab from './ScenarioEditorTab';
import GroupEditorTab from './GroupEditorTab';
import CatalogMetaEditorTab from './CatalogMetaEditorTab';

const TABS = [
  { id: 'uslub', label: 'Entri Uslub', icon: BookOpen },
  { id: 'situasi', label: 'Situasi & Kejutan', icon: MessageSquare },
  { id: 'kelompok', label: 'Kelompok Bedakan', icon: GitCompare },
  { id: 'katalog', label: 'Fungsi, Topik & Genre', icon: Sliders },
];

export default function DataEditorView() {
  const { data, uslubList, isCustomized, importFullData, resetToDefault } = useData();
  const [tab, setTab] = useState('uslub');
  const [confirmReset, setConfirmReset] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const fileRef = useRef(null);

  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'uslub_diperluas.json';
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('File uslub_diperluas.json berhasil diunduh.');
  };

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(String(ev.target?.result || ''));
        importFullData(parsed);
        setStatusMsg('Data kustom berhasil dimuat dan langsung aktif!');
      } catch (err) {
        setStatusMsg(`Gagal memuat file: ${err.message}`);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-4">
      {/* Header Status & Ekspor-Impor */}
      <div className="rounded-3xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-4 sm:p-5 shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-lg font-bold text-brand-navy dark:text-white">
              Editor Data Kamus
            </h2>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                isCustomized
                  ? 'bg-brand-gold text-brand-navy'
                  : 'bg-brand-navy/10 dark:bg-white/10 text-brand-navy dark:text-blue-100'
              }`}
            >
              {isCustomized
                ? `Data Kustom Aktif (${uslubList.length} uslub)`
                : `Data Bawaan (${uslubList.length} uslub)`}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-ink-muted dark:text-ink-light-muted mt-1">
            Ubah data tanpa koding. Setiap perubahan otomatis tersimpan di browser dan langsung
            dipakai oleh seluruh mode latihan.
          </p>
          {statusMsg && (
            <p className="text-xs font-semibold text-accent-sage dark:text-emerald-300 mt-1.5">
              {statusMsg}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-navy hover:bg-brand-navy-light text-white px-3.5 py-2 text-xs font-bold transition"
          >
            <Download className="h-3.5 w-3.5" />
            Unduh .json
          </button>

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-gold hover:bg-brand-gold-light text-brand-navy px-3.5 py-2 text-xs font-bold transition"
          >
            <Upload className="h-3.5 w-3.5" />
            Muat .json
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            onChange={handleUpload}
            className="hidden"
          />

          {isCustomized && (
            <button
              type="button"
              onClick={() => {
                if (confirmReset) {
                  resetToDefault();
                  setConfirmReset(false);
                  setStatusMsg('Dikembalikan ke data bawaan.');
                } else {
                  setConfirmReset(true);
                }
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                confirmReset
                  ? 'bg-accent-terra text-white'
                  : 'border border-accent-terra/40 text-accent-terra hover:bg-accent-terra/10'
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {confirmReset ? 'Yakin reset ke bawaan?' : 'Reset Bawaan'}
            </button>
          )}
        </div>
      </div>

      {/* Sub-Navigasi Editor */}
      <div className="rounded-3xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-4 sm:p-5 shadow-card space-y-4">
        <div className="flex gap-2 overflow-x-auto pb-1 border-b border-paper-border dark:border-paper-dark-border">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold shrink-0 transition ${
                  active
                    ? 'bg-brand-navy text-white dark:bg-brand-gold dark:text-brand-navy'
                    : 'text-ink-muted hover:bg-paper dark:hover:bg-brand-navy-deep'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {tab === 'uslub' && <UslubEditorTab />}
        {tab === 'situasi' && <ScenarioEditorTab />}
        {tab === 'kelompok' && <GroupEditorTab />}
        {tab === 'katalog' && <CatalogMetaEditorTab />}
      </div>
    </div>
  );
}
