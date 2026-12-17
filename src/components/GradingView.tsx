import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  DollarSign,
  Info,
  Layers,
  Minus,
  PackageCheck,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { Card, GameState, GradedSlab, GradingSubmission, SetConfig } from '../types/tcg';
import {
  GRADING_FEE_PER_CARD,
  MAX_GRADING_CARDS,
  TURNAROUND_TIERS,
  formatCountdown,
  getTurnaroundTier,
} from '../engine/grading';
import { getSlabsTotalValue } from '../engine/storage';
import { CardArtwork } from './CardArtwork';
import { GradedSlabCard } from './GradedSlabCard';

interface GradingViewProps {
  gameState: GameState;
  sets: SetConfig[];
  cardsById: Record<string, Card>;
  onSubmitForGrading: (selectedCounts: Record<string, number>) => void;
  onOpenReturnBox: (submission: GradingSubmission) => void;
  onInspectSlab: (slab: GradedSlab, sortedList: GradedSlab[]) => void;
  onGoToShop: () => void;
}

type GradingSubTab = 'submit' | 'orders' | 'slabs';
type SetFilter = 'all' | 'base1' | 'base2' | 'base3' | 'base4' | 'base5' | '30c';
type CardSort = 'value' | 'number' | 'qty';
type SlabFilter = 'all' | 'grade10' | 'psa1' | 'base1' | 'base2' | 'base3' | 'base4' | 'base5' | '30c';
type SlabSort = 'value' | 'grade' | 'newest';

