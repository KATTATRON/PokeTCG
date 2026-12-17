import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Check,
  ChevronRight,
  DollarSign,
  FastForward,
  Repeat,
  RotateCw,
  Sparkles,
  Square,
} from 'lucide-react';
import type { Card, PulledCard, SetConfig } from '../types/tcg';
import { CardBack } from './CardBack';
import { CardArtwork } from './CardArtwork';
import {
  playCardSwipe,
  playHitPull,
  playPackRip,
  unlockAudio,
} from '../engine/sound';

import { applyMoneyBoost } from '../engine/storage';

interface PackOpeningModalProps {
  set: SetConfig;
  packImageOverride?: string;
  pulls: PulledCard[];
  isGodPack: boolean;
  ownedCollection: Record<string, number>;
  soundEnabled: boolean;
  moneyMultiplier?: number;
  userCoins?: number;
  autoOpen?: boolean;
  autoOpenIntervalMs?: number;
  onStopAutoOpen?: () => void;
  onComplete: (
    keptPulls: PulledCard[],
    soldPulls: PulledCard[],
    openAgain?: boolean
  ) => void;
}

type Stage = 'ripping' | 'revealing' | 'summary';

function isMajorSpinHit(card: Card): boolean {
  return (
    card.rarity === 'Rare Holo' ||
    card.rarity === 'Secret Rare' ||
    card.rarity === 'Special Illustration Rare' ||
    card.rarity === 'Futuristic Rare' ||
    card.rarity === 'Classic Collection' ||
    card.rarity === 'RGB Rare'
  );
}

function getHitAudioTier(card: Card, isGodPack: boolean): 'rare' | 'holo' | 'chase' | null {
  if (
    card.rarity === 'RGB Rare' ||
    card.rarity === 'Secret Rare' ||
    card.isChase ||
    isGodPack
  ) {
    return 'chase';
  }
  if (
    card.rarity === 'Rare Holo' ||
    card.rarity === 'Special Illustration Rare' ||
    card.rarity === 'Futuristic Rare' ||
    card.rarity === 'Classic Collection'
  ) {
    return 'holo';
  }
  if (
    card.rarity === 'Rare' ||
    card.rarity === 'Illustration Rare' ||
    card.rarity === 'Double Rare'
  ) {
    return 'rare';
  }
  return null;
}

