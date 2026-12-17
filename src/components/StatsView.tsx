import React, { useState } from 'react';
import { Award, DollarSign, Layers, PackageOpen, RotateCcw, ShieldCheck, Sparkles } from 'lucide-react';
import type { CardRarity, GameState, GradingScale, SetConfig } from '../types/tcg';
import {
  applyMoneyBoost,
  getCollectionTotalValue,
  getDuplicateSellInfo,
  getGradedBinderStatus,
  getMoneyBoostInfo,
  getSetCompletionBonusPct,
  getSlabsTotalValue,
  isSetUnlocked,
} from '../engine/storage';
import { getGradeMeta } from '../engine/grading';
import {
  CategoryComingSoon,
  CategorySelector,
  VAULT_CATEGORIES,
} from './CategorySelector';
import type { VaultCategoryId } from './CategorySelector';

interface StatsViewProps {
  gameState: GameState;
  sets: SetConfig[];
  onResetSave: () => void;
}

const BASE_RARITY_ORDER: CardRarity[] = [
  'Rare Holo',
  'Rare',
  'Uncommon',
  'Common',
  'Energy',
];

const C30_RARITY_ORDER: CardRarity[] = [
  'RGB Rare',
  'Futuristic Rare',
  'Special Illustration Rare',
  'Classic Collection',
  'Illustration Rare',
  'Double Rare',
  'Pikachu Rare',
  'Rare',
  'Common',
];

