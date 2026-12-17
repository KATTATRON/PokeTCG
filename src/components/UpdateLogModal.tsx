import React from 'react';
import { Sparkles, X } from 'lucide-react';
import { CURRENT_UPDATE_VERSION } from '../engine/storage';

interface UpdateLogModalProps {
  onClose: () => void;
}

interface UpdateEntry {
  version: string;
  date: string;
  title: string;
  items: string[];
}

const UPDATE_ENTRIES: UpdateEntry[] = [
  {
    version: 'v1.20',
    date: 'Dec 17, 2026',
    title: 'Pokémon TCG: Team Rocket Expansion (83 Cards)',
    items: [
      'Added Pokémon TCG: Team Rocket (Unlimited — Set base5 / TR) with all 83 cards (#1–#82 + Secret Rare #83/82 Dark Raichu): 17 Cosmos Rare Holos, 1 Secret Rare Holo, 17 Non-Holo Rares, 24 Uncommons, and 24 Commons (no Basic Energies).',
      'New Set Unlock Gate ($75,000) & $650 Booster Packs featuring all 4 classic Unlimited wrappers — Dark Gyarados, Giovanni, Jessie & James, and Team Rocket Trio — with zero 1st Edition stamps!',
      'Slot 6 delivers 8% Cosmos Holofoil / Secret Rare odds led by #4 Dark Charizard ($7,800), #3 Dark Blastoise ($4,650), #5 Dark Dragonite ($4,200), #83/82 Secret Rare Dark Raichu ($3,850), and #21 Non-Holo Dark Charizard ($2,650)!',
      'Added dedicated Team Rocket Binder, Secret Rare #83/82 Violet/Gold border flare & badge, Graded Hit Binder (18 Holos/Secret Rare), 5-tier Stats breakdown, and Grading Lab filters.',
    ],
  },
  {
    version: 'v1.19',
    date: 'Dec 17, 2026',
    title: 'Pack & Set Completion Boost Price Display Fix',
    items: [
      'Individual card prices shown inside Pack Opening (both during card-by-card reveals and in the Pack Summary grid) now apply your active Set Completion & Graded Hit Cash Boost multiplier to match Sell All and Sell Dupes.',
      'Set Completion status badges in the Shop and Binder now also count graded slabs toward completing a set and reflect your active cash boost across Binder Value, Stack Total, and Top Chase Cards.',
    ],
  },
  {
    version: 'v1.18',
    date: 'Dec 17, 2026',
    title: 'Base Set 2 Card Value Buffs',
    items: [
      'Buffed all Base Set 2 Commons & Uncommons by +15%, Non-Holo Rares by +10%, and Rare Holos by +20%!',
      'Updated Top 5 Holos: Charizard $5,040, Mewtwo $3,180, Blastoise $2,940, Venusaur $2,640, and Gyarados $2,100.',
    ],
  },
  {
    version: 'v1.17',
    date: 'Dec 17, 2026',
    title: 'Base Set 2 Unlock Fee ($50,000) & Base Set 2 Reset',
    items: [
      'Added a one-time $50,000 set unlock fee to Base Set 2 in the Booster Shop.',
      'Performed a one-time reset of all Base Set 2 cards, graded Base Set 2 slabs, and Base Set 2 unlock status only — all Base Set, Jungle, Fossil, 30th Celebration cards, balance, and other slabs remain untouched.',
    ],
  },
  {
    version: 'v1.16',
    date: 'Dec 17, 2026',
    title: 'Pokémon TCG: Base Set 2 Expansion (130 Cards)',
    items: [
      'Added Pokémon TCG: Base Set 2 (Unlimited — Set base4 / B2) with all 130 cards (#1–#130): 20 Cosmos Rare Holos, 20 Non-Holo Rares, 42 Uncommons, 42 Commons, and 6 Basic Energies!',
      'Choose any of the 4 official booster pack wrappers in the Shop — Pidgeot (Purple), Raichu (Blue), Mewtwo (Red), or Gyarados (Yellow) — or select Random to rotate artworks on every rip!',
      'Pack Structure ($450 / 6 cards): 2 Commons, 1 Common/Basic Energy (50/50), 2 Uncommons (including Double Colorless Energy), and Slot 6 with 8% Cosmos Holofoil Rare odds (Charizard 1st $4,200, Mewtwo 2nd $2,650, Blastoise 3rd $2,450, Venusaur 4th $2,200, Gyarados 5th $1,750).',
      'Added authentic Cosmos Holofoil shimmer/orb sparkle effect on Base Set 2 Rare Holos (#1–#20) plus dedicated Binder, Graded Hit Binder (20 Holos), Stats, and Grading Lab filters.',
    ],
  },
  {
    version: 'v1.15',
    date: 'Dec 17, 2026',
    title: 'Grading Fee Update',
    items: [
      'Increased card grading submission fee to $250 per card.',
    ],
  },
  {
    version: 'v1.14',
    date: 'Dec 17, 2026',
    title: 'Economy Rebalance: Cash Boosts, Graded Returns & Optional RGB Mews',
    items: [
      'Graded returns and graded slab sales now always pay exact PSA-graded slab values without stacking collection money boosts.',
      'Rebalanced Set Completion Cash Boosts (for raw card & pack sales): +5% for Base Set, Jungle, and Fossil; +25% for 30th Celebration.',
      'Rebalanced Graded Hit Binder Boosts: Base Set, Jungle, and Fossil grant +5% at all 8+ plus +1% per Grade 10; 30th Celebration grants +10% at all 58 required hits 8+ plus +1% per Grade 10.',
      'RGB Mews are no longer required to finish the 30th Celebration Graded Hit Set — instead, each RGB Mew in a Grade 10 acts as a standalone extra +5% bonus (up to +15% across all 3)!',
    ],
  },
  {
    version: 'v1.13',
    date: 'Dec 16, 2026',
    title: 'Set Unlocking Progression & Pokémon TCG: Fossil (62 Cards)',
    items: [
      'Introduced Set Unlocking Progression: Base Set, Jungle, and 30th Celebration remain unlocked by default, while new higher-tier expansions feature a one-time unlock fee.',
      'Added Pokémon TCG: Fossil (Unlimited — Set base3) with all 62 cards (#1–#62) and Unlimited Lapras pack artwork (zero 1st Edition stamps on any card or pack).',
      'Unlock Fossil in the Shop for $25,000, then rip 6-card packs ($300) featuring exact 8% Holo Rare odds and top chase Holos: Dragonite ($2,600), Gengar ($2,400), Moltres ($1,950), Articuno ($1,850), Zapdos ($1,750), Raichu ($1,500), Lapras ($1,450), and Aerodactyl ($1,350).',
      'Added Fossil Binder tab (62/62 grants +25% Cash Boost), Fossil Graded Hit Binder (15 Holos for +10% to +25% Cash Boost), Trainer Stats, and Card Grading Lab support.',
    ],
  },
  {
    version: 'v1.12',
    date: 'Dec 16, 2026',
    title: 'Auto Pack Opener & Speed Upgrades',
    items: [
      'Added Auto Pack Opener in the Shop ($50,000 one-time unlock)! Once unlocked, tap Auto Open under any pack to automatically rip, reveal, and keep all cards while pressing Open Again until you tap Stop Auto Open or run out of money.',
      'Starts at 8s per pack with 3 purchasable speed upgrade tiers right in the Shop: Tier 1 ($25,000 -> 7s), Tier 2 ($50,000 -> 6s), and Tier 3 ($75,000 -> 5s).',
    ],
  },
  {
    version: 'v1.11',
    date: 'Dec 16, 2026',
    title: 'Graded Hit Binders, Boost Tiers & Grading Fee Update',
    items: [
      'Added dedicated Hit Card sub-sets inside Binder -> Graded for Base Set (16 Holos), Jungle (16 Holos), and 30th Celebration (61 Hits: IR, SIR, Classic Collection & RGB Mews — normal ex & non-hits go in Vault while hits still appear in Vault too).',
      'New Graded Hit Binder Money Boosts: Grade every hit 8+ for +10% Cash on Base Set or Jungle (+1% extra per Grade 10, up to +26% each), and +100% Cash on 30th Celebration (+1% per Grade 10 and +10% per RGB Mew 10, up to +188%)!',
      'Doubled card grading submission fee to $60 per card.',
      'Fixed mobile sound dropping out when switching browser tabs or switching between apps (global visibility & AudioContext recovery wired at app startup).',
    ],
  },
  {
    version: 'v1.10',
    date: 'Dec 16, 2026',
    title: 'Pokémon TCG: Jungle Expansion (64 Cards)',
    items: [
      'Added Pokémon TCG: Jungle (Unlimited — Set base2) with all 64 cards (#1–#64) and classic Booster Pack art!',
      '6 cards per pack ($150) featuring 8% Holo Rare odds (matching Base Set), 8% Double-Hit excitement, and top chase Holos: Snorlax ($1,800), Vaporeon ($1,500), Flareon ($1,450), and Jolteon ($1,400).',
      'Added dedicated Jungle tabs in the Shop Pack Selector, Collection Binder (64/64 grants +25% Money Boost), Trainer Stats, and Card Grading Lab!',
    ],
  },
  {
    version: 'v1.9',
    date: 'Dec 16, 2026',
    title: 'Thick 3D Slabs, Open Again, Binder Set Dupes & Mobile Polish',
    items: [
      'Upgraded Slab Inspector with realistic thick 3D acrylic case walls you can spin 360° around.',
      'Added an "Open Another Pack" button right on the Pack Summary screen so you can keep ripping back-to-back.',
      'Binder "Sell Dupes" now sells duplicates ONLY from the currently selected set instead of across every set.',
      'Locked background Shop scrolling while tearing open packs or swiping through cards.',
      'Rebalanced 30th Celebration packs to $250 and reduced Base Set God Pack odds by 50% (0.05%).',
      'Rebuilt mobile sound playback using preloaded PCM WAV pools so sound recovers reliably when switching apps.',
    ],
  },
  {
    version: 'v1.8',
    date: 'Dec 15, 2026',
    title: 'Set Completion Money Boosts & 1/2,000 RGB Mew Odds',
    items: [
      'Complete any standard set (Base Set 102/102) to unlock a permanent +25% Money Boost on all card & slab sales!',
      'Complete 30th Celebration (all 191 cards including all 3 RGB Mews) to unlock a +50% Money Boost — stacks up to +75% total!',
      'Adjusted Hidden RGB Rare Mew odds to 0.05% (1 in 2,000 packs).',
      'Graded Return unboxing now covers the grade at the top of each slab — press the ? seal at the top to peel and reveal your grade!',
    ],
  },
  {
    version: 'v1.7',
    date: 'Dec 15, 2026',
    title: 'PSA-Style Card Grading System & Slab Vault',
    items: [
      'Added a new Grading tab in the bottom navigation bar with a live notification badge whenever your graded return is ready.',
      'Submit up to 30 cards ($30/card) across Base Set & 30th Celebration with real-time turnaround timers (5m, 7m 30s, 10m, 15m) that persist even when closed or locked.',
      'Realistic weighted grading scale from Grade 1 to Grade 10 (Gem Mint 10 = 12% odds & 5x value, Grade 9 = 3.5x, Grade 8 = 2x, plus rare PSA 1 novelty badges!).',
      'Added Graded Return Box unboxing reveals, 3D free-turn Slab Inspector, and My Slabs vault in both Grading and Binder tabs.',
    ],
  },
  {
    version: 'v1.6',
    date: 'Dec 15, 2026',
    title: 'Free-Turn 3D Card Inspector, Official Card Back & Audio Fix',
    items: [
      'Added the official Pokémon TCG card back artwork across Pack Opening and Card Inspection.',
      'Upgraded the Binder Card Inspector: freely drag to turn any card 360° around at your own pace, flip Front/Back, reset angle, browse Prev/Next owned cards, and Sell 1 or Sell Duplicates directly.',
      '30th Celebration rebalance: slots updated (IR/Classic 3rd, Main Hit 4th, Pikachu Rare 5th), top-10 chase odds tuned, Illustration Rare odds set to 15%, and Pikachu #10 & #18 doubled in value ($120 each).',
      'Fixed mobile sound dropping out after switching browser tabs or leaving and returning to the app.',
    ],
  },
  {
    version: 'v1.5',
    date: 'Dec 15, 2026',
    title: '30th Celebration Expansion (191 All-Foil Cards)',
    items: [
      'Added Pokémon TCG: 30th Celebration (Set 30C) — $100 per pack, 5 all-foil cards with 1 guaranteed Pikachu Rare per pack.',
      'Full 191-card set including 30 Pikachu Rares, 18 Illustration Rares, 10 SIRs, 2 Futuristic Rares, 30 Classic Collection reprints, and 3 hidden RGB Rare Mews ($25,000 each).',
      'Added Shop Pack Selector carousel with Pull Rates & Chase Cards preview, plus dedicated 30th Celebration Binder & RGB Mew Vault.',
      'Your existing Base Set collection and balance are safely preserved.',
    ],
  },
  {
    version: 'v1.4',
    date: 'Dec 15, 2026',
    title: 'Rare Slot, PC Scroll Fix & Update Log',
    items: [
      'Guaranteed Rare / Holo Rare is strictly the 6th (last) card in Base Set packs — zero early Rares or Holos in slots 1–5.',
      'God Pack odds reduced to 0.1% (1 in 1,000 packs).',
      'Fixed desktop PC vertical scrolling across all views and modals.',
    ],
  },
  {
    version: 'v1.3',
    date: 'Dec 15, 2026',
    title: 'Audio Cues, Holo Spin & UI Polish',
    items: [
      'Added Web Audio sound effects for tearing packs, swiping cards, and pulling hits (with iOS Home Screen Web App support & mute toggle).',
      'Centered the booster pack on the Ready to Rip screen and added a 360° spin animation for Holo pulls.',
    ],
  },
];

