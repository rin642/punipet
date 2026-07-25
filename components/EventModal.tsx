import React from 'react';
import { RandomEvent } from '../types/pet';
import { Sparkles, Award, Clock } from 'lucide-react';

interface EventModalProps {
  activeEvent: RandomEvent | null;
  levelUpMessage: string | null;
  offlineMessage: string | null;
  onDismissEvent: () => void;
  onDismissLevelUp: () => void;
  onDismissOffline: () => void;
}

export const EventModal: React.FC<EventModalProps> = ({
  activeEvent,
  levelUpMessage,
  offlineMessage,
  onDismissEvent,
  onDismissLevelUp,
  onDismissOffline,
}) => {
  if (levelUpMessage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
        <div className="relative w-full max-w-sm bg-gradient-to-b from-yellow-50 via-pink-50 to-purple-50 rounded-3xl p-6 shadow-2xl border-4 border-yellow-300 text-center animate-pop-in">
          <div className="w-16 h-16 mx-auto mb-3 flex items-center justify-center bg-yellow-300 text-yellow-800 rounded-full shadow-lg text-3xl animate-bounce">
            🎉
          </div>
          <h2 className="text-2xl font-black text-amber-900 mb-2">レベルアップ！</h2>
          <p className="text-sm font-bold text-gray-700 mb-6 leading-relaxed">{levelUpMessage}</p>
          <button
            onClick={onDismissLevelUp}
            className="w-full py-3 bg-gradient-to-r from-amber-400 to-pink-500 hover:from-amber-500 hover:to-pink-600 text-white font-extrabold text-sm rounded-2xl shadow-lg transition-transform active:scale-95"
          >
            やったー！✨
          </button>
        </div>
      </div>
    );
  }

  if (activeEvent) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
        <div className="relative w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border-4 border-sky-200 text-center animate-pop-in">
          <div className="text-5xl mb-3 animate-wiggle">{activeEvent.icon}</div>
          <h3 className="text-xl font-black text-sky-900 mb-2">{activeEvent.title}</h3>
          <p className="text-xs text-gray-600 mb-4 leading-relaxed">{activeEvent.description}</p>
          
          <div className="flex justify-center items-center space-x-2 my-3 p-2 bg-sky-50 rounded-xl border border-sky-100">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-bold text-sky-800">
              {activeEvent.coinReward ? `+${activeEvent.coinReward} コイン獲得！` : 'ハッピーな気分になったよ！'}
            </span>
          </div>

          <button
            onClick={onDismissEvent}
            className="w-full py-2.5 bg-sky-400 hover:bg-sky-500 text-white font-extrabold text-sm rounded-2xl shadow-md transition-transform active:scale-95"
          >
            うれしい！
          </button>
        </div>
      </div>
    );
  }

  if (offlineMessage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
        <div className="relative w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border-4 border-pink-200 text-center animate-pop-in">
          <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center bg-pink-100 text-pink-600 rounded-full">
            <Clock className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-black text-pink-900 mb-2">おかえりなさい！</h3>
          <p className="text-xs text-gray-600 mb-4 leading-relaxed">{offlineMessage}</p>
          <button
            onClick={onDismissOffline}
            className="w-full py-2.5 bg-pink-400 hover:bg-pink-500 text-white font-extrabold text-sm rounded-2xl shadow-md transition-transform active:scale-95"
          >
            お世話を再開する！
          </button>
        </div>
      </div>
    );
  }

  return null;
};
