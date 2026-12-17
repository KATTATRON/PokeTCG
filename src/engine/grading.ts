import type {
  Card,
  GradedSlab,
  GradingScale,
  GradingSubmission,
  GradingSubmissionCard,
} from '../types/tcg';

export const MAX_GRADING_CARDS = 30;
export const GRADING_FEE_PER_CARD = 250;

export interface TurnaroundTier {
  minCards: number;
  maxCards: number;
  label: string;
  shortDurationLabel: string;
  durationMs: number;
}

export const TURNAROUND_TIERS: TurnaroundTier[] = [
  {
    minCards: 1,
    maxCards: 5,
    label: 'Express (1–5 Cards)',
    shortDurationLabel: '5m',
    durationMs: 5 * 60 * 1000, // 5 minutes (300s)
  },
  {
    minCards: 6,
    maxCards: 10,
    label: 'Standard (6–10 Cards)',
    shortDurationLabel: '7m 30s',
    durationMs: 7.5 * 60 * 1000, // 7 min 30 sec (450s)
  },
  {
    minCards: 11,
    maxCards: 20,
    label: 'Bulk (11–20 Cards)',
    shortDurationLabel: '10m',
    durationMs: 10 * 60 * 1000, // 10 minutes (600s)
  },
  {
    minCards: 21,
    maxCards: 30,
    label: 'Mega Bulk (21–30 Cards)',
    shortDurationLabel: '15m',
    durationMs: 15 * 60 * 1000, // 15 minutes (900s)
  },
];

export function getTurnaroundTier(cardCount: number): TurnaroundTier {
  const clamped = Math.max(1, Math.min(MAX_GRADING_CARDS, cardCount));
  return (
    TURNAROUND_TIERS.find(
      (tier) => clamped >= tier.minCards && clamped <= tier.maxCards
    ) ?? TURNAROUND_TIERS[0]
  );
}

