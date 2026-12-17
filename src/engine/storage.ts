import { CARDS_BY_ID, SETS } from '../data/sets';
import type { Card, GameState, SetConfig } from '../types/tcg';

const STORAGE_KEY = 'pokevault_tcg_state_v1';
const WIPE_VERSION_KEY = 'pokevault_wipe_version';
const CURRENT_WIPE_VERSION = '2026-12-15-force-wipe-1';

const BASE4_WIPE_KEY = 'pokevault_base4_wipe_version';
const CURRENT_BASE4_WIPE_VERSION = '2026-12-17-base4-reset-1';

const CHANGELOG_SEEN_KEY = 'pokevault_changelog_seen_version';
export const CURRENT_UPDATE_VERSION = 'v1.20';

export const STIPEND_AMOUNT = 120;

export function getDefaultUnlockedSetIds(): string[] {
  return SETS.filter((s) => (s.unlockCost ?? 0) <= 0).map((s) => s.id);
}

export function isSetUnlocked(set: SetConfig, unlockedSetIds?: string[]): boolean {
  if ((set.unlockCost ?? 0) <= 0) return true;
  return Array.isArray(unlockedSetIds) && unlockedSetIds.includes(set.id);
}

export const AUTO_OPEN_UNLOCK_PRICE = 50000;
export const AUTO_OPEN_TIERS: Array<{
  tier: 0 | 1 | 2 | 3;
  seconds: number;
  upgradeCost: number | null;
  label: string;
}> = [
  { tier: 0, seconds: 8, upgradeCost: 25000, label: 'Base (8s)' },
  { tier: 1, seconds: 7, upgradeCost: 50000, label: 'Tier 1 (7s)' },
  { tier: 2, seconds: 6, upgradeCost: 75000, label: 'Tier 2 (6s)' },
  { tier: 3, seconds: 5, upgradeCost: null, label: 'Max (5s)' },
];

export function getAutoOpenSeconds(tier: number): number {
  const found = AUTO_OPEN_TIERS.find((t) => t.tier === tier);
  return found ? found.seconds : 8;
}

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
    autoOpenUnlocked: false,
    autoOpenSpeedTier: 0,
    unlockedSetIds: getDefaultUnlockedSetIds(),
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
      localStorage.setItem(BASE4_WIPE_KEY, CURRENT_BASE4_WIPE_VERSION);
      return fresh;
    }

    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(BASE4_WIPE_KEY, CURRENT_BASE4_WIPE_VERSION);
      return createInitialGameState();
    }
    const parsed = JSON.parse(raw) as Partial<GameState>;
    const initial = createInitialGameState();
    const rawTier = typeof parsed.autoOpenSpeedTier === 'number' ? parsed.autoOpenSpeedTier : 0;
    const clampedTier = Math.max(0, Math.min(3, Math.floor(rawTier))) as 0 | 1 | 2 | 3;
    const savedUnlocked = Array.isArray(parsed.unlockedSetIds)
      ? parsed.unlockedSetIds.filter((id): id is string => typeof id === 'string')
      : [];
    let mergedUnlocked = Array.from(new Set([...initial.unlockedSetIds, ...savedUnlocked]));

    let collection =
      parsed.collection && typeof parsed.collection === 'object' ? { ...parsed.collection } : {};
    let gradingSubmissions = Array.isArray(parsed.gradingSubmissions)
      ? parsed.gradingSubmissions
      : [];
    let gradedSlabs = Array.isArray(parsed.gradedSlabs) ? parsed.gradedSlabs : [];

    // One-time wipe of ONLY Base Set 2 (base4) cards & unlock state, keeping everything else intact
    const appliedBase4Wipe = localStorage.getItem(BASE4_WIPE_KEY);
    const needsBase4Wipe = appliedBase4Wipe !== CURRENT_BASE4_WIPE_VERSION;
    if (needsBase4Wipe) {
      const cleanedCollection: Record<string, number> = {};
      for (const [cardId, qty] of Object.entries(collection)) {
        if (!cardId.startsWith('base4-') && CARDS_BY_ID[cardId]?.setId !== 'base4') {
          cleanedCollection[cardId] = qty;
        }
      }
      collection = cleanedCollection;

      gradedSlabs = gradedSlabs.filter(
        (slab) => slab.setId !== 'base4' && !slab.cardId.startsWith('base4-')
      );

      gradingSubmissions = gradingSubmissions
        .map((sub) => {
          const remainingCards = sub.cards.filter(
            (c) => c.setId !== 'base4' && !c.cardId.startsWith('base4-')
          );
          if (remainingCards.length === sub.cards.length) return sub;
          if (remainingCards.length === 0) return null;
          return {
            ...sub,
            cards: remainingCards,
            totalFee: remainingCards.length * sub.feePerCard,
          };
        })
        .filter((sub): sub is NonNullable<typeof sub> => sub !== null);

      mergedUnlocked = mergedUnlocked.filter((id) => id !== 'base4');
    }

    const state: GameState = {
      coins: typeof parsed.coins === 'number' ? Math.max(0, parsed.coins) : initial.coins,
      freePacksAvailable: {
        ...initial.freePacksAvailable,
        ...(parsed.freePacksAvailable ?? {}),
      },
      collection,
      stats: {
        ...initial.stats,
        ...(parsed.stats ?? {}),
      },
      lastStipendAt: parsed.lastStipendAt ?? null,
      gradingSubmissions,
      gradedSlabs,
      autoOpenUnlocked: Boolean(parsed.autoOpenUnlocked),
      autoOpenSpeedTier: clampedTier,
      unlockedSetIds: mergedUnlocked,
    };

    if (needsBase4Wipe) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      localStorage.setItem(BASE4_WIPE_KEY, CURRENT_BASE4_WIPE_VERSION);
    }

    return state;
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
  base1: 5,
  base2: 5,
  base3: 5,
  base4: 5,
  base5: 5,
  '30c': 25,
};

