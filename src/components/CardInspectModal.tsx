import React, { useState } from 'react';
import { DollarSign, X } from 'lucide-react';
import type { Card } from '../types/tcg';
import { SETS_BY_ID } from '../data/sets';
import { CardArtwork } from './CardArtwork';

interface CardInspectModalProps {
  card: Card;
  quantity: number;
  onClose: () => void;
  onSellOne: (card: Card) => void;
}

export const CardInspectModal: React.FC<CardInspectModalProps> = ({
  card,
  quantity,
  onClose,
  onSellOne,
}) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const setTotal = SETS_BY_ID[card.setId]?.totalCards ?? 102;
  const numLabel = card.displayNumber ?? `#${card.number}/${setTotal}`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -py * 18,
      ry: px * 18,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const isSpecialBadge =
    card.rarity === 'Rare Holo' ||
    card.rarity === 'RGB Rare' ||
    card.rarity === 'Futuristic Rare' ||
    card.rarity === 'Special Illustration Rare' ||
    card.rarity === 'Classic Collection';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/90 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-sm flex-col items-center rounded-3xl border border-slate-700/80 bg-slate-900 p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close card inspect"
          className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-slate-300 transition hover:bg-slate-700 hover:text-white active:scale-95"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Card Header Info */}
        <div className="mb-3 text-center">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] font-bold text-slate-300">
              {numLabel}
            </span>
            <span
              className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                card.rarity === 'RGB Rare'
                  ? 'bg-gradient-to-r from-red-500 via-emerald-400 to-blue-500 text-slate-950'
                  : isSpecialBadge
                    ? 'bg-amber-500/20 text-amber-300'
                    : card.rarity === 'Rare' || card.rarity === 'Illustration Rare'
                      ? 'bg-sky-500/20 text-sky-300'
                      : 'bg-slate-800 text-slate-300'
              }`}
            >
              {card.rarity}
            </span>
          </div>
          <h3 className="mt-1 font-display text-xl font-black text-white">
            {card.name}
            {card.subtitle ? (
              <span className="ml-1.5 text-sm font-semibold text-slate-400">
                ({card.subtitle})
              </span>
            ) : null}
          </h3>
        </div>

        {/* Interactive 3D Tilt Card */}
        <div
          className="perspective-1200 my-1 w-60 sm:w-64"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
        >
          <div
            className="aspect-[2.5/3.5] w-full transition-transform duration-150 ease-out"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <CardArtwork
              card={card}
              highRes
              interactiveHolo
              className="h-full w-full shadow-[0_20px_40px_rgba(0,0,0,0.75)] ring-1 ring-white/15"
            />
          </div>
        </div>

        <p className="mt-2 text-[11px] text-slate-400">
          Move finger or cursor over card for 3D tilt &amp; foil shimmer
        </p>

        {/* Footer Actions */}
        <div className="mt-4 flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-3">
          <div>
            <p className="text-[11px] font-medium text-slate-400">Owned in Binder</p>
            <p className="font-display text-base font-extrabold text-white">
              {quantity} {quantity === 1 ? 'copy' : 'copies'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSellOne(card)}
            className="flex items-center gap-1 rounded-xl bg-emerald-500 px-4 py-2.5 font-display text-xs font-black uppercase tracking-wide text-slate-950 shadow-md transition hover:bg-emerald-400 active:scale-95"
          >
            <DollarSign className="h-4 w-4" />
            Sell 1 (+${card.sellValue.toLocaleString()})
          </button>
        </div>
      </div>
    </div>
  );
};
