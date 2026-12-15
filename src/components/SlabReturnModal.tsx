import React, { useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Award,
  Check,
  ChevronRight,
  DollarSign,
  Eye,
  PackageCheck,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { Card, GradedSlab } from '../types/tcg';
import { getGradeMeta } from '../engine/grading';
import { playCardSwipe, playHitPull, playPackRip } from '../engine/sound';
import { applyMoneyBoost } from '../engine/storage';
import { GradedSlabCard } from './GradedSlabCard';

interface SlabReturnModalProps {
  slabs: GradedSlab[];
  cardsById: Record<string, Card>;
  soundEnabled?: boolean;
  moneyMultiplier?: number;
  onComplete: (keptSlabs: GradedSlab[], soldSlabs: GradedSlab[]) => void;
}

type ReturnStage = 'box' | 'reveal' | 'summary';

export const SlabReturnModal: React.FC<SlabReturnModalProps> = ({
  slabs,
  cardsById,
  soundEnabled = true,
  moneyMultiplier = 1,
  onComplete,
}) => {
  const [stage, setStage] = useState<ReturnStage>('box');
  const [isOpeningBox, setIsOpeningBox] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealedSlabIds, setRevealedSlabIds] = useState<Set<string>>(() => new Set());
  const [selectedToSellIds, setSelectedToSellIds] = useState<Set<string>>(() => new Set());
  const dragStartX = useRef<number | null>(null);

  const currentSlab = slabs[currentIndex];
  const currentCard = currentSlab ? cardsById[currentSlab.cardId] : undefined;
  const currentMeta = currentSlab ? getGradeMeta(currentSlab.grade) : undefined;
  const isCurrentGradeRevealed = Boolean(
    currentSlab && revealedSlabIds.has(currentSlab.slabId)
  );

  const triggerRevealEffects = (slab: GradedSlab) => {
    if (slab.grade === 10) {
      playHitPull('chase', soundEnabled);
      confetti({
        particleCount: 110,
        spread: 85,
        origin: { y: 0.55 },
        colors: ['#ef4444', '#fbbf24', '#ffffff', '#f59e0b'],
      });
    } else if (slab.grade === 9) {
      playHitPull('holo', soundEnabled);
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#38bdf8', '#22d3ee', '#fbbf24'],
      });
    } else if (slab.grade === 8) {
      playHitPull('rare', soundEnabled);
    } else if (slab.grade === 1) {
      playHitPull('holo', soundEnabled);
    } else {
      playCardSwipe(soundEnabled);
    }
  };

  const handleOpenBox = () => {
    if (isOpeningBox) return;
    playPackRip(soundEnabled);
    setIsOpeningBox(true);
    window.setTimeout(() => {
      setIsOpeningBox(false);
      setRevealedSlabIds(new Set());
      setCurrentIndex(0);
      setStage('reveal');
    }, 420);
  };

  const handleRevealCurrentGrade = () => {
    if (!currentSlab || isCurrentGradeRevealed) return;
    setRevealedSlabIds((prev) => {
      const next = new Set(prev);
      next.add(currentSlab.slabId);
      return next;
    });
    triggerRevealEffects(currentSlab);
  };

  const handleNextSlab = () => {
    if (!isCurrentGradeRevealed) return;
    playCardSwipe(soundEnabled);
    if (currentIndex < slabs.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      setStage('summary');
    }
  };

  const handleRevealAll = () => {
    setRevealedSlabIds(new Set(slabs.map((s) => s.slabId)));
    const hasTen = slabs.some((s) => s.grade === 10);
    const hasNine = slabs.some((s) => s.grade === 9);
    if (hasTen) {
      playHitPull('chase', soundEnabled);
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.5 },
        colors: ['#ef4444', '#fbbf24', '#ffffff'],
      });
    } else if (hasNine) {
      playHitPull('holo', soundEnabled);
    } else {
      playCardSwipe(soundEnabled);
    }
    setStage('summary');
  };

  const toggleSellSlab = (slabId: string) => {
    setSelectedToSellIds((prev) => {
      const next = new Set(prev);
      if (next.has(slabId)) {
        next.delete(slabId);
      } else {
        next.add(slabId);
      }
      return next;
    });
  };

  const summaryStats = useMemo(() => {
    const tens = slabs.filter((s) => s.grade === 10).length;
    const totalGradedValue = applyMoneyBoost(
      slabs.reduce((sum, s) => sum + s.gradedValue, 0),
      moneyMultiplier
    );
    const selectedSellValue = applyMoneyBoost(
      slabs
        .filter((s) => selectedToSellIds.has(s.slabId))
        .reduce((sum, s) => sum + s.gradedValue, 0),
      moneyMultiplier
    );
    const keptCount = slabs.length - selectedToSellIds.size;
    return { tens, totalGradedValue, selectedSellValue, keptCount };
  }, [slabs, selectedToSellIds, moneyMultiplier]);

  const handleConfirmSelection = () => {
    const kept = slabs.filter((s) => !selectedToSellIds.has(s.slabId));
    const sold = slabs.filter((s) => selectedToSellIds.has(s.slabId));
    onComplete(kept, sold);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[#070b16]/96 backdrop-blur-xl">
      {/* Stage 1: Sealed Return Box */}
      {stage === 'box' && (
        <div className="flex min-h-full flex-col items-center justify-center p-6 text-center">
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-300">
            <PackageCheck className="h-4 w-4" />
            Grading Submission Complete
          </span>

          <h2 className="font-display text-2xl font-black text-white sm:text-3xl">
            Your Graded Slabs Are Back!
          </h2>
          <p className="mt-1.5 max-w-xs text-xs text-slate-400">
            Tap the sealed return box below to inspect your {slabs.length}{' '}
            {slabs.length === 1 ? 'slab' : 'slabs'} and reveal each hidden grade.
          </p>

          <button
            id="open-slab-return-box-btn"
            type="button"
            onClick={handleOpenBox}
            className={`group relative mt-8 flex h-56 w-48 flex-col items-center justify-center rounded-3xl border-2 border-amber-400/60 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 p-5 shadow-[0_0_50px_rgba(251,191,36,0.28)] transition hover:scale-105 active:scale-95 ${
              isOpeningBox ? 'animate-pack-tear' : 'animate-pack-float'
            }`}
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-red-500 text-slate-950 shadow-lg">
              <ShieldCheck className="h-9 w-9" />
            </div>
            <p className="mt-4 font-display text-sm font-black uppercase tracking-wider text-amber-300">
              PokéVault Grading
            </p>
            <p className="mt-1 rounded-full bg-slate-800 px-3 py-0.5 text-xs font-bold text-slate-200">
              {slabs.length} {slabs.length === 1 ? 'Slab' : 'Slabs'} Inside
            </p>
            <span className="mt-4 rounded-xl bg-amber-400 px-4 py-1.5 font-display text-xs font-black uppercase tracking-wide text-slate-950 shadow">
              Tap to Unbox
            </span>
          </button>
        </div>
      )}

      {/* Stage 2: One-by-One Slab Reveal (Grade Covered Until Tapped!) */}
      {stage === 'reveal' && currentSlab && currentCard && currentMeta && (
        <div className="mx-auto flex min-h-full w-full max-w-md flex-col items-center justify-between p-4 pb-6 pt-5">
          {/* Top Progress Bar */}
          <div className="flex w-full items-center justify-between">
            <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-bold text-slate-300">
              Slab {currentIndex + 1} of {slabs.length}
            </span>

            <button
              id="reveal-all-slabs-btn"
              type="button"
              onClick={handleRevealAll}
              className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-bold text-slate-200 transition hover:bg-slate-700 active:scale-95"
            >
              Reveal All
            </button>
          </div>

          {/* Center Slab */}
          <div
            className="my-auto flex w-full flex-col items-center py-4"
            onPointerDown={(e) => {
              dragStartX.current = e.clientX;
            }}
            onPointerUp={(e) => {
              if (dragStartX.current !== null) {
                const dx = e.clientX - dragStartX.current;
                dragStartX.current = null;
                if (isCurrentGradeRevealed && Math.abs(dx) > 40) {
                  handleNextSlab();
                }
              }
            }}
          >
            {/* Grade Callout (Hidden until tapped!) */}
            <div className="mb-3 flex min-h-[32px] flex-col items-center justify-center text-center">
              {!isCurrentGradeRevealed ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/45 bg-amber-400/10 px-3 py-1 font-display text-xs font-bold text-amber-300">
                  <Eye className="h-3.5 w-3.5" />
                  Press the ? grade at top to reveal
                </span>
              ) : currentMeta.isGemMint ? (
                <span className="inline-flex animate-bounce items-center gap-1 rounded-full bg-gradient-to-r from-red-500 via-amber-400 to-red-500 px-3 py-1 font-display text-xs font-black uppercase tracking-wider text-slate-950 shadow-lg">
                  <Sparkles className="h-3.5 w-3.5" />
                  GEM MINT 10! (5x VALUE)
                </span>
              ) : currentMeta.isPsaOne ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-fuchsia-600 px-3 py-1 font-display text-xs font-black uppercase tracking-wider text-white shadow-lg">
                  <Award className="h-3.5 w-3.5" />
                  RARE PSA 1 COLLECTOR!
                </span>
              ) : (
                <span
                  className={`font-display text-sm font-black ${currentMeta.badgeTextClass}`}
                >
                  {currentMeta.label} • {currentMeta.multiplier}x Value
                </span>
              )}
            </div>

            <div
              key={currentSlab.slabId}
              className="animate-card-pop w-64 sm:w-72"
            >
              <GradedSlabCard
                slab={currentSlab}
                card={currentCard}
                highRes
                interactiveHolo
                gradeRevealed={isCurrentGradeRevealed}
                onRevealGrade={handleRevealCurrentGrade}
              />
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/90 px-4 py-2 text-xs">
              <span className="text-slate-400">
                Raw:{' '}
                <strong className="text-slate-200">
                  ${currentCard.sellValue.toLocaleString()}
                </strong>
              </span>
              <span className="text-slate-600">→</span>
              {isCurrentGradeRevealed ? (
                <span className="font-display text-sm font-black text-emerald-400">
                  Graded: $
                  {applyMoneyBoost(
                    currentSlab.gradedValue,
                    moneyMultiplier
                  ).toLocaleString()}
                </span>
              ) : (
                <span className="font-display text-sm font-black text-amber-300">
                  Graded: ???
                </span>
              )}
            </div>
          </div>

          <button
            id="next-slab-reveal-btn"
            type="button"
            disabled={!isCurrentGradeRevealed}
            onClick={handleNextSlab}
            className="flex w-full items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 py-3.5 font-display text-sm font-black uppercase tracking-wide text-slate-950 shadow-lg transition hover:brightness-105 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-400 active:scale-[0.98]"
          >
            {!isCurrentGradeRevealed ? (
              'Tap ? Grade Above to Reveal'
            ) : currentIndex < slabs.length - 1 ? (
              <>
                Next Slab <ChevronRight className="h-4 w-4" />
              </>
            ) : (
              'View Grading Summary'
            )}
          </button>
        </div>
      )}

      {/* Stage 3: Summary & Keep / Sell Decision */}
      {stage === 'summary' && (
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 p-4 pb-8 pt-5">
          <div className="text-center">
            <h2 className="font-display text-2xl font-black text-white">
              Graded Return Summary
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              {slabs.length} slabs graded • {summaryStats.tens} Gem Mint 10s • Total
              Graded Value{' '}
              <span className="font-bold text-emerald-400">
                ${summaryStats.totalGradedValue.toLocaleString()}
              </span>
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">
              Tap any slab to toggle keeping or selling it
            </p>
          </div>

          {/* Returned Slabs Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {slabs.map((slab) => {
              const card = cardsById[slab.cardId];
              if (!card) return null;
              const isMarkedSell = selectedToSellIds.has(slab.slabId);
              const boostedSlabVal = applyMoneyBoost(
                slab.gradedValue,
                moneyMultiplier
              );
              return (
                <button
                  key={slab.slabId}
                  type="button"
                  onClick={() => toggleSellSlab(slab.slabId)}
                  className={`relative rounded-2xl text-left transition active:scale-95 ${
                    isMarkedSell ? 'opacity-65 ring-2 ring-emerald-400' : ''
                  }`}
                >
                  <GradedSlabCard
                    slab={slab}
                    card={card}
                    compact
                    interactiveHolo={false}
                  />
                  <div className="mt-1.5 flex items-center justify-between px-1 text-[11px]">
                    <span className="font-display font-black text-emerald-400">
                      ${boostedSlabVal.toLocaleString()}
                    </span>
                    <span
                      className={`inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                        isMarkedSell
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {isMarkedSell ? (
                        <>
                          <DollarSign className="h-3 w-3" /> Sell
                        </>
                      ) : (
                        <>
                          <Check className="h-3 w-3" /> Keep
                        </>
                      )}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Confirmation Action Bar */}
          <div className="sticky bottom-3 z-20 flex flex-col gap-2 rounded-2xl border border-slate-700/80 bg-slate-900/95 p-3 shadow-2xl backdrop-blur-md">
            {selectedToSellIds.size > 0 ? (
              <button
                type="button"
                onClick={handleConfirmSelection}
                className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 py-3 font-display text-xs font-black uppercase tracking-wide text-slate-950 shadow transition hover:brightness-105 active:scale-[0.98]"
              >
                Keep {summaryStats.keptCount} &amp; Sell {selectedToSellIds.size} (+$
                {summaryStats.selectedSellValue.toLocaleString()})
              </button>
            ) : (
              <button
                id="keep-all-slabs-btn"
                type="button"
                onClick={() => onComplete(slabs, [])}
                className="w-full rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 py-3 font-display text-xs font-black uppercase tracking-wide text-slate-950 shadow transition hover:brightness-105 active:scale-[0.98]"
              >
                Keep All {slabs.length} Slabs in Vault
              </button>
            )}

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onComplete(slabs, [])}
                className="rounded-xl border border-slate-700 bg-slate-800 py-2.5 text-xs font-bold text-slate-200 transition hover:bg-slate-700 active:scale-95"
              >
                Keep All
              </button>
              <button
                type="button"
                onClick={() => onComplete([], slabs)}
                className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 py-2.5 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/25 active:scale-95"
              >
                Sell All (+${summaryStats.totalGradedValue.toLocaleString()})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
