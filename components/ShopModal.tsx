import React from 'react';
import { AccessoryId, PetState } from '../types/pet';
import { SHOP_ITEMS } from '../constants/game';
import { X, Check, Coins, ShoppingCart } from 'lucide-react';

interface ShopModalProps {
  isOpen: boolean;
  pet: PetState;
  onClose: () => void;
  onBuy: (itemId: AccessoryId) => void;
  onToggleEquip: (itemId: AccessoryId) => void;
}

export const ShopModal: React.FC<ShopModalProps> = ({
  isOpen,
  pet,
  onClose,
  onBuy,
  onToggleEquip,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-gradient-to-b from-purple-50 to-pink-50 rounded-3xl p-6 shadow-2xl border-4 border-white animate-pop-in max-h-[85vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-purple-200">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-purple-200 rounded-xl text-purple-700">
              <ShoppingCart className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-purple-900">きせかえショップ</h2>
              <p className="text-xs text-purple-600">かわいい装備を買ってペットを着せ替えよう！</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-white hover:bg-gray-100 rounded-full text-gray-500 shadow transition-transform active:scale-90"
            aria-label="閉じる"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Coins display */}
        <div className="flex items-center justify-between my-3 px-4 py-2.5 bg-yellow-100/90 rounded-2xl border border-yellow-300 shadow-inner">
          <span className="text-xs font-bold text-yellow-800">所持コイン:</span>
          <div className="flex items-center space-x-1">
            <Coins className="w-5 h-5 text-amber-500" />
            <span className="text-lg font-black text-yellow-900">{pet?.coins || 0}</span>
          </div>
        </div>

        {/* Catalog list */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-3 my-2">
          {SHOP_ITEMS.map((item) => {
            const isOwned = (pet?.inventory || []).includes(item.id);
            const isEquipped = !!(pet?.equipped && pet.equipped[item.id]);
            const canAfford = (pet?.coins || 0) >= item.price;

            return (
              <div
                key={item.id}
                className="flex items-center justify-between p-3.5 bg-white/90 rounded-2xl border border-purple-100 shadow-sm transition-all hover:shadow-md"
              >
                <div className="flex items-center space-x-3">
                  <div className="text-3xl p-2 bg-purple-50 rounded-2xl border border-purple-100 shadow-inner">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-gray-800 text-sm">{item.name}</h3>
                    <p className="text-xs text-gray-500 line-clamp-1">{item.description}</p>
                    {!isOwned && (
                      <div className="flex items-center space-x-1 mt-1">
                        <Coins className="w-3.5 h-3.5 text-amber-500" />
                        <span className="text-xs font-black text-amber-600">{item.price} コイン</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div>
                  {!isOwned ? (
                    <button
                      onClick={() => onBuy(item.id)}
                      disabled={!canAfford}
                      className={`px-4 py-2 text-xs font-extrabold rounded-full shadow-md transition-all active:scale-95 ${
                        canAfford
                          ? 'bg-gradient-to-r from-pink-400 to-purple-500 text-white hover:opacity-90'
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      購入
                    </button>
                  ) : (
                    <button
                      onClick={() => onToggleEquip(item.id)}
                      className={`flex items-center space-x-1 px-3.5 py-1.5 text-xs font-extrabold rounded-full transition-all active:scale-95 ${
                        isEquipped
                          ? 'bg-emerald-400 text-white shadow-md'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-300'
                      }`}
                    >
                      {isEquipped && <Check className="w-3.5 h-3.5" />}
                      <span>{isEquipped ? '装備中' : '装備する'}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-purple-200 text-center">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-purple-500 hover:bg-purple-600 text-white font-black text-sm rounded-2xl shadow-md transition-all active:scale-95"
          >
            とじる
          </button>
        </div>
      </div>
    </div>
  );
};
