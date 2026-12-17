import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { CARDS_BY_ID, SETS } from './data/sets';
import { generatePack } from './engine/packGenerator';
import {
  createGradingSubmission,
  getGradeMeta,
  gradeSubmissionCards,
} from './engine/grading';
import {
  AUTO_OPEN_TIERS,
  AUTO_OPEN_UNLOCK_PRICE,
  STIPEND_AMOUNT,
  applyMoneyBoost,
  createInitialGameState,
  getAutoOpenSeconds,
  getGradedHitCardsForSet,
  getMoneyBoostInfo,
  hasSeenLatestChangelog,
  isSetUnlocked,
  isSoftLocked,
  loadGameState,
  markChangelogSeen,
  saveGameState,
} from './engine/storage';
import {
  loadSoundEnabled,
  playHitPull,
  saveSoundEnabled,
  unlockAudio,
} from './engine/sound';
import type {
  AutoOpenSpeedTier,
  Card,
  GameState,
  GradedSlab,
  GradingScale,
  GradingSubmission,
  PulledCard,
  SetConfig,
} from './types/tcg';
import { TopBar } from './components/TopBar';
import { BottomNav } from './components/BottomNav';
import type { ActiveTab } from './components/BottomNav';
import { ShopView } from './components/ShopView';
import { BinderView } from './components/BinderView';
import { GradingView } from './components/GradingView';
import { StatsView } from './components/StatsView';
import { PackOpeningModal } from './components/PackOpeningModal';
import { CardInspectModal } from './components/CardInspectModal';
import { SlabReturnModal } from './components/SlabReturnModal';
import { SlabInspectModal } from './components/SlabInspectModal';
import { UpdateLogModal } from './components/UpdateLogModal';
import { DevToolsModal } from './components/DevToolsModal';

interface ActivePackSession {
  packSessionId: number;
  set: SetConfig;
  packImageOverride?: string;
  fixedPackArtOverride?: string;
  pulls: PulledCard[];
  isGodPack: boolean;
}

interface ActiveSlabReturnSession {
  submissionId: string;
  slabs: GradedSlab[];
}

