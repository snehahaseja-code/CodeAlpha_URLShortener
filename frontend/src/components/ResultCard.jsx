import { useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import toast from 'react-hot-toast';

function formatDate(dateString) {
  try {
    return new Date(dateString.replace(' ', 'T') + 'Z').toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return dateString;
  }
}

export default function ResultCard({ result }) {
  const qrRef = useRef(null);

  if (!result) return null;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(result.shortUrl);
    toast.success('Copied to clipboard');
  };

  const handleOpen = () => {
    window.open(result.shortUrl, '_blank', 'noopener,noreferrer');
  };

  const handleDownloadQr = () => {
    const canvas = qrRef.current?.querySelector('canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `${result.shortCode}-qr.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="mx-auto mt-8 max-w-2xl px-4 animate-fade-up">
      <div className="glass-card p-5 sm:p-6">
        <p className="mb-1 truncate text-xs text-ink-500" title={result.originalUrl}>
          {result.originalUrl}
        </p>

        {/* Signature element: the short link rendered as a terminal-style chip */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-2 rounded-xl border border-surface-border bg-base-950/70 px-4 py-3 font-mono text-sm text-signal-soft">
            <span className="select-none text-ink-700">$</span>
            <span className="truncate">{result.shortUrl}</span>
            <span className="ml-0.5 inline-block h-4 w-[7px] bg-signal animate-blink" />
          </div>

          <div className="flex shrink-0 gap-2">
            <button onClick={handleCopy} className="btn-ghost">
              Copy
            </button>
            <button onClick={handleOpen} className="btn-ghost">
              Open
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-col items-center gap-4 border-t border-surface-border pt-5 sm:flex-row sm:items-start sm:justify-between">
          <div ref={qrRef} className="rounded-xl bg-white p-3">
            <QRCodeCanvas value={result.shortUrl} size={112} level="M" />
          </div>

          <div className="flex flex-1 flex-col items-center gap-3 sm:items-end">
            <div className="flex gap-6 text-center sm:text-right">
              <div>
                <p className="font-display text-xl font-semibold text-ink-100">{result.clicks}</p>
                <p className="text-xs text-ink-500">clicks</p>
              </div>
              <div>
                <p className="font-display text-sm font-medium text-ink-300">
                  {formatDate(result.createdAt)}
                </p>
                <p className="text-xs text-ink-500">created</p>
              </div>
            </div>
            <button onClick={handleDownloadQr} className="btn-ghost">
              Download QR
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
