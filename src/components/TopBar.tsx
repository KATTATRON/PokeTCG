import React from 'react';
import { DollarSign } from 'lucide-react';

interface TopBarProps {
  coins: number;
}

export const TopBar: React.FC<TopBarProps> = ({ coins }) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#0b1120]/90 backdrop-blur-md pt-safe">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-2.5">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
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
              Base Set Unlimited
            </p>
          </div>
        </div>

        {/* Balance Pill */}
        <div className="flex items-center gap-2">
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