export const GRADED_HIT_BASE_BONUS_PCT: Record<string, number> = {
  base1: 5,
  base2: 5,
  base3: 5,
  base4: 5,
  base5: 5,
  '30c': 10,
};

export const RGB_MEW_GRADE_TEN_BONUS_PCT = 5;

export function isGradedHitCard(card: Card): boolean {
  if (card.setId === '30c') {
    return (
      card.rarity === 'Illustration Rare' ||
      card.rarity === 'Special Illustration Rare' ||
      card.rarity === 'Classic Collection'
    );
  }
  return card.rarity === 'Rare Holo' || card.rarity === 'Secret Rare';
}

export function isExtraGradedBonusCard(card: Card): boolean {
  return card.setId === '30c' && card.rarity === 'RGB Rare';
}

export function getGradedHitCardsForSet(set: SetConfig): Card[] {
  return set.cards.filter(isGradedHitCard);
}

export function getExtraGradedBonusCardsForSet(set: SetConfig): Card[] {
  return set.cards.filter(isExtraGradedBonusCard);
}

export interface GradedBinderSetStatus {
  setId: string;
  setName: string;
  shortName: string;
  hitCards: Card[];
  extraBonusCards: Card[];
  totalHits: number;
  gradedAnyCount: number;
  qualifiedCount: number;
  tenCount: number;
  rgbTenCount: number;
  rgbBonusPct: number;
  isAllEightPlus: boolean;
  baseBonusPct: number;
  tenBonusPct: number;
  setActiveBonusPct: number;
  activeBonusPct: number;
  potentialBonusPct: number;
  maxPossibleBonusPct: number;
}

