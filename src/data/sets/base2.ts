import type { SetConfig } from '../../types/tcg';

export const JUNGLE_SET_CONFIG: SetConfig = {
  id: 'base2',
  name: 'Jungle (Unlimited)',
  shortName: 'Jungle',
  releaseYear: 1999,
  releaseDate: 'Jun 16, 1999',
  totalCards: 64,
  packPrice: 150,
  alwaysFree: false,
  cardsPerPack: 11,
  packSubtitle: '11 Cards / Pack',
  packImage: '/images/packs/jungle.png',
  badgeText: '64 CARDS • JUNGLE 1999',
  description:
    'The iconic 1999 Unlimited Jungle expansion featuring Snorlax, Vaporeon, Flareon, Jolteon, and Scyther! 11 cards per pack with boosted 33% Holo Rare odds.',
  pullRateSummary: [
    { label: 'Commons (16 Cards)', odds: '7 per pack (6 on double hit)' },
    { label: 'Uncommons (16 Cards)', odds: '3 per pack (2 on double hit)' },
    { label: 'Guaranteed Rare Slot', odds: '100% (Always #11 Last Card)' },
    { label: 'Holo Rare Upgrade (16 Cards)', odds: '33.0% (~1 in 3)', highlight: true },
    { label: 'Double-Hit Bonus Rare/Holo', odds: '8.0% (~1 in 12)', highlight: true },
    { label: 'God Pack (5 Holos + 6 Rares)', odds: '0.05% (1 in 2,000)', highlight: true },
  ],
  slotRules: {
    commons: 7,
    uncommons: 3,
    energyOrTrainer: 0,
    rareHoloUpgradeChance: 0.33,
    godPackChance: 0.0005,
    doubleHitChance: 0.08,
  },
  cards: [
  {
    "id": "base2-1",
    "setId": "base2",
    "number": 1,
    "name": "Clefable",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base2/1.webp",
    "imageUrlSmall": "/images/cards/base2/1_sm.webp",
    "sellValue": 650,
    "types": [
      "Colorless"
    ],
    "hp": "70"
  },
  {
    "id": "base2-2",
    "setId": "base2",
    "number": 2,
    "name": "Electrode",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base2/2.webp",
    "imageUrlSmall": "/images/cards/base2/2_sm.webp",
    "sellValue": 580,
    "types": [
      "Lightning"
    ],
    "hp": "90"
  },
  {
    "id": "base2-3",
    "setId": "base2",
    "number": 3,
    "name": "Flareon",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base2/3.webp",
    "imageUrlSmall": "/images/cards/base2/3_sm.webp",
    "sellValue": 1450,
    "types": [
      "Fire"
    ],
    "hp": "70",
    "pullWeight": 0.45,
    "isChase": true
  },
  {
    "id": "base2-4",
    "setId": "base2",
    "number": 4,
    "name": "Jolteon",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base2/4.webp",
    "imageUrlSmall": "/images/cards/base2/4_sm.webp",
    "sellValue": 1400,
    "types": [
      "Lightning"
    ],
    "hp": "70",
    "pullWeight": 0.45,
    "isChase": true
  },
  {
    "id": "base2-5",
    "setId": "base2",
    "number": 5,
    "name": "Kangaskhan",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base2/5.webp",
    "imageUrlSmall": "/images/cards/base2/5_sm.webp",
    "sellValue": 480,
    "types": [
      "Colorless"
    ],
    "hp": "90"
  },
  {
    "id": "base2-6",
    "setId": "base2",
    "number": 6,
    "name": "Mr. Mime",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base2/6.webp",
    "imageUrlSmall": "/images/cards/base2/6_sm.webp",
    "sellValue": 620,
    "types": [
      "Psychic"
    ],
    "hp": "40"
  },
  {
    "id": "base2-7",
    "setId": "base2",
    "number": 7,
    "name": "Nidoqueen",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base2/7.webp",
    "imageUrlSmall": "/images/cards/base2/7_sm.webp",
    "sellValue": 720,
    "types": [
      "Grass"
    ],
    "hp": "90"
  },
  {
    "id": "base2-8",
    "setId": "base2",
    "number": 8,
    "name": "Pidgeot",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base2/8.webp",
    "imageUrlSmall": "/images/cards/base2/8_sm.webp",
    "sellValue": 880,
    "types": [
      "Colorless"
    ],
    "hp": "80",
    "pullWeight": 0.8
  },
  {
    "id": "base2-9",
    "setId": "base2",
    "number": 9,
    "name": "Pinsir",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base2/9.webp",
    "imageUrlSmall": "/images/cards/base2/9_sm.webp",
    "sellValue": 680,
    "types": [
      "Grass"
    ],
    "hp": "60"
  },
  {
    "id": "base2-10",
    "setId": "base2",
    "number": 10,
    "name": "Scyther",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base2/10.webp",
    "imageUrlSmall": "/images/cards/base2/10_sm.webp",
    "sellValue": 950,
    "types": [
      "Grass"
    ],
    "hp": "70",
    "pullWeight": 0.75
  },
  {
    "id": "base2-11",
    "setId": "base2",
    "number": 11,
    "name": "Snorlax",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base2/11.webp",
    "imageUrlSmall": "/images/cards/base2/11_sm.webp",
    "sellValue": 1800,
    "types": [
      "Colorless"
    ],
    "hp": "90",
    "pullWeight": 0.4,
    "isChase": true
  },
  {
    "id": "base2-12",
    "setId": "base2",
    "number": 12,
    "name": "Vaporeon",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base2/12.webp",
    "imageUrlSmall": "/images/cards/base2/12_sm.webp",
    "sellValue": 1500,
    "types": [
      "Water"
    ],
    "hp": "80",
    "pullWeight": 0.45,
    "isChase": true
  },
  {
    "id": "base2-13",
    "setId": "base2",
    "number": 13,
    "name": "Venomoth",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base2/13.webp",
    "imageUrlSmall": "/images/cards/base2/13_sm.webp",
    "sellValue": 450,
    "types": [
      "Grass"
    ],
    "hp": "70"
  },
  {
    "id": "base2-14",
    "setId": "base2",
    "number": 14,
    "name": "Victreebel",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base2/14.webp",
    "imageUrlSmall": "/images/cards/base2/14_sm.webp",
    "sellValue": 540,
    "types": [
      "Grass"
    ],
    "hp": "80"
  },
  {
    "id": "base2-15",
    "setId": "base2",
    "number": 15,
    "name": "Vileplume",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base2/15.webp",
    "imageUrlSmall": "/images/cards/base2/15_sm.webp",
    "sellValue": 510,
    "types": [
      "Grass"
    ],
    "hp": "80"
  },
  {
    "id": "base2-16",
    "setId": "base2",
    "number": 16,
    "name": "Wigglytuff",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base2/16.webp",
    "imageUrlSmall": "/images/cards/base2/16_sm.webp",
    "sellValue": 820,
    "types": [
      "Colorless"
    ],
    "hp": "80",
    "pullWeight": 0.85
  },
  {
    "id": "base2-17",
    "setId": "base2",
    "number": 17,
    "name": "Clefable",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base2/17.webp",
    "imageUrlSmall": "/images/cards/base2/17_sm.webp",
    "sellValue": 105,
    "types": [
      "Colorless"
    ],
    "hp": "70"
  },
  {
    "id": "base2-18",
    "setId": "base2",
    "number": 18,
    "name": "Electrode",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base2/18.webp",
    "imageUrlSmall": "/images/cards/base2/18_sm.webp",
    "sellValue": 98,
    "types": [
      "Lightning"
    ],
    "hp": "90"
  },
  {
    "id": "base2-19",
    "setId": "base2",
    "number": 19,
    "name": "Flareon",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base2/19.webp",
    "imageUrlSmall": "/images/cards/base2/19_sm.webp",
    "sellValue": 160,
    "types": [
      "Fire"
    ],
    "hp": "70"
  },
  {
    "id": "base2-20",
    "setId": "base2",
    "number": 20,
    "name": "Jolteon",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base2/20.webp",
    "imageUrlSmall": "/images/cards/base2/20_sm.webp",
    "sellValue": 155,
    "types": [
      "Lightning"
    ],
    "hp": "70"
  },
  {
    "id": "base2-21",
    "setId": "base2",
    "number": 21,
    "name": "Kangaskhan",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base2/21.webp",
    "imageUrlSmall": "/images/cards/base2/21_sm.webp",
    "sellValue": 92,
    "types": [
      "Colorless"
    ],
    "hp": "90"
  },
  {
    "id": "base2-22",
    "setId": "base2",
    "number": 22,
    "name": "Mr. Mime",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base2/22.webp",
    "imageUrlSmall": "/images/cards/base2/22_sm.webp",
    "sellValue": 100,
    "types": [
      "Psychic"
    ],
    "hp": "40"
  },
  {
    "id": "base2-23",
    "setId": "base2",
    "number": 23,
    "name": "Nidoqueen",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base2/23.webp",
    "imageUrlSmall": "/images/cards/base2/23_sm.webp",
    "sellValue": 115,
    "types": [
      "Grass"
    ],
    "hp": "90"
  },
  {
    "id": "base2-24",
    "setId": "base2",
    "number": 24,
    "name": "Pidgeot",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base2/24.webp",
    "imageUrlSmall": "/images/cards/base2/24_sm.webp",
    "sellValue": 130,
    "types": [
      "Colorless"
    ],
    "hp": "80"
  },
  {
    "id": "base2-25",
    "setId": "base2",
    "number": 25,
    "name": "Pinsir",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base2/25.webp",
    "imageUrlSmall": "/images/cards/base2/25_sm.webp",
    "sellValue": 110,
    "types": [
      "Grass"
    ],
    "hp": "60"
  },
  {
    "id": "base2-26",
    "setId": "base2",
    "number": 26,
    "name": "Scyther",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base2/26.webp",
    "imageUrlSmall": "/images/cards/base2/26_sm.webp",
    "sellValue": 140,
    "types": [
      "Grass"
    ],
    "hp": "70"
  },
  {
    "id": "base2-27",
    "setId": "base2",
    "number": 27,
    "name": "Snorlax",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base2/27.webp",
    "imageUrlSmall": "/images/cards/base2/27_sm.webp",
    "sellValue": 180,
    "types": [
      "Colorless"
    ],
    "hp": "90"
  },
  {
    "id": "base2-28",
    "setId": "base2",
    "number": 28,
    "name": "Vaporeon",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base2/28.webp",
    "imageUrlSmall": "/images/cards/base2/28_sm.webp",
    "sellValue": 165,
    "types": [
      "Water"
    ],
    "hp": "80"
  },
  {
    "id": "base2-29",
    "setId": "base2",
    "number": 29,
    "name": "Venomoth",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base2/29.webp",
    "imageUrlSmall": "/images/cards/base2/29_sm.webp",
    "sellValue": 90,
    "types": [
      "Grass"
    ],
    "hp": "70"
  },
  {
    "id": "base2-30",
    "setId": "base2",
    "number": 30,
    "name": "Victreebel",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base2/30.webp",
    "imageUrlSmall": "/images/cards/base2/30_sm.webp",
    "sellValue": 96,
    "types": [
      "Grass"
    ],
    "hp": "80"
  },
  {
    "id": "base2-31",
    "setId": "base2",
    "number": 31,
    "name": "Vileplume",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base2/31.webp",
    "imageUrlSmall": "/images/cards/base2/31_sm.webp",
    "sellValue": 94,
    "types": [
      "Grass"
    ],
    "hp": "80"
  },
  {
    "id": "base2-32",
    "setId": "base2",
    "number": 32,
    "name": "Wigglytuff",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base2/32.webp",
    "imageUrlSmall": "/images/cards/base2/32_sm.webp",
    "sellValue": 125,
    "types": [
      "Colorless"
    ],
    "hp": "80"
  },
  {
    "id": "base2-33",
    "setId": "base2",
    "number": 33,
    "name": "Butterfree",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base2/33.webp",
    "imageUrlSmall": "/images/cards/base2/33_sm.webp",
    "sellValue": 40,
    "types": [
      "Grass"
    ],
    "hp": "70"
  },
  {
    "id": "base2-34",
    "setId": "base2",
    "number": 34,
    "name": "Dodrio",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base2/34.webp",
    "imageUrlSmall": "/images/cards/base2/34_sm.webp",
    "sellValue": 30,
    "types": [
      "Colorless"
    ],
    "hp": "70"
  },
  {
    "id": "base2-35",
    "setId": "base2",
    "number": 35,
    "name": "Exeggutor",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base2/35.webp",
    "imageUrlSmall": "/images/cards/base2/35_sm.webp",
    "sellValue": 29,
    "types": [
      "Grass"
    ],
    "hp": "80"
  },
  {
    "id": "base2-36",
    "setId": "base2",
    "number": 36,
    "name": "Fearow",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base2/36.webp",
    "imageUrlSmall": "/images/cards/base2/36_sm.webp",
    "sellValue": 34,
    "types": [
      "Colorless"
    ],
    "hp": "70"
  },
  {
    "id": "base2-37",
    "setId": "base2",
    "number": 37,
    "name": "Gloom",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base2/37.webp",
    "imageUrlSmall": "/images/cards/base2/37_sm.webp",
    "sellValue": 27,
    "types": [
      "Grass"
    ],
    "hp": "60"
  },
  {
    "id": "base2-38",
    "setId": "base2",
    "number": 38,
    "name": "Lickitung",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base2/38.webp",
    "imageUrlSmall": "/images/cards/base2/38_sm.webp",
    "sellValue": 33,
    "types": [
      "Colorless"
    ],
    "hp": "90"
  },
  {
    "id": "base2-39",
    "setId": "base2",
    "number": 39,
    "name": "Marowak",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base2/39.webp",
    "imageUrlSmall": "/images/cards/base2/39_sm.webp",
    "sellValue": 35,
    "types": [
      "Fighting"
    ],
    "hp": "60"
  },
  {
    "id": "base2-40",
    "setId": "base2",
    "number": 40,
    "name": "Nidorina",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base2/40.webp",
    "imageUrlSmall": "/images/cards/base2/40_sm.webp",
    "sellValue": 28,
    "types": [
      "Grass"
    ],
    "hp": "70"
  },
  {
    "id": "base2-41",
    "setId": "base2",
    "number": 41,
    "name": "Parasect",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base2/41.webp",
    "imageUrlSmall": "/images/cards/base2/41_sm.webp",
    "sellValue": 25,
    "types": [
      "Grass"
    ],
    "hp": "60"
  },
  {
    "id": "base2-42",
    "setId": "base2",
    "number": 42,
    "name": "Persian",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base2/42.webp",
    "imageUrlSmall": "/images/cards/base2/42_sm.webp",
    "sellValue": 42,
    "types": [
      "Colorless"
    ],
    "hp": "70"
  },
  {
    "id": "base2-43",
    "setId": "base2",
    "number": 43,
    "name": "Primeape",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base2/43.webp",
    "imageUrlSmall": "/images/cards/base2/43_sm.webp",
    "sellValue": 45,
    "types": [
      "Fighting"
    ],
    "hp": "70"
  },
  {
    "id": "base2-44",
    "setId": "base2",
    "number": 44,
    "name": "Rapidash",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base2/44.webp",
    "imageUrlSmall": "/images/cards/base2/44_sm.webp",
    "sellValue": 38,
    "types": [
      "Fire"
    ],
    "hp": "70"
  },
  {
    "id": "base2-45",
    "setId": "base2",
    "number": 45,
    "name": "Rhydon",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base2/45.webp",
    "imageUrlSmall": "/images/cards/base2/45_sm.webp",
    "sellValue": 38,
    "types": [
      "Fighting"
    ],
    "hp": "100"
  },
  {
    "id": "base2-46",
    "setId": "base2",
    "number": 46,
    "name": "Seaking",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base2/46.webp",
    "imageUrlSmall": "/images/cards/base2/46_sm.webp",
    "sellValue": 36,
    "types": [
      "Water"
    ],
    "hp": "70"
  },
  {
    "id": "base2-47",
    "setId": "base2",
    "number": 47,
    "name": "Tauros",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base2/47.webp",
    "imageUrlSmall": "/images/cards/base2/47_sm.webp",
    "sellValue": 31,
    "types": [
      "Colorless"
    ],
    "hp": "60"
  },
  {
    "id": "base2-48",
    "setId": "base2",
    "number": 48,
    "name": "Weepinbell",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base2/48.webp",
    "imageUrlSmall": "/images/cards/base2/48_sm.webp",
    "sellValue": 26,
    "types": [
      "Grass"
    ],
    "hp": "70"
  },
  {
    "id": "base2-49",
    "setId": "base2",
    "number": 49,
    "name": "Bellsprout",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base2/49.webp",
    "imageUrlSmall": "/images/cards/base2/49_sm.webp",
    "sellValue": 16,
    "types": [
      "Grass"
    ],
    "hp": "40"
  },
  {
    "id": "base2-50",
    "setId": "base2",
    "number": 50,
    "name": "Cubone",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base2/50.webp",
    "imageUrlSmall": "/images/cards/base2/50_sm.webp",
    "sellValue": 20,
    "types": [
      "Fighting"
    ],
    "hp": "40"
  },
  {
    "id": "base2-51",
    "setId": "base2",
    "number": 51,
    "name": "Eevee",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base2/51.webp",
    "imageUrlSmall": "/images/cards/base2/51_sm.webp",
    "sellValue": 35,
    "types": [
      "Colorless"
    ],
    "hp": "50"
  },
  {
    "id": "base2-52",
    "setId": "base2",
    "number": 52,
    "name": "Exeggcute",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base2/52.webp",
    "imageUrlSmall": "/images/cards/base2/52_sm.webp",
    "sellValue": 14,
    "types": [
      "Grass"
    ],
    "hp": "50"
  },
  {
    "id": "base2-53",
    "setId": "base2",
    "number": 53,
    "name": "Goldeen",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base2/53.webp",
    "imageUrlSmall": "/images/cards/base2/53_sm.webp",
    "sellValue": 10,
    "types": [
      "Water"
    ],
    "hp": "40"
  },
  {
    "id": "base2-54",
    "setId": "base2",
    "number": 54,
    "name": "Jigglypuff",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base2/54.webp",
    "imageUrlSmall": "/images/cards/base2/54_sm.webp",
    "sellValue": 19,
    "types": [
      "Colorless"
    ],
    "hp": "60"
  },
  {
    "id": "base2-55",
    "setId": "base2",
    "number": 55,
    "name": "Mankey",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base2/55.webp",
    "imageUrlSmall": "/images/cards/base2/55_sm.webp",
    "sellValue": 14,
    "types": [
      "Fighting"
    ],
    "hp": "30"
  },
  {
    "id": "base2-56",
    "setId": "base2",
    "number": 56,
    "name": "Meowth",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base2/56.webp",
    "imageUrlSmall": "/images/cards/base2/56_sm.webp",
    "sellValue": 18,
    "types": [
      "Colorless"
    ],
    "hp": "50"
  },
  {
    "id": "base2-57",
    "setId": "base2",
    "number": 57,
    "name": "Nidoran ♀",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base2/57.webp",
    "imageUrlSmall": "/images/cards/base2/57_sm.webp",
    "sellValue": 13,
    "types": [
      "Grass"
    ],
    "hp": "60"
  },
  {
    "id": "base2-58",
    "setId": "base2",
    "number": 58,
    "name": "Oddish",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base2/58.webp",
    "imageUrlSmall": "/images/cards/base2/58_sm.webp",
    "sellValue": 15,
    "types": [
      "Grass"
    ],
    "hp": "50"
  },
  {
    "id": "base2-59",
    "setId": "base2",
    "number": 59,
    "name": "Paras",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base2/59.webp",
    "imageUrlSmall": "/images/cards/base2/59_sm.webp",
    "sellValue": 11,
    "types": [
      "Grass"
    ],
    "hp": "40"
  },
  {
    "id": "base2-60",
    "setId": "base2",
    "number": 60,
    "name": "Pikachu",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base2/60.webp",
    "imageUrlSmall": "/images/cards/base2/60_sm.webp",
    "sellValue": 40,
    "types": [
      "Lightning"
    ],
    "hp": "50"
  },
  {
    "id": "base2-61",
    "setId": "base2",
    "number": 61,
    "name": "Rhyhorn",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base2/61.webp",
    "imageUrlSmall": "/images/cards/base2/61_sm.webp",
    "sellValue": 12,
    "types": [
      "Fighting"
    ],
    "hp": "70"
  },
  {
    "id": "base2-62",
    "setId": "base2",
    "number": 62,
    "name": "Spearow",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base2/62.webp",
    "imageUrlSmall": "/images/cards/base2/62_sm.webp",
    "sellValue": 10,
    "types": [
      "Colorless"
    ],
    "hp": "50"
  },
  {
    "id": "base2-63",
    "setId": "base2",
    "number": 63,
    "name": "Venonat",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base2/63.webp",
    "imageUrlSmall": "/images/cards/base2/63_sm.webp",
    "sellValue": 10,
    "types": [
      "Grass"
    ],
    "hp": "40"
  },
  {
    "id": "base2-64",
    "setId": "base2",
    "number": 64,
    "name": "Poké Ball",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "/images/cards/base2/64.webp",
    "imageUrlSmall": "/images/cards/base2/64_sm.webp",
    "sellValue": 15
  }
],
};
