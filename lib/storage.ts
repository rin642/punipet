import { DEFAULT_PET_STATE, STORAGE_KEY } from '../constants/game';
import { PetState } from '../types/pet';

/**
 * Safely load pet state from localStorage with fallback defaults and offline calculations
 */
export function loadPetState(): { state: PetState; offlineMessage: string | null } {
  if (typeof window === 'undefined') {
    return { state: DEFAULT_PET_STATE, offlineMessage: null };
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { state: DEFAULT_PET_STATE, offlineMessage: null };
    }

    const parsed = JSON.parse(raw);

    // Deep merge with default state to ensure no missing/undefined fields crash the app
    const savedState: PetState = {
      ...DEFAULT_PET_STATE,
      ...parsed,
      name: parsed.name || DEFAULT_PET_STATE.name,
      level: (parsed.level && parsed.level >= 1 && parsed.level <= 8) ? parsed.level : DEFAULT_PET_STATE.level,
      exp: typeof parsed.exp === 'number' ? parsed.exp : DEFAULT_PET_STATE.exp,
      maxExp: typeof parsed.maxExp === 'number' ? parsed.maxExp : DEFAULT_PET_STATE.maxExp,
      coins: typeof parsed.coins === 'number' ? parsed.coins : DEFAULT_PET_STATE.coins,
      stats: {
        hunger: typeof parsed?.stats?.hunger === 'number' ? parsed.stats.hunger : DEFAULT_PET_STATE.stats.hunger,
        energy: typeof parsed?.stats?.energy === 'number' ? parsed.stats.energy : DEFAULT_PET_STATE.stats.energy,
        happiness: typeof parsed?.stats?.happiness === 'number' ? parsed.stats.happiness : DEFAULT_PET_STATE.stats.happiness,
        cleanliness: typeof parsed?.stats?.cleanliness === 'number' ? parsed.stats.cleanliness : DEFAULT_PET_STATE.stats.cleanliness,
      },
      inventory: Array.isArray(parsed.inventory) ? parsed.inventory : DEFAULT_PET_STATE.inventory,
      equipped: {
        ...DEFAULT_PET_STATE.equipped,
        ...(parsed.equipped || {}),
      },
      isSleeping: !!parsed.isSleeping,
      lastPlayed: typeof parsed.lastPlayed === 'number' ? parsed.lastPlayed : Date.now(),
    };

    const now = Date.now();
    const elapsedMs = now - savedState.lastPlayed;
    const elapsedMinutes = Math.floor(elapsedMs / (1000 * 60));

    let offlineMessage: string | null = null;

    if (elapsedMinutes >= 1) {
      // Calculate decay while user was offline
      const decayHunger = Math.min(savedState.stats.hunger, Math.floor(elapsedMinutes * 2.5));
      const decayHappiness = Math.min(savedState.stats.happiness, Math.floor(elapsedMinutes * 2.0));
      const decayCleanliness = Math.min(savedState.stats.cleanliness, Math.floor(elapsedMinutes * 1.5));
      
      let newEnergy = savedState.stats.energy;
      if (savedState.isSleeping) {
        // Recover energy if sleeping
        newEnergy = Math.min(100, savedState.stats.energy + Math.floor(elapsedMinutes * 5));
      } else {
        newEnergy = Math.max(0, savedState.stats.energy - Math.floor(elapsedMinutes * 1.0));
      }

      savedState.stats = {
        hunger: Math.max(0, savedState.stats.hunger - decayHunger),
        happiness: Math.max(0, savedState.stats.happiness - decayHappiness),
        cleanliness: Math.max(0, savedState.stats.cleanliness - decayCleanliness),
        energy: newEnergy,
      };

      const timeText = elapsedMinutes > 60
        ? `${Math.floor(elapsedMinutes / 60)}時間`
        : `${elapsedMinutes}分`;

      offlineMessage = `おかえりなさい！${timeText}お留守にしていた間に、おなかがすいたり少し退屈しちゃったみたいです。`;
    }

    savedState.lastPlayed = now;
    return { state: savedState, offlineMessage };
  } catch (error) {
    console.error('Failed to load save state from localStorage:', error);
    return { state: DEFAULT_PET_STATE, offlineMessage: null };
  }
}

/**
 * Save current pet state to localStorage
 */
export function savePetState(state: PetState): void {
  if (typeof window === 'undefined') return;

  try {
    const dataToSave = {
      ...state,
      lastPlayed: Date.now(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
  } catch (error) {
    console.error('Failed to save pet state to localStorage:', error);
  }
}

/**
 * Reset state to fresh default
 */
export function resetPetState(): PetState {
  if (typeof window !== 'undefined') {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.error(e);
    }
  }
  return {
    ...DEFAULT_PET_STATE,
    lastPlayed: Date.now(),
  };
}
