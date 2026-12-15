import React from 'react';

interface CardBackProps {
  className?: string;
}

export const CardBack: React.FC<CardBackProps> = ({ className = '' }) => {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border-[5px] border-[#1d4ed8] bg-gradient-to-br from-[#172554] via-[#1e3a8a] to-[#0f172a] shadow-xl ${className}`}
    >
      {/* Subtle radial energy glow and inner metallic border */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.26)_0%,rgba(30,58,138,0.1)_55%,transparent_80%)]" />
      <div className="absolute inset-2.5 rounded-lg border border-sky-400/25" />
      <div className="absolute inset-5 rounded-md border border-amber-400/20" />

      {/* Clean geometric diamond core without text/Pokéball stamp */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        <div className="h-12 w-12 rotate-45 rounded-xl border-2 border-amber-400/50 bg-sky-500/15 shadow-inner shadow-sky-400/20 backdrop-blur-xs flex items-center justify-center">
          <div className="h-5 w-5 rounded-sm bg-amber-400/75 shadow" />
        </div>
      </div>
    </div>
  );
};
