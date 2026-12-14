import type { Card, PulledCard, SetConfig } from '../types/tcg';

function weightedPick<T extends { pullWeight?: number }>(pool: T[]): T {
  const totalWeight = pool.reduce((sum, item) => sum + (item.pullWeight ?? 1), 0);
  let r = Math.random() * totalWeight;
  for (const item of pool) {
    r -= item.pullWeight ?? 1;
    if (r <= 0) return item;
  }
  return pool[pool.length - 1];
}

function pickUniqueFromPool(pool: Card[], count: number, excludeIds: Set<string>): Card[] {
  const picked: Card[] = [];
  const available = pool.filter((c) => !excludeIds.has(c.id));

  for (let i = 0; i < count; i++) {
    const source = available.length > 0 ? available : pool;
    const chosen = weightedPick(source);
    picked.push(chosen);
    excludeIds.add(chosen.id);
    const idx = available.findIndex((c) => c.id === chosen.id);
    if (idx !== -1) available.splice(idx, 1);
  }
  return picked;
}

export interface GeneratedPackResult {
  cards: PulledCard[];
  isGodPack: boolean;
  hasDoubleHit: boolean;
}

export function generatePack(
  set: SetConfig,
  ownedCollection: Record<string, number>
): GeneratedPackResult {
  const commons = set.cards.filter((c) => c.rarity === 'Common');
  const uncommons = set.cards.filter((c) => c.rarity === 'Uncommon');
  const rares = set.cards.filter((c) => c.rarity === 'Rare');
  const holos = set.cards.filter((c) => c.rarity === 'Rare Holo');
  const energyOrTrainers = set.cards.filter(
    (c) =>
      c.supertype === 'Energy' ||
      (c.supertype === 'Trainer' && (c.rarity === 'Common' || c.rarity === 'Uncommon'))
  );

  const isGodPack = Math.random() < set.slotRules.godPackChance;
  const usedIds = new Set<string>();
  const rawCards: Array<{ card: Card; isGodPackCard?: boolean; isBonusHit?: boolean }> = [];

  if (isGodPack) {
    // God Pack (6 cards): 2 Non-Holo Rares + 3 Rare Holos + 1 Common as the last card
    const rarePicks = pickUniqueFromPool(rares, 2, usedIds);
    const holoPicks = pickUniqueFromPool(holos, 3, usedIds);
    const [finalCommon] = pickUniqueFromPool(commons, 1, usedIds);

    for (const c of rarePicks) rawCards.push({ card: c, isGodPackCard: true });
    for (const c of holoPicks) rawCards.push({ card: c, isGodPackCard: true });
    rawCards.push({ card: finalCommon });

    const seenInPack = new Set<string>();
    return {
      isGodPack: true,
      hasDoubleHit: true,
      cards: rawCards.map((entry, idx) => {
        const alreadyOwned = (ownedCollection[entry.card.id] ?? 0) > 0;
        const isNew = !alreadyOwned && !seenInPack.has(entry.card.id);
        seenInPack.add(entry.card.id);
        return {
          pullId: `${set.id}-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
          card: entry.card,
          isNew,
          isGodPackCard: entry.isGodPackCard,
        };
      }),
    };
  }

  // Standard 6-card pack with the last card ALWAYS a Common:
  // 1. Pick Commons (reserve the last one for the final slot)
  const commonCount = Math.max(1, set.slotRules.commons);
  const commonPicks = pickUniqueFromPool(commons, commonCount, usedIds);
  const leadingCommons = commonPicks.slice(0, -1);
  const finalCommon = commonPicks[commonPicks.length - 1];

  for (const c of leadingCommons) rawCards.push({ card: c });

  // 2. Energy / Trainer slot
  const etPicks = pickUniqueFromPool(
    energyOrTrainers.length > 0 ? energyOrTrainers : commons,
    set.slotRules.energyOrTrainer,
    usedIds
  );
  for (const c of etPicks) rawCards.push({ card: c });

  // 3. Uncommons (with Double-Hit chance on the final uncommon slot)
  const hasDoubleHit = Math.random() < set.slotRules.doubleHitChance;
  const normalUncommonCount = hasDoubleHit
    ? Math.max(0, set.slotRules.uncommons - 1)
    : set.slotRules.uncommons;

  const uncommonPicks = pickUniqueFromPool(uncommons, normalUncommonCount, usedIds);
  for (const c of uncommonPicks) rawCards.push({ card: c });

  if (hasDoubleHit) {
    const bonusIsHolo = Math.random() < set.slotRules.rareHoloUpgradeChance;
    const bonusPool = bonusIsHolo ? holos : rares;
    const [bonusCard] = pickUniqueFromPool(bonusPool, 1, usedIds);
    rawCards.push({ card: bonusCard, isBonusHit: true });
  }

  // 4. Guaranteed Rare / Holo Rare slot (before the final Common)
  const upgradedToHolo = Math.random() < set.slotRules.rareHoloUpgradeChance;
  const finalePool = upgradedToHolo ? holos : rares;
  const [rareCard] = pickUniqueFromPool(finalePool, 1, usedIds);
  rawCards.push({ card: rareCard });

  // 5. Final slot is ALWAYS a Common
  rawCards.push({ card: finalCommon });

  const seenInPack = new Set<string>();
  const pulledCards: PulledCard[] = rawCards.map((entry, idx) => {
    const alreadyOwned = (ownedCollection[entry.card.id] ?? 0) > 0;
    const isNew = !alreadyOwned && !seenInPack.has(entry.card.id);
    seenInPack.add(entry.card.id);
    return {
      pullId: `${set.id}-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
      card: entry.card,
      isNew,
      isBonusHit: entry.isBonusHit,
    };
  });

  return {
    cards: pulledCards,
    isGodPack: false,
    hasDoubleHit,
  };
}
