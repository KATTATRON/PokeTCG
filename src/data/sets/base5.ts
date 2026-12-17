import type { SetConfig } from '../../types/tcg';

/**
 * Team Rocket (Unlimited — Set ID: base5, Code: TR, Released Apr 24, 2000)
 *
 * Pack Price: $650 | Unlock Fee: $75,000 | 6 Cards / Pack | 8.0% Holo Odds (1 Holo per 12.5 packs = $8,125 avg hit cost)
 *
 * EV Math Breakdown:
 *   - Slots 1–3 (Commons, 24 cards #49–#70 & #78–#79, avg $17.88): 3 × $17.88 = $53.62
 *   - Slots 4–5 (Uncommons, 24 cards #32–#48, #73–#77 & #81–#82, avg $40.83): 2 × $40.83 = $81.67
 *   -> Bulk Subtotal (Slots 1–5): $135.29 / pack
 *   - Slot 6 Non-Holo Rare (92% odds, 17 cards #18–#31, #71–#72 & #80, weighted avg $244.25): 0.92 × $244.25 = $224.71
 *   - Slot 6 Cosmos Holo + Secret Rare (8% odds, 18 cards #1–#17 & #83/82, weighted avg $2089.61): 0.08 × $2089.61 = $167.17
 *   => Total Pack Expected Value (EV): $527.17 / $650.00 (81.10% RTP)
 */
