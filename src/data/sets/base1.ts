import type { SetConfig } from '../../types/tcg';

export const BASE_SET_CONFIG: SetConfig = {
  id: 'base1',
  name: 'Base Set (Unlimited)',
  shortName: 'Base Set',
  releaseYear: 1999,
  totalCards: 102,
  unlockCost: 0,
  packPrice: 0,
  alwaysFree: true,
  cardsPerPack: 6,
  packImage: '/images/packs/base-set-charizard.png',
  badgeText: '102 CARDS • CLASSIC 1999',
  description:
    'The iconic 1999 Unlimited Base Set featuring Charizard, Blastoise, and Venusaur. 6 cards per pack — always free to rip!',
  slotRules: {
    commons: 2,
    uncommons: 2,
    energyOrTrainer: 1,
    rareHoloUpgradeChance: 0.08,
    godPackChance: 0.0005,
    doubleHitChance: 0,
  },
  cards: [
  {
    "id": "base1-1",
    "setId": "base1",
    "number": 1,
    "name": "Alakazam",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base1/1.webp",
    "imageUrlSmall": "/images/cards/base1/1_sm.webp",
    "sellValue": 320,
    "types": [
      "Psychic"
    ],
    "hp": "80"
  },
  {
    "id": "base1-2",
    "setId": "base1",
    "number": 2,
    "name": "Blastoise",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base1/2.webp",
    "imageUrlSmall": "/images/cards/base1/2_sm.webp",
    "sellValue": 650,
    "types": [
      "Water"
    ],
    "hp": "100",
    "pullWeight": 0.8,
    "isChase": true
  },
  {
    "id": "base1-3",
    "setId": "base1",
    "number": 3,
    "name": "Chansey",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base1/3.webp",
    "imageUrlSmall": "/images/cards/base1/3_sm.webp",
    "sellValue": 210,
    "types": [
      "Colorless"
    ],
    "hp": "120"
  },
  {
    "id": "base1-4",
    "setId": "base1",
    "number": 4,
    "name": "Charizard",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base1/4.webp",
    "imageUrlSmall": "/images/cards/base1/4_sm.webp",
    "sellValue": 1200,
    "types": [
      "Fire"
    ],
    "hp": "120",
    "pullWeight": 0.604167,
    "isChase": true
  },
  {
    "id": "base1-5",
    "setId": "base1",
    "number": 5,
    "name": "Clefairy",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base1/5.webp",
    "imageUrlSmall": "/images/cards/base1/5_sm.webp",
    "sellValue": 190,
    "types": [
      "Colorless"
    ],
    "hp": "40"
  },
  {
    "id": "base1-6",
    "setId": "base1",
    "number": 6,
    "name": "Gyarados",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base1/6.webp",
    "imageUrlSmall": "/images/cards/base1/6_sm.webp",
    "sellValue": 290,
    "types": [
      "Water"
    ],
    "hp": "100"
  },
  {
    "id": "base1-7",
    "setId": "base1",
    "number": 7,
    "name": "Hitmonchan",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base1/7.webp",
    "imageUrlSmall": "/images/cards/base1/7_sm.webp",
    "sellValue": 200,
    "types": [
      "Fighting"
    ],
    "hp": "70"
  },
  {
    "id": "base1-8",
    "setId": "base1",
    "number": 8,
    "name": "Machamp",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base1/8.webp",
    "imageUrlSmall": "/images/cards/base1/8_sm.webp",
    "sellValue": 220,
    "types": [
      "Fighting"
    ],
    "hp": "100"
  },
  {
    "id": "base1-9",
    "setId": "base1",
    "number": 9,
    "name": "Magneton",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base1/9.webp",
    "imageUrlSmall": "/images/cards/base1/9_sm.webp",
    "sellValue": 180,
    "types": [
      "Lightning"
    ],
    "hp": "60"
  },
  {
    "id": "base1-10",
    "setId": "base1",
    "number": 10,
    "name": "Mewtwo",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base1/10.webp",
    "imageUrlSmall": "/images/cards/base1/10_sm.webp",
    "sellValue": 360,
    "types": [
      "Psychic"
    ],
    "hp": "60"
  },
  {
    "id": "base1-11",
    "setId": "base1",
    "number": 11,
    "name": "Nidoking",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base1/11.webp",
    "imageUrlSmall": "/images/cards/base1/11_sm.webp",
    "sellValue": 260,
    "types": [
      "Grass"
    ],
    "hp": "90"
  },
  {
    "id": "base1-12",
    "setId": "base1",
    "number": 12,
    "name": "Ninetales",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base1/12.webp",
    "imageUrlSmall": "/images/cards/base1/12_sm.webp",
    "sellValue": 200,
    "types": [
      "Fire"
    ],
    "hp": "80"
  },
  {
    "id": "base1-13",
    "setId": "base1",
    "number": 13,
    "name": "Poliwrath",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base1/13.webp",
    "imageUrlSmall": "/images/cards/base1/13_sm.webp",
    "sellValue": 175,
    "types": [
      "Water"
    ],
    "hp": "90"
  },
  {
    "id": "base1-14",
    "setId": "base1",
    "number": 14,
    "name": "Raichu",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base1/14.webp",
    "imageUrlSmall": "/images/cards/base1/14_sm.webp",
    "sellValue": 280,
    "types": [
      "Lightning"
    ],
    "hp": "80"
  },
  {
    "id": "base1-15",
    "setId": "base1",
    "number": 15,
    "name": "Venusaur",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base1/15.webp",
    "imageUrlSmall": "/images/cards/base1/15_sm.webp",
    "sellValue": 850,
    "types": [
      "Grass"
    ],
    "hp": "100",
    "pullWeight": 0.7,
    "isChase": true
  },
  {
    "id": "base1-16",
    "setId": "base1",
    "number": 16,
    "name": "Zapdos",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base1/16.webp",
    "imageUrlSmall": "/images/cards/base1/16_sm.webp",
    "sellValue": 340,
    "types": [
      "Lightning"
    ],
    "hp": "90"
  },
  {
    "id": "base1-17",
    "setId": "base1",
    "number": 17,
    "name": "Beedrill",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base1/17.webp",
    "imageUrlSmall": "/images/cards/base1/17_sm.webp",
    "sellValue": 48,
    "types": [
      "Grass"
    ],
    "hp": "80"
  },
  {
    "id": "base1-18",
    "setId": "base1",
    "number": 18,
    "name": "Dragonair",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base1/18.webp",
    "imageUrlSmall": "/images/cards/base1/18_sm.webp",
    "sellValue": 65,
    "types": [
      "Colorless"
    ],
    "hp": "80"
  },
  {
    "id": "base1-19",
    "setId": "base1",
    "number": 19,
    "name": "Dugtrio",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base1/19.webp",
    "imageUrlSmall": "/images/cards/base1/19_sm.webp",
    "sellValue": 48,
    "types": [
      "Fighting"
    ],
    "hp": "70"
  },
  {
    "id": "base1-20",
    "setId": "base1",
    "number": 20,
    "name": "Electabuzz",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base1/20.webp",
    "imageUrlSmall": "/images/cards/base1/20_sm.webp",
    "sellValue": 65,
    "types": [
      "Lightning"
    ],
    "hp": "70"
  },
  {
    "id": "base1-21",
    "setId": "base1",
    "number": 21,
    "name": "Electrode",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base1/21.webp",
    "imageUrlSmall": "/images/cards/base1/21_sm.webp",
    "sellValue": 48,
    "types": [
      "Lightning"
    ],
    "hp": "80"
  },
  {
    "id": "base1-22",
    "setId": "base1",
    "number": 22,
    "name": "Pidgeotto",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base1/22.webp",
    "imageUrlSmall": "/images/cards/base1/22_sm.webp",
    "sellValue": 48,
    "types": [
      "Colorless"
    ],
    "hp": "60"
  },
  {
    "id": "base1-23",
    "setId": "base1",
    "number": 23,
    "name": "Arcanine",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/23.webp",
    "imageUrlSmall": "/images/cards/base1/23_sm.webp",
    "sellValue": 16,
    "types": [
      "Fire"
    ],
    "hp": "100"
  },
  {
    "id": "base1-24",
    "setId": "base1",
    "number": 24,
    "name": "Charmeleon",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/24.webp",
    "imageUrlSmall": "/images/cards/base1/24_sm.webp",
    "sellValue": 24,
    "types": [
      "Fire"
    ],
    "hp": "80"
  },
  {
    "id": "base1-25",
    "setId": "base1",
    "number": 25,
    "name": "Dewgong",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/25.webp",
    "imageUrlSmall": "/images/cards/base1/25_sm.webp",
    "sellValue": 16,
    "types": [
      "Water"
    ],
    "hp": "80"
  },
  {
    "id": "base1-26",
    "setId": "base1",
    "number": 26,
    "name": "Dratini",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/26.webp",
    "imageUrlSmall": "/images/cards/base1/26_sm.webp",
    "sellValue": 16,
    "types": [
      "Colorless"
    ],
    "hp": "40"
  },
  {
    "id": "base1-27",
    "setId": "base1",
    "number": 27,
    "name": "Farfetch'd",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/27.webp",
    "imageUrlSmall": "/images/cards/base1/27_sm.webp",
    "sellValue": 16,
    "types": [
      "Colorless"
    ],
    "hp": "50"
  },
  {
    "id": "base1-28",
    "setId": "base1",
    "number": 28,
    "name": "Growlithe",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/28.webp",
    "imageUrlSmall": "/images/cards/base1/28_sm.webp",
    "sellValue": 16,
    "types": [
      "Fire"
    ],
    "hp": "60"
  },
  {
    "id": "base1-29",
    "setId": "base1",
    "number": 29,
    "name": "Haunter",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/29.webp",
    "imageUrlSmall": "/images/cards/base1/29_sm.webp",
    "sellValue": 16,
    "types": [
      "Psychic"
    ],
    "hp": "60"
  },
  {
    "id": "base1-30",
    "setId": "base1",
    "number": 30,
    "name": "Ivysaur",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/30.webp",
    "imageUrlSmall": "/images/cards/base1/30_sm.webp",
    "sellValue": 24,
    "types": [
      "Grass"
    ],
    "hp": "60"
  },
  {
    "id": "base1-31",
    "setId": "base1",
    "number": 31,
    "name": "Jynx",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/31.webp",
    "imageUrlSmall": "/images/cards/base1/31_sm.webp",
    "sellValue": 16,
    "types": [
      "Psychic"
    ],
    "hp": "70"
  },
  {
    "id": "base1-32",
    "setId": "base1",
    "number": 32,
    "name": "Kadabra",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/32.webp",
    "imageUrlSmall": "/images/cards/base1/32_sm.webp",
    "sellValue": 16,
    "types": [
      "Psychic"
    ],
    "hp": "60"
  },
  {
    "id": "base1-33",
    "setId": "base1",
    "number": 33,
    "name": "Kakuna",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/33.webp",
    "imageUrlSmall": "/images/cards/base1/33_sm.webp",
    "sellValue": 16,
    "types": [
      "Grass"
    ],
    "hp": "80"
  },
  {
    "id": "base1-34",
    "setId": "base1",
    "number": 34,
    "name": "Machoke",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/34.webp",
    "imageUrlSmall": "/images/cards/base1/34_sm.webp",
    "sellValue": 16,
    "types": [
      "Fighting"
    ],
    "hp": "80"
  },
  {
    "id": "base1-35",
    "setId": "base1",
    "number": 35,
    "name": "Magikarp",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/35.webp",
    "imageUrlSmall": "/images/cards/base1/35_sm.webp",
    "sellValue": 16,
    "types": [
      "Water"
    ],
    "hp": "30"
  },
  {
    "id": "base1-36",
    "setId": "base1",
    "number": 36,
    "name": "Magmar",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/36.webp",
    "imageUrlSmall": "/images/cards/base1/36_sm.webp",
    "sellValue": 16,
    "types": [
      "Fire"
    ],
    "hp": "50"
  },
  {
    "id": "base1-37",
    "setId": "base1",
    "number": 37,
    "name": "Nidorino",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/37.webp",
    "imageUrlSmall": "/images/cards/base1/37_sm.webp",
    "sellValue": 16,
    "types": [
      "Grass"
    ],
    "hp": "60"
  },
  {
    "id": "base1-38",
    "setId": "base1",
    "number": 38,
    "name": "Poliwhirl",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/38.webp",
    "imageUrlSmall": "/images/cards/base1/38_sm.webp",
    "sellValue": 16,
    "types": [
      "Water"
    ],
    "hp": "60"
  },
  {
    "id": "base1-39",
    "setId": "base1",
    "number": 39,
    "name": "Porygon",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/39.webp",
    "imageUrlSmall": "/images/cards/base1/39_sm.webp",
    "sellValue": 16,
    "types": [
      "Colorless"
    ],
    "hp": "30"
  },
  {
    "id": "base1-40",
    "setId": "base1",
    "number": 40,
    "name": "Raticate",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/40.webp",
    "imageUrlSmall": "/images/cards/base1/40_sm.webp",
    "sellValue": 16,
    "types": [
      "Colorless"
    ],
    "hp": "60"
  },
  {
    "id": "base1-41",
    "setId": "base1",
    "number": 41,
    "name": "Seel",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/41.webp",
    "imageUrlSmall": "/images/cards/base1/41_sm.webp",
    "sellValue": 16,
    "types": [
      "Water"
    ],
    "hp": "60"
  },
  {
    "id": "base1-42",
    "setId": "base1",
    "number": 42,
    "name": "Wartortle",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/42.webp",
    "imageUrlSmall": "/images/cards/base1/42_sm.webp",
    "sellValue": 24,
    "types": [
      "Water"
    ],
    "hp": "70"
  },
  {
    "id": "base1-43",
    "setId": "base1",
    "number": 43,
    "name": "Abra",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/43.webp",
    "imageUrlSmall": "/images/cards/base1/43_sm.webp",
    "sellValue": 7,
    "types": [
      "Psychic"
    ],
    "hp": "30"
  },
  {
    "id": "base1-44",
    "setId": "base1",
    "number": 44,
    "name": "Bulbasaur",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/44.webp",
    "imageUrlSmall": "/images/cards/base1/44_sm.webp",
    "sellValue": 10,
    "types": [
      "Grass"
    ],
    "hp": "40"
  },
  {
    "id": "base1-45",
    "setId": "base1",
    "number": 45,
    "name": "Caterpie",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/45.webp",
    "imageUrlSmall": "/images/cards/base1/45_sm.webp",
    "sellValue": 7,
    "types": [
      "Grass"
    ],
    "hp": "40"
  },
  {
    "id": "base1-46",
    "setId": "base1",
    "number": 46,
    "name": "Charmander",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/46.webp",
    "imageUrlSmall": "/images/cards/base1/46_sm.webp",
    "sellValue": 10,
    "types": [
      "Fire"
    ],
    "hp": "50"
  },
  {
    "id": "base1-47",
    "setId": "base1",
    "number": 47,
    "name": "Diglett",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/47.webp",
    "imageUrlSmall": "/images/cards/base1/47_sm.webp",
    "sellValue": 7,
    "types": [
      "Fighting"
    ],
    "hp": "30"
  },
  {
    "id": "base1-48",
    "setId": "base1",
    "number": 48,
    "name": "Doduo",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/48.webp",
    "imageUrlSmall": "/images/cards/base1/48_sm.webp",
    "sellValue": 7,
    "types": [
      "Colorless"
    ],
    "hp": "50"
  },
  {
    "id": "base1-49",
    "setId": "base1",
    "number": 49,
    "name": "Drowzee",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/49.webp",
    "imageUrlSmall": "/images/cards/base1/49_sm.webp",
    "sellValue": 7,
    "types": [
      "Psychic"
    ],
    "hp": "50"
  },
  {
    "id": "base1-50",
    "setId": "base1",
    "number": 50,
    "name": "Gastly",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/50.webp",
    "imageUrlSmall": "/images/cards/base1/50_sm.webp",
    "sellValue": 7,
    "types": [
      "Psychic"
    ],
    "hp": "30"
  },
  {
    "id": "base1-51",
    "setId": "base1",
    "number": 51,
    "name": "Koffing",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/51.webp",
    "imageUrlSmall": "/images/cards/base1/51_sm.webp",
    "sellValue": 7,
    "types": [
      "Grass"
    ],
    "hp": "50"
  },
  {
    "id": "base1-52",
    "setId": "base1",
    "number": 52,
    "name": "Machop",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/52.webp",
    "imageUrlSmall": "/images/cards/base1/52_sm.webp",
    "sellValue": 7,
    "types": [
      "Fighting"
    ],
    "hp": "50"
  },
  {
    "id": "base1-53",
    "setId": "base1",
    "number": 53,
    "name": "Magnemite",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/53.webp",
    "imageUrlSmall": "/images/cards/base1/53_sm.webp",
    "sellValue": 7,
    "types": [
      "Lightning"
    ],
    "hp": "40"
  },
  {
    "id": "base1-54",
    "setId": "base1",
    "number": 54,
    "name": "Metapod",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/54.webp",
    "imageUrlSmall": "/images/cards/base1/54_sm.webp",
    "sellValue": 7,
    "types": [
      "Grass"
    ],
    "hp": "70"
  },
  {
    "id": "base1-55",
    "setId": "base1",
    "number": 55,
    "name": "Nidoran ♂",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/55.webp",
    "imageUrlSmall": "/images/cards/base1/55_sm.webp",
    "sellValue": 7,
    "types": [
      "Grass"
    ],
    "hp": "40"
  },
  {
    "id": "base1-56",
    "setId": "base1",
    "number": 56,
    "name": "Onix",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/56.webp",
    "imageUrlSmall": "/images/cards/base1/56_sm.webp",
    "sellValue": 7,
    "types": [
      "Fighting"
    ],
    "hp": "90"
  },
  {
    "id": "base1-57",
    "setId": "base1",
    "number": 57,
    "name": "Pidgey",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/57.webp",
    "imageUrlSmall": "/images/cards/base1/57_sm.webp",
    "sellValue": 7,
    "types": [
      "Colorless"
    ],
    "hp": "40"
  },
  {
    "id": "base1-58",
    "setId": "base1",
    "number": 58,
    "name": "Pikachu",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/58.webp",
    "imageUrlSmall": "/images/cards/base1/58_sm.webp",
    "sellValue": 10,
    "types": [
      "Lightning"
    ],
    "hp": "40"
  },
  {
    "id": "base1-59",
    "setId": "base1",
    "number": 59,
    "name": "Poliwag",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/59.webp",
    "imageUrlSmall": "/images/cards/base1/59_sm.webp",
    "sellValue": 7,
    "types": [
      "Water"
    ],
    "hp": "40"
  },
  {
    "id": "base1-60",
    "setId": "base1",
    "number": 60,
    "name": "Ponyta",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/60.webp",
    "imageUrlSmall": "/images/cards/base1/60_sm.webp",
    "sellValue": 7,
    "types": [
      "Fire"
    ],
    "hp": "40"
  },
  {
    "id": "base1-61",
    "setId": "base1",
    "number": 61,
    "name": "Rattata",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/61.webp",
    "imageUrlSmall": "/images/cards/base1/61_sm.webp",
    "sellValue": 7,
    "types": [
      "Colorless"
    ],
    "hp": "30"
  },
  {
    "id": "base1-62",
    "setId": "base1",
    "number": 62,
    "name": "Sandshrew",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/62.webp",
    "imageUrlSmall": "/images/cards/base1/62_sm.webp",
    "sellValue": 7,
    "types": [
      "Fighting"
    ],
    "hp": "40"
  },
  {
    "id": "base1-63",
    "setId": "base1",
    "number": 63,
    "name": "Squirtle",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/63.webp",
    "imageUrlSmall": "/images/cards/base1/63_sm.webp",
    "sellValue": 10,
    "types": [
      "Water"
    ],
    "hp": "40"
  },
  {
    "id": "base1-64",
    "setId": "base1",
    "number": 64,
    "name": "Starmie",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/64.webp",
    "imageUrlSmall": "/images/cards/base1/64_sm.webp",
    "sellValue": 7,
    "types": [
      "Water"
    ],
    "hp": "60"
  },
  {
    "id": "base1-65",
    "setId": "base1",
    "number": 65,
    "name": "Staryu",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/65.webp",
    "imageUrlSmall": "/images/cards/base1/65_sm.webp",
    "sellValue": 7,
    "types": [
      "Water"
    ],
    "hp": "40"
  },
  {
    "id": "base1-66",
    "setId": "base1",
    "number": 66,
    "name": "Tangela",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/66.webp",
    "imageUrlSmall": "/images/cards/base1/66_sm.webp",
    "sellValue": 7,
    "types": [
      "Grass"
    ],
    "hp": "50"
  },
  {
    "id": "base1-67",
    "setId": "base1",
    "number": 67,
    "name": "Voltorb",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/67.webp",
    "imageUrlSmall": "/images/cards/base1/67_sm.webp",
    "sellValue": 7,
    "types": [
      "Lightning"
    ],
    "hp": "40"
  },
  {
    "id": "base1-68",
    "setId": "base1",
    "number": 68,
    "name": "Vulpix",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/68.webp",
    "imageUrlSmall": "/images/cards/base1/68_sm.webp",
    "sellValue": 7,
    "types": [
      "Fire"
    ],
    "hp": "50"
  },
  {
    "id": "base1-69",
    "setId": "base1",
    "number": 69,
    "name": "Weedle",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/69.webp",
    "imageUrlSmall": "/images/cards/base1/69_sm.webp",
    "sellValue": 7,
    "types": [
      "Grass"
    ],
    "hp": "40"
  },
  {
    "id": "base1-70",
    "setId": "base1",
    "number": 70,
    "name": "Clefairy Doll",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base1/70.webp",
    "imageUrlSmall": "/images/cards/base1/70_sm.webp",
    "sellValue": 48,
    "hp": "10"
  },
  {
    "id": "base1-71",
    "setId": "base1",
    "number": 71,
    "name": "Computer Search",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base1/71.webp",
    "imageUrlSmall": "/images/cards/base1/71_sm.webp",
    "sellValue": 65
  },
  {
    "id": "base1-72",
    "setId": "base1",
    "number": 72,
    "name": "Devolution Spray",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base1/72.webp",
    "imageUrlSmall": "/images/cards/base1/72_sm.webp",
    "sellValue": 48
  },
  {
    "id": "base1-73",
    "setId": "base1",
    "number": 73,
    "name": "Impostor Professor Oak",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base1/73.webp",
    "imageUrlSmall": "/images/cards/base1/73_sm.webp",
    "sellValue": 48
  },
  {
    "id": "base1-74",
    "setId": "base1",
    "number": 74,
    "name": "Item Finder",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base1/74.webp",
    "imageUrlSmall": "/images/cards/base1/74_sm.webp",
    "sellValue": 65
  },
  {
    "id": "base1-75",
    "setId": "base1",
    "number": 75,
    "name": "Lass",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base1/75.webp",
    "imageUrlSmall": "/images/cards/base1/75_sm.webp",
    "sellValue": 48
  },
  {
    "id": "base1-76",
    "setId": "base1",
    "number": 76,
    "name": "Pokémon Breeder",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base1/76.webp",
    "imageUrlSmall": "/images/cards/base1/76_sm.webp",
    "sellValue": 65
  },
  {
    "id": "base1-77",
    "setId": "base1",
    "number": 77,
    "name": "Pokémon Trader",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base1/77.webp",
    "imageUrlSmall": "/images/cards/base1/77_sm.webp",
    "sellValue": 48
  },
  {
    "id": "base1-78",
    "setId": "base1",
    "number": 78,
    "name": "Scoop Up",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base1/78.webp",
    "imageUrlSmall": "/images/cards/base1/78_sm.webp",
    "sellValue": 65
  },
  {
    "id": "base1-79",
    "setId": "base1",
    "number": 79,
    "name": "Super Energy Removal",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base1/79.webp",
    "imageUrlSmall": "/images/cards/base1/79_sm.webp",
    "sellValue": 48
  },
  {
    "id": "base1-80",
    "setId": "base1",
    "number": 80,
    "name": "Defender",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/80.webp",
    "imageUrlSmall": "/images/cards/base1/80_sm.webp",
    "sellValue": 16
  },
  {
    "id": "base1-81",
    "setId": "base1",
    "number": 81,
    "name": "Energy Retrieval",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/81.webp",
    "imageUrlSmall": "/images/cards/base1/81_sm.webp",
    "sellValue": 16
  },
  {
    "id": "base1-82",
    "setId": "base1",
    "number": 82,
    "name": "Full Heal",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/82.webp",
    "imageUrlSmall": "/images/cards/base1/82_sm.webp",
    "sellValue": 16
  },
  {
    "id": "base1-83",
    "setId": "base1",
    "number": 83,
    "name": "Maintenance",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/83.webp",
    "imageUrlSmall": "/images/cards/base1/83_sm.webp",
    "sellValue": 16
  },
  {
    "id": "base1-84",
    "setId": "base1",
    "number": 84,
    "name": "PlusPower",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/84.webp",
    "imageUrlSmall": "/images/cards/base1/84_sm.webp",
    "sellValue": 16
  },
  {
    "id": "base1-85",
    "setId": "base1",
    "number": 85,
    "name": "Pokémon Center",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/85.webp",
    "imageUrlSmall": "/images/cards/base1/85_sm.webp",
    "sellValue": 16
  },
  {
    "id": "base1-86",
    "setId": "base1",
    "number": 86,
    "name": "Pokémon Flute",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/86.webp",
    "imageUrlSmall": "/images/cards/base1/86_sm.webp",
    "sellValue": 16
  },
  {
    "id": "base1-87",
    "setId": "base1",
    "number": 87,
    "name": "Pokédex",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/87.webp",
    "imageUrlSmall": "/images/cards/base1/87_sm.webp",
    "sellValue": 16
  },
  {
    "id": "base1-88",
    "setId": "base1",
    "number": 88,
    "name": "Professor Oak",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/88.webp",
    "imageUrlSmall": "/images/cards/base1/88_sm.webp",
    "sellValue": 24
  },
  {
    "id": "base1-89",
    "setId": "base1",
    "number": 89,
    "name": "Revive",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/89.webp",
    "imageUrlSmall": "/images/cards/base1/89_sm.webp",
    "sellValue": 16
  },
  {
    "id": "base1-90",
    "setId": "base1",
    "number": 90,
    "name": "Super Potion",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/90.webp",
    "imageUrlSmall": "/images/cards/base1/90_sm.webp",
    "sellValue": 16
  },
  {
    "id": "base1-91",
    "setId": "base1",
    "number": 91,
    "name": "Bill",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/91.webp",
    "imageUrlSmall": "/images/cards/base1/91_sm.webp",
    "sellValue": 7
  },
  {
    "id": "base1-92",
    "setId": "base1",
    "number": 92,
    "name": "Energy Removal",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/92.webp",
    "imageUrlSmall": "/images/cards/base1/92_sm.webp",
    "sellValue": 7
  },
  {
    "id": "base1-93",
    "setId": "base1",
    "number": 93,
    "name": "Gust of Wind",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/93.webp",
    "imageUrlSmall": "/images/cards/base1/93_sm.webp",
    "sellValue": 7
  },
  {
    "id": "base1-94",
    "setId": "base1",
    "number": 94,
    "name": "Potion",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/94.webp",
    "imageUrlSmall": "/images/cards/base1/94_sm.webp",
    "sellValue": 7
  },
  {
    "id": "base1-95",
    "setId": "base1",
    "number": 95,
    "name": "Switch",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "/images/cards/base1/95.webp",
    "imageUrlSmall": "/images/cards/base1/95_sm.webp",
    "sellValue": 7
  },
  {
    "id": "base1-96",
    "setId": "base1",
    "number": 96,
    "name": "Double Colorless Energy",
    "supertype": "Energy",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base1/96.webp",
    "imageUrlSmall": "/images/cards/base1/96_sm.webp",
    "sellValue": 24
  },
  {
    "id": "base1-97",
    "setId": "base1",
    "number": 97,
    "name": "Fighting Energy",
    "supertype": "Energy",
    "rarity": "Energy",
    "imageUrl": "/images/cards/base1/97.webp",
    "imageUrlSmall": "/images/cards/base1/97_sm.webp",
    "sellValue": 5
  },
  {
    "id": "base1-98",
    "setId": "base1",
    "number": 98,
    "name": "Fire Energy",
    "supertype": "Energy",
    "rarity": "Energy",
    "imageUrl": "/images/cards/base1/98.webp",
    "imageUrlSmall": "/images/cards/base1/98_sm.webp",
    "sellValue": 5
  },
  {
    "id": "base1-99",
    "setId": "base1",
    "number": 99,
    "name": "Grass Energy",
    "supertype": "Energy",
    "rarity": "Energy",
    "imageUrl": "/images/cards/base1/99.webp",
    "imageUrlSmall": "/images/cards/base1/99_sm.webp",
    "sellValue": 5
  },
  {
    "id": "base1-100",
    "setId": "base1",
    "number": 100,
    "name": "Lightning Energy",
    "supertype": "Energy",
    "rarity": "Energy",
    "imageUrl": "/images/cards/base1/100.webp",
    "imageUrlSmall": "/images/cards/base1/100_sm.webp",
    "sellValue": 5
  },
  {
    "id": "base1-101",
    "setId": "base1",
    "number": 101,
    "name": "Psychic Energy",
    "supertype": "Energy",
    "rarity": "Energy",
    "imageUrl": "/images/cards/base1/101.webp",
    "imageUrlSmall": "/images/cards/base1/101_sm.webp",
    "sellValue": 5
  },
  {
    "id": "base1-102",
    "setId": "base1",
    "number": 102,
    "name": "Water Energy",
    "supertype": "Energy",
    "rarity": "Energy",
    "imageUrl": "/images/cards/base1/102.webp",
    "imageUrlSmall": "/images/cards/base1/102_sm.webp",
    "sellValue": 5
  }
],
};
