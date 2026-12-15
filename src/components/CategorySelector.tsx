import React from 'react';
import { Clock, ShieldCheck, Layers, Leaf, Flame } from 'lucide-react';

export type VaultCategoryId = 'graded' | 'base1' | 'jungle' | 'fossil';

export interface VaultCategory {
  id: VaultCategoryId;
  label: string;
  subtitle: string;
  available: boolean;
}

export const VAULT_CATEGORIES: VaultCategory[] = [
  { id: 'graded', label: 'Graded', subtitle: 'PSA / Slabbed', available: false },
  { id: 'base1', label: 'Base Set', subtitle: '102 Cards', available: true },
  { id: 'jungle', label: 'Jungle', subtitle: '64 Cards', available: false },
  { id: 'fossil', label: 'Fossil', subtitle: '62 Cards', available: false },
];

interface CategorySelectorProps {
  activeCategory: VaultCategoryId;
  onSelect: (id: VaultCategoryId) => void;
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  activeCategory,
  onSelect,
}) => {
  const getIcon = (id: VaultCategoryId) => {
    switch (id) {
      case 'graded':
        return ShieldCheck;
      case 'base1':
        return Flame;
      case 'jungle':
        return Leaf;
      case 'fossil':
        return Layers;
    }
  };

  return (
    <div className="grid grid-cols-4 gap-1.5 sm:gap-2" role="tablist" aria-label="Vault Categories">
      {VAULT_CATEGORIES.map((cat) => {
        const Icon = getIcon(cat.id);
        const isActive = activeCategory === cat.id;

        return (
          <button
            key={cat.id}
            id={`category-tab-${cat.id}`}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(cat.id)}
            className={`flex flex-col items-center justify-center rounded-2xl border px-1.5 py-2.5 text-center transition active:scale-95 ${
              isActive
                ? 'border-amber-400 bg-amber-400 text-slate-950 shadow-md shadow-amber-500/20'
                : 'border-slate-800 bg-slate-900/90 text-slate-300 hover:border-slate-700 hover:bg-slate-800'
            }`}
          >
            <Icon className={`h-4 w-4 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
            <span className="mt-1 font-display text-[11px] font-extrabold leading-tight sm:text-xs">
              {cat.label}
            </span>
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
          ? `The ${category.label} binder is not available yet. Select Base Set to view and manage your collection.`
          : `${category.label} stats are not available yet. Select Base Set to view your current trainer stats.`}
      </p>
    </div>
  );
};
