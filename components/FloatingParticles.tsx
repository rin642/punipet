import React from 'react';
import { FloatingParticle } from '../types/pet';

interface FloatingParticlesProps {
  particles: FloatingParticle[];
}

export const FloatingParticles: React.FC<FloatingParticlesProps> = ({ particles }) => {
  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute animate-float-up font-extrabold text-sm sm:text-base px-3 py-1.5 rounded-full shadow-lg border border-white/80 backdrop-blur-xs transition-all"
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`,
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            color: p.color,
          }}
        >
          {p.text}
        </div>
      ))}
    </div>
  );
};
