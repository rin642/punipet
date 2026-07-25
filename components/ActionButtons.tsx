import React from 'react';
import { Utensils, Dices, Bath, Moon, Sun, HandHeart, ShoppingBag } from 'lucide-react';

interface ActionButtonsProps {
  isSleeping: boolean;
  onFeed: () => void;
  onPlay: () => void;
  onBath: () => void;
  onToggleSleep: () => void;
  onPet: () => void;
  onOpenShop: () => void;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  isSleeping,
  onFeed,
  onPlay,
  onBath,
  onToggleSleep,
  onPet,
  onOpenShop,
}) => {
  const buttons = [
    {
      id: 'feed',
      label: 'ごはん',
      icon: <Utensils className="w-6 h-6 mb-1 text-pink-600" />,
      onClick: onFeed,
      bg: 'bg-pink-100 hover:bg-pink-200 border-pink-300 text-pink-700',
      disabled: isSleeping,
    },
    {
      id: 'play',
      label: 'あそぶ',
      icon: <Dices className="w-6 h-6 mb-1 text-amber-600" />,
      onClick: onPlay,
      bg: 'bg-amber-100 hover:bg-amber-200 border-amber-300 text-amber-700',
      disabled: isSleeping,
    },
    {
      id: 'bath',
      label: 'おふろ',
      icon: <Bath className="w-6 h-6 mb-1 text-cyan-600" />,
      onClick: onBath,
      bg: 'bg-cyan-100 hover:bg-cyan-200 border-cyan-300 text-cyan-700',
      disabled: isSleeping,
    },
    {
      id: 'pet',
      label: 'なでる',
      icon: <HandHeart className="w-6 h-6 mb-1 text-rose-600" />,
      onClick: onPet,
      bg: 'bg-rose-100 hover:bg-rose-200 border-rose-300 text-rose-700',
      disabled: isSleeping,
    },
    {
      id: 'sleep',
      label: isSleeping ? 'おきる' : 'ねる',
      icon: isSleeping ? <Sun className="w-6 h-6 mb-1 text-amber-500" /> : <Moon className="w-6 h-6 mb-1 text-indigo-600" />,
      onClick: onToggleSleep,
      bg: isSleeping
        ? 'bg-amber-200 hover:bg-amber-300 border-amber-400 text-amber-900 animate-pulse'
        : 'bg-indigo-100 hover:bg-indigo-200 border-indigo-300 text-indigo-700',
      disabled: false,
    },
    {
      id: 'shop',
      label: 'ショップ',
      icon: <ShoppingBag className="w-6 h-6 mb-1 text-purple-600" />,
      onClick: onOpenShop,
      bg: 'bg-purple-100 hover:bg-purple-200 border-purple-300 text-purple-700',
      disabled: false,
    },
  ];

  return (
    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 w-full max-w-lg mx-auto my-3 px-2">
      {buttons.map((btn) => (
        <button
          key={btn.id}
          onClick={btn.onClick}
          disabled={btn.disabled}
          className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 font-bold shadow-sm transition-all duration-200 transform active:scale-90 hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${btn.bg}`}
          aria-label={btn.label}
        >
          {btn.icon}
          <span className="text-xs tracking-wider">{btn.label}</span>
        </button>
      ))}
    </div>
  );
};
