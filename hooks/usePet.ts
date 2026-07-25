import { useState, useEffect, useCallback, useRef } from 'react';
import { PetState, PetLevel, AccessoryId, RandomEvent, ActionLog } from '../types/pet';
import { DEFAULT_PET_STATE, LEVEL_CONFIG, RANDOM_EVENTS, ACTION_EFFECTS, SHOP_ITEMS } from '../constants/game';
import { loadPetState, savePetState, resetPetState as resetStorage } from '../lib/storage';

export function usePet(onParticle: (text: string, type?: 'stat' | 'heart' | 'star' | 'coin', color?: string) => void) {
  const [pet, setPet] = useState<PetState>(DEFAULT_PET_STATE);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [activeEvent, setActiveEvent] = useState<RandomEvent | null>(null);
  const [logs, setLogs] = useState<ActionLog[]>([]);
  const [petActionState, setPetActionState] = useState<'idle' | 'eating' | 'playing' | 'bathing' | 'petting' | 'sleeping' | 'levelup'>('idle');
  const [levelUpMessage, setLevelUpMessage] = useState<string | null>(null);
  const [offlineMessage, setOfflineMessage] = useState<string | null>(null);

  // Helper to append log
  const addLog = useCallback((message: string, type: ActionLog['type'] = 'action') => {
    const newLog: ActionLog = {
      id: `log_${Date.now()}_${Math.random()}`,
      timestamp: new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' }),
      message,
      type,
    };
    setLogs((prev) => [newLog, ...prev.slice(0, 19)]);
  }, []);

  // Initialize on mount
  useEffect(() => {
    const { state, offlineMessage: offMsg } = loadPetState();
    setPet(state);
    setIsLoaded(true);
    if (offMsg) {
      setOfflineMessage(offMsg);
      addLog(offMsg, 'event');
    } else {
      addLog('『ぷにペット』へようこそ！今日も元気に育てよう！', 'event');
    }
  }, [addLog]);

  // Save on pet state change
  useEffect(() => {
    if (isLoaded) {
      savePetState(pet);
    }
  }, [pet, isLoaded]);

  // Check and apply level progression
  const checkLevelUp = useCallback((currentExp: number, currentLevel: PetLevel): { level: PetLevel; exp: number; maxExp: number; leveledUp: boolean } => {
    let lvl = currentLevel;
    let exp = currentExp;
    let maxExp = LEVEL_CONFIG[lvl].maxExp;
    let leveledUp = false;

    while (exp >= maxExp && lvl < 8) {
      exp -= maxExp;
      lvl = (lvl + 1) as PetLevel;
      maxExp = LEVEL_CONFIG[lvl].maxExp;
      leveledUp = true;
    }

    return { level: lvl, exp, maxExp, leveledUp };
  }, []);

  // Grant EXP & check level up
  const addExp = useCallback((amount: number) => {
    setPet((prev) => {
      const newExp = prev.exp + amount;
      const { level: newLevel, exp: remExp, maxExp: newMaxExp, leveledUp } = checkLevelUp(newExp, prev.level);

      if (leveledUp) {
        setPetActionState('levelup');
        const lvlInfo = LEVEL_CONFIG[newLevel];
        const msg = `🎊 レベルアップ！ ${lvlInfo.title} （${lvlInfo.name}） に成長したよ！`;
        setLevelUpMessage(msg);
        addLog(msg, 'level');
        onParticle('LEVEL UP! ✨', 'star', '#FFD700');
        
        setTimeout(() => {
          setPetActionState('idle');
        }, 3000);
      }

      return {
        ...prev,
        level: newLevel,
        exp: remExp,
        maxExp: newMaxExp,
      };
    });
  }, [checkLevelUp, addLog, onParticle]);

  // Trigger random event with 15% probability
  const maybeTriggerRandomEvent = useCallback(() => {
    if (Math.random() < 0.20 && !activeEvent) {
      const randomEvt = RANDOM_EVENTS[Math.floor(Math.random() * RANDOM_EVENTS.length)];
      setActiveEvent(randomEvt);
      addLog(`【イベント発生】${randomEvt.title}`, 'event');

      // Apply event reward
      setPet((prev) => {
        let newCoins = prev.coins + (randomEvt.coinReward || 0);
        let newStats = { ...prev.stats };

        if (randomEvt.statChanges) {
          if (randomEvt.statChanges.hunger) newStats.hunger = Math.min(100, newStats.hunger + randomEvt.statChanges.hunger);
          if (randomEvt.statChanges.happiness) newStats.happiness = Math.min(100, newStats.happiness + randomEvt.statChanges.happiness);
          if (randomEvt.statChanges.cleanliness) newStats.cleanliness = Math.min(100, newStats.cleanliness + randomEvt.statChanges.cleanliness);
          if (randomEvt.statChanges.energy) newStats.energy = Math.min(100, newStats.energy + randomEvt.statChanges.energy);
        }

        return {
          ...prev,
          coins: newCoins,
          stats: newStats,
        };
      });

      if (randomEvt.expReward) {
        addExp(randomEvt.expReward);
      }
    }
  }, [activeEvent, addLog, addExp]);

  // Periodic stat decay ticker (every 5s)
  useEffect(() => {
    if (!isLoaded) return;

    const interval = setInterval(() => {
      setPet((prev) => {
        if (prev.isSleeping) {
          // While sleeping: Energy increases, others decay very slowly
          return {
            ...prev,
            stats: {
              hunger: Math.max(0, prev.stats.hunger - 0.5),
              happiness: Math.max(0, prev.stats.happiness - 0.3),
              cleanliness: Math.max(0, prev.stats.cleanliness - 0.2),
              energy: Math.min(100, prev.stats.energy + 3.0),
            },
          };
        }

        // Awake decay
        const newHunger = Math.max(0, prev.stats.hunger - 1.2);
        const newHappiness = Math.max(0, prev.stats.happiness - 1.0);
        const newCleanliness = Math.max(0, prev.stats.cleanliness - 0.8);
        const newEnergy = Math.max(0, prev.stats.energy - 0.6);

        return {
          ...prev,
          stats: {
            hunger: newHunger,
            happiness: newHappiness,
            cleanliness: newCleanliness,
            energy: newEnergy,
          },
        };
      });

      maybeTriggerRandomEvent();
    }, 5000);

    return () => clearInterval(interval);
  }, [isLoaded, maybeTriggerRandomEvent]);

  // Actions
  const feed = useCallback(() => {
    if (pet.isSleeping) {
      addLog('ペットはすやすや眠っていますzzZ（起こしてから試してね）', 'action');
      return;
    }
    const effect = ACTION_EFFECTS.FEED;
    setPet((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        hunger: Math.min(100, prev.stats.hunger + effect.hunger),
      },
      coins: prev.coins + effect.coins,
    }));
    setPetActionState('eating');
    onParticle(`+${effect.hunger} おなか`, 'stat', '#FF8A80');
    addLog(`ごはんをあげました！おなか +${effect.hunger}`, 'action');
    addExp(effect.exp);

    setTimeout(() => setPetActionState('idle'), 1500);
  }, [pet.isSleeping, onParticle, addLog, addExp]);

  const play = useCallback(() => {
    if (pet.isSleeping) {
      addLog('ペットはすやすや眠っていますzzZ', 'action');
      return;
    }
    if (pet.stats.energy < 15) {
      addLog('元気が足りません…先にねむらせて元気を回復させよう！', 'action');
      onParticle('元気がたりない… 💤', 'stat', '#90A4AE');
      return;
    }

    const effect = ACTION_EFFECTS.PLAY;
    setPet((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        happiness: Math.min(100, prev.stats.happiness + effect.happiness),
        energy: Math.max(0, prev.stats.energy + effect.energy),
      },
      coins: prev.coins + effect.coins,
    }));
    setPetActionState('playing');
    onParticle(`+${effect.happiness} ごきげん`, 'heart', '#FF4081');
    addLog(`楽しくあそびました！ごきげん +${effect.happiness}`, 'action');
    addExp(effect.exp);

    setTimeout(() => setPetActionState('idle'), 1500);
  }, [pet.isSleeping, pet.stats.energy, onParticle, addLog, addExp]);

  const bath = useCallback(() => {
    if (pet.isSleeping) {
      addLog('ペットはすやすや眠っていますzzZ', 'action');
      return;
    }
    const effect = ACTION_EFFECTS.BATH;
    setPet((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        cleanliness: Math.min(100, prev.stats.cleanliness + effect.cleanliness),
      },
      coins: prev.coins + effect.coins,
    }));
    setPetActionState('bathing');
    onParticle(`+${effect.cleanliness} きれい`, 'stat', '#4DD0E1');
    addLog(`お風呂に入ってさっぱり！きれい +${effect.cleanliness}`, 'action');
    addExp(effect.exp);

    setTimeout(() => setPetActionState('idle'), 1500);
  }, [pet.isSleeping, onParticle, addLog, addExp]);

  const toggleSleep = useCallback(() => {
    setPet((prev) => {
      const nextSleeping = !prev.isSleeping;
      setPetActionState(nextSleeping ? 'sleeping' : 'idle');
      if (nextSleeping) {
        addLog('お布団に入ってねむりにつきました… 🌙', 'action');
        onParticle('すやすや… 💤', 'stat', '#7E57C2');
      } else {
        addLog('パッチリ目を覚ましました！ ☀️', 'action');
        onParticle('おはよう！ ☀️', 'stat', '#FFB74D');
      }
      return {
        ...prev,
        isSleeping: nextSleeping,
      };
    });
  }, [addLog, onParticle]);

  const petAnimal = useCallback(() => {
    if (pet.isSleeping) {
      onParticle('すやすや… 💤', 'stat', '#9575CD');
      return;
    }
    const effect = ACTION_EFFECTS.PET;
    setPet((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        happiness: Math.min(100, prev.stats.happiness + effect.happiness),
      },
    }));
    setPetActionState('petting');
    onParticle('💖 喜んでる！', 'heart', '#FF80AB');
    addLog('なでなでしてあげました！とってもうれしそう！', 'action');
    addExp(effect.exp);

    setTimeout(() => setPetActionState('idle'), 1200);
  }, [pet.isSleeping, onParticle, addLog, addExp]);

  // Shop item purchase
  const buyItem = useCallback((itemId: AccessoryId) => {
    const item = SHOP_ITEMS.find((i) => i.id === itemId);
    if (!item) return;

    if (pet.inventory.includes(itemId)) {
      addLog(`『${item.name}』は既に持っています。`, 'shop');
      return;
    }

    if (pet.coins < item.price) {
      addLog(`コインが足りません！（必要: ${item.price} コイン）`, 'shop');
      onParticle('コインがたりない！ 🪙', 'stat', '#E57373');
      return;
    }

    setPet((prev) => ({
      ...prev,
      coins: prev.coins - item.price,
      inventory: [...prev.inventory, itemId],
      equipped: {
        ...prev.equipped,
        [itemId]: true, // Auto-equip on purchase
      },
    }));
    addLog(`『${item.name}』を購入して装備しました！`, 'shop');
    onParticle(`『${item.name}』GET! ✨`, 'star', '#FFD54F');
  }, [pet.coins, pet.inventory, addLog, onParticle]);

  // Toggle equipment
  const toggleEquip = useCallback((itemId: AccessoryId) => {
    if (!pet.inventory.includes(itemId)) return;

    setPet((prev) => {
      const isEquipped = !!prev.equipped[itemId];
      addLog(`『${SHOP_ITEMS.find((i) => i.id === itemId)?.name}』を${isEquipped ? 'はずしました' : 'つけました'}`, 'shop');
      return {
        ...prev,
        equipped: {
          ...prev.equipped,
          [itemId]: !isEquipped,
        },
      };
    });
  }, [pet.inventory, addLog]);

  // Close event modal
  const dismissEvent = useCallback(() => {
    setActiveEvent(null);
  }, []);

  // Dismiss level up notification
  const dismissLevelUp = useCallback(() => {
    setLevelUpMessage(null);
  }, []);

  // Dismiss offline msg
  const dismissOffline = useCallback(() => {
    setOfflineMessage(null);
  }, []);

  // Change pet name
  const changePetName = useCallback((newName: string) => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    setPet((prev) => ({
      ...prev,
      name: trimmed,
    }));
    addLog(`ペットの名前を『${trimmed}』に変更しました！`, 'event');
    onParticle(`『${trimmed}』に改名！ ✨`, 'star', '#AB47BC');
  }, [addLog, onParticle]);

  // Reset pet data
  const handleReset = useCallback(() => {
    const newPet = resetStorage();
    setPet(newPet);
    setLogs([]);
    addLog('ゲームを最初からリセットしました！', 'event');
  }, [addLog]);

  return {
    pet,
    isLoaded,
    petActionState,
    activeEvent,
    logs,
    levelUpMessage,
    offlineMessage,
    feed,
    play,
    bath,
    toggleSleep,
    petAnimal,
    buyItem,
    toggleEquip,
    dismissEvent,
    dismissLevelUp,
    dismissOffline,
    changePetName,
    handleReset,
  };
}
