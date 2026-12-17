import type { Card, SetConfig } from '../../types/tcg';
import { BASE_SET_CONFIG } from './base1';
import { JUNGLE_SET_CONFIG } from './base2';
import { FOSSIL_SET_CONFIG } from './base3';
import { BASE_SET_2_CONFIG } from './base4';
import { TEAM_ROCKET_CONFIG } from './base5';
import { CELEBRATION_30_CONFIG } from './30c';

/**
 * Modular Set Registry.
 * To add a new expansion, create its config in `src/data/sets/<setId>.ts`
 * and register it in the `SETS` array below.
 */
export const SETS: SetConfig[] = [
  BASE_SET_CONFIG,
  JUNGLE_SET_CONFIG,
  FOSSIL_SET_CONFIG,
  BASE_SET_2_CONFIG,
  TEAM_ROCKET_CONFIG,
  CELEBRATION_30_CONFIG,
];

export const SETS_BY_ID: Record<string, SetConfig> = Object.fromEntries(
  SETS.map((set) => [set.id, set])
);

export const CARDS_BY_ID: Record<string, Card> = Object.fromEntries(
  SETS.flatMap((set) => set.cards.map((card) => [card.id, card]))
);

export function getSetById(setId: string): SetConfig | undefined {
  return SETS_BY_ID[setId];
}

export function getCardById(cardId: string): Card | undefined {
  return CARDS_BY_ID[cardId];
}
