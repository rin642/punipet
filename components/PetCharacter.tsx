import React from 'react';
import { PetLevel, PetState } from '../types/pet';

interface PetCharacterProps {
  level: PetLevel;
  actionState: 'idle' | 'eating' | 'playing' | 'bathing' | 'petting' | 'sleeping' | 'levelup';
  isSleeping: boolean;
  equipped: PetState['equipped'];
  onPet: () => void;
}

export const PetCharacter: React.FC<PetCharacterProps> = ({
  level = 1,
  actionState = 'idle',
  isSleeping = false,
  equipped = { hat: false, ribbon: false, crown: false, wings: false, glasses: false },
  onPet,
}) => {
  // Determine SVG bounce / animation class
  const getAnimationClass = () => {
    if (isSleeping) return 'opacity-90 transition-transform duration-500 scale-95';
    switch (actionState) {
      case 'eating':
        return 'animate-bounce-custom';
      case 'playing':
        return 'animate-wiggle scale-105';
      case 'bathing':
        return 'animate-pulse scale-100';
      case 'petting':
        return 'scale-125 rotate-3 transition-transform duration-200';
      case 'levelup':
        return 'animate-bounce-custom scale-125 transition-transform';
      default:
        return 'animate-float-slow';
    }
  };

  return (
    <div
      onClick={onPet}
      className={`relative cursor-pointer select-none flex items-center justify-center p-4 transition-all duration-300 ${getAnimationClass()}`}
      title="クリックでなでなで！"
      aria-label="ペットキャラクター。クリックでなでられます。"
    >
      {/* Sleeping overlay Zzz */}
      {isSleeping && (
        <div className="absolute -top-6 right-8 text-2xl font-bold text-indigo-400 animate-float-up pointer-events-none">
          💤 zZz...
        </div>
      )}

      {/* Petting heart popups */}
      {actionState === 'petting' && (
        <div className="absolute -top-8 text-3xl animate-float-up pointer-events-none">
          💖💖💖
        </div>
      )}

      {/* Bathing bubble effects */}
      {actionState === 'bathing' && (
        <div className="absolute inset-0 pointer-events-none flex justify-center items-center">
          <div className="absolute -top-4 left-6 text-2xl animate-float-up">🫧</div>
          <div className="absolute top-2 right-4 text-xl animate-float-up delay-100">🫧</div>
          <div className="absolute bottom-2 left-4 text-3xl animate-float-up delay-200">🫧</div>
        </div>
      )}

      {/* Fairy Tale Sparkle Glow Aura */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-200 via-purple-200 to-sky-200 opacity-40 blur-xl animate-pulse pointer-events-none" />

      {/* SVG Container */}
      <svg
        viewBox="0 0 240 240"
        className="w-56 h-56 sm:w-68 sm:h-68 drop-shadow-2xl relative z-10 transition-all duration-300"
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="eggGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF9E6" />
            <stop offset="50%" stopColor="#FFD1DC" />
            <stop offset="100%" stopColor="#E1BEE7" />
          </linearGradient>

          <linearGradient id="babyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD1DC" />
            <stop offset="100%" stopColor="#FF9AA2" />
          </linearGradient>

          <linearGradient id="toddlerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF59D" />
            <stop offset="100%" stopColor="#FFCC80" />
          </linearGradient>

          <linearGradient id="childGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E0F2F1" />
            <stop offset="50%" stopColor="#80CBC4" />
            <stop offset="100%" stopColor="#80DEEA" />
          </linearGradient>

          <linearGradient id="youthGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F48FB1" />
            <stop offset="100%" stopColor="#CE93D8" />
          </linearGradient>

          <linearGradient id="adultGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B39DDB" />
            <stop offset="100%" stopColor="#E1BEE7" />
          </linearGradient>

          <linearGradient id="sparkleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE082" />
            <stop offset="50%" stopColor="#F48FB1" />
            <stop offset="100%" stopColor="#CE93D8" />
          </linearGradient>

          <linearGradient id="princessGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF80AB" />
            <stop offset="33%" stopColor="#FFD54F" />
            <stop offset="66%" stopColor="#80DEEA" />
            <stop offset="100%" stopColor="#EA80FC" />
          </linearGradient>
        </defs>

        {/* --- BACK ACCESSORIES (WINGS) --- */}
        {equipped.wings && (
          <g id="wings-accessory" className="animate-pulse">
            <path
              d="M 60 120 C 20 80, 10 130, 50 150 C 20 160, 40 180, 75 160 Z"
              fill="#FFFFFF"
              stroke="#E0F7FA"
              strokeWidth="3"
            />
            <path
              d="M 180 120 C 220 80, 230 130, 190 150 C 220 160, 200 180, 165 160 Z"
              fill="#FFFFFF"
              stroke="#E0F7FA"
              strokeWidth="3"
            />
          </g>
        )}

        {/* --- BASE PET BODIES FOR LV1 TO LV8 --- */}

        {/* LEVEL 1: EGG (Fairytale Pink Ribbon Bow) */}
        {level === 1 && (
          <g id="lv1-egg">
            <ellipse cx="120" cy="130" rx="65" ry="80" fill="url(#eggGrad)" stroke="#FFB74D" strokeWidth="4" />
            {/* Cute Ribbon Bow tied on Egg */}
            <path d="M 100 150 Q 120 142 140 150 Q 120 158 100 150 Z" fill="#FF4081" stroke="#D81B60" strokeWidth="2" />
            <circle cx="120" cy="150" r="5" fill="#FFF" />
            <path d="M 100 90 L 108 102 L 120 94" fill="none" stroke="#FF9AA2" strokeWidth="3" strokeLinecap="round" />
            <circle cx="145" cy="140" r="4" fill="#FFCC80" />

            {!isSleeping ? (
              <>
                <circle cx="100" cy="120" r="6" fill="#424242" />
                <circle cx="140" cy="120" r="6" fill="#424242" />
                <circle cx="102" cy="118" r="2" fill="#FFFFFF" />
                <circle cx="142" cy="118" r="2" fill="#FFFFFF" />
                <ellipse cx="90" cy="130" rx="8" ry="5" fill="#FF8A80" opacity="0.6" />
                <ellipse cx="150" cy="130" rx="8" ry="5" fill="#FF8A80" opacity="0.6" />
                <path d="M 114 128 Q 120 133 126 128" fill="none" stroke="#424242" strokeWidth="2.5" strokeLinecap="round" />
              </>
            ) : (
              <>
                <path d="M 94 120 Q 100 125 106 120" fill="none" stroke="#424242" strokeWidth="3" strokeLinecap="round" />
                <path d="M 134 120 Q 140 125 146 120" fill="none" stroke="#424242" strokeWidth="3" strokeLinecap="round" />
              </>
            )}
          </g>
        )}

        {/* LEVEL 2: BABY (Floating Bottle & Star Patch) */}
        {level === 2 && (
          <g id="lv2-baby">
            <circle cx="120" cy="135" r="70" fill="url(#babyGrad)" stroke="#FF8A80" strokeWidth="4" />
            <ellipse cx="90" cy="200" rx="16" ry="10" fill="#FF8A80" />
            <ellipse cx="150" cy="200" rx="16" ry="10" fill="#FF8A80" />
            <circle cx="52" cy="145" r="12" fill="#FF8A80" />
            <circle cx="188" cy="145" r="12" fill="#FF8A80" />
            {/* Star Patch on belly */}
            <polygon points="120,150 122,154 126,155 123,158 124,162 120,160 116,162 117,158 114,155 118,154" fill="#FFF" />

            {!isSleeping ? (
              <>
                <ellipse cx="95" cy="125" rx="9" ry="12" fill="#37474F" />
                <ellipse cx="145" cy="125" rx="9" ry="12" fill="#37474F" />
                <circle cx="98" cy="120" r="4" fill="#FFFFFF" />
                <circle cx="148" cy="120" r="4" fill="#FFFFFF" />
                <circle cx="82" cy="140" r="10" fill="#FF5252" opacity="0.4" />
                <circle cx="158" cy="140" r="10" fill="#FF5252" opacity="0.4" />
                <path d="M 112 138 Q 120 146 128 138" fill="none" stroke="#37474F" strokeWidth="3" strokeLinecap="round" />
              </>
            ) : (
              <>
                <path d="M 88 128 Q 95 136 102 128" fill="none" stroke="#37474F" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M 138 128 Q 145 136 152 128" fill="none" stroke="#37474F" strokeWidth="3.5" strokeLinecap="round" />
              </>
            )}
          </g>
        )}

        {/* LEVEL 3: TODDLER (Teddy Bear Ears & Star Bib) */}
        {level === 3 && (
          <g id="lv3-toddler">
            <circle cx="75" cy="75" r="22" fill="#FFE082" stroke="#FFA000" strokeWidth="3" />
            <circle cx="75" cy="75" r="12" fill="#FFD54F" />
            <circle cx="165" cy="75" r="22" fill="#FFE082" stroke="#FFA000" strokeWidth="3" />
            <circle cx="165" cy="75" r="12" fill="#FFD54F" />
            <circle cx="120" cy="140" r="68" fill="url(#toddlerGrad)" stroke="#FFA000" strokeWidth="4" />
            <path d="M 100 160 C 100 180, 140 180, 140 160 Q 120 175 100 160 Z" fill="#FFF" stroke="#FF8A80" strokeWidth="2" />
            <path d="M 120 166 L 122 170 L 126 170 L 123 172 L 124 176 L 120 173 L 116 176 L 117 172 L 114 170 L 118 170 Z" fill="#FF5252" />
            <ellipse cx="85" cy="202" rx="18" ry="10" fill="#FFA000" />
            <ellipse cx="155" cy="202" rx="18" ry="10" fill="#FFA000" />

            {!isSleeping ? (
              <>
                <circle cx="92" cy="125" r="9" fill="#3E2723" />
                <circle cx="148" cy="125" r="9" fill="#3E2723" />
                <circle cx="95" cy="121" r="4" fill="#FFF" />
                <circle cx="151" cy="121" r="4" fill="#FFF" />
                <circle cx="78" cy="138" r="10" fill="#FF7043" opacity="0.5" />
                <circle cx="162" cy="138" r="10" fill="#FF7043" opacity="0.5" />
                <path d="M 112 134 Q 120 142 128 134" fill="#FFAB91" stroke="#3E2723" strokeWidth="2" />
              </>
            ) : (
              <>
                <path d="M 85 127 Q 92 134 99 127" fill="none" stroke="#3E2723" strokeWidth="3" strokeLinecap="round" />
                <path d="M 141 127 Q 148 134 155 127" fill="none" stroke="#3E2723" strokeWidth="3" strokeLinecap="round" />
              </>
            )}
          </g>
        )}

        {/* LEVEL 4: CHILD (Bunny Ears & Flower Crown Motif) */}
        {level === 4 && (
          <g id="lv4-child">
            <path d="M 75 75 C 45 10, 85 10, 95 65 Z" fill="#E0F2F1" stroke="#4DB6AC" strokeWidth="3.5" />
            <path d="M 165 75 C 195 10, 155 10, 145 65 Z" fill="#E0F2F1" stroke="#4DB6AC" strokeWidth="3.5" />
            <ellipse cx="120" cy="140" rx="75" ry="65" fill="url(#childGrad)" stroke="#4DB6AC" strokeWidth="4" />
            {/* Flower Crown */}
            <circle cx="90" cy="72" r="6" fill="#FF4081" />
            <circle cx="120" cy="68" r="7" fill="#FFD54F" />
            <circle cx="150" cy="72" r="6" fill="#AB47BC" />
            <ellipse cx="85" cy="200" rx="20" ry="12" fill="#4DB6AC" />
            <ellipse cx="155" cy="200" rx="20" ry="12" fill="#4DB6AC" />

            {!isSleeping ? (
              <>
                <circle cx="92" cy="130" r="10" fill="#263238" />
                <circle cx="148" cy="130" r="10" fill="#263238" />
                <circle cx="95" cy="126" r="4" fill="#FFFFFF" />
                <circle cx="151" cy="126" r="4" fill="#FFFFFF" />
                <circle cx="80" cy="142" r="10" fill="#FF8A80" opacity="0.5" />
                <circle cx="160" cy="142" r="10" fill="#FF8A80" opacity="0.5" />
                <path d="M 110 140 Q 120 152 130 140" fill="#FF7043" stroke="#263238" strokeWidth="2" />
              </>
            ) : (
              <>
                <path d="M 84 132 Q 92 140 100 132" fill="none" stroke="#263238" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M 140 132 Q 148 140 156 132" fill="none" stroke="#263238" strokeWidth="3.5" strokeLinecap="round" />
              </>
            )}
          </g>
        )}

        {/* LEVEL 5: YOUTH (Fairy Wings & Winking Heart Eye) */}
        {level === 5 && (
          <g id="lv5-youth">
            <path d="M 65 70 Q 30 10 85 45 Z" fill="#F48FB1" stroke="#EC407A" strokeWidth="3.5" />
            <path d="M 175 70 Q 210 10 155 45 Z" fill="#F48FB1" stroke="#EC407A" strokeWidth="3.5" />
            <ellipse cx="120" cy="140" rx="76" ry="68" fill="url(#youthGrad)" stroke="#AB47BC" strokeWidth="4" />
            <ellipse cx="120" cy="152" rx="48" ry="40" fill="#FFF" opacity="0.6" />
            <path d="M 75 78 Q 120 68 165 78" fill="none" stroke="#E91E63" strokeWidth="5" />
            <circle cx="160" cy="74" r="7" fill="#FF4081" />
            <ellipse cx="80" cy="204" rx="20" ry="11" fill="#AB47BC" />
            <ellipse cx="160" cy="204" rx="20" ry="11" fill="#AB47BC" />

            {!isSleeping ? (
              <>
                <ellipse cx="90" cy="125" rx="10" ry="14" fill="#4A148C" />
                <path d="M 140 128 Q 150 120 160 128" fill="none" stroke="#4A148C" strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="93" cy="119" r="4" fill="#FFF" />
                <circle cx="76" cy="138" r="11" fill="#FF4081" opacity="0.5" />
                <circle cx="164" cy="138" r="11" fill="#FF4081" opacity="0.5" />
                <path d="M 112 135 Q 120 145 128 135" fill="#FF4081" stroke="#4A148C" strokeWidth="2" />
              </>
            ) : (
              <>
                <path d="M 80 128 Q 90 138 100 128" fill="none" stroke="#4A148C" strokeWidth="4" strokeLinecap="round" />
                <path d="M 140 128 Q 150 138 160 128" fill="none" stroke="#4A148C" strokeWidth="4" strokeLinecap="round" />
              </>
            )}
          </g>
        )}

        {/* LEVEL 6: ADULT (Royal Cape & Golden Brooch) */}
        {level === 6 && (
          <g id="lv6-adult">
            <path d="M 180 160 Q 230 140 210 190 Q 180 180 170 170 Z" fill="#B39DDB" stroke="#7E57C2" strokeWidth="3" />
            <path d="M 65 75 Q 40 15 90 45 Z" fill="#B39DDB" stroke="#7E57C2" strokeWidth="4" />
            <path d="M 72 70 Q 55 30 88 52 Z" fill="#F48FB1" />
            <path d="M 175 75 Q 200 15 150 45 Z" fill="#B39DDB" stroke="#7E57C2" strokeWidth="4" />
            <path d="M 168 70 Q 185 30 152 52 Z" fill="#F48FB1" />
            <ellipse cx="120" cy="140" rx="78" ry="70" fill="url(#adultGrad)" stroke="#7E57C2" strokeWidth="4" />
            {/* Royal Cape Motif */}
            <path d="M 70 140 C 70 170, 170 170, 170 140 Z" fill="#9C27B0" opacity="0.3" />
            <circle cx="120" cy="155" r="7" fill="#FFD54F" stroke="#FFA000" strokeWidth="2" />

            <ellipse cx="80" cy="205" rx="22" ry="12" fill="#7E57C2" />
            <ellipse cx="160" cy="205" rx="22" ry="12" fill="#7E57C2" />

            {!isSleeping ? (
              <>
                <ellipse cx="90" cy="125" rx="11" ry="14" fill="#1A237E" />
                <ellipse cx="150" cy="125" rx="11" ry="14" fill="#1A237E" />
                <circle cx="94" cy="120" r="5" fill="#FFFFFF" />
                <circle cx="154" cy="120" r="5" fill="#FFFFFF" />
                <circle cx="76" cy="138" r="12" fill="#FF80AB" opacity="0.5" />
                <circle cx="164" cy="138" r="12" fill="#FF80AB" opacity="0.5" />
                <path d="M 112 135 Q 120 145 128 135" fill="none" stroke="#1A237E" strokeWidth="3" strokeLinecap="round" />
              </>
            ) : (
              <>
                <path d="M 80 128 Q 90 138 100 128" fill="none" stroke="#1A237E" strokeWidth="4" strokeLinecap="round" />
                <path d="M 140 128 Q 150 138 160 128" fill="none" stroke="#1A237E" strokeWidth="4" strokeLinecap="round" />
              </>
            )}
          </g>
        )}

        {/* LEVEL 7: SPARKLE EVOLUTION (Magic Wand Floating beside Pet) */}
        {level === 7 && (
          <g id="lv7-sparkle">
            <path d="M 190 150 Q 240 100 210 200 Z" fill="#FFE082" stroke="#FFB74D" strokeWidth="3" />
            <path d="M 65 65 Q 25 5 80 40 Z" fill="#F48FB1" stroke="#E91E63" strokeWidth="3" />
            <path d="M 175 65 Q 215 5 160 40 Z" fill="#F48FB1" stroke="#E91E63" strokeWidth="3" />
            <ellipse cx="120" cy="135" rx="82" ry="75" fill="url(#sparkleGrad)" stroke="#FFD54F" strokeWidth="5" />
            {/* Magic Wand on Right */}
            <line x1="195" y1="130" x2="215" y2="90" stroke="#FFB74D" strokeWidth="3" strokeLinecap="round" />
            <polygon points="215,85 218,92 225,93 220,98 221,105 215,101 209,105 210,98 205,93 212,92" fill="#FFD54F" />

            <polygon points="120,70 123,77 130,78 125,83 126,90 120,86 114,90 115,83 110,78 117,77" fill="#FFF" />
            <ellipse cx="78" cy="204" rx="22" ry="12" fill="#F48FB1" />
            <ellipse cx="162" cy="204" rx="22" ry="12" fill="#F48FB1" />

            {!isSleeping ? (
              <>
                <ellipse cx="88" cy="120" rx="12" ry="16" fill="#880E4F" />
                <ellipse cx="152" cy="120" rx="12" ry="16" fill="#880E4F" />
                <circle cx="92" cy="114" r="6" fill="#FFFFFF" />
                <circle cx="156" cy="114" r="6" fill="#FFFFFF" />
                <circle cx="85" cy="124" r="3" fill="#FFFFFF" />
                <circle cx="149" cy="124" r="3" fill="#FFFFFF" />
                <circle cx="72" cy="135" r="14" fill="#FF4081" opacity="0.5" />
                <circle cx="168" cy="135" r="14" fill="#FF4081" opacity="0.5" />
                <path d="M 108 132 Q 120 146 132 132" fill="#FF4081" stroke="#880E4F" strokeWidth="2.5" />
              </>
            ) : (
              <>
                <path d="M 76 122 Q 88 134 100 122" fill="none" stroke="#880E4F" strokeWidth="4" strokeLinecap="round" />
                <path d="M 140 122 Q 152 134 164 122" fill="none" stroke="#880E4F" strokeWidth="4" strokeLinecap="round" />
              </>
            )}
          </g>
        )}

        {/* LEVEL 8: ULTIMATE YUMEKAWA PRINCESS (Floating Tiara, Crystal Wand, Heart Jewels) */}
        {level === 8 && (
          <g id="lv8-princess">
            {/* Celestial Star Halo */}
            <ellipse cx="120" cy="30" rx="45" ry="10" fill="none" stroke="#FFD54F" strokeWidth="4" strokeDasharray="6 3" className="animate-spin-slow" />
            <polygon points="120,16 123,22 130,23 125,28 126,35 120,31 114,35 115,28 110,23 117,22" fill="#FFF" />

            {/* Glowing Star Wings */}
            <path d="M 50 100 C 10 50, 0 110, 45 140 C 10 150, 20 180, 60 160 Z" fill="url(#princessGrad)" stroke="#FFF" strokeWidth="3" opacity="0.9" />
            <path d="M 190 100 C 230 50, 240 110, 195 140 C 230 150, 220 180, 180 160 Z" fill="url(#princessGrad)" stroke="#FFF" strokeWidth="3" opacity="0.9" />

            {/* Ears */}
            <path d="M 60 60 Q 20 0 75 35 Z" fill="#F48FB1" stroke="#EA80FC" strokeWidth="4" />
            <path d="M 180 60 Q 220 0 165 35 Z" fill="#F48FB1" stroke="#EA80FC" strokeWidth="4" />

            {/* Body */}
            <ellipse cx="120" cy="135" rx="85" ry="78" fill="url(#princessGrad)" stroke="#FFF" strokeWidth="5" />
            <ellipse cx="120" cy="145" rx="55" ry="48" fill="#FFF" opacity="0.7" />

            {/* Floating Wand */}
            <line x1="200" y1="140" x2="225" y2="85" stroke="#EA80FC" strokeWidth="3.5" strokeLinecap="round" />
            <polygon points="225,80 228,87 235,88 230,93 231,100 225,96 219,100 220,93 215,88 222,87" fill="#FFD54F" />

            {/* Sparkles */}
            <polygon points="120,65 123,72 130,73 125,78 126,85 120,81 114,85 115,78 110,73 117,72" fill="#FFD54F" />
            <polygon points="60,155 62,159 66,160 63,163 64,167 60,165 56,167 57,163 54,160 58,159" fill="#FFF" />
            <polygon points="180,155 182,159 186,160 183,163 184,167 180,165 176,167 177,163 174,160 178,159" fill="#FFF" />

            {/* Paws */}
            <ellipse cx="78" cy="205" rx="22" ry="12" fill="#EA80FC" />
            <ellipse cx="162" cy="205" rx="22" ry="12" fill="#EA80FC" />

            {!isSleeping ? (
              <>
                <ellipse cx="86" cy="118" rx="14" ry="18" fill="#4A148C" />
                <ellipse cx="154" cy="118" rx="14" ry="18" fill="#4A148C" />
                <circle cx="90" cy="110" r="6" fill="#FFFFFF" />
                <circle cx="158" cy="110" r="6" fill="#FFFFFF" />
                <path d="M 83 123 Q 86 120 89 123 Q 86 126 83 123 Z" fill="#FF80AB" />
                <path d="M 151 123 Q 154 120 157 123 Q 154 126 151 123 Z" fill="#FF80AB" />
                <circle cx="70" cy="132" r="14" fill="#FF1744" opacity="0.45" />
                <circle cx="170" cy="132" r="14" fill="#FF1744" opacity="0.45" />
                <path d="M 106 130 Q 120 146 134 130" fill="#FF4081" stroke="#4A148C" strokeWidth="2.5" />
              </>
            ) : (
              <>
                <path d="M 74 120 Q 86 132 98 120" fill="none" stroke="#4A148C" strokeWidth="4" strokeLinecap="round" />
                <path d="M 142 120 Q 154 132 166 120" fill="none" stroke="#4A148C" strokeWidth="4" strokeLinecap="round" />
              </>
            )}
          </g>
        )}

        {/* --- FOREGROUND ACCESSORIES (HEAD / FACE) --- */}

        {/* ACCESSORY: GLASSES */}
        {equipped.glasses && (
          <g id="glasses-accessory">
            <circle cx="90" cy="125" r="20" fill="none" stroke="#37474F" strokeWidth="4" />
            <circle cx="150" cy="125" r="20" fill="none" stroke="#37474F" strokeWidth="4" />
            <line x1="110" y1="125" x2="130" y2="125" stroke="#37474F" strokeWidth="4" />
          </g>
        )}

        {/* ACCESSORY: HAT */}
        {equipped.hat && (
          <g id="hat-accessory">
            <path d="M 75 60 C 75 25, 165 25, 165 60 Z" fill="#29B6F6" stroke="#0288D1" strokeWidth="3" />
            <ellipse cx="120" cy="62" rx="55" ry="12" fill="#0288D1" />
            <circle cx="120" cy="22" r="10" fill="#FFF" stroke="#E0E0E0" strokeWidth="2" />
          </g>
        )}

        {/* ACCESSORY: RIBBON */}
        {equipped.ribbon && (
          <g id="ribbon-accessory">
            <path d="M 155 45 Q 135 30 145 60 Z" fill="#FF1744" stroke="#D50000" strokeWidth="2" />
            <path d="M 155 45 Q 175 30 165 60 Z" fill="#FF1744" stroke="#D50000" strokeWidth="2" />
            <circle cx="155" cy="45" r="7" fill="#FF80AB" stroke="#D50000" strokeWidth="2" />
          </g>
        )}

        {/* ACCESSORY: CROWN */}
        {equipped.crown && (
          <g id="crown-accessory">
            <polygon points="85,55 95,25 120,40 145,25 155,55" fill="#FFD54F" stroke="#FFA000" strokeWidth="3" />
            <circle cx="95" cy="25" r="4" fill="#E91E63" />
            <circle cx="120" cy="40" r="4" fill="#00E676" />
            <circle cx="145" cy="25" r="4" fill="#29B6F6" />
            <ellipse cx="120" cy="55" rx="35" ry="6" fill="#FFA000" />
          </g>
        )}
      </svg>
    </div>
  );
};
