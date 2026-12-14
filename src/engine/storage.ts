import { CARDS_BY_ID, SETS } from '../data/sets';
import type { GameState } from '../types/tcg';

const STORAGE_KEY = 'pokevault_tcg_state_v1';

export const STIPEND_AMOUNT = 120;

export function createInitialGameState(): GameState {
  const freePacksAvailable: Record<string, boolean> = {};
  for (const set of SETS) {
    freePacksAvailable[set.id] = true;
  }

  return {
    coins: 0,
    freePacksAvailable,
    collection: {},
    stats: {
      packsOpened: 0,
      totalCardsPulled: 0,
      holosPulled: 0,
      chasePulled: 0,
      godPacksPulled: 0,
      totalCoinsEarned: 0,
      totalCoinsSpent: 0,
      stipendsClaimed: 0,
    },
    lastStipendAt: null,
  };
}

export function loadGameState(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialGameState();
    const parsed = JSON.parse(raw) as Partial<GameState>;
    const initial = createInitialGameState();

    return {
      coins: typeof parsed.coins === 'number' ? Math.max(0, parsed.coins) : initial.coins,
      freePacksAvailable: {
        ...initial.freePacksAvailable,
        ...(parsed.freePacksAvailable ?? {}),
      },
      collection: parsed.collection && typeof parsed.collection === 'object' ? parsed.collection : {},
      stats: {
        ...initial.stats,
        ...(parsed.stats ?? {}),
      },
      lastStipendAt: parsed.lastStipendAt ?? null,
    };
  } catch {
    return createInitialGameState();
  }
}

export function saveGameState(state: GameState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

export function getCollectionTotalValue(collection: Record<string, number>): number {
  let total = 0;
  for (const [cardId, qty] of Object.entries(collection)) {
    if (qty > 0) {
      const card = CARDS_BY_ID[cardId];
      if (card) total += card.sellValue * qty;
    }
  }
  return total;
}

export function getDuplicateSellInfo(collection: Record<string, number>): {
  count: number;
  value: number;
} {
  let count = 0;
  let value = 0;
  for (const [cardId, qty] of Object.entries(collection)) {
    if (qty > 1) {
      const card = CARDS_BY_ID[cardId];
      if (card) {
        const dupes = qty - 1;
        count += dupes;
        value += card.sellValue * dupes;
      }
    }
  }
  return { count, value };
}

export function isSoftLocked(state: GameState): boolean {
  if (SETS.some((s) => s.alwaysFree)) return false;

  const anyFreePack = Object.values(state.freePacksAvailable).some(Boolean);
  if (anyFreePack) return false;

  const minPackPrice = Math.min(...SETS.map((s) => s.packPrice));
  if (state.coins >= minPackPrice) return false;

  // Even if they sold every single card they own, could they afford a pack?
  const totalNetWorth = state.coins + getCollectionTotalValue(state.collection);
  return totalNetWorth < minPackPrice;
}
