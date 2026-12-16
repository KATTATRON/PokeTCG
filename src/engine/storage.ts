import { CARDS_BY_ID, SETS } from '../data/sets';
import type { GameState } from '../types/tcg';

const STORAGE_KEY = 'pokevault_tcg_state_v1';
const WIPE_VERSION_KEY = 'pokevault_wipe_version';
const CURRENT_WIPE_VERSION = '2026-12-15-force-wipe-1';

const CHANGELOG_SEEN_KEY = 'pokevault_changelog_seen_version';
export const CURRENT_UPDATE_VERSION = 'v1.10';

export const STIPEND_AMOUNT = 120;

export function createInitialGameState(): GameState {
  const freePacksAvailable: Record<string, boolean> = {};
  for (const set of SETS) {
    freePacksAvailable[set.id] = Boolean(set.alwaysFree);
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
      cardsGraded: 0,
      gemMintTensPulled: 0,
    },
    lastStipendAt: null,
    gradingSubmissions: [],
    gradedSlabs: [],
  };
}

export function loadGameState(): GameState {
  try {
    // One-time forced wipe for all existing players on this version
    const appliedWipe = localStorage.getItem(WIPE_VERSION_KEY);
    if (appliedWipe !== CURRENT_WIPE_VERSION) {
      localStorage.removeItem(STORAGE_KEY);
      const fresh = createInitialGameState();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      localStorage.setItem(WIPE_VERSION_KEY, CURRENT_WIPE_VERSION);
      return fresh;
    }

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
      gradingSubmissions: Array.isArray(parsed.gradingSubmissions)
        ? parsed.gradingSubmissions
        : [],
      gradedSlabs: Array.isArray(parsed.gradedSlabs) ? parsed.gradedSlabs : [],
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

export function hasSeenLatestChangelog(): boolean {
  try {
    return localStorage.getItem(CHANGELOG_SEEN_KEY) === CURRENT_UPDATE_VERSION;
  } catch {
    return true;
  }
}

export function markChangelogSeen(): void {
  try {
    localStorage.setItem(CHANGELOG_SEEN_KEY, CURRENT_UPDATE_VERSION);
  } catch {
    // Ignore storage quota errors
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

export function getSlabsTotalValue(slabs: GameState['gradedSlabs']): number {
  return slabs.reduce((sum, slab) => sum + slab.gradedValue, 0);
}

export function getDuplicateSellInfo(
  collection: Record<string, number>,
  setCards?: { id: string }[]
): {
  count: number;
  value: number;
} {
  const allowedIds = setCards ? new Set(setCards.map((c) => c.id)) : null;
  let count = 0;
  let value = 0;
  for (const [cardId, qty] of Object.entries(collection)) {
    if (allowedIds && !allowedIds.has(cardId)) continue;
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

export const SET_COMPLETION_BONUS_PCT: Record<string, number> = {
  base1: 25,
  base2: 25,
  '30c': 50,
};

export interface MoneyBoostInfo {
  completedSetIds: string[];
  bonusPct: number;
  multiplier: number;
}

export function getSetCompletionBonusPct(setId: string): number {
  return SET_COMPLETION_BONUS_PCT[setId] ?? 25;
}

export function getMoneyBoostInfo(
  collection: Record<string, number>,
  gradedSlabs: GameState['gradedSlabs'] = []
): MoneyBoostInfo {
  const slabCardIds = new Set(gradedSlabs.map((s) => s.cardId));
  const completedSetIds: string[] = [];
  let bonusPct = 0;

  for (const set of SETS) {
    const isComplete = set.cards.every(
      (c) => (collection[c.id] ?? 0) > 0 || slabCardIds.has(c.id)
    );
    if (isComplete) {
      completedSetIds.push(set.id);
      bonusPct += getSetCompletionBonusPct(set.id);
    }
  }

  return {
    completedSetIds,
    bonusPct,
    multiplier: 1 + bonusPct / 100,
  };
}

export function applyMoneyBoost(amount: number, multiplier: number): number {
  if (amount <= 0) return 0;
  return Math.round(amount * multiplier);
}

