import React, { useState } from 'react';
import { Coins, Sparkles, Gift, ChevronDown, ChevronUp, ShieldAlert, ArrowRight } from 'lucide-react';
import type { GameState, SetConfig } from '../types/tcg';
import { STIPEND_AMOUNT, getCollectionTotalValue, isSoftLocked } from '../engine/storage';

interface ShopViewProps {
  sets: SetConfig[];
  gameState: GameState;
  onOpenPack: (set: SetConfig) => void;
  onClaimStipend: () => void;
  onGoToBinder: () => void;
}

export const ShopView: React.FC<ShopViewProps> = ({
  sets,
  gameState,
  onOpenPack,
  onClaimStipend,
  onGoToBinder,
}) => {
  const [showOdds, setShowOdds] = useState(false);
  const softLocked = isSoftLocked(gameState);
  const collectionValue = getCollectionTotalValue(gameState.collection);

  return (
    <div className="mx-auto max-w-4xl space-y-5 px-4 pb-28 pt-4">
      {/* Soft-Lock Protection Banner */}
      {softLocked && (
        <div className="rounded-2xl border border-emerald-500/40 bg-gradient-to-r from-emerald-950/80 via-emerald-900/50 to-slate-900 p-4 shadow-lg">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-sm font-bold text-emerald-300">
                  Trainer Stipend Available!
                </h2>
                <p className="text-xs text-slate-300">
                  Running low on PokéCoins and cards? Claim a free emergency stipend to keep ripping packs.
                </p>
              </div>
            </div>
            <button
              id="claim-stipend-btn"
              type="button"
              onClick={onClaimStipend}
              className="flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 font-display text-sm font-extrabold text-slate-950 shadow-md shadow-emerald-950/50 transition hover:bg-emerald-400 active:scale-95"
            >
              <Coins className="h-4 w-4" />
              Claim +{STIPEND_AMOUNT} Coins
            </button>
          </div>
        </div>
      )}

      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-extrabold tracking-tight text-white">
            Booster Shop
          </h2>
          <p className="text-xs text-slate-400">
            Select an expansion to rip 11-card booster packs
          </p>
        </div>
      </div>

      {/* Sets Grid */}
      <div className="grid gap-5 md:grid-cols-2">
        {sets.map((set) => {
          const isFree = Boolean(gameState.freePacksAvailable[set.id]);
          const canAfford = isFree || gameState.coins >= set.packPrice;

          return (
            <div
              key={set.id}
              className="relative overflow-hidden rounded-3xl border border-slate-700/80 bg-gradient-to-b from-slate-900 via-[#0f172a] to-[#0b1120] p-5 shadow-2xl"
            >
              {/* Top Badges */}
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="rounded-full border border-slate-700 bg-slate-800/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-300">
                  {set.badgeText}
                </span>
                {isFree ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-slate-950 shadow-md shadow-emerald-500/30">
                    <Gift className="h-3.5 w-3.5" />
                    First Pack Free
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-xs font-bold text-amber-300">
                    <Coins className="h-3.5 w-3.5 text-amber-400" />
                    {set.packPrice}
                  </span>
                )}
              </div>

              {/* Pack Artwork + Info */}
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-stretch">
                <div className="relative flex w-36 shrink-0 items-center justify-center sm:w-40">
                  <div className="absolute inset-2 rounded-full bg-amber-500/20 blur-2xl" />
                  <img
                    src={set.packImage}
                    alt={`${set.name} Booster Pack`}
                    className="animate-pack-float relative z-10 h-52 w-auto rounded-xl object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.75)]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between text-center sm:text-left">
                  <div>
                    <h3 className="font-display text-xl font-black text-white">
                      {set.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {set.description}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 sm:justify-start">
                      <span className="rounded-lg bg-slate-800/90 px-2 py-1 text-[11px] font-semibold text-sky-300">
                        {set.cardsPerPack} Cards / Pack
                      </span>
                      <span className="rounded-lg bg-slate-800/90 px-2 py-1 text-[11px] font-semibold text-amber-300">
                        ~34% Holo Odds
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 space-y-2">
                    <button
                      id={`buy-pack-${set.id}`}
                      type="button"
                      disabled={!canAfford}
                      onClick={() => onOpenPack(set)}
                      className={`flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 font-display text-sm font-black uppercase tracking-wide shadow-lg transition active:scale-[0.97] ${
                        isFree
                          ? 'bg-gradient-to-r from-emerald-400 to-emerald-500 text-slate-950 shadow-emerald-500/25 hover:from-emerald-300 hover:to-emerald-400'
                          : canAfford
                            ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 shadow-amber-500/25 hover:brightness-105'
                            : 'cursor-not-allowed border border-slate-700 bg-slate-800/70 text-slate-500 shadow-none'
                      }`}
                    >
                      <Sparkles className="h-4 w-4" />
                      {isFree
                        ? 'Open Free Pack!'
                        : canAfford
                          ? `Open Pack • ${set.packPrice} Coins`
                          : `Need ${set.packPrice - gameState.coins} More Coins`}
                    </button>

                    {!canAfford && !softLocked && collectionValue > 0 && (
                      <button
                        type="button"
                        onClick={onGoToBinder}
                        className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-800/50 py-2 text-xs font-semibold text-amber-300 transition hover:bg-slate-800"
                      >
                        Sell cards in Binder ({collectionValue.toLocaleString()}c value)
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Upcoming Expansions Card (Multi-set ready) */}
        <div className="flex flex-col justify-between rounded-3xl border border-dashed border-slate-700/80 bg-slate-900/40 p-5">
          <div>
            <span className="rounded-full border border-slate-700 bg-slate-800/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Coming Soon
            </span>
            <h3 className="mt-3 font-display text-lg font-extrabold text-slate-200">
              Future Expansions
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              PokéVault is built around modular Set Configs. Upcoming classic sets will each feature their own dedicated Binder & pull pools:
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3">
                <p className="font-display text-sm font-bold text-emerald-300">Jungle</p>
                <p className="text-[11px] text-slate-500">64 Cards • 1999</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3">
                <p className="font-display text-sm font-bold text-amber-300">Fossil</p>
                <p className="text-[11px] text-slate-500">62 Cards • 1999</p>
              </div>
            </div>
          </div>

          {/* Pull Rates Accordion */}
          <div className="mt-5 border-t border-slate-800 pt-3">
            <button
              type="button"
              onClick={() => setShowOdds((v) => !v)}
              className="flex w-full items-center justify-between text-xs font-bold text-slate-300 hover:text-white"
            >
              <span>Game-Balanced Pack Pull Rates</span>
              {showOdds ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            {showOdds && (
              <ul className="mt-2.5 space-y-1.5 text-[11px] text-slate-400">
                <li className="flex justify-between">
                  <span>• 5 Commons + 2 Energy/Trainer</span>
                  <span className="font-semibold text-slate-300">5–10c each</span>
                </li>
                <li className="flex justify-between">
                  <span>• 3 Uncommons (14% Double Hit!)</span>
                  <span className="font-semibold text-slate-300">16–24c each</span>
                </li>
                <li className="flex justify-between">
                  <span>• 1 Guaranteed Rare Slot</span>
                  <span className="font-semibold text-sky-300">48–65c</span>
                </li>
                <li className="flex justify-between">
                  <span>• Holo Rare Upgrade</span>
                  <span className="font-semibold text-amber-300">34% (175–1,200c)</span>
                </li>
                <li className="flex justify-between">
                  <span>• God Pack (All Rares & Holos)</span>
                  <span className="font-semibold text-emerald-400">1.5%</span>
                </li>
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
