import { useState } from 'react';
import toast from 'react-hot-toast';
import EmptyState from './EmptyState';
import Spinner from './Spinner';
import DeleteModal from './DeleteModal';

function formatDate(dateString) {
  try {
    return new Date(dateString.replace(' ', 'T') + 'Z').toLocaleDateString(undefined, {
      dateStyle: 'medium',
    });
  } catch {
    return dateString;
  }
}

export default function HistoryTable({ urls, isLoading, onDelete }) {
  const [pendingDelete, setPendingDelete] = useState(null);

  const handleCopy = async (shortUrl) => {
    await navigator.clipboard.writeText(shortUrl);
    toast.success('Copied to clipboard');
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    await onDelete(pendingDelete.id);
    setPendingDelete(null);
  };

  return (
    <section className="mx-auto mt-16 max-w-4xl px-4 pb-24">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="font-display text-lg font-semibold text-ink-100">Your links</h2>
        {urls.length > 0 && <span className="text-xs text-ink-500">{urls.length} total</span>}
      </div>

      {isLoading ? (
        <div className="glass-card flex items-center justify-center gap-2 py-16 text-ink-500">
          <Spinner size={18} />
          <span className="text-sm">Loading your links…</span>
        </div>
      ) : urls.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="glass-card overflow-hidden">
          {/* Desktop table */}
          <table className="hidden w-full text-left sm:table">
            <thead>
              <tr className="border-b border-surface-border text-xs uppercase tracking-wide text-ink-500">
                <th className="px-5 py-3 font-medium">Original URL</th>
                <th className="px-5 py-3 font-medium">Short URL</th>
                <th className="px-5 py-3 font-medium">Clicks</th>
                <th className="px-5 py-3 font-medium">Created</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {urls.map((u) => (
                <tr key={u.id} className="border-b border-surface-border/60 last:border-0 hover:bg-white/[0.02]">
                  <td className="max-w-[220px] px-5 py-3.5">
                    <span className="block truncate text-sm text-ink-300" title={u.originalUrl}>
                      {u.originalUrl}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="font-mono text-sm text-signal-soft">{u.shortUrl}</span>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-ink-300">{u.clicks}</td>
                  <td className="px-5 py-3.5 text-sm text-ink-500">{formatDate(u.createdAt)}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex justify-end gap-3 text-xs">
                      <button onClick={() => handleCopy(u.shortUrl)} className="text-ink-500 hover:text-ink-100">
                        Copy
                      </button>
                      <a
                        href={u.shortUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-500 hover:text-ink-100"
                      >
                        Open
                      </a>
                      <button onClick={() => setPendingDelete(u)} className="text-red-400/80 hover:text-red-400">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Mobile cards */}
          <div className="divide-y divide-surface-border sm:hidden">
            {urls.map((u) => (
              <div key={u.id} className="px-4 py-4">
                <p className="truncate text-xs text-ink-500" title={u.originalUrl}>
                  {u.originalUrl}
                </p>
                <p className="mt-1 truncate font-mono text-sm text-signal-soft">{u.shortUrl}</p>
                <div className="mt-2 flex items-center justify-between text-xs text-ink-500">
                  <span>{u.clicks} clicks</span>
                  <span>{formatDate(u.createdAt)}</span>
                </div>
                <div className="mt-3 flex gap-4 text-xs">
                  <button onClick={() => handleCopy(u.shortUrl)} className="text-ink-300">
                    Copy
                  </button>
                  <a href={u.shortUrl} target="_blank" rel="noopener noreferrer" className="text-ink-300">
                    Open
                  </a>
                  <button onClick={() => setPendingDelete(u)} className="text-red-400/80">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <DeleteModal
        target={pendingDelete}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </section>
  );
}
