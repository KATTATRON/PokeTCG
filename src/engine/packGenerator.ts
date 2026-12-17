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

function generateCelebration30Pack(
  set: SetConfig,
  ownedCollection: Record<string, number>
): GeneratedPackResult {
  const commons = set.cards.filter((c) => c.rarity === 'Common');
  const rares = set.cards.filter((c) => c.rarity === 'Rare');
  const pikachus = set.cards.filter((c) => c.rarity === 'Pikachu Rare');
  const doubleRares = set.cards.filter((c) => c.rarity === 'Double Rare');
  const irs = set.cards.filter((c) => c.rarity === 'Illustration Rare');
  const sirs = set.cards.filter((c) => c.rarity === 'Special Illustration Rare');
  const frs = set.cards.filter((c) => c.rarity === 'Futuristic Rare');
  const rgbs = set.cards.filter((c) => c.rarity === 'RGB Rare');
  const classics = set.cards.filter((c) => c.rarity === 'Classic Collection');

  const usedIds = new Set<string>();
  const rawCards: Card[] = [];

  // Slot 1: Base Foil (Main Set Common)
  rawCards.push(...pickUniqueFromPool(commons, 1, usedIds));

  // Slot 2: Base Foil (Main Set Common or Rare)
  const slot2Pool = Math.random() < 0.3 ? rares : commons;
  rawCards.push(...pickUniqueFromPool(slot2Pool, 1, usedIds));

  // Slot 3: Illustration Rare (15.00%) / Classic Collection (7.50%) / Main Foil
  const r3 = Math.random();
  if (r3 < 0.15) {
    rawCards.push(...pickUniqueFromPool(irs, 1, usedIds));
  } else if (r3 < 0.15 + 0.075) {
    rawCards.push(...pickUniqueFromPool(classics, 1, usedIds));
  } else {
    const fallback3 = Math.random() < 0.35 ? rares : commons;
    rawCards.push(...pickUniqueFromPool(fallback3, 1, usedIds));
  }

  // Slot 4: Main Hit Slot (RGB Rare 0.05% [1/2,000] | Futuristic Rare 0.35% | SIR 2.50% | Double Rare 21.02% | Rare)
  const r4 = Math.random();
  if (r4 < 0.0005) {
    rawCards.push(...pickUniqueFromPool(rgbs, 1, usedIds));
  } else if (r4 < 0.0005 + 0.0035) {
    rawCards.push(...pickUniqueFromPool(frs, 1, usedIds));
  } else if (r4 < 0.0005 + 0.0035 + 0.025) {
    rawCards.push(...pickUniqueFromPool(sirs, 1, usedIds));
  } else if (r4 < 0.0005 + 0.0035 + 0.025 + 0.2102) {
    rawCards.push(...pickUniqueFromPool(doubleRares, 1, usedIds));
  } else {
    rawCards.push(...pickUniqueFromPool(rares, 1, usedIds));
  }

  // Slot 5 (Last): Guaranteed Pikachu Rare (100% — 1 of 30 equal odds)
  rawCards.push(...pickUniqueFromPool(pikachus, 1, usedIds));

  const seenInPack = new Set<string>();
  const pulledCards: PulledCard[] = rawCards.map((card, idx) => {
    const alreadyOwned = (ownedCollection[card.id] ?? 0) > 0;
    const isNew = !alreadyOwned && !seenInPack.has(card.id);
    seenInPack.add(card.id);
    return {
      pullId: `${set.id}-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
      card,
      isNew,
    };
  });

  return {
    cards: pulledCards,
    isGodPack: false,
    hasDoubleHit: false,
  };
}

function generateBaseSet2Pack(
  set: SetConfig,
  ownedCollection: Record<string, number>
): GeneratedPackResult {
  const commons = set.cards.filter((c) => c.rarity === 'Common');
  const energies = set.cards.filter((c) => c.rarity === 'Energy');
  const uncommons = set.cards.filter((c) => c.rarity === 'Uncommon');
  const rares = set.cards.filter((c) => c.rarity === 'Rare');
  const holos = set.cards.filter((c) => c.rarity === 'Rare Holo');

  const usedIds = new Set<string>();
  const rawCards: Card[] = [];

  // Slots 1–2: Commons (#65–#100 Pokémon & #118–#123 Trainers)
  rawCards.push(...pickUniqueFromPool(commons, 2, usedIds));

  // Slot 3: 50% Common / 50% Basic Energy (#125–#130)
  const slot3Pool = Math.random() < 0.5 ? energies : commons;
  rawCards.push(...pickUniqueFromPool(slot3Pool, 1, usedIds));

  // Slots 4–5: Uncommons (#33–#64 Pokémon, #109–#117 Trainers, #124 DCE)
  rawCards.push(...pickUniqueFromPool(uncommons, 2, usedIds));

  // Slot 6 (Final / Hit Slot): 8% Rare Holo (#1–#20) / 92% Non-Holo Rare (#21–#32, #101–#108)
  const isHolo = Math.random() < set.slotRules.rareHoloUpgradeChance;
  rawCards.push(...pickUniqueFromPool(isHolo ? holos : rares, 1, usedIds));

  const seenInPack = new Set<string>();
  const pulledCards: PulledCard[] = rawCards.map((card, idx) => {
    const alreadyOwned = (ownedCollection[card.id] ?? 0) > 0;
    const isNew = !alreadyOwned && !seenInPack.has(card.id);
    seenInPack.add(card.id);
    return {
      pullId: `${set.id}-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
      card,
      isNew,
    };
  });

  return {
    cards: pulledCards,
    isGodPack: false,
    hasDoubleHit: false,
  };
}

