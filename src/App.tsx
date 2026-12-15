import { useEffect, useState } from 'react';
import { CARDS_BY_ID, SETS } from './data/sets';
import { generatePack } from './engine/packGenerator';
import {
  STIPEND_AMOUNT,
  createInitialGameState,
  hasSeenLatestChangelog,
  isSoftLocked,
  loadGameState,
  markChangelogSeen,
  saveGameState,
} from './engine/storage';
import {
  loadSoundEnabled,
  saveSoundEnabled,
  unlockAudio,
} from './engine/sound';
import type { Card, GameState, PulledCard, SetConfig } from './types/tcg';
import { TopBar } from './components/TopBar';
import { BottomNav } from './components/BottomNav';
import type { ActiveTab } from './components/BottomNav';
import { ShopView } from './components/ShopView';
import { BinderView } from './components/BinderView';
import { StatsView } from './components/StatsView';
import { PackOpeningModal } from './components/PackOpeningModal';
import { CardInspectModal } from './components/CardInspectModal';
import { UpdateLogModal } from './components/UpdateLogModal';

interface ActivePackSession {
  set: SetConfig;
  pulls: PulledCard[];
  isGodPack: boolean;
}

export function App() {
  const [gameState, setGameState] = useState<GameState>(() => loadGameState());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadSoundEnabled());
  const [showUpdateLog, setShowUpdateLog] = useState<boolean>(
    () => !hasSeenLatestChangelog()
  );
  const [activeTab, setActiveTab] = useState<ActiveTab>('shop');
  const [activePack, setActivePack] = useState<ActivePackSession | null>(null);
  const [inspectingCard, setInspectingCard] = useState<Card | null>(null);
  const [inspectOwnedList, setInspectOwnedList] = useState<Card[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    saveGameState(gameState);
  }, [gameState]);

  useEffect(() => {
    saveSoundEnabled(soundEnabled);
  }, [soundEnabled]);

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

  const handleOpenPack = (set: SetConfig) => {
    unlockAudio();
    const isFree = Boolean(
      set.alwaysFree ||
        set.packPrice === 0 ||
        (set.id !== '30c' && gameState.freePacksAvailable[set.id])
    );
    if (!isFree && gameState.coins < set.packPrice) return;

    const result = generatePack(set, gameState.collection);

    const holosInPack = result.cards.filter(
      (p) =>
        p.card.rarity === 'Rare Holo' ||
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

    setActivePack({
      set,
      pulls: result.cards,
      isGodPack: result.isGodPack,
    });
  };

  const handlePackComplete = (keptPulls: PulledCard[], soldPulls: PulledCard[]) => {
    const earned = soldPulls.reduce((sum, p) => sum + p.card.sellValue, 0);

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

    setActivePack(null);

    if (keptPulls.length > 0 && soldPulls.length > 0) {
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
        coins: prev.coins + card.sellValue,
        collection: nextCollection,
        stats: {
          ...prev.stats,
          totalCoinsEarned: prev.stats.totalCoinsEarned + card.sellValue,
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
    showToast(`Sold ${card.name} for +$${card.sellValue.toLocaleString()}`);
  };

  const handleSellCardDuplicates = (card: Card) => {
    const currentQty = gameState.collection[card.id] ?? 0;
    if (currentQty <= 1) return;

    const dupesToSell = currentQty - 1;
    const earned = dupesToSell * card.sellValue;

    setGameState((prev) => {
      const qty = prev.collection[card.id] ?? 0;
      if (qty <= 1) return prev;
      return {
        ...prev,
        coins: prev.coins + (qty - 1) * card.sellValue,
        collection: {
          ...prev.collection,
          [card.id]: 1,
        },
        stats: {
          ...prev.stats,
          totalCoinsEarned: prev.stats.totalCoinsEarned + (qty - 1) * card.sellValue,
        },
      };
    });

    showToast(
      `Sold ${dupesToSell} duplicate ${card.name} for +$${earned.toLocaleString()}`
    );
  };

  const handleSellAllDuplicates = () => {
    let soldCount = 0;
    let earned = 0;

    setGameState((prev) => {
      const nextCollection: Record<string, number> = {};
      for (const [cardId, qty] of Object.entries(prev.collection)) {
        if (qty > 1) {
          const card = CARDS_BY_ID[cardId];
          if (card) {
            soldCount += qty - 1;
            earned += card.sellValue * (qty - 1);
          }
          nextCollection[cardId] = 1;
        } else if (qty === 1) {
          nextCollection[cardId] = 1;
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

    if (soldCount > 0) {
      showToast(`Sold ${soldCount} duplicates for +$${earned.toLocaleString()}!`);
    }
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

  const handleResetSave = () => {
    const fresh = createInitialGameState();
    setGameState(fresh);
    saveGameState(fresh);
    setActiveTab('shop');
    showToast('Save data reset! Your free Base Set pack is ready.');
  };

  return (
    <div className="min-h-dvh bg-[#0b1120] text-slate-100">
      <TopBar
        coins={gameState.coins}
        soundEnabled={soundEnabled}
        onToggleSound={() => {
          unlockAudio();
          setSoundEnabled((v) => !v);
        }}
        onOpenUpdateLog={() => setShowUpdateLog(true)}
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
            onOpenPack={handleOpenPack}
            onClaimStipend={handleClaimStipend}
            onGoToBinder={() => setActiveTab('binder')}
          />
        )}

        {activeTab === 'binder' && (
          <BinderView
            sets={SETS}
            collection={gameState.collection}
            onSelectCard={(card, ownedContext) => {
              setInspectingCard(card);
              setInspectOwnedList(ownedContext ?? [card]);
            }}
            onSellAllDuplicates={handleSellAllDuplicates}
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
      />

      {/* Pack Opening Fullscreen Modal */}
      {activePack && (
        <PackOpeningModal
          set={activePack.set}
          pulls={activePack.pulls}
          isGodPack={activePack.isGodPack}
          ownedCollection={gameState.collection}
          soundEnabled={soundEnabled}
          onComplete={handlePackComplete}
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
          onSelectCard={(card) => setInspectingCard(card)}
          onClose={() => {
            setInspectingCard(null);
            setInspectOwnedList([]);
          }}
          onSellOne={handleSellOneCard}
          onSellDuplicates={handleSellCardDuplicates}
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
