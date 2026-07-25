import { useState, useCallback } from 'react';
import { FloatingParticle } from '../types/pet';

export function useParticles() {
  const [particles, setParticles] = useState<FloatingParticle[]>([]);

  const addParticle = useCallback((
    text: string,
    x?: number,
    y?: number,
    type: 'stat' | 'heart' | 'star' | 'coin' = 'stat',
    color: string = '#FF6B6B'
  ) => {
    const id = `particle_${Date.now()}_${Math.random()}`;
    const defaultX = x ?? (typeof window !== 'undefined' ? window.innerWidth / 2 + (Math.random() * 80 - 40) : 150);
    const defaultY = y ?? (typeof window !== 'undefined' ? window.innerHeight / 2 - 50 + (Math.random() * 40 - 20) : 200);

    const newParticle: FloatingParticle = {
      id,
      text,
      x: defaultX,
      y: defaultY,
      type,
      color,
    };

    setParticles((prev) => [...prev, newParticle]);

    // Automatically clean up particle after animation finishes
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== id));
    }, 1200);
  }, []);

  const spawnBurst = useCallback((
    count: number,
    text: string,
    type: 'heart' | 'star' | 'coin' = 'heart'
  ) => {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const randomOffsetX = Math.random() * 120 - 60;
        const randomOffsetY = Math.random() * 60 - 30;
        const color = type === 'heart' ? '#FF69B4' : type === 'star' ? '#FFD700' : '#FFA500';
        addParticle(text, undefined, undefined, type, color);
      }, i * 100);
    }
  }, [addParticle]);

  return {
    particles,
    addParticle,
    spawnBurst,
  };
}
