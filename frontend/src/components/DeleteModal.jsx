export default function DeleteModal({ target, onConfirm, onCancel }) {
  if (!target) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-base-950/80 backdrop-blur-sm px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
    >
      <div className="glass-card w-full max-w-sm p-6">
        <h2 id="delete-modal-title" className="font-display text-lg font-semibold text-ink-100">
          Delete this link?
        </h2>
        <p className="mt-2 truncate text-sm text-ink-500" title={target.shortUrl}>
          {target.shortUrl}
        </p>
        <p className="mt-3 text-sm text-ink-500">
          This can't be undone. Anyone who clicks this short link afterward will get an error.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onCancel} className="btn-ghost">
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="inline-flex items-center justify-center rounded-xl bg-red-500/90 px-4 py-2.5 text-sm font-medium text-white transition-all hover:bg-red-500 active:scale-[0.98]"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
