export type CardRarity = 'Common' | 'Uncommon' | 'Rare' | 'Rare Holo' | 'Energy';

export type CardSupertype = 'Pokémon' | 'Trainer' | 'Energy';

export interface Card {
  id: string;
  setId: string;
  number: number;
  name: string;
  supertype: CardSupertype;
  rarity: CardRarity;
  types?: string[];
  hp?: string;
  imageUrl: string;
  imageUrlSmall: string;
  sellValue: number;
  pullWeight?: number;
  isChase?: boolean;
}

export interface PackSlotDistribution {
  commons: number;
  uncommons: number;
  energyOrTrainer: number;
  rareHoloUpgradeChance: number; // e.g., 0.34 (34% chance Rare upgrades to Rare Holo)
  godPackChance: number; // e.g., 0.015 (1.5% chance for a God Pack!)
  doubleHitChance: number; // e.g., 0.12 (12% chance an Uncommon slot upgrades to a bonus Rare/Holo!)
}

export interface SetConfig {
  id: string;
  name: string;
  shortName: string;
  releaseYear: number;
  totalCards: number;
  packPrice: number;
  alwaysFree?: boolean;
  cardsPerPack: number;
  packImage: string;
  badgeText: string;
  description: string;
  slotRules: PackSlotDistribution;
  cards: Card[];
}

export interface PulledCard {
  pullId: string;
  card: Card;
  isNew: boolean;
  isGodPackCard?: boolean;
  isBonusHit?: boolean;
}

export interface PlayerStats {
  packsOpened: number;
  totalCardsPulled: number;
  holosPulled: number;
  chasePulled: number;
  godPacksPulled: number;
  totalCoinsEarned: number;
  totalCoinsSpent: number;
  stipendsClaimed: number;
}

export interface GameState {
  coins: number;
  freePacksAvailable: Record<string, boolean>; // setId -> true if first free pack not yet claimed
  collection: Record<string, number>; // cardId -> quantity owned
  stats: PlayerStats;
  lastStipendAt: number | null;
}
