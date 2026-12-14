import React, { useState } from 'react';
import type { Card } from '../types/tcg';

interface CardArtworkProps {
  card: Card;
  highRes?: boolean;
  interactiveHolo?: boolean;
  className?: string;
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

  const isHolo = card.rarity === 'Rare Holo';
  const src = highRes ? card.imageUrl : card.imageUrlSmall;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactiveHolo || !isHolo) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setPointer({ x, y });
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className={`relative overflow-hidden rounded-xl bg-slate-900 ${className}`}
      style={
        isHolo
          ? ({
              '--mx': `${pointer.x}%`,
              '--my': `${pointer.y}%`,
            } as React.CSSProperties)
          : undefined
      }
    >
      {!loaded && !errored && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-slate-800 via-slate-800/70 to-slate-900 flex items-center justify-center">
          <span className="text-[10px] font-bold text-slate-500">#{card.number}</span>
        </div>
      )}

      {errored ? (
        <div className="flex h-full w-full flex-col items-center justify-center border border-slate-700 bg-slate-800 p-2 text-center">
          <span className="text-xs font-bold text-amber-400">#{card.number}/102</span>
          <span className="mt-1 text-xs font-semibold text-white">{card.name}</span>
          <span className="mt-0.5 text-[10px] text-slate-400">{card.rarity}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={`${card.name} (#${card.number})`}
          loading="lazy"
          draggable={false}
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`h-full w-full object-cover transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {isHolo && interactiveHolo && (
        <>
          <div className="holo-shimmer pointer-events-none absolute inset-0" />
          <div className="holo-sparkles pointer-events-none absolute inset-0" />
        </>
      )}
    </div>
  );
};
