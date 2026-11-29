import { useState } from 'react';
import {
  Check,
  HardDrive,
  Info,
  Loader2,
  PlayCircle,
  Settings2,
  Trash2,
} from 'lucide-react';
import { formatBytes, type CacheSummary } from '../lib/tauri-api';

interface SettingsProps {
  autoplay: boolean;
  onToggleAutoplay: (enabled: boolean) => void;
  cacheSummary: CacheSummary | null;
  onClearCache: () => Promise<void>;
}

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
        checked ? 'bg-emerald-500' : 'bg-[#3f3f3f]'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
}

export function Settings({ autoplay, onToggleAutoplay, cacheSummary, onClearCache }: SettingsProps) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [clearing, setClearing] = useState(false);

  const usedBytes = cacheSummary?.totalBytes ?? 0;
  const maxBytes = cacheSummary?.maxBytes ?? 5 * 1024 * 1024 * 1024;
  const pct = Math.min(100, Math.round((usedBytes / Math.max(1, maxBytes)) * 100));

  const handleClear = async () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    setClearing(true);
    try {
      await onClearCache();
    } finally {
      setClearing(false);
      setConfirmClear(false);
    }
  };

  return (
    <section aria-label="Pengaturan" className="mx-auto w-full max-w-2xl space-y-5">
      <div className="flex items-center gap-2">
        <Settings2 className="h-5 w-5 text-[#aaaaaa]" />
        <div>
          <h1 className="text-base font-semibold text-[#f1f1f1]">Pengaturan</h1>
          <p className="text-xs text-[#aaaaaa]">Sesuaikan perilaku dan penyimpanan aplikasi.</p>
        </div>
      </div>

      {/* Playback */}
      <div className="surface-card p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-medium text-[#f1f1f1]">
          <PlayCircle className="h-4 w-4 text-[#aaaaaa]" />
          Pemutaran
        </div>
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm text-[#f1f1f1]">Putar Otomatis</p>
            <p className="mt-0.5 text-xs text-[#aaaaaa]">
              Lanjutkan ke video berikutnya saat video selesai diputar.
            </p>
          </div>
          <Toggle checked={autoplay} onChange={onToggleAutoplay} label="Putar Otomatis" />
        </div>
      </div>

      {/* Cache */}
      <div className="surface-card p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-medium text-[#f1f1f1]">
          <HardDrive className="h-4 w-4 text-[#aaaaaa]" />
          Penyimpanan Offline
        </div>

        <div className="mb-2 flex items-center justify-between text-xs text-[#aaaaaa]">
          <span>Cache 1080p terpakai</span>
          <span className="tabular-nums font-mono">
            {formatBytes(usedBytes)} / {formatBytes(maxBytes)}
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-[#272727]">
          <div
            className="h-full bg-[#ff0000] transition-[width] duration-200"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-2 text-[11px] text-[#888888]">
          {cacheSummary?.fileCount ?? 0} video tersimpan · {pct}% dari batas
        </p>

        {(cacheSummary?.fileCount ?? 0) > 0 && (
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              disabled={clearing}
              onClick={handleClear}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                confirmClear
                  ? 'border-red-500/60 bg-red-950/60 text-red-200'
                  : 'border-white/10 bg-[#272727] text-[#f1f1f1] hover:bg-[#3f3f3f]'
              }`}
            >
              {clearing ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Trash2 className="h-3.5 w-3.5" />
              )}
              {clearing ? 'Menghapus...' : confirmClear ? 'Konfirmasi Hapus' : 'Bersihkan Cache'}
            </button>
            {confirmClear && (
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-[#aaaaaa] hover:text-white"
              >
                Batal
              </button>
            )}
          </div>
        )}

        {cacheSummary?.cacheDir && (
          <p className="mt-3 break-all font-mono text-[11px] text-[#666666]">{cacheSummary.cacheDir}</p>
        )}
      </div>

      {/* About */}
      <div className="surface-card p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-medium text-[#f1f1f1]">
          <Info className="h-4 w-4 text-[#aaaaaa]" />
          Tentang
        </div>
        <div className="space-y-2 text-xs text-[#aaaaaa]">
          <div className="flex items-center justify-between">
            <span>Aplikasi</span>
            <span className="font-medium text-[#f1f1f1]">Aetheris</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Versi</span>
            <span className="tabular-nums font-mono text-[#f1f1f1]">0.1.0</span>
          </div>
          <div className="flex items-center gap-1.5 pt-1 text-[#666666]">
            <Check className="h-3.5 w-3.5 text-emerald-500" />
            <span>Streaming HD & cache offline siap dipakai.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
