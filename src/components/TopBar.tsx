import React, { useRef } from 'react';
import { DollarSign, ScrollText, Volume2, VolumeX } from 'lucide-react';

interface TopBarProps {
  coins: number;
  bonusPct?: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenUpdateLog: () => void;
  onSecretDevUnlock?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  coins,
  bonusPct = 0,
  soundEnabled,
  onToggleSound,
  onOpenUpdateLog,
  onSecretDevUnlock,
}) => {
  const tapTimesRef = useRef<number[]>([]);

  const handleBrandSecretTap = () => {
    if (!onSecretDevUnlock) return;
    const now = Date.now();
    const recent = tapTimesRef.current.filter((t) => now - t <= 2500);
    recent.push(now);
    tapTimesRef.current = recent;
    if (recent.length >= 5) {
      tapTimesRef.current = [];
      onSecretDevUnlock();
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#0b1120]/90 backdrop-blur-md pt-safe">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-2.5">
        {/* Brand (Secret 5-tap trigger opens Dev Tools) */}
        <button
          id="brand-secret-dev-trigger"
          type="button"
          onClick={handleBrandSecretTap}
          className="flex items-center gap-2.5 text-left focus:outline-none"
        >
          <img
            src="/app-icon.png"
            alt="PokéVault Icon"
            className="h-9 w-9 rounded-xl object-cover shadow-md shadow-sky-950/60 ring-1 ring-amber-400/60"
          />
          <div>
            <h1 className="font-display text-lg font-extrabold tracking-tight text-white leading-none">
              Poké<span className="text-amber-400">Vault</span>
            </h1>
            <p className="text-[11px] font-medium text-slate-400 leading-tight">
              Pack Simulator &amp; Binder
            </p>
          </div>
        </button>

        {/* Update Log + Sound Toggle + Balance Pill */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            id="update-log-btn"
            type="button"
            onClick={onOpenUpdateLog}
            aria-label="View update log"
            title="Update Log"
            className="flex h-8 items-center gap-1 rounded-full border border-slate-700/80 bg-slate-900/90 px-2.5 text-[11px] font-bold text-slate-200 transition hover:bg-slate-800 hover:text-white active:scale-95"
          >
            <ScrollText className="h-3.5 w-3.5 text-sky-400" />
            <span className="sm:hidden">Log</span>
            <span className="hidden sm:inline">Updates</span>
          </button>

          <button
            id="sound-toggle-btn"
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            title={soundEnabled ? 'Sound On' : 'Sound Muted'}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/90 text-slate-300 transition hover:bg-slate-800 hover:text-white active:scale-95"
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-amber-400" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-slate-500" />
            )}
          </button>

          {bonusPct > 0 && (
            <span
              id="topbar-money-boost-pill"
              title={`Total Raw Card Sales Boost (+${bonusPct}% from Completed Sets & Graded Hit Binders)`}
              className="rounded-full border border-amber-400/50 bg-amber-400/15 px-2 py-1 font-display text-[10px] font-black text-amber-300"
            >
              +{bonusPct}%
            </span>
          )}

          <div
            className="flex items-center gap-0.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300 shadow-inner"
            title="Balance"
          >
            <DollarSign className="h-3.5 w-3.5 text-emerald-400" />
            <span className="tabular-nums">{coins.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