export const StatsView: React.FC<StatsViewProps> = ({
  gameState,
  sets,
  onResetSave,
}) => {
  const [activeCategory, setActiveCategory] = useState<VaultCategoryId>('base1');
  const [confirmReset, setConfirmReset] = useState(false);

  const selectedCategoryObj =
    VAULT_CATEGORIES.find((c) => c.id === activeCategory) ?? VAULT_CATEGORIES[1];

  const activeSet = sets.find((s) => s.id === activeCategory) ?? sets[0];
  const moneyBoost = getMoneyBoostInfo(gameState.collection, gameState.gradedSlabs);
  const isActiveSetDone = moneyBoost.completedSetIds.includes(activeSet.id);

  const uniqueOwned = activeSet.cards.filter(
    (c) => (gameState.collection[c.id] ?? 0) > 0
  ).length;
  const totalCopiesInSet = activeSet.cards.reduce(
    (sum, c) => sum + (gameState.collection[c.id] ?? 0),
    0
  );
  const slabsVaultValue = getSlabsTotalValue(gameState.gradedSlabs);
  const totalBinderValue =
    applyMoneyBoost(getCollectionTotalValue(gameState.collection), moneyBoost.multiplier) +
    slabsVaultValue;
  const setBinderValue = applyMoneyBoost(
    activeSet.cards.reduce(
      (sum, c) => sum + c.sellValue * (gameState.collection[c.id] ?? 0),
      0
    ),
    moneyBoost.multiplier
  );
  const rawDupeInfo = getDuplicateSellInfo(gameState.collection);
  const dupeInfo = {
    count: rawDupeInfo.count,
    value: applyMoneyBoost(rawDupeInfo.value, moneyBoost.multiplier),
  };

  const rarityList =
    activeSet.id === '30c'
      ? C30_RARITY_ORDER
      : activeSet.id === 'base5'
        ? (['Secret Rare', 'Rare Holo', 'Rare', 'Uncommon', 'Common'] as const)
        : activeSet.id === 'base2' || activeSet.id === 'base3'
          ? BASE_RARITY_ORDER.filter((r) => r !== 'Energy')
          : BASE_RARITY_ORDER;

  const rarityStats = rarityList.map((rarity) => {
    const inSet = activeSet.cards.filter((c) => c.rarity === rarity);
    const owned = inSet.filter((c) => (gameState.collection[c.id] ?? 0) > 0).length;
    return { rarity, owned, total: inSet.length };
  });

  const gradeDistribution = ([10, 9, 8, 7, 6, 5, 4, 3, 2, 1] as GradingScale[]).map((g) => ({
    grade: g,
    meta: getGradeMeta(g),
    count: gameState.gradedSlabs.filter((s) => s.grade === g).length,
  }));

  return (
    <div className="mx-auto max-w-4xl space-y-5 px-4 pb-28 pt-4">
      <div>
        <h2 className="font-display text-xl font-extrabold text-white">
          Trainer Stats &amp; Vault
        </h2>
        <p className="text-xs text-slate-400">
          Your progress is automatically saved on this device
        </p>
      </div>

      {/* Category Selector: Graded (first), Base Set, Jungle, Fossil, 30th Celebration */}
      <CategorySelector
        activeCategory={activeCategory}
        collection={gameState.collection}
        gradedCount={gameState.gradedSlabs.length}
        unlockedSetIds={gameState.unlockedSetIds}
        onSelect={setActiveCategory}
      />

      {!selectedCategoryObj.available ? (
        <CategoryComingSoon category={selectedCategoryObj} context="stats" />
      ) : activeCategory !== 'graded' && !isSetUnlocked(activeSet, gameState.unlockedSetIds) ? (
        <div className="rounded-3xl border border-dashed border-amber-500/40 bg-slate-900/70 px-6 py-12 text-center">
          <p className="font-display text-base font-black text-amber-300">
            {activeSet.name} is Locked
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Unlock {activeSet.shortName} in the Booster Shop for $
            {(activeSet.unlockCost ?? 0).toLocaleString()} to track packs and pulls for this expansion.
          </p>
        </div>
      ) : activeCategory === 'graded' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                <ShieldCheck className="h-4 w-4 text-amber-400" />
                Active Slabs
              </div>
              <p className="mt-1 font-display text-2xl font-black text-white tabular-nums">
                {gameState.gradedSlabs.length}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                <Sparkles className="h-4 w-4 text-red-400" />
                Gem Mint 10s
              </div>
              <p className="mt-1 font-display text-2xl font-black text-amber-300 tabular-nums">
                {gameState.stats.gemMintTensPulled}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                <Award className="h-4 w-4 text-sky-400" />
                Cards Graded
              </div>
              <p className="mt-1 font-display text-2xl font-black text-sky-300 tabular-nums">
                {gameState.stats.cardsGraded}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                <DollarSign className="h-4 w-4 text-emerald-400" />
                Slab Vault
              </div>
              <p className="mt-1 font-display text-2xl font-black text-emerald-300 tabular-nums">
                ${slabsVaultValue.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-extrabold text-white">
                Graded Hit Binder Boosts
              </h3>
              <span className="text-[11px] font-bold text-amber-300">
                Active: +
                {getGradedBinderStatus(gameState.gradedSlabs).reduce(
                  (sum, s) => sum + s.activeBonusPct,
                  0
                )}
                %
              </span>
            </div>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {getGradedBinderStatus(gameState.gradedSlabs).map((s) => (
                <div
                  key={s.setId}
                  className={`rounded-xl border p-2.5 text-xs ${
                    s.isAllEightPlus
                      ? 'border-emerald-500/40 bg-emerald-950/25'
                      : s.activeBonusPct > 0
                        ? 'border-sky-500/40 bg-sky-950/20'
                        : 'border-slate-800 bg-slate-950/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-display font-extrabold text-white">
                      {s.shortName}
                    </span>
                    <span
                      className={`font-display font-black ${
                        s.isAllEightPlus
                          ? 'text-emerald-300'
                          : s.activeBonusPct > 0
                            ? 'text-sky-300'
                            : 'text-amber-300'
                      }`}
                    >
                      {s.isAllEightPlus
                        ? `+${s.activeBonusPct}%`
                        : s.activeBonusPct > 0
                          ? `+${s.activeBonusPct}% • ${s.qualifiedCount}/${s.totalHits}`
                          : `${s.qualifiedCount}/${s.totalHits} (8+)`}
                    </span>
                  </div>
                  <p className="mt-1 text-[10px] text-slate-400">
                    10s: {s.tenCount}
                    {s.setId === '30c' ? ` (RGB 10s: ${s.rgbTenCount}/3 • +${s.rgbBonusPct}%)` : ''} • Max +{s.maxPossibleBonusPct}%
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 space-y-2.5">
            <h3 className="font-display text-sm font-extrabold text-white">
              Slab Vault Grade Distribution
            </h3>
            {gradeDistribution.map(({ grade, meta, count }) => {
              const pct =
                gameState.gradedSlabs.length > 0
                  ? Math.round((count / gameState.gradedSlabs.length) * 100)
                  : 0;
              return (
                <div key={grade}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className={`font-bold ${meta.badgeTextClass}`}>
                      {meta.label} ({meta.multiplier}x)
                    </span>
                    <span className="font-bold text-slate-400 tabular-nums">{count}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        grade === 10
                          ? 'bg-gradient-to-r from-red-500 to-amber-400'
                          : grade >= 8
                            ? 'bg-sky-400'
                            : grade === 1
                              ? 'bg-fuchsia-500'
                              : 'bg-slate-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <>
          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                <PackageOpen className="h-4 w-4 text-sky-400" />
                Packs Opened
              </div>
              <p className="mt-1 font-display text-2xl font-black text-white tabular-nums">
                {gameState.stats.packsOpened}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                <Sparkles className="h-4 w-4 text-amber-400" />
                Hits Pulled
              </div>
              <p className="mt-1 font-display text-2xl font-black text-amber-300 tabular-nums">
                {gameState.stats.holosPulled}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                <Award className="h-4 w-4 text-rose-400" />
                Chase Cards
              </div>
              <p className="mt-1 font-display text-2xl font-black text-rose-300 tabular-nums">
                {gameState.stats.chasePulled}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                <DollarSign className="h-4 w-4 text-emerald-400" />
                Total Vault
              </div>
              <p className="mt-1 font-display text-2xl font-black text-emerald-300 tabular-nums">
                ${totalBinderValue.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Set Completion Breakdown */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-white">
                  <Layers className="h-4 w-4 text-amber-400" />
                  {activeSet.name} Breakdown
                </h3>
                <span
                  className={`rounded-full px-2 py-0.5 font-display text-[10px] font-black ${
                    isActiveSetDone
                      ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {isActiveSetDone
                    ? `Complete • +${getSetCompletionBonusPct(activeSet.id)}% Cash`
                    : `Complete: +${getSetCompletionBonusPct(activeSet.id)}%`}
                </span>
              </div>
              <span className="text-xs font-bold text-slate-400">
                {uniqueOwned}/{activeSet.totalCards} Unique • {totalCopiesInSet} Cards (${setBinderValue.toLocaleString()})
              </span>
            </div>

            <div className="space-y-2.5">
              {rarityStats.map((row) => {
                const pct = row.total > 0 ? Math.round((row.owned / row.total) * 100) : 0;
                return (
                  <div key={row.rarity}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="font-semibold text-slate-300">{row.rarity}</span>
                      <span className="font-bold text-slate-400 tabular-nums">
                        {row.owned} / {row.total}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          row.rarity === 'RGB Rare'
                            ? 'bg-gradient-to-r from-red-500 via-emerald-400 to-blue-500'
                            : row.rarity === 'Secret Rare'
                              ? 'bg-gradient-to-r from-fuchsia-500 via-amber-400 to-purple-500'
                              : row.rarity === 'Rare Holo' ||
                                  row.rarity === 'Classic Collection' ||
                                  row.rarity === 'Special Illustration Rare' ||
                                  row.rarity === 'Futuristic Rare'
                                ? 'bg-amber-400'
                                : row.rarity === 'Rare' ||
                                    row.rarity === 'Illustration Rare' ||
                                    row.rarity === 'Double Rare'
                                  ? 'bg-sky-400'
                                  : 'bg-emerald-400'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Economy Summary */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4">
            <h3 className="font-display text-sm font-extrabold text-white">
              Portfolio Summary
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-y-2 text-xs">
              <span className="text-slate-400">Total Cards Pulled</span>
              <span className="text-right font-bold text-white tabular-nums">
                {gameState.stats.totalCardsPulled}
              </span>
              <span className="text-slate-400">God Packs Hit</span>
              <span className="text-right font-bold text-amber-300 tabular-nums">
                {gameState.stats.godPacksPulled}
              </span>
              <span className="text-slate-400">Total Earned from Sales</span>
              <span className="text-right font-bold text-emerald-300 tabular-nums">
                ${gameState.stats.totalCoinsEarned.toLocaleString()}
              </span>
              <span className="text-slate-400">Total Spent on Packs</span>
              <span className="text-right font-bold text-slate-200 tabular-nums">
                ${gameState.stats.totalCoinsSpent.toLocaleString()}
              </span>
              <span className="text-slate-400">Duplicate Value in Binder</span>
              <span className="text-right font-bold text-sky-300 tabular-nums">
                ${dupeInfo.value.toLocaleString()} ({dupeInfo.count} cards)
              </span>
            </div>
          </div>

          {/* Reset Save Data */}
          <div className="rounded-2xl border border-red-950/60 bg-red-950/20 p-4">
            {!confirmReset ? (
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-sm font-bold text-red-300">
                    Reset Collection &amp; Progress
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Start fresh with an empty binder and $0 balance.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="flex shrink-0 items-center gap-1.5 rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2 text-xs font-bold text-red-300 hover:bg-red-500/20"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs font-semibold text-red-200">
                  Are you sure? This deletes all cards and balance.
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-xl bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onResetSave();
                      setConfirmReset(false);
                    }}
                    className="rounded-xl bg-red-500 px-3 py-1.5 text-xs font-bold text-white"
                  >
                    Yes, Reset Everything
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