export const GradingView: React.FC<GradingViewProps> = ({
  gameState,
  cardsById,
  onSubmitForGrading,
  onOpenReturnBox,
  onInspectSlab,
  onGoToShop,
}) => {
  const [subTab, setSubTab] = useState<GradingSubTab>(() =>
    gameState.gradingSubmissions.length > 0 ? 'orders' : 'submit'
  );
  const [now, setNow] = useState<number>(() => Date.now());
  const [showRatesInfo, setShowRatesInfo] = useState(false);

  // Submit Cards state
  const [selectedCounts, setSelectedCounts] = useState<Record<string, number>>({});
  const [setFilter, setSetFilter] = useState<SetFilter>('all');
  const [cardSort, setCardSort] = useState<CardSort>('value');
  const [search, setSearch] = useState('');

  // My Slabs state
  const [slabFilter, setSlabFilter] = useState<SlabFilter>('all');
  const [slabSort, setSlabSort] = useState<SlabSort>('value');

  // Tick every second for accurate real-time countdowns; also re-sync immediately on visibility return
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const timer = window.setInterval(tick, 1000);
    const onVis = () => {
      if (document.visibilityState === 'visible') {
        tick();
      }
    };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('focus', tick);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('focus', tick);
    };
  }, []);

  const readySubmissions = useMemo(
    () => gameState.gradingSubmissions.filter((s) => now >= s.completesAt),
    [gameState.gradingSubmissions, now]
  );

  // Build list of owned ungraded cards eligible for grading
  const ownedCards = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list: Array<{ card: Card; qty: number }> = [];

    for (const [cardId, qty] of Object.entries(gameState.collection)) {
      if (qty <= 0) continue;
      const card = cardsById[cardId];
      if (!card) continue;
      if (setFilter !== 'all' && card.setId !== setFilter) continue;
      if (q) {
        const matchName = card.name.toLowerCase().includes(q);
        const matchSub = card.subtitle?.toLowerCase().includes(q) ?? false;
        const matchNum =
          String(card.number).includes(q) ||
          (card.displayNumber?.toLowerCase().includes(q) ?? false);
        if (!matchName && !matchSub && !matchNum) continue;
      }
      list.push({ card, qty });
    }

    list.sort((a, b) => {
      if (cardSort === 'value') {
        return b.card.sellValue - a.card.sellValue || a.card.number - b.card.number;
      }
      if (cardSort === 'qty') {
        return b.qty - a.qty || b.card.sellValue - a.card.sellValue;
      }
      return a.card.setId.localeCompare(b.card.setId) || a.card.number - b.card.number;
    });

    return list;
  }, [gameState.collection, cardsById, setFilter, search, cardSort]);

  // Selection totals
  const totalSelected = useMemo(
    () => Object.values(selectedCounts).reduce((sum, n) => sum + n, 0),
    [selectedCounts]
  );
  const totalFee = totalSelected * GRADING_FEE_PER_CARD;
  const activeTier = totalSelected > 0 ? getTurnaroundTier(totalSelected) : null;
  const canAfford = gameState.coins >= totalFee;

  const adjustCardSelection = (cardId: string, delta: number) => {
    const ownedQty = gameState.collection[cardId] ?? 0;
    if (ownedQty <= 0) return;

    setSelectedCounts((prev) => {
      const current = prev[cardId] ?? 0;
      const prevTotal = Object.values(prev).reduce((sum, n) => sum + n, 0);

      if (delta > 0) {
        if (current >= ownedQty) return prev;
        if (prevTotal >= MAX_GRADING_CARDS) return prev;
        const addable = Math.min(delta, ownedQty - current, MAX_GRADING_CARDS - prevTotal);
        if (addable <= 0) return prev;
        return { ...prev, [cardId]: current + addable };
      } else {
        const nextVal = Math.max(0, current + delta);
        if (nextVal === 0) {
          const copy = { ...prev };
          delete copy[cardId];
          return copy;
        }
        return { ...prev, [cardId]: nextVal };
      }
    });
  };

  const handleSubmitOrder = () => {
    if (totalSelected <= 0 || totalSelected > MAX_GRADING_CARDS || !canAfford) return;
    onSubmitForGrading(selectedCounts);
    setSelectedCounts({});
    setSubTab('orders');
  };

  // My Slabs filtered & sorted
  const filteredSlabs = useMemo(() => {
    const list = gameState.gradedSlabs.filter((slab) => {
      if (slabFilter === 'grade10') return slab.grade === 10;
      if (slabFilter === 'psa1') return slab.grade === 1;
      if (slabFilter === 'base1') return slab.setId === 'base1';
      if (slabFilter === 'base2') return slab.setId === 'base2';
      if (slabFilter === 'base3') return slab.setId === 'base3';
      if (slabFilter === 'base4') return slab.setId === 'base4';
      if (slabFilter === 'base5') return slab.setId === 'base5';
      if (slabFilter === '30c') return slab.setId === '30c';
      return true;
    });

    list.sort((a, b) => {
      if (slabSort === 'value') {
        return b.gradedValue - a.gradedValue || b.grade - a.grade;
      }
      if (slabSort === 'grade') {
        return b.grade - a.grade || b.gradedValue - a.gradedValue;
      }
      return b.gradedAt - a.gradedAt;
    });

    return list;
  }, [gameState.gradedSlabs, slabFilter, slabSort]);

  const slabsTotalValue = useMemo(
    () => getSlabsTotalValue(gameState.gradedSlabs),
    [gameState.gradedSlabs]
  );
  const gemMintCount = useMemo(
    () => gameState.gradedSlabs.filter((s) => s.grade === 10).length,
    [gameState.gradedSlabs]
  );

  return (
    <div className="mx-auto max-w-4xl space-y-4 px-4 pb-32 pt-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-xl font-extrabold text-white flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-amber-400" />
            Card Grading Lab
          </h2>
          <p className="text-xs text-slate-400">
            Submit raw cards for PSA-style slabs &amp; up to 5x value multipliers
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowRatesInfo((v) => !v)}
          className={`flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold transition active:scale-95 ${
            showRatesInfo
              ? 'border-amber-400/60 bg-amber-400/15 text-amber-300'
              : 'border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Info className="h-3.5 w-3.5" />
          {showRatesInfo ? 'Hide Odds' : 'Odds & Timers'}
        </button>
      </div>

      {/* Collapsible Odds & Turnaround Tiers Panel */}
      {showRatesInfo && (
        <div className="grid gap-3 rounded-2xl border border-slate-800 bg-slate-900/95 p-4 sm:grid-cols-2">
          <div>
            <h3 className="font-display text-xs font-black uppercase tracking-wider text-amber-300">
              Real-Time Turnaround Tiers (${GRADING_FEE_PER_CARD}/card)
            </h3>
            <div className="mt-2 space-y-1.5 text-xs">
              {TURNAROUND_TIERS.map((tier) => (
                <div
                  key={tier.label}
                  className="flex items-center justify-between rounded-lg bg-slate-950/60 px-2.5 py-1.5"
                >
                  <span className="text-slate-300">{tier.label}</span>
                  <span className="font-display font-bold text-sky-300">
                    {tier.shortDurationLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-xs font-black uppercase tracking-wider text-emerald-300">
              Grade Odds &amp; Value Multipliers
            </h3>
            <div className="mt-2 grid grid-cols-2 gap-1.5 text-[11px]">
              <div className="rounded-lg bg-slate-950/60 px-2.5 py-1.5 text-amber-300">
                <strong>Grade 10:</strong> 12% • <strong>5x</strong>
              </div>
              <div className="rounded-lg bg-slate-950/60 px-2.5 py-1.5 text-sky-300">
                <strong>Grade 9:</strong> 28% • <strong>3.5x</strong>
              </div>
              <div className="rounded-lg bg-slate-950/60 px-2.5 py-1.5 text-emerald-300">
                <strong>Grade 8:</strong> 30% • <strong>2x</strong>
              </div>
              <div className="rounded-lg bg-slate-950/60 px-2.5 py-1.5 text-slate-300">
                <strong>Grade 7:</strong> 18% • <strong>0.95x</strong>
              </div>
              <div className="rounded-lg bg-slate-950/60 px-2.5 py-1.5 text-slate-400">
                <strong>Grades 4–6:</strong> 10% • 0.6–0.8x
              </div>
              <div className="rounded-lg bg-slate-950/60 px-2.5 py-1.5 text-fuchsia-300">
                <strong>Grades 1–3:</strong> 2% • 0.4–0.5x
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Ready Return Alert Banner (visible on any sub-tab!) */}
      {readySubmissions.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-400/50 bg-gradient-to-r from-emerald-500/20 via-teal-500/15 to-amber-500/15 p-3.5 shadow-lg shadow-emerald-500/10">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-slate-950 shadow">
              <PackageCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-sm font-black text-white">
                {readySubmissions.length}{' '}
                {readySubmissions.length === 1 ? 'Grading Order Ready!' : 'Grading Orders Ready!'}
              </p>
              {(() => {
                const totalReadySlabs = readySubmissions.reduce(
                  (sum, s) => sum + s.cards.length,
                  0
                );
                return (
                  <p className="text-xs text-emerald-200/90">
                    {totalReadySlabs}{' '}
                    {totalReadySlabs === 1 ? 'slab is' : 'slabs are'} back and waiting to be revealed.
                  </p>
                );
              })()}
            </div>
          </div>

          <button
            id="banner-open-graded-return-btn"
            type="button"
            onClick={() => onOpenReturnBox(readySubmissions[0])}
            className="rounded-xl bg-emerald-400 px-4 py-2 font-display text-xs font-black uppercase tracking-wide text-slate-950 shadow transition hover:bg-emerald-300 active:scale-95"
          >
            Open Graded Return
          </button>
        </div>
      )}

      {/* Sub-Tabs */}
      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-800 bg-slate-900/90 p-1.5">
        <button
          id="grading-subtab-submit"
          type="button"
          onClick={() => setSubTab('submit')}
          className={`rounded-xl py-2 font-display text-xs font-extrabold transition ${
            subTab === 'submit'
              ? 'bg-amber-400 text-slate-950 shadow'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          Submit Cards
        </button>

        <button
          id="grading-subtab-orders"
          type="button"
          onClick={() => setSubTab('orders')}
          className={`relative flex items-center justify-center gap-1.5 rounded-xl py-2 font-display text-xs font-extrabold transition ${
            subTab === 'orders'
              ? 'bg-amber-400 text-slate-950 shadow'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          <span>Orders ({gameState.gradingSubmissions.length})</span>
          {readySubmissions.length > 0 && (
            <span className="h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-slate-900" />
          )}
        </button>

        <button
          id="grading-subtab-slabs"
          type="button"
          onClick={() => setSubTab('slabs')}
          className={`rounded-xl py-2 font-display text-xs font-extrabold transition ${
            subTab === 'slabs'
              ? 'bg-amber-400 text-slate-950 shadow'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          My Slabs ({gameState.gradedSlabs.length})
        </button>
      </div>

      {/* SUB-TAB 1: SUBMIT CARDS */}
      {subTab === 'submit' && (
        <div className="space-y-3">
          {/* Search + Set Filters + Sort */}
          <div className="space-y-2.5 rounded-2xl border border-slate-800 bg-slate-900/80 p-3">
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search owned cards to grade..."
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 py-2 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:border-amber-400/60 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-1.5">
                {(['value', 'number', 'qty'] as CardSort[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setCardSort(mode)}
                    className={`rounded-xl px-2.5 py-2 text-[11px] font-bold capitalize transition ${
                      cardSort === mode
                        ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/40'
                        : 'bg-slate-950 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {mode === 'value' ? 'Highest Value' : mode === 'qty' ? 'Quantity' : 'Card #'}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: 'all', label: 'All Sets' },
                    { id: 'base1', label: 'Base Set' },
                    { id: 'base2', label: 'Jungle' },
                    { id: 'base3', label: 'Fossil' },
                    { id: 'base4', label: 'Base Set 2' },
                    { id: 'base5', label: 'Team Rocket' },
                    { id: '30c', label: '30th Celebration' },
                  ] as const
                ).map((pill) => (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setSetFilter(pill.id)}
                    className={`whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-bold transition ${
                      setFilter === pill.id
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>

              {totalSelected > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedCounts({})}
                  className="flex items-center gap-1 text-[11px] font-bold text-rose-400 hover:text-rose-300"
                >
                  <Trash2 className="h-3 w-3" />
                  Clear ({totalSelected})
                </button>
              )}
            </div>
          </div>

          {/* Owned Cards Grid */}
          {ownedCards.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-800 bg-slate-900/50 px-6 py-12 text-center">
              <Layers className="h-10 w-10 text-slate-600" />
              <h3 className="mt-3 font-display text-base font-extrabold text-white">
                No Ungraded Cards Found
              </h3>
              <p className="mt-1 max-w-xs text-xs text-slate-400">
                Open packs in the Shop to pull cards you can send to the Grading Lab.
              </p>
              <button
                type="button"
                onClick={onGoToShop}
                className="mt-4 rounded-xl bg-amber-400 px-4 py-2 font-display text-xs font-black uppercase text-slate-950 shadow"
              >
                Go to Shop
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5">
              {ownedCards.map(({ card, qty }) => {
                const selectedQty = selectedCounts[card.id] ?? 0;
                const isSelected = selectedQty > 0;
                const atCardCap = selectedQty >= qty;
                const atBatchCap = totalSelected >= MAX_GRADING_CARDS;

                return (
                  <div
                    key={card.id}
                    className={`flex flex-col rounded-2xl border p-1.5 transition ${
                      isSelected
                        ? 'border-amber-400 bg-amber-400/10 shadow-md shadow-amber-500/10'
                        : 'border-slate-800 bg-slate-900/80'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        adjustCardSelection(card.id, isSelected && qty === 1 ? -1 : 1)
                      }
                      className="group relative aspect-[2.5/3.5] w-full overflow-hidden rounded-xl"
                    >
                      <CardArtwork card={card} interactiveHolo={false} className="h-full w-full" />
                      <span className="absolute right-1 top-1 rounded bg-slate-950/90 px-1.5 py-0.5 font-display text-[10px] font-black text-slate-200 ring-1 ring-white/15">
                        x{qty}
                      </span>
                      {isSelected && (
                        <span className="absolute left-1 top-1 flex items-center gap-0.5 rounded bg-amber-400 px-1.5 py-0.5 font-display text-[10px] font-black text-slate-950 shadow">
                          <CheckCircle2 className="h-2.5 w-2.5" />
                          {selectedQty}
                        </span>
                      )}
                    </button>

                    <div className="mt-1.5 px-0.5">
                      <p className="truncate font-display text-[11px] font-extrabold text-white">
                        {card.name}
                      </p>
                      <p className="text-[10px] font-bold text-emerald-400">
                        ${card.sellValue.toLocaleString()} raw
                      </p>
                    </div>

                    {/* Stepper Controls */}
                    <div className="mt-1.5 flex items-center justify-between gap-1">
                      <button
                        type="button"
                        disabled={selectedQty === 0}
                        onClick={() => adjustCardSelection(card.id, -1)}
                        aria-label={`Remove one ${card.name} from grading`}
                        className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800 text-slate-200 transition hover:bg-slate-700 disabled:opacity-30 active:scale-90"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>

                      <span className="font-display text-xs font-black tabular-nums text-white">
                        {selectedQty}/{qty}
                      </span>

                      <button
                        type="button"
                        disabled={atCardCap || atBatchCap}
                        onClick={() => adjustCardSelection(card.id, 1)}
                        aria-label={`Add one ${card.name} to grading`}
                        className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-400 text-slate-950 transition hover:bg-amber-300 disabled:bg-slate-800 disabled:text-slate-500 active:scale-90"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Sticky Submission Bar */}
          <div className="sticky bottom-20 z-20 rounded-2xl border border-slate-700/90 bg-slate-900/95 p-3.5 shadow-2xl backdrop-blur-lg">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-sm font-black text-white">
                    Selected: {totalSelected} / {MAX_GRADING_CARDS}
                  </span>
                  {activeTier && (
                    <span className="rounded-full bg-sky-500/20 px-2 py-0.5 text-[10px] font-bold text-sky-300">
                      <Clock className="mr-0.5 inline h-3 w-3" />
                      {activeTier.shortDurationLabel}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-400">
                  {activeTier
                    ? `${activeTier.label} • $${GRADING_FEE_PER_CARD}/card`
                    : `Pick 1–${MAX_GRADING_CARDS} cards ($${GRADING_FEE_PER_CARD} per card)`}
                </p>
              </div>

              <button
                id="submit-grading-order-btn"
                type="button"
                disabled={totalSelected === 0 || !canAfford}
                onClick={handleSubmitOrder}
                className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-2.5 font-display text-xs font-black uppercase tracking-wide text-slate-950 shadow-lg transition hover:brightness-105 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 active:scale-95"
              >
                <DollarSign className="h-3.5 w-3.5" />
                {totalSelected === 0
                  ? 'Select Cards'
                  : !canAfford
                    ? `Need $${(totalFee - gameState.coins).toLocaleString()} More`
                    : `Submit ($${totalFee.toLocaleString()})`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: ACTIVE SUBMISSIONS & RETURNS */}
      {subTab === 'orders' && (
        <div className="space-y-3">
          {gameState.gradingSubmissions.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-800 bg-slate-900/50 px-6 py-14 text-center">
              <Clock className="h-10 w-10 text-slate-600" />
              <h3 className="mt-3 font-display text-base font-extrabold text-white">
                No Active Grading Orders
              </h3>
              <p className="mt-1 max-w-xs text-xs text-slate-400">
                Select up to {MAX_GRADING_CARDS} cards from your collection to grade for up to 5x value!
              </p>
              <button
                type="button"
                onClick={() => setSubTab('submit')}
                className="mt-4 rounded-xl bg-amber-400 px-4 py-2 font-display text-xs font-black uppercase text-slate-950 shadow"
              >
                Create Submission
              </button>
            </div>
          ) : (
            gameState.gradingSubmissions.map((sub) => {
              const remainingMs = Math.max(0, sub.completesAt - now);
              const isReady = remainingMs === 0;
              const elapsedPct = Math.min(
                100,
                Math.max(
                  0,
                  Math.round(((now - sub.submittedAt) / Math.max(1, sub.durationMs)) * 100)
                )
              );

              return (
                <div
                  key={sub.submissionId}
                  className={`rounded-2xl border p-4 transition ${
                    isReady
                      ? 'border-emerald-400/60 bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-900 shadow-lg shadow-emerald-500/10'
                      : 'border-slate-800 bg-slate-900/90'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm font-black text-white">
                          {sub.cards.length} {sub.cards.length === 1 ? 'Card' : 'Cards'}
                        </span>
                        <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-300">
                          {sub.tierLabel}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        Fee Paid: ${sub.totalFee.toLocaleString()}
                      </p>
                    </div>

                    {isReady ? (
                      <button
                        type="button"
                        onClick={() => onOpenReturnBox(sub)}
                        className="flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 font-display text-xs font-black uppercase tracking-wide text-slate-950 shadow-md transition hover:bg-emerald-300 active:scale-95"
                      >
                        <PackageCheck className="h-4 w-4" />
                        Open Graded Return
                      </button>
                    ) : (
                      <div className="text-right">
                        <p className="font-mono text-lg font-black tabular-nums text-amber-300">
                          {formatCountdown(remainingMs)}
                        </p>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          Grading in progress
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isReady
                          ? 'bg-emerald-400'
                          : 'bg-gradient-to-r from-amber-400 to-sky-400'
                      }`}
                      style={{ width: `${isReady ? 100 : elapsedPct}%` }}
                    />
                  </div>

                  {/* Thumbnail Preview Strip */}
                  <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
                    {sub.cards.slice(0, 8).map((item) => {
                      const c = cardsById[item.cardId];
                      if (!c) return null;
                      return (
                        <div
                          key={item.itemId}
                          className="h-12 w-9 shrink-0 overflow-hidden rounded-md border border-slate-700/80"
                        >
                          <CardArtwork
                            card={c}
                            interactiveHolo={false}
                            className="h-full w-full"
                          />
                        </div>
                      );
                    })}
                    {sub.cards.length > 8 && (
                      <span className="shrink-0 rounded-lg bg-slate-800 px-2 py-1 text-[10px] font-bold text-slate-300">
                        +{sub.cards.length - 8} more
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* SUB-TAB 3: MY SLABS VAULT */}
      {subTab === 'slabs' && (
        <div className="space-y-3">
          {/* Portfolio Banner */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Total Slabs
              </p>
              <p className="mt-0.5 font-display text-xl font-black text-white tabular-nums">
                {gameState.gradedSlabs.length}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Gem Mint 10s
              </p>
              <p className="mt-0.5 flex items-center gap-1 font-display text-xl font-black text-amber-300 tabular-nums">
                <Sparkles className="h-4 w-4 text-amber-400" />
                {gemMintCount}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Vault Value
              </p>
              <p className="mt-0.5 font-display text-xl font-black text-emerald-400 tabular-nums">
                ${slabsTotalValue.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Filter & Sort Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'grade10', label: 'Gem Mint 10' },
                  { id: 'psa1', label: 'PSA 1' },
                  { id: 'base1', label: 'Base Set' },
                  { id: 'base2', label: 'Jungle' },
                  { id: 'base3', label: 'Fossil' },
                  { id: 'base4', label: 'Base Set 2' },
                  { id: 'base5', label: 'Team Rocket' },
                  { id: '30c', label: '30th Celeb.' },
                ] as const
              ).map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setSlabFilter(pill.id)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                    slabFilter === pill.id
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1">
              {(
                [
                  { id: 'value', label: 'Value' },
                  { id: 'grade', label: 'Grade' },
                  { id: 'newest', label: 'Newest' },
                ] as const
              ).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSlabSort(s.id)}
                  className={`rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                    slabSort === s.id
                      ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/40'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {filteredSlabs.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-800 bg-slate-900/50 px-6 py-14 text-center">
              <Award className="h-10 w-10 text-slate-600" />
              <h3 className="mt-3 font-display text-base font-extrabold text-white">
                No Graded Slabs Yet
              </h3>
              <p className="mt-1 max-w-xs text-xs text-slate-400">
                Submit cards in the Grading Lab and open your returned slabs to build your graded vault!
              </p>
              <button
                type="button"
                onClick={() => setSubTab('submit')}
                className="mt-4 rounded-xl bg-amber-400 px-4 py-2 font-display text-xs font-black uppercase text-slate-950 shadow"
              >
                Submit Cards
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {filteredSlabs.map((slab) => {
                const card = cardsById[slab.cardId];
                if (!card) return null;
                return (
                  <button
                    key={slab.slabId}
                    type="button"
                    onClick={() => onInspectSlab(slab, filteredSlabs)}
                    className="group flex flex-col text-left transition hover:scale-[1.02] active:scale-95"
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
        </div>
      )}
    </div>
  );
};
