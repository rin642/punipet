/**
 * Types definition for Puni Pet breeding game
 */

export type StatName = 'hunger' | 'energy' | 'happiness' | 'cleanliness';

export interface PetStats {
  hunger: number;     // 0 - 100 (おなか)
  energy: number;     // 0 - 100 (元気)
  happiness: number;  // 0 - 100 (ごきげん)
  cleanliness: number;// 0 - 100 (きれい)
}

export type PetLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type AccessoryId = 'hat' | 'ribbon' | 'crown' | 'wings' | 'glasses';

export interface AccessoryItem {
  id: AccessoryId;
  name: string;
  price: number;
  icon: string;
  description: string;
  category: 'head' | 'face' | 'back' | 'accessory';
}

export interface PetState {
  name: string;
  stats: PetStats;
  level: PetLevel;
  exp: number;
  maxExp: number;
  coins: number;
  inventory: AccessoryId[];
  equipped: Record<AccessoryId, boolean>;
  isSleeping: boolean;
  lastPlayed: number;
}

export interface FloatingParticle {
  id: string;
  x: number;
  y: number;
  text: string;
  color: string;
  type: 'stat' | 'heart' | 'star' | 'coin';
}

export interface RandomEvent {
  id: string;
  title: string;
  description: string;
  icon: string;
  coinReward?: number;
  statChanges?: Partial<PetStats>;
  expReward?: number;
}

export interface ActionLog {
  id: string;
  timestamp: string;
  message: string;
  type: 'action' | 'event' | 'level' | 'shop';
}
