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
  gradeRevealed?: boolean;
  onRevealGrade?: () => void;
  className?: string;
}

export const GradedSlabCard: React.FC<GradedSlabCardProps> = ({
  slab,
  card,
  highRes = false,
  interactiveHolo = true,
  compact = false,
  gradeRevealed = true,
  onRevealGrade,
  className = '',
}) => {
  const meta = getGradeMeta(slab.grade);
  const setConfig = SETS_BY_ID[card.setId];
  const setShort = setConfig?.shortName ?? card.setId.toUpperCase();
  const numLabel = card.displayNumber ?? `#${card.number}`;

  const ringClass = gradeRevealed
    ? meta.slabRingClass
    : 'ring-1 ring-slate-500/70 shadow-[0_10px_28px_rgba(0,0,0,0.6)]';

  return (
    <div
      className={`relative flex flex-col overflow-hidden rounded-2xl border border-slate-300/25 bg-gradient-to-b from-slate-200/15 via-slate-900/95 to-slate-950 p-1.5 shadow-xl backdrop-blur-xs ${ringClass} ${className}`}
    >
      {/* Clear Acrylic Outer Edge Sheen */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/15" />

      {/* PSA-Style Top Certification Label */}
      <div
        onClick={!gradeRevealed && onRevealGrade ? onRevealGrade : undefined}
        className={`relative z-10 mb-1.5 overflow-hidden rounded-xl border border-white/25 bg-slate-100 text-slate-950 shadow-inner ${
          compact ? 'px-2 py-1' : 'px-2.5 py-1.5'
        } ${!gradeRevealed && onRevealGrade ? 'cursor-pointer select-none' : ''}`}
      >
        {/* Top Accent Stripe */}
        <div
          className={`-mx-2.5 -mt-1.5 mb-1 h-1.5 ${
            gradeRevealed
              ? meta.headerBgClass
              : 'bg-gradient-to-r from-slate-700 via-amber-400/75 to-slate-700'
          }`}
        />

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
              {gradeRevealed && meta.isPsaOne && (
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
              {gradeRevealed
                ? `${slab.certNumber} • ${meta.multiplier}x`
                : `${slab.certNumber} • Tap ? to reveal`}
            </p>
          </div>

          {/* Grade Score Box (or Covered Peel Seal before reveal) */}
          {gradeRevealed ? (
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
          ) : (
            <button
              id="reveal-grade-sticker-btn"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onRevealGrade?.();
              }}
              aria-label="Reveal hidden grade"
              className={`flex shrink-0 animate-pulse flex-col items-center justify-center rounded-lg border-2 border-dashed border-amber-500 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 font-display text-amber-300 shadow-[0_0_16px_rgba(245,158,11,0.45)] transition hover:scale-105 active:scale-95 ${
                compact ? 'min-w-[38px] px-1.5 py-0.5' : 'min-w-[50px] px-2.5 py-1'
              }`}
            >
              <span
                className={`font-black leading-none tracking-widest text-amber-400 ${
                  compact ? 'text-[6px]' : 'text-[8px]'
                }`}
              >
                TAP
              </span>
              <span
                className={`font-black leading-none text-white ${
                  compact ? 'text-sm' : 'text-lg'
                }`}
              >
                ?
              </span>
            </button>
          )}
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

      {/* Bottom Prestige Glow Strip for Gem Mint 10 (only after grade is revealed) */}
      {gradeRevealed && meta.isGemMint && (
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-tr from-amber-400/10 via-transparent to-red-500/10" />
      )}
    </div>
  );
};
