import React from 'react';
import { PetStats } from '../types/pet';
import { Utensils, Zap, Smile, Sparkles } from 'lucide-react';

interface StatusBarsProps {
  stats: PetStats;
}

export const StatusBars: React.FC<StatusBarsProps> = ({ stats }) => {
  const getStatusColor = (val: number, baseColor: string) => {
    if (val < 25) return 'bg-rose-400 animate-pulse';
    if (val < 50) return 'bg-amber-300';
    return baseColor;
  };

  const items = [
    {
      key: 'hunger',
      label: 'おなか',
      value: stats.hunger,
      icon: <Utensils className="w-5 h-5 text-pink-500" />,
      barColor: 'bg-pink-400',
      bgColor: 'bg-pink-50 border-pink-200',
    },
    {
      key: 'energy',
      label: '元気',
      value: stats.energy,
      icon: <Zap className="w-5 h-5 text-amber-500" />,
      barColor: 'bg-amber-400',
      bgColor: 'bg-amber-50 border-amber-200',
    },
    {
      key: 'happiness',
      label: 'ごきげん',
      value: stats.happiness,
      icon: <Smile className="w-5 h-5 text-purple-500" />,
      barColor: 'bg-purple-400',
      bgColor: 'bg-purple-50 border-purple-200',
    },
    {
      key: 'cleanliness',
      label: 'きれい',
      value: stats.cleanliness,
      icon: <Sparkles className="w-5 h-5 text-cyan-500" />,
      barColor: 'bg-cyan-400',
      bgColor: 'bg-cyan-50 border-cyan-200',
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 w-full max-w-md mx-auto my-2 p-3 bg-white/80 backdrop-blur-md rounded-2xl shadow-md border border-white/60">
      {items.map((item) => (
        <div
          key={item.key}
          className={`flex flex-col p-2.5 rounded-xl border ${item.bgColor} transition-all duration-300 hover:scale-[1.02]`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center space-x-1.5">
              {item.icon}
              <span className="text-xs font-bold text-gray-700">{item.label}</span>
            </div>
            <span className="text-xs font-extrabold text-gray-700">{Math.round(item.value)}%</span>
          </div>

          {/* Progress bar container */}
          <div className="w-full bg-white/70 rounded-full h-3 p-0.5 overflow-hidden shadow-inner border border-gray-100">
            <div
              className={`h-full rounded-full transition-all duration-500 ${getStatusColor(
                item.value,
                item.barColor
              )}`}
              style={{ width: `${Math.min(100, Math.max(0, item.value))}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};