export const PackOpeningModal: React.FC<PackOpeningModalProps> = ({
  set,
  packImageOverride,
  pulls,
  isGodPack,
  ownedCollection,
  soundEnabled,
  moneyMultiplier = 1,
  userCoins = 0,
  autoOpen = false,
  autoOpenIntervalMs = 8000,
  onStopAutoOpen,
  onComplete,
}) => {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const [stage, setStage] = useState<Stage>('ripping');
  const [isTearing, setIsTearing] = useState(false);
  const [tearProgress, setTearProgress] = useState(0);
  const dragStartX = useRef<number | null>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [card1FlipDone, setCard1FlipDone] = useState(false);

  // Card swipe gesture state
  const cardDragStartX = useRef<number | null>(null);
  const cardDidDrag = useRef(false);
  const [cardDragX, setCardDragX] = useState(0);
  const [isSwipingOut, setIsSwipingOut] = useState(false);

  // Set of pullIds selected to SELL in summary stage
  const [selectedToSell, setSelectedToSell] = useState<Set<string>>(new Set());

  // Auto Open countdown tracking
  const autoCycleEndRef = useRef<number>(Date.now() + autoOpenIntervalMs);
  const [autoRemainingMs, setAutoRemainingMs] = useState<number>(autoOpenIntervalMs);
  const autoCompletedRef = useRef(false);

  const currentPull = pulls[currentIndex];
  const isRgbRare = currentPull?.card.rarity === 'RGB Rare';
  const isSpinHit = currentPull ? isMajorSpinHit(currentPull.card) : false;

  const triggerRip = () => {
    if (isTearing) return;
    unlockAudio();
    playPackRip(soundEnabled);
    setIsTearing(true);
    setTearProgress(100);
    setTimeout(() => {
      setStage('revealing');
      setIsTearing(false);
    }, 420);
  };

  const handlePackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    unlockAudio();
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

  // Preload high-res card artwork while pack is ready to rip
  useEffect(() => {
    for (const p of pulls) {
      const img = new Image();
      img.src = p.card.imageUrl;
    }
  }, [pulls]);

  // Mark Card 1 flip transition complete so CardBack unmounts cleanly
  useEffect(() => {
    if (currentIndex === 0 && isFlipped && !card1FlipDone) {
      const t = window.setTimeout(() => setCard1FlipDone(true), 520);
      return () => window.clearTimeout(t);
    }
  }, [currentIndex, isFlipped, card1FlipDone]);

  // Fire confetti & hit sound cues when revealing a hit card
  useEffect(() => {
    if (stage === 'revealing' && isFlipped && currentPull) {
      const { card } = currentPull;
      const tier = getHitAudioTier(card, isGodPack);
      if (tier) {
        playHitPull(tier, soundEnabled);
      }

      if (card.rarity === 'RGB Rare') {
        // Massive multi-burst RGB rainbow celebration
        confetti({
          particleCount: 140,
          spread: 110,
          origin: { y: 0.52 },
          colors: ['#ef4444', '#22c55e', '#3b82f6', '#fbbf24', '#ffffff'],
        });
        window.setTimeout(() => {
          confetti({
            particleCount: 80,
            angle: 60,
            spread: 70,
            origin: { x: 0, y: 0.65 },
            colors: ['#ef4444', '#22c55e', '#3b82f6'],
          });
          confetti({
            particleCount: 80,
            angle: 120,
            spread: 70,
            origin: { x: 1, y: 0.65 },
            colors: ['#ef4444', '#22c55e', '#3b82f6'],
          });
        }, 250);
      } else if (card.isChase || isGodPack) {
        confetti({
          particleCount: 95,
          spread: 75,
          origin: { y: 0.55 },
          colors: ['#f59e0b', '#fbbf24', '#ef4444', '#38bdf8', '#ffffff'],
        });
      } else if (isMajorSpinHit(card)) {
        confetti({
          particleCount: 55,
          spread: 60,
          origin: { y: 0.58 },
          colors: ['#fbbf24', '#38bdf8', '#f472b6'],
        });
      }
    }
  }, [stage, isFlipped, currentIndex, currentPull, isGodPack, soundEnabled]);

  const advanceToNextCard = (direction: -1 | 1 = -1) => {
    if (isSwipingOut) return;
    playCardSwipe(soundEnabled);
    setIsSwipingOut(true);
    setCardDragX(direction * 380);

    setTimeout(() => {
      setIsSwipingOut(false);
      setCardDragX(0);
      if (currentIndex < pulls.length - 1) {
        setIsFlipped(true);
        setCard1FlipDone(true);
        setCurrentIndex((i) => i + 1);
      } else {
        setStage('summary');
      }
    }, 180);
  };

  const handleCardPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isSwipingOut) return;
    unlockAudio();
    cardDragStartX.current = e.clientX;
    cardDidDrag.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (cardDragStartX.current === null || isSwipingOut) return;
    const dx = e.clientX - cardDragStartX.current;
    if (Math.abs(dx) > 8) {
      cardDidDrag.current = true;
    }
    if (isFlipped) {
      setCardDragX(dx);
    }
  };

  const handleCardPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (cardDragStartX.current === null || isSwipingOut) return;
    const dx = e.clientX - cardDragStartX.current;
    cardDragStartX.current = null;

    if (Math.abs(dx) >= 50) {
      if (!isFlipped) {
        playCardSwipe(soundEnabled);
        setIsFlipped(true);
        setCardDragX(0);
      } else {
        advanceToNextCard(dx >= 0 ? 1 : -1);
      }
      return;
    }

    setCardDragX(0);

    if (!cardDidDrag.current) {
      if (!isFlipped) {
        playCardSwipe(soundEnabled);
        setIsFlipped(true);
      } else {
        advanceToNextCard(-1);
      }
    }
  };

  const handleCardPointerCancel = () => {
    cardDragStartX.current = null;
    setCardDragX(0);
  };

  const handleRevealAll = () => {
    unlockAudio();
    const hasRgb = pulls.some((p) => p.card.rarity === 'RGB Rare');
    if (hasRgb || isGodPack || pulls.some((p) => p.card.isChase)) {
      playHitPull('chase', soundEnabled);
      confetti({
        particleCount: hasRgb ? 140 : 85,
        spread: hasRgb ? 100 : 70,
        origin: { y: 0.5 },
        colors: hasRgb ? ['#ef4444', '#22c55e', '#3b82f6', '#fbbf24'] : undefined,
      });
    } else if (pulls.some((p) => isMajorSpinHit(p.card))) {
      playHitPull('holo', soundEnabled);
    } else if (
      pulls.some(
        (p) =>
          p.card.rarity === 'Rare' ||
          p.card.rarity === 'Illustration Rare' ||
          p.card.rarity === 'Double Rare'
      )
    ) {
      playHitPull('rare', soundEnabled);
    } else {
      playCardSwipe(soundEnabled);
    }
    setStage('summary');
  };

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
  const duplicateValue = applyMoneyBoost(
    pulls
      .filter((p) => duplicatePullIds.has(p.pullId))
      .reduce((sum, p) => sum + p.card.sellValue, 0),
    moneyMultiplier
  );

  const totalPackValue = applyMoneyBoost(
    pulls.reduce((sum, p) => sum + p.card.sellValue, 0),
    moneyMultiplier
  );

  const selectedSellValue = applyMoneyBoost(
    pulls
      .filter((p) => selectedToSell.has(p.pullId))
      .reduce((sum, p) => sum + p.card.sellValue, 0),
    moneyMultiplier
  );

  const toggleSelect = (pullId: string) => {
    setSelectedToSell((prev) => {
      const next = new Set(prev);
      if (next.has(pullId)) next.delete(pullId);
      else next.add(pullId);
      return next;
    });
  };

  const handleConfirmDecision = (sellSet: Set<string>, openAgain = false) => {
    const sold = pulls.filter((p) => sellSet.has(p.pullId));
    const kept = pulls.filter((p) => !sellSet.has(p.pullId));
    onComplete(kept, sold, openAgain);
  };

  // Prevent background Shop scrolling on iOS/Android during pack ripping & card swiping
  useEffect(() => {
    const el = modalRef.current;
    if (!el || stage === 'summary') return;
    const blockTouchScroll = (e: TouchEvent) => {
      e.preventDefault();
    };
    el.addEventListener('touchmove', blockTouchScroll, { passive: false });
    return () => el.removeEventListener('touchmove', blockTouchScroll);
  }, [stage]);

  // Auto Open: auto-rip -> reveal summary -> wait remainder of cycle -> Open Again (keep all) or stop if out of cash
  useEffect(() => {
    if (!autoOpen) return;

    autoCycleEndRef.current = Date.now() + autoOpenIntervalMs;
    setAutoRemainingMs(autoOpenIntervalMs);
    autoCompletedRef.current = false;

    const ripTimer = window.setTimeout(() => {
      if (stage !== 'ripping') return;
      unlockAudio();
      playPackRip(soundEnabled);
      setIsTearing(true);
      setTearProgress(100);
      window.setTimeout(() => {
        setIsTearing(false);
        handleRevealAll();
      }, 420);
    }, 160);

    const intervalId = window.setInterval(() => {
      if (autoCompletedRef.current) return;
      const rem = Math.max(0, autoCycleEndRef.current - Date.now());
      setAutoRemainingMs(rem);
      if (rem <= 0) {
        autoCompletedRef.current = true;
        window.clearInterval(intervalId);
        const isPackFree = Boolean(set.alwaysFree || set.packPrice === 0);
        const canAffordNext = isPackFree || userCoins >= set.packPrice;
        if (canAffordNext) {
          onComplete(pulls, [], true);
        } else {
          onStopAutoOpen?.();
          onComplete(pulls, [], false);
        }
      }
    }, 100);

    return () => {
      window.clearTimeout(ripTimer);
      window.clearInterval(intervalId);
    };
    // Intentionally scoped to autoOpen + pack mount; pulls/set are stable per packSessionId
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoOpen]);

  const getCardRing = (card: Card): string => {
    if (card.rarity === 'RGB Rare') {
      if (card.rgbChannel === 'R') return 'ring-2 ring-red-500 shadow-red-500/50';
      if (card.rgbChannel === 'G') return 'ring-2 ring-emerald-400 shadow-emerald-500/50';
      return 'ring-2 ring-blue-500 shadow-blue-500/50';
    }
    if (card.rarity === 'Classic Collection' || card.rarity === 'Rare Holo') {
      return 'ring-2 ring-amber-400/90 shadow-amber-500/35';
    }
    if (
      card.rarity === 'Secret Rare' ||
      card.rarity === 'Futuristic Rare' ||
      card.rarity === 'Special Illustration Rare'
    ) {
      return 'ring-2 ring-fuchsia-400/90 shadow-fuchsia-500/40';
    }
    return 'ring-1 ring-white/15';
  };

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-50 flex flex-col overflow-hidden overscroll-none bg-[#070b14]/98 backdrop-blur-xl"
    >
      {/* Top Bar inside Modal */}
      <div className="flex items-center justify-between px-4 pb-2 pt-[max(1rem,env(safe-area-inset-top))]">
        <div className="flex items-center gap-2">
          <span className="font-display text-sm font-extrabold text-white">
            {set.shortName}
          </span>
          {moneyMultiplier > 1 && (
            <span
              id="pack-modal-boost-badge"
              className="rounded-full border border-amber-400/40 bg-amber-400/15 px-2 py-0.5 font-display text-[10px] font-black text-amber-300"
            >
              +{Math.round((moneyMultiplier - 1) * 100)}%
            </span>
          )}
          {autoOpen && (
            <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/20 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-sky-300 ring-1 ring-sky-400/50">
              <Repeat className="h-3 w-3 animate-spin" style={{ animationDuration: '3s' }} />
              AUTO • {Math.round(autoOpenIntervalMs / 1000)}s
            </span>
          )}
          {isGodPack && (
            <span className="rounded-full bg-gradient-to-r from-amber-400 to-rose-500 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-slate-950">
              GOD PACK!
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

      {/* STAGE 1: RIP PACK (Dead-centered, scroll-locked) */}
      {stage === 'ripping' && (
        <div className="flex min-h-0 flex-1 touch-none flex-col items-center justify-center overflow-hidden overscroll-none px-6 pb-10">
          <p className="mb-2 font-display text-lg font-extrabold text-amber-400">
            Ready to Rip!
          </p>
          <p className="mb-6 max-w-xs text-center text-xs text-slate-400">
            Swipe across the top foil strip or tap the pack to tear it open
          </p>

          <div
            id="pack-rip-target"
            onPointerDown={handlePackPointerDown}
            onPointerMove={handlePackPointerMove}
            onPointerUp={handlePackPointerUp}
            onClick={triggerRip}
            className={`relative mx-auto flex cursor-pointer touch-none select-none flex-col items-center justify-center ${
              isTearing ? 'animate-pack-tear' : ''
            }`}
          >
            {/* Glowing aura */}
            <div
              className={`pointer-events-none absolute inset-0 rounded-full blur-3xl ${
                set.id === '30c'
                  ? 'bg-sky-500/25'
                  : set.id === 'base2'
                    ? 'bg-emerald-500/25'
                    : set.id === 'base3'
                      ? 'bg-orange-500/25'
                      : set.id === 'base4'
                        ? 'bg-purple-500/25'
                        : set.id === 'base5'
                          ? 'bg-rose-500/25'
                          : 'bg-amber-500/20'
              }`}
            />

            {/* Tear strip indicator */}
            <div className="relative z-20 mx-auto mb-1.5 flex h-8 w-44 items-center justify-center overflow-hidden rounded-t-xl border border-dashed border-amber-400/75 bg-amber-400/15 backdrop-blur-sm sm:w-48">
              <div
                className="absolute inset-y-0 left-0 bg-amber-400/45 transition-all duration-75"
                style={{ width: `${tearProgress}%` }}
              />
              <span className="relative z-10 font-display text-[10px] font-black uppercase tracking-widest text-amber-300">
                ✂ Swipe or Tap to Tear
              </span>
            </div>

            <img
              src={packImageOverride ?? set.packImage}
              alt={set.name}
              draggable={false}
              className="animate-pack-float relative z-10 mx-auto block h-72 w-auto object-contain drop-shadow-[0_22px_35px_rgba(0,0,0,0.85)] sm:h-80"
            />
          </div>
        </div>
      )}

      {/* STAGE 2: CARD-BY-CARD REVEAL WITH SWIPE & HOLO/RGB SPIN (scroll-locked) */}
      {stage === 'revealing' && currentPull && (
        <div className="flex min-h-0 flex-1 touch-none flex-col items-center justify-between overflow-hidden overscroll-none px-4 pb-8 pt-2">
          {/* Progress Dots */}
          <div className="flex flex-col items-center gap-2">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-slate-400">
              Card {currentIndex + 1} of {pulls.length}
            </span>
            <div className="flex gap-1.5">
              {pulls.map((p, idx) => (
                <span
                  key={p.pullId}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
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

          {/* 3D Flipping & Swipeable Card */}
          <div className="flex flex-col items-center">
            {/* Callout Badges when flipped */}
            <div className="mb-3 flex h-7 flex-wrap items-center justify-center gap-2">
              {isFlipped ? (
                <>
                  {currentPull.isNew && (
                    <span className="rounded-full bg-emerald-500 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider text-slate-950 shadow">
                      NEW!
                    </span>
                  )}
                  {isRgbRare ? (
                    <span className="rounded-full bg-gradient-to-r from-red-500 via-emerald-400 to-blue-500 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider text-slate-950 shadow">
                      RGB MEW GRAIL!
                    </span>
                  ) : currentPull.card.rarity === 'Secret Rare' ? (
                    <span className="rounded-full bg-gradient-to-r from-fuchsia-500 via-amber-400 to-purple-500 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider text-slate-950 shadow">
                      SECRET RARE!
                    </span>
                  ) : (
                    currentPull.card.isChase && (
                      <span className="rounded-full bg-gradient-to-r from-amber-400 to-red-500 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider text-slate-950 shadow">
                        CHASE HIT!
                      </span>
                    )
                  )}
                  <span
                    id="reveal-card-value-pill"
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                      isRgbRare
                        ? 'border-white/50 bg-slate-900 text-white'
                        : currentPull.card.rarity === 'Secret Rare'
                          ? 'border-fuchsia-400/70 bg-fuchsia-500/20 text-fuchsia-200'
                          : isSpinHit
                            ? 'border-amber-400/60 bg-amber-400/15 text-amber-300'
                            : 'border-slate-700 bg-slate-800 text-emerald-300'
                    }`}
                  >
                    {currentPull.card.rarity} • $
                    {applyMoneyBoost(currentPull.card.sellValue, moneyMultiplier).toLocaleString()}
                  </span>
                </>
              ) : (
                <span className="text-xs font-semibold text-slate-400">
                  Tap card to flip
                </span>
              )}
            </div>

            <div
              id="reveal-card-tap"
              role="button"
              tabIndex={0}
              onPointerDown={handleCardPointerDown}
              onPointerMove={handleCardPointerMove}
              onPointerUp={handleCardPointerUp}
              onPointerCancel={handleCardPointerCancel}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (!isFlipped) setIsFlipped(true);
                  else advanceToNextCard(-1);
                }
              }}
              style={{
                transform: `translateX(${cardDragX}px) rotate(${cardDragX * 0.045}deg)`,
                opacity: isSwipingOut ? 0 : Math.max(0.45, 1 - Math.abs(cardDragX) / 380),
                transition:
                  cardDragStartX.current !== null && !isSwipingOut
                    ? 'none'
                    : 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease-out',
              }}
              className="perspective-1200 relative aspect-[2.5/3.5] w-64 cursor-grab touch-none select-none focus:outline-none active:cursor-grabbing sm:w-72"
            >
              {/* Aura */}
              {isFlipped && isRgbRare && (
                <div className="pointer-events-none absolute -inset-6 rounded-3xl bg-gradient-to-r from-red-500/40 via-emerald-400/40 to-blue-500/40 blur-2xl" />
              )}
              {isFlipped && !isRgbRare && isSpinHit && (
                <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-amber-400/25 blur-2xl" />
              )}

              {currentIndex === 0 && !card1FlipDone ? (
                <div
                  className={`preserve-3d relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isFlipped ? 'rotate-y-180' : 'hover:scale-[1.02]'
                  }`}
                >
                  <div className="backface-hidden rotate-y-0 absolute inset-0">
                    <CardBack />
                  </div>

                  <div className="backface-hidden rotate-y-180 absolute inset-0">
                    <div
                      className={`h-full w-full ${
                        isFlipped && isRgbRare
                          ? 'animate-rgb-reveal'
                          : isFlipped && isSpinHit
                            ? 'animate-holo-spin'
                            : ''
                      }`}
                    >
                      <CardArtwork
                        key={currentPull.pullId}
                        card={currentPull.card}
                        highRes
                        interactiveHolo
                        className={`h-full w-full shadow-2xl ${getCardRing(currentPull.card)}`}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  key={currentPull.pullId}
                  className={`h-full w-full ${
                    isRgbRare
                      ? 'animate-rgb-reveal'
                      : isSpinHit
                        ? 'animate-holo-spin'
                        : currentIndex > 0
                          ? 'animate-card-enter'
                          : ''
                  }`}
                >
                  <CardArtwork
                    card={currentPull.card}
                    highRes
                    interactiveHolo
                    className={`h-full w-full shadow-2xl ${getCardRing(currentPull.card)}`}
                  />
                </div>
              )}
            </div>

            <p className="mt-3 text-xs font-semibold text-slate-400">
              {isFlipped ? '← Swipe card for next →' : 'Tap to reveal card'}
            </p>
          </div>

          {/* Bottom Tap Hint / Next CTA */}
          <div className="w-full max-w-xs">
            <button
              id="next-card-btn"
              type="button"
              onClick={() => {
                unlockAudio();
                if (!isFlipped) {
                  playCardSwipe(soundEnabled);
                  setIsFlipped(true);
                } else {
                  advanceToNextCard(-1);
                }
              }}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-800/90 py-3.5 font-display text-sm font-bold text-white ring-1 ring-slate-700 transition hover:bg-slate-700 active:scale-[0.98]"
            >
              {!isFlipped ? (
                <>
                  <Sparkles className="h-4 w-4 text-amber-400" />
                  Flip Card
                </>
              ) : currentIndex < pulls.length - 1 ? (
                <>
                  Swipe or Tap for Next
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
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <div className="px-4 pb-2 pt-1">
            <h2 className="font-display text-lg font-extrabold text-white">
              Pack Summary ({pulls.length} Cards)
            </h2>
            <p className="text-xs text-slate-400">
              Tap cards to mark for sale, or keep them in your {set.shortName} Binder.
            </p>
          </div>

          {/* Scrollable Card Grid */}
          <div className="flex-1 overflow-y-auto px-4 pb-4">
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 md:grid-cols-6">
              {pulls.map((p) => {
                const isSelected = selectedToSell.has(p.pullId);
                const boostedValue = applyMoneyBoost(p.card.sellValue, moneyMultiplier);
                return (
                  <button
                    key={p.pullId}
                    type="button"
                    onClick={() => toggleSelect(p.pullId)}
                    className={`animate-card-pop group relative flex flex-col overflow-hidden rounded-xl border text-left transition active:scale-95 ${
                      isSelected
                        ? 'border-emerald-400 bg-emerald-500/15 ring-2 ring-emerald-400'
                        : isMajorSpinHit(p.card)
                          ? 'border-amber-400/50 bg-slate-900'
                          : 'border-slate-800 bg-slate-900/80'
                    }`}
                  >
                    <div className="relative aspect-[2.5/3.5] w-full">
                      <CardArtwork
                        card={p.card}
                        interactiveHolo
                        className="h-full w-full rounded-none"
                      />

                      {p.isNew && !isSelected && (
                        <span className="absolute left-1 top-1 rounded bg-emerald-500 px-1.5 py-0.5 text-[9px] font-black uppercase text-slate-950 shadow">
                          NEW
                        </span>
                      )}

                      {isSelected && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/65 backdrop-blur-[1px]">
                          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-400 text-slate-950 shadow">
                            <Check className="h-4 w-4 stroke-[3]" />
                          </div>
                          <span className="mt-1 rounded bg-emerald-400 px-1.5 py-0.5 text-[10px] font-black text-slate-950">
                            +${boostedValue.toLocaleString()}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between px-1.5 py-1">
                      <span className="truncate text-[10px] font-semibold text-slate-200">
                        {p.card.name}
                      </span>
                      <span className="ml-1 shrink-0 text-[10px] font-bold text-emerald-400">
                        ${boostedValue.toLocaleString()}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sticky Decision Bar */}
          <div className="border-t border-slate-800 bg-[#0b1120]/95 p-4 pb-safe">
            {autoOpen ? (
              <div className="mx-auto max-w-2xl space-y-2.5">
                {(() => {
                  const isPackFree = Boolean(set.alwaysFree || set.packPrice === 0);
                  const canAffordNext = isPackFree || userCoins >= set.packPrice;
                  const pct = Math.max(
                    0,
                    Math.min(100, (autoRemainingMs / Math.max(1, autoOpenIntervalMs)) * 100)
                  );
                  return (
                    <>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-sky-300">
                          {canAffordNext
                            ? 'Auto-keeping all cards • Opening next pack…'
                            : 'Last affordable pack • Auto-keeping & stopping…'}
                        </span>
                        <span className="font-display font-black tabular-nums text-amber-300">
                          {(autoRemainingMs / 1000).toFixed(1)}s
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-sky-400 to-amber-400 transition-[width] duration-100"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <button
                        id="stop-auto-open-btn"
                        type="button"
                        onClick={() => onStopAutoOpen?.()}
                        className="flex w-full items-center justify-center gap-2 rounded-2xl border border-rose-400/50 bg-rose-500 px-4 py-3.5 font-display text-sm font-black uppercase tracking-wide text-white shadow-lg shadow-rose-500/25 transition hover:bg-rose-400 active:scale-[0.98]"
                      >
                        <Square className="h-4 w-4 fill-current" />
                        Stop Auto Open
                      </button>
                    </>
                  );
                })()}
              </div>
            ) : (
              <div className="mx-auto max-w-2xl space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  {duplicatePullIds.size > 0 && (
                    <button
                      id="sell-dupes-pack-btn"
                      type="button"
                      onClick={() => handleConfirmDecision(duplicatePullIds)}
                      className="flex items-center justify-center gap-1 rounded-xl border border-sky-500/40 bg-sky-500/15 py-2.5 font-display text-xs font-bold text-sky-300 transition hover:bg-sky-500/25 active:scale-95"
                    >
                      <DollarSign className="h-3.5 w-3.5" />
                      Sell Dupes (+${duplicateValue.toLocaleString()})
                    </button>
                  )}

                  <button
                    id="sell-all-pack-btn"
                    type="button"
                    onClick={() =>
                      handleConfirmDecision(new Set(pulls.map((p) => p.pullId)))
                    }
                    className={`flex items-center justify-center gap-1 rounded-xl border border-emerald-500/40 bg-emerald-500/15 py-2.5 font-display text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/25 active:scale-95 ${
                      duplicatePullIds.size === 0 ? 'col-span-2' : ''
                    }`}
                  >
                    <DollarSign className="h-3.5 w-3.5" />
                    Sell All (+${totalPackValue.toLocaleString()})
                  </button>
                </div>

                {(() => {
                  const postBalance = userCoins + selectedSellValue;
                  const isPackFree = Boolean(set.alwaysFree || set.packPrice === 0);
                  const canOpenAgain = isPackFree || postBalance >= set.packPrice;
                  const needed = Math.max(0, set.packPrice - postBalance);

                  return (
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        id="confirm-pack-decision-btn"
                        type="button"
                        onClick={() => handleConfirmDecision(selectedToSell, false)}
                        className="flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-emerald-400 to-emerald-500 px-3 py-3.5 font-display text-xs font-black uppercase tracking-wide text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:brightness-105 active:scale-[0.98]"
                      >
                        {selectedToSell.size === 0
                          ? 'Keep All'
                          : `Keep ${pulls.length - selectedToSell.size} & Sell ${selectedToSell.size}`}
                      </button>

                      <button
                        id="open-again-pack-btn"
                        type="button"
                        disabled={!canOpenAgain}
                        onClick={() => handleConfirmDecision(selectedToSell, true)}
                        className="flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 px-3 py-3.5 font-display text-xs font-black uppercase tracking-wide text-slate-950 shadow-lg shadow-amber-500/20 transition hover:brightness-105 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 active:scale-[0.98]"
                      >
                        <RotateCw className="h-3.5 w-3.5" />
                        {isPackFree
                          ? 'Open Again'
                          : canOpenAgain
                            ? `Open Again ($${set.packPrice})`
                            : `Need $${needed}`}
                      </button>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
