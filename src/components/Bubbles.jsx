'use client';
import { useState, useEffect } from 'react';
import { P3R } from '@/lib/p3r';

export default function Bubbles({ count = 20 }) {
  const [bubbles, setBubbles] = useState([]);

  useEffect(() => {
    setBubbles(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        size:     Math.random() * 8 + 2,
        left:     Math.random() * 100,
        delay:    Math.random() * 15,
        duration: Math.random() * 10 + 10,
        opacity:  Math.random() * 0.3 + 0.05,
      }))
    );
  }, [count]);

  if (!bubbles.length) return null;

  return (
    <div style={{
      position: 'fixed', inset: 0,
      pointerEvents: 'none', zIndex: 0, overflow: 'hidden',
    }}>
      {bubbles.map((b) => (
        <div
          key={b.id}
          style={{
            position: 'absolute',
            bottom: '-20px',
            left: `${b.left}%`,
            width: `${b.size}px`,
            height: `${b.size}px`,
            borderRadius: '50%',
            background: `radial-gradient(circle at 30% 30%, rgba(0,240,255,${b.opacity + 0.1}), rgba(0,240,255,${b.opacity * 0.3}))`,
            border: `1px solid rgba(0,240,255,${b.opacity})`,
            animation: `bubbleRise ${b.duration}s ${b.delay}s infinite linear`,
          }}
        />
      ))}
    </div>
  );
}
