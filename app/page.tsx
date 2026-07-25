'use client';

import React, { useState } from 'react';
import { useParticles } from '../hooks/useParticles';
import { usePet } from '../hooks/usePet';
import { Background } from '../components/Background';
import { Header } from '../components/Header';
import { PetCharacter } from '../components/PetCharacter';
import { StatusBars } from '../components/StatusBars';
import { ActionButtons } from '../components/ActionButtons';
import { LogDrawer } from '../components/LogDrawer';
import { ShopModal } from '../components/ShopModal';
import { EventModal } from '../components/EventModal';
import { FloatingParticles } from '../components/FloatingParticles';

export default function Home() {
  const [isShopOpen, setIsShopOpen] = useState<boolean>(false);
  const { particles, addParticle } = useParticles();

  const handleParticleCallback = (text: string, type?: 'stat' | 'heart' | 'star' | 'coin', color?: string) => {
    addParticle(text, undefined, undefined, type, color);
  };

  const {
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
  } = usePet(handleParticleCallback);

  if (!isLoaded) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-sky-100 text-pink-500 font-bold">
        <div className="text-4xl animate-bounce mb-3">🥚</div>
        <p className="text-sm tracking-widest animate-pulse">たまごをあたためています...</p>
      </div>
    );
  }

  return (
    <main className="relative min-h-screen flex flex-col justify-between p-3 sm:p-6 max-w-lg mx-auto overflow-hidden">
      {/* Background layer */}
      <Background isSleeping={pet.isSleeping} />

      {/* Floating particles effect layer */}
      <FloatingParticles particles={particles} />

      {/* Top Bar Header */}
      <Header pet={pet} onChangeName={changePetName} onReset={handleReset} />

      {/* Main Pet Display Stage */}
      <div className="flex-1 flex flex-col items-center justify-center my-2 py-4">
        {/* Stage Name / Status speech bubble */}
        <div className="mb-2 px-4 py-1.5 bg-white/80 backdrop-blur-md rounded-full shadow-sm border border-white/90 text-xs font-black text-gray-700 animate-float-slow">
          {pet.isSleeping
            ? 'すやすや… おやすみなさい 🌙'
            : petActionState === 'eating'
            ? 'もぐもぐ… おいしい！ 🍙'
            : petActionState === 'playing'
            ? 'たのしいー！ ⚽'
            : petActionState === 'bathing'
            ? 'ピカピカきもちいい！ 🧼'
            : petActionState === 'petting'
            ? 'えへへ、うれしいな 💖'
            : 'クリックでなでなでできるよ！ ✨'}
        </div>

        {/* SVG Pet Character */}
        <PetCharacter
          level={pet.level}
          actionState={petActionState}
          isSleeping={pet.isSleeping}
          equipped={pet.equipped}
          onPet={petAnimal}
        />

        {/* Status Bars */}
        <StatusBars stats={pet.stats} />
      </div>

      {/* Action Buttons & Shop trigger */}
      <div className="w-full">
        <ActionButtons
          isSleeping={pet.isSleeping}
          onFeed={feed}
          onPlay={play}
          onBath={bath}
          onToggleSleep={toggleSleep}
          onPet={petAnimal}
          onOpenShop={() => setIsShopOpen(true)}
        />

        {/* Recent Activity Log Drawer */}
        <LogDrawer logs={logs} />
      </div>

      {/* Accessory Shop Modal */}
      <ShopModal
        isOpen={isShopOpen}
        pet={pet}
        onClose={() => setIsShopOpen(false)}
        onBuy={buyItem}
        onToggleEquip={toggleEquip}
      />

      {/* Random Event & Level-Up Popups */}
      <EventModal
        activeEvent={activeEvent}
        levelUpMessage={levelUpMessage}
        offlineMessage={offlineMessage}
        onDismissEvent={dismissEvent}
        onDismissLevelUp={dismissLevelUp}
        onDismissOffline={dismissOffline}
      />
    </main>
  );
}