function generateTeamRocketPack(
  set: SetConfig,
  ownedCollection: Record<string, number>
): GeneratedPackResult {
  const commons = set.cards.filter((c) => c.rarity === 'Common');
  const uncommons = set.cards.filter((c) => c.rarity === 'Uncommon');
  const rares = set.cards.filter((c) => c.rarity === 'Rare');
  const holos = set.cards.filter(
    (c) => c.rarity === 'Rare Holo' || c.rarity === 'Secret Rare'
  );

  const usedIds = new Set<string>();
  const rawCards: Card[] = [];

  // Slots 1–3: Commons (#49–#70 Pokémon & #78–#79 Trainers — No Basic Energies)
  rawCards.push(...pickUniqueFromPool(commons, 3, usedIds));

  // Slots 4–5: Uncommons (#32–#48 Pokémon, #73–#77 Trainers, #81–#82 Special Energies)
  rawCards.push(...pickUniqueFromPool(uncommons, 2, usedIds));

  // Slot 6 (Final / Hit Slot): 8% Rare Holo (#1–#17) + Secret Rare (#83/82) / 92% Non-Holo Rare (#18–#31, #71–#72, #80)
  const isHolo = Math.random() < set.slotRules.rareHoloUpgradeChance;
  rawCards.push(...pickUniqueFromPool(isHolo ? holos : rares, 1, usedIds));

  const seenInPack = new Set<string>();
  const pulledCards: PulledCard[] = rawCards.map((card, idx) => {
    const alreadyOwned = (ownedCollection[card.id] ?? 0) > 0;
    const isNew = !alreadyOwned && !seenInPack.has(card.id);
    seenInPack.add(card.id);
    return {
      pullId: `${set.id}-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
      card,
      isNew,
    };
  });

  return {
    cards: pulledCards,
    isGodPack: false,
    hasDoubleHit: false,
  };
}

export function generatePack(
  set: SetConfig,
  ownedCollection: Record<string, number>
): GeneratedPackResult {
  if (set.packGeneratorMode === 'celebration30') {
    return generateCelebration30Pack(set, ownedCollection);
  }
  if (set.packGeneratorMode === 'base4') {
    return generateBaseSet2Pack(set, ownedCollection);
  }
  if (set.packGeneratorMode === 'base5') {
    return generateTeamRocketPack(set, ownedCollection);
  }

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
    // God Pack scaled to set.cardsPerPack (Rare Holos are ALWAYS last!)
    const holoCount = Math.min(holos.length, set.cardsPerPack >= 11 ? 5 : 4);
    const rareCount = Math.max(0, set.cardsPerPack - holoCount);
    const rarePicks = rareCount > 0 ? pickUniqueFromPool(rares, rareCount, usedIds) : [];
    const holoPicks = pickUniqueFromPool(holos, holoCount, usedIds);

    for (const c of rarePicks) rawCards.push({ card: c, isGodPackCard: true });
    for (const c of holoPicks) rawCards.push({ card: c, isGodPackCard: true });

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

  // Standard pack with the Rare / Holo Rare ALWAYS last:
  const commonPicks = pickUniqueFromPool(commons, set.slotRules.commons, usedIds);
  for (const c of commonPicks) rawCards.push({ card: c });

  if (set.slotRules.energyOrTrainer > 0) {
    const etPicks = pickUniqueFromPool(
      energyOrTrainers.length > 0 ? energyOrTrainers : commons,
      set.slotRules.energyOrTrainer,
      usedIds
    );
    for (const c of etPicks) rawCards.push({ card: c });
  }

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

  const upgradedToHolo = Math.random() < set.slotRules.rareHoloUpgradeChance;
  const finalePool = upgradedToHolo ? holos : rares;
  const [finaleCard] = pickUniqueFromPool(finalePool, 1, usedIds);
  rawCards.push({ card: finaleCard });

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
