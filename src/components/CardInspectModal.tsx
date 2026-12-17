import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Coins,
  DollarSign,
  RotateCcw,
  RotateCw,
  X,
} from 'lucide-react';
import type { Card } from '../types/tcg';
import { SETS_BY_ID } from '../data/sets';
import { CardArtwork } from './CardArtwork';
import { CardBack } from './CardBack';
import { playCardSwipe } from '../engine/sound';

import { applyMoneyBoost } from '../engine/storage';

interface CardInspectModalProps {
  card: Card;
  quantity: number;
  ownedCards: Card[];
  soundEnabled?: boolean;
  moneyMultiplier?: number;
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
    case 'Secret Rare':
      return 'from-fuchsia-500/35 via-amber-400/25 to-purple-500/35';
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
  moneyMultiplier = 1,
  onSelectCard,
  onClose,
  onSellOne,
  onSellDuplicates,
}) => {
  // Continuous free-turn rotation: drag freely around Y (0-360+) and gentle X tilt (-40 to +40 deg)
  const [rotation, setRotation] = useState({ rx: 0, ry: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{
    x: number;
    y: number;
    startRx: number;
    startRy: number;
    pointerId?: number;
  } | null>(null);

  const setConfig = SETS_BY_ID[card.setId];
  const setTotal = setConfig?.totalCards ?? 102;
  const setName = setConfig?.name ?? card.setId;
  const numLabel = card.displayNumber ?? `#${card.number}/${setTotal}`;

  const currentIndex = ownedCards.findIndex((c) => c.id === card.id);
  const hasPrev = ownedCards.length > 1 && currentIndex > 0;
  const hasNext =
    ownedCards.length > 1 && currentIndex >= 0 && currentIndex < ownedCards.length - 1;

  // Compute normalized yaw in [0, 360) so we know whether Front or Back is facing the viewer
  const normalizedRy = ((rotation.ry % 360) + 360) % 360;
  const isShowingBack = normalizedRy > 90 && normalizedRy < 270;
  const isRotatedFromDefault =
    Math.abs(rotation.rx) > 0.5 || Math.abs(rotation.ry % 360) > 0.5;

  // Dynamic specular glare position driven smoothly by current card angle
  const glareX = 50 + Math.sin((rotation.ry * Math.PI) / 180) * 40;
  const glareY = 50 - (rotation.rx / 40) * 35;

  // Reset rotation whenever switching cards
  useEffect(() => {
    setRotation({ rx: 0, ry: 0 });
    setIsDragging(false);
    dragStartRef.current = null;
  }, [card.id]);

  // Prevent iOS Safari modal scroll from stealing touch-drag spins on the card
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const preventTouchScroll = (e: TouchEvent) => {
      if (dragStartRef.current) {
        e.preventDefault();
      }
    };
    el.addEventListener('touchmove', preventTouchScroll, { passive: false });
    return () => el.removeEventListener('touchmove', preventTouchScroll);
  }, []);

  // Keyboard navigation (Left / Right / Escape)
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

  const handleFlipFrontBack = () => {
    playCardSwipe(soundEnabled);
    setRotation((prev) => {
      const currentTurns = Math.round(prev.ry / 360) * 360;
      const targetRy = isShowingBack ? currentTurns : currentTurns + 180;
      return { rx: 0, ry: targetRy };
    });
  };

  const handleResetAngle = () => {
    playCardSwipe(soundEnabled);
    setRotation({ rx: 0, ry: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = {
      pointerId: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      startRx: rotation.rx,
      startRy: rotation.ry,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const drag = dragStartRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;

    const nextRy = drag.startRy + dx * 1.25;
    const nextRx = Math.max(-40, Math.min(40, drag.startRx - dy * 0.55));

    setRotation({ rx: nextRx, ry: nextRy });
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    if (dragStartRef.current?.pointerId === e.pointerId) {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      dragStartRef.current = null;
      setIsDragging(false);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    dragStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      startRx: rotation.rx,
      startRy: rotation.ry,
    };
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    const drag = dragStartRef.current;
    if (!touch || !drag) return;
    const dx = touch.clientX - drag.x;
    const dy = touch.clientY - drag.y;
    setRotation({
      rx: Math.max(-40, Math.min(40, drag.startRx - dy * 0.55)),
      ry: drag.startRy + dx * 1.35,
    });
  };

  const handleTouchEnd = () => {
    dragStartRef.current = null;
    setIsDragging(false);
  };

  const isSpecialBadge =
    card.rarity === 'Rare Holo' ||
    card.rarity === 'Secret Rare' ||
    card.rarity === 'RGB Rare' ||
    card.rarity === 'Futuristic Rare' ||
    card.rarity === 'Special Illustration Rare' ||
    card.rarity === 'Classic Collection';

  const duplicateCount = Math.max(0, quantity - 1);
  const duplicateValue = duplicateCount * card.sellValue;
  const totalStackValue = applyMoneyBoost(quantity * card.sellValue, moneyMultiplier);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/92 p-3 backdrop-blur-md sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative my-auto flex w-full max-w-md flex-col items-center rounded-3xl border border-slate-700/80 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 p-4 shadow-2xl sm:p-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar: Set Badge, Counter & Close */}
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
                    : card.rarity === 'Rare' ||
                        card.rarity === 'Illustration Rare' ||
                        card.rarity === 'Pikachu Rare'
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

        {/* Interactive Stage: Prev Button + Free-Turn 3D Card + Next Button */}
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

            {/* Free-Turn 3D Container */}
            <div
              ref={stageRef}
              className={`relative w-56 touch-none select-none sm:w-64 ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={handleTouchEnd}
            >
              <div
                className={`relative aspect-[2.5/3.5] w-full will-change-transform ${
                  isDragging ? '' : 'transition-transform duration-300 ease-out'
                }`}
                style={{
                  transform: `perspective(1200px) rotateX(${rotation.rx}deg) rotateY(${rotation.ry}deg)`,
                  transformStyle: 'preserve-3d',
                  WebkitTransformStyle: 'preserve-3d',
                }}
              >
                {/* Front Face */}
                <div
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl shadow-[0_22px_45px_rgba(0,0,0,0.85)] ring-1 ring-white/20"
                  style={{
                    transform: 'translateZ(2px)',
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                >
                  <CardArtwork
                    card={card}
                    highRes
                    interactiveHolo={!isDragging}
                    className="h-full w-full"
                  />
                  {/* Angle-Driven Specular Glare */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      opacity: isDragging || isRotatedFromDefault ? 0.42 : 0.14,
                      background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.12) 28%, transparent 62%)`,
                      mixBlendMode: 'overlay',
                    }}
                  />
                </div>

                {/* Back Face (Official Pokémon Card Back) */}
                <div
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl shadow-[0_22px_45px_rgba(0,0,0,0.85)] ring-1 ring-white/20"
                  style={{
                    transform: 'rotateY(180deg) translateZ(2px)',
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                >
                  <CardBack className="h-full w-full" />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      opacity: isDragging || isRotatedFromDefault ? 0.35 : 0.1,
                      background: `radial-gradient(circle at ${100 - glareX}% ${glareY}%, rgba(255,255,255,0.38) 0%, transparent 60%)`,
                      mixBlendMode: 'overlay',
                    }}
                  />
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
            onClick={handleFlipFrontBack}
            className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition active:scale-95 ${
              isShowingBack
                ? 'border-amber-400/60 bg-amber-400/15 text-amber-300'
                : 'border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700'
            }`}
          >
            <RotateCw className="h-3.5 w-3.5" />
            {isShowingBack ? 'Show Front' : 'Flip Card'}
          </button>

          <button
            type="button"
            onClick={handleResetAngle}
            disabled={!isRotatedFromDefault}
            className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-bold text-slate-200 transition hover:border-sky-400/50 hover:bg-slate-700 active:scale-95 disabled:pointer-events-none disabled:opacity-40"
          >
            <RotateCcw className="h-3.5 w-3.5 text-sky-300" />
            Reset Angle
          </button>
        </div>

        <p className="mt-2 text-center text-[11px] text-slate-400">
          Drag left/right to turn 360° &amp; inspect front or back at any angle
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
                Unit Value {moneyMultiplier > 1 ? `(+${Math.round((moneyMultiplier - 1) * 100)}%)` : ''}
              </p>
              <p className="font-display text-sm font-black text-amber-300">
                ${applyMoneyBoost(card.sellValue, moneyMultiplier).toLocaleString()}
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
              Sell 1 (+${applyMoneyBoost(card.sellValue, moneyMultiplier).toLocaleString()})
            </button>

            {duplicateCount > 0 && (
              <button
                type="button"
                onClick={() => onSellDuplicates(card)}
                className="flex items-center justify-center gap-1 rounded-xl border border-amber-400/50 bg-amber-400/15 px-3 py-2.5 font-display text-xs font-black uppercase tracking-wide text-amber-300 transition hover:bg-amber-400/25 active:scale-95"
              >
                <Coins className="h-3.5 w-3.5" />
                Sell {duplicateCount} {duplicateCount === 1 ? 'Dupe' : 'Dupes'} (+$
                {applyMoneyBoost(duplicateValue, moneyMultiplier).toLocaleString()})
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
