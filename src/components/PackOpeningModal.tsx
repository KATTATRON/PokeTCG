import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Check, Coins, FastForward, Sparkles, ChevronRight } from 'lucide-react';
import type { PulledCard, SetConfig } from '../types/tcg';
import { CardBack } from './CardBack';
import { CardArtwork } from './CardArtwork';

interface PackOpeningModalProps {
  set: SetConfig;
  pulls: PulledCard[];
  isGodPack: boolean;
  hasDoubleHit: boolean;
  ownedCollection: Record<string, number>;
  onComplete: (keptPulls: PulledCard[], soldPulls: PulledCard[]) => void;
}

type Stage = 'ripping' | 'revealing' | 'summary';

export const PackOpeningModal: React.FC<PackOpeningModalProps> = ({
  set,
  pulls,
  isGodPack,
  hasDoubleHit,
  ownedCollection,
  onComplete,
}) => {
  const [stage, setStage] = useState<Stage>('ripping');
  const [isTearing, setIsTearing] = useState(false);
  const [tearProgress, setTearProgress] = useState(0);
  const dragStartX = useRef<number | null>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Set of pullIds selected to SELL in summary stage
  const [selectedToSell, setSelectedToSell] = useState<Set<string>>(new Set());

  const currentPull = pulls[currentIndex];

  const triggerRip = () => {
    if (isTearing) return;
    setIsTearing(true);
    setTearProgress(100);
    setTimeout(() => {
      setStage('revealing');
      setIsTearing(false);
    }, 450);
  };

  const handlePackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const handlePackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null || isTearing) return;
    const delta = Math.abs(e.clientX - dragStartX.current);
    const pct = Math.min(100, (delta / 85) * 100);
    setTearProgress(pct);
    if (delta >= 85) {
      dragStartX.current = null;
      triggerRip();
    }
  };

  const handlePackPointerUp = () => {
    dragStartX.current = null;
    if (!isTearing && tearProgress < 100) {
      setTearProgress(0);
    }
  };

  // Fire confetti when flipping a Holo or Chase card
  useEffect(() => {
    if (stage === 'revealing' && isFlipped && currentPull) {
      const { card } = currentPull;
      if (card.isChase || isGodPack) {
        confetti({
          particleCount: 95,
          spread: 75,
          origin: { y: 0.55 },
          colors: ['#f59e0b', '#fbbf24', '#ef4444', '#38bdf8', '#ffffff'],
        });
      } else if (card.rarity === 'Rare Holo') {
        confetti({
          particleCount: 55,
          spread: 60,
          origin: { y: 0.58 },
          colors: ['#fbbf24', '#38bdf8', '#f472b6'],
        });
      }
    }
  }, [stage, isFlipped, currentPull, isGodPack]);

  const handleCardTap = () => {
    if (!isFlipped) {
      setIsFlipped(true);
      return;
    }
    if (currentIndex < pulls.length - 1) {
      setIsFlipped(false);
      setCurrentIndex((i) => i + 1);
    } else {
      setStage('summary');
    }
  };

  const handleRevealAll = () => {
    if (isGodPack || pulls.some((p) => p.card.isChase)) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.5 },
      });
    }
    setStage('summary');
  };

  // Compute duplicate pullIds (either already in binder OR second+ copy in same pack)
  const getDuplicatePullIds = (): Set<string> => {
    const dupes = new Set<string>();
    const seenCounts: Record<string, number> = { ...ownedCollection };
    for (const p of pulls) {
      const count = seenCounts[p.card.id] ?? 0;
      if (count >= 1) {
        dupes.add(p.pullId);
      }
      seenCounts[p.card.id] = count + 1;
    }
    return dupes;
  };

  const duplicatePullIds = getDuplicatePullIds();
  const duplicateCoins = pulls
    .filter((p) => duplicatePullIds.has(p.pullId))
    .reduce((sum, p) => sum + p.card.sellValue, 0);

  const totalPackCoins = pulls.reduce((sum, p) => sum + p.card.sellValue, 0);

  const selectedSellCoins = pulls
    .filter((p) => selectedToSell.has(p.pullId))
    .reduce((sum, p) => sum + p.card.sellValue, 0);

  const toggleSelect = (pullId: string) => {
    setSelectedToSell((prev) => {
      const next = new Set(prev);
      if (next.has(pullId)) next.delete(pullId);
      else next.add(pullId);
      return next;
    });
  };

  const handleConfirmDecision = (sellSet: Set<string>) => {
    const sold = pulls.filter((p) => sellSet.has(p.pullId));
    const kept = pulls.filter((p) => !sellSet.has(p.pullId));
    onComplete(kept, sold);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#070b14]/98 backdrop-blur-xl">
      {/* Top Bar inside Modal */}
      <div className="flex items-center justify-between px-4 py-3 pt-safe">
        <div className="flex items-center gap-2">
          <span className="font-display text-sm font-extrabold text-white">
            {set.shortName}
          </span>
          {isGodPack && (
            <span className="rounded-full bg-gradient-to-r from-amber-400 to-rose-500 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-slate-950">
              GOD PACK!
            </span>
          )}
          {!isGodPack && hasDoubleHit && stage !== 'ripping' && (
            <span className="rounded-full bg-sky-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-300 ring-1 ring-sky-400/40">
              Double Hit!
            </span>
          )}
        </div>

        {stage === 'revealing' && (
          <button
            id="reveal-all-btn"
            type="button"
            onClick={handleRevealAll}
            className="flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/90 px-3.5 py-1.5 font-display text-xs font-bold text-slate-200 transition hover:bg-slate-700 active:scale-95"
          >
            <FastForward className="h-3.5 w-3.5 text-amber-400" />
            Reveal All
          </button>
        )}
      </div>

      {/* STAGE 1: RIP PACK */}
      {stage === 'ripping' && (
        <div className="flex flex-1 flex-col items-center justify-center px-6 pb-10">
          <p className="mb-2 font-display text-lg font-extrabold text-amber-400">
            Ready to Rip!
          </p>
          <p className="mb-6 text-center text-xs text-slate-400">
            Swipe across the top foil strip or tap the pack to tear it open
          </p>

          <div
            id="pack-rip-target"
            onPointerDown={handlePackPointerDown}
            onPointerMove={handlePackPointerMove}
            onPointerUp={handlePackPointerUp}
            onClick={triggerRip}
            className={`relative cursor-pointer touch-none select-none ${
              isTearing ? 'animate-pack-shake scale-105 opacity-0 transition-all duration-300' : ''
            }`}
          >
            {/* Glowing aura */}
            <div className="absolute -inset-6 rounded-full bg-amber-500/20 blur-3xl" />

            {/* Tear strip indicator */}
            <div className="relative z-20 mx-auto mb-1 flex h-8 w-52 items-center justify-center overflow-hidden rounded-t-xl border border-dashed border-amber-400/70 bg-amber-400/15 backdrop-blur-sm">
              <div
                className="absolute inset-y-0 left-0 bg-amber-400/40 transition-all duration-75"
                style={{ width: `${tearProgress}%` }}
              />
              <span className="relative z-10 font-display text-[11px] font-black uppercase tracking-widest text-amber-300">
                ✂ Swipe or Tap to Tear
              </span>
            </div>

            <img
              src={set.packImage}
              alt={set.name}
              draggable={false}
              className="relative z-10 h-72 w-auto rounded-xl object-contain drop-shadow-[0_22px_35px_rgba(0,0,0,0.85)] sm:h-80"
            />
          </div>
        </div>
      )}

      {/* STAGE 2: CARD-BY-CARD REVEAL */}
      {stage === 'revealing' && currentPull && (
        <div className="flex flex-1 flex-col items-center justify-between px-4 pb-8 pt-2">
          {/* Progress Dots */}
          <div className="flex flex-col items-center gap-2">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-slate-400">
              Card {currentIndex + 1} of {pulls.length}
            </span>
            <div className="flex gap-1.5">
              {pulls.map((p, idx) => (
                <span
                  key={p.pullId}
                  className={`h-1.5 rounded-full transition-all ${
                    idx < currentIndex
                      ? 'w-2.5 bg-amber-400'
                      : idx === currentIndex
                        ? 'w-5 bg-white'
                        : 'w-2 bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* 3D Flipping Card */}
          <div className="flex flex-col items-center">
            {/* Callout Badges when flipped */}
            <div className="mb-3 flex h-7 items-center justify-center gap-2">
              {isFlipped ? (
                <>
                  {currentPull.isNew && (
                    <span className="rounded-full bg-emerald-500 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider text-slate-950 shadow">
                      NEW!
                    </span>
                  )}
                  {currentPull.card.isChase && (
                    <span className="rounded-full bg-gradient-to-r from-amber-400 to-red-500 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider text-slate-950 shadow">
                      CHASE HOLO!
                    </span>
                  )}
                  {currentPull.isBonusHit && (
                    <span className="rounded-full bg-sky-400 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider text-slate-950 shadow">
                      BONUS HIT!
                    </span>
                  )}
                  <span className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                    {currentPull.card.rarity} • {currentPull.card.sellValue}c
                  </span>
                </>
              ) : (
                <span className="text-xs font-semibold text-slate-400">
                  Tap card to flip
                </span>
              )}
            </div>

            <button
              id="reveal-card-tap"
              type="button"
              onClick={handleCardTap}
              className="perspective-1200 relative aspect-[2.5/3.5] w-64 cursor-pointer focus:outline-none sm:w-72"
            >
              <div
                className={`preserve-3d relative h-full w-full transition-transform duration-500 ${
                  isFlipped ? 'rotate-y-180' : 'hover:scale-[1.02]'
                }`}
              >
                {/* Front (Unflipped Card Back) */}
                <div className="backface-hidden absolute inset-0">
                  <CardBack />
                </div>

                {/* Back (Revealed Card) */}
                <div className="backface-hidden rotate-y-180 absolute inset-0">
                  <CardArtwork
                    card={currentPull.card}
                    highRes
                    interactiveHolo
                    className={`h-full w-full shadow-2xl ${
                      currentPull.card.rarity === 'Rare Holo'
                        ? 'ring-2 ring-amber-400/80 shadow-amber-500/25'
                        : 'ring-1 ring-white/15'
                    }`}
                  />
                </div>
              </div>
            </button>
          </div>

          {/* Bottom Tap Hint / Next CTA */}
          <div className="w-full max-w-xs">
            <button
              type="button"
              onClick={handleCardTap}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-800/90 py-3.5 font-display text-sm font-bold text-white ring-1 ring-slate-700 transition hover:bg-slate-700 active:scale-[0.98]"
            >
              {!isFlipped ? (
                <>
                  <Sparkles className="h-4 w-4 text-amber-400" />
                  Flip Card
                </>
              ) : currentIndex < pulls.length - 1 ? (
                <>
                  Next Card
                  <ChevronRight className="h-4 w-4" />
                </>
              ) : (
                <>
                  View Pack Summary
                  <ChevronRight className="h-4 w-4 text-amber-400" />
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* STAGE 3: POST-PACK DECISION SUMMARY */}
      {stage === 'summary' && (
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="px-4 pb-2 pt-1">
            <h2 className="font-display text-lg font-extrabold text-white">
              Pack Summary ({pulls.length} Cards)
            </h2>
            <p className="text-xs text-slate-400">
              Tap cards to mark for sale, or keep them in your Base Set Binder.
            </p>
          </div>

          {/* Scrollable Card Grid */}
          <div className="flex-1 overflow-y-auto px-4 pb-4">
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6">
              {pulls.map((p) => {
                const isSelected = selectedToSell.has(p.pullId);
                const isHolo = p.card.rarity === 'Rare Holo';
                return (
                  <button
                    key={p.pullId}
                    type="button"
                    onClick={() => toggleSelect(p.pullId)}
                    className={`animate-card-pop group relative flex flex-col overflow-hidden rounded-xl border text-left transition active:scale-95 ${
                      isSelected
                        ? 'border-amber-400 bg-amber-500/15 ring-2 ring-amber-400'
                        : isHolo
                          ? 'border-amber-400/50 bg-slate-900'
                          : 'border-slate-800 bg-slate-900/80'
                    }`}
                  >
                    <div className="relative aspect-[2.5/3.5] w-full">
                      <CardArtwork
                        card={p.card}
                        interactiveHolo={isHolo}
                        className="h-full w-full rounded-none"
                      />

                      {/* New badge */}
                      {p.isNew && !isSelected && (
                        <span className="absolute left-1 top-1 rounded bg-emerald-500 px-1.5 py-0.5 text-[9px] font-black uppercase text-slate-950 shadow">
                          NEW
                        </span>
                      )}

                      {/* Selected overlay */}
                      {isSelected && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/65 backdrop-blur-[1px]">
                          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-400 text-slate-950 shadow">
                            <Check className="h-4 w-4 stroke-[3]" />
                          </div>
                          <span className="mt-1 rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-black text-slate-950">
                            +{p.card.sellValue}c
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between px-1.5 py-1">
                      <span className="truncate text-[10px] font-semibold text-slate-200">
                        {p.card.name}
                      </span>
                      <span className="ml-1 shrink-0 text-[10px] font-bold text-amber-400">
                        {p.card.sellValue}c
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sticky Decision Bar */}
          <div className="border-t border-slate-800 bg-[#0b1120]/95 p-4 pb-safe">
            <div className="mx-auto max-w-2xl space-y-2.5">
              {/* Quick Decision Row */}
              <div className="grid grid-cols-2 gap-2">
                {duplicatePullIds.size > 0 && (
                  <button
                    id="sell-dupes-pack-btn"
                    type="button"
                    onClick={() => handleConfirmDecision(duplicatePullIds)}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-sky-500/40 bg-sky-500/15 py-2.5 font-display text-xs font-bold text-sky-300 transition hover:bg-sky-500/25 active:scale-95"
                  >
                    <Coins className="h-3.5 w-3.5" />
                    Sell Dupes (+{duplicateCoins}c)
                  </button>
                )}

                <button
                  id="sell-all-pack-btn"
                  type="button"
                  onClick={() =>
                    handleConfirmDecision(new Set(pulls.map((p) => p.pullId)))
                  }
                  className={`flex items-center justify-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/15 py-2.5 font-display text-xs font-bold text-amber-300 transition hover:bg-amber-500/25 active:scale-95 ${
                    duplicatePullIds.size === 0 ? 'col-span-2' : ''
                  }`}
                >
                  <Coins className="h-3.5 w-3.5" />
                  Sell All (+{totalPackCoins.toLocaleString()}c)
                </button>
              </div>

              {/* Primary Confirm Button */}
              <button
                id="confirm-pack-decision-btn"
                type="button"
                onClick={() => handleConfirmDecision(selectedToSell)}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 to-emerald-500 py-3.5 font-display text-sm font-black uppercase tracking-wide text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:brightness-105 active:scale-[0.98]"
              >
                {selectedToSell.size === 0
                  ? 'Keep All in Binder'
                  : `Keep ${pulls.length - selectedToSell.size} & Sell ${selectedToSell.size} (+${selectedSellCoins.toLocaleString()}c)`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