export const UpdateLogModal: React.FC<UpdateLogModalProps> = ({ onClose }) => {
  return (
    <div
      id="update-log-modal"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative my-auto flex max-h-[85dvh] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-slate-700/80 bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400/15 text-amber-400 ring-1 ring-amber-400/30">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-lg font-black text-white leading-tight">
                Update Log
              </h2>
              <p className="text-[11px] font-semibold text-slate-400">
                Current Build • {CURRENT_UPDATE_VERSION}
              </p>
            </div>
          </div>

          <button
            id="close-update-log-btn"
            type="button"
            onClick={onClose}
            aria-label="Close update log"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-slate-300 transition hover:bg-slate-700 hover:text-white active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5">
          {UPDATE_ENTRIES.map((entry, idx) => (
            <div
              key={entry.version}
              className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 font-display text-[11px] font-black ${
                    idx === 0
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {entry.version}
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  {entry.date}
                </span>
              </div>

              <h3 className="mt-2 font-display text-sm font-extrabold text-white">
                {entry.title}
              </h3>

              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-300">
                {entry.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-800 p-4">
          <button
            id="acknowledge-update-log-btn"
            type="button"
            onClick={onClose}
            className="w-full rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 py-3 font-display text-sm font-black uppercase tracking-wide text-slate-950 shadow-md transition hover:brightness-105 active:scale-[0.98]"
          >
            Got It!
          </button>
        </div>
      </div>
    </div>
  );
};
