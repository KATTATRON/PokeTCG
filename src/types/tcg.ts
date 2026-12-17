export type CardRarity =
  | 'Common'
  | 'Uncommon'
  | 'Rare'
  | 'Rare Holo'
  | 'Secret Rare'
  | 'Energy'
  | 'Pikachu Rare'
  | 'Double Rare'
  | 'Illustration Rare'
  | 'Special Illustration Rare'
  | 'Futuristic Rare'
  | 'RGB Rare'
  | 'Classic Collection';

export type CardSupertype = 'Pokémon' | 'Trainer' | 'Energy';

export type CardSubset = 'main' | 'pikachu' | 'secret' | 'classic' | 'rgb';

export interface Card {
  id: string;
  setId: string;
  number: number;
  displayNumber?: string;
  name: string;
  subtitle?: string;
  supertype: CardSupertype;
  rarity: CardRarity;
  subset?: CardSubset;
  rgbChannel?: 'R' | 'G' | 'B';
  types?: string[];
  hp?: string;
  imageUrl: string;
  imageUrlSmall: string;
  sellValue: number;
  pullWeight?: number;
  isChase?: boolean;
  isAllFoil?: boolean;
}

export interface PackSlotDistribution {
  commons: number;
  uncommons: number;
  energyOrTrainer: number;
  rareHoloUpgradeChance: number;
  godPackChance: number;
  doubleHitChance: number;
}

export interface PullRateSummaryRow {
  label: string;
  odds: string;
  highlight?: boolean;
}

export interface PackArtVariant {
  id: string;
  label: string;
  colorLabel: string;
  image: string;
  glowClass?: string;
}

export interface SetConfig {
  id: string;
  name: string;
  shortName: string;
  releaseYear: number;
  releaseDate?: string;
  totalCards: number;
  unlockCost?: number;
  packPrice: number;
  alwaysFree?: boolean;
  cardsPerPack: number;
  packSubtitle?: string;
  packImage: string;
  packArtVariants?: PackArtVariant[];
  badgeText: string;
  description: string;
  allFoil?: boolean;
  packGeneratorMode?: 'standard' | 'celebration30' | 'base4' | 'base5';
  pullRateSummary?: PullRateSummaryRow[];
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

export type GradingScale = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface GradingSubmissionCard {
  itemId: string;
  cardId: string;
  setId: string;
}

export interface GradingSubmission {
  submissionId: string;
  cards: GradingSubmissionCard[];
  feePerCard: number;
  totalFee: number;
  tierLabel: string;
  durationMs: number;
  submittedAt: number;
  completesAt: number;
}

export interface GradedSlab {
  slabId: string;
  certNumber: string;
  cardId: string;
  setId: string;
  grade: GradingScale;
  multiplier: number;
  gradedValue: number;
  gradedAt: number;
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
  cardsGraded: number;
  gemMintTensPulled: number;
}

export type AutoOpenSpeedTier = 0 | 1 | 2 | 3;

export interface GameState {
  coins: number;
  freePacksAvailable: Record<string, boolean>;
  unlockedSetIds: string[];
  collection: Record<string, number>;
  stats: PlayerStats;
  lastStipendAt: number | null;
  gradingSubmissions: GradingSubmission[];
  gradedSlabs: GradedSlab[];
  autoOpenUnlocked: boolean;
  autoOpenSpeedTier: AutoOpenSpeedTier;
}
