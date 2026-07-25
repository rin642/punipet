import React from 'react';

interface BackgroundProps {
  isSleeping: boolean;
}

export const Background: React.FC<BackgroundProps> = ({ isSleeping }) => {
  return (
    <div
      className={`fixed inset-0 transition-colors duration-1000 overflow-hidden -z-10 ${
        isSleeping
          ? 'bg-gradient-to-b from-indigo-950 via-purple-950 to-pink-950'
          : 'bg-gradient-to-b from-pink-200 via-purple-100 to-sky-100'
      }`}
    >
      {/* Dynamic Magical Atmosphere Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Floating magical sparkles */}
        <div className="absolute top-12 left-[10%] text-pink-300 text-lg opacity-70 animate-float-slow">✨</div>
        <div className="absolute top-28 left-[80%] text-yellow-300 text-xl opacity-80 animate-pulse delay-300">⭐</div>
        <div className="absolute top-44 left-[45%] text-purple-300 text-base opacity-60 animate-float-slow delay-700">💖</div>
        <div className="absolute top-64 right-[15%] text-sky-300 text-lg opacity-75 animate-pulse delay-500">✨</div>
      </div>

      {/* Night Sky Mode: Dreamy Moon & Constellations */}
      {isSleeping ? (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-[15%] text-yellow-200 text-sm animate-pulse">⭐</div>
          <div className="absolute top-20 right-[25%] text-pink-200 text-xs animate-pulse delay-200">✨</div>
          <div className="absolute top-36 left-[40%] text-yellow-100 text-base animate-pulse delay-500">⭐</div>
          <div className="absolute top-16 right-[10%] text-purple-200 text-sm animate-pulse">✨</div>
          
          {/* Dreamy Crescent Moon with Star Dust */}
          <div className="absolute top-10 right-10 flex items-center space-x-1 drop-shadow-xl animate-float-slow">
            <span className="text-6xl">🌙</span>
            <span className="text-2xl animate-pulse">✨</span>
          </div>
        </div>
      ) : (
        /* Daytime Dream Sky Mode: Pastel Rainbow, Clouds, Balloons & Sun */
        <div className="absolute inset-0 pointer-events-none">
          {/* Faded Fairy Tale Rainbow */}
          <div className="absolute top-4 left-[20%] w-96 h-48 rounded-t-full border-t-8 border-pink-300/40 border-r-8 border-r-yellow-200/40 border-l-8 border-l-purple-200/40 blur-xs" />

          {/* Floating Candy Clouds */}
          <div className="absolute top-8 text-4xl opacity-85 animate-cloud-float left-0">
            ☁️
          </div>
          <div className="absolute top-24 text-6xl opacity-75 animate-cloud-float left-0 delay-[12s]">
            ☁️
          </div>
          <div className="absolute top-36 text-3xl opacity-80 animate-cloud-float left-0 delay-[20s]">
            ☁️
          </div>

          {/* Floating Balloons */}
          <div className="absolute top-20 left-[12%] text-3xl opacity-75 animate-float-slow">
            🎈
          </div>
          <div className="absolute top-32 right-[18%] text-2xl opacity-70 animate-float-slow delay-500">
            🎀
          </div>

          {/* Smiling Dream Sun */}
          <div className="absolute top-8 right-8 text-5xl opacity-90 drop-shadow-md animate-spin-slow">
            ☀️
          </div>
        </div>
      )}

      {/* Fairy Tale Scalloped Cotton-Candy Hills (Bottom Meadow) */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none">
        {/* Back Hill Layer (Lavender Pink) */}
        <svg
          viewBox="0 0 1200 140"
          preserveAspectRatio="none"
          className="relative block w-full h-28 sm:h-36 text-pink-300/70"
        >
          <path
            d="M0,40 C150,90 350,-20 500,50 C650,120 900,10 1200,60 L1200,140 L0,140 Z"
            fill="currentColor"
          />
        </svg>

        {/* Front Hill Layer (Mint & Pastel Green with Flowers) */}
        <svg
          viewBox="0 0 1200 140"
          preserveAspectRatio="none"
          className="relative block w-full h-24 sm:h-32 -mt-20 text-emerald-200/90"
        >
          <path
            d="M0,50 C200,10 400,90 700,30 C950,-10 1100,60 1200,40 L1200,140 L0,140 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Flowers and Mushrooms decor on ground */}
      <div className="absolute bottom-3 left-6 text-xl pointer-events-none opacity-85 animate-bounce-custom">🌸</div>
      <div className="absolute bottom-4 left-[30%] text-lg pointer-events-none opacity-80">🍄</div>
      <div className="absolute bottom-2 right-[25%] text-xl pointer-events-none opacity-85 animate-bounce-custom delay-300">🌷</div>
      <div className="absolute bottom-5 right-8 text-lg pointer-events-none opacity-80">🌸</div>
    </div>
  );
};
