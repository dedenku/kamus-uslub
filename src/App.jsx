import React, { useState, useMemo } from 'react';
import { useData } from './context/DataContext';
import { DEFAULT_OPTIONS, generateExercise, newSeed } from './utils/generator';
import { markSeen, calculateStreak } from './utils/srs';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTheme } from './hooks/useTheme';
import AppShell from './components/layout/AppShell';
import CoverHero from './components/layout/CoverHero';
import GeneratorForm from './components/generator/GeneratorForm';
import ResultView from './components/generator/ResultView';
import FlashcardView from './components/flashcard/FlashcardView';
import CatalogView from './components/catalog/CatalogView';
import ProgressView from './components/progress/ProgressView';
import HistoryView from './components/history/HistoryView';
import SettingsView from './components/settings/SettingsView';
import DataEditorView from './components/editor/DataEditorView';

const DEFAULT_PROGRESS = {
  u: {},
  recent: [],
  hist: [],
  note: {},
  verified: {},
  pageOverrides: {},
  activeDays: [],
};

export default function App() {
  const dataCtx = useData();
  const { uslubList } = dataCtx;
  const [activeTab, setActiveTab] = useState('gen');
  const [progress, setProgress] = useLocalStorage(
    'uslub_progress_v2',
    DEFAULT_PROGRESS,
    'uslub_P2'
  );
  const [options, setOptions] = useLocalStorage('uslub_options_v2', DEFAULT_OPTIONS, 'uslub_O2');
  const [theme, setTheme] = useTheme();
  const [exercise, setExercise] = useState(null);
  const [error, setError] = useState('');
  const [catalogLetter, setCatalogLetter] = useState('');

  const cycleTheme = () => {
    const order = ['auto', 'light', 'dark'];
    const next = order[(order.indexOf(theme.t) + 1) % order.length];
    setTheme({ t: next });
  };

  const { dueCount, seenCount, streak } = useMemo(() => {
    const now = Date.now();
    const seen = uslubList.filter((u) => progress.u[u.id]);
    const due = seen.filter((u) => progress.u[u.id].due <= now);
    return {
      dueCount: due.length,
      seenCount: seen.length,
      streak: calculateStreak(progress.activeDays),
    };
  }, [progress.u, progress.activeDays, uslubList]);

  const handleGenerate = () => {
    if (options.src === 'manual' && !options.manual.length) {
      setError('Pilih minimal satu uslub terlebih dahulu.');
      return;
    }
    if (options.src === 'fungsi' && !options.fungsi.length) {
      setError('Pilih minimal satu fungsi bahasa.');
      return;
    }

    const generated = generateExercise(options, progress, newSeed(), dataCtx);
    if (!generated.ids.length) {
      setError('Tidak ada uslub yang cocok dengan pengaturan ini. Coba longgarkan filter.');
      return;
    }

    setError('');
    setExercise(generated);
    setProgress({
      ...progress,
      u: markSeen(progress, generated.ids),
      recent: [...generated.ids, ...(progress.recent || [])].slice(0, 15),
      hist: [generated, ...(progress.hist || [])].slice(0, 40),
    });

    setTimeout(() => {
      const el = document.getElementById('hasil');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleSwapSituation = () => {
    if (!exercise) return;
    const regenerated = generateExercise(
      {
        ...options,
        src: 'manual',
        manual: exercise.ids,
        mode: exercise.mode,
        n: exercise.ids.length,
      },
      progress,
      newSeed(),
      dataCtx
    );
    setExercise({
      ...exercise,
      ...regenerated,
      ids: exercise.mode === 'bedakan' ? exercise.ids : regenerated.ids,
    });
  };

  return (
    <AppShell
      activeTab={activeTab}
      onTabChange={setActiveTab}
      dueCount={dueCount}
      theme={theme}
      onCycleTheme={cycleTheme}
    >
      <CoverHero
        dueCount={dueCount}
        streak={streak}
        seenCount={seenCount}
        totalCount={uslubList.length}
        onQuickFlashcard={() => setActiveTab('kartu')}
      />

      {activeTab === 'gen' && (
        <div className="lg:grid lg:grid-cols-12 lg:gap-6 lg:items-start">
          <div className={exercise ? 'lg:col-span-5' : 'lg:col-span-12 max-w-3xl mx-auto w-full'}>
            <GeneratorForm
              options={options}
              setOptions={setOptions}
              onGenerate={handleGenerate}
            />
            {error && (
              <div
                role="alert"
                className="mt-3 rounded-2xl bg-accent-terra/15 border border-accent-terra/30 text-accent-terra dark:text-orange-300 px-4 py-3 text-sm font-semibold"
              >
                {error}
              </div>
            )}
          </div>

          {exercise && (
            <div className="lg:col-span-7 mt-4 lg:mt-0">
              <ResultView
                exercise={exercise}
                progress={progress}
                setProgress={setProgress}
                onRegenerate={handleGenerate}
                onSwapSituation={handleSwapSituation}
              />
            </div>
          )}
        </div>
      )}

      {activeTab === 'kartu' && <FlashcardView progress={progress} setProgress={setProgress} />}

      {activeTab === 'kat' && (
        <CatalogView
          key={catalogLetter || 'all'}
          initialLetter={catalogLetter}
          progress={progress}
          setProgress={setProgress}
          options={options}
          setOptions={setOptions}
          onGoToGenerator={() => setActiveTab('gen')}
        />
      )}

      {activeTab === 'prog' && (
        <ProgressView
          progress={progress}
          onOpenLetterInCatalog={(letter) => {
            setCatalogLetter(letter);
            setActiveTab('kat');
          }}
        />
      )}

      {activeTab === 'riw' && (
        <HistoryView
          progress={progress}
          setProgress={setProgress}
          onOpenExercise={(item) => {
            setExercise(item);
            setActiveTab('gen');
          }}
        />
      )}

      {activeTab === 'set' && (
        <SettingsView
          progress={progress}
          setProgress={setProgress}
          theme={theme}
          setTheme={setTheme}
        />
      )}

      {activeTab === 'editor' && <DataEditorView />}
    </AppShell>
  );
}
