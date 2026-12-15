import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Coins,
  DollarSign,
  RefreshCw,
  RotateCw,
  Sparkles,
  X,
} from 'lucide-react';
import type { Card } from '../types/tcg';
import { SETS_BY_ID } from '../data/sets';
import { CardArtwork } from './CardArtwork';
import { CardBack } from './CardBack';
import { playCardSwipe } from '../engine/sound';

interface CardInspectModalProps {
  card: Card;
  quantity: number;
  ownedCards: Card[];
  soundEnabled?: boolean;
  onSelectCard: (card: Card) => void;
  onClose: () => void;
  onSellOne: (card: Card) => void;
  onSellDuplicates: (card: Card) => void;
}

function getAmbientGlowClass(card: Card): string {
  switch (card.rarity) {
    case 'RGB Rare':
      return 'from-red-500/35 via-emerald-400/30 to-blue-500/35';
    case 'Futuristic Rare':
      return 'from-cyan-400/30 via-fuchsia-400/25 to-indigo-500/30';
    case 'Special Illustration Rare':
    case 'Rare Holo':
    case 'Classic Collection':
      return 'from-amber-400/30 via-yellow-300/20 to-orange-500/30';
    case 'Illustration Rare':
    case 'Double Rare':
      return 'from-sky-400/25 via-indigo-400/20 to-purple-500/25';
    case 'Pikachu Rare':
      return 'from-yellow-400/30 via-amber-300/20 to-yellow-500/25';
    default:
      return 'from-slate-500/15 via-slate-400/10 to-slate-600/15';
  }
}