export function formatCountdown(remainingMs: number): string {
  const totalSeconds = Math.max(0, Math.ceil(remainingMs / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export interface GradeOutcomeMeta {
  grade: GradingScale;
  shortCode: string;
  label: string;
  multiplier: number;
  oddsText: string;
  isGemMint: boolean;
  isPsaOne: boolean;
  headerBgClass: string;
  badgeTextClass: string;
  slabRingClass: string;
}

const GRADE_META: Record<GradingScale, GradeOutcomeMeta> = {
  10: {
    grade: 10,
    shortCode: 'GEM MT',
    label: 'Gem Mint 10',
    multiplier: 5.0,
    oddsText: '12%',
    isGemMint: true,
    isPsaOne: false,
    headerBgClass:
      'bg-gradient-to-r from-red-600 via-amber-500 to-red-600 text-white',
    badgeTextClass: 'text-amber-300',
    slabRingClass:
      'ring-2 ring-amber-400/90 shadow-[0_0_24px_rgba(251,191,36,0.35)]',
  },
  9: {
    grade: 9,
    shortCode: 'MINT',
    label: 'Mint 9',
    multiplier: 3.5,
    oddsText: '28%',
    isGemMint: false,
    isPsaOne: false,
    headerBgClass:
      'bg-gradient-to-r from-sky-500 via-cyan-400 to-sky-500 text-slate-950',
    badgeTextClass: 'text-sky-300',
    slabRingClass:
      'ring-2 ring-sky-400/80 shadow-[0_0_18px_rgba(56,189,248,0.28)]',
  },
  8: {
    grade: 8,
    shortCode: 'NM-MT',
    label: 'Near Mint-Mint 8',
    multiplier: 2.0,
    oddsText: '30%',
    isGemMint: false,
    isPsaOne: false,
    headerBgClass: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950',
    badgeTextClass: 'text-emerald-300',
    slabRingClass: 'ring-1 ring-emerald-400/70',
  },
  7: {
    grade: 7,
    shortCode: 'NM',
    label: 'Near Mint 7',
    multiplier: 0.95,
    oddsText: '18%',
    isGemMint: false,
    isPsaOne: false,
    headerBgClass: 'bg-slate-600 text-white',
    badgeTextClass: 'text-slate-200',
    slabRingClass: 'ring-1 ring-slate-400/60',
  },
  6: {
    grade: 6,
    shortCode: 'EX-MT',
    label: 'Excellent-Mint 6',
    multiplier: 0.8,
    oddsText: '4%',
    isGemMint: false,
    isPsaOne: false,
    headerBgClass: 'bg-slate-700 text-slate-100',
    badgeTextClass: 'text-slate-300',
    slabRingClass: 'ring-1 ring-slate-500/50',
  },
  5: {
    grade: 5,
    shortCode: 'EX',
    label: 'Excellent 5',
    multiplier: 0.7,
    oddsText: '3.5%',
    isGemMint: false,
    isPsaOne: false,
    headerBgClass: 'bg-slate-700 text-slate-200',
    badgeTextClass: 'text-slate-300',
    slabRingClass: 'ring-1 ring-slate-500/50',
  },
  4: {
    grade: 4,
    shortCode: 'VG-EX',
    label: 'Very Good-EX 4',
    multiplier: 0.6,
    oddsText: '2.5%',
    isGemMint: false,
    isPsaOne: false,
    headerBgClass: 'bg-slate-700 text-slate-200',
    badgeTextClass: 'text-slate-300',
    slabRingClass: 'ring-1 ring-slate-600/60',
  },
  3: {
    grade: 3,
    shortCode: 'VG',
    label: 'Very Good 3',
    multiplier: 0.5,
    oddsText: '0.8%',
    isGemMint: false,
    isPsaOne: false,
    headerBgClass: 'bg-amber-900/90 text-amber-200',
    badgeTextClass: 'text-amber-400',
    slabRingClass: 'ring-1 ring-amber-700/60',
  },
  2: {
    grade: 2,
    shortCode: 'GOOD',
    label: 'Good 2',
    multiplier: 0.45,
    oddsText: '0.7%',
    isGemMint: false,
    isPsaOne: false,
    headerBgClass: 'bg-amber-900/90 text-amber-200',
    badgeTextClass: 'text-amber-400',
    slabRingClass: 'ring-1 ring-amber-700/60',
  },
  1: {
    grade: 1,
    shortCode: 'PSA 1',
    label: 'Poor 1 (Novelty)',
    multiplier: 0.4,
    oddsText: '0.5%',
    isGemMint: false,
    isPsaOne: true,
    headerBgClass:
      'bg-gradient-to-r from-fuchsia-700 via-purple-700 to-rose-700 text-white',
    badgeTextClass: 'text-fuchsia-300',
    slabRingClass:
      'ring-2 ring-fuchsia-400/80 shadow-[0_0_18px_rgba(217,70,239,0.28)]',
  },
};

export function getGradeMeta(grade: GradingScale): GradeOutcomeMeta {
  return GRADE_META[grade];
}

// Cumulative probability table totaling 1.00 (100%)
const GRADE_ROLL_TABLE: Array<{ grade: GradingScale; weight: number }> = [
  { grade: 10, weight: 0.12 },  // 12%
  { grade: 9, weight: 0.28 },   // 28%
  { grade: 8, weight: 0.30 },   // 30%
  { grade: 7, weight: 0.18 },   // 18%
  { grade: 6, weight: 0.04 },   // 4%  \
  { grade: 5, weight: 0.035 },  // 3.5% |- Grades 4-6 = 10%
  { grade: 4, weight: 0.025 },  // 2.5% /
  { grade: 3, weight: 0.008 },  // 0.8% \
  { grade: 2, weight: 0.007 },  // 0.7%  |- Grades 1-3 = 2%
  { grade: 1, weight: 0.005 },  // 0.5% /
];

export function rollGrade(): GradingScale {
  const r = Math.random();
  let cumulative = 0;
  for (const row of GRADE_ROLL_TABLE) {
    cumulative += row.weight;
    if (r < cumulative) {
      return row.grade;
    }
  }
  return 8;
}

function generateCertNumber(): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `PV-${num}`;
}

export function createGradingSubmission(
  selectedCards: Card[],
  now = Date.now()
): GradingSubmission {
  const capped = selectedCards.slice(0, MAX_GRADING_CARDS);
  const tier = getTurnaroundTier(capped.length);
  const items: GradingSubmissionCard[] = capped.map((card, idx) => ({
    itemId: `${now}-${idx}-${card.id}`,
    cardId: card.id,
    setId: card.setId,
  }));

  return {
    submissionId: `sub-${now}-${Math.random().toString(36).slice(2, 7)}`,
    cards: items,
    feePerCard: GRADING_FEE_PER_CARD,
    totalFee: capped.length * GRADING_FEE_PER_CARD,
    tierLabel: tier.label,
    durationMs: tier.durationMs,
    submittedAt: now,
    completesAt: now + tier.durationMs,
  };
}

export function gradeSubmissionCards(
  submission: GradingSubmission,
  cardsById: Record<string, Card>,
  now = Date.now()
): GradedSlab[] {
  return submission.cards
    .map((item, idx): GradedSlab | null => {
      const card = cardsById[item.cardId];
      if (!card) return null;
      const grade = rollGrade();
      const meta = getGradeMeta(grade);
      const gradedValue = Math.max(1, Math.round(card.sellValue * meta.multiplier));
      return {
        slabId: `slab-${now}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
        certNumber: generateCertNumber(),
        cardId: card.id,
        setId: card.setId,
        grade,
        multiplier: meta.multiplier,
        gradedValue,
        gradedAt: now,
      };
    })
    .filter((s): s is GradedSlab => s !== null);
}
