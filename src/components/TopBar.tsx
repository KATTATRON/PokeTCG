import React from 'react';
import { DollarSign, Sparkles } from 'lucide-react';

interface TopBarProps {
  coins: number;
  uniqueOwned: number;
  totalCards: number;
}

export const TopBar: React.FC<TopBarProps> = ({ coins, uniqueOwned, totalCards }) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#0b1120]/90 backdrop-blur-md pt-safe">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-2.5">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-b from-red-500 via-red-600 to-slate-100 p-0.5 shadow-md shadow-red-950/50 ring-2 ring-amber-400/70">
            <div className="h-full w-full rounded-full bg-gradient-to-b from-red-500 from-45% via-slate-900 via-50% to-white to-55% flex items-center justify-center">
              <div className="h-2.5 w-2.5 rounded-full bg-white ring-2 ring-slate-900" />
            </div>
          </div>
          <div>
            <h1 className="font-display text-lg font-extrabold tracking-tight text-white leading-none">
              Poké<span className="text-amber-400">Vault</span>
            </h1>
            <p className="text-[11px] font-medium text-slate-400 leading-tight">
              Base Set Unlimited
            </p>
          </div>
        </div>

        {/* Status Pills */}
        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/90 px-2.5 py-1 text-xs font-semibold text-slate-200"
            title="Binder Completion"
          >
            <Sparkles className="h-3.5 w-3.5 text-sky-400" />
            <span>
              {uniqueOwned}
              <span className="text-slate-500">/{totalCards}</span>
            </span>
          </div>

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
