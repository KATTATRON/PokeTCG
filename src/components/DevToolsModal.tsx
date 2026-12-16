import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Coins,
  FastForward,
  Infinity as InfinityIcon,
  Layers,
  Plus,
  Search,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import type { Card, GameState, GradingScale, SetConfig } from '../types/tcg';

interface DevToolsModalProps {
  gameState: GameState;
  sets: SetConfig[];
  onClose: () => void;
  onSetCoins: (coins: number) => void;
  onAddCoins: (delta: number) => void;
  onSkipGradingTimers: () => void;
  onSpawnCard: (card: Card, count: number) => void;
  onSpawnSlab: (card: Card, grade: GradingScale) => void;
  onCompleteSet: (setId: string) => void;
  onGrantGradedHits: (setId: string, grade: GradingScale) => void;
}

export const DevToolsModal: React.FC<DevToolsModalProps> = ({
  gameState,
  sets,
  onClose,
  onSetCoins,
  onAddCoins,
  onSkipGradingTimers,
  onSpawnCard,
  onSpawnSlab,
  onCompleteSet,
  onGrantGradedHits,
}) => {
  const [selectedSetId, setSelectedSetId] = useState<string>('all');
  const [search, setSearch] = useState('');

  const pendingOrdersCount = gameState.gradingSubmissions.filter(
    (s) => s.completesAt > Date.now()
  ).length;

  const matchingCards = useMemo(() => {
    const q = search.trim().toLowerCase();
    const pool =
      selectedSetId === 'all'
        ? sets.flatMap((s) => s.cards)
        : sets.find((s) => s.id === selectedSetId)?.cards ?? [];

    return pool
      .filter((c) => {
        if (!q) return true;
        return (
          c.name.toLowerCase().includes(q) ||
          (c.subtitle?.toLowerCase().includes(q) ?? false) ||
          String(c.number) === q ||
          (c.displayNumber?.toLowerCase().includes(q) ?? false) ||
          c.rarity.toLowerCase().includes(q)
        );
      })
      .slice(0, 40);
  }, [sets, selectedSetId, search]);

  return (
    <div
      id="dev-tools-modal"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/90 p-3 backdrop-blur-md sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative my-auto flex max-h-[88dvh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-fuchsia-500/40 bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-fuchsia-500/20 text-fuchsia-300 ring-1 ring-fuchsia-400/40">
              <Wrench className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-base font-black text-white leading-tight">
                Developer Testing Tools
              </h2>
              <p className="text-[11px] font-semibold text-slate-400">
                Hidden QA Suite • Balance: ${gameState.coins.toLocaleString()}
              </p>
            </div>
          </div>

          <button
            id="close-dev-tools-btn"
            type="button"
            onClick={onClose}
            aria-label="Close developer tools"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-slate-300 transition hover:bg-slate-700 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4">
          {/* 1. Money Controls */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3.5 space-y-2.5">
            <div className="flex items-center gap-1.5 font-display text-xs font-black uppercase tracking-wider text-emerald-300">
              <Coins className="h-3.5 w-3.5" />
              Currency Controls
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <button
                id="dev-add-1k-btn"
                type="button"
                onClick={() => onAddCoins(1000)}
                className="rounded-xl bg-slate-800 px-2.5 py-2 text-xs font-bold text-emerald-300 hover:bg-slate-700 active:scale-95"
              >
                +$1,000
              </button>
              <button
                id="dev-add-50k-btn"
                type="button"
                onClick={() => onAddCoins(50000)}
                className="rounded-xl bg-slate-800 px-2.5 py-2 text-xs font-bold text-emerald-300 hover:bg-slate-700 active:scale-95"
              >
                +$50,000
              </button>
              <button
                id="dev-inf-money-btn"
                type="button"
                onClick={() => onSetCoins(999999999)}
                className="flex items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-2.5 py-2 text-xs font-black text-slate-950 hover:brightness-105 active:scale-95"
              >
                <InfinityIcon className="h-3.5 w-3.5" />
                Inf Money
              </button>
              <button
                id="dev-zero-money-btn"
                type="button"
                onClick={() => onSetCoins(0)}
                className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-2.5 py-2 text-xs font-bold text-rose-300 hover:bg-rose-500/20 active:scale-95"
              >
                Set $0
              </button>
            </div>
          </div>

          {/* 2. Grading Time Skip */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-display text-xs font-black uppercase tracking-wider text-sky-300">
                <Clock className="h-3.5 w-3.5" />
                Grading Timers ({gameState.gradingSubmissions.length} total, {pendingOrdersCount} waiting)
              </div>
            </div>
            <button
              id="dev-skip-grading-btn"
              type="button"
              onClick={onSkipGradingTimers}
              disabled={pendingOrdersCount === 0}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-sky-500 px-3 py-2.5 font-display text-xs font-black uppercase tracking-wide text-slate-950 transition hover:bg-sky-400 disabled:bg-slate-800 disabled:text-slate-500 active:scale-95"
            >
              <FastForward className="h-4 w-4" />
              {pendingOrdersCount > 0
                ? `Finish All ${pendingOrdersCount} Active Grading Orders Now`
                : 'No Pending Grading Timers'}
            </button>
          </div>

          {/* 3. Set Completion Spawner */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3.5 space-y-2.5">
            <div className="flex items-center gap-1.5 font-display text-xs font-black uppercase tracking-wider text-amber-300">
              <Layers className="h-3.5 w-3.5" />
              Instant Set Completion (Tests +25% / +50% Boosts)
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {sets.map((s) => (
                <button
                  key={s.id}
                  id={`dev-complete-set-${s.id}`}
                  type="button"
                  onClick={() => onCompleteSet(s.id)}
                  className="flex items-center justify-center gap-1 rounded-xl border border-amber-400/30 bg-amber-400/10 px-2 py-2 text-[11px] font-bold text-amber-300 hover:bg-amber-400/20 active:scale-95"
                >
                  <CheckCircle2 className="h-3 w-3 shrink-0" />
                  <span className="truncate">{s.shortName}</span>
                </button>
              ))}
            </div>

            <div className="pt-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
              Graded Hit Binder Spawner (All 8s / All 10s)
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {sets.map((s) => (
                <div key={s.id} className="flex flex-col gap-1">
                  <button
                    id={`dev-grade8-hits-${s.id}`}
                    type="button"
                    onClick={() => onGrantGradedHits(s.id, 8)}
                    className="rounded-lg border border-sky-400/30 bg-sky-500/10 px-2 py-1.5 text-[10px] font-extrabold text-sky-300 hover:bg-sky-500/20 active:scale-95"
                  >
                    {s.shortName} Hits • 8
                  </button>
                  <button
                    id={`dev-grade10-hits-${s.id}`}
                    type="button"
                    onClick={() => onGrantGradedHits(s.id, 10)}
                    className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-2 py-1.5 text-[10px] font-extrabold text-emerald-300 hover:bg-emerald-500/20 active:scale-95"
                  >
                    {s.shortName} Hits • 10
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Card & Slab Spawner */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3.5 space-y-2.5">
            <div className="flex items-center gap-1.5 font-display text-xs font-black uppercase tracking-wider text-fuchsia-300">
              <Sparkles className="h-3.5 w-3.5" />
              Spawn Any Card or Slab
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[{ id: 'all', shortName: 'All' }, ...sets].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedSetId(s.id)}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                    selectedSetId === s.id
                      ? 'bg-fuchsia-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {s.shortName}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                id="dev-spawn-search-input"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search any card name, #number, or rarity (e.g. Snorlax, RGB)..."
                className="w-full rounded-xl border border-slate-800 bg-slate-900 py-2 pl-8 pr-3 text-xs text-white placeholder-slate-500 focus:border-fuchsia-400/60 focus:outline-none"
              />
            </div>

            <div className="max-h-56 space-y-1.5 overflow-y-auto pr-1">
              {matchingCards.map((c) => {
                const owned = gameState.collection[c.id] ?? 0;
                return (
                  <div
                    key={c.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-800/80 bg-slate-900/90 px-2.5 py-2"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-xs font-extrabold text-white">
                        {c.name}{' '}
                        {c.subtitle ? (
                          <span className="text-[10px] text-amber-300">({c.subtitle})</span>
                        ) : null}
                      </p>
                      <p className="truncate text-[10px] text-slate-400">
                        {c.setId.toUpperCase()} • {c.displayNumber ?? `#${c.number}`} •{' '}
                        {c.rarity} • ${c.sellValue.toLocaleString()} • Own: {owned}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onSpawnCard(c, 1)}
                        className="flex items-center gap-0.5 rounded-lg bg-emerald-500/20 px-2 py-1 text-[10px] font-black text-emerald-300 hover:bg-emerald-500/30"
                        title="Spawn +1 card in Binder"
                      >
                        <Plus className="h-2.5 w-2.5" />1
                      </button>
                      <button
                        type="button"
                        onClick={() => onSpawnCard(c, 5)}
                        className="rounded-lg bg-emerald-500/20 px-2 py-1 text-[10px] font-black text-emerald-300 hover:bg-emerald-500/30"
                        title="Spawn +5 cards in Binder"
                      >
                        +5
                      </button>
                      <button
                        type="button"
                        onClick={() => onSpawnSlab(c, 10)}
                        className="flex items-center gap-0.5 rounded-lg bg-amber-400/20 px-2 py-1 text-[10px] font-black text-amber-300 hover:bg-amber-400/30"
                        title="Spawn Gem Mint 10 Slab"
                      >
                        <Award className="h-2.5 w-2.5" />
                        10
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
