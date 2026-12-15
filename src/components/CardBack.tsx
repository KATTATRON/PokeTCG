import React, { useState } from 'react';

interface CardBackProps {
  className?: string;
}

export const CardBack: React.FC<CardBackProps> = ({ className = '' }) => {
  const [errored, setErrored] = useState(false);

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-[#0d1b3e] shadow-xl ${className}`}
    >
      {!errored ? (
        <img
          src="/images/card-back.png"
          alt="Pokémon Card Back"
          draggable={false}
          onError={() => setErrored(true)}
          className="h-full w-full select-none object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center border-[5px] border-[#1d4ed8] bg-gradient-to-br from-[#172554] via-[#1e3a8a] to-[#0f172a]">
          <div className="h-12 w-12 rotate-45 rounded-xl border-2 border-amber-400/50 bg-sky-500/15" />
        </div>
      )}
    </div>
  );
};
