import React from 'react';
import { Clock, Layers, ShieldCheck, Skull, Leaf, Flame, Sparkles, Lock } from 'lucide-react';
import { SETS } from '../data/sets';
import { isSetUnlocked } from '../engine/storage';

export type VaultCategoryId = 'graded' | 'base1' | 'base2' | 'base3' | 'base4' | 'base5' | '30c';

export interface VaultCategory {
  id: VaultCategoryId;
  label: string;
  available: boolean;
}

export const VAULT_CATEGORIES: VaultCategory[] = [
  { id: 'graded', label: 'Graded', available: true },
  { id: 'base1', label: 'Base Set', available: true },
  { id: 'base2', label: 'Jungle', available: true },
  { id: 'base3', label: 'Fossil', available: true },
  { id: 'base4', label: 'Base Set 2', available: true },
  { id: 'base5', label: 'Team Rocket', available: true },
  { id: '30c', label: '30th Celebration', available: true },
];

interface CategorySelectorProps {
  activeCategory: VaultCategoryId;
  onSelect: (id: VaultCategoryId) => void;
  collection?: Record<string, number>;
  gradedCount?: number;
  unlockedSetIds?: string[];
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  activeCategory,
  onSelect,
  collection,
  gradedCount,
  unlockedSetIds,
}) => {
  const getIcon = (id: VaultCategoryId) => {
    switch (id) {
      case 'graded':
        return ShieldCheck;
      case 'base1':
        return Flame;
      case 'base2':
        return Leaf;
      case 'base3':
        return Skull;
      case 'base4':
        return Layers;
      case 'base5':
        return Flame;
      case '30c':
        return Sparkles;
    }
  };

  return (
    <div
      className="flex items-center gap-2 overflow-x-auto pb-1"
      role="tablist"
      aria-label="Vault Categories"
    >
      {VAULT_CATEGORIES.map((cat) => {
        const Icon = getIcon(cat.id);
        const isActive = activeCategory === cat.id;
        const setObj = SETS.find((s) => s.id === cat.id);
        const unlocked = setObj ? isSetUnlocked(setObj, unlockedSetIds) : true;
        const ownedCount =
          setObj && collection
            ? setObj.cards.filter((c) => (collection[c.id] ?? 0) > 0).length
            : null;

        return (
          <button
            key={cat.id}
            id={`category-tab-${cat.id}`}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(cat.id)}
            className={`flex shrink-0 items-center gap-1.5 rounded-2xl border px-3.5 py-2.5 text-left transition active:scale-95 ${
              isActive
                ? 'border-amber-400 bg-amber-400 text-slate-950 shadow-md shadow-amber-500/20'
                : 'border-slate-800 bg-slate-900/90 text-slate-300 hover:border-slate-700 hover:bg-slate-800'
            }`}
          >
            {cat.id === 'base4' ? (
              <img
                src="/images/packs/base2-symbol.png"
                alt=""
                aria-hidden="true"
                className={`h-4 w-4 shrink-0 object-contain ${
                  isActive ? 'brightness-0' : 'invert opacity-80'
                }`}
              />
            ) : cat.id === 'base5' ? (
              <img
                src="/images/packs/rocket-symbol.png"
                alt=""
                aria-hidden="true"
                className={`h-4 w-4 shrink-0 object-contain ${
                  isActive ? 'brightness-0' : 'invert opacity-90'
                }`}
              />
            ) : (
              <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
            )}
            <span className="font-display text-xs font-extrabold whitespace-nowrap">
              {cat.label}
            </span>
            {setObj && !unlocked && (
              <span
                className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                  isActive
                    ? 'bg-slate-950/15 text-slate-950'
                    : 'bg-amber-500/15 text-amber-400'
                }`}
                title="Locked set"
              >
                <Lock className="h-2.5 w-2.5" />
              </span>
            )}
            {setObj && unlocked && ownedCount !== null && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-black tabular-nums ${
                  isActive
                    ? 'bg-slate-950/15 text-slate-950'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {ownedCount}/{setObj.totalCards}
              </span>
            )}
            {cat.id === 'graded' && typeof gradedCount === 'number' && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-black tabular-nums ${
                  isActive
                    ? 'bg-slate-950/15 text-slate-950'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {gradedCount}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export const CategoryComingSoon: React.FC<{ category: VaultCategory; context: 'binder' | 'stats' }> = ({
  category,
  context,
}) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-700/80 bg-slate-900/50 px-6 py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-800 text-amber-400 ring-1 ring-slate-700">
        <Clock className="h-6 w-6" />
      </div>
      <h3 className="mt-4 font-display text-xl font-black text-white">
        {category.label} — Coming Soon
      </h3>
      <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-slate-400">
        {context === 'binder'
          ? `The ${category.label} binder is not available yet. Select Base Set or 30th Celebration to view your collection.`
          : `${category.label} stats are not available yet. Select Base Set or 30th Celebration to view your trainer stats.`}
      </p>
    </div>
  );
};
