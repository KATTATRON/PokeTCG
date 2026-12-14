import type { Card, SetConfig } from '../../types/tcg';
import { BASE_SET_CONFIG } from './base1';

/**
 * Modular Set Registry.
 * To add a new expansion (e.g., Jungle, Fossil), create its config in `src/data/sets/<setId>.ts`
 * and register it in the `SETS` array below.
 */
export const SETS: SetConfig[] = [BASE_SET_CONFIG];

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