export function App() {
  const [gameState, setGameState] = useState<GameState>(() => loadGameState());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadSoundEnabled());
  const [showUpdateLog, setShowUpdateLog] = useState<boolean>(
    () => !hasSeenLatestChangelog()
  );
  const [activeTab, setActiveTab] = useState<ActiveTab>('shop');
  const [shopTargetSetId, setShopTargetSetId] = useState<string | null>(null);
  const [activePack, setActivePack] = useState<ActivePackSession | null>(null);
  const [autoOpenActive, setAutoOpenActive] = useState(false);
  const [activeSlabReturn, setActiveSlabReturn] =
    useState<ActiveSlabReturnSession | null>(null);
  const [inspectingCard, setInspectingCard] = useState<Card | null>(null);
  const [inspectOwnedList, setInspectOwnedList] = useState<Card[]>([]);
  const [inspectingSlab, setInspectingSlab] = useState<GradedSlab | null>(null);
  const [inspectSlabsList, setInspectSlabsList] = useState<GradedSlab[]>([]);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [toast, setToast] = useState<string | null>(null);
  const [showDevTools, setShowDevTools] = useState(false);

  useEffect(() => {
    saveGameState(gameState);
  }, [gameState]);

  useEffect(() => {
    saveSoundEnabled(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        setShowDevTools((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent accidental background Shop/Binder/Stats scrolling on iOS, Android, and desktop while any modal is open
  const hasAnyModalOpen = Boolean(
    activePack ||
      activeSlabReturn ||
      inspectingCard ||
      inspectingSlab ||
      showUpdateLog ||
      showDevTools
  );
  useEffect(() => {
    if (!hasAnyModalOpen) return;
    const scrollY = window.scrollY;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyPosition = document.body.style.position;
    const prevBodyTop = document.body.style.top;
    const prevBodyLeft = document.body.style.left;
    const prevBodyRight = document.body.style.right;
    const prevBodyWidth = document.body.style.width;
    const prevOverscroll = document.body.style.overscrollBehavior;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    document.body.style.overscrollBehavior = 'none';

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.position = prevBodyPosition;
      document.body.style.top = prevBodyTop;
      document.body.style.left = prevBodyLeft;
      document.body.style.right = prevBodyRight;
      document.body.style.width = prevBodyWidth;
      document.body.style.overscrollBehavior = prevOverscroll;
      window.scrollTo(0, scrollY);
    };
  }, [hasAnyModalOpen]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const hasFreePackOrStipend =
    SETS.some((s) => s.alwaysFree) ||
    Object.values(gameState.freePacksAvailable).some(Boolean) ||
    isSoftLocked(gameState);

  const resolvePackArtImage = (
    set: SetConfig,
    fixedOverride?: string
  ): string | undefined => {
    if (fixedOverride) return fixedOverride;
    if (set.packArtVariants && set.packArtVariants.length > 0) {
      const idx = Math.floor(Math.random() * set.packArtVariants.length);
      return set.packArtVariants[idx].image;
    }
    return undefined;
  };

  const launchPack = (
    set: SetConfig,
    availableCoins: number,
    currentCollection: Record<string, number>,
    freePacksMap: Record<string, boolean>,
    unlockedIds?: string[],
    fixedPackArtOverride?: string
  ): ActivePackSession | null => {
    if (!isSetUnlocked(set, unlockedIds ?? gameState.unlockedSetIds)) {
      return null;
    }
    const isFree = Boolean(
      set.alwaysFree ||
        set.packPrice === 0 ||
        (set.id !== '30c' && freePacksMap[set.id])
    );
    if (!isFree && availableCoins < set.packPrice) return null;

    const result = generatePack(set, currentCollection);

    const holosInPack = result.cards.filter(
      (p) =>
        p.card.rarity === 'Rare Holo' ||
        p.card.rarity === 'Secret Rare' ||
        p.card.rarity === 'Double Rare' ||
        p.card.rarity === 'Illustration Rare' ||
        p.card.rarity === 'Special Illustration Rare' ||
        p.card.rarity === 'Futuristic Rare' ||
        p.card.rarity === 'Classic Collection' ||
        p.card.rarity === 'RGB Rare'
    ).length;
    const chaseInPack = result.cards.filter((p) => p.card.isChase).length;

    setGameState((prev) => ({
      ...prev,
      coins: isFree ? prev.coins : prev.coins - set.packPrice,
      freePacksAvailable:
        isFree && !set.alwaysFree
          ? { ...prev.freePacksAvailable, [set.id]: false }
          : prev.freePacksAvailable,
      stats: {
        ...prev.stats,
        packsOpened: prev.stats.packsOpened + 1,
        totalCardsPulled: prev.stats.totalCardsPulled + result.cards.length,
        holosPulled: prev.stats.holosPulled + holosInPack,
        chasePulled: prev.stats.chasePulled + chaseInPack,
        godPacksPulled: prev.stats.godPacksPulled + (result.isGodPack ? 1 : 0),
        totalCoinsSpent: prev.stats.totalCoinsSpent + (isFree ? 0 : set.packPrice),
      },
    }));

    return {
      packSessionId: Date.now() + Math.random(),
      set,
      packImageOverride: resolvePackArtImage(set, fixedPackArtOverride),
      fixedPackArtOverride,
      pulls: result.cards,
      isGodPack: result.isGodPack,
    };
  };

  const handleOpenPack = (set: SetConfig, packArtOverride?: string) => {
    unlockAudio();
    setAutoOpenActive(false);
    const session = launchPack(
      set,
      gameState.coins,
      gameState.collection,
      gameState.freePacksAvailable,
      gameState.unlockedSetIds,
      packArtOverride
    );
    if (session) {
      setActivePack(session);
    }
  };

  const handleUnlockSet = (set: SetConfig) => {
    unlockAudio();
    if (isSetUnlocked(set, gameState.unlockedSetIds)) return;
    const cost = set.unlockCost ?? 0;
    if (gameState.coins < cost) return;

    setGameState((prev) => {
      if (isSetUnlocked(set, prev.unlockedSetIds) || prev.coins < cost) return prev;
      return {
        ...prev,
        coins: prev.coins - cost,
        unlockedSetIds: Array.from(new Set([...(prev.unlockedSetIds ?? []), set.id])),
        stats: {
          ...prev.stats,
          totalCoinsSpent: prev.stats.totalCoinsSpent + cost,
        },
      };
    });

    playHitPull('holo', soundEnabled);
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#f59e0b', '#fbbf24', '#38bdf8', '#10b981', '#ffffff'],
    });
    showToast(`Unlocked ${set.name}! Packs are now $${set.packPrice}.`);
  };

  const handleStartAutoOpen = (set: SetConfig, packArtOverride?: string) => {
    if (!gameState.autoOpenUnlocked) return;
    unlockAudio();
    const session = launchPack(
      set,
      gameState.coins,
      gameState.collection,
      gameState.freePacksAvailable,
      gameState.unlockedSetIds,
      packArtOverride
    );
    if (session) {
      setAutoOpenActive(true);
      setActivePack(session);
    }
  };

  const handleUnlockAutoOpen = () => {
    unlockAudio();
    if (gameState.autoOpenUnlocked || gameState.coins < AUTO_OPEN_UNLOCK_PRICE) return;
    setGameState((prev) => ({
      ...prev,
      coins: prev.coins - AUTO_OPEN_UNLOCK_PRICE,
      autoOpenUnlocked: true,
      autoOpenSpeedTier: 0,
      stats: {
        ...prev.stats,
        totalCoinsSpent: prev.stats.totalCoinsSpent + AUTO_OPEN_UNLOCK_PRICE,
      },
    }));
    showToast('Auto Pack Opener unlocked (8s / pack)!');
  };

  const handleUpgradeAutoOpen = () => {
    unlockAudio();
    if (!gameState.autoOpenUnlocked || gameState.autoOpenSpeedTier >= 3) return;
    const curTierMeta = AUTO_OPEN_TIERS.find(
      (t) => t.tier === gameState.autoOpenSpeedTier
    );
    const nextTier = (gameState.autoOpenSpeedTier + 1) as AutoOpenSpeedTier;
    const nextTierMeta = AUTO_OPEN_TIERS.find((t) => t.tier === nextTier);
    const cost = curTierMeta?.upgradeCost ?? null;
    if (!nextTierMeta || cost === null || gameState.coins < cost) return;

    setGameState((prev) => ({
      ...prev,
      coins: prev.coins - cost,
      autoOpenSpeedTier: nextTier,
      stats: {
        ...prev.stats,
        totalCoinsSpent: prev.stats.totalCoinsSpent + cost,
      },
    }));
    showToast(`Auto Open upgraded to ${nextTierMeta.seconds}s / pack!`);
  };

  const moneyBoost = getMoneyBoostInfo(gameState.collection, gameState.gradedSlabs);

  const handlePackComplete = (
    keptPulls: PulledCard[],
    soldPulls: PulledCard[],
    openAgain = false
  ) => {
    const wasAuto = autoOpenActive;
    const nextCollectionCheck = { ...gameState.collection };
    for (const p of keptPulls) {
      nextCollectionCheck[p.card.id] = (nextCollectionCheck[p.card.id] ?? 0) + 1;
    }
    const postKeepBoost = getMoneyBoostInfo(
      nextCollectionCheck,
      gameState.gradedSlabs
    );
    const newlyCompletedSet = postKeepBoost.bonusPct > moneyBoost.bonusPct;
    const rawEarned = soldPulls.reduce((sum, p) => sum + p.card.sellValue, 0);
    const earned = applyMoneyBoost(rawEarned, postKeepBoost.multiplier);
    const nextCoinsAfterPack = gameState.coins + earned;
    const finishedSet = activePack?.set;

    setGameState((prev) => {
      const nextCollection = { ...prev.collection };
      for (const p of keptPulls) {
        nextCollection[p.card.id] = (nextCollection[p.card.id] ?? 0) + 1;
      }

      return {
        ...prev,
        coins: prev.coins + earned,
        collection: nextCollection,
        stats: {
          ...prev.stats,
          totalCoinsEarned: prev.stats.totalCoinsEarned + earned,
        },
      };
    });

    if (openAgain && finishedSet) {
      const nextSession = launchPack(
        finishedSet,
        nextCoinsAfterPack,
        nextCollectionCheck,
        gameState.freePacksAvailable,
        gameState.unlockedSetIds,
        activePack?.fixedPackArtOverride
      );
      if (nextSession) {
        setActivePack(nextSession);
        if (newlyCompletedSet) {
          showToast(`Set Complete! +${postKeepBoost.bonusPct}% Money Boost Active!`);
        } else if (earned > 0) {
          showToast(`Saved pack (+$${earned.toLocaleString()}) • Opening next!`);
        }
        return;
      }
    }

    setAutoOpenActive(false);
    setActivePack(null);

    if (wasAuto && !openAgain) {
      showToast(`Auto Open stopped — out of cash! Kept ${keptPulls.length} cards.`);
    } else if (wasAuto && openAgain) {
      showToast(`Auto Open stopped — out of cash! Kept ${keptPulls.length} cards.`);
    } else if (newlyCompletedSet) {
      showToast(
        `Set Complete! +${postKeepBoost.bonusPct}% Money Boost Active!`
      );
    } else if (keptPulls.length > 0 && soldPulls.length > 0) {
      showToast(
        `Kept ${keptPulls.length} cards • Sold ${soldPulls.length} for +$${earned.toLocaleString()}`
      );
    } else if (soldPulls.length > 0) {
      showToast(`Sold all ${soldPulls.length} cards for +$${earned.toLocaleString()}!`);
    } else {
      showToast(`Added ${keptPulls.length} cards to your Binder!`);
    }
  };

  const handleSellOneCard = (card: Card) => {
    const currentQty = gameState.collection[card.id] ?? 0;
    if (currentQty <= 0) return;

    const earned = applyMoneyBoost(card.sellValue, moneyBoost.multiplier);

    setGameState((prev) => {
      const nextCollection = { ...prev.collection };
      const qty = nextCollection[card.id] ?? 0;
      if (qty <= 1) {
        delete nextCollection[card.id];
      } else {
        nextCollection[card.id] = qty - 1;
      }
      return {
        ...prev,
        coins: prev.coins + earned,
        collection: nextCollection,
        stats: {
          ...prev.stats,
          totalCoinsEarned: prev.stats.totalCoinsEarned + earned,
        },
      };
    });

    if (currentQty <= 1) {
      const remaining = inspectOwnedList.filter(
        (c) => c.id !== card.id && (gameState.collection[c.id] ?? 0) > 0
      );
      if (remaining.length > 0) {
        const oldIdx = inspectOwnedList.findIndex((c) => c.id === card.id);
        const nextIdx = Math.min(Math.max(0, oldIdx), remaining.length - 1);
        setInspectingCard(remaining[nextIdx]);
        setInspectOwnedList(remaining);
      } else {
        setInspectingCard(null);
        setInspectOwnedList([]);
      }
    }
    showToast(`Sold ${card.name} for +$${earned.toLocaleString()}`);
  };

  const handleSellCardDuplicates = (card: Card) => {
    const currentQty = gameState.collection[card.id] ?? 0;
    if (currentQty <= 1) return;

    const dupesToSell = currentQty - 1;
    const earned = applyMoneyBoost(dupesToSell * card.sellValue, moneyBoost.multiplier);

    setGameState((prev) => {
      const qty = prev.collection[card.id] ?? 0;
      if (qty <= 1) return prev;
      return {
        ...prev,
        coins: prev.coins + earned,
        collection: {
          ...prev.collection,
          [card.id]: 1,
        },
        stats: {
          ...prev.stats,
          totalCoinsEarned: prev.stats.totalCoinsEarned + earned,
        },
      };
    });

    showToast(
      `Sold ${dupesToSell} duplicate ${card.name} for +$${earned.toLocaleString()}`
    );
  };

  const handleSellAllDuplicates = (setId?: string) => {
    let soldCount = 0;
    let rawEarned = 0;

    for (const [cardId, qty] of Object.entries(gameState.collection)) {
      if (qty > 1) {
        const card = CARDS_BY_ID[cardId];
        if (card && (!setId || card.setId === setId)) {
          soldCount += qty - 1;
          rawEarned += card.sellValue * (qty - 1);
        }
      }
    }
    if (soldCount === 0) return;

    const earned = applyMoneyBoost(rawEarned, moneyBoost.multiplier);
    const setName = setId ? SETS.find((s) => s.id === setId)?.shortName : undefined;

    setGameState((prev) => {
      const nextCollection: Record<string, number> = { ...prev.collection };
      for (const [cardId, qty] of Object.entries(prev.collection)) {
        if (qty > 1) {
          const card = CARDS_BY_ID[cardId];
          if (card && (!setId || card.setId === setId)) {
            nextCollection[cardId] = 1;
          }
        }
      }

      return {
        ...prev,
        coins: prev.coins + earned,
        collection: nextCollection,
        stats: {
          ...prev.stats,
          totalCoinsEarned: prev.stats.totalCoinsEarned + earned,
        },
      };
    });

    showToast(
      `Sold ${soldCount} ${setName ? `${setName} ` : ''}duplicates for +$${earned.toLocaleString()}!`
    );
  };

  const handleClaimStipend = () => {
    setGameState((prev) => ({
      ...prev,
      coins: prev.coins + STIPEND_AMOUNT,
      lastStipendAt: Date.now(),
      stats: {
        ...prev.stats,
        stipendsClaimed: prev.stats.stipendsClaimed + 1,
      },
    }));
    showToast(`Claimed +$${STIPEND_AMOUNT} Trainer Stipend!`);
  };

  useEffect(() => {
    if (gameState.gradingSubmissions.length === 0) return;
    setNowMs(Date.now());
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    const onVis = () => {
      if (document.visibilityState === 'visible') {
        setNowMs(Date.now());
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [gameState.gradingSubmissions.length]);

  const hasReadyGrading = gameState.gradingSubmissions.some(
    (s) => nowMs >= s.completesAt
  );

  const handleResetSave = () => {
    const fresh = createInitialGameState();
    setGameState(fresh);
    saveGameState(fresh);
    setActiveTab('shop');
    showToast('Save data reset! Your free Base Set pack is ready.');
  };

  const handleSubmitForGrading = (selectedCounts: Record<string, number>) => {
    unlockAudio();
    const cardsToGrade: Card[] = [];
    for (const [cardId, count] of Object.entries(selectedCounts)) {
      const owned = gameState.collection[cardId] ?? 0;
      const card = CARDS_BY_ID[cardId];
      if (!card || owned <= 0 || count <= 0) continue;
      const qty = Math.min(count, owned);
      for (let i = 0; i < qty; i++) {
        cardsToGrade.push(card);
      }
    }

    if (cardsToGrade.length === 0) return;
    const submission = createGradingSubmission(cardsToGrade);
    if (gameState.coins < submission.totalFee) {
      showToast('Not enough balance for grading fee!');
      return;
    }

    setGameState((prev) => {
      const nextCollection = { ...prev.collection };
      for (const item of submission.cards) {
        const cur = nextCollection[item.cardId] ?? 0;
        if (cur <= 1) {
          delete nextCollection[item.cardId];
        } else {
          nextCollection[item.cardId] = cur - 1;
        }
      }
      return {
        ...prev,
        coins: prev.coins - submission.totalFee,
        collection: nextCollection,
        gradingSubmissions: [submission, ...prev.gradingSubmissions],
        stats: {
          ...prev.stats,
          totalCoinsSpent: prev.stats.totalCoinsSpent + submission.totalFee,
        },
      };
    });

    showToast(
      `Submitted ${submission.cards.length} ${
        submission.cards.length === 1 ? 'card' : 'cards'
      } for grading!`
    );
  };

  const handleOpenReturnBox = (submission: GradingSubmission) => {
    unlockAudio();
    const slabs = gradeSubmissionCards(submission, CARDS_BY_ID);
    setActiveSlabReturn({
      submissionId: submission.submissionId,
      slabs,
    });
  };

  const handleSlabReturnComplete = (
    keptSlabs: GradedSlab[],
    soldSlabs: GradedSlab[]
  ) => {
    if (!activeSlabReturn) return;
    const nextSlabsCheck = [...keptSlabs, ...gameState.gradedSlabs];
    const postKeepBoost = getMoneyBoostInfo(gameState.collection, nextSlabsCheck);
    const unlockedHigherBoost = postKeepBoost.bonusPct > moneyBoost.bonusPct;
    const earned = soldSlabs.reduce((sum, s) => sum + s.gradedValue, 0);
    const totalProcessed = keptSlabs.length + soldSlabs.length;
    const tensCount = [...keptSlabs, ...soldSlabs].filter((s) => s.grade === 10).length;

    setGameState((prev) => ({
      ...prev,
      coins: prev.coins + earned,
      gradingSubmissions: prev.gradingSubmissions.filter(
        (s) => s.submissionId !== activeSlabReturn.submissionId
      ),
      gradedSlabs: [...keptSlabs, ...prev.gradedSlabs],
      stats: {
        ...prev.stats,
        totalCoinsEarned: prev.stats.totalCoinsEarned + earned,
        cardsGraded: prev.stats.cardsGraded + totalProcessed,
        gemMintTensPulled: prev.stats.gemMintTensPulled + tensCount,
      },
    }));

    setActiveSlabReturn(null);

    if (unlockedHigherBoost) {
      showToast(`Graded Hit Binder Boost! +${postKeepBoost.bonusPct}% Cash Boost Active!`);
    } else if (keptSlabs.length > 0 && soldSlabs.length > 0) {
      showToast(
        `Vaulted ${keptSlabs.length} slabs • Sold ${soldSlabs.length} for +$${earned.toLocaleString()}`
      );
    } else if (soldSlabs.length > 0) {
      showToast(`Sold all ${soldSlabs.length} slabs for +$${earned.toLocaleString()}!`);
    } else {
      showToast(`Added ${keptSlabs.length} graded slabs to your Vault!`);
    }
  };

  const handleSellSlab = (slab: GradedSlab) => {
    const card = CARDS_BY_ID[slab.cardId];
    const earned = slab.gradedValue;
    setGameState((prev) => ({
      ...prev,
      coins: prev.coins + earned,
      gradedSlabs: prev.gradedSlabs.filter((s) => s.slabId !== slab.slabId),
      stats: {
        ...prev.stats,
        totalCoinsEarned: prev.stats.totalCoinsEarned + earned,
      },
    }));

    const remaining = inspectSlabsList.filter((s) => s.slabId !== slab.slabId);
    if (remaining.length > 0) {
      const oldIdx = inspectSlabsList.findIndex((s) => s.slabId === slab.slabId);
      const nextIdx = Math.min(Math.max(0, oldIdx), remaining.length - 1);
      setInspectingSlab(remaining[nextIdx]);
      setInspectSlabsList(remaining);
    } else {
      setInspectingSlab(null);
      setInspectSlabsList([]);
    }

    showToast(
      `Sold Grade ${slab.grade} ${card?.name ?? 'Slab'} for +$${earned.toLocaleString()}`
    );
  };

  const handleDevSetCoins = (coins: number) => {
    const safeCoins = Math.max(0, Math.round(coins));
    setGameState((prev) => ({ ...prev, coins: safeCoins }));
    showToast(`Balance set to $${safeCoins.toLocaleString()}`);
  };

  const handleDevAddCoins = (delta: number) => {
    const safeDelta = Math.round(delta);
    setGameState((prev) => ({
      ...prev,
      coins: Math.max(0, prev.coins + safeDelta),
    }));
    showToast(`Added $${safeDelta.toLocaleString()}`);
  };

  const handleDevSkipGradingTimers = () => {
    const finishedAt = Date.now() - 1000;
    setGameState((prev) => ({
      ...prev,
      gradingSubmissions: prev.gradingSubmissions.map((sub) => ({
        ...sub,
        completesAt: finishedAt,
      })),
    }));
    setNowMs(Date.now());
    showToast('All active grading orders finished!');
  };

  const handleDevSpawnCard = (card: Card, count: number) => {
    setGameState((prev) => ({
      ...prev,
      collection: {
        ...prev.collection,
        [card.id]: (prev.collection[card.id] ?? 0) + count,
      },
    }));
    showToast(`Spawned +${count} ${card.name}`);
  };

  const handleDevSpawnSlab = (card: Card, grade: GradingScale) => {
    const now = Date.now();
    const meta = getGradeMeta(grade);
    const newSlab: GradedSlab = {
      slabId: `slab-dev-${now}-${Math.random().toString(36).slice(2, 7)}`,
      certNumber: `PV-${Math.floor(100000 + Math.random() * 900000)}`,
      cardId: card.id,
      setId: card.setId,
      grade,
      multiplier: meta.multiplier,
      gradedValue: Math.max(1, Math.round(card.sellValue * meta.multiplier)),
      gradedAt: now,
    };
    setGameState((prev) => ({
      ...prev,
      gradedSlabs: [newSlab, ...prev.gradedSlabs],
    }));
    showToast(`Spawned Grade ${grade} ${card.name} slab`);
  };

  const handleDevCompleteSet = (setId: string) => {
    const targetSet = SETS.find((s) => s.id === setId);
    if (!targetSet) return;
    setGameState((prev) => {
      const nextCollection = { ...prev.collection };
      for (const card of targetSet.cards) {
        nextCollection[card.id] = Math.max(nextCollection[card.id] ?? 0, 1);
      }
      return {
        ...prev,
        unlockedSetIds: Array.from(new Set([...(prev.unlockedSetIds ?? []), targetSet.id])),
        collection: nextCollection,
      };
    });
    showToast(`Completed ${targetSet.shortName} (${targetSet.totalCards} cards)!`);
  };

  const handleDevGrantGradedHits = (setId: string, grade: GradingScale) => {
    const targetSet = SETS.find((s) => s.id === setId);
    if (!targetSet) return;
    const hitCards = getGradedHitCardsForSet(targetSet);
    const now = Date.now();
    const meta = getGradeMeta(grade);
    const hitIds = new Set(hitCards.map((c) => c.id));
    const newSlabs: GradedSlab[] = hitCards.map((card, idx) => ({
      slabId: `slab-devhit-${setId}-${grade}-${now}-${idx}`,
      certNumber: `PV-${Math.floor(100000 + Math.random() * 900000)}`,
      cardId: card.id,
      setId: card.setId,
      grade,
      multiplier: meta.multiplier,
      gradedValue: Math.max(1, Math.round(card.sellValue * meta.multiplier)),
      gradedAt: now,
    }));

    setGameState((prev) => ({
      ...prev,
      gradedSlabs: [
        ...newSlabs,
        ...prev.gradedSlabs.filter((s) => !hitIds.has(s.cardId)),
      ],
    }));
    showToast(
      `Granted ${hitCards.length} ${targetSet.shortName} Hits at Grade ${grade}!`
    );
  };

  return (
    <div className="min-h-dvh bg-[#0b1120] text-slate-100">
      <TopBar
        coins={gameState.coins}
        bonusPct={moneyBoost.bonusPct}
        soundEnabled={soundEnabled}
        onToggleSound={() => {
          unlockAudio();
          setSoundEnabled((v) => !v);
        }}
        onOpenUpdateLog={() => setShowUpdateLog(true)}
        onSecretDevUnlock={() => {
          setShowDevTools(true);
          showToast('Developer Tools unlocked');
        }}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="pointer-events-none fixed bottom-24 left-1/2 z-40 w-[90%] max-w-sm -translate-x-1/2">
          <div className="rounded-2xl border border-amber-400/40 bg-slate-900/95 px-4 py-2.5 text-center font-display text-xs font-bold text-amber-300 shadow-2xl backdrop-blur-md">
            {toast}
          </div>
        </div>
      )}

      {/* Main Tab Views */}
      <main>
        {activeTab === 'shop' && (
          <ShopView
            sets={SETS}
            gameState={gameState}
            moneyMultiplier={moneyBoost.multiplier}
            requestedSetId={shopTargetSetId}
            onOpenPack={handleOpenPack}
            onUnlockSet={handleUnlockSet}
            onStartAutoOpen={handleStartAutoOpen}
            onUnlockAutoOpen={handleUnlockAutoOpen}
            onUpgradeAutoOpen={handleUpgradeAutoOpen}
            onClaimStipend={handleClaimStipend}
            onGoToBinder={() => setActiveTab('binder')}
          />
        )}

        {activeTab === 'binder' && (
          <BinderView
            sets={SETS}
            collection={gameState.collection}
            gradedSlabs={gameState.gradedSlabs}
            cardsById={CARDS_BY_ID}
            moneyMultiplier={moneyBoost.multiplier}
            unlockedSetIds={gameState.unlockedSetIds}
            onSelectCard={(card, ownedContext) => {
              setInspectingCard(card);
              setInspectOwnedList(ownedContext ?? [card]);
            }}
            onInspectSlab={(slab, sortedList) => {
              setInspectingSlab(slab);
              setInspectSlabsList(sortedList);
            }}
            onGoToGrading={() => setActiveTab('grading')}
            onGoToShop={(setId) => {
              if (setId) setShopTargetSetId(setId);
              setActiveTab('shop');
            }}
            onSellAllDuplicates={handleSellAllDuplicates}
          />
        )}

        {activeTab === 'grading' && (
          <GradingView
            gameState={gameState}
            sets={SETS}
            cardsById={CARDS_BY_ID}
            onSubmitForGrading={handleSubmitForGrading}
            onOpenReturnBox={handleOpenReturnBox}
            onInspectSlab={(slab, sortedList) => {
              setInspectingSlab(slab);
              setInspectSlabsList(sortedList);
            }}
            onGoToShop={() => setActiveTab('shop')}
          />
        )}

        {activeTab === 'stats' && (
          <StatsView
            gameState={gameState}
            sets={SETS}
            onResetSave={handleResetSave}
          />
        )}
      </main>

      <BottomNav
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        hasFreePackOrStipend={hasFreePackOrStipend}
        hasReadyGrading={hasReadyGrading}
      />

      {/* Pack Opening Fullscreen Modal */}
      {activePack && (
        <PackOpeningModal
          key={activePack.packSessionId}
          set={activePack.set}
          packImageOverride={activePack.packImageOverride}
          pulls={activePack.pulls}
          isGodPack={activePack.isGodPack}
          ownedCollection={gameState.collection}
          soundEnabled={soundEnabled}
          moneyMultiplier={moneyBoost.multiplier}
          userCoins={gameState.coins}
          autoOpen={autoOpenActive}
          autoOpenIntervalMs={getAutoOpenSeconds(gameState.autoOpenSpeedTier) * 1000}
          onStopAutoOpen={() => {
            setAutoOpenActive(false);
            showToast('Auto Open stopped — keep or sell this pack!');
          }}
          onComplete={handlePackComplete}
        />
      )}

      {/* Graded Return Unboxing Modal */}
      {activeSlabReturn && (
        <SlabReturnModal
          slabs={activeSlabReturn.slabs}
          cardsById={CARDS_BY_ID}
          soundEnabled={soundEnabled}
          onComplete={handleSlabReturnComplete}
        />
      )}

      {/* Card Inspect Modal */}
      {inspectingCard && (
        <CardInspectModal
          card={inspectingCard}
          quantity={gameState.collection[inspectingCard.id] ?? 0}
          ownedCards={inspectOwnedList.filter(
            (c) => (gameState.collection[c.id] ?? 0) > 0 || c.id === inspectingCard.id
          )}
          soundEnabled={soundEnabled}
          moneyMultiplier={moneyBoost.multiplier}
          onSelectCard={(card) => setInspectingCard(card)}
          onClose={() => {
            setInspectingCard(null);
            setInspectOwnedList([]);
          }}
          onSellOne={handleSellOneCard}
          onSellDuplicates={handleSellCardDuplicates}
        />
      )}

      {/* Hidden Developer Testing Tools Modal */}
      {showDevTools && (
        <DevToolsModal
          gameState={gameState}
          sets={SETS}
          onClose={() => setShowDevTools(false)}
          onSetCoins={handleDevSetCoins}
          onAddCoins={handleDevAddCoins}
          onSkipGradingTimers={handleDevSkipGradingTimers}
          onSpawnCard={handleDevSpawnCard}
          onSpawnSlab={handleDevSpawnSlab}
          onCompleteSet={handleDevCompleteSet}
          onGrantGradedHits={handleDevGrantGradedHits}
        />
      )}

      {/* Graded Slab 3D Inspect Modal */}
      {inspectingSlab && CARDS_BY_ID[inspectingSlab.cardId] && (
        <SlabInspectModal
          slab={inspectingSlab}
          card={CARDS_BY_ID[inspectingSlab.cardId]}
          slabsList={inspectSlabsList}
          soundEnabled={soundEnabled}
          onSelectSlab={(slab) => setInspectingSlab(slab)}
          onClose={() => {
            setInspectingSlab(null);
            setInspectSlabsList([]);
          }}
          onSellSlab={handleSellSlab}
        />
      )}

      {/* Update Log Modal */}
      {showUpdateLog && (
        <UpdateLogModal
          onClose={() => {
            markChangelogSeen();
            setShowUpdateLog(false);
          }}
        />
      )}
    </div>
  );
}

export default App;