export const CardInspectModal: React.FC<CardInspectModalProps> = ({
  card,
  quantity,
  ownedCards,
  soundEnabled = true,
  onSelectCard,
  onClose,
  onSellOne,
  onSellDuplicates,
}) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, glareX: 50, glareY: 50, active: false });
  const [isFlipped, setIsFlipped] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const spinTimeoutRef = useRef<number | null>(null);

  const setConfig = SETS_BY_ID[card.setId];
  const setTotal = setConfig?.totalCards ?? 102;
  const setName = setConfig?.name ?? card.setId;
  const numLabel = card.displayNumber ?? `#${card.number}/${setTotal}`;

  const currentIndex = ownedCards.findIndex((c) => c.id === card.id);
  const hasPrev = ownedCards.length > 1 && currentIndex > 0;
  const hasNext = ownedCards.length > 1 && currentIndex >= 0 && currentIndex < ownedCards.length - 1;

  // Reset flip/spin/tilt whenever switching cards
  useEffect(() => {
    setIsFlipped(false);
    setIsSpinning(false);
    setTilt({ rx: 0, ry: 0, glareX: 50, glareY: 50, active: false });
    if (spinTimeoutRef.current !== null) {
      window.clearTimeout(spinTimeoutRef.current);
      spinTimeoutRef.current = null;
    }
  }, [card.id]);

  useEffect(() => {
    return () => {
      if (spinTimeoutRef.current !== null) {
        window.clearTimeout(spinTimeoutRef.current);
      }
    };
  }, []);

  // Keyboard navigation (Left / Right / Flip with F or Space / Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && hasPrev) {
        playCardSwipe(soundEnabled);
        onSelectCard(ownedCards[currentIndex - 1]);
      } else if (e.key === 'ArrowRight' && hasNext) {
        playCardSwipe(soundEnabled);
        onSelectCard(ownedCards[currentIndex + 1]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex, hasNext, hasPrev, onClose, onSelectCard, ownedCards, soundEnabled]);

  const goPrev = () => {
    if (!hasPrev) return;
    playCardSwipe(soundEnabled);
    onSelectCard(ownedCards[currentIndex - 1]);
  };

  const goNext = () => {
    if (!hasNext) return;
    playCardSwipe(soundEnabled);
    onSelectCard(ownedCards[currentIndex + 1]);
  };

  const handleToggleFlip = () => {
    playCardSwipe(soundEnabled);
    setIsFlipped((prev) => !prev);
  };

  const handleTriggerSpin = () => {
    if (spinTimeoutRef.current !== null) {
      window.clearTimeout(spinTimeoutRef.current);
    }
    playCardSwipe(soundEnabled);
    setIsSpinning(false);
    window.requestAnimationFrame(() => {
      setIsSpinning(true);
      spinTimeoutRef.current = window.setTimeout(() => {
        setIsSpinning(false);
        spinTimeoutRef.current = null;
      }, 1150);
    });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const normY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const px = normX - 0.5;
    const py = normY - 0.5;
    setTilt({
      rx: -py * 24,
      ry: px * 24,
      glareX: normX * 100,
      glareY: normY * 100,
      active: true,
    });
  };

  const resetTilt = () =>
    setTilt({ rx: 0, ry: 0, glareX: 50, glareY: 50, active: false });

  const isSpecialBadge =
    card.rarity === 'Rare Holo' ||
    card.rarity === 'RGB Rare' ||
    card.rarity === 'Futuristic Rare' ||
    card.rarity === 'Special Illustration Rare' ||
    card.rarity === 'Classic Collection';

  const duplicateCount = Math.max(0, quantity - 1);
  const duplicateValue = duplicateCount * card.sellValue;
  const totalStackValue = quantity * card.sellValue;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/92 p-3 backdrop-blur-md sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative my-auto flex w-full max-w-md flex-col items-center rounded-3xl border border-slate-700/80 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 p-4 shadow-2xl sm:p-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar: Counter + Close */}
        <div className="mb-2 flex w-full items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="rounded-lg border border-slate-700/80 bg-slate-800/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-300">
              {setName}
            </span>
            {ownedCards.length > 0 && currentIndex >= 0 && (
              <span className="rounded-lg bg-slate-800/60 px-2 py-0.5 text-[10px] font-semibold text-slate-400">
                {currentIndex + 1} / {ownedCards.length}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close card inspect"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-slate-300 transition hover:bg-slate-700 hover:text-white active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Card Header Info */}
        <div className="mb-3 w-full px-2 text-center">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] font-bold text-slate-200">
              {numLabel}
            </span>
            <span
              className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                card.rarity === 'RGB Rare'
                  ? 'bg-gradient-to-r from-red-500 via-emerald-400 to-blue-500 text-slate-950'
                  : isSpecialBadge
                    ? 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/30'
                    : card.rarity === 'Rare' || card.rarity === 'Illustration Rare' || card.rarity === 'Pikachu Rare'
                      ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/25'
                      : 'bg-slate-800 text-slate-300'
              }`}
            >
              {card.rarity}
            </span>
            <span className="rounded-md bg-slate-800/70 px-2 py-0.5 text-[10px] font-semibold text-slate-400">
              {card.types && card.types.length > 0 ? `${card.types.join('/')} • ` : ''}
              {card.supertype}
              {card.hp ? ` • ${card.hp} HP` : ''}
            </span>
          </div>

          <h3 className="mt-1.5 font-display text-xl font-black leading-tight text-white">
            {card.name}
            {card.subtitle ? (
              <span className="ml-1.5 text-sm font-semibold text-amber-300/90">
                ({card.subtitle})
              </span>
            ) : null}
          </h3>
        </div>

        {/* Interactive Stage: Prev Button + 3D Tilt Card + Next Button */}
        <div className="relative flex w-full items-center justify-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={goPrev}
            disabled={!hasPrev}
            aria-label="Previous owned card"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-700/80 bg-slate-800/80 text-slate-200 shadow-lg transition hover:border-amber-400/50 hover:text-white active:scale-90 disabled:pointer-events-none disabled:opacity-20"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Ambient Rarity Glow Behind Card */}
          <div className="relative flex items-center justify-center">
            <div
              className={`pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-br opacity-80 blur-2xl ${getAmbientGlowClass(
                card
              )}`}
            />

            {/* Interactive 3D Tilt + Flip Container */}
            <div
              className="perspective-1200 relative w-56 touch-none select-none sm:w-64"
              onPointerDown={handlePointerMove}
              onPointerMove={handlePointerMove}
              onPointerUp={resetTilt}
              onPointerCancel={resetTilt}
              onPointerLeave={resetTilt}
            >
              <div
                className={`relative aspect-[2.5/3.5] w-full will-change-transform ${
                  isSpinning
                    ? card.rarity === 'RGB Rare'
                      ? 'animate-rgb-reveal'
                      : 'animate-holo-spin'
                    : tilt.active
                      ? 'transition-transform duration-75 ease-out'
                      : 'transition-transform duration-300 ease-out'
                }`}
                style={
                  isSpinning
                    ? undefined
                    : {
                        transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                        transformStyle: 'preserve-3d',
                      }
                }
              >
                <div
                  className={`preserve-3d relative h-full w-full transition-transform duration-500 ease-out ${
                    isFlipped ? 'rotate-y-180' : 'rotate-y-0'
                  }`}
                >
                  {/* Front Face */}
                  <div className="backface-hidden absolute inset-0 overflow-hidden rounded-xl shadow-[0_22px_45px_rgba(0,0,0,0.85)] ring-1 ring-white/20">
                    <CardArtwork
                      card={card}
                      highRes
                      interactiveHolo
                      className="h-full w-full"
                    />
                    {/* Dynamic Specular Glare */}
                    <div
                      className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                      style={{
                        opacity: tilt.active ? 0.5 : 0.14,
                        background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.12) 28%, transparent 62%)`,
                        mixBlendMode: 'overlay',
                      }}
                    />
                  </div>

                  {/* Back Face */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 overflow-hidden rounded-xl shadow-[0_22px_45px_rgba(0,0,0,0.85)] ring-1 ring-white/20">
                    <CardBack className="h-full w-full" />
                    <div
                      className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                      style={{
                        opacity: tilt.active ? 0.45 : 0.1,
                        background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.4) 0%, transparent 60%)`,
                        mixBlendMode: 'overlay',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={!hasNext}
            aria-label="Next owned card"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-700/80 bg-slate-800/80 text-slate-200 shadow-lg transition hover:border-amber-400/50 hover:text-white active:scale-90 disabled:pointer-events-none disabled:opacity-20"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Interactive Inspection Toolbar */}
        <div className="mt-3 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={handleToggleFlip}
            className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition active:scale-95 ${
              isFlipped
                ? 'border-amber-400/60 bg-amber-400/15 text-amber-300'
                : 'border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700'
            }`}
          >
            <RotateCw className="h-3.5 w-3.5" />
            {isFlipped ? 'Show Front' : 'Flip Card'}
          </button>

          <button
            type="button"
            onClick={handleTriggerSpin}
            className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-bold text-slate-200 transition hover:border-sky-400/50 hover:bg-slate-700 active:scale-95"
          >
            {isSpinning ? (
              <RefreshCw className="h-3.5 w-3.5 animate-spin text-sky-300" />
            ) : (
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            )}
            360° Spin
          </button>
        </div>

        <p className="mt-2 text-center text-[11px] text-slate-400">
          Drag over card for 3D tilt &amp; foil glare
        </p>

        {/* Valuation & Sell Actions */}
        <div className="mt-3 w-full rounded-2xl border border-slate-800 bg-slate-950/75 p-3">
          <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Binder Stack
              </p>
              <p className="font-display text-sm font-extrabold text-white">
                {quantity} {quantity === 1 ? 'copy' : 'copies'}{' '}
                <span className="text-emerald-400">
                  • ${totalStackValue.toLocaleString()} total
                </span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Unit Value
              </p>
              <p className="font-display text-sm font-black text-amber-300">
                ${card.sellValue.toLocaleString()}
              </p>
            </div>
          </div>

          <div className={`grid gap-2 ${duplicateCount > 0 ? 'grid-cols-2' : 'grid-cols-1'}`}>
            <button
              type="button"
              onClick={() => onSellOne(card)}
              className="flex items-center justify-center gap-1 rounded-xl bg-emerald-500 px-3 py-2.5 font-display text-xs font-black uppercase tracking-wide text-slate-950 shadow-md transition hover:bg-emerald-400 active:scale-95"
            >
              <DollarSign className="h-3.5 w-3.5" />
              Sell 1 (+${card.sellValue.toLocaleString()})
            </button>

            {duplicateCount > 0 && (
              <button
                type="button"
                onClick={() => onSellDuplicates(card)}
                className="flex items-center justify-center gap-1 rounded-xl border border-amber-400/50 bg-amber-400/15 px-3 py-2.5 font-display text-xs font-black uppercase tracking-wide text-amber-300 transition hover:bg-amber-400/25 active:scale-95"
              >
                <Coins className="h-3.5 w-3.5" />
                Sell {duplicateCount} {duplicateCount === 1 ? 'Dupe' : 'Dupes'} (+$
                {duplicateValue.toLocaleString()})
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
