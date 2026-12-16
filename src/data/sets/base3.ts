import type { SetConfig } from '../../types/tcg';

export const FOSSIL_SET_CONFIG: SetConfig = {
  id: 'base3',
  name: 'Fossil (Unlimited)',
  shortName: 'Fossil',
  releaseYear: 1999,
  releaseDate: 'Oct 10, 1999',
  totalCards: 62,
  unlockCost: 25000,
  packPrice: 300,
  alwaysFree: false,
  cardsPerPack: 6,
  packSubtitle: '6 Cards / Pack',
  packImage: '/images/packs/fossil.png',
  badgeText: '62 CARDS • FOSSIL 1999',
  description:
    'The prehistoric 1999 Unlimited Fossil expansion featuring Dragonite, Gengar, Moltres, Articuno, and Zapdos! 6 cards per pack with classic 8% Holo Rare odds.',
  pullRateSummary: [
    { label: 'Commons (16 Cards)', odds: '3 per pack' },
    { label: 'Uncommons (16 Cards)', odds: '2 per pack (1 on double hit)' },
    { label: 'Guaranteed Rare Slot', odds: '100% (Always #6 Last Card)' },
    { label: 'Holo Rares (15 Cards)', odds: '8.0% (~1 in 12.5)', highlight: true },
    { label: 'Double-Hit Bonus Rare/Holo', odds: '8.0% (~1 in 12)', highlight: true },
    { label: 'God Pack (4 Holos + 2 Rares)', odds: '0.05% (1 in 2,000)', highlight: true },
  ],
  slotRules: {
    commons: 3,
    uncommons: 2,
    energyOrTrainer: 0,
    rareHoloUpgradeChance: 0.08,
    godPackChance: 0.0005,
    doubleHitChance: 0.08,
  },
  cards: [
  {
    "id": "base3-1",
    "setId": "base3",
    "number": 1,
    "name": "Aerodactyl",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base3/1.webp",
    "imageUrlSmall": "/images/cards/base3/1_sm.webp",
    "sellValue": 1350,
    "types": [
      "Fighting"
    ],
    "hp": "60",
    "pullWeight": 0.75,
    "isChase": true
  },
  {
    "id": "base3-2",
    "setId": "base3",
    "number": 2,
    "name": "Articuno",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base3/2.webp",
    "imageUrlSmall": "/images/cards/base3/2_sm.webp",
    "sellValue": 1850,
    "types": [
      "Water"
    ],
    "hp": "70",
    "pullWeight": 0.55,
    "isChase": true
  },
  {
    "id": "base3-3",
    "setId": "base3",
    "number": 3,
    "name": "Ditto",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base3/3.webp",
    "imageUrlSmall": "/images/cards/base3/3_sm.webp",
    "sellValue": 1050,
    "types": [
      "Colorless"
    ],
    "hp": "50",
    "pullWeight": 0.9
  },
  {
    "id": "base3-4",
    "setId": "base3",
    "number": 4,
    "name": "Dragonite",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base3/4.webp",
    "imageUrlSmall": "/images/cards/base3/4_sm.webp",
    "sellValue": 2600,
    "types": [
      "Colorless"
    ],
    "hp": "100",
    "pullWeight": 0.45,
    "isChase": true
  },
  {
    "id": "base3-5",
    "setId": "base3",
    "number": 5,
    "name": "Gengar",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base3/5.webp",
    "imageUrlSmall": "/images/cards/base3/5_sm.webp",
    "sellValue": 2400,
    "types": [
      "Psychic"
    ],
    "hp": "80",
    "pullWeight": 0.45,
    "isChase": true
  },
  {
    "id": "base3-6",
    "setId": "base3",
    "number": 6,
    "name": "Haunter",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base3/6.webp",
    "imageUrlSmall": "/images/cards/base3/6_sm.webp",
    "sellValue": 980,
    "types": [
      "Psychic"
    ],
    "hp": "50",
    "pullWeight": 0.9
  },
  {
    "id": "base3-7",
    "setId": "base3",
    "number": 7,
    "name": "Hitmonlee",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base3/7.webp",
    "imageUrlSmall": "/images/cards/base3/7_sm.webp",
    "sellValue": 920,
    "types": [
      "Fighting"
    ],
    "hp": "60",
    "pullWeight": 0.95
  },
  {
    "id": "base3-8",
    "setId": "base3",
    "number": 8,
    "name": "Hypno",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base3/8.webp",
    "imageUrlSmall": "/images/cards/base3/8_sm.webp",
    "sellValue": 820,
    "types": [
      "Psychic"
    ],
    "hp": "90",
    "pullWeight": 1.0
  },
  {
    "id": "base3-9",
    "setId": "base3",
    "number": 9,
    "name": "Kabutops",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base3/9.webp",
    "imageUrlSmall": "/images/cards/base3/9_sm.webp",
    "sellValue": 1100,
    "types": [
      "Fighting"
    ],
    "hp": "60",
    "pullWeight": 0.85
  },
  {
    "id": "base3-10",
    "setId": "base3",
    "number": 10,
    "name": "Lapras",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base3/10.webp",
    "imageUrlSmall": "/images/cards/base3/10_sm.webp",
    "sellValue": 1450,
    "types": [
      "Water"
    ],
    "hp": "80",
    "pullWeight": 0.7,
    "isChase": true
  },
  {
    "id": "base3-11",
    "setId": "base3",
    "number": 11,
    "name": "Magneton",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base3/11.webp",
    "imageUrlSmall": "/images/cards/base3/11_sm.webp",
    "sellValue": 880,
    "types": [
      "Lightning"
    ],
    "hp": "80",
    "pullWeight": 1.0
  },
  {
    "id": "base3-12",
    "setId": "base3",
    "number": 12,
    "name": "Moltres",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base3/12.webp",
    "imageUrlSmall": "/images/cards/base3/12_sm.webp",
    "sellValue": 1950,
    "types": [
      "Fire"
    ],
    "hp": "70",
    "pullWeight": 0.55,
    "isChase": true
  },
  {
    "id": "base3-13",
    "setId": "base3",
    "number": 13,
    "name": "Muk",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base3/13.webp",
    "imageUrlSmall": "/images/cards/base3/13_sm.webp",
    "sellValue": 780,
    "types": [
      "Grass"
    ],
    "hp": "70",
    "pullWeight": 1.0
  },
  {
    "id": "base3-14",
    "setId": "base3",
    "number": 14,
    "name": "Raichu",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base3/14.webp",
    "imageUrlSmall": "/images/cards/base3/14_sm.webp",
    "sellValue": 1500,
    "types": [
      "Lightning"
    ],
    "hp": "90",
    "pullWeight": 0.65,
    "isChase": true
  },
  {
    "id": "base3-15",
    "setId": "base3",
    "number": 15,
    "name": "Zapdos",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base3/15.webp",
    "imageUrlSmall": "/images/cards/base3/15_sm.webp",
    "sellValue": 1750,
    "types": [
      "Lightning"
    ],
    "hp": "80",
    "pullWeight": 0.6,
    "isChase": true
  },
  {
    "id": "base3-16",
    "setId": "base3",
    "number": 16,
    "name": "Aerodactyl",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base3/16.webp",
    "imageUrlSmall": "/images/cards/base3/16_sm.webp",
    "sellValue": 145,
    "types": [
      "Fighting"
    ],
    "hp": "60"
  },
  {
    "id": "base3-17",
    "setId": "base3",
    "number": 17,
    "name": "Articuno",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base3/17.webp",
    "imageUrlSmall": "/images/cards/base3/17_sm.webp",
    "sellValue": 170,
    "types": [
      "Water"
    ],
    "hp": "70"
  },
  {
    "id": "base3-18",
    "setId": "base3",
    "number": 18,
    "name": "Ditto",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base3/18.webp",
    "imageUrlSmall": "/images/cards/base3/18_sm.webp",
    "sellValue": 130,
    "types": [
      "Colorless"
    ],
    "hp": "50"
  },
  {
    "id": "base3-19",
    "setId": "base3",
    "number": 19,
    "name": "Dragonite",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base3/19.webp",
    "imageUrlSmall": "/images/cards/base3/19_sm.webp",
    "sellValue": 210,
    "types": [
      "Colorless"
    ],
    "hp": "100"
  },
  {
    "id": "base3-20",
    "setId": "base3",
    "number": 20,
    "name": "Gengar",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base3/20.webp",
    "imageUrlSmall": "/images/cards/base3/20_sm.webp",
    "sellValue": 195,
    "types": [
      "Psychic"
    ],
    "hp": "80"
  },
  {
    "id": "base3-21",
    "setId": "base3",
    "number": 21,
    "name": "Haunter",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base3/21.webp",
    "imageUrlSmall": "/images/cards/base3/21_sm.webp",
    "sellValue": 125,
    "types": [
      "Psychic"
    ],
    "hp": "50"
  },
  {
    "id": "base3-22",
    "setId": "base3",
    "number": 22,
    "name": "Hitmonlee",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base3/22.webp",
    "imageUrlSmall": "/images/cards/base3/22_sm.webp",
    "sellValue": 120,
    "types": [
      "Fighting"
    ],
    "hp": "60"
  },
  {
    "id": "base3-23",
    "setId": "base3",
    "number": 23,
    "name": "Hypno",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base3/23.webp",
    "imageUrlSmall": "/images/cards/base3/23_sm.webp",
    "sellValue": 110,
    "types": [
      "Psychic"
    ],
    "hp": "90"
  },
  {
    "id": "base3-24",
    "setId": "base3",
    "number": 24,
    "name": "Kabutops",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base3/24.webp",
    "imageUrlSmall": "/images/cards/base3/24_sm.webp",
    "sellValue": 135,
    "types": [
      "Fighting"
    ],
    "hp": "60"
  },
  {
    "id": "base3-25",
    "setId": "base3",
    "number": 25,
    "name": "Lapras",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base3/25.webp",
    "imageUrlSmall": "/images/cards/base3/25_sm.webp",
    "sellValue": 150,
    "types": [
      "Water"
    ],
    "hp": "80"
  },
  {
    "id": "base3-26",
    "setId": "base3",
    "number": 26,
    "name": "Magneton",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base3/26.webp",
    "imageUrlSmall": "/images/cards/base3/26_sm.webp",
    "sellValue": 115,
    "types": [
      "Lightning"
    ],
    "hp": "80"
  },
  {
    "id": "base3-27",
    "setId": "base3",
    "number": 27,
    "name": "Moltres",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base3/27.webp",
    "imageUrlSmall": "/images/cards/base3/27_sm.webp",
    "sellValue": 175,
    "types": [
      "Fire"
    ],
    "hp": "70"
  },
  {
    "id": "base3-28",
    "setId": "base3",
    "number": 28,
    "name": "Muk",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base3/28.webp",
    "imageUrlSmall": "/images/cards/base3/28_sm.webp",
    "sellValue": 105,
    "types": [
      "Grass"
    ],
    "hp": "70"
  },
  {
    "id": "base3-29",
    "setId": "base3",
    "number": 29,
    "name": "Raichu",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base3/29.webp",
    "imageUrlSmall": "/images/cards/base3/29_sm.webp",
    "sellValue": 155,
    "types": [
      "Lightning"
    ],
    "hp": "90"
  },
  {
    "id": "base3-30",
    "setId": "base3",
    "number": 30,
    "name": "Zapdos",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base3/30.webp",
    "imageUrlSmall": "/images/cards/base3/30_sm.webp",
    "sellValue": 165,
    "types": [
      "Lightning"
    ],
    "hp": "80"
  },
  {
    "id": "base3-31",
    "setId": "base3",
    "number": 31,
    "name": "Arbok",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base3/31.webp",
    "imageUrlSmall": "/images/cards/base3/31_sm.webp",
    "sellValue": 28,
    "types": [
      "Grass"
    ],
    "hp": "60"
  },
  {
    "id": "base3-32",
    "setId": "base3",
    "number": 32,
    "name": "Cloyster",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base3/32.webp",
    "imageUrlSmall": "/images/cards/base3/32_sm.webp",
    "sellValue": 34,
    "types": [
      "Water"
    ],
    "hp": "50"
  },
  {
    "id": "base3-33",
    "setId": "base3",
    "number": 33,
    "name": "Gastly",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base3/33.webp",
    "imageUrlSmall": "/images/cards/base3/33_sm.webp",
    "sellValue": 48,
    "types": [
      "Psychic"
    ],
    "hp": "50"
  },
  {
    "id": "base3-34",
    "setId": "base3",
    "number": 34,
    "name": "Golbat",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base3/34.webp",
    "imageUrlSmall": "/images/cards/base3/34_sm.webp",
    "sellValue": 35,
    "types": [
      "Grass"
    ],
    "hp": "60"
  },
  {
    "id": "base3-35",
    "setId": "base3",
    "number": 35,
    "name": "Golduck",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base3/35.webp",
    "imageUrlSmall": "/images/cards/base3/35_sm.webp",
    "sellValue": 38,
    "types": [
      "Water"
    ],
    "hp": "70"
  },
  {
    "id": "base3-36",
    "setId": "base3",
    "number": 36,
    "name": "Golem",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base3/36.webp",
    "imageUrlSmall": "/images/cards/base3/36_sm.webp",
    "sellValue": 38,
    "types": [
      "Fighting"
    ],
    "hp": "80"
  },
  {
    "id": "base3-37",
    "setId": "base3",
    "number": 37,
    "name": "Graveler",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base3/37.webp",
    "imageUrlSmall": "/images/cards/base3/37_sm.webp",
    "sellValue": 50,
    "types": [
      "Fighting"
    ],
    "hp": "60"
  },
  {
    "id": "base3-38",
    "setId": "base3",
    "number": 38,
    "name": "Kingler",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base3/38.webp",
    "imageUrlSmall": "/images/cards/base3/38_sm.webp",
    "sellValue": 32,
    "types": [
      "Water"
    ],
    "hp": "60"
  },
  {
    "id": "base3-39",
    "setId": "base3",
    "number": 39,
    "name": "Magmar",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base3/39.webp",
    "imageUrlSmall": "/images/cards/base3/39_sm.webp",
    "sellValue": 40,
    "types": [
      "Fire"
    ],
    "hp": "70"
  },
  {
    "id": "base3-40",
    "setId": "base3",
    "number": 40,
    "name": "Omastar",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base3/40.webp",
    "imageUrlSmall": "/images/cards/base3/40_sm.webp",
    "sellValue": 42,
    "types": [
      "Water"
    ],
    "hp": "70"
  },
  {
    "id": "base3-41",
    "setId": "base3",
    "number": 41,
    "name": "Sandslash",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base3/41.webp",
    "imageUrlSmall": "/images/cards/base3/41_sm.webp",
    "sellValue": 32,
    "types": [
      "Fighting"
    ],
    "hp": "70"
  },
  {
    "id": "base3-42",
    "setId": "base3",
    "number": 42,
    "name": "Seadra",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base3/42.webp",
    "imageUrlSmall": "/images/cards/base3/42_sm.webp",
    "sellValue": 34,
    "types": [
      "Water"
    ],
    "hp": "60"
  },
  {
    "id": "base3-43",
    "setId": "base3",
    "number": 43,
    "name": "Slowbro",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base3/43.webp",
    "imageUrlSmall": "/images/cards/base3/43_sm.webp",
    "sellValue": 44,
    "types": [
      "Psychic"
    ],
    "hp": "60"
  },
  {
    "id": "base3-44",
    "setId": "base3",
    "number": 44,
    "name": "Tentacruel",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base3/44.webp",
    "imageUrlSmall": "/images/cards/base3/44_sm.webp",
    "sellValue": 30,
    "types": [
      "Water"
    ],
    "hp": "60"
  },
  {
    "id": "base3-45",
    "setId": "base3",
    "number": 45,
    "name": "Weezing",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base3/45.webp",
    "imageUrlSmall": "/images/cards/base3/45_sm.webp",
    "sellValue": 30,
    "types": [
      "Grass"
    ],
    "hp": "60"
  },
  {
    "id": "base3-46",
    "setId": "base3",
    "number": 46,
    "name": "Ekans",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base3/46.webp",
    "imageUrlSmall": "/images/cards/base3/46_sm.webp",
    "sellValue": 14,
    "types": [
      "Grass"
    ],
    "hp": "40"
  },
  {
    "id": "base3-47",
    "setId": "base3",
    "number": 47,
    "name": "Geodude",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base3/47.webp",
    "imageUrlSmall": "/images/cards/base3/47_sm.webp",
    "sellValue": 15,
    "types": [
      "Fighting"
    ],
    "hp": "50"
  },
  {
    "id": "base3-48",
    "setId": "base3",
    "number": 48,
    "name": "Grimer",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base3/48.webp",
    "imageUrlSmall": "/images/cards/base3/48_sm.webp",
    "sellValue": 18,
    "types": [
      "Grass"
    ],
    "hp": "50"
  },
  {
    "id": "base3-49",
    "setId": "base3",
    "number": 49,
    "name": "Horsea",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base3/49.webp",
    "imageUrlSmall": "/images/cards/base3/49_sm.webp",
    "sellValue": 16,
    "types": [
      "Water"
    ],
    "hp": "40"
  },
  {
    "id": "base3-50",
    "setId": "base3",
    "number": 50,
    "name": "Kabuto",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base3/50.webp",
    "imageUrlSmall": "/images/cards/base3/50_sm.webp",
    "sellValue": 24,
    "types": [
      "Fighting"
    ],
    "hp": "30"
  },
  {
    "id": "base3-51",
    "setId": "base3",
    "number": 51,
    "name": "Krabby",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base3/51.webp",
    "imageUrlSmall": "/images/cards/base3/51_sm.webp",
    "sellValue": 14,
    "types": [
      "Water"
    ],
    "hp": "50"
  },
  {
    "id": "base3-52",
    "setId": "base3",
    "number": 52,
    "name": "Omanyte",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base3/52.webp",
    "imageUrlSmall": "/images/cards/base3/52_sm.webp",
    "sellValue": 24,
    "types": [
      "Water"
    ],
    "hp": "40"
  },
  {
    "id": "base3-53",
    "setId": "base3",
    "number": 53,
    "name": "Psyduck",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base3/53.webp",
    "imageUrlSmall": "/images/cards/base3/53_sm.webp",
    "sellValue": 26,
    "types": [
      "Water"
    ],
    "hp": "50"
  },
  {
    "id": "base3-54",
    "setId": "base3",
    "number": 54,
    "name": "Shellder",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base3/54.webp",
    "imageUrlSmall": "/images/cards/base3/54_sm.webp",
    "sellValue": 14,
    "types": [
      "Water"
    ],
    "hp": "30"
  },
  {
    "id": "base3-55",
    "setId": "base3",
    "number": 55,
    "name": "Slowpoke",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base3/55.webp",
    "imageUrlSmall": "/images/cards/base3/55_sm.webp",
    "sellValue": 26,
    "types": [
      "Psychic"
    ],
    "hp": "50"
  },
  {
    "id": "base3-56",
    "setId": "base3",
    "number": 56,
    "name": "Tentacool",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base3/56.webp",
    "imageUrlSmall": "/images/cards/base3/56_sm.webp",
    "sellValue": 14,
    "types": [
      "Water"
    ],
    "hp": "30"
  },
  {
    "id": "base3-57",
    "setId": "base3",
    "number": 57,
    "name": "Zubat",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base3/57.webp",
    "imageUrlSmall": "/images/cards/base3/57_sm.webp",
    "sellValue": 15,
    "types": [
      "Grass"
    ],
    "hp": "40"
  },
  {
    "id": "base3-58",
    "setId": "base3",
    "number": 58,
    "name": "Mr. Fuji",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base3/58.webp",
    "imageUrlSmall": "/images/cards/base3/58_sm.webp",
    "sellValue": 36
  },
  {
    "id": "base3-59",
    "setId": "base3",
    "number": 59,
    "name": "Energy Search",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "/images/cards/base3/59.webp",
    "imageUrlSmall": "/images/cards/base3/59_sm.webp",
    "sellValue": 20
  },
  {
    "id": "base3-60",
    "setId": "base3",
    "number": 60,
    "name": "Gambler",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "/images/cards/base3/60.webp",
    "imageUrlSmall": "/images/cards/base3/60_sm.webp",
    "sellValue": 20
  },
  {
    "id": "base3-61",
    "setId": "base3",
    "number": 61,
    "name": "Recycle",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "/images/cards/base3/61.webp",
    "imageUrlSmall": "/images/cards/base3/61_sm.webp",
    "sellValue": 20
  },
  {
    "id": "base3-62",
    "setId": "base3",
    "number": 62,
    "name": "Mysterious Fossil",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "/images/cards/base3/62.webp",
    "imageUrlSmall": "/images/cards/base3/62_sm.webp",
    "sellValue": 30,
    "hp": "10"
  }
],
};
