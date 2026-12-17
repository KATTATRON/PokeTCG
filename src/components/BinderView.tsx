import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  Flame,
  Grid3X3,
  Layers,
  Leaf,
  Lock,
  Search,
  ShieldCheck,
  Skull,
  Sparkles,
} from 'lucide-react';
import type { Card, GradedSlab, SetConfig } from '../types/tcg';
import { CardArtwork } from './CardArtwork';
import { GradedSlabCard } from './GradedSlabCard';
import {
  RGB_MEW_GRADE_TEN_BONUS_PCT,
  applyMoneyBoost,
  getDuplicateSellInfo,
  getGradedBinderStatus,
  getSetCompletionBonusPct,
  getSlabsTotalValue,
  isGradedHitCard,
  isSetUnlocked,
} from '../engine/storage';
import {
  CategoryComingSoon,
  CategorySelector,
  VAULT_CATEGORIES,
} from './CategorySelector';
import type { VaultCategoryId } from './CategorySelector';

interface BinderViewProps {
  sets: SetConfig[];
  initialSetId?: string;
  collection: Record<string, number>;
  gradedSlabs: GradedSlab[];
  cardsById: Record<string, Card>;
  moneyMultiplier?: number;
  unlockedSetIds?: string[];
  onSelectCard: (card: Card, ownedContext?: Card[]) => void;
  onInspectSlab: (slab: GradedSlab, sortedSlabs: GradedSlab[]) => void;
  onGoToGrading: () => void;
  onGoToShop?: (setId?: string) => void;
  onSellAllDuplicates: (setId: string) => void;
}

type BaseFilterMode = 'all' | 'owned' | 'missing' | 'holo' | 'dupes';
type CelebrationFilterMode = 'all' | 'main_secret' | 'pikachu' | 'classic' | 'rgb' | 'owned' | 'dupes';
type GradedSubTabId = 'vault' | 'base1' | 'base2' | 'base3' | 'base4' | 'base5' | '30c';
type VaultFilterMode = 'all' | 'nonhits' | 'base1' | 'base2' | 'base3' | 'base4' | 'base5' | '30c';
type GradedHitFilterMode = 'all' | 'qualified' | 'tens' | 'needed';

const CARDS_PER_PAGE = 9;

