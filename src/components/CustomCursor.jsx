'use client';
import { useEffect, useRef, useState } from 'react';
import { P3R } from '@/lib/p3r';

const LERP      = 0.13;
const RING_NORM = 20;
const RING_HOV  = 32;
const DOT_SIZE  = 5;

export default function CustomCursor() {
  const dotRef   = useRef(null);
  const ringRef  = useRef(null);
  const mouse    = useRef({ x: -200, y: -200 });
  const ring     = useRef({ x: -200, y: -200, size: RING_NORM });
  const hovRef   = useRef(false);
  const rafId    = useRef(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    /* Solo en dispositivos con hover real */
    if (!window.matchMedia('(hover: hover)').matches) return;

    document.body.style.cursor = 'none';

    const onMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    const onOver = (e) => {
      const isInteractive = !!e.target.closest('a, button, [role="button"], input, textarea, select');
      if (isInteractive !== hovRef.current) {
        hovRef.current = isInteractive;
        setHovering(isInteractive);
      }
    };

    const tick = () => {
      const { x: mx, y: my } = mouse.current;
      const r = ring.current;

      /* Posición del anillo — lerp */
      r.x += (mx - r.x) * LERP;
      r.y += (my - r.y) * LERP;

      /* Tamaño del anillo — lerp */
      const targetSize = hovRef.current ? RING_HOV : RING_NORM;
      r.size += (targetSize - r.size) * LERP;
      const half = r.size / 2;

      if (ringRef.current) {
        ringRef.current.style.width     = `${r.size}px`;
        ringRef.current.style.height    = `${r.size}px`;
        ringRef.current.style.transform = `translate(${r.x - half}px, ${r.y - half}px) rotate(45deg)`;
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mx - DOT_SIZE / 2}px, ${my - DOT_SIZE / 2}px) rotate(45deg)`;
      }

      rafId.current = requestAnimationFrame(tick);
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    rafId.current = requestAnimationFrame(tick);

    return () => {
      document.body.style.cursor = '';
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <>
      {/* Anillo exterior — sigue con lag */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed', top: 0, left: 0,
          zIndex: 99999, pointerEvents: 'none',
          border: `1px solid ${hovering ? P3R.smtvGold : P3R.cyan + 'bb'}`,
          boxShadow: hovering ? `0 0 12px ${P3R.smtvGold}55, inset 0 0 4px ${P3R.smtvGold}22` : 'none',
          transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
        }}
      />

      {/* Punto interior — inmediato */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed', top: 0, left: 0,
          zIndex: 100000, pointerEvents: 'none',
          width:  `${DOT_SIZE}px`,
          height: `${DOT_SIZE}px`,
          background:  hovering ? P3R.smtvGold : P3R.cyan,
          boxShadow:   `0 0 8px ${hovering ? P3R.smtvGold : P3R.cyan}`,
          transition: 'background 0.15s ease, box-shadow 0.15s ease',
        }}
      />
    </>
  );
}
