import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  RotateCcw,
  RotateCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { Card, GradedSlab } from '../types/tcg';
import { SETS_BY_ID } from '../data/sets';
import { getGradeMeta } from '../engine/grading';
import { playCardSwipe } from '../engine/sound';
import { applyMoneyBoost } from '../engine/storage';
import { GradedSlabCard } from './GradedSlabCard';
import { CardBack } from './CardBack';

interface SlabInspectModalProps {
  slab: GradedSlab;
  card: Card;
  slabsList: GradedSlab[];
  soundEnabled?: boolean;
  moneyMultiplier?: number;
  onSelectSlab: (slab: GradedSlab) => void;
  onClose: () => void;
  onSellSlab: (slab: GradedSlab) => void;
}

export const SlabInspectModal: React.FC<SlabInspectModalProps> = ({
  slab,
  card,
  slabsList,
  soundEnabled = true,
  moneyMultiplier = 1,
  onSelectSlab,
  onClose,
  onSellSlab,
}) => {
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

  const meta = getGradeMeta(slab.grade);
  const setName = SETS_BY_ID[card.setId]?.name ?? card.setId;
  const currentIndex = slabsList.findIndex((s) => s.slabId === slab.slabId);
  const hasPrev = slabsList.length > 1 && currentIndex > 0;
  const hasNext =
    slabsList.length > 1 && currentIndex >= 0 && currentIndex < slabsList.length - 1;

  const normalizedRy = ((rotation.ry % 360) + 360) % 360;
  const isShowingBack = normalizedRy > 90 && normalizedRy < 270;
  const isRotatedFromDefault =
    Math.abs(rotation.rx) > 0.5 || Math.abs(rotation.ry % 360) > 0.5;

  const glareX = 50 + Math.sin((rotation.ry * Math.PI) / 180) * 40;
  const glareY = 50 - (rotation.rx / 40) * 35;

  useEffect(() => {
    setRotation({ rx: 0, ry: 0 });
    setIsDragging(false);
    dragStartRef.current = null;
  }, [slab.slabId]);

  // Prevent iOS Safari modal scroll from stealing touch-drag spins on the slab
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

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && hasPrev) {
        playCardSwipe(soundEnabled);
        onSelectSlab(slabsList[currentIndex - 1]);
      } else if (e.key === 'ArrowRight' && hasNext) {
        playCardSwipe(soundEnabled);
        onSelectSlab(slabsList[currentIndex + 1]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex, hasNext, hasPrev, onClose, onSelectSlab, slabsList, soundEnabled]);

  const goPrev = () => {
    if (!hasPrev) return;
    playCardSwipe(soundEnabled);
    onSelectSlab(slabsList[currentIndex - 1]);
  };

  const goNext = () => {
    if (!hasNext) return;
    playCardSwipe(soundEnabled);
    onSelectSlab(slabsList[currentIndex + 1]);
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
    if (e.pointerType === 'touch') return; // Handled smoothly via native touch listeners below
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
    setRotation({
      rx: Math.max(-40, Math.min(40, drag.startRx - dy * 0.55)),
      ry: drag.startRy + dx * 1.25,
    });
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/92 p-3 backdrop-blur-md sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative my-auto flex w-full max-w-md flex-col items-center rounded-3xl border border-slate-700/80 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 p-4 shadow-2xl sm:p-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="mb-2 flex w-full items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="flex items-center gap-1 rounded-lg border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
              <ShieldCheck className="h-3 w-3" />
              {setName}
            </span>
            {slabsList.length > 0 && currentIndex >= 0 && (
              <span className="rounded-lg bg-slate-800/60 px-2 py-0.5 text-[10px] font-semibold text-slate-400">
                {currentIndex + 1} / {slabsList.length}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close slab inspect"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-slate-300 transition hover:bg-slate-700 hover:text-white active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Grade Summary Header */}
        <div className="mb-3 text-center">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <span className={`rounded-md px-2 py-0.5 text-[11px] font-black ${meta.headerBgClass}`}>
              {meta.label}
            </span>
            <span className="rounded-md bg-slate-800 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-300">
              {slab.certNumber}
            </span>
            {meta.isPsaOne && (
              <span className="flex items-center gap-1 rounded-md bg-fuchsia-500/20 px-2 py-0.5 text-[11px] font-bold text-fuchsia-300 ring-1 ring-fuchsia-400/40">
                <Award className="h-3 w-3" /> Rare PSA 1!
              </span>
            )}
          </div>
          <h3 className="mt-1.5 font-display text-lg font-black text-white">
            {card.name}
            {card.subtitle ? (
              <span className="ml-1.5 text-sm font-semibold text-amber-300">
                ({card.subtitle})
              </span>
            ) : null}
          </h3>
        </div>

        {/* Interactive 3D Slab Stage */}
        <div className="relative flex w-full items-center justify-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={goPrev}
            disabled={!hasPrev}
            aria-label="Previous slab"
            className="z-20 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-700/80 bg-slate-800/80 text-slate-200 shadow-lg transition hover:border-amber-400/50 hover:text-white active:scale-90 disabled:pointer-events-none disabled:opacity-20"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="relative flex items-center justify-center">
            {meta.isGemMint && (
              <div className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-br from-amber-400/35 via-red-500/25 to-yellow-400/35 blur-2xl" />
            )}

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
                className={`relative w-full will-change-transform ${
                  isDragging ? '' : 'transition-transform duration-300 ease-out'
                }`}
                style={{
                  transform: `perspective(1200px) rotateX(${rotation.rx}deg) rotateY(${rotation.ry}deg)`,
                  transformStyle: 'preserve-3d',
                  WebkitTransformStyle: 'preserve-3d',
                }}
              >
                {/* Slab Front Face (z = +7px) */}
                <div
                  className="pointer-events-none relative"
                  style={{
                    transform: 'translateZ(7px)',
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                >
                  <GradedSlabCard
                    slab={slab}
                    card={card}
                    highRes
                    interactiveHolo={!isDragging}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 rounded-2xl"
                    style={{
                      opacity: isDragging || isRotatedFromDefault ? 0.38 : 0.14,
                      background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.12) 28%, transparent 62%)`,
                      mixBlendMode: 'overlay',
                    }}
                  />
                </div>

                {/* Real 14px Thick Acrylic Side / Top / Bottom Case Walls */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-3 top-3 left-0 border-x ${
                    meta.isGemMint
                      ? 'border-amber-200/55 bg-gradient-to-r from-amber-200/35 via-slate-100/20 to-amber-300/40'
                      : 'border-sky-100/45 bg-gradient-to-r from-slate-200/35 via-sky-100/20 to-slate-300/35'
                  }`}
                  style={{
                    width: '14px',
                    marginLeft: '-7px',
                    transform: 'rotateY(-90deg)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-3 top-3 right-0 border-x ${
                    meta.isGemMint
                      ? 'border-amber-200/55 bg-gradient-to-r from-amber-300/40 via-slate-100/20 to-amber-200/35'
                      : 'border-sky-100/45 bg-gradient-to-r from-slate-300/35 via-sky-100/20 to-slate-200/35'
                  }`}
                  style={{
                    width: '14px',
                    marginRight: '-7px',
                    transform: 'rotateY(90deg)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-3 right-3 top-0 border-y ${
                    meta.isGemMint
                      ? 'border-amber-200/55 bg-gradient-to-b from-amber-200/40 via-slate-100/25 to-amber-300/40'
                      : 'border-sky-100/45 bg-gradient-to-b from-slate-200/40 via-sky-100/25 to-slate-300/40'
                  }`}
                  style={{
                    height: '14px',
                    marginTop: '-7px',
                    transform: 'rotateX(90deg)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-3 right-3 bottom-0 border-y ${
                    meta.isGemMint
                      ? 'border-amber-200/55 bg-gradient-to-b from-amber-300/40 via-slate-100/25 to-amber-200/40'
                      : 'border-sky-100/45 bg-gradient-to-b from-slate-300/40 via-sky-100/25 to-slate-200/40'
                  }`}
                  style={{
                    height: '14px',
                    marginBottom: '-7px',
                    transform: 'rotateX(-90deg)',
                  }}
                />

                {/* Slab Back Face (z = -7px) */}
                <div
                  className="pointer-events-none absolute inset-0 flex flex-col overflow-hidden rounded-2xl border border-slate-300/30 bg-gradient-to-b from-slate-200/15 via-slate-900/95 to-slate-950 p-1.5 shadow-xl"
                  style={{
                    transform: 'rotateY(180deg) translateZ(7px)',
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                >
                  <div className="mb-1.5 rounded-xl border border-white/20 bg-slate-900 px-2.5 py-2 text-center">
                    <p className="font-display text-[10px] font-black uppercase tracking-wider text-amber-300">
                      PokéVault Grading Authority
                    </p>
                    <p className="font-mono text-[9px] text-slate-400">
                      CERT #{slab.certNumber} • GRADE {slab.grade}
                    </p>
                  </div>
                  <div className="flex-1 overflow-hidden rounded-xl border border-white/15 bg-slate-950 p-1">
                    <CardBack className="h-full w-full rounded-lg" />
                  </div>
                  <div
                    className="pointer-events-none absolute inset-0 rounded-2xl"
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
            aria-label="Next slab"
            className="z-20 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-700/80 bg-slate-800/80 text-slate-200 shadow-lg transition hover:border-amber-400/50 hover:text-white active:scale-90 disabled:pointer-events-none disabled:opacity-20"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Turn Controls */}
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
            {isShowingBack ? 'Show Front' : 'Flip Slab'}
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
          Drag left/right to turn slab 360° &amp; inspect both sides
        </p>

        {/* Valuation & Sell Action */}
        <div className="mt-3 w-full rounded-2xl border border-slate-800 bg-slate-950/75 p-3">
          <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Raw Value × Grade Multiplier
              </p>
              <p className="font-display text-sm font-extrabold text-white">
                ${card.sellValue.toLocaleString()} ×{' '}
                <span className={meta.badgeTextClass}>{slab.multiplier}x</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Graded Value {moneyMultiplier > 1 ? `(+${Math.round((moneyMultiplier - 1) * 100)}%)` : ''}
              </p>
              <p className="font-display text-base font-black text-emerald-400">
                ${applyMoneyBoost(slab.gradedValue, moneyMultiplier).toLocaleString()}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSellSlab(slab)}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 font-display text-xs font-black uppercase tracking-wide text-slate-950 shadow-md transition hover:bg-emerald-400 active:scale-95"
          >
            <DollarSign className="h-4 w-4" />
            Sell Graded Slab (+${applyMoneyBoost(slab.gradedValue, moneyMultiplier).toLocaleString()})
          </button>
        </div>
      </div>
    </div>
  );
};
