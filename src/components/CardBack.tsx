import React from 'react';

interface CardBackProps {
  className?: string;
}

export const CardBack: React.FC<CardBackProps> = ({ className = '' }) => {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border-[5px] border-[#1d4ed8] bg-gradient-to-br from-[#172554] via-[#1e3a8a] to-[#0f172a] shadow-xl ${className}`}
    >
      {/* Subtle radial energy vortex */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.28)_0%,rgba(30,58,138,0.1)_55%,transparent_80%)]" />
      <div className="absolute inset-2 rounded-lg border border-sky-400/25" />

      {/* Top & Bottom subtle Pokéball arcs */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-2">
        <span className="font-display text-[10px] font-black uppercase tracking-[0.22em] text-amber-400 drop-shadow">
          Pokémon
        </span>

        {/* Center Pokéball Emblem */}
        <div className="relative h-14 w-14 rounded-full border-[3px] border-slate-950 bg-gradient-to-b from-red-500 from-46% via-slate-950 via-50% to-slate-100 to-54% shadow-lg shadow-sky-500/25 flex items-center justify-center">
          <div className="h-4 w-4 rounded-full border-[3px] border-slate-950 bg-white shadow-inner" />
        </div>

        <span className="font-display text-[9px] font-bold uppercase tracking-[0.18em] text-sky-200/80">
          Trading Card
        </span>
      </div>
    </div>
  );
};
