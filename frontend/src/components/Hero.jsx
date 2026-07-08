import { useState } from 'react';
import Spinner from './Spinner';
import { isValidUrl, isValidAlias } from '../utils/validateUrl';

export default function Hero({ onSubmit, isSubmitting, darkMode }) {
  const [originalUrl, setOriginalUrl] = useState('');
  const [customAlias, setCustomAlias] = useState('');
  const [touched, setTouched] = useState(false);

  const urlIsValid =
    originalUrl.trim().length === 0 || isValidUrl(originalUrl);

  const aliasIsValid = isValidAlias(customAlias);

  const canSubmit =
    isValidUrl(originalUrl) && aliasIsValid && !isSubmitting;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched(true);

    if (!canSubmit) return;

    await onSubmit(originalUrl.trim(), customAlias.trim());

    setOriginalUrl('');
    setCustomAlias('');
    setTouched(false);
  };

  return (
    <section className="relative pt-4 pb-10 sm:pt-10">
      <div className="mx-auto max-w-2xl px-4 text-center">

        <div
          className={`mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-sm ${
            darkMode
              ? 'border border-surface-border bg-base-900/60 text-accent-soft'
              : 'border border-[#d8d2ff] bg-[#ece8ff]  text-accent-soft'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-signal animate-blink" />
          Powerful link infrastructure, without the bloat.
        </div>

        <h1 className="font-display text-5xl font-semibold leading-tight text-ink-100 sm:text-4xl">
          Transform long URLs into
          <br className="hidden sm:block" />

          <span
            className={
              darkMode 
              ? 'text-accent-soft' : 'text-accent-soft'
            }
          >
            {' '}
            clean, compact links
          </span>{' '}
          for quick access and testing.
        </h1>

        <p className="mx-auto mt-4 max-w-md text-[15px] text-ink-500">
          Paste any URL and generate a clean short link instantly.
          Track clicks, create QR codes, and manage your links effortlessly.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-2xl px-4">
        <div className="glass-card p-5 sm:p-6">
          <label
            htmlFor="originalUrl"
            className="mb-2 block text-left text-xs font-medium uppercase tracking-wide text-ink-500"
          >
            Long URL
          </label>

          <input
            id="originalUrl"
            type="text"
            inputMode="url"
            placeholder="https://example.com/a/very/long/path?that=needs-shortening"
            className="field font-mono text-sm"
            value={originalUrl}
            onChange={(e) => setOriginalUrl(e.target.value)}
            onBlur={() => setTouched(true)}
            aria-invalid={touched && !urlIsValid}
          />

          {touched && !urlIsValid && (
            <p className="mt-2 text-left text-xs text-red-400">
              That doesn't look like a valid URL. Include https:// and try again.
            </p>
          )}

          <div className="mt-4">
            <label
              htmlFor="customAlias"
              className="mb-2 block text-left text-xs font-medium uppercase tracking-wide text-ink-500"
            >
              Custom alias <span className="text-ink-700">(optional)</span>
            </label>

            <div className="flex items-center gap-2">
              <span className="hidden shrink-0 font-mono text-sm text-ink-700 sm:block">
                /
              </span>

              <input
                id="customAlias"
                type="text"
                placeholder="my-link"
                className="field font-mono text-sm"
                value={customAlias}
                onChange={(e) => setCustomAlias(e.target.value)}
              />
            </div>

            {!aliasIsValid && customAlias.length > 0 && (
              <p className="mt-2 text-left text-xs text-red-400">
                3–20 characters: letters, numbers, hyphens, or underscores only.
              </p>
            )}
          </div>

          <button
            type="submit"
            className="btn-primary mt-5 w-full"
            disabled={!canSubmit}
          >
            {isSubmitting ? (
              <>
                <Spinner size={16} /> Shortening…
              </>
            ) : (
              'Shorten URL'
            )}
          </button>
        </div>
      </form>
    </section>
  );
}