import React from 'react';
import type { Card, GradedSlab } from '../types/tcg';
import { SETS_BY_ID } from '../data/sets';
import { getGradeMeta } from '../engine/grading';
import { CardArtwork } from './CardArtwork';

interface GradedSlabCardProps {
  slab: GradedSlab;
  card: Card;
  highRes?: boolean;
  interactiveHolo?: boolean;
  compact?: boolean;
  className?: string;
}

export const GradedSlabCard: React.FC<GradedSlabCardProps> = ({
  slab,
  card,
  highRes = false,
  interactiveHolo = true,
  compact = false,
  className = '',
}) => {
  const meta = getGradeMeta(slab.grade);
  const setConfig = SETS_BY_ID[card.setId];
  const setShort = setConfig?.shortName ?? card.setId.toUpperCase();
  const numLabel = card.displayNumber ?? `#${card.number}`;

  return (
    <div
      className={`relative flex flex-col overflow-hidden rounded-2xl border border-slate-300/25 bg-gradient-to-b from-slate-200/15 via-slate-900/95 to-slate-950 p-1.5 shadow-xl backdrop-blur-xs ${meta.slabRingClass} ${className}`}
    >
      {/* Clear Acrylic Outer Edge Sheen */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/15" />

      {/* PSA-Style Top Certification Label */}
      <div
        className={`relative z-10 mb-1.5 overflow-hidden rounded-xl border border-white/25 bg-slate-100 text-slate-950 shadow-inner ${
          compact ? 'px-2 py-1' : 'px-2.5 py-1.5'
        }`}
      >
        {/* Top Accent Stripe */}
        <div className={`-mx-2.5 -mt-1.5 mb-1 h-1.5 ${meta.headerBgClass}`} />

        <div className="flex items-center justify-between gap-1.5">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1">
              <span
                className={`truncate font-display font-black uppercase tracking-wider text-slate-600 ${
                  compact ? 'text-[8px]' : 'text-[9px]'
                }`}
              >
                {setShort} • {numLabel}
              </span>
              {meta.isPsaOne && (
                <span className="rounded bg-fuchsia-600 px-1 py-px text-[7px] font-black uppercase text-white">
                  NOVELTY
                </span>
              )}
            </div>
            <p
              className={`truncate font-display font-black leading-tight text-slate-950 ${
                compact ? 'text-[10px]' : 'text-xs'
              }`}
            >
              {card.name}
            </p>
            <p
              className={`truncate font-mono font-semibold text-slate-500 ${
                compact ? 'text-[8px]' : 'text-[9px]'
              }`}
            >
              {slab.certNumber} • {meta.multiplier}x
            </p>
          </div>

          {/* Grade Score Box */}
          <div
            className={`flex shrink-0 flex-col items-center justify-center rounded-lg font-display shadow-sm ${
              meta.headerBgClass
            } ${compact ? 'min-w-[34px] px-1.5 py-0.5' : 'min-w-[44px] px-2 py-1'}`}
          >
            <span
              className={`font-black leading-none tracking-tight ${
                compact ? 'text-[7px]' : 'text-[8px]'
              }`}
            >
              {meta.shortCode}
            </span>
            <span
              className={`font-black leading-none tabular-nums ${
                compact ? 'text-sm' : 'text-lg'
              }`}
            >
              {slab.grade}
            </span>
          </div>
        </div>
      </div>

      {/* Recessed Acrylic Card Well */}
      <div className="relative overflow-hidden rounded-xl border border-white/15 bg-slate-950 p-1 shadow-inner">
        <div className="aspect-[2.5/3.5] w-full overflow-hidden rounded-lg">
          <CardArtwork
            card={card}
            highRes={highRes}
            interactiveHolo={interactiveHolo}
            className="h-full w-full"
          />
        </div>
      </div>

      {/* Bottom Prestige Glow Strip for Gem Mint 10 */}
      {meta.isGemMint && (
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-tr from-amber-400/10 via-transparent to-red-500/10" />
      )}
    </div>
  );
};
