export default function EmptyState() {
  return (
    <div className="glass-card flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-surface-border text-ink-500">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M9 12h6M9 8h6M9 16h3M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <p className="font-display text-base font-medium text-ink-100">No links yet</p>
      <p className="max-w-xs text-sm text-ink-500">
        No shortened URLs yet. Paste a long link above to get started.
           Your URL history and click tracking will appear here.
      </p>
    </div>
  );
}
