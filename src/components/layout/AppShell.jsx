import React from 'react';
import {
  Sparkles,
  Layers,
  BookMarked,
  BarChart3,
  History,
  Settings,
  Database,
  Sun,
  Moon,
  Monitor,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'gen', label: 'Latihan', icon: Sparkles },
  { id: 'kartu', label: 'Kartu Ulang', icon: Layers },
  { id: 'kat', label: 'Katalog', icon: BookMarked },
  { id: 'prog', label: 'Progres', icon: BarChart3 },
  { id: 'riw', label: 'Riwayat', icon: History },
  { id: 'editor', label: 'Editor Data', icon: Database },
  { id: 'set', label: 'Setelan', icon: Settings },
];

export default function AppShell({
  activeTab,
  onTabChange,
  dueCount,
  theme,
  onCycleTheme,
  children,
}) {
  const ThemeIcon = theme.t === 'dark' ? Moon : theme.t === 'light' ? Sun : Monitor;
  const themeLabel =
    theme.t === 'dark' ? 'Gelap' : theme.t === 'light' ? 'Terang' : 'Otomatis';

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-paper dark:bg-brand-navy-deep text-ink-primary dark:text-ink-light">
      {/* Sidebar Desktop & Tablet */}
      <aside className="hidden md:flex md:w-64 lg:w-72 md:flex-col md:fixed md:inset-y-0 bg-brand-navy dark:bg-[#071324] text-white border-r border-brand-navy-light/30 z-30 no-print">
        <div className="p-5 flex items-center gap-3 border-b border-white/10">
          <img
            src={`${import.meta.env.BASE_URL}book-cover.avif`}
            alt="Kamus Uslub"
            className="h-12 w-9 rounded-lg object-cover ring-2 ring-brand-gold/80 shadow"
          />
          <div className="min-w-0">
            <div className="font-display font-bold text-lg leading-tight truncate text-brand-gold-light">
              Kamus Uslub
            </div>
            <div className="text-xs text-blue-100/75 truncate">Pendamping Latihan</div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                  active
                    ? 'bg-brand-gold text-brand-navy shadow-gold'
                    : 'text-blue-100/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.id === 'kartu' && dueCount > 0 && (
                  <span
                    className={`px-2 py-0.5 text-xs rounded-full font-bold ${
                      active
                        ? 'bg-brand-navy text-brand-gold-light'
                        : 'bg-brand-gold text-brand-navy'
                    }`}
                  >
                    {dueCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button
            type="button"
            onClick={onCycleTheme}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-medium text-blue-100 transition"
          >
            <span className="flex items-center gap-2">
              <ThemeIcon className="h-4 w-4 text-brand-gold-light" />
              <span>Tema: {themeLabel}</span>
            </span>
            <span className="text-[11px] opacity-75">Ubah</span>
          </button>
        </div>
      </aside>

      {/* Top Bar Mobile */}
      <header className="md:hidden sticky top-0 z-30 bg-brand-navy dark:bg-[#071324] text-white px-4 py-3 flex items-center justify-between shadow-md no-print">
        <div className="flex items-center gap-2.5">
          <img
            src={`${import.meta.env.BASE_URL}book-cover.avif`}
            alt="Kamus Uslub"
            className="h-8 w-6 rounded object-cover ring-1 ring-brand-gold"
          />
          <span className="font-display font-bold text-base text-brand-gold-light">
            Latihan Uslub
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onTabChange('editor')}
            aria-label="Editor Data"
            className={`p-2 rounded-xl transition ${
              activeTab === 'editor'
                ? 'bg-brand-gold text-brand-navy'
                : 'bg-white/10 hover:bg-white/20'
            }`}
          >
            <Database className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onCycleTheme}
            aria-label={`Ganti tema (${themeLabel})`}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition"
          >
            <ThemeIcon className="h-4 w-4 text-brand-gold-light" />
          </button>
          <button
            type="button"
            onClick={() => onTabChange('set')}
            aria-label="Setelan"
            className={`p-2 rounded-xl transition ${
              activeTab === 'set' ? 'bg-brand-gold text-brand-navy' : 'bg-white/10 hover:bg-white/20'
            }`}
          >
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Konten Utama */}
      <main className="flex-1 md:pl-64 lg:pl-72 pb-24 md:pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7">
          {children}
        </div>
      </main>

      {/* Bottom Navigation Bar Mobile */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-[#0B1D36]/95 backdrop-blur-md border-t border-paper-border dark:border-paper-dark-border px-2 py-1.5 flex items-center justify-around shadow-lg no-print"
        aria-label="Navigasi bawah"
      >
        {NAV_ITEMS.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              className={`relative flex flex-col items-center justify-center min-w-[56px] py-1.5 px-2 rounded-xl text-[11px] font-semibold transition ${
                active
                  ? 'text-brand-navy dark:text-brand-gold-light'
                  : 'text-ink-muted dark:text-ink-light-muted'
              }`}
            >
              <div
                className={`p-1.5 rounded-xl transition ${
                  active ? 'bg-brand-gold/25 dark:bg-brand-gold/20' : ''
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <span className="mt-0.5 truncate max-w-[64px]">
                {item.id === 'kartu' ? 'Kartu' : item.label}
              </span>
              {item.id === 'kartu' && dueCount > 0 && (
                <span className="absolute top-1 right-2 h-4 min-w-[16px] px-1 rounded-full bg-accent-terra text-white text-[10px] font-bold flex items-center justify-center">
                  {dueCount > 99 ? '99+' : dueCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
