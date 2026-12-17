import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  DollarSign,
  Gift,
  Lock,
  Repeat,
  ShieldAlert,
  Shuffle,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import type { GameState, SetConfig } from '../types/tcg';
import {
  AUTO_OPEN_TIERS,
  AUTO_OPEN_UNLOCK_PRICE,
  STIPEND_AMOUNT,
  applyMoneyBoost,
  getAutoOpenSeconds,
  getCollectionTotalValue,
  getSetCompletionBonusPct,
  isSetUnlocked,
  isSoftLocked,
} from '../engine/storage';

interface ShopViewProps {
  sets: SetConfig[];
  gameState: GameState;
  moneyMultiplier?: number;
  requestedSetId?: string | null;
  onOpenPack: (set: SetConfig, packArtOverride?: string) => void;
  onUnlockSet: (set: SetConfig) => void;
  onStartAutoOpen: (set: SetConfig, packArtOverride?: string) => void;
  onUnlockAutoOpen: () => void;
  onUpgradeAutoOpen: () => void;
  onClaimStipend: () => void;
  onGoToBinder: (setId?: string) => void;
}

export const ShopView: React.FC<ShopViewProps> = ({
  sets,
  gameState,
  moneyMultiplier = 1,
  requestedSetId,
  onOpenPack,
  onUnlockSet,
  onStartAutoOpen,
  onUnlockAutoOpen,
  onUpgradeAutoOpen,
  onClaimStipend,
  onGoToBinder,
}) => {
  // Default to requested set or first set; let user switch effortlessly
  const [selectedIndex, setSelectedIndex] = useState(() => {
    if (requestedSetId) {
      const idx = sets.findIndex((s) => s.id === requestedSetId);
      if (idx >= 0) return idx;
    }
    return 0;
  });
  const [showPullRates, setShowPullRates] = useState(false);
  const [variantChoiceBySet, setVariantChoiceBySet] = useState<Record<string, string>>({});
  const [randomPreviewIdx, setRandomPreviewIdx] = useState(0);

  useEffect(() => {
    if (!requestedSetId) return;
    const idx = sets.findIndex((s) => s.id === requestedSetId);
    if (idx >= 0) {
      setSelectedIndex(idx);
      setShowPullRates(false);
    }
  }, [requestedSetId, sets]);

  const selectedSet = sets[selectedIndex] ?? sets[0];
  const variants = selectedSet.packArtVariants;
  const variantChoice = variantChoiceBySet[selectedSet.id] ?? 'random';
  const activeVariant =
    variants && variants.length > 0
      ? variantChoice === 'random'
        ? variants[randomPreviewIdx % variants.length]
        : variants.find((v) => v.id === variantChoice) ?? variants[0]
      : null;
  const activePackImage = activeVariant ? activeVariant.image : selectedSet.packImage;
  const selectedPackOverride =
    variants && variants.length > 0 && variantChoice !== 'random'
      ? activeVariant?.image
      : undefined;
  const softLocked = isSoftLocked(gameState);
  const collectionValue = applyMoneyBoost(
    getCollectionTotalValue(gameState.collection),
    moneyMultiplier
  );
  const autoOpenSeconds = getAutoOpenSeconds(gameState.autoOpenSpeedTier);

  const setUnlocked = isSetUnlocked(selectedSet, gameState.unlockedSetIds);
  const unlockCost = selectedSet.unlockCost ?? 0;
  const canAffordUnlock = gameState.coins >= unlockCost;

  const isFree = Boolean(
    setUnlocked &&
      (selectedSet.alwaysFree ||
        selectedSet.packPrice === 0 ||
        (selectedSet.id !== '30c' && gameState.freePacksAvailable[selectedSet.id]))
  );
  const canAfford = setUnlocked && (isFree || gameState.coins >= selectedSet.packPrice);

  const topChases = [...selectedSet.cards]
    .sort((a, b) => b.sellValue - a.sellValue)
    .slice(0, 5);

  const handleSelectSet = (idx: number) => {
    setSelectedIndex(idx);
    setShowPullRates(false);
  };

  const cycleSet = (dir: -1 | 1) => {
    const next = (selectedIndex + dir + sets.length) % sets.length;
    handleSelectSet(next);
  };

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
                  Running low on cash and cards? Claim a free emergency stipend to keep ripping packs.
                </p>
              </div>
            </div>
            <button
              id="claim-stipend-btn"
              type="button"
              onClick={onClaimStipend}
              className="flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 font-display text-sm font-extrabold text-slate-950 shadow-md shadow-emerald-950/50 transition hover:bg-emerald-400 active:scale-95"
            >
              <DollarSign className="h-4 w-4" />
              Claim +${STIPEND_AMOUNT}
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
            Choose an expansion booster pack to rip
          </p>
        </div>
      </div>

      {/* Pack Switcher Pills (Horizontally scrollable for future sets) */}
      <div
        className="flex items-center gap-2 overflow-x-auto pb-1"
        role="tablist"
        aria-label="Select Booster Pack"
      >
        {sets.map((set, idx) => {
          const isSelected = idx === selectedIndex;
          const tabUnlocked = isSetUnlocked(set, gameState.unlockedSetIds);
          const setIsFree = Boolean(
            tabUnlocked &&
              (set.alwaysFree ||
                set.packPrice === 0 ||
                (set.id !== '30c' && gameState.freePacksAvailable[set.id]))
          );

          return (
            <button
              key={set.id}
              id={`shop-pack-tab-${set.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectSet(idx)}
              className={`flex shrink-0 items-center gap-2 rounded-2xl border px-3.5 py-2.5 font-display text-xs font-extrabold transition active:scale-95 ${
                isSelected
                  ? 'border-amber-400 bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20'
                  : 'border-slate-800 bg-slate-900/90 text-slate-300 hover:border-slate-700 hover:bg-slate-800'
              }`}
            >
              {!tabUnlocked && (
                <Lock
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isSelected ? 'text-slate-950' : 'text-amber-400'
                  }`}
                />
              )}
              <span>{set.shortName}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-black ${
                  !tabUnlocked
                    ? isSelected
                      ? 'bg-slate-950 text-amber-300'
                      : 'bg-amber-500/15 text-amber-300'
                    : setIsFree
                      ? isSelected
                        ? 'bg-slate-950 text-emerald-400'
                        : 'bg-emerald-500/20 text-emerald-400'
                      : isSelected
                        ? 'bg-slate-950 text-amber-300'
                        : 'bg-slate-800 text-emerald-300'
                }`}
              >
                {!tabUnlocked
                  ? 'LOCKED'
                  : setIsFree
                    ? 'FREE'
                    : `$${set.packPrice}`}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Pack Showcase Card */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-700/80 bg-gradient-to-b from-slate-900 via-[#0f172a] to-[#0b1120] p-5 shadow-2xl">
        {/* Top Badges */}
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="rounded-full border border-slate-700 bg-slate-800/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-300">
            {selectedSet.badgeText}
          </span>
          {!setUnlocked ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-amber-300">
              <Lock className="h-3 w-3" />
              LOCKED • ${unlockCost.toLocaleString()}
            </span>
          ) : isFree ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-slate-950 shadow-md shadow-emerald-500/30">
              <Gift className="h-3.5 w-3.5" />
              FREE
            </span>
          ) : (
            <span className="inline-flex items-center gap-0.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
              ${selectedSet.packPrice}
            </span>
          )}
        </div>

        {/* Pack Carousel & Info */}
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-stretch">
          <div className="relative flex w-full shrink-0 items-center justify-center sm:w-48">
            <button
              type="button"
              onClick={() => cycleSet(-1)}
              aria-label="Previous pack"
              className="absolute left-0 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/80 text-slate-300 backdrop-blur-sm transition hover:bg-slate-800 hover:text-white active:scale-95 sm:-left-2"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="relative flex w-40 items-center justify-center">
              <div
                className={`absolute inset-2 rounded-full blur-2xl ${
                  activeVariant?.glowClass
                    ? activeVariant.glowClass
                    : selectedSet.id === '30c'
                      ? 'bg-sky-500/25'
                      : selectedSet.id === 'base2'
                        ? 'bg-emerald-500/25'
                        : selectedSet.id === 'base3'
                          ? 'bg-orange-500/25'
                          : selectedSet.id === 'base4'
                            ? 'bg-purple-500/25'
                            : selectedSet.id === 'base5'
                              ? 'bg-rose-500/25'
                              : 'bg-amber-500/20'
                }`}
              />
              <img
                key={`${selectedSet.id}-${activePackImage}`}
                src={activePackImage}
                alt={`${selectedSet.name} Booster Pack${activeVariant ? ` (${activeVariant.label})` : ''}`}
                className={`relative z-10 h-56 w-auto object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.75)] ${
                  setUnlocked ? 'animate-pack-float' : 'opacity-65 grayscale-[30%]'
                }`}
              />
              {!setUnlocked && (
                <div
                  id={`locked-pack-overlay-${selectedSet.id}`}
                  className="absolute inset-0 z-20 flex flex-col items-center justify-center rounded-2xl border border-amber-400/35 bg-slate-950/60 px-3 text-center backdrop-blur-[3px]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/50 shadow-lg">
                    <Lock className="h-6 w-6" />
                  </div>
                  <span className="mt-2 rounded-full border border-amber-400/40 bg-slate-950/90 px-2.5 py-0.5 font-display text-[10px] font-black uppercase tracking-widest text-amber-300">
                    LOCKED SET
                  </span>
                  <span className="mt-1 text-[10px] font-bold text-slate-300">
                    Unlock: ${unlockCost.toLocaleString()}
                  </span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => cycleSet(1)}
              aria-label="Next pack"
              className="absolute right-0 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/80 text-slate-300 backdrop-blur-sm transition hover:bg-slate-800 hover:text-white active:scale-95 sm:-right-2"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-between text-center sm:text-left">
            <div>
              <h3 className="font-display text-2xl font-black text-white">
                {selectedSet.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {selectedSet.description}
              </p>

              {/* Wrapper Art Picker when set has multiple official wrappers */}
              {variants && variants.length > 0 && (
                <div className="mt-3 space-y-1.5">
                  <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 sm:justify-start">
                    <span>Pack Art Wrapper:</span>
                    <span className="text-amber-300">
                      {variantChoice === 'random'
                        ? `Random (${activeVariant?.label})`
                        : `${activeVariant?.label} (${activeVariant?.colorLabel})`}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-1.5 sm:justify-start">
                    <button
                      id={`pack-variant-${selectedSet.id}-random`}
                      type="button"
                      onClick={() => {
                        setVariantChoiceBySet((prev) => ({
                          ...prev,
                          [selectedSet.id]: 'random',
                        }));
                        setRandomPreviewIdx((i) => (i + 1) % variants.length);
                      }}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-extrabold transition active:scale-95 ${
                        variantChoice === 'random'
                          ? 'bg-amber-400 text-slate-950 shadow'
                          : 'border border-slate-700 bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      <Shuffle className="h-2.5 w-2.5" />
                      Random
                    </button>
                    {variants.map((v) => {
                      const isVarSelected = variantChoice === v.id;
                      return (
                        <button
                          key={v.id}
                          id={`pack-variant-${selectedSet.id}-${v.id}`}
                          type="button"
                          onClick={() =>
                            setVariantChoiceBySet((prev) => ({
                              ...prev,
                              [selectedSet.id]: v.id,
                            }))
                          }
                          className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold transition active:scale-95 ${
                            isVarSelected
                              ? 'bg-amber-400 text-slate-950 shadow'
                              : 'border border-slate-700 bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                          }`}
                        >
                          {v.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 sm:justify-start">
                <span className="rounded-lg bg-slate-800/90 px-2.5 py-1 text-[11px] font-semibold text-sky-300">
                  {selectedSet.packSubtitle ?? `${selectedSet.cardsPerPack} Cards / Pack`}
                </span>
                {selectedSet.releaseDate && (
                  <span className="rounded-lg bg-slate-800/90 px-2.5 py-1 text-[11px] font-semibold text-amber-300">
                    Released {selectedSet.releaseDate}
                  </span>
                )}
                {(() => {
                  const slabIds = new Set(gameState.gradedSlabs.map((s) => s.cardId));
                  const completedInSet = selectedSet.cards.filter(
                    (c) => (gameState.collection[c.id] ?? 0) > 0 || slabIds.has(c.id)
                  ).length;
                  const pctReward = getSetCompletionBonusPct(selectedSet.id);
                  const isDone = completedInSet >= selectedSet.totalCards;
                  return (
                    <span
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                        isDone
                          ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40'
                          : 'bg-amber-400/10 text-amber-300'
                      }`}
                    >
                      {isDone
                        ? `Set Complete • +${pctReward}% Cash Active`
                        : `Complete Set: +${pctReward}% Cash`}
                    </span>
                  );
                })()}
              </div>
            </div>

            <div className="mt-5 space-y-2">
              {!setUnlocked ? (
                <>
                  <button
                    id={`unlock-set-${selectedSet.id}`}
                    type="button"
                    disabled={!canAffordUnlock}
                    onClick={() => onUnlockSet(selectedSet)}
                    className={`flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 font-display text-sm font-black uppercase tracking-wide shadow-lg transition active:scale-[0.97] ${
                      canAffordUnlock
                        ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 shadow-amber-500/25 hover:brightness-105'
                        : 'cursor-not-allowed border border-slate-700 bg-slate-800/70 text-slate-500 shadow-none'
                    }`}
                  >
                    <Lock className="h-4 w-4" />
                    {canAffordUnlock
                      ? `Unlock ${selectedSet.shortName} Set — $${unlockCost.toLocaleString()}`
                      : `Unlock ${selectedSet.shortName} — Need $${(unlockCost - gameState.coins).toLocaleString()} More`}
                  </button>
                  <p className="text-center text-[11px] text-slate-400 sm:text-left">
                    One-time unlock fee. Packs cost{' '}
                    <span className="font-bold text-emerald-300">${selectedSet.packPrice}</span>{' '}
                    after unlocking.
                  </p>
                </>
              ) : (
                <>
                  <button
                    id={`buy-pack-${selectedSet.id}`}
                    type="button"
                    disabled={!canAfford}
                    onClick={() => onOpenPack(selectedSet, selectedPackOverride)}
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
                        ? `Buy & Open • $${selectedSet.packPrice}`
                        : `Need $${selectedSet.packPrice - gameState.coins} More`}
                  </button>

                  {gameState.autoOpenUnlocked ? (
                    <button
                      id={`auto-open-pack-${selectedSet.id}`}
                      type="button"
                      disabled={!canAfford}
                      onClick={() => onStartAutoOpen(selectedSet, selectedPackOverride)}
                      className={`flex w-full items-center justify-center gap-2 rounded-2xl border px-4 py-2.5 font-display text-xs font-black uppercase tracking-wide transition active:scale-[0.97] ${
                        canAfford
                          ? 'border-sky-400/50 bg-sky-500/15 text-sky-300 shadow-md shadow-sky-500/10 hover:bg-sky-500/25'
                          : 'cursor-not-allowed border-slate-800 bg-slate-900/60 text-slate-500'
                      }`}
                    >
                      <Repeat className="h-3.5 w-3.5" />
                      {canAfford
                        ? `Auto Open ${selectedSet.shortName} (${autoOpenSeconds}s)`
                        : `Auto Open • Need $${selectedSet.packPrice - gameState.coins} More`}
                    </button>
                  ) : (
                    <button
                      id="locked-auto-open-hint"
                      type="button"
                      onClick={() => {
                        document
                          .getElementById('auto-open-shop-card')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }}
                      className="flex w-full items-center justify-center gap-1.5 rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-2 text-[11px] font-bold text-slate-400 transition hover:border-slate-700 hover:text-slate-200"
                    >
                      <Lock className="h-3 w-3 text-amber-400" />
                      Auto Open Locked • Unlock for ${AUTO_OPEN_UNLOCK_PRICE.toLocaleString()} below
                    </button>
                  )}

                  {!canAfford && (
                    <div className="flex flex-col gap-1.5 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => handleSelectSet(0)}
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
                      >
                        <Gift className="h-3.5 w-3.5" />
                        Rip Free Base Set
                      </button>
                      {collectionValue > 0 && (
                        <button
                          type="button"
                          onClick={() => onGoToBinder()}
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-800/50 py-2 text-xs font-semibold text-amber-300 transition hover:bg-slate-800"
                        >
                          Sell cards (${collectionValue.toLocaleString()})
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Pull Rates & Top Chase Cards Toggle (when configured on the set, e.g. 30th Celebration) */}
        {selectedSet.pullRateSummary && (
          <div className="mt-5 border-t border-slate-800/80 pt-3">
            <button
              id="toggle-pull-rates-btn"
              type="button"
              onClick={() => setShowPullRates((v) => !v)}
              className="flex w-full items-center justify-between text-xs font-bold text-slate-300 transition hover:text-white"
            >
              <span className="flex items-center gap-1.5">
                <Trophy className="h-3.5 w-3.5 text-amber-400" />
                View Pull Rates &amp; Top Chase Cards
              </span>
              {showPullRates ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>

            {showPullRates && (
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3">
                  <p className="mb-2 font-display text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                    Pack Slot Odds ({selectedSet.packSubtitle ?? `${selectedSet.cardsPerPack} Cards`})
                  </p>
                  <ul className="space-y-1.5 text-[11px]">
                    {selectedSet.pullRateSummary.map((row) => (
                      <li key={row.label} className="flex items-center justify-between gap-2">
                        <span className={row.highlight ? 'font-bold text-amber-300' : 'text-slate-300'}>
                          {row.label}
                        </span>
                        <span className="shrink-0 font-semibold text-slate-400">
                          {row.odds}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <p className="font-display text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                      Top Chase Cards
                    </p>
                    {moneyMultiplier > 1 && (
                      <span className="rounded bg-amber-400/15 px-1.5 py-0.5 font-display text-[9px] font-black text-amber-300">
                        +{Math.round((moneyMultiplier - 1) * 100)}% Boost
                      </span>
                    )}
                  </div>
                  <ul className="space-y-1.5 text-[11px]">
                    {topChases.map((c) => (
                      <li key={c.id} className="flex items-center justify-between gap-2">
                        <span className="truncate font-semibold text-slate-200">
                          {c.name} {c.subtitle ? `(${c.subtitle})` : ''}
                        </span>
                        <span className="shrink-0 font-bold text-emerald-300">
                          ${applyMoneyBoost(c.sellValue, moneyMultiplier).toLocaleString()}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Auto Pack Opener & Speed Upgrades Shop Card */}
      <div
        id="auto-open-shop-card"
        className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-[#0f172a] to-[#0b1120] p-5 shadow-xl"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                gameState.autoOpenUnlocked
                  ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/40'
                  : 'bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/35'
              }`}
            >
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-base font-black text-white">
                  Auto Pack Opener
                </h3>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider ${
                    gameState.autoOpenUnlocked
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {gameState.autoOpenUnlocked
                    ? `Active • ${autoOpenSeconds}s / Pack`
                    : 'One-Time Unlock'}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Automatically rips packs, reveals all cards, and presses Open Again (keeping every card) until you tap Stop Auto Open or run out of money.
              </p>
            </div>
          </div>
        </div>

        {/* Speed Tiers Breakdown */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {AUTO_OPEN_TIERS.map((t) => {
            const unlockedTier =
              gameState.autoOpenUnlocked && gameState.autoOpenSpeedTier >= t.tier;
            const isCurrent =
              gameState.autoOpenUnlocked && gameState.autoOpenSpeedTier === t.tier;
            const costLabel =
              t.tier === 0
                ? 'Base ($50k unlock)'
                : t.tier === 1
                  ? 'Tier 1 ($25k)'
                  : t.tier === 2
                    ? 'Tier 2 ($50k)'
                    : 'Tier 3 ($75k)';
            return (
              <div
                key={t.tier}
                className={`rounded-xl border px-3 py-2 text-xs ${
                  isCurrent
                    ? 'border-sky-400/70 bg-sky-500/15 text-white'
                    : unlockedTier
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                      : 'border-slate-800 bg-slate-950/60 text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-display font-black">{t.seconds}s / Pack</span>
                  {unlockedTier && (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  )}
                </div>
                <p className="mt-0.5 text-[10px] font-semibold opacity-80">
                  {costLabel}
                </p>
              </div>
            );
          })}
        </div>

        {/* Purchase or Upgrade CTA */}
        <div className="mt-4">
          {!gameState.autoOpenUnlocked ? (
            <button
              id="buy-auto-open-btn"
              type="button"
              disabled={gameState.coins < AUTO_OPEN_UNLOCK_PRICE}
              onClick={onUnlockAutoOpen}
              className={`flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 font-display text-sm font-black uppercase tracking-wide shadow-lg transition active:scale-[0.97] ${
                gameState.coins >= AUTO_OPEN_UNLOCK_PRICE
                  ? 'bg-gradient-to-r from-sky-400 via-cyan-400 to-sky-500 text-slate-950 shadow-sky-500/25 hover:brightness-105'
                  : 'cursor-not-allowed border border-slate-700 bg-slate-800/70 text-slate-500 shadow-none'
              }`}
            >
              <Zap className="h-4 w-4" />
              {gameState.coins >= AUTO_OPEN_UNLOCK_PRICE
                ? `Unlock Auto Open • $${AUTO_OPEN_UNLOCK_PRICE.toLocaleString()}`
                : `Unlock Auto Open • Need $${(
                    AUTO_OPEN_UNLOCK_PRICE - gameState.coins
                  ).toLocaleString()} More`}
            </button>
          ) : (
            (() => {
              const currentMeta = AUTO_OPEN_TIERS.find(
                (t) => t.tier === gameState.autoOpenSpeedTier
              );
              const nextMeta = AUTO_OPEN_TIERS.find(
                (t) => t.tier === gameState.autoOpenSpeedTier + 1
              );
              const upgradeCost = currentMeta?.upgradeCost ?? null;

              if (!nextMeta || upgradeCost === null) {
                return (
                  <div
                    id="auto-open-maxed-badge"
                    className="flex w-full items-center justify-center gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-500/15 px-5 py-3 font-display text-xs font-black uppercase tracking-wide text-emerald-300"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Max Speed Unlocked • {autoOpenSeconds}s per Pack
                  </div>
                );
              }

              const canUpgrade = gameState.coins >= upgradeCost;
              return (
                <button
                  id="upgrade-auto-open-btn"
                  type="button"
                  disabled={!canUpgrade}
                  onClick={onUpgradeAutoOpen}
                  className={`flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 font-display text-sm font-black uppercase tracking-wide shadow-lg transition active:scale-[0.97] ${
                    canUpgrade
                      ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 shadow-amber-500/25 hover:brightness-105'
                      : 'cursor-not-allowed border border-slate-700 bg-slate-800/70 text-slate-500 shadow-none'
                  }`}
                >
                  <Zap className="h-4 w-4" />
                  {canUpgrade
                    ? `Upgrade Speed to ${nextMeta.seconds}s • $${upgradeCost.toLocaleString()}`
                    : `Upgrade to ${nextMeta.seconds}s • Need $${(
                        upgradeCost - gameState.coins
                      ).toLocaleString()} More`}
                </button>
              );
            })()
          )}
        </div>
      </div>
    </div>
  );
};