export const TEAM_ROCKET_CONFIG: SetConfig = {
  id: 'base5',
  name: 'Team Rocket (Unlimited)',
  shortName: 'Team Rocket',
  releaseYear: 2000,
  releaseDate: 'Apr 24, 2000',
  totalCards: 83,
  unlockCost: 75000,
  packPrice: 650,
  alwaysFree: false,
  cardsPerPack: 6,
  packSubtitle: '6 Cards / Pack',
  packImage: '/images/packs/rocket-trio.png',
  packArtVariants: [
    {
      id: 'gyarados',
      label: 'Dark Gyarados',
      colorLabel: 'Slate Blue',
      image: '/images/packs/rocket-gyarados.png',
      glowClass: 'bg-sky-500/30',
    },
    {
      id: 'giovanni',
      label: 'Giovanni',
      colorLabel: 'Crimson',
      image: '/images/packs/rocket-giovanni.png',
      glowClass: 'bg-red-500/30',
    },
    {
      id: 'jessie-james',
      label: 'Jessie & James',
      colorLabel: 'Violet',
      image: '/images/packs/rocket-jessie-james.png',
      glowClass: 'bg-purple-500/30',
    },
    {
      id: 'trio',
      label: 'Team Rocket Trio',
      colorLabel: 'Gold & Black',
      image: '/images/packs/rocket-trio.png',
      glowClass: 'bg-amber-500/30',
    },
  ],
  badgeText: '83 CARDS • TEAM ROCKET (TR)',
  description:
    'The first Dark Pokémon expansion featuring 17 Cosmos Holofoil Dark Pokémon, Trainers & Rainbow Energy plus the ultra-scarce #83/82 Secret Rare Dark Raichu!',
  packGeneratorMode: 'base5',
  pullRateSummary: [
    { label: 'Slots 1–3: Commons (24 Cards, No Basic Energy)', odds: '3 guaranteed / pack' },
    { label: 'Slots 4–5: Uncommons & Special Energies (24 Cards)', odds: '2 guaranteed / pack' },
    { label: 'Slot 6: Non-Holo Rare (#18–#31, #71–#72, #80)', odds: '92.0% (Always #6 Last Card)' },
    {
      label: 'Slot 6: Cosmos Rare Holo (#1–#17) & Secret Rare #83/82',
      odds: '8.0% combined (1 in 12.5 packs)',
      highlight: true,
    },
  ],
  slotRules: {
    commons: 3,
    uncommons: 2,
    energyOrTrainer: 0,
    rareHoloUpgradeChance: 0.08,
    godPackChance: 0,
    doubleHitChance: 0,
  },
  cards: [
  {
    "id": "base5-1",
    "setId": "base5",
    "number": 1,
    "name": "Dark Alakazam",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base5/1.webp",
    "imageUrlSmall": "/images/cards/base5/1_sm.webp",
    "sellValue": 2450,
    "types": [
      "Psychic"
    ],
    "hp": "60",
    "pullWeight": 0.8,
    "isChase": true
  },
  {
    "id": "base5-2",
    "setId": "base5",
    "number": 2,
    "name": "Dark Arbok",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base5/2.webp",
    "imageUrlSmall": "/images/cards/base5/2_sm.webp",
    "sellValue": 1480,
    "types": [
      "Grass"
    ],
    "hp": "60",
    "pullWeight": 1.2
  },
  {
    "id": "base5-3",
    "setId": "base5",
    "number": 3,
    "name": "Dark Blastoise",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base5/3.webp",
    "imageUrlSmall": "/images/cards/base5/3_sm.webp",
    "sellValue": 4650,
    "types": [
      "Water"
    ],
    "hp": "70",
    "pullWeight": 0.55,
    "isChase": true
  },
  {
    "id": "base5-4",
    "setId": "base5",
    "number": 4,
    "name": "Dark Charizard",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base5/4.webp",
    "imageUrlSmall": "/images/cards/base5/4_sm.webp",
    "sellValue": 7800,
    "types": [
      "Fire"
    ],
    "hp": "80",
    "pullWeight": 0.4,
    "isChase": true
  },
  {
    "id": "base5-5",
    "setId": "base5",
    "number": 5,
    "name": "Dark Dragonite",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base5/5.webp",
    "imageUrlSmall": "/images/cards/base5/5_sm.webp",
    "sellValue": 4200,
    "types": [
      "Colorless"
    ],
    "hp": "70",
    "pullWeight": 0.6,
    "isChase": true
  },
  {
    "id": "base5-6",
    "setId": "base5",
    "number": 6,
    "name": "Dark Dugtrio",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base5/6.webp",
    "imageUrlSmall": "/images/cards/base5/6_sm.webp",
    "sellValue": 1720,
    "types": [
      "Fighting"
    ],
    "hp": "50",
    "pullWeight": 1.05
  },
  {
    "id": "base5-7",
    "setId": "base5",
    "number": 7,
    "name": "Dark Golbat",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base5/7.webp",
    "imageUrlSmall": "/images/cards/base5/7_sm.webp",
    "sellValue": 1520,
    "types": [
      "Grass"
    ],
    "hp": "50",
    "pullWeight": 1.15
  },
  {
    "id": "base5-8",
    "setId": "base5",
    "number": 8,
    "name": "Dark Gyarados",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base5/8.webp",
    "imageUrlSmall": "/images/cards/base5/8_sm.webp",
    "sellValue": 2300,
    "types": [
      "Water"
    ],
    "hp": "70",
    "pullWeight": 0.85,
    "isChase": true
  },
  {
    "id": "base5-9",
    "setId": "base5",
    "number": 9,
    "name": "Dark Hypno",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base5/9.webp",
    "imageUrlSmall": "/images/cards/base5/9_sm.webp",
    "sellValue": 1900,
    "types": [
      "Psychic"
    ],
    "hp": "60",
    "pullWeight": 0.95,
    "isChase": true
  },
  {
    "id": "base5-10",
    "setId": "base5",
    "number": 10,
    "name": "Dark Machamp",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base5/10.webp",
    "imageUrlSmall": "/images/cards/base5/10_sm.webp",
    "sellValue": 2150,
    "types": [
      "Fighting"
    ],
    "hp": "70",
    "pullWeight": 0.9,
    "isChase": true
  },
  {
    "id": "base5-11",
    "setId": "base5",
    "number": 11,
    "name": "Dark Magneton",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base5/11.webp",
    "imageUrlSmall": "/images/cards/base5/11_sm.webp",
    "sellValue": 1660,
    "types": [
      "Lightning"
    ],
    "hp": "60",
    "pullWeight": 1.1
  },
  {
    "id": "base5-12",
    "setId": "base5",
    "number": 12,
    "name": "Dark Slowbro",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base5/12.webp",
    "imageUrlSmall": "/images/cards/base5/12_sm.webp",
    "sellValue": 2000,
    "types": [
      "Psychic"
    ],
    "hp": "60",
    "pullWeight": 0.95,
    "isChase": true
  },
  {
    "id": "base5-13",
    "setId": "base5",
    "number": 13,
    "name": "Dark Vileplume",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base5/13.webp",
    "imageUrlSmall": "/images/cards/base5/13_sm.webp",
    "sellValue": 1620,
    "types": [
      "Grass"
    ],
    "hp": "60",
    "pullWeight": 1.1
  },
  {
    "id": "base5-14",
    "setId": "base5",
    "number": 14,
    "name": "Dark Weezing",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base5/14.webp",
    "imageUrlSmall": "/images/cards/base5/14_sm.webp",
    "sellValue": 1560,
    "types": [
      "Grass"
    ],
    "hp": "60",
    "pullWeight": 1.15
  },
  {
    "id": "base5-15",
    "setId": "base5",
    "number": 15,
    "name": "Here Comes Team Rocket!",
    "supertype": "Trainer",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base5/15.webp",
    "imageUrlSmall": "/images/cards/base5/15_sm.webp",
    "sellValue": 1450,
    "pullWeight": 1.2
  },
  {
    "id": "base5-16",
    "setId": "base5",
    "number": 16,
    "name": "Rocket's Sneak Attack",
    "supertype": "Trainer",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base5/16.webp",
    "imageUrlSmall": "/images/cards/base5/16_sm.webp",
    "sellValue": 1420,
    "pullWeight": 1.2
  },
  {
    "id": "base5-17",
    "setId": "base5",
    "number": 17,
    "name": "Rainbow Energy",
    "supertype": "Energy",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base5/17.webp",
    "imageUrlSmall": "/images/cards/base5/17_sm.webp",
    "sellValue": 1380,
    "pullWeight": 1.25
  },
  {
    "id": "base5-18",
    "setId": "base5",
    "number": 18,
    "name": "Dark Alakazam",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base5/18.webp",
    "imageUrlSmall": "/images/cards/base5/18_sm.webp",
    "sellValue": 270,
    "types": [
      "Psychic"
    ],
    "hp": "60",
    "pullWeight": 1.0
  },
  {
    "id": "base5-19",
    "setId": "base5",
    "number": 19,
    "name": "Dark Arbok",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base5/19.webp",
    "imageUrlSmall": "/images/cards/base5/19_sm.webp",
    "sellValue": 130,
    "types": [
      "Grass"
    ],
    "hp": "60",
    "pullWeight": 1.15
  },
  {
    "id": "base5-20",
    "setId": "base5",
    "number": 20,
    "name": "Dark Blastoise",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base5/20.webp",
    "imageUrlSmall": "/images/cards/base5/20_sm.webp",
    "sellValue": 400,
    "types": [
      "Water"
    ],
    "hp": "70",
    "pullWeight": 0.9
  },
  {
    "id": "base5-21",
    "setId": "base5",
    "number": 21,
    "name": "Dark Charizard",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base5/21.webp",
    "imageUrlSmall": "/images/cards/base5/21_sm.webp",
    "sellValue": 2650,
    "types": [
      "Fire"
    ],
    "hp": "80",
    "pullWeight": 0.35,
    "isChase": true
  },
  {
    "id": "base5-22",
    "setId": "base5",
    "number": 22,
    "name": "Dark Dragonite",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base5/22.webp",
    "imageUrlSmall": "/images/cards/base5/22_sm.webp",
    "sellValue": 360,
    "types": [
      "Colorless"
    ],
    "hp": "70",
    "pullWeight": 0.9
  },
  {
    "id": "base5-23",
    "setId": "base5",
    "number": 23,
    "name": "Dark Dugtrio",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base5/23.webp",
    "imageUrlSmall": "/images/cards/base5/23_sm.webp",
    "sellValue": 150,
    "types": [
      "Fighting"
    ],
    "hp": "50",
    "pullWeight": 1.1
  },
  {
    "id": "base5-24",
    "setId": "base5",
    "number": 24,
    "name": "Dark Golbat",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base5/24.webp",
    "imageUrlSmall": "/images/cards/base5/24_sm.webp",
    "sellValue": 140,
    "types": [
      "Grass"
    ],
    "hp": "50",
    "pullWeight": 1.15
  },
  {
    "id": "base5-25",
    "setId": "base5",
    "number": 25,
    "name": "Dark Gyarados",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base5/25.webp",
    "imageUrlSmall": "/images/cards/base5/25_sm.webp",
    "sellValue": 310,
    "types": [
      "Water"
    ],
    "hp": "70",
    "pullWeight": 0.95
  },
  {
    "id": "base5-26",
    "setId": "base5",
    "number": 26,
    "name": "Dark Hypno",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base5/26.webp",
    "imageUrlSmall": "/images/cards/base5/26_sm.webp",
    "sellValue": 165,
    "types": [
      "Psychic"
    ],
    "hp": "60",
    "pullWeight": 1.05
  },
  {
    "id": "base5-27",
    "setId": "base5",
    "number": 27,
    "name": "Dark Machamp",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base5/27.webp",
    "imageUrlSmall": "/images/cards/base5/27_sm.webp",
    "sellValue": 195,
    "types": [
      "Fighting"
    ],
    "hp": "70",
    "pullWeight": 1.05
  },
  {
    "id": "base5-28",
    "setId": "base5",
    "number": 28,
    "name": "Dark Magneton",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base5/28.webp",
    "imageUrlSmall": "/images/cards/base5/28_sm.webp",
    "sellValue": 155,
    "types": [
      "Lightning"
    ],
    "hp": "60",
    "pullWeight": 1.1
  },
  {
    "id": "base5-29",
    "setId": "base5",
    "number": 29,
    "name": "Dark Slowbro",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base5/29.webp",
    "imageUrlSmall": "/images/cards/base5/29_sm.webp",
    "sellValue": 180,
    "types": [
      "Psychic"
    ],
    "hp": "60",
    "pullWeight": 1.05
  },
  {
    "id": "base5-30",
    "setId": "base5",
    "number": 30,
    "name": "Dark Vileplume",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base5/30.webp",
    "imageUrlSmall": "/images/cards/base5/30_sm.webp",
    "sellValue": 145,
    "types": [
      "Grass"
    ],
    "hp": "60",
    "pullWeight": 1.1
  },
  {
    "id": "base5-31",
    "setId": "base5",
    "number": 31,
    "name": "Dark Weezing",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base5/31.webp",
    "imageUrlSmall": "/images/cards/base5/31_sm.webp",
    "sellValue": 135,
    "types": [
      "Grass"
    ],
    "hp": "60",
    "pullWeight": 1.15
  },
  {
    "id": "base5-32",
    "setId": "base5",
    "number": 32,
    "name": "Dark Charmeleon",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/32.webp",
    "imageUrlSmall": "/images/cards/base5/32_sm.webp",
    "sellValue": 65,
    "types": [
      "Fire"
    ],
    "hp": "50"
  },
  {
    "id": "base5-33",
    "setId": "base5",
    "number": 33,
    "name": "Dark Dragonair",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/33.webp",
    "imageUrlSmall": "/images/cards/base5/33_sm.webp",
    "sellValue": 60,
    "types": [
      "Colorless"
    ],
    "hp": "60"
  },
  {
    "id": "base5-34",
    "setId": "base5",
    "number": 34,
    "name": "Dark Electrode",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/34.webp",
    "imageUrlSmall": "/images/cards/base5/34_sm.webp",
    "sellValue": 32,
    "types": [
      "Lightning"
    ],
    "hp": "60"
  },
  {
    "id": "base5-35",
    "setId": "base5",
    "number": 35,
    "name": "Dark Flareon",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/35.webp",
    "imageUrlSmall": "/images/cards/base5/35_sm.webp",
    "sellValue": 62,
    "types": [
      "Fire"
    ],
    "hp": "50"
  },
  {
    "id": "base5-36",
    "setId": "base5",
    "number": 36,
    "name": "Dark Gloom",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/36.webp",
    "imageUrlSmall": "/images/cards/base5/36_sm.webp",
    "sellValue": 30,
    "types": [
      "Grass"
    ],
    "hp": "50"
  },
  {
    "id": "base5-37",
    "setId": "base5",
    "number": 37,
    "name": "Dark Golduck",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/37.webp",
    "imageUrlSmall": "/images/cards/base5/37_sm.webp",
    "sellValue": 34,
    "types": [
      "Water"
    ],
    "hp": "50"
  },
  {
    "id": "base5-38",
    "setId": "base5",
    "number": 38,
    "name": "Dark Jolteon",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/38.webp",
    "imageUrlSmall": "/images/cards/base5/38_sm.webp",
    "sellValue": 60,
    "types": [
      "Lightning"
    ],
    "hp": "50"
  },
  {
    "id": "base5-39",
    "setId": "base5",
    "number": 39,
    "name": "Dark Kadabra",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/39.webp",
    "imageUrlSmall": "/images/cards/base5/39_sm.webp",
    "sellValue": 36,
    "types": [
      "Psychic"
    ],
    "hp": "50"
  },
  {
    "id": "base5-40",
    "setId": "base5",
    "number": 40,
    "name": "Dark Machoke",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/40.webp",
    "imageUrlSmall": "/images/cards/base5/40_sm.webp",
    "sellValue": 34,
    "types": [
      "Fighting"
    ],
    "hp": "60"
  },
  {
    "id": "base5-41",
    "setId": "base5",
    "number": 41,
    "name": "Dark Muk",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/41.webp",
    "imageUrlSmall": "/images/cards/base5/41_sm.webp",
    "sellValue": 30,
    "types": [
      "Grass"
    ],
    "hp": "60"
  },
  {
    "id": "base5-42",
    "setId": "base5",
    "number": 42,
    "name": "Dark Persian",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/42.webp",
    "imageUrlSmall": "/images/cards/base5/42_sm.webp",
    "sellValue": 35,
    "types": [
      "Colorless"
    ],
    "hp": "60"
  },
  {
    "id": "base5-43",
    "setId": "base5",
    "number": 43,
    "name": "Dark Primeape",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/43.webp",
    "imageUrlSmall": "/images/cards/base5/43_sm.webp",
    "sellValue": 32,
    "types": [
      "Fighting"
    ],
    "hp": "60"
  },
  {
    "id": "base5-44",
    "setId": "base5",
    "number": 44,
    "name": "Dark Rapidash",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/44.webp",
    "imageUrlSmall": "/images/cards/base5/44_sm.webp",
    "sellValue": 34,
    "types": [
      "Fire"
    ],
    "hp": "60"
  },
  {
    "id": "base5-45",
    "setId": "base5",
    "number": 45,
    "name": "Dark Vaporeon",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/45.webp",
    "imageUrlSmall": "/images/cards/base5/45_sm.webp",
    "sellValue": 62,
    "types": [
      "Water"
    ],
    "hp": "60"
  },
  {
    "id": "base5-46",
    "setId": "base5",
    "number": 46,
    "name": "Dark Wartortle",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/46.webp",
    "imageUrlSmall": "/images/cards/base5/46_sm.webp",
    "sellValue": 58,
    "types": [
      "Water"
    ],
    "hp": "60"
  },
  {
    "id": "base5-47",
    "setId": "base5",
    "number": 47,
    "name": "Magikarp",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/47.webp",
    "imageUrlSmall": "/images/cards/base5/47_sm.webp",
    "sellValue": 52,
    "types": [
      "Water"
    ],
    "hp": "30"
  },
  {
    "id": "base5-48",
    "setId": "base5",
    "number": 48,
    "name": "Porygon",
    "supertype": "Pokémon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/48.webp",
    "imageUrlSmall": "/images/cards/base5/48_sm.webp",
    "sellValue": 38,
    "types": [
      "Colorless"
    ],
    "hp": "40"
  },
  {
    "id": "base5-49",
    "setId": "base5",
    "number": 49,
    "name": "Abra",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/49.webp",
    "imageUrlSmall": "/images/cards/base5/49_sm.webp",
    "sellValue": 18,
    "types": [
      "Psychic"
    ],
    "hp": "40"
  },
  {
    "id": "base5-50",
    "setId": "base5",
    "number": 50,
    "name": "Charmander",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/50.webp",
    "imageUrlSmall": "/images/cards/base5/50_sm.webp",
    "sellValue": 34,
    "types": [
      "Fire"
    ],
    "hp": "40"
  },
  {
    "id": "base5-51",
    "setId": "base5",
    "number": 51,
    "name": "Dark Raticate",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/51.webp",
    "imageUrlSmall": "/images/cards/base5/51_sm.webp",
    "sellValue": 15,
    "types": [
      "Colorless"
    ],
    "hp": "50"
  },
  {
    "id": "base5-52",
    "setId": "base5",
    "number": 52,
    "name": "Diglett",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/52.webp",
    "imageUrlSmall": "/images/cards/base5/52_sm.webp",
    "sellValue": 14,
    "types": [
      "Fighting"
    ],
    "hp": "40"
  },
  {
    "id": "base5-53",
    "setId": "base5",
    "number": 53,
    "name": "Dratini",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/53.webp",
    "imageUrlSmall": "/images/cards/base5/53_sm.webp",
    "sellValue": 28,
    "types": [
      "Colorless"
    ],
    "hp": "40"
  },
  {
    "id": "base5-54",
    "setId": "base5",
    "number": 54,
    "name": "Drowzee",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/54.webp",
    "imageUrlSmall": "/images/cards/base5/54_sm.webp",
    "sellValue": 15,
    "types": [
      "Psychic"
    ],
    "hp": "50"
  },
  {
    "id": "base5-55",
    "setId": "base5",
    "number": 55,
    "name": "Eevee",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/55.webp",
    "imageUrlSmall": "/images/cards/base5/55_sm.webp",
    "sellValue": 32,
    "types": [
      "Colorless"
    ],
    "hp": "40"
  },
  {
    "id": "base5-56",
    "setId": "base5",
    "number": 56,
    "name": "Ekans",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/56.webp",
    "imageUrlSmall": "/images/cards/base5/56_sm.webp",
    "sellValue": 15,
    "types": [
      "Grass"
    ],
    "hp": "50"
  },
  {
    "id": "base5-57",
    "setId": "base5",
    "number": 57,
    "name": "Grimer",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/57.webp",
    "imageUrlSmall": "/images/cards/base5/57_sm.webp",
    "sellValue": 14,
    "types": [
      "Grass"
    ],
    "hp": "40"
  },
  {
    "id": "base5-58",
    "setId": "base5",
    "number": 58,
    "name": "Koffing",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/58.webp",
    "imageUrlSmall": "/images/cards/base5/58_sm.webp",
    "sellValue": 16,
    "types": [
      "Grass"
    ],
    "hp": "40"
  },
  {
    "id": "base5-59",
    "setId": "base5",
    "number": 59,
    "name": "Machop",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/59.webp",
    "imageUrlSmall": "/images/cards/base5/59_sm.webp",
    "sellValue": 15,
    "types": [
      "Fighting"
    ],
    "hp": "50"
  },
  {
    "id": "base5-60",
    "setId": "base5",
    "number": 60,
    "name": "Magnemite",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/60.webp",
    "imageUrlSmall": "/images/cards/base5/60_sm.webp",
    "sellValue": 15,
    "types": [
      "Lightning"
    ],
    "hp": "40"
  },
  {
    "id": "base5-61",
    "setId": "base5",
    "number": 61,
    "name": "Mankey",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/61.webp",
    "imageUrlSmall": "/images/cards/base5/61_sm.webp",
    "sellValue": 14,
    "types": [
      "Fighting"
    ],
    "hp": "40"
  },
  {
    "id": "base5-62",
    "setId": "base5",
    "number": 62,
    "name": "Meowth",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/62.webp",
    "imageUrlSmall": "/images/cards/base5/62_sm.webp",
    "sellValue": 18,
    "types": [
      "Colorless"
    ],
    "hp": "40"
  },
  {
    "id": "base5-63",
    "setId": "base5",
    "number": 63,
    "name": "Oddish",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/63.webp",
    "imageUrlSmall": "/images/cards/base5/63_sm.webp",
    "sellValue": 15,
    "types": [
      "Grass"
    ],
    "hp": "50"
  },
  {
    "id": "base5-64",
    "setId": "base5",
    "number": 64,
    "name": "Ponyta",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/64.webp",
    "imageUrlSmall": "/images/cards/base5/64_sm.webp",
    "sellValue": 16,
    "types": [
      "Fire"
    ],
    "hp": "50"
  },
  {
    "id": "base5-65",
    "setId": "base5",
    "number": 65,
    "name": "Psyduck",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/65.webp",
    "imageUrlSmall": "/images/cards/base5/65_sm.webp",
    "sellValue": 18,
    "types": [
      "Water"
    ],
    "hp": "50"
  },
  {
    "id": "base5-66",
    "setId": "base5",
    "number": 66,
    "name": "Rattata",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/66.webp",
    "imageUrlSmall": "/images/cards/base5/66_sm.webp",
    "sellValue": 14,
    "types": [
      "Colorless"
    ],
    "hp": "40"
  },
  {
    "id": "base5-67",
    "setId": "base5",
    "number": 67,
    "name": "Slowpoke",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/67.webp",
    "imageUrlSmall": "/images/cards/base5/67_sm.webp",
    "sellValue": 16,
    "types": [
      "Psychic"
    ],
    "hp": "50"
  },
  {
    "id": "base5-68",
    "setId": "base5",
    "number": 68,
    "name": "Squirtle",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/68.webp",
    "imageUrlSmall": "/images/cards/base5/68_sm.webp",
    "sellValue": 32,
    "types": [
      "Water"
    ],
    "hp": "50"
  },
  {
    "id": "base5-69",
    "setId": "base5",
    "number": 69,
    "name": "Voltorb",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/69.webp",
    "imageUrlSmall": "/images/cards/base5/69_sm.webp",
    "sellValue": 14,
    "types": [
      "Lightning"
    ],
    "hp": "40"
  },
  {
    "id": "base5-70",
    "setId": "base5",
    "number": 70,
    "name": "Zubat",
    "supertype": "Pokémon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/70.webp",
    "imageUrlSmall": "/images/cards/base5/70_sm.webp",
    "sellValue": 15,
    "types": [
      "Grass"
    ],
    "hp": "40"
  },
  {
    "id": "base5-71",
    "setId": "base5",
    "number": 71,
    "name": "Here Comes Team Rocket!",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base5/71.webp",
    "imageUrlSmall": "/images/cards/base5/71_sm.webp",
    "sellValue": 125,
    "pullWeight": 1.15
  },
  {
    "id": "base5-72",
    "setId": "base5",
    "number": 72,
    "name": "Rocket's Sneak Attack",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base5/72.webp",
    "imageUrlSmall": "/images/cards/base5/72_sm.webp",
    "sellValue": 120,
    "pullWeight": 1.15
  },
  {
    "id": "base5-73",
    "setId": "base5",
    "number": 73,
    "name": "The Boss's Way",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/73.webp",
    "imageUrlSmall": "/images/cards/base5/73_sm.webp",
    "sellValue": 38
  },
  {
    "id": "base5-74",
    "setId": "base5",
    "number": 74,
    "name": "Challenge!",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/74.webp",
    "imageUrlSmall": "/images/cards/base5/74_sm.webp",
    "sellValue": 32
  },
  {
    "id": "base5-75",
    "setId": "base5",
    "number": 75,
    "name": "Digger",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/75.webp",
    "imageUrlSmall": "/images/cards/base5/75_sm.webp",
    "sellValue": 28
  },
  {
    "id": "base5-76",
    "setId": "base5",
    "number": 76,
    "name": "Imposter Oak's Revenge",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/76.webp",
    "imageUrlSmall": "/images/cards/base5/76_sm.webp",
    "sellValue": 32
  },
  {
    "id": "base5-77",
    "setId": "base5",
    "number": 77,
    "name": "Nightly Garbage Run",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/77.webp",
    "imageUrlSmall": "/images/cards/base5/77_sm.webp",
    "sellValue": 36
  },
  {
    "id": "base5-78",
    "setId": "base5",
    "number": 78,
    "name": "Goop Gas Attack",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/78.webp",
    "imageUrlSmall": "/images/cards/base5/78_sm.webp",
    "sellValue": 13
  },
  {
    "id": "base5-79",
    "setId": "base5",
    "number": 79,
    "name": "Sleep!",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "/images/cards/base5/79.webp",
    "imageUrlSmall": "/images/cards/base5/79_sm.webp",
    "sellValue": 13
  },
  {
    "id": "base5-80",
    "setId": "base5",
    "number": 80,
    "name": "Rainbow Energy",
    "supertype": "Energy",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base5/80.webp",
    "imageUrlSmall": "/images/cards/base5/80_sm.webp",
    "sellValue": 240,
    "pullWeight": 1.0
  },
  {
    "id": "base5-81",
    "setId": "base5",
    "number": 81,
    "name": "Full Heal Energy",
    "supertype": "Energy",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/81.webp",
    "imageUrlSmall": "/images/cards/base5/81_sm.webp",
    "sellValue": 30
  },
  {
    "id": "base5-82",
    "setId": "base5",
    "number": 82,
    "name": "Potion Energy",
    "supertype": "Energy",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base5/82.webp",
    "imageUrlSmall": "/images/cards/base5/82_sm.webp",
    "sellValue": 30
  },
  {
    "id": "base5-83",
    "setId": "base5",
    "number": 83,
    "name": "Dark Raichu",
    "supertype": "Pokémon",
    "rarity": "Secret Rare",
    "imageUrl": "/images/cards/base5/83.webp",
    "imageUrlSmall": "/images/cards/base5/83_sm.webp",
    "sellValue": 3850,
    "displayNumber": "83/82",
    "subset": "secret",
    "types": [
      "Lightning"
    ],
    "hp": "70",
    "pullWeight": 0.35,
    "isChase": true
  }
],
};
