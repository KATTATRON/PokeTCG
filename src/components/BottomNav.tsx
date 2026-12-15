import React from 'react';
import { BarChart3, BookOpen, ShieldCheck, ShoppingBag } from 'lucide-react';

export type ActiveTab = 'shop' | 'binder' | 'grading' | 'stats';

interface BottomNavProps {
  activeTab: ActiveTab;
  onChangeTab: (tab: ActiveTab) => void;
  hasFreePackOrStipend: boolean;
  hasReadyGrading?: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onChangeTab,
  hasFreePackOrStipend,
  hasReadyGrading = false,
}) => {
  const tabs: Array<{
    id: ActiveTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: boolean;
  }> = [
    { id: 'shop', label: 'Shop', icon: ShoppingBag, badge: hasFreePackOrStipend },
    { id: 'binder', label: 'Binder', icon: BookOpen },
    { id: 'grading', label: 'Grading', icon: ShieldCheck, badge: hasReadyGrading },
    { id: 'stats', label: 'Stats', icon: BarChart3 },
  ];

  return (
    <nav
      aria-label="Primary Navigation"
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-800/90 bg-[#0b1120]/95 backdrop-blur-lg pb-safe"
    >
      <div className="mx-auto flex max-w-md items-center justify-around px-2 pt-1.5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`nav-tab-${tab.id}`}
              type="button"
              onClick={() => onChangeTab(tab.id)}
              className={`relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 transition-all active:scale-95 ${
                isActive ? 'text-amber-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="relative">
                <Icon className={`h-5 w-5 ${isActive ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
                {tab.badge && (
                  <span className="absolute -right-1.5 -top-1 flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-[#0b1120]" />
                  </span>
                )}
              </div>
              <span className="font-display text-[11px] font-bold tracking-wide">
                {tab.label}
              </span>
              {isActive && (
                <span className="mt-0.5 h-1 w-5 rounded-full bg-amber-400" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
