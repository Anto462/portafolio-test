'use client';
import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { P3R } from '@/lib/p3r';
import { sceneCut } from '@/lib/animations';

export default function PageTransitionOverlay() {
  const overlayRef = useRef(null);
  const router     = useRouter();

  useEffect(() => {
    const handleTransition = (e) => {
      const { href } = e.detail;
      if (!overlayRef.current) {
        router.push(href);
        return;
      }
      gsap.killTweensOf(overlayRef.current);
      sceneCut(overlayRef.current, () => router.push(href));
    };

    document.addEventListener('page-transition', handleTransition);
    return () => {
      document.removeEventListener('page-transition', handleTransition);
      if (overlayRef.current) gsap.killTweensOf(overlayRef.current);
    };
  }, [router]);

  return (
    <div
      ref={overlayRef}
      style={{
        position: 'fixed', inset: 0,
        zIndex: 9998, pointerEvents: 'none',
        background: P3R.deepBlue,
        opacity: 0,
      }}
    />
  );
}
