import type { SetConfig } from '../../types/tcg';

/**
 * Base Set 2 (Unlimited — Set ID: base4, Code: B2, Released Feb 24, 2000)
 *
 * Pack Price: $450 | Unlock Fee: $50,000 | 6 Cards / Pack | 8.0% Holo Rare Odds (1 Holo per 12.5 packs = $5,625 avg hit cost)
 *
 * EV Math Breakdown (After +15% C/U, +10% R, +20% Holo buff):
 *   - Slots 1–2 (Commons, 42 cards, avg $17.17): 2 × $17.17 = $34.33
 *   - Slot 3 (50% Common / 50% Basic Energy #125–#130, avg $10.00): $13.58
 *   - Slots 4–5 (Uncommons #33–#64, #109–#117, #124 DCE, 42 cards, avg $32.90): 2 × $32.90 = $65.81
 *   -> Bulk Subtotal (Slots 1–5): $113.73 / pack
 *   - Slot 6 Non-Holo Rare (92% odds, 20 cards #21–#32 & #101–#108, avg $176.05): 0.92 × $176.05 = $161.97
 *   - Slot 6 Rare Holo (8% odds, 20 cards #1–#20 weighted, weighted avg $1,473.96): 0.08 × $1,473.96 = $117.92
 *   => Total Pack Expected Value (EV): $393.61 / $450.00 (87.47% RTP)
 */
export const BASE_SET_2_CONFIG: SetConfig = {
  id: 'base4',
  name: 'Base Set 2 (Unlimited)',
  shortName: 'Base Set 2',
  releaseYear: 2000,
  releaseDate: 'Feb 24, 2000',
  totalCards: 130,
  unlockCost: 50000,
  packPrice: 450,
  alwaysFree: false,
  cardsPerPack: 6,
  packSubtitle: '6 Cards / Pack',
  packImage: '/images/packs/base2-pidgeot.png',
  packArtVariants: [
    {
      id: 'pidgeot',
      label: 'Pidgeot',
      colorLabel: 'Purple',
      image: '/images/packs/base2-pidgeot.png',
      glowClass: 'bg-purple-500/30',
    },
    {
      id: 'raichu',
      label: 'Raichu',
      colorLabel: 'Blue',
      image: '/images/packs/base2-raichu.png',
      glowClass: 'bg-sky-500/30',
    },
    {
      id: 'mewtwo',
      label: 'Mewtwo',
      colorLabel: 'Red',
      image: '/images/packs/base2-mewtwo.png',
      glowClass: 'bg-rose-500/30',
    },
    {
      id: 'gyarados',
      label: 'Gyarados',
      colorLabel: 'Yellow',
      image: '/images/packs/base2-gyarados.png',
      glowClass: 'bg-amber-400/30',
    },
  ],
  badgeText: '130 CARDS • BASE SET 2 (B2)',
  description:
    'The iconic Year 2000 Unlimited reprint set featuring Cosmos Holofoil #1–#20 led by Charizard, Mewtwo, Blastoise, Venusaur, and Gyarados across 4 classic booster wrappers!',
  packGeneratorMode: 'base4',
  pullRateSummary: [
    { label: 'Slots 1–2: Commons (42 Cards)', odds: '2 guaranteed / pack' },
    { label: 'Slot 3: Common or Basic Energy (#125–#130)', odds: '50% Common / 50% Energy' },
    { label: 'Slots 4–5: Uncommons & DCE (42 Cards)', odds: '2 guaranteed / pack' },
    { label: 'Slot 6: Non-Holo Rare (#21–#32, #101–#108)', odds: '92.0% (Always #6 Last Card)' },
    { label: 'Slot 6: Cosmos Rare Holo (#1–#20)', odds: '8.0% (1 in 12.5 packs)', highlight: true },
  ],
  slotRules: {
    commons: 2,
    uncommons: 2,
    energyOrTrainer: 1,
    rareHoloUpgradeChance: 0.08,
    godPackChance: 0,
    doubleHitChance: 0,
  },
  cards: [
  {
    "id": "base4-1",
    "setId": "base4",
    "number": 1,
    "name": "Alakazam",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base4/1.webp",
    "imageUrlSmall": "/images/cards/base4/1_sm.webp",
    "sellValue": 1680,
    "types": [
      "Psychic"
    ],
    "hp": "80",
    "pullWeight": 0.9
  },
  {
    "id": "base4-2",
    "setId": "base4",
    "number": 2,
    "name": "Blastoise",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base4/2.webp",
    "imageUrlSmall": "/images/cards/base4/2_sm.webp",
    "sellValue": 2940,
    "types": [
      "Water"
    ],
    "hp": "100",
    "pullWeight": 0.6,
    "isChase": true
  },
  {
    "id": "base4-3",
    "setId": "base4",
    "number": 3,
    "name": "Chansey",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base4/3.webp",
    "imageUrlSmall": "/images/cards/base4/3_sm.webp",
    "sellValue": 1128,
    "types": [
      "Colorless"
    ],
    "hp": "120",
    "pullWeight": 1.15
  },
  {
    "id": "base4-4",
    "setId": "base4",
    "number": 4,
    "name": "Charizard",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base4/4.webp",
    "imageUrlSmall": "/images/cards/base4/4_sm.webp",
    "sellValue": 5040,
    "types": [
      "Fire"
    ],
    "hp": "120",
    "pullWeight": 0.35,
    "isChase": true
  },
  {
    "id": "base4-5",
    "setId": "base4",
    "number": 5,
    "name": "Clefable",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base4/5.webp",
    "imageUrlSmall": "/images/cards/base4/5_sm.webp",
    "sellValue": 1056,
    "types": [
      "Colorless"
    ],
    "hp": "70",
    "pullWeight": 1.2
  },
  {
    "id": "base4-6",
    "setId": "base4",
    "number": 6,
    "name": "Clefairy",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base4/6.webp",
    "imageUrlSmall": "/images/cards/base4/6_sm.webp",
    "sellValue": 1032,
    "types": [
      "Colorless"
    ],
    "hp": "40",
    "pullWeight": 1.2
  },
  {
    "id": "base4-7",
    "setId": "base4",
    "number": 7,
    "name": "Gyarados",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base4/7.webp",
    "imageUrlSmall": "/images/cards/base4/7_sm.webp",
    "sellValue": 2100,
    "types": [
      "Water"
    ],
    "hp": "100",
    "pullWeight": 0.8,
    "isChase": true
  },
  {
    "id": "base4-8",
    "setId": "base4",
    "number": 8,
    "name": "Hitmonchan",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base4/8.webp",
    "imageUrlSmall": "/images/cards/base4/8_sm.webp",
    "sellValue": 1008,
    "types": [
      "Fighting"
    ],
    "hp": "70",
    "pullWeight": 1.25
  },
  {
    "id": "base4-9",
    "setId": "base4",
    "number": 9,
    "name": "Magneton",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base4/9.webp",
    "imageUrlSmall": "/images/cards/base4/9_sm.webp",
    "sellValue": 984,
    "types": [
      "Lightning"
    ],
    "hp": "60",
    "pullWeight": 1.25
  },
  {
    "id": "base4-10",
    "setId": "base4",
    "number": 10,
    "name": "Mewtwo",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base4/10.webp",
    "imageUrlSmall": "/images/cards/base4/10_sm.webp",
    "sellValue": 3180,
    "types": [
      "Psychic"
    ],
    "hp": "60",
    "pullWeight": 0.55,
    "isChase": true
  },
  {
    "id": "base4-11",
    "setId": "base4",
    "number": 11,
    "name": "Nidoking",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base4/11.webp",
    "imageUrlSmall": "/images/cards/base4/11_sm.webp",
    "sellValue": 1500,
    "types": [
      "Grass"
    ],
    "hp": "90",
    "pullWeight": 1.0
  },
  {
    "id": "base4-12",
    "setId": "base4",
    "number": 12,
    "name": "Nidoqueen",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base4/12.webp",
    "imageUrlSmall": "/images/cards/base4/12_sm.webp",
    "sellValue": 936,
    "types": [
      "Grass"
    ],
    "hp": "90",
    "pullWeight": 1.3
  },
  {
    "id": "base4-13",
    "setId": "base4",
    "number": 13,
    "name": "Ninetales",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base4/13.webp",
    "imageUrlSmall": "/images/cards/base4/13_sm.webp",
    "sellValue": 1176,
    "types": [
      "Fire"
    ],
    "hp": "80",
    "pullWeight": 1.15
  },
  {
    "id": "base4-14",
    "setId": "base4",
    "number": 14,
    "name": "Pidgeot",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base4/14.webp",
    "imageUrlSmall": "/images/cards/base4/14_sm.webp",
    "sellValue": 1380,
    "types": [
      "Colorless"
    ],
    "hp": "80",
    "pullWeight": 1.05
  },
  {
    "id": "base4-15",
    "setId": "base4",
    "number": 15,
    "name": "Poliwrath",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base4/15.webp",
    "imageUrlSmall": "/images/cards/base4/15_sm.webp",
    "sellValue": 1080,
    "types": [
      "Water"
    ],
    "hp": "90",
    "pullWeight": 1.2
  },
  {
    "id": "base4-16",
    "setId": "base4",
    "number": 16,
    "name": "Raichu",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base4/16.webp",
    "imageUrlSmall": "/images/cards/base4/16_sm.webp",
    "sellValue": 1740,
    "types": [
      "Lightning"
    ],
    "hp": "80",
    "pullWeight": 0.9
  },
  {
    "id": "base4-17",
    "setId": "base4",
    "number": 17,
    "name": "Scyther",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base4/17.webp",
    "imageUrlSmall": "/images/cards/base4/17_sm.webp",
    "sellValue": 1440,
    "types": [
      "Grass"
    ],
    "hp": "70",
    "pullWeight": 1.0
  },
  {
    "id": "base4-18",
    "setId": "base4",
    "number": 18,
    "name": "Venusaur",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base4/18.webp",
    "imageUrlSmall": "/images/cards/base4/18_sm.webp",
    "sellValue": 2640,
    "types": [
      "Grass"
    ],
    "hp": "100",
    "pullWeight": 0.65,
    "isChase": true
  },
  {
    "id": "base4-19",
    "setId": "base4",
    "number": 19,
    "name": "Wigglytuff",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base4/19.webp",
    "imageUrlSmall": "/images/cards/base4/19_sm.webp",
    "sellValue": 960,
    "types": [
      "Colorless"
    ],
    "hp": "80",
    "pullWeight": 1.25
  },
  {
    "id": "base4-20",
    "setId": "base4",
    "number": 20,
    "name": "Zapdos",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare Holo",
    "imageUrl": "/images/cards/base4/20.webp",
    "imageUrlSmall": "/images/cards/base4/20_sm.webp",
    "sellValue": 1620,
    "types": [
      "Lightning"
    ],
    "hp": "90",
    "pullWeight": 0.95
  },
  {
    "id": "base4-21",
    "setId": "base4",
    "number": 21,
    "name": "Beedrill",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base4/21.webp",
    "imageUrlSmall": "/images/cards/base4/21_sm.webp",
    "sellValue": 138,
    "types": [
      "Grass"
    ],
    "hp": "80"
  },
  {
    "id": "base4-22",
    "setId": "base4",
    "number": 22,
    "name": "Dragonair",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base4/22.webp",
    "imageUrlSmall": "/images/cards/base4/22_sm.webp",
    "sellValue": 286,
    "types": [
      "Colorless"
    ],
    "hp": "80"
  },
  {
    "id": "base4-23",
    "setId": "base4",
    "number": 23,
    "name": "Dugtrio",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base4/23.webp",
    "imageUrlSmall": "/images/cards/base4/23_sm.webp",
    "sellValue": 143,
    "types": [
      "Fighting"
    ],
    "hp": "70"
  },
  {
    "id": "base4-24",
    "setId": "base4",
    "number": 24,
    "name": "Electabuzz",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base4/24.webp",
    "imageUrlSmall": "/images/cards/base4/24_sm.webp",
    "sellValue": 231,
    "types": [
      "Lightning"
    ],
    "hp": "70"
  },
  {
    "id": "base4-25",
    "setId": "base4",
    "number": 25,
    "name": "Electrode",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base4/25.webp",
    "imageUrlSmall": "/images/cards/base4/25_sm.webp",
    "sellValue": 204,
    "types": [
      "Lightning"
    ],
    "hp": "80"
  },
  {
    "id": "base4-26",
    "setId": "base4",
    "number": 26,
    "name": "Kangaskhan",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base4/26.webp",
    "imageUrlSmall": "/images/cards/base4/26_sm.webp",
    "sellValue": 215,
    "types": [
      "Colorless"
    ],
    "hp": "90"
  },
  {
    "id": "base4-27",
    "setId": "base4",
    "number": 27,
    "name": "Mr. Mime",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base4/27.webp",
    "imageUrlSmall": "/images/cards/base4/27_sm.webp",
    "sellValue": 149,
    "types": [
      "Psychic"
    ],
    "hp": "40"
  },
  {
    "id": "base4-28",
    "setId": "base4",
    "number": 28,
    "name": "Pidgeotto",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base4/28.webp",
    "imageUrlSmall": "/images/cards/base4/28_sm.webp",
    "sellValue": 160,
    "types": [
      "Colorless"
    ],
    "hp": "60"
  },
  {
    "id": "base4-29",
    "setId": "base4",
    "number": 29,
    "name": "Pinsir",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base4/29.webp",
    "imageUrlSmall": "/images/cards/base4/29_sm.webp",
    "sellValue": 154,
    "types": [
      "Grass"
    ],
    "hp": "60"
  },
  {
    "id": "base4-30",
    "setId": "base4",
    "number": 30,
    "name": "Snorlax",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base4/30.webp",
    "imageUrlSmall": "/images/cards/base4/30_sm.webp",
    "sellValue": 270,
    "types": [
      "Colorless"
    ],
    "hp": "90"
  },
  {
    "id": "base4-31",
    "setId": "base4",
    "number": 31,
    "name": "Venomoth",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base4/31.webp",
    "imageUrlSmall": "/images/cards/base4/31_sm.webp",
    "sellValue": 138,
    "types": [
      "Grass"
    ],
    "hp": "70"
  },
  {
    "id": "base4-32",
    "setId": "base4",
    "number": 32,
    "name": "Victreebel",
    "supertype": "Pok\u00e9mon",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base4/32.webp",
    "imageUrlSmall": "/images/cards/base4/32_sm.webp",
    "sellValue": 193,
    "types": [
      "Grass"
    ],
    "hp": "80"
  },
  {
    "id": "base4-33",
    "setId": "base4",
    "number": 33,
    "name": "Arcanine",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/33.webp",
    "imageUrlSmall": "/images/cards/base4/33_sm.webp",
    "sellValue": 37,
    "types": [
      "Fire"
    ],
    "hp": "100"
  },
  {
    "id": "base4-34",
    "setId": "base4",
    "number": 34,
    "name": "Butterfree",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/34.webp",
    "imageUrlSmall": "/images/cards/base4/34_sm.webp",
    "sellValue": 37,
    "types": [
      "Grass"
    ],
    "hp": "70"
  },
  {
    "id": "base4-35",
    "setId": "base4",
    "number": 35,
    "name": "Charmeleon",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/35.webp",
    "imageUrlSmall": "/images/cards/base4/35_sm.webp",
    "sellValue": 57,
    "types": [
      "Fire"
    ],
    "hp": "80"
  },
  {
    "id": "base4-36",
    "setId": "base4",
    "number": 36,
    "name": "Dewgong",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/36.webp",
    "imageUrlSmall": "/images/cards/base4/36_sm.webp",
    "sellValue": 25,
    "types": [
      "Water"
    ],
    "hp": "80"
  },
  {
    "id": "base4-37",
    "setId": "base4",
    "number": 37,
    "name": "Dodrio",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/37.webp",
    "imageUrlSmall": "/images/cards/base4/37_sm.webp",
    "sellValue": 25,
    "types": [
      "Colorless"
    ],
    "hp": "70"
  },
  {
    "id": "base4-38",
    "setId": "base4",
    "number": 38,
    "name": "Dratini",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/38.webp",
    "imageUrlSmall": "/images/cards/base4/38_sm.webp",
    "sellValue": 57,
    "types": [
      "Colorless"
    ],
    "hp": "40"
  },
  {
    "id": "base4-39",
    "setId": "base4",
    "number": 39,
    "name": "Exeggutor",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/39.webp",
    "imageUrlSmall": "/images/cards/base4/39_sm.webp",
    "sellValue": 25,
    "types": [
      "Grass"
    ],
    "hp": "80"
  },
  {
    "id": "base4-40",
    "setId": "base4",
    "number": 40,
    "name": "Farfetch'd",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/40.webp",
    "imageUrlSmall": "/images/cards/base4/40_sm.webp",
    "sellValue": 25,
    "types": [
      "Colorless"
    ],
    "hp": "50"
  },
  {
    "id": "base4-41",
    "setId": "base4",
    "number": 41,
    "name": "Fearow",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/41.webp",
    "imageUrlSmall": "/images/cards/base4/41_sm.webp",
    "sellValue": 25,
    "types": [
      "Colorless"
    ],
    "hp": "70"
  },
  {
    "id": "base4-42",
    "setId": "base4",
    "number": 42,
    "name": "Growlithe",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/42.webp",
    "imageUrlSmall": "/images/cards/base4/42_sm.webp",
    "sellValue": 25,
    "types": [
      "Fire"
    ],
    "hp": "60"
  },
  {
    "id": "base4-43",
    "setId": "base4",
    "number": 43,
    "name": "Haunter",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/43.webp",
    "imageUrlSmall": "/images/cards/base4/43_sm.webp",
    "sellValue": 37,
    "types": [
      "Psychic"
    ],
    "hp": "60"
  },
  {
    "id": "base4-44",
    "setId": "base4",
    "number": 44,
    "name": "Ivysaur",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/44.webp",
    "imageUrlSmall": "/images/cards/base4/44_sm.webp",
    "sellValue": 57,
    "types": [
      "Grass"
    ],
    "hp": "60"
  },
  {
    "id": "base4-45",
    "setId": "base4",
    "number": 45,
    "name": "Jynx",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/45.webp",
    "imageUrlSmall": "/images/cards/base4/45_sm.webp",
    "sellValue": 25,
    "types": [
      "Psychic"
    ],
    "hp": "70"
  },
  {
    "id": "base4-46",
    "setId": "base4",
    "number": 46,
    "name": "Kadabra",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/46.webp",
    "imageUrlSmall": "/images/cards/base4/46_sm.webp",
    "sellValue": 37,
    "types": [
      "Psychic"
    ],
    "hp": "60"
  },
  {
    "id": "base4-47",
    "setId": "base4",
    "number": 47,
    "name": "Kakuna",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/47.webp",
    "imageUrlSmall": "/images/cards/base4/47_sm.webp",
    "sellValue": 25,
    "types": [
      "Grass"
    ],
    "hp": "80"
  },
  {
    "id": "base4-48",
    "setId": "base4",
    "number": 48,
    "name": "Lickitung",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/48.webp",
    "imageUrlSmall": "/images/cards/base4/48_sm.webp",
    "sellValue": 25,
    "types": [
      "Colorless"
    ],
    "hp": "90"
  },
  {
    "id": "base4-49",
    "setId": "base4",
    "number": 49,
    "name": "Machoke",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/49.webp",
    "imageUrlSmall": "/images/cards/base4/49_sm.webp",
    "sellValue": 25,
    "types": [
      "Fighting"
    ],
    "hp": "80"
  },
  {
    "id": "base4-50",
    "setId": "base4",
    "number": 50,
    "name": "Magikarp",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/50.webp",
    "imageUrlSmall": "/images/cards/base4/50_sm.webp",
    "sellValue": 57,
    "types": [
      "Water"
    ],
    "hp": "30"
  },
  {
    "id": "base4-51",
    "setId": "base4",
    "number": 51,
    "name": "Magmar",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/51.webp",
    "imageUrlSmall": "/images/cards/base4/51_sm.webp",
    "sellValue": 37,
    "types": [
      "Fire"
    ],
    "hp": "50"
  },
  {
    "id": "base4-52",
    "setId": "base4",
    "number": 52,
    "name": "Marowak",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/52.webp",
    "imageUrlSmall": "/images/cards/base4/52_sm.webp",
    "sellValue": 25,
    "types": [
      "Fighting"
    ],
    "hp": "60"
  },
  {
    "id": "base4-53",
    "setId": "base4",
    "number": 53,
    "name": "Nidorina",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/53.webp",
    "imageUrlSmall": "/images/cards/base4/53_sm.webp",
    "sellValue": 25,
    "types": [
      "Grass"
    ],
    "hp": "70"
  },
  {
    "id": "base4-54",
    "setId": "base4",
    "number": 54,
    "name": "Nidorino",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/54.webp",
    "imageUrlSmall": "/images/cards/base4/54_sm.webp",
    "sellValue": 25,
    "types": [
      "Grass"
    ],
    "hp": "60"
  },
  {
    "id": "base4-55",
    "setId": "base4",
    "number": 55,
    "name": "Parasect",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/55.webp",
    "imageUrlSmall": "/images/cards/base4/55_sm.webp",
    "sellValue": 25,
    "types": [
      "Grass"
    ],
    "hp": "60"
  },
  {
    "id": "base4-56",
    "setId": "base4",
    "number": 56,
    "name": "Persian",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/56.webp",
    "imageUrlSmall": "/images/cards/base4/56_sm.webp",
    "sellValue": 25,
    "types": [
      "Colorless"
    ],
    "hp": "70"
  },
  {
    "id": "base4-57",
    "setId": "base4",
    "number": 57,
    "name": "Poliwhirl",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/57.webp",
    "imageUrlSmall": "/images/cards/base4/57_sm.webp",
    "sellValue": 37,
    "types": [
      "Water"
    ],
    "hp": "60"
  },
  {
    "id": "base4-58",
    "setId": "base4",
    "number": 58,
    "name": "Raticate",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/58.webp",
    "imageUrlSmall": "/images/cards/base4/58_sm.webp",
    "sellValue": 25,
    "types": [
      "Colorless"
    ],
    "hp": "60"
  },
  {
    "id": "base4-59",
    "setId": "base4",
    "number": 59,
    "name": "Rhydon",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/59.webp",
    "imageUrlSmall": "/images/cards/base4/59_sm.webp",
    "sellValue": 37,
    "types": [
      "Fighting"
    ],
    "hp": "100"
  },
  {
    "id": "base4-60",
    "setId": "base4",
    "number": 60,
    "name": "Seaking",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/60.webp",
    "imageUrlSmall": "/images/cards/base4/60_sm.webp",
    "sellValue": 25,
    "types": [
      "Water"
    ],
    "hp": "70"
  },
  {
    "id": "base4-61",
    "setId": "base4",
    "number": 61,
    "name": "Seel",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/61.webp",
    "imageUrlSmall": "/images/cards/base4/61_sm.webp",
    "sellValue": 25,
    "types": [
      "Water"
    ],
    "hp": "60"
  },
  {
    "id": "base4-62",
    "setId": "base4",
    "number": 62,
    "name": "Tauros",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/62.webp",
    "imageUrlSmall": "/images/cards/base4/62_sm.webp",
    "sellValue": 25,
    "types": [
      "Colorless"
    ],
    "hp": "60"
  },
  {
    "id": "base4-63",
    "setId": "base4",
    "number": 63,
    "name": "Wartortle",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/63.webp",
    "imageUrlSmall": "/images/cards/base4/63_sm.webp",
    "sellValue": 57,
    "types": [
      "Water"
    ],
    "hp": "70"
  },
  {
    "id": "base4-64",
    "setId": "base4",
    "number": 64,
    "name": "Weepinbell",
    "supertype": "Pok\u00e9mon",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/64.webp",
    "imageUrlSmall": "/images/cards/base4/64_sm.webp",
    "sellValue": 25,
    "types": [
      "Grass"
    ],
    "hp": "70"
  },
  {
    "id": "base4-65",
    "setId": "base4",
    "number": 65,
    "name": "Abra",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/65.webp",
    "imageUrlSmall": "/images/cards/base4/65_sm.webp",
    "sellValue": 21,
    "types": [
      "Psychic"
    ],
    "hp": "30"
  },
  {
    "id": "base4-66",
    "setId": "base4",
    "number": 66,
    "name": "Bellsprout",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/66.webp",
    "imageUrlSmall": "/images/cards/base4/66_sm.webp",
    "sellValue": 14,
    "types": [
      "Grass"
    ],
    "hp": "40"
  },
  {
    "id": "base4-67",
    "setId": "base4",
    "number": 67,
    "name": "Bulbasaur",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/67.webp",
    "imageUrlSmall": "/images/cards/base4/67_sm.webp",
    "sellValue": 35,
    "types": [
      "Grass"
    ],
    "hp": "40"
  },
  {
    "id": "base4-68",
    "setId": "base4",
    "number": 68,
    "name": "Caterpie",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/68.webp",
    "imageUrlSmall": "/images/cards/base4/68_sm.webp",
    "sellValue": 14,
    "types": [
      "Grass"
    ],
    "hp": "40"
  },
  {
    "id": "base4-69",
    "setId": "base4",
    "number": 69,
    "name": "Charmander",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/69.webp",
    "imageUrlSmall": "/images/cards/base4/69_sm.webp",
    "sellValue": 35,
    "types": [
      "Fire"
    ],
    "hp": "50"
  },
  {
    "id": "base4-70",
    "setId": "base4",
    "number": 70,
    "name": "Cubone",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/70.webp",
    "imageUrlSmall": "/images/cards/base4/70_sm.webp",
    "sellValue": 14,
    "types": [
      "Fighting"
    ],
    "hp": "40"
  },
  {
    "id": "base4-71",
    "setId": "base4",
    "number": 71,
    "name": "Diglett",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/71.webp",
    "imageUrlSmall": "/images/cards/base4/71_sm.webp",
    "sellValue": 14,
    "types": [
      "Fighting"
    ],
    "hp": "30"
  },
  {
    "id": "base4-72",
    "setId": "base4",
    "number": 72,
    "name": "Doduo",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/72.webp",
    "imageUrlSmall": "/images/cards/base4/72_sm.webp",
    "sellValue": 14,
    "types": [
      "Colorless"
    ],
    "hp": "50"
  },
  {
    "id": "base4-73",
    "setId": "base4",
    "number": 73,
    "name": "Drowzee",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/73.webp",
    "imageUrlSmall": "/images/cards/base4/73_sm.webp",
    "sellValue": 14,
    "types": [
      "Psychic"
    ],
    "hp": "50"
  },
  {
    "id": "base4-74",
    "setId": "base4",
    "number": 74,
    "name": "Exeggcute",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/74.webp",
    "imageUrlSmall": "/images/cards/base4/74_sm.webp",
    "sellValue": 14,
    "types": [
      "Grass"
    ],
    "hp": "50"
  },
  {
    "id": "base4-75",
    "setId": "base4",
    "number": 75,
    "name": "Gastly",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/75.webp",
    "imageUrlSmall": "/images/cards/base4/75_sm.webp",
    "sellValue": 21,
    "types": [
      "Psychic"
    ],
    "hp": "30"
  },
  {
    "id": "base4-76",
    "setId": "base4",
    "number": 76,
    "name": "Goldeen",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/76.webp",
    "imageUrlSmall": "/images/cards/base4/76_sm.webp",
    "sellValue": 14,
    "types": [
      "Water"
    ],
    "hp": "40"
  },
  {
    "id": "base4-77",
    "setId": "base4",
    "number": 77,
    "name": "Jigglypuff",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/77.webp",
    "imageUrlSmall": "/images/cards/base4/77_sm.webp",
    "sellValue": 21,
    "types": [
      "Colorless"
    ],
    "hp": "60"
  },
  {
    "id": "base4-78",
    "setId": "base4",
    "number": 78,
    "name": "Machop",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/78.webp",
    "imageUrlSmall": "/images/cards/base4/78_sm.webp",
    "sellValue": 14,
    "types": [
      "Fighting"
    ],
    "hp": "50"
  },
  {
    "id": "base4-79",
    "setId": "base4",
    "number": 79,
    "name": "Magnemite",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/79.webp",
    "imageUrlSmall": "/images/cards/base4/79_sm.webp",
    "sellValue": 14,
    "types": [
      "Lightning"
    ],
    "hp": "40"
  },
  {
    "id": "base4-80",
    "setId": "base4",
    "number": 80,
    "name": "Meowth",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/80.webp",
    "imageUrlSmall": "/images/cards/base4/80_sm.webp",
    "sellValue": 21,
    "types": [
      "Colorless"
    ],
    "hp": "50"
  },
  {
    "id": "base4-81",
    "setId": "base4",
    "number": 81,
    "name": "Metapod",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/81.webp",
    "imageUrlSmall": "/images/cards/base4/81_sm.webp",
    "sellValue": 14,
    "types": [
      "Grass"
    ],
    "hp": "70"
  },
  {
    "id": "base4-82",
    "setId": "base4",
    "number": 82,
    "name": "Nidoran \u2640",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/82.webp",
    "imageUrlSmall": "/images/cards/base4/82_sm.webp",
    "sellValue": 14,
    "types": [
      "Grass"
    ],
    "hp": "60"
  },
  {
    "id": "base4-83",
    "setId": "base4",
    "number": 83,
    "name": "Nidoran \u2642",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/83.webp",
    "imageUrlSmall": "/images/cards/base4/83_sm.webp",
    "sellValue": 14,
    "types": [
      "Grass"
    ],
    "hp": "40"
  },
  {
    "id": "base4-84",
    "setId": "base4",
    "number": 84,
    "name": "Onix",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/84.webp",
    "imageUrlSmall": "/images/cards/base4/84_sm.webp",
    "sellValue": 14,
    "types": [
      "Fighting"
    ],
    "hp": "90"
  },
  {
    "id": "base4-85",
    "setId": "base4",
    "number": 85,
    "name": "Paras",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/85.webp",
    "imageUrlSmall": "/images/cards/base4/85_sm.webp",
    "sellValue": 14,
    "types": [
      "Grass"
    ],
    "hp": "40"
  },
  {
    "id": "base4-86",
    "setId": "base4",
    "number": 86,
    "name": "Pidgey",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/86.webp",
    "imageUrlSmall": "/images/cards/base4/86_sm.webp",
    "sellValue": 14,
    "types": [
      "Colorless"
    ],
    "hp": "40"
  },
  {
    "id": "base4-87",
    "setId": "base4",
    "number": 87,
    "name": "Pikachu",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/87.webp",
    "imageUrlSmall": "/images/cards/base4/87_sm.webp",
    "sellValue": 35,
    "types": [
      "Lightning"
    ],
    "hp": "40"
  },
  {
    "id": "base4-88",
    "setId": "base4",
    "number": 88,
    "name": "Poliwag",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/88.webp",
    "imageUrlSmall": "/images/cards/base4/88_sm.webp",
    "sellValue": 14,
    "types": [
      "Water"
    ],
    "hp": "40"
  },
  {
    "id": "base4-89",
    "setId": "base4",
    "number": 89,
    "name": "Rattata",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/89.webp",
    "imageUrlSmall": "/images/cards/base4/89_sm.webp",
    "sellValue": 14,
    "types": [
      "Colorless"
    ],
    "hp": "30"
  },
  {
    "id": "base4-90",
    "setId": "base4",
    "number": 90,
    "name": "Rhyhorn",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/90.webp",
    "imageUrlSmall": "/images/cards/base4/90_sm.webp",
    "sellValue": 14,
    "types": [
      "Fighting"
    ],
    "hp": "70"
  },
  {
    "id": "base4-91",
    "setId": "base4",
    "number": 91,
    "name": "Sandshrew",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/91.webp",
    "imageUrlSmall": "/images/cards/base4/91_sm.webp",
    "sellValue": 14,
    "types": [
      "Fighting"
    ],
    "hp": "40"
  },
  {
    "id": "base4-92",
    "setId": "base4",
    "number": 92,
    "name": "Spearow",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/92.webp",
    "imageUrlSmall": "/images/cards/base4/92_sm.webp",
    "sellValue": 14,
    "types": [
      "Colorless"
    ],
    "hp": "50"
  },
  {
    "id": "base4-93",
    "setId": "base4",
    "number": 93,
    "name": "Squirtle",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/93.webp",
    "imageUrlSmall": "/images/cards/base4/93_sm.webp",
    "sellValue": 35,
    "types": [
      "Water"
    ],
    "hp": "40"
  },
  {
    "id": "base4-94",
    "setId": "base4",
    "number": 94,
    "name": "Starmie",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/94.webp",
    "imageUrlSmall": "/images/cards/base4/94_sm.webp",
    "sellValue": 14,
    "types": [
      "Water"
    ],
    "hp": "60"
  },
  {
    "id": "base4-95",
    "setId": "base4",
    "number": 95,
    "name": "Staryu",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/95.webp",
    "imageUrlSmall": "/images/cards/base4/95_sm.webp",
    "sellValue": 14,
    "types": [
      "Water"
    ],
    "hp": "40"
  },
  {
    "id": "base4-96",
    "setId": "base4",
    "number": 96,
    "name": "Tangela",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/96.webp",
    "imageUrlSmall": "/images/cards/base4/96_sm.webp",
    "sellValue": 14,
    "types": [
      "Grass"
    ],
    "hp": "50"
  },
  {
    "id": "base4-97",
    "setId": "base4",
    "number": 97,
    "name": "Venonat",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/97.webp",
    "imageUrlSmall": "/images/cards/base4/97_sm.webp",
    "sellValue": 14,
    "types": [
      "Grass"
    ],
    "hp": "40"
  },
  {
    "id": "base4-98",
    "setId": "base4",
    "number": 98,
    "name": "Voltorb",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/98.webp",
    "imageUrlSmall": "/images/cards/base4/98_sm.webp",
    "sellValue": 14,
    "types": [
      "Lightning"
    ],
    "hp": "40"
  },
  {
    "id": "base4-99",
    "setId": "base4",
    "number": 99,
    "name": "Vulpix",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/99.webp",
    "imageUrlSmall": "/images/cards/base4/99_sm.webp",
    "sellValue": 14,
    "types": [
      "Fire"
    ],
    "hp": "50"
  },
  {
    "id": "base4-100",
    "setId": "base4",
    "number": 100,
    "name": "Weedle",
    "supertype": "Pok\u00e9mon",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/100.webp",
    "imageUrlSmall": "/images/cards/base4/100_sm.webp",
    "sellValue": 14,
    "types": [
      "Grass"
    ],
    "hp": "40"
  },
  {
    "id": "base4-101",
    "setId": "base4",
    "number": 101,
    "name": "Computer Search",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base4/101.webp",
    "imageUrlSmall": "/images/cards/base4/101_sm.webp",
    "sellValue": 171
  },
  {
    "id": "base4-102",
    "setId": "base4",
    "number": 102,
    "name": "Imposter Professor Oak",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base4/102.webp",
    "imageUrlSmall": "/images/cards/base4/102_sm.webp",
    "sellValue": 127
  },
  {
    "id": "base4-103",
    "setId": "base4",
    "number": 103,
    "name": "Item Finder",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base4/103.webp",
    "imageUrlSmall": "/images/cards/base4/103_sm.webp",
    "sellValue": 187
  },
  {
    "id": "base4-104",
    "setId": "base4",
    "number": 104,
    "name": "Lass",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base4/104.webp",
    "imageUrlSmall": "/images/cards/base4/104_sm.webp",
    "sellValue": 127
  },
  {
    "id": "base4-105",
    "setId": "base4",
    "number": 105,
    "name": "Pok\u00e9mon Breeder",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base4/105.webp",
    "imageUrlSmall": "/images/cards/base4/105_sm.webp",
    "sellValue": 176
  },
  {
    "id": "base4-106",
    "setId": "base4",
    "number": 106,
    "name": "Pok\u00e9mon Trader",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base4/106.webp",
    "imageUrlSmall": "/images/cards/base4/106_sm.webp",
    "sellValue": 132
  },
  {
    "id": "base4-107",
    "setId": "base4",
    "number": 107,
    "name": "Scoop Up",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base4/107.webp",
    "imageUrlSmall": "/images/cards/base4/107_sm.webp",
    "sellValue": 182
  },
  {
    "id": "base4-108",
    "setId": "base4",
    "number": 108,
    "name": "Super Energy Removal",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "/images/cards/base4/108.webp",
    "imageUrlSmall": "/images/cards/base4/108_sm.webp",
    "sellValue": 138
  },
  {
    "id": "base4-109",
    "setId": "base4",
    "number": 109,
    "name": "Defender",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/109.webp",
    "imageUrlSmall": "/images/cards/base4/109_sm.webp",
    "sellValue": 25
  },
  {
    "id": "base4-110",
    "setId": "base4",
    "number": 110,
    "name": "Energy Retrieval",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/110.webp",
    "imageUrlSmall": "/images/cards/base4/110_sm.webp",
    "sellValue": 37
  },
  {
    "id": "base4-111",
    "setId": "base4",
    "number": 111,
    "name": "Full Heal",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/111.webp",
    "imageUrlSmall": "/images/cards/base4/111_sm.webp",
    "sellValue": 25
  },
  {
    "id": "base4-112",
    "setId": "base4",
    "number": 112,
    "name": "Maintenance",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/112.webp",
    "imageUrlSmall": "/images/cards/base4/112_sm.webp",
    "sellValue": 25
  },
  {
    "id": "base4-113",
    "setId": "base4",
    "number": 113,
    "name": "PlusPower",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/113.webp",
    "imageUrlSmall": "/images/cards/base4/113_sm.webp",
    "sellValue": 37
  },
  {
    "id": "base4-114",
    "setId": "base4",
    "number": 114,
    "name": "Pok\u00e9mon Center",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/114.webp",
    "imageUrlSmall": "/images/cards/base4/114_sm.webp",
    "sellValue": 25
  },
  {
    "id": "base4-115",
    "setId": "base4",
    "number": 115,
    "name": "Pok\u00e9dex",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/115.webp",
    "imageUrlSmall": "/images/cards/base4/115_sm.webp",
    "sellValue": 25
  },
  {
    "id": "base4-116",
    "setId": "base4",
    "number": 116,
    "name": "Professor Oak",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/116.webp",
    "imageUrlSmall": "/images/cards/base4/116_sm.webp",
    "sellValue": 57
  },
  {
    "id": "base4-117",
    "setId": "base4",
    "number": 117,
    "name": "Super Potion",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/117.webp",
    "imageUrlSmall": "/images/cards/base4/117_sm.webp",
    "sellValue": 25
  },
  {
    "id": "base4-118",
    "setId": "base4",
    "number": 118,
    "name": "Bill",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/118.webp",
    "imageUrlSmall": "/images/cards/base4/118_sm.webp",
    "sellValue": 21
  },
  {
    "id": "base4-119",
    "setId": "base4",
    "number": 119,
    "name": "Energy Removal",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/119.webp",
    "imageUrlSmall": "/images/cards/base4/119_sm.webp",
    "sellValue": 14
  },
  {
    "id": "base4-120",
    "setId": "base4",
    "number": 120,
    "name": "Gust of Wind",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/120.webp",
    "imageUrlSmall": "/images/cards/base4/120_sm.webp",
    "sellValue": 21
  },
  {
    "id": "base4-121",
    "setId": "base4",
    "number": 121,
    "name": "Pok\u00e9 Ball",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/121.webp",
    "imageUrlSmall": "/images/cards/base4/121_sm.webp",
    "sellValue": 21
  },
  {
    "id": "base4-122",
    "setId": "base4",
    "number": 122,
    "name": "Potion",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/122.webp",
    "imageUrlSmall": "/images/cards/base4/122_sm.webp",
    "sellValue": 14
  },
  {
    "id": "base4-123",
    "setId": "base4",
    "number": 123,
    "name": "Switch",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "/images/cards/base4/123.webp",
    "imageUrlSmall": "/images/cards/base4/123_sm.webp",
    "sellValue": 14
  },
  {
    "id": "base4-124",
    "setId": "base4",
    "number": 124,
    "name": "Double Colorless Energy",
    "supertype": "Energy",
    "rarity": "Uncommon",
    "imageUrl": "/images/cards/base4/124.webp",
    "imageUrlSmall": "/images/cards/base4/124_sm.webp",
    "sellValue": 57
  },
  {
    "id": "base4-125",
    "setId": "base4",
    "number": 125,
    "name": "Fighting Energy",
    "supertype": "Energy",
    "rarity": "Energy",
    "imageUrl": "/images/cards/base4/125.webp",
    "imageUrlSmall": "/images/cards/base4/125_sm.webp",
    "sellValue": 10
  },
  {
    "id": "base4-126",
    "setId": "base4",
    "number": 126,
    "name": "Fire Energy",
    "supertype": "Energy",
    "rarity": "Energy",
    "imageUrl": "/images/cards/base4/126.webp",
    "imageUrlSmall": "/images/cards/base4/126_sm.webp",
    "sellValue": 10
  },
  {
    "id": "base4-127",
    "setId": "base4",
    "number": 127,
    "name": "Grass Energy",
    "supertype": "Energy",
    "rarity": "Energy",
    "imageUrl": "/images/cards/base4/127.webp",
    "imageUrlSmall": "/images/cards/base4/127_sm.webp",
    "sellValue": 10
  },
  {
    "id": "base4-128",
    "setId": "base4",
    "number": 128,
    "name": "Lightning Energy",
    "supertype": "Energy",
    "rarity": "Energy",
    "imageUrl": "/images/cards/base4/128.webp",
    "imageUrlSmall": "/images/cards/base4/128_sm.webp",
    "sellValue": 10
  },
  {
    "id": "base4-129",
    "setId": "base4",
    "number": 129,
    "name": "Psychic Energy",
    "supertype": "Energy",
    "rarity": "Energy",
    "imageUrl": "/images/cards/base4/129.webp",
    "imageUrlSmall": "/images/cards/base4/129_sm.webp",
    "sellValue": 10
  },
  {
    "id": "base4-130",
    "setId": "base4",
    "number": 130,
    "name": "Water Energy",
    "supertype": "Energy",
    "rarity": "Energy",
    "imageUrl": "/images/cards/base4/130.webp",
    "imageUrlSmall": "/images/cards/base4/130_sm.webp",
    "sellValue": 10
  }
],
};
