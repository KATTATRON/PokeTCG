import type { SetConfig } from '../../types/tcg';

export const BASE_SET_CONFIG: SetConfig = {
  id: 'base1',
  name: 'Base Set (Unlimited)',
  shortName: 'Base Set',
  releaseYear: 1999,
  totalCards: 102,
  packPrice: 0,
  alwaysFree: true,
  cardsPerPack: 11,
  packImage: '/images/packs/base-set-charizard.png',
  badgeText: '102 CARDS • CLASSIC 1999',
  description:
    'The iconic 1999 Unlimited Base Set featuring Charizard, Blastoise, and Venusaur. 11 cards per pack — always free to rip!',
  slotRules: {
    commons: 5,
    uncommons: 3,
    energyOrTrainer: 2,
    rareHoloUpgradeChance: 0.10,
    godPackChance: 0.015,
    doubleHitChance: 0.14,
  },
  cards: [
  {
    "id": "base1-1",
    "setId": "base1",
    "number": 1,
    "name": "Alakazam",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "https://images.pokemontcg.io/base1/1_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/1.png",
    "sellValue": 320,
    "types": [
      "Psychic"
    ],
    "hp": "80",
    "pullWeight": 0.85
  },
  {
    "id": "base1-2",
    "setId": "base1",
    "number": 2,
    "name": "Blastoise",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "https://images.pokemontcg.io/base1/2_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/2.png",
    "sellValue": 650,
    "types": [
      "Water"
    ],
    "hp": "100",
    "pullWeight": 0.5,
    "isChase": true
  },
  {
    "id": "base1-3",
    "setId": "base1",
    "number": 3,
    "name": "Chansey",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "https://images.pokemontcg.io/base1/3_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/3.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/4_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/4.png",
    "sellValue": 1200,
    "types": [
      "Fire"
    ],
    "hp": "120",
    "pullWeight": 0.35,
    "isChase": true
  },
  {
    "id": "base1-5",
    "setId": "base1",
    "number": 5,
    "name": "Clefairy",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "https://images.pokemontcg.io/base1/5_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/5.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/6_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/6.png",
    "sellValue": 290,
    "types": [
      "Water"
    ],
    "hp": "100",
    "pullWeight": 0.85
  },
  {
    "id": "base1-7",
    "setId": "base1",
    "number": 7,
    "name": "Hitmonchan",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "https://images.pokemontcg.io/base1/7_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/7.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/8_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/8.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/9_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/9.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/10_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/10.png",
    "sellValue": 360,
    "types": [
      "Psychic"
    ],
    "hp": "60",
    "pullWeight": 0.85
  },
  {
    "id": "base1-11",
    "setId": "base1",
    "number": 11,
    "name": "Nidoking",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "https://images.pokemontcg.io/base1/11_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/11.png",
    "sellValue": 260,
    "types": [
      "Grass"
    ],
    "hp": "90",
    "pullWeight": 0.85
  },
  {
    "id": "base1-12",
    "setId": "base1",
    "number": 12,
    "name": "Ninetales",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "https://images.pokemontcg.io/base1/12_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/12.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/13_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/13.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/14_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/14.png",
    "sellValue": 280,
    "types": [
      "Lightning"
    ],
    "hp": "80",
    "pullWeight": 0.85
  },
  {
    "id": "base1-15",
    "setId": "base1",
    "number": 15,
    "name": "Venusaur",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "https://images.pokemontcg.io/base1/15_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/15.png",
    "sellValue": 550,
    "types": [
      "Grass"
    ],
    "hp": "100",
    "pullWeight": 0.55,
    "isChase": true
  },
  {
    "id": "base1-16",
    "setId": "base1",
    "number": 16,
    "name": "Zapdos",
    "supertype": "Pokémon",
    "rarity": "Rare Holo",
    "imageUrl": "https://images.pokemontcg.io/base1/16_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/16.png",
    "sellValue": 340,
    "types": [
      "Lightning"
    ],
    "hp": "90",
    "pullWeight": 0.85
  },
  {
    "id": "base1-17",
    "setId": "base1",
    "number": 17,
    "name": "Beedrill",
    "supertype": "Pokémon",
    "rarity": "Rare",
    "imageUrl": "https://images.pokemontcg.io/base1/17_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/17.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/18_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/18.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/19_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/19.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/20_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/20.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/21_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/21.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/22_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/22.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/23_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/23.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/24_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/24.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/25_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/25.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/26_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/26.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/27_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/27.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/28_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/28.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/29_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/29.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/30_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/30.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/31_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/31.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/32_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/32.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/33_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/33.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/34_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/34.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/35_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/35.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/36_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/36.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/37_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/37.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/38_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/38.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/39_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/39.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/40_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/40.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/41_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/41.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/42_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/42.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/43_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/43.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/44_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/44.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/45_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/45.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/46_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/46.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/47_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/47.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/48_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/48.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/49_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/49.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/50_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/50.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/51_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/51.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/52_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/52.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/53_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/53.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/54_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/54.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/55_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/55.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/56_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/56.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/57_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/57.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/58_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/58.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/59_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/59.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/60_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/60.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/61_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/61.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/62_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/62.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/63_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/63.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/64_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/64.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/65_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/65.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/66_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/66.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/67_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/67.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/68_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/68.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/69_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/69.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/70_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/70.png",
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
    "imageUrl": "https://images.pokemontcg.io/base1/71_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/71.png",
    "sellValue": 65
  },
  {
    "id": "base1-72",
    "setId": "base1",
    "number": 72,
    "name": "Devolution Spray",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "https://images.pokemontcg.io/base1/72_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/72.png",
    "sellValue": 48
  },
  {
    "id": "base1-73",
    "setId": "base1",
    "number": 73,
    "name": "Impostor Professor Oak",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "https://images.pokemontcg.io/base1/73_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/73.png",
    "sellValue": 48
  },
  {
    "id": "base1-74",
    "setId": "base1",
    "number": 74,
    "name": "Item Finder",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "https://images.pokemontcg.io/base1/74_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/74.png",
    "sellValue": 65
  },
  {
    "id": "base1-75",
    "setId": "base1",
    "number": 75,
    "name": "Lass",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "https://images.pokemontcg.io/base1/75_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/75.png",
    "sellValue": 48
  },
  {
    "id": "base1-76",
    "setId": "base1",
    "number": 76,
    "name": "Pokémon Breeder",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "https://images.pokemontcg.io/base1/76_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/76.png",
    "sellValue": 65
  },
  {
    "id": "base1-77",
    "setId": "base1",
    "number": 77,
    "name": "Pokémon Trader",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "https://images.pokemontcg.io/base1/77_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/77.png",
    "sellValue": 48
  },
  {
    "id": "base1-78",
    "setId": "base1",
    "number": 78,
    "name": "Scoop Up",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "https://images.pokemontcg.io/base1/78_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/78.png",
    "sellValue": 65
  },
  {
    "id": "base1-79",
    "setId": "base1",
    "number": 79,
    "name": "Super Energy Removal",
    "supertype": "Trainer",
    "rarity": "Rare",
    "imageUrl": "https://images.pokemontcg.io/base1/79_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/79.png",
    "sellValue": 48
  },
  {
    "id": "base1-80",
    "setId": "base1",
    "number": 80,
    "name": "Defender",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "https://images.pokemontcg.io/base1/80_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/80.png",
    "sellValue": 16
  },
  {
    "id": "base1-81",
    "setId": "base1",
    "number": 81,
    "name": "Energy Retrieval",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "https://images.pokemontcg.io/base1/81_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/81.png",
    "sellValue": 16
  },
  {
    "id": "base1-82",
    "setId": "base1",
    "number": 82,
    "name": "Full Heal",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "https://images.pokemontcg.io/base1/82_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/82.png",
    "sellValue": 16
  },
  {
    "id": "base1-83",
    "setId": "base1",
    "number": 83,
    "name": "Maintenance",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "https://images.pokemontcg.io/base1/83_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/83.png",
    "sellValue": 16
  },
  {
    "id": "base1-84",
    "setId": "base1",
    "number": 84,
    "name": "PlusPower",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "https://images.pokemontcg.io/base1/84_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/84.png",
    "sellValue": 16
  },
  {
    "id": "base1-85",
    "setId": "base1",
    "number": 85,
    "name": "Pokémon Center",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "https://images.pokemontcg.io/base1/85_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/85.png",
    "sellValue": 16
  },
  {
    "id": "base1-86",
    "setId": "base1",
    "number": 86,
    "name": "Pokémon Flute",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "https://images.pokemontcg.io/base1/86_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/86.png",
    "sellValue": 16
  },
  {
    "id": "base1-87",
    "setId": "base1",
    "number": 87,
    "name": "Pokédex",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "https://images.pokemontcg.io/base1/87_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/87.png",
    "sellValue": 16
  },
  {
    "id": "base1-88",
    "setId": "base1",
    "number": 88,
    "name": "Professor Oak",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "https://images.pokemontcg.io/base1/88_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/88.png",
    "sellValue": 24
  },
  {
    "id": "base1-89",
    "setId": "base1",
    "number": 89,
    "name": "Revive",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "https://images.pokemontcg.io/base1/89_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/89.png",
    "sellValue": 16
  },
  {
    "id": "base1-90",
    "setId": "base1",
    "number": 90,
    "name": "Super Potion",
    "supertype": "Trainer",
    "rarity": "Uncommon",
    "imageUrl": "https://images.pokemontcg.io/base1/90_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/90.png",
    "sellValue": 16
  },
  {
    "id": "base1-91",
    "setId": "base1",
    "number": 91,
    "name": "Bill",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "https://images.pokemontcg.io/base1/91_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/91.png",
    "sellValue": 7
  },
  {
    "id": "base1-92",
    "setId": "base1",
    "number": 92,
    "name": "Energy Removal",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "https://images.pokemontcg.io/base1/92_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/92.png",
    "sellValue": 7
  },
  {
    "id": "base1-93",
    "setId": "base1",
    "number": 93,
    "name": "Gust of Wind",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "https://images.pokemontcg.io/base1/93_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/93.png",
    "sellValue": 7
  },
  {
    "id": "base1-94",
    "setId": "base1",
    "number": 94,
    "name": "Potion",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "https://images.pokemontcg.io/base1/94_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/94.png",
    "sellValue": 7
  },
  {
    "id": "base1-95",
    "setId": "base1",
    "number": 95,
    "name": "Switch",
    "supertype": "Trainer",
    "rarity": "Common",
    "imageUrl": "https://images.pokemontcg.io/base1/95_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/95.png",
    "sellValue": 7
  },
  {
    "id": "base1-96",
    "setId": "base1",
    "number": 96,
    "name": "Double Colorless Energy",
    "supertype": "Energy",
    "rarity": "Uncommon",
    "imageUrl": "https://images.pokemontcg.io/base1/96_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/96.png",
    "sellValue": 24
  },
  {
    "id": "base1-97",
    "setId": "base1",
    "number": 97,
    "name": "Fighting Energy",
    "supertype": "Energy",
    "rarity": "Energy",
    "imageUrl": "https://images.pokemontcg.io/base1/97_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/97.png",
    "sellValue": 5
  },
  {
    "id": "base1-98",
    "setId": "base1",
    "number": 98,
    "name": "Fire Energy",
    "supertype": "Energy",
    "rarity": "Energy",
    "imageUrl": "https://images.pokemontcg.io/base1/98_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/98.png",
    "sellValue": 5
  },
  {
    "id": "base1-99",
    "setId": "base1",
    "number": 99,
    "name": "Grass Energy",
    "supertype": "Energy",
    "rarity": "Energy",
    "imageUrl": "https://images.pokemontcg.io/base1/99_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/99.png",
    "sellValue": 5
  },
  {
    "id": "base1-100",
    "setId": "base1",
    "number": 100,
    "name": "Lightning Energy",
    "supertype": "Energy",
    "rarity": "Energy",
    "imageUrl": "https://images.pokemontcg.io/base1/100_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/100.png",
    "sellValue": 5
  },
  {
    "id": "base1-101",
    "setId": "base1",
    "number": 101,
    "name": "Psychic Energy",
    "supertype": "Energy",
    "rarity": "Energy",
    "imageUrl": "https://images.pokemontcg.io/base1/101_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/101.png",
    "sellValue": 5
  },
  {
    "id": "base1-102",
    "setId": "base1",
    "number": 102,
    "name": "Water Energy",
    "supertype": "Energy",
    "rarity": "Energy",
    "imageUrl": "https://images.pokemontcg.io/base1/102_hires.png",
    "imageUrlSmall": "https://images.pokemontcg.io/base1/102.png",
    "sellValue": 5
  }
],
};
