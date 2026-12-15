import React from 'react';
import { Sparkles, X, RotateCcw } from 'lucide-react';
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
    version: 'v1.4',
    date: 'Dec 15, 2026',
    title: 'Data Reset, Rare Slot & PC Scroll Fix',
    items: [
      'One-time player data wipe applied so every collection starts fresh on the finalized pack odds.',
      'Guaranteed Rare / Holo Rare is strictly the 6th (last) card in standard packs — zero early Rares or Holos in slots 1–5.',
      'God Pack odds reduced to 0.1% (1 in 1,000 packs).',
      'Fixed desktop PC vertical scrolling across all views and modals.',
      'Added this Update Log so you can track every new patch.',
    ],
  },
  {
    version: 'v1.3',
    date: 'Dec 15, 2026',
    title: 'Audio Cues, Holo Spin & UI Polish',
    items: [
      'Added Web Audio sound effects for tearing packs, swiping cards, and pulling Rare/Holo hits (including iOS Home Screen Web App support & mute toggle).',
      'Centered the booster pack on the Ready to Rip screen and added a 360° spin animation for Holo pulls.',
      'Removed the top-right card counter, Double Hit labels, and card-back center stamp bleed-through.',
    ],
  },
  {
    version: 'v1.2',
    date: 'Dec 14, 2026',
    title: 'Unlimited Cards, Categories & 6-Card Packs',
    items: [
      'Removed 1st Edition stamps from all 102 Base Set Unlimited cards.',
      'Card 1 flips to reveal, while Cards 2–6 are pre-revealed for quick swiping.',
      'Set Base Set Holo odds to 8% with Charizard at 4% of Holos ($1,200), Venusaur 2nd ($850), and Blastoise 3rd ($650).',
      'Added Graded, Base Set, Jungle, and Fossil category tabs in Binder & Stats.',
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
          {/* One-Time Wipe Notice */}
          <div className="flex items-start gap-2.5 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-3.5">
            <RotateCcw className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <p className="text-xs leading-relaxed text-amber-200/95">
              <span className="font-bold text-amber-300">One-Time Reset:</span> All
              existing save data was wiped once with {CURRENT_UPDATE_VERSION} for a
              clean start on the finalized pack odds.
            </p>
          </div>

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
