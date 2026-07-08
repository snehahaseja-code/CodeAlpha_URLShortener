import { useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Hero from './components/Hero';
import ResultCard from './components/ResultCard';
import HistoryTable from './components/HistoryTable';
import { useUrlShortener } from './hooks/useUrlShortener';

export default function App() {
  const { urls, latest, isLoadingHistory, isSubmitting, createShortUrl, removeUrl } =
    useUrlShortener();

  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen">
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#12151f',
            color: '#eef0fb',
            border: '1px solid rgba(148,156,196,0.14)',
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: '13px',
          },
        }}
      />

      <header className="flex items-center justify-between w-full px-6 py-5">
        <div
          className={`flex items-center gap-2 font-display text-2xl font-semibold ${
            darkMode ? 'text-ink-100' : 'text-accent-soft'
          }`}
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/20 text-accent-soft">
            ⌁
          </span>

          Trimly
        </div>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`mr-4 rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-200 ${
            darkMode
              ? 'border-surface-border bg-surface text-ink-300 hover:bg-base-900'
              : 'border-[#b8a8ff] bg-[#ece8ff] text-[#6f5cff] hover:bg-[#ddd6ff]'
          }`}
        >
          {darkMode ? '☀ Light' : '🌙 Dark'}
        </button>
      </header>

      <main>
        <Hero
          onSubmit={createShortUrl}
          isSubmitting={isSubmitting}
          darkMode={darkMode}
        />

        <ResultCard result={latest} />

        <HistoryTable
          urls={urls}
          isLoading={isLoadingHistory}
          onDelete={removeUrl}
        />
      </main>

      <footer className="mx-auto mt-08 max-w-5xl px-4 pb-10 text-center text-[13px] text-ink-500">
        Designed and developed by{' '}
        <span className={darkMode ? 'text-accent-soft' : 'text-[#6f5cff]'}>
          Sneha Haseja
        </span>
        .
      </footer>
    </div>
  );
}