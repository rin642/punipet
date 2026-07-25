import React, { useState } from 'react';
import { PetState } from '../types/pet';
import { LEVEL_CONFIG } from '../constants/game';
import { Coins, RotateCcw, Heart, Pencil, Check, X } from 'lucide-react';

interface HeaderProps {
  pet: PetState;
  onChangeName: (newName: string) => void;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({ pet, onChangeName, onReset }) => {
  const [isEditingName, setIsEditingName] = useState<boolean>(false);
  const [inputName, setInputName] = useState<string>(pet?.name || 'ぷにまる');

  const levelInfo = LEVEL_CONFIG[pet?.level || 1] || LEVEL_CONFIG[1];
  const petName = pet?.name || 'ぷにまる';
  const coins = typeof pet?.coins === 'number' ? pet.coins : 0;
  const exp = pet?.exp || 0;
  const maxExp = pet?.maxExp || 30;
  const expPercent = Math.min(100, Math.round((exp / maxExp) * 100));

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputName.trim()) {
      onChangeName(inputName.trim());
      setIsEditingName(false);
    }
  };

  const handleConfirmReset = () => {
    if (window.confirm('ゲームデータを最初からやり直しますか？')) {
      onReset();
    }
  };

  return (
    <>
      <header className="w-full max-w-md mx-auto my-2 px-3 py-2 bg-white/70 backdrop-blur-md rounded-2xl shadow-sm border border-white/80 flex items-center justify-between">
        {/* Name & Level Badge */}
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-pink-300 to-purple-300 flex items-center justify-center shadow-inner">
            <Heart className="w-5 h-5 text-white fill-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <h1 className="text-sm font-black text-gray-800 flex items-center group">
                {petName}
                <button
                  onClick={() => {
                    setInputName(petName);
                    setIsEditingName(true);
                  }}
                  className="ml-1 p-1 text-gray-400 hover:text-purple-600 transition-colors"
                  title="名前を変更する"
                  aria-label="ペットの名前を変更"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-extrabold bg-pink-100 text-pink-700 rounded-full border border-pink-200">
                {levelInfo.title}
              </span>
            </div>

            {/* EXP Bar */}
            <div className="flex items-center space-x-1 mt-1">
              <div className="w-24 bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-pink-400 to-purple-400 h-full rounded-full transition-all duration-300"
                  style={{ width: `${expPercent}%` }}
                />
              </div>
              <span className="text-[10px] font-bold text-gray-500">{exp}/{maxExp} EXP</span>
            </div>
          </div>
        </div>

        {/* Coins & Reset */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 px-2.5 py-1 bg-yellow-100/80 rounded-xl border border-yellow-200">
            <Coins className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-black text-amber-800">{coins}</span>
          </div>

          <button
            onClick={handleConfirmReset}
            className="p-1.5 bg-gray-100 hover:bg-rose-100 text-gray-400 hover:text-rose-500 rounded-xl transition-colors"
            title="リセット"
            aria-label="ゲームデータをリセット"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Edit Name Modal */}
      {isEditingName && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-xs bg-white rounded-3xl p-5 shadow-2xl border-4 border-purple-200 text-center animate-pop-in">
            <h3 className="text-base font-black text-purple-900 mb-1">なまえのへんこう</h3>
            <p className="text-xs text-gray-500 mb-3">あたらしいなまえを入力してね！</p>
            <form onSubmit={handleSaveName} className="space-y-3">
              <input
                type="text"
                maxLength={10}
                value={inputName}
                onChange={(e) => setInputName(e.target.value)}
                placeholder="ペットの名前"
                autoFocus
                className="w-full px-3 py-2 text-center text-sm font-black border-2 border-purple-300 rounded-xl focus:outline-none focus:border-purple-500 bg-purple-50"
              />
              <div className="flex space-x-2">
                <button
                  type="button"
                  onClick={() => setIsEditingName(false)}
                  className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold text-xs rounded-xl"
                >
                  キャンセル
                </button>
                <button
                  type="submit"
                  disabled={!inputName.trim()}
                  className="flex-1 py-2 bg-purple-500 hover:bg-purple-600 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-sm"
                >
                  決定
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
