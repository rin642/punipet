import { AccessoryItem, PetLevel, PetState, RandomEvent } from '../types/pet';

// Storage key
export const STORAGE_KEY = 'puni_pet_save_v1';

// Initial pet state
export const DEFAULT_PET_STATE: PetState = {
  name: 'ぷにまる',
  stats: {
    hunger: 80,
    energy: 80,
    happiness: 80,
    cleanliness: 80,
  },
  level: 1,
  exp: 0,
  maxExp: 30,
  coins: 100,
  inventory: [],
  equipped: {
    hat: false,
    ribbon: false,
    crown: false,
    wings: false,
    glasses: false,
  },
  isSleeping: false,
  lastPlayed: Date.now(),
};

// Level definitions (8 growth stages!)
export const LEVEL_CONFIG: Record<PetLevel, { name: string; maxExp: number; title: string; icon: string }> = {
  1: { name: 'たまご', maxExp: 30, title: 'Lv1 たまご', icon: '🥚' },
  2: { name: 'あかちゃん', maxExp: 70, title: 'Lv2 あかちゃん', icon: '🍼' },
  3: { name: 'よちよち期', maxExp: 120, title: 'Lv3 よちよち期', icon: '🐥' },
  4: { name: 'すくすく期', maxExp: 180, title: 'Lv4 すくすく期', icon: '🌸' },
  5: { name: 'きらめき期', maxExp: 260, title: 'Lv5 きらめき期', icon: '🎀' },
  6: { name: '大人ぷに', maxExp: 360, title: 'Lv6 大人ぷに', icon: '👑' },
  7: { name: 'キラキラ進化', maxExp: 500, title: 'Lv7 キラキラ進化', icon: '✨' },
  8: { name: 'ゆめかわプリンセス', maxExp: 1000, title: 'Lv8 究極ゆめかわプリンセス', icon: '🌌' },
};

// Shop Items catalog
export const SHOP_ITEMS: AccessoryItem[] = [
  {
    id: 'hat',
    name: 'かわいい帽子',
    price: 50,
    icon: '🧢',
    description: 'おしゃれなベレー帽。かぶるだけで注目の的に！',
    category: 'head',
  },
  {
    id: 'ribbon',
    name: '赤リボン',
    price: 80,
    icon: '🎀',
    description: 'キュートな大きめのリボン。とっても似合うよ！',
    category: 'head',
  },
  {
    id: 'glasses',
    name: '伊達メガネ',
    price: 100,
    icon: '👓',
    description: '知的な丸メガネ。インテリな雰囲気に！',
    category: 'face',
  },
  {
    id: 'crown',
    name: 'ゴージャス王冠',
    price: 150,
    icon: '👑',
    description: '金ピカの王冠。王様気分になれちゃう！',
    category: 'head',
  },
  {
    id: 'wings',
    name: '天使の羽',
    price: 200,
    icon: '👼',
    description: 'ふわふわの白い羽。背中につけると天使みたい！',
    category: 'back',
  },
];

// Random events pool
export const RANDOM_EVENTS: RandomEvent[] = [
  {
    id: 'treasure',
    title: 'キラキラの宝物発見！',
    description: 'お庭で輝く綺麗なガラス玉を見つけたよ！中にコインが入っていた！',
    icon: '💎',
    coinReward: 50,
    expReward: 15,
  },
  {
    id: 'oversleep',
    title: 'うっかり寝坊！',
    description: 'ぽかぽか陽気でつい寝過ごしちゃった。ぐっすり寝て元気復活！',
    icon: '⏰',
    statChanges: { energy: 25, happiness: 10 },
  },
  {
    id: 'rainbow',
    title: '大きな虹を見た！',
    description: '空に架かる大きな虹を発見！気分がとっても上がったよ！',
    icon: '🌈',
    statChanges: { happiness: 30 },
    expReward: 20,
  },
  {
    id: 'flower',
    title: 'お花を摘んだ！',
    description: '道端にかわいいお花が咲いていたよ！綺麗にお部屋に飾りました。',
    icon: '🌸',
    statChanges: { happiness: 20, cleanliness: 10 },
    coinReward: 15,
  },
  {
    id: 'present',
    title: '素敵なプレゼント！',
    description: '通りがかりの親切な妖精さんからプレゼントをもらったよ！',
    icon: '🎁',
    coinReward: 40,
    statChanges: { happiness: 15 },
  },
  {
    id: 'star',
    title: '流れ星に願い事！',
    description: '夜空にキラッと流れ星！願い事をしたらやる気が湧いてきた！',
    icon: '⭐',
    expReward: 25,
    coinReward: 20,
  },
];

// Action parameters
export const ACTION_EFFECTS = {
  FEED: { hunger: 25, exp: 8, coins: 3, label: 'ごはんを食べる' },
  PLAY: { happiness: 30, energy: -10, exp: 12, coins: 6, label: '元気にあそぶ' },
  BATH: { cleanliness: 35, exp: 8, coins: 3, label: 'おふろに入る' },
  SLEEP: { energy: 40, exp: 5, label: 'すやすや眠る' },
  PET: { happiness: 10, exp: 5, label: 'なでなで' },
};

// Time constants (seconds)
export const DECAY_INTERVAL_SECONDS = 5;
export const DECAY_RATES = {
  hunger: 1.5,
  happiness: 1.2,
  cleanliness: 1.0,
  energy: 0.8,
};