export const BinderView: React.FC<BinderViewProps> = ({
  sets,
  initialSetId,
  collection,
  gradedSlabs,
  cardsById,
  moneyMultiplier = 1,
  unlockedSetIds,
  onSelectCard,
  onInspectSlab,
  onGoToGrading,
  onGoToShop,
  onSellAllDuplicates,
}) => {
  const [activeCategory, setActiveCategory] = useState<VaultCategoryId>(
    (initialSetId as VaultCategoryId) ?? 'base1'
  );
  const [baseFilter, setBaseFilter] = useState<BaseFilterMode>('all');
  const [c30Filter, setC30Filter] = useState<CelebrationFilterMode>('all');
  const [gradedSubTab, setGradedSubTab] = useState<GradedSubTabId>('vault');
  const [vaultFilter, setVaultFilter] = useState<VaultFilterMode>('all');
  const [gradedHitFilter, setGradedHitFilter] = useState<GradedHitFilterMode>('all');
  const [gradedSearch, setGradedSearch] = useState('');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'pages' | 'scroll'>('pages');
  const [page, setPage] = useState(0);

  const gradedStatuses = useMemo(
    () => getGradedBinderStatus(gradedSlabs),
    [gradedSlabs]
  );

  const slabsByCardId = useMemo(() => {
    const grouped: Record<string, GradedSlab[]> = {};
    for (const slab of gradedSlabs) {
      if (!grouped[slab.cardId]) grouped[slab.cardId] = [];
      grouped[slab.cardId].push(slab);
    }
    for (const list of Object.values(grouped)) {
      list.sort(
        (a, b) =>
          b.grade - a.grade ||
          b.gradedValue - a.gradedValue ||
          b.gradedAt - a.gradedAt
      );
    }
    return grouped;
  }, [gradedSlabs]);

  const sortedVaultSlabs = useMemo(() => {
    return [...gradedSlabs]
      .filter((slab) => {
        const card = cardsById[slab.cardId];
        if (!card) return false;
        if (vaultFilter === 'nonhits') return !isGradedHitCard(card);
        if (
          vaultFilter === 'base1' ||
          vaultFilter === 'base2' ||
          vaultFilter === 'base3' ||
          vaultFilter === 'base4' ||
          vaultFilter === 'base5' ||
          vaultFilter === '30c'
        ) {
          return slab.setId === vaultFilter;
        }
        return true;
      })
      .sort(
        (a, b) =>
          b.gradedValue - a.gradedValue ||
          b.grade - a.grade ||
          b.gradedAt - a.gradedAt
      );
  }, [cardsById, gradedSlabs, vaultFilter]);

  const nonHitSlabsCount = useMemo(
    () =>
      gradedSlabs.filter((slab) => {
        const card = cardsById[slab.cardId];
        return card ? !isGradedHitCard(card) : false;
      }).length,
    [cardsById, gradedSlabs]
  );

  const activeSet = sets.find((s) => s.id === activeCategory) ?? sets[0];
  const selectedCategoryObj =
    VAULT_CATEGORIES.find((c) => c.id === activeCategory) ?? VAULT_CATEGORIES[1];

  const slabCardIds = useMemo(
    () => new Set(gradedSlabs.map((s) => s.cardId)),
    [gradedSlabs]
  );

  const uniqueOwned = useMemo(
    () => activeSet.cards.filter((c) => (collection[c.id] ?? 0) > 0).length,
    [activeSet, collection]
  );

  const isActiveSetCompleted = useMemo(
    () =>
      activeSet.cards.every(
        (c) => (collection[c.id] ?? 0) > 0 || slabCardIds.has(c.id)
      ),
    [activeSet, collection, slabCardIds]
  );

  const setBinderValue = useMemo(
    () =>
      applyMoneyBoost(
        activeSet.cards.reduce(
          (sum, c) => sum + c.sellValue * (collection[c.id] ?? 0),
          0
        ),
        moneyMultiplier
      ),
    [activeSet, collection, moneyMultiplier]
  );

  const setDuplicateInfo = useMemo(() => {
    return getDuplicateSellInfo(collection, activeSet.cards);
  }, [activeSet.cards, collection]);

  const filteredCards = useMemo(() => {
    const q = search.trim().toLowerCase();
    return activeSet.cards.filter((card) => {
      const qty = collection[card.id] ?? 0;

      if (activeSet.id === '30c') {
        if (c30Filter === 'main_secret' && card.subset !== 'main' && card.subset !== 'secret') {
          return false;
        }
        if (c30Filter === 'pikachu' && card.subset !== 'pikachu') return false;
        if (c30Filter === 'classic' && card.subset !== 'classic') return false;
        if (c30Filter === 'rgb' && card.subset !== 'rgb') return false;
        if (c30Filter === 'owned' && qty === 0) return false;
        if (c30Filter === 'dupes' && qty <= 1) return false;
      } else {
        if (baseFilter === 'owned' && qty === 0) return false;
        if (baseFilter === 'missing' && qty > 0) return false;
        if (
          baseFilter === 'holo' &&
          card.rarity !== 'Rare Holo' &&
          card.rarity !== 'Secret Rare'
        ) {
          return false;
        }
        if (baseFilter === 'dupes' && qty <= 1) return false;
      }

      if (q) {
        const matchesName = card.name.toLowerCase().includes(q);
        const matchesNum =
          String(card.number) === q ||
          `#${card.number}` === q ||
          (card.displayNumber?.toLowerCase().includes(q) ?? false);
        const matchesSubtitle = card.subtitle?.toLowerCase().includes(q) ?? false;
        if (!matchesName && !matchesNum && !matchesSubtitle) return false;
      }
      return true;
    });
  }, [activeSet.cards, activeSet.id, baseFilter, c30Filter, collection, search]);

  const ownedFilteredCards = useMemo(
    () => filteredCards.filter((c) => (collection[c.id] ?? 0) > 0),
    [filteredCards, collection]
  );

  const totalPages = Math.max(1, Math.ceil(filteredCards.length / CARDS_PER_PAGE));
  const safePage = Math.min(page, totalPages - 1);

  const isRgbVault = activeSet.id === '30c' && c30Filter === 'rgb';

  const displayedCards =
    viewMode === 'pages' && !isRgbVault
      ? filteredCards.slice(
          safePage * CARDS_PER_PAGE,
          (safePage + 1) * CARDS_PER_PAGE
        )
      : filteredCards;

  const progressPct = Math.round((uniqueOwned / activeSet.totalCards) * 100);

  const getCardRingClass = (card: Card, isOwned: boolean): string => {
    if (!isOwned) return '';
    if (card.rarity === 'RGB Rare') {
      if (card.rgbChannel === 'R') {
        return 'ring-2 ring-red-500 shadow-lg shadow-red-500/40';
      }
      if (card.rgbChannel === 'G') {
        return 'ring-2 ring-emerald-400 shadow-lg shadow-emerald-500/40';
      }
      return 'ring-2 ring-blue-500 shadow-lg shadow-blue-500/40';
    }
    if (card.rarity === 'Secret Rare') {
      return 'ring-2 ring-fuchsia-400/90 shadow-lg shadow-fuchsia-500/35';
    }
    if (card.rarity === 'Classic Collection') {
      return 'ring-2 ring-amber-400/90 shadow-lg shadow-amber-500/20';
    }
    if (card.rarity === 'Futuristic Rare' || card.rarity === 'Special Illustration Rare') {
      return 'ring-2 ring-fuchsia-400/80 shadow-lg shadow-fuchsia-500/20';
    }
    if (card.rarity === 'Rare Holo') {
      return 'ring-2 ring-amber-400/70 shadow-lg shadow-amber-500/15';
    }
    return 'ring-1 ring-slate-700/80';
  };

  const getRgbSilhouetteStyle = (card: Card): string => {
    if (card.rgbChannel === 'R') {
      return 'border-red-500/50 bg-red-950/25 shadow-[0_0_20px_rgba(239,68,68,0.18)]';
    }
    if (card.rgbChannel === 'G') {
      return 'border-emerald-400/50 bg-emerald-950/25 shadow-[0_0_20px_rgba(16,185,129,0.18)]';
    }
    if (card.rgbChannel === 'B') {
      return 'border-blue-500/50 bg-blue-950/25 shadow-[0_0_20px_rgba(59,130,246,0.18)]';
    }
    return 'border-slate-700/80 bg-slate-900/45';
  };

  return (
    <div className="mx-auto max-w-4xl space-y-4 px-4 pb-28 pt-4">
      {/* Top-Level Horizontally Scrollable Set Binder Tabs */}
      <CategorySelector
        activeCategory={activeCategory}
        collection={collection}
        gradedCount={gradedSlabs.length}
        unlockedSetIds={unlockedSetIds}
        onSelect={(id) => {
          setActiveCategory(id);
          setPage(0);
          setSearch('');
        }}
      />

      {!selectedCategoryObj.available ? (
        <CategoryComingSoon category={selectedCategoryObj} context="binder" />
      ) : activeCategory === 'graded' ? (
        <div className="space-y-4">
          {/* Graded Sub-Tabs: Vault + Set Hit Binders */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              id="graded-subtab-vault"
              type="button"
              onClick={() => {
                setGradedSubTab('vault');
                setGradedSearch('');
              }}
              className={`flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-extrabold transition active:scale-95 ${
                gradedSubTab === 'vault'
                  ? 'border-sky-400 bg-sky-400 text-slate-950 shadow'
                  : 'border-slate-800 bg-slate-900/90 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Vault</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-black tabular-nums ${
                  gradedSubTab === 'vault'
                    ? 'bg-slate-950/15 text-slate-950'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {gradedSlabs.length}
              </span>
            </button>

            {gradedStatuses.map((status) => {
              const isSelected = gradedSubTab === status.setId;
              const Icon =
                status.setId === 'base1'
                  ? Flame
                  : status.setId === 'base2'
                    ? Leaf
                    : status.setId === 'base3'
                      ? Skull
                      : status.setId === 'base4'
                        ? Layers
                        : status.setId === 'base5'
                          ? Flame
                          : Sparkles;
              return (
                <button
                  key={status.setId}
                  id={`graded-subtab-${status.setId}`}
                  type="button"
                  onClick={() => {
                    setGradedSubTab(status.setId as GradedSubTabId);
                    setGradedHitFilter('all');
                    setGradedSearch('');
                  }}
                  className={`flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-extrabold transition active:scale-95 ${
                    isSelected
                      ? 'border-amber-400 bg-amber-400 text-slate-950 shadow'
                      : status.isAllEightPlus
                        ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200 hover:bg-emerald-900/40'
                        : 'border-slate-800 bg-slate-900/90 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{status.shortName} Hits</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-black tabular-nums ${
                      isSelected
                        ? 'bg-slate-950/15 text-slate-950'
                        : status.isAllEightPlus
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {status.qualifiedCount}/{status.totalHits}
                  </span>
                </button>
              );
            })}
          </div>

          {gradedSubTab === 'vault' ? (
            <>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 shadow-lg">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="flex items-center gap-2 font-display text-lg font-black text-white">
                      <ShieldCheck className="h-5 w-5 text-amber-400" />
                      Graded Slab Vault
                    </h2>
                    <p className="text-xs text-slate-400">
                      {gradedSlabs.length} {gradedSlabs.length === 1 ? 'slab' : 'slabs'} (all hits &amp; non-hits) • Vault Value:{' '}
                      <span className="font-bold text-emerald-300">
                        ${getSlabsTotalValue(gradedSlabs).toLocaleString()}
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onGoToGrading}
                    className="rounded-xl bg-amber-400 px-3.5 py-2 font-display text-xs font-black text-slate-950 shadow transition hover:bg-amber-300 active:scale-95"
                  >
                    Open Grading Lab
                  </button>
                </div>

                {/* Vault Filter Chips */}
                {gradedSlabs.length > 0 && (
                  <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-0.5">
                    {(
                      [
                        ['all', `All Slabs (${gradedSlabs.length})`],
                        ['nonhits', `Vault Non-Hits (${nonHitSlabsCount})`],
                        ['base1', 'Base Set'],
                        ['base2', 'Jungle'],
                        ['base3', 'Fossil'],
                        ['base4', 'Base Set 2'],
                        ['base5', 'Team Rocket'],
                        ['30c', '30th Celebration'],
                      ] as Array<[VaultFilterMode, string]>
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        id={`vault-filter-${id}`}
                        type="button"
                        onClick={() => setVaultFilter(id)}
                        className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold transition ${
                          vaultFilter === id
                            ? 'bg-sky-500 text-slate-950'
                            : 'border border-slate-800 bg-slate-950/70 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {gradedSlabs.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-800 bg-slate-900/50 px-6 py-14 text-center">
                  <ShieldCheck className="h-10 w-10 text-slate-600" />
                  <h3 className="mt-3 font-display text-base font-extrabold text-white">
                    No Graded Slabs Yet
                  </h3>
                  <p className="mt-1 max-w-xs text-xs text-slate-400">
                    Submit cards in the Grading Lab to encase them in PSA-style slabs and unlock Graded Hit Binder money boosts!
                  </p>
                  <button
                    type="button"
                    onClick={onGoToGrading}
                    className="mt-4 rounded-xl bg-amber-400 px-4 py-2 font-display text-xs font-black uppercase text-slate-950 shadow"
                  >
                    Submit Cards to Grade
                  </button>
                </div>
              ) : sortedVaultSlabs.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-800 bg-slate-900/40 px-6 py-12 text-center">
                  <p className="font-display text-sm font-bold text-slate-400">
                    No graded slabs match this Vault filter.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {sortedVaultSlabs.map((slab) => {
                    const card = cardsById[slab.cardId];
                    if (!card) return null;
                    return (
                      <button
                        key={slab.slabId}
                        type="button"
                        onClick={() => onInspectSlab(slab, sortedVaultSlabs)}
                        className="flex flex-col text-left transition hover:scale-[1.02] active:scale-95"
                      >
                        <GradedSlabCard slab={slab} card={card} compact interactiveHolo />
                        <div className="mt-1.5 flex items-center justify-between px-1 text-xs">
                          <span className="font-display font-black text-emerald-400">
                            ${slab.gradedValue.toLocaleString()}
                          </span>
                          <span className="text-[10px] font-semibold text-slate-400">
                            Tap to inspect
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            (() => {
              const status =
                gradedStatuses.find((s) => s.setId === gradedSubTab) ?? gradedStatuses[0];
              const pct =
                status.totalHits > 0
                  ? Math.round((status.qualifiedCount / status.totalHits) * 100)
                  : 0;
              const q = gradedSearch.trim().toLowerCase();

              const filteredHitCards = status.hitCards.filter((card) => {
                const cardSlabs = slabsByCardId[card.id] ?? [];
                const best = cardSlabs[0];
                const bestGrade = best?.grade ?? 0;

                if (gradedHitFilter === 'qualified' && bestGrade < 8) return false;
                if (gradedHitFilter === 'tens' && bestGrade !== 10) return false;
                if (gradedHitFilter === 'needed' && bestGrade >= 8) return false;

                if (q) {
                  const matchesName = card.name.toLowerCase().includes(q);
                  const matchesNum =
                    String(card.number) === q ||
                    `#${card.number}` === q ||
                    (card.displayNumber?.toLowerCase().includes(q) ?? false);
                  const matchesRarity = card.rarity.toLowerCase().includes(q);
                  if (!matchesName && !matchesNum && !matchesRarity) return false;
                }
                return true;
              });

              const inspectableSubsetSlabs = filteredHitCards
                .map((c) => slabsByCardId[c.id]?.[0])
                .filter((s): s is GradedSlab => Boolean(s));

              const extraBonusSlabs = status.extraBonusCards
                .map((c) => slabsByCardId[c.id]?.[0])
                .filter((s): s is GradedSlab => Boolean(s));

              return (
                <>
                  {/* Set Hit Binder Progress & Cash Boost Header */}
                  <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 shadow-lg">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h2 className="flex items-center gap-2 font-display text-lg font-black text-white">
                          <Award className="h-5 w-5 text-amber-400" />
                          {status.shortName} Graded Hit Binder
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {status.setId === '30c'
                            ? '58 Required Hits (IR, SIR & Classic Collection) • 3 RGB Mews optional extras (+5% each at Grade 10)'
                            : `${status.totalHits} Holo Rares — all other graded cards go in Vault`}
                        </p>
                      </div>

                      <div
                        id={`graded-hit-boost-badge-${status.setId}`}
                        className={`rounded-xl px-3 py-1.5 font-display text-xs font-black ${
                          status.isAllEightPlus
                            ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/50'
                            : status.rgbBonusPct > 0
                              ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/40'
                              : 'bg-amber-400/10 text-amber-300 ring-1 ring-amber-400/30'
                        }`}
                      >
                        {status.isAllEightPlus
                          ? `+${status.activeBonusPct}% Cash Boost Active!`
                          : status.rgbBonusPct > 0
                            ? `+${status.rgbBonusPct}% RGB Bonus Active • Set 8+: +${status.baseBonusPct}%`
                            : `Complete 8+: +${status.baseBonusPct}% (Up to +${status.maxPossibleBonusPct}%)`}
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          status.isAllEightPlus
                            ? 'bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-300'
                            : 'bg-gradient-to-r from-amber-400 via-yellow-400 to-sky-400'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-slate-950/80 px-2 py-1 font-bold text-slate-200">
                          8+ Qualified:{' '}
                          <strong className="text-emerald-300">
                            {status.qualifiedCount}/{status.totalHits}
                          </strong>
                        </span>
                        <span className="rounded-lg bg-slate-950/80 px-2 py-1 font-bold text-slate-200">
                          Grade 10s:{' '}
                          <strong className="text-amber-300">
                            {status.tenCount} (+{status.tenBonusPct}%)
                          </strong>
                        </span>
                        {status.setId === '30c' && (
                          <span className="rounded-lg bg-slate-950/80 px-2 py-1 font-bold text-slate-200">
                            RGB Mew 10s (Extra):{' '}
                            <strong className="text-rose-300">
                              {status.rgbTenCount}/{status.extraBonusCards.length} (+{status.rgbBonusPct}%)
                            </strong>
                          </span>
                        )}
                      </div>

                      {!status.isAllEightPlus && status.tenCount > 0 && (
                        <span className="text-[11px] font-semibold text-amber-300">
                          +{status.baseBonusPct + status.tenBonusPct}% set bonus ready once all {status.totalHits} reach 8+
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Optional RGB Mew Bonus Extras (Not required for 30th set completion) */}
                  {status.extraBonusCards.length > 0 && (
                    <div
                      id="graded-rgb-extras-section"
                      className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/95 via-slate-900/80 to-slate-950 p-3.5 shadow-lg"
                    >
                      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="flex items-center gap-1.5 font-display text-sm font-black text-white">
                            <Sparkles className="h-4 w-4 text-rose-400" />
                            Optional RGB Mew Extras
                          </h3>
                          <p className="text-[11px] text-slate-400">
                            Not required to complete the {status.totalHits}-card set — each RGB Mew Grade 10 adds +{RGB_MEW_GRADE_TEN_BONUS_PCT}% cash boost!
                          </p>
                        </div>
                        <span className="rounded-full border border-rose-400/35 bg-rose-500/15 px-2.5 py-0.5 font-display text-[11px] font-black text-rose-200">
                          +{status.rgbBonusPct}% / +{status.extraBonusCards.length * RGB_MEW_GRADE_TEN_BONUS_PCT}%
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
                        {status.extraBonusCards.map((card) => {
                          const slabsForCard = slabsByCardId[card.id] ?? [];
                          const bestSlab = slabsForCard[0];
                          const rawOwnedQty = collection[card.id] ?? 0;

                          if (!bestSlab) {
                            return (
                              <div
                                key={card.id}
                                className={`relative flex aspect-[2.5/3.5] flex-col items-center justify-between rounded-2xl border border-dashed p-2 text-center ${getRgbSilhouetteStyle(card)}`}
                              >
                                <div className="w-full rounded-lg border border-white/15 bg-slate-950/75 px-1.5 py-1 text-[8px] font-black uppercase tracking-wider text-slate-300">
                                  EXTRA • {card.displayNumber ?? `#${card.number}`}
                                </div>
                                <div className="my-auto px-0.5">
                                  <p className="line-clamp-2 text-[10px] font-bold text-white">
                                    {card.name}
                                    {card.subtitle ? ` (${card.subtitle})` : ''}
                                  </p>
                                  <span className="mt-1 inline-block rounded bg-white/10 px-1.5 py-0.5 text-[8px] font-bold text-amber-200">
                                    +{RGB_MEW_GRADE_TEN_BONUS_PCT}% at 10
                                  </span>
                                </div>
                                {rawOwnedQty > 0 ? (
                                  <button
                                    type="button"
                                    onClick={onGoToGrading}
                                    className="w-full rounded-lg bg-amber-400/20 px-1.5 py-1 text-[8px] font-black text-amber-200 ring-1 ring-amber-400/50 transition hover:bg-amber-400/30"
                                  >
                                    Raw x{rawOwnedQty} • Grade!
                                  </button>
                                ) : (
                                  <span className="text-[8px] font-semibold text-slate-400">
                                    Optional Extra
                                  </span>
                                )}
                              </div>
                            );
                          }

                          const isTen = bestSlab.grade === 10;
                          return (
                            <button
                              key={card.id}
                              type="button"
                              onClick={() => onInspectSlab(bestSlab, extraBonusSlabs)}
                              className="group relative flex flex-col text-left transition hover:scale-[1.02] active:scale-95"
                            >
                              <div className="relative w-full">
                                <GradedSlabCard
                                  slab={bestSlab}
                                  card={card}
                                  compact
                                  interactiveHolo
                                />
                                {slabsForCard.length > 1 && (
                                  <span className="absolute -right-1 -top-1 z-20 rounded-full bg-slate-950 px-1.5 py-0.5 font-display text-[9px] font-black text-amber-300 ring-1 ring-amber-400/60 shadow">
                                    x{slabsForCard.length}
                                  </span>
                                )}
                              </div>
                              <div className="mt-1 flex items-center justify-between gap-1 px-0.5">
                                {isTen ? (
                                  <span className="inline-flex items-center gap-0.5 rounded bg-gradient-to-r from-red-500/30 via-emerald-500/30 to-blue-500/30 px-1.5 py-0.5 font-display text-[9px] font-black text-amber-200 ring-1 ring-amber-300/60">
                                    10 • +{RGB_MEW_GRADE_TEN_BONUS_PCT}%
                                  </span>
                                ) : (
                                  <span className="rounded bg-slate-800 px-1.5 py-0.5 font-display text-[9px] font-bold text-slate-300">
                                    Need 10 (+{RGB_MEW_GRADE_TEN_BONUS_PCT}%)
                                  </span>
                                )}
                                <span className="font-display text-[10px] font-black text-emerald-400 tabular-nums">
                                  ${bestSlab.gradedValue.toLocaleString()}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Search + Hit Status Filters */}
                  <div className="space-y-2.5">
                    <div className="relative">
                      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                      <input
                        type="text"
                        value={gradedSearch}
                        onChange={(e) => setGradedSearch(e.target.value)}
                        placeholder={`Search ${status.shortName} hits (name, #, rarity)...`}
                        className="w-full rounded-xl border border-slate-800 bg-slate-900/90 py-2.5 pl-9 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-amber-400/60 focus:outline-none"
                      />
                    </div>

                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                      {(
                        [
                          ['all', `All Hits (${status.totalHits})`],
                          ['qualified', `Grade 8+ (${status.qualifiedCount})`],
                          ['tens', `Grade 10s (${status.tenCount})`],
                          ['needed', `Missing / <8 (${status.totalHits - status.qualifiedCount})`],
                        ] as Array<[GradedHitFilterMode, string]>
                      ).map(([id, label]) => (
                        <button
                          key={id}
                          id={`graded-hit-filter-${id}`}
                          type="button"
                          onClick={() => setGradedHitFilter(id)}
                          className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold transition ${
                            gradedHitFilter === id
                              ? 'bg-amber-400 text-slate-950'
                              : 'border border-slate-800 bg-slate-900/80 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Hit Binder Grid */}
                  <div className="rounded-3xl border border-slate-800 bg-[#0e1526] p-3 shadow-inner sm:p-4">
                    {filteredHitCards.length === 0 ? (
                      <div className="py-12 text-center">
                        <p className="font-display text-sm font-bold text-slate-400">
                          No graded hit cards match your filter.
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
                        {filteredHitCards.map((card) => {
                          const slabsForCard = slabsByCardId[card.id] ?? [];
                          const bestSlab = slabsForCard[0];
                          const rawOwnedQty = collection[card.id] ?? 0;
                          const isRgb = card.rarity === 'RGB Rare';

                          if (!bestSlab) {
                            return (
                              <div
                                key={card.id}
                                className={`relative flex aspect-[2.5/3.5] flex-col items-center justify-between rounded-2xl border border-dashed p-2 text-center ${
                                  isRgb
                                    ? getRgbSilhouetteStyle(card)
                                    : 'border-slate-700/80 bg-slate-900/50'
                                }`}
                              >
                                <div className="w-full rounded-lg border border-slate-700/60 bg-slate-950/75 px-1.5 py-1 text-[8px] font-black uppercase tracking-wider text-slate-500">
                                  SLAB SLOT • {card.displayNumber ?? `#${card.number}`}
                                </div>

                                <div className="my-auto px-0.5">
                                  <p className="line-clamp-2 text-[10px] font-bold text-slate-300">
                                    {card.name}
                                    {card.subtitle ? ` (${card.subtitle})` : ''}
                                  </p>
                                  <span
                                    className={`mt-1 inline-block rounded px-1.5 py-0.5 text-[8px] font-bold ${
                                      isRgb
                                        ? 'bg-white/10 text-white'
                                        : 'bg-amber-500/10 text-amber-400/90'
                                    }`}
                                  >
                                    {card.rarity}
                                  </span>
                                </div>

                                {rawOwnedQty > 0 ? (
                                  <button
                                    type="button"
                                    onClick={onGoToGrading}
                                    className="w-full rounded-lg bg-amber-400/15 px-1.5 py-1 text-[8px] font-black text-amber-300 ring-1 ring-amber-400/40 transition hover:bg-amber-400/25"
                                  >
                                    Raw x{rawOwnedQty} • Grade!
                                  </button>
                                ) : (
                                  <span className="text-[8px] font-semibold text-slate-600">
                                    Need Grade 8+
                                  </span>
                                )}
                              </div>
                            );
                          }

                          const qualifies = bestSlab.grade >= 8;
                          const isTen = bestSlab.grade === 10;
                          const tenPct = isRgb ? RGB_MEW_GRADE_TEN_BONUS_PCT : 1;

                          return (
                            <button
                              key={card.id}
                              type="button"
                              onClick={() =>
                                onInspectSlab(bestSlab, inspectableSubsetSlabs)
                              }
                              className="group relative flex flex-col text-left transition hover:scale-[1.02] active:scale-95"
                            >
                              <div className="relative w-full">
                                <GradedSlabCard
                                  slab={bestSlab}
                                  card={card}
                                  compact
                                  interactiveHolo
                                />
                                {slabsForCard.length > 1 && (
                                  <span className="absolute -right-1 -top-1 z-20 rounded-full bg-slate-950 px-1.5 py-0.5 font-display text-[9px] font-black text-amber-300 ring-1 ring-amber-400/60 shadow">
                                    x{slabsForCard.length}
                                  </span>
                                )}
                              </div>

                              <div className="mt-1 flex items-center justify-between gap-1 px-0.5">
                                {isTen ? (
                                  <span
                                    className={`inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 font-display text-[9px] font-black ${
                                      isRgb
                                        ? 'bg-gradient-to-r from-red-500/30 via-emerald-500/30 to-blue-500/30 text-amber-200 ring-1 ring-amber-300/60'
                                        : 'bg-amber-400/20 text-amber-300'
                                    }`}
                                  >
                                    10 • +{tenPct}%
                                  </span>
                                ) : qualifies ? (
                                  <span className="inline-flex items-center gap-0.5 rounded bg-emerald-500/15 px-1.5 py-0.5 font-display text-[9px] font-black text-emerald-300">
                                    <CheckCircle2 className="h-2.5 w-2.5" />
                                    8+ OK
                                  </span>
                                ) : (
                                  <span className="rounded bg-rose-500/15 px-1.5 py-0.5 font-display text-[9px] font-black text-rose-300">
                                    Below 8
                                  </span>
                                )}

                                <span className="font-display text-[10px] font-black text-emerald-400 tabular-nums">
                                  ${bestSlab.gradedValue.toLocaleString()}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </>
              );
            })()
          )}
        </div>
      ) : !isSetUnlocked(activeSet, unlockedSetIds) ? (
        <div
          id={`binder-locked-${activeSet.id}`}
          className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-amber-500/40 bg-slate-900/75 px-6 py-14 text-center shadow-xl"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/40">
            <Lock className="h-7 w-7" />
          </div>
          <h3 className="mt-4 font-display text-xl font-black text-white">
            {activeSet.name} is Locked
          </h3>
          <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-slate-300">
            Unlock {activeSet.shortName} in the Booster Shop for{' '}
            <span className="font-bold text-amber-300">
              ${(activeSet.unlockCost ?? 0).toLocaleString()}
            </span>{' '}
            to start opening packs and filling its {activeSet.totalCards}-card binder.
          </p>
          {onGoToShop && (
            <button
              id="binder-go-unlock-shop-btn"
              type="button"
              onClick={() => onGoToShop(activeSet.id)}
              className="mt-5 flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 px-5 py-3 font-display text-xs font-black uppercase tracking-wide text-slate-950 shadow-lg shadow-amber-500/20 transition hover:brightness-105 active:scale-95"
            >
              <Lock className="h-3.5 w-3.5" />
              Unlock in Shop — ${(activeSet.unlockCost ?? 0).toLocaleString()}
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Binder Header & Progress */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-black text-white">
                  {activeSet.name}
                </h2>
                <p className="text-xs text-slate-400">
                  {uniqueOwned} / {activeSet.totalCards} Collected ({progressPct}%) • Binder Value:{' '}
                  <span className="font-bold text-emerald-300">
                    ${setBinderValue.toLocaleString()}
                  </span>
                </p>
              </div>

              {setDuplicateInfo.count > 0 && (
                <button
                  id="binder-sell-dupes-btn"
                  type="button"
                  onClick={() => onSellAllDuplicates(activeSet.id)}
                  className="flex items-center gap-1 rounded-xl bg-emerald-500 px-3.5 py-2 font-display text-xs font-black text-slate-950 shadow transition hover:bg-emerald-400 active:scale-95"
                >
                  <DollarSign className="h-3.5 w-3.5" />
                  Sell {setDuplicateInfo.count} {activeSet.shortName} Dupes (+$
                  {applyMoneyBoost(setDuplicateInfo.value, moneyMultiplier).toLocaleString()})
                </button>
              )}
            </div>

            {/* Progress Bar */}
            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-400 transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Set Completion Money Boost Reward Callout */}
            <div className="mt-2.5 flex items-center justify-between text-[11px]">
              {isActiveSetCompleted ? (
                <span className="inline-flex items-center gap-1 font-bold text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  Set Complete! +{getSetCompletionBonusPct(activeSet.id)}% Money Boost Active
                </span>
              ) : (
                <span className="text-slate-400">
                  Completion Reward:{' '}
                  <strong className="text-amber-300">
                    +{getSetCompletionBonusPct(activeSet.id)}% Money Boost
                  </strong>
                </span>
              )}
              {moneyMultiplier > 1 && (
                <span className="rounded-full bg-amber-400/15 px-2 py-0.5 font-display text-[10px] font-black text-amber-300">
                  Total Boost: +{Math.round((moneyMultiplier - 1) * 100)}%
                </span>
              )}
            </div>
          </div>

          {/* Search, Filter & View Toggle */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(0);
                  }}
                  placeholder={
                    activeSet.id === '30c'
                      ? 'Search name, # (e.g. Lugia, Mew, 152, R/RGB)...'
                      : 'Search name or # (e.g. Charizard, 4)...'
                  }
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/90 py-2.5 pl-9 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-amber-400/60 focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => setViewMode((m) => (m === 'pages' ? 'scroll' : 'pages'))}
                className="flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-2.5 text-xs font-bold text-slate-300 hover:bg-slate-800"
                title="Toggle Binder Pages vs Full Grid"
              >
                {viewMode === 'pages' ? (
                  <>
                    <Layers className="h-4 w-4 text-amber-400" />
                    <span className="hidden sm:inline">Pages</span>
                  </>
                ) : (
                  <>
                    <Grid3X3 className="h-4 w-4 text-sky-400" />
                    <span className="hidden sm:inline">All</span>
                  </>
                )}
              </button>
            </div>

            {/* Set-Specific Filter Chips */}
            {activeSet.id === '30c' ? (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {(
                  [
                    ['all', `All (${activeSet.totalCards})`],
                    ['main_secret', 'Main & Secret (128)'],
                    ['pikachu', '30 Pikachu (30)'],
                    ['classic', 'Classic Collection (30)'],
                    ['rgb', 'RGB Mew Vault (3)'],
                    ['owned', `Owned (${uniqueOwned})`],
                    ['dupes', `Duplicates (${setDuplicateInfo.count})`],
                  ] as Array<[CelebrationFilterMode, string]>
                ).map(([id, label]) => (
                  <button
                    key={id}
                    id={`c30-filter-${id}`}
                    type="button"
                    onClick={() => {
                      setC30Filter(id);
                      setPage(0);
                    }}
                    className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold transition ${
                      c30Filter === id
                        ? id === 'rgb'
                          ? 'bg-gradient-to-r from-red-500 via-emerald-400 to-blue-500 text-slate-950'
                          : 'bg-sky-500 text-slate-950'
                        : 'border border-slate-800 bg-slate-900/80 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {(
                  [
                    ['all', `All (${activeSet.totalCards})`],
                    ['owned', `Owned (${uniqueOwned})`],
                    ['missing', `Missing (${activeSet.totalCards - uniqueOwned})`],
                    ['holo', 'Holo Rares'],
                    ['dupes', `Duplicates (${setDuplicateInfo.count})`],
                  ] as Array<[BaseFilterMode, string]>
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setBaseFilter(id);
                      setPage(0);
                    }}
                    className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold transition ${
                      baseFilter === id
                        ? 'bg-sky-500 text-slate-950'
                        : 'border border-slate-800 bg-slate-900/80 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RGB Mew Vault Trophy Header */}
          {isRgbVault && (
            <div className="rounded-2xl border border-slate-700/80 bg-gradient-to-r from-red-950/40 via-emerald-950/40 to-blue-950/40 p-3.5 text-center">
              <div className="flex items-center justify-center gap-1.5 font-display text-sm font-black text-white">
                <Sparkles className="h-4 w-4 text-amber-400" />
                RGB Mew Trophy Vault
              </div>
              <p className="mt-0.5 text-[11px] text-slate-300">
                Ultra-rare hidden chase cards (0.05% per pack • $25,000 each)
              </p>
            </div>
          )}

          {/* Realistic Binder Sleeve Container */}
          <div className="rounded-3xl border border-slate-800 bg-[#0e1526] p-3 shadow-inner sm:p-4">
            {displayedCards.length === 0 ? (
              <div className="py-12 text-center">
                <p className="font-display text-sm font-bold text-slate-400">
                  No cards match your filter.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
                {displayedCards.map((card) => {
                  const qty = collection[card.id] ?? 0;
                  const isOwned = qty > 0;

                  if (!isOwned) {
                    const isRgb = card.rarity === 'RGB Rare';
                    const isClassic = card.rarity === 'Classic Collection';
                    const isSecret = card.rarity === 'Secret Rare';
                    return (
                      <div
                        key={card.id}
                        className={`relative flex aspect-[2.5/3.5] flex-col items-center justify-center rounded-xl border border-dashed p-2 text-center ${
                          isRgb
                            ? getRgbSilhouetteStyle(card)
                            : isSecret
                              ? 'border-fuchsia-400/50 bg-fuchsia-950/20 shadow-[0_0_16px_rgba(217,70,239,0.16)]'
                              : isClassic
                                ? 'border-amber-500/35 bg-amber-950/15'
                                : 'border-slate-700/80 bg-slate-900/45'
                        }`}
                      >
                        <span
                          className={`font-display text-[11px] font-black ${
                            isRgb
                              ? card.rgbChannel === 'R'
                                ? 'text-red-400'
                                : card.rgbChannel === 'G'
                                  ? 'text-emerald-400'
                                  : 'text-blue-400'
                              : isSecret
                                ? 'text-fuchsia-300'
                                : 'text-slate-600'
                          }`}
                        >
                          {card.displayNumber ?? `#${String(card.number).padStart(3, '0')}`}
                        </span>
                        <span className="mt-1 line-clamp-2 text-[10px] font-semibold text-slate-400">
                          {card.name}
                          {card.subtitle ? ` (${card.subtitle})` : ''}
                        </span>
                        <span
                          className={`mt-1.5 rounded px-1.5 py-0.5 text-[9px] font-bold ${
                            isRgb
                              ? 'bg-white/10 text-white'
                              : isSecret
                                ? 'bg-fuchsia-500/20 text-fuchsia-300'
                                : isClassic || card.rarity === 'Rare Holo'
                                  ? 'bg-amber-500/10 text-amber-500/80'
                                  : 'bg-slate-800/80 text-slate-500'
                          }`}
                        >
                          {card.rarity}
                        </span>
                      </div>
                    );
                  }

                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => onSelectCard(card, ownedFilteredCards)}
                      className={`group relative aspect-[2.5/3.5] w-full overflow-hidden rounded-xl transition hover:scale-[1.02] active:scale-95 ${getCardRingClass(
                        card,
                        isOwned
                      )}`}
                    >
                      <CardArtwork
                        card={card}
                        interactiveHolo
                        className="h-full w-full"
                      />

                      {card.rarity === 'Secret Rare' && (
                        <span className="absolute left-1.5 top-1.5 rounded-md bg-gradient-to-r from-fuchsia-500 via-amber-400 to-purple-500 px-1.5 py-0.5 font-display text-[9px] font-black uppercase tracking-wider text-slate-950 shadow">
                          SECRET
                        </span>
                      )}

                      {/* Quantity Badge */}
                      {qty > 1 && (
                        <span className="absolute right-1.5 top-1.5 rounded-md bg-slate-950/90 px-1.5 py-0.5 font-display text-[10px] font-black text-amber-400 ring-1 ring-amber-400/50 shadow">
                          x{qty}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Binder Page Pagination */}
            {viewMode === 'pages' && !isRgbVault && totalPages > 1 && (
              <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3">
                <button
                  type="button"
                  disabled={safePage === 0}
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  className="flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-bold text-slate-200 disabled:opacity-35 active:scale-95"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Prev
                </button>

                <span className="font-display text-xs font-bold text-slate-300">
                  Page {safePage + 1} / {totalPages}
                </span>

                <button
                  type="button"
                  disabled={safePage >= totalPages - 1}
                  onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                  className="flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-bold text-slate-200 disabled:opacity-35 active:scale-95"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
