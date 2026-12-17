import React, { useState } from 'react';
import type { Card } from '../types/tcg';

interface CardArtworkProps {
  card: Card;
  highRes?: boolean;
  interactiveHolo?: boolean;
  className?: string;
}

export function isSpecialFoilRarity(card: Card): boolean {
  return (
    card.rarity === 'Rare Holo' ||
    card.rarity === 'Secret Rare' ||
    card.rarity === 'Double Rare' ||
    card.rarity === 'Illustration Rare' ||
    card.rarity === 'Special Illustration Rare' ||
    card.rarity === 'Futuristic Rare' ||
    card.rarity === 'RGB Rare' ||
    card.rarity === 'Classic Collection' ||
    card.rarity === 'Pikachu Rare'
  );
}

export const CardArtwork: React.FC<CardArtworkProps> = ({
  card,
  highRes = false,
  interactiveHolo = true,
  className = '',
}) => {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });

  const hasFoilEffect = Boolean(card.isAllFoil || isSpecialFoilRarity(card));
  const src = highRes ? card.imageUrl : card.imageUrlSmall;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactiveHolo || !hasFoilEffect) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setPointer({ x, y });
  };

  const renderFoilOverlay = () => {
    if (!interactiveHolo || !hasFoilEffect) return null;

    if (card.rarity === 'RGB Rare') {
      return (
        <>
          <div className="holo-rgb-mew pointer-events-none absolute inset-0" />
          <div className="holo-sparkles pointer-events-none absolute inset-0" />
        </>
      );
    }

    if (card.rarity === 'Futuristic Rare') {
      return (
        <>
          <div className="holo-futuristic pointer-events-none absolute inset-0" />
          <div className="holo-sparkles pointer-events-none absolute inset-0" />
        </>
      );
    }

    if (card.rarity === 'Classic Collection') {
      return (
        <>
          <div className="holo-classic-gold pointer-events-none absolute inset-0" />
          <div className="holo-sparkles pointer-events-none absolute inset-0" />
        </>
      );
    }

    if (card.rarity === 'Pikachu Rare') {
      return (
        <>
          <div className="holo-subtle-foil pointer-events-none absolute inset-0" />
          <div className="holo-fireworks pointer-events-none absolute inset-0" />
        </>
      );
    }

    if (
      (card.setId === 'base4' || card.setId === 'base5') &&
      (card.rarity === 'Rare Holo' || card.rarity === 'Secret Rare')
    ) {
      return (
        <>
          <div className="holo-cosmos pointer-events-none absolute inset-0" />
          <div className="holo-cosmos-orbs pointer-events-none absolute inset-0" />
          {card.rarity === 'Secret Rare' && (
            <div className="holo-sparkles pointer-events-none absolute inset-0 opacity-90" />
          )}
        </>
      );
    }

    if (
      card.rarity === 'Rare Holo' ||
      card.rarity === 'Special Illustration Rare' ||
      card.rarity === 'Illustration Rare' ||
      card.rarity === 'Double Rare'
    ) {
      return (
        <>
          <div className="holo-shimmer pointer-events-none absolute inset-0" />
          <div className="holo-sparkles pointer-events-none absolute inset-0" />
        </>
      );
    }

    // Regular 30th Celebration all-foil Commons / Rares
    return <div className="holo-subtle-foil pointer-events-none absolute inset-0" />;
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className={`relative overflow-hidden rounded-xl bg-slate-900 ${className}`}
      style={
        hasFoilEffect
          ? ({
              '--mx': `${pointer.x}%`,
              '--my': `${pointer.y}%`,
            } as React.CSSProperties)
          : undefined
      }
    >
      {!loaded && !errored && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-slate-800 via-slate-800/70 to-slate-900 flex items-center justify-center">
          <span className="text-[10px] font-bold text-slate-500">
            {card.displayNumber ?? `#${card.number}`}
          </span>
        </div>
      )}

      {errored ? (
        <div className="flex h-full w-full flex-col items-center justify-center border border-slate-700 bg-slate-800 p-2 text-center">
          <span className="text-xs font-bold text-amber-400">
            {card.displayNumber ?? `#${card.number}`}
          </span>
          <span className="mt-1 text-xs font-semibold text-white">{card.name}</span>
          <span className="mt-0.5 text-[10px] text-slate-400">{card.rarity}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={`${card.name} (${card.displayNumber ?? `#${card.number}`})`}
          loading="lazy"
          draggable={false}
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`h-full w-full object-cover transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {renderFoilOverlay()}
    </div>
  );
};
