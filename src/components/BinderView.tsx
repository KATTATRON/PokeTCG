import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, DollarSign, Search, Layers, Grid3X3 } from 'lucide-react';
import type { Card, SetConfig } from '../types/tcg';
import { CardArtwork } from './CardArtwork';
import { getDuplicateSellInfo } from '../engine/storage';
import {
  CategoryComingSoon,
  CategorySelector,
  VAULT_CATEGORIES,
} from './CategorySelector';
import type { VaultCategoryId } from './CategorySelector';

interface BinderViewProps {
  sets: SetConfig[];
  collection: Record<string, number>;
  onSelectCard: (card: Card) => void;
  onSellAllDuplicates: () => void;
}

type FilterMode = 'all' | 'owned' | 'missing' | 'holo' | 'dupes';

const CARDS_PER_PAGE = 9; // 3x3 realistic binder page

export const BinderView: React.FC<BinderViewProps> = ({
  sets,
  collection,
  onSelectCard,
  onSellAllDuplicates,
}) => {
  const [activeCategory, setActiveCategory] = useState<VaultCategoryId>('base1');
  const [filter, setFilter] = useState<FilterMode>('all');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'pages' | 'scroll'>('pages');
  const [page, setPage] = useState(0);

  const activeSet = sets.find((s) => s.id === activeCategory) ?? sets[0];
  const selectedCategoryObj =
    VAULT_CATEGORIES.find((c) => c.id === activeCategory) ?? VAULT_CATEGORIES[1];

  const uniqueOwned = useMemo(
    () => activeSet.cards.filter((c) => (collection[c.id] ?? 0) > 0).length,
    [activeSet, collection]
  );

  const setBinderValue = useMemo(
    () =>
      activeSet.cards.reduce(
        (sum, c) => sum + c.sellValue * (collection[c.id] ?? 0),
        0
      ),
    [activeSet, collection]
  );

  const dupeInfo = useMemo(() => getDuplicateSellInfo(collection), [collection]);

  const filteredCards = useMemo(() => {
    const q = search.trim().toLowerCase();
    return activeSet.cards.filter((card) => {
      const qty = collection[card.id] ?? 0;
      if (filter === 'owned' && qty === 0) return false;
      if (filter === 'missing' && qty > 0) return false;
      if (filter === 'holo' && card.rarity !== 'Rare Holo') return false;
      if (filter === 'dupes' && qty <= 1) return false;
      if (q) {
        const matchesName = card.name.toLowerCase().includes(q);
        const matchesNum = String(card.number) === q || `#${card.number}` === q;
        if (!matchesName && !matchesNum) return false;
      }
      return true;
    });
  }, [activeSet.cards, collection, filter, search]);

  const totalPages = Math.max(1, Math.ceil(filteredCards.length / CARDS_PER_PAGE));
  const safePage = Math.min(page, totalPages - 1);

  const displayedCards =
    viewMode === 'pages'
      ? filteredCards.slice(
          safePage * CARDS_PER_PAGE,
          (safePage + 1) * CARDS_PER_PAGE
        )
      : filteredCards;

  const progressPct = Math.round((uniqueOwned / activeSet.totalCards) * 100);

  const handleFilterChange = (next: FilterMode) => {
    setFilter(next);
    setPage(0);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-4 px-4 pb-28 pt-4">
      {/* Category Selector: Graded (first), Base Set, Jungle, Fossil */}
      <CategorySelector
        activeCategory={activeCategory}
        onSelect={(id) => {
          setActiveCategory(id);
          setPage(0);
        }}
      />

      {!selectedCategoryObj.available ? (
        <CategoryComingSoon category={selectedCategoryObj} context="binder" />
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

              {dupeInfo.count > 0 && (
                <button
                  id="binder-sell-dupes-btn"
                  type="button"
                  onClick={onSellAllDuplicates}
                  className="flex items-center gap-1 rounded-xl bg-emerald-500 px-3.5 py-2 font-display text-xs font-black text-slate-950 shadow transition hover:bg-emerald-400 active:scale-95"
                >
                  <DollarSign className="h-3.5 w-3.5" />
                  Sell {dupeInfo.count} Dupes (+${dupeInfo.value.toLocaleString()})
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
                  placeholder="Search name or # (e.g. Charizard, 4)..."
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

            {/* Filter Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {(
                [
                  ['all', 'All (102)'],
                  ['owned', `Owned (${uniqueOwned})`],
                  ['missing', `Missing (${activeSet.totalCards - uniqueOwned})`],
                  ['holo', 'Holo Rares'],
                  ['dupes', `Duplicates (${dupeInfo.count})`],
                ] as Array<[FilterMode, string]>
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleFilterChange(id)}
                  className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold transition ${
                    filter === id
                      ? 'bg-sky-500 text-slate-950'
                      : 'border border-slate-800 bg-slate-900/80 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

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
                  const isHolo = card.rarity === 'Rare Holo';

                  if (!isOwned) {
                    return (
                      <div
                        key={card.id}
                        className="relative flex aspect-[2.5/3.5] flex-col items-center justify-center rounded-xl border border-dashed border-slate-700/80 bg-slate-900/45 p-2 text-center"
                      >
                        <span className="font-display text-xs font-black text-slate-600">
                          #{String(card.number).padStart(3, '0')}
                        </span>
                        <span className="mt-1 line-clamp-2 text-[10px] font-semibold text-slate-500">
                          {card.name}
                        </span>
                        <span
                          className={`mt-1.5 rounded px-1.5 py-0.5 text-[9px] font-bold ${
                            isHolo
                              ? 'bg-amber-500/10 text-amber-500/70'
                              : 'bg-slate-800/80 text-slate-600'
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
                      onClick={() => onSelectCard(card)}
                      className={`group relative aspect-[2.5/3.5] w-full overflow-hidden rounded-xl transition hover:scale-[1.02] active:scale-95 ${
                        isHolo
                          ? 'ring-2 ring-amber-400/70 shadow-lg shadow-amber-500/15'
                          : 'ring-1 ring-slate-700/80'
                      }`}
                    >
                      <CardArtwork
                        card={card}
                        interactiveHolo={isHolo}
                        className="h-full w-full"
                      />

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
            {viewMode === 'pages' && totalPages > 1 && (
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
