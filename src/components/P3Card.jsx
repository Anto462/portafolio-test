'use client';
import { useState, useEffect, useRef } from 'react';
import { P3R } from '@/lib/p3r';

export default function P3Card({ children, style = {}, glowColor = P3R.cyan, delay = 0 }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        position: 'relative',
        background: `linear-gradient(135deg, ${P3R.surfaceBlue}, ${P3R.midBlue})`,
        clipPath: 'polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)',
        padding: '1.5rem',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
        overflow: 'hidden',
        ...style,
      }}
    >
      {/* Borde con glow */}
      <div style={{
        position: 'absolute', inset: 0,
        clipPath: 'polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)',
        border: `1px solid ${glowColor}33`,
        pointerEvents: 'none',
      }} />
      {/* Scanlines sutiles */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,240,255,0.012) 2px, rgba(0,240,255,0.012) 4px)',
        pointerEvents: 'none',
      }} />
      {/* Acento diagonal esquina superior-izq */}
      <div style={{
        position: 'absolute', top: 0, left: 0,
        width: '40px', height: '3px',
        background: `linear-gradient(90deg, ${glowColor}, transparent)`,
        transform: 'rotate(-45deg) translate(-8px, 12px)',
      }} />
      {children}
    </div>
  );
}