export function getGradedBinderStatus(
  gradedSlabs: GameState['gradedSlabs'] = []
): GradedBinderSetStatus[] {
  const bestGradeByCardId: Record<string, number> = {};
  for (const slab of gradedSlabs) {
    const prev = bestGradeByCardId[slab.cardId] ?? 0;
    if (slab.grade > prev) {
      bestGradeByCardId[slab.cardId] = slab.grade;
    }
  }

  return SETS.map((set) => {
    const hitCards = getGradedHitCardsForSet(set);
    const extraBonusCards = getExtraGradedBonusCardsForSet(set);
    let gradedAnyCount = 0;
    let qualifiedCount = 0;
    let tenCount = 0;
    let rgbTenCount = 0;

    for (const card of hitCards) {
      const best = bestGradeByCardId[card.id] ?? 0;
      if (best >= 1) gradedAnyCount += 1;
      if (best >= 8) qualifiedCount += 1;
      if (best === 10) {
        tenCount += 1;
      }
    }

    for (const card of extraBonusCards) {
      const best = bestGradeByCardId[card.id] ?? 0;
      if (best === 10) {
        rgbTenCount += 1;
      }
    }

    const totalHits = hitCards.length;
    const isAllEightPlus = totalHits > 0 && qualifiedCount >= totalHits;
    const baseBonusPct = GRADED_HIT_BASE_BONUS_PCT[set.id] ?? 5;
    const tenBonusPct = tenCount * 1;
    const rgbBonusPct = rgbTenCount * RGB_MEW_GRADE_TEN_BONUS_PCT;
    const setActiveBonusPct = isAllEightPlus ? baseBonusPct + tenBonusPct : 0;
    const activeBonusPct = setActiveBonusPct + rgbBonusPct;

    const maxPossibleBonusPct =
      baseBonusPct +
      totalHits * 1 +
      extraBonusCards.length * RGB_MEW_GRADE_TEN_BONUS_PCT;

    return {
      setId: set.id,
      setName: set.name,
      shortName: set.shortName,
      hitCards,
      extraBonusCards,
      totalHits,
      gradedAnyCount,
      qualifiedCount,
      tenCount,
      rgbTenCount,
      rgbBonusPct,
      isAllEightPlus,
      baseBonusPct,
      tenBonusPct,
      setActiveBonusPct,
      activeBonusPct,
      potentialBonusPct: baseBonusPct + tenBonusPct + rgbBonusPct,
      maxPossibleBonusPct,
    };
  });
}

export interface MoneyBoostInfo {
  completedSetIds: string[];
  gradedCompletedSetIds: string[];
  ungradedBonusPct: number;
  gradedBonusPct: number;
  gradedSets: GradedBinderSetStatus[];
  bonusPct: number;
  multiplier: number;
}

export function getSetCompletionBonusPct(setId: string): number {
  return SET_COMPLETION_BONUS_PCT[setId] ?? 5;
}

export function getMoneyBoostInfo(
  collection: Record<string, number>,
  gradedSlabs: GameState['gradedSlabs'] = []
): MoneyBoostInfo {
  const slabCardIds = new Set(gradedSlabs.map((s) => s.cardId));
  const completedSetIds: string[] = [];
  let ungradedBonusPct = 0;

  for (const set of SETS) {
    const isComplete = set.cards.every(
      (c) => (collection[c.id] ?? 0) > 0 || slabCardIds.has(c.id)
    );
    if (isComplete) {
      completedSetIds.push(set.id);
      ungradedBonusPct += getSetCompletionBonusPct(set.id);
    }
  }

  const gradedSets = getGradedBinderStatus(gradedSlabs);
  const gradedCompletedSetIds = gradedSets
    .filter((s) => s.isAllEightPlus)
    .map((s) => s.setId);
  const gradedBonusPct = gradedSets.reduce(
    (sum, s) => sum + s.activeBonusPct,
    0
  );
  const bonusPct = ungradedBonusPct + gradedBonusPct;

  return {
    completedSetIds,
    gradedCompletedSetIds,
    ungradedBonusPct,
    gradedBonusPct,
    gradedSets,
    bonusPct,
    multiplier: 1 + bonusPct / 100,
  };
}

export function applyMoneyBoost(amount: number, multiplier: number): number {
  if (amount <= 0) return 0;
  return Math.round(amount * multiplier);
}
