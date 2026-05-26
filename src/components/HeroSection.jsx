'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { P3R } from '@/lib/p3r';
import { bootSequence } from '@/lib/animations';

gsap.registerPlugin(useGSAP);

const GOLD_PARTICLES = [
  { top: '10%', left: '58%', size: 3, dur: 3.0, delay: 0.0 },
  { top: '22%', left: '78%', size: 2, dur: 3.5, delay: 1.2 },
  { top: '38%', left: '68%', size: 4, dur: 4.0, delay: 2.5 },
  { top: '52%', left: '85%', size: 2, dur: 3.2, delay: 0.8 },
  { top: '65%', left: '73%', size: 3, dur: 3.8, delay: 3.1 },
  { top: '78%', left: '62%', size: 2, dur: 4.5, delay: 1.7 },
  { top: '18%', left: '92%', size: 2, dur: 3.3, delay: 4.0 },
  { top: '44%', left: '95%', size: 3, dur: 3.9, delay: 2.2 },
];

export default function HeroSection({ profile }) {
  const sectionRef  = useRef(null);
  const overlayRef  = useRef(null);
  const scanlineRef = useRef(null);
  const labelRef    = useRef(null);
  const nameRef     = useRef(null);
  const dividerRef  = useRef(null);
  const taglineRef  = useRef(null);
  const ctaRef      = useRef(null);
  const ghostRef    = useRef(null);
  const circleRef   = useRef(null);

  const nameStr   = profile?.name || 'ANTO462';
  const nameParts = nameStr.split(/(\d+)/).filter(Boolean);

  useGSAP(() => {
    const nameChars = nameRef.current
      ? Array.from(nameRef.current.querySelectorAll('.name-char'))
      : [];

    bootSequence({
      overlay:    overlayRef.current,
      scanline:   scanlineRef.current,
      label:      labelRef.current,
      nameChars,
      divider:    dividerRef.current,
      tagline:    taglineRef.current,
      cta:        ctaRef.current,
      decorative: [ghostRef.current, circleRef.current].filter(Boolean),
    });
  }, { scope: sectionRef });

  return (
    <section id="hero" ref={sectionRef} style={{
      minHeight: '100vh',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
    }}>

      {/* ── Boot overlay ── */}
      <div ref={overlayRef} style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: '#000', pointerEvents: 'none',
      }} />

      {/* ── Boot scanline ── */}
      <div ref={scanlineRef} style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: '3px',
        background: `linear-gradient(90deg, transparent, ${P3R.cyan}ee, transparent)`,
        boxShadow: `0 0 12px ${P3R.cyan}`,
        zIndex: 201, pointerEvents: 'none', transform: 'translateY(-100%)',
      }} />

      {/* ── Video background ── */}
      {profile?.heroVideo && (
        <video
          autoPlay muted loop playsInline
          style={{
            position: 'absolute', inset: 0, zIndex: 0,
            width: '100%', height: '100%', objectFit: 'cover',
            filter: 'brightness(0.15) saturate(0.4)',
            pointerEvents: 'none',
          }}
        >
          <source src={profile.heroVideo} type="video/mp4" />
        </video>
      )}

      {/* ── Dot grid ── */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `radial-gradient(${P3R.cyan}0d 1px, transparent 1px)`,
        backgroundSize: '30px 30px',
      }} />

      {/* ── Círculo decorativo derecha ── */}
      <div ref={circleRef} style={{
        position: 'absolute',
        width: 'clamp(380px, 50vw, 680px)',
        height: 'clamp(380px, 50vw, 680px)',
        borderRadius: '50%',
        border: `1px solid ${P3R.cyan}12`,
        right: '-12vw', top: '50%',
        transform: 'translateY(-50%)',
        animation: 'slowRotate 90s linear infinite',
        pointerEvents: 'none', zIndex: 0,
        opacity: 0,
      }}>
        <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', background: `${P3R.cyan}0d` }} />
        <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '1px', background: `${P3R.cyan}0d` }} />
        {[
          { top: 0,    left: '50%', w: '2px',  h: '10px', tx: '-50%', ty: '0' },
          { top: '50%',left: '100%',w: '10px', h: '2px',  tx: '-100%',ty: '-50%' },
          { top: '100%',left:'50%', w: '2px',  h: '10px', tx: '-50%', ty: '-100%' },
          { top: '50%', left: 0,    w: '10px', h: '2px',  tx: '0',    ty: '-50%' },
        ].map((t, i) => (
          <div key={i} style={{
            position: 'absolute',
            top: t.top, left: t.left,
            width: t.w, height: t.h,
            background: `${P3R.cyan}30`,
            transform: `translate(${t.tx}, ${t.ty})`,
          }} />
        ))}
      </div>

      {/* ── Círculo interior punteado ── */}
      <div style={{
        position: 'absolute',
        width: 'clamp(240px, 32vw, 430px)',
        height: 'clamp(240px, 32vw, 430px)',
        borderRadius: '50%',
        border: `1px dashed ${P3R.cyan}08`,
        right: '-4vw', top: '50%',
        transform: 'translateY(-50%)',
        animation: 'slowRotate 55s linear infinite reverse',
        pointerEvents: 'none', zIndex: 0,
      }} />

      {/* ── "462" ghost ── */}
      <div ref={ghostRef} style={{
        position: 'absolute',
        right: '-3vw', top: '50%',
        transform: 'translateY(-52%)',
        fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
        fontSize: 'clamp(9rem, 26vw, 21rem)',
        fontWeight: 900,
        letterSpacing: '-0.02em', lineHeight: 1,
        color: 'transparent',
        WebkitTextStroke: `1px ${P3R.cyan}1a`,
        userSelect: 'none', pointerEvents: 'none',
        zIndex: 1, opacity: 0,
      }}>
        462
      </div>

      {/* ── Slash diagonal 1 ── */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: '65vw', height: '100vh',
        pointerEvents: 'none', zIndex: 1,
      }}>
        <svg width="100%" height="100%" viewBox="0 0 650 800" preserveAspectRatio="none" style={{ display: 'block' }}>
          <line x1="650" y1="0" x2="30" y2="800" stroke={`${P3R.cyan}1a`} strokeWidth="1" />
          <line x1="610" y1="0" x2="0"  y2="740" stroke={`${P3R.cyan}0d`} strokeWidth="0.5" />
        </svg>
      </div>

      {/* ── Slash diagonal 2 ── */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0,
        width: '55vw', height: '65vh',
        pointerEvents: 'none', zIndex: 1,
      }}>
        <svg width="100%" height="100%" viewBox="0 0 550 520" preserveAspectRatio="none" style={{ display: 'block' }}>
          <line x1="0" y1="520" x2="520" y2="0" stroke={`${P3R.smtvGold}1a`} strokeWidth="1" />
        </svg>
      </div>

      {/* ── Partículas doradas ── */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2 }}>
        {GOLD_PARTICLES.map((p, i) => (
          <div key={i} style={{
            position: 'absolute', top: p.top, left: p.left,
            width: `${p.size}px`, height: `${p.size}px`,
            borderRadius: '50%',
            background: P3R.smtvGold,
            boxShadow: `0 0 ${p.size * 3}px ${P3R.smtvGold}`,
            animation: `goldFloat ${p.dur}s ${p.delay}s ease-in-out infinite`,
          }} />
        ))}
      </div>

      {/* ── Contenido principal ── */}
      <div style={{
        position: 'relative', zIndex: 3,
        paddingLeft: 'clamp(1.5rem, 5vw, 5rem)',
        paddingTop: '7rem',
        paddingBottom: '6rem',
        width: '100%',
      }}>

        <p ref={labelRef} style={{
          fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
          fontSize: '0.72rem', fontWeight: 600,
          color: P3R.cyanDim, letterSpacing: '0.65em', textTransform: 'uppercase',
          marginBottom: '1.8rem',
          opacity: 0,
        }}>
          — PORTFOLIO —
        </p>

        <h1
          ref={nameRef}
          aria-label={nameStr}
          style={{
            fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
            fontSize: 'clamp(3rem, 9.5vw, 9rem)',
            fontWeight: 900,
            letterSpacing: '0.05em',
            lineHeight: 0.9,
            margin: 0,
            whiteSpace: 'nowrap',
          }}
        >
          {nameParts.map((part, partIdx) => {
            const isNum = /^\d+$/.test(part);
            return part.split('').map((char, charIdx) => (
              <span
                key={`${partIdx}-${charIdx}`}
                className="name-char"
                style={{
                  display: 'inline-block',
                  color: isNum ? P3R.cyan : P3R.white,
                  textShadow: isNum ? `0 0 50px ${P3R.cyan}55` : `0 0 50px ${P3R.white}18`,
                  opacity: 0,
                }}
              >
                {char}
              </span>
            ));
          })}
        </h1>

        <div ref={dividerRef} style={{
          width: 'clamp(80px, 14vw, 180px)', height: '2px',
          background: `linear-gradient(90deg, ${P3R.cyan}, ${P3R.cyan}44, transparent)`,
          margin: '2.2rem 0 2rem',
          transformOrigin: 'left center',
          transform: 'scaleX(0)',
        }} />

        <p ref={taglineRef} style={{
          fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
          fontSize: 'clamp(0.85rem, 1.4vw, 1rem)',
          fontWeight: 400,
          color: P3R.textDim,
          maxWidth: 'clamp(240px, 32vw, 420px)',
          lineHeight: 1.8, letterSpacing: '0.04em',
          marginBottom: '2.8rem',
          opacity: 0,
        }}>
          {profile?.tagline || ''}
        </p>

        <a
          ref={ctaRef}
          href="#projects"
          style={{
            display: 'inline-block',
            fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
            fontSize: '0.72rem', fontWeight: 700,
            color: P3R.deepBlue,
            background: `linear-gradient(135deg, ${P3R.smtvGold}, #b8862c)`,
            padding: '0.9rem 2.8rem',
            clipPath: 'polygon(15px 0, 100% 0, calc(100% - 15px) 100%, 0 100%)',
            letterSpacing: '0.2em', textDecoration: 'none', textTransform: 'uppercase',
            boxShadow: `0 0 28px ${P3R.smtvGold}44`,
            opacity: 0,
          }}
        >
          VER PROYECTOS
        </a>
      </div>

      {/* ── Indicador de scroll ── */}
      <div style={{
        position: 'absolute', bottom: '2rem',
        left: 'clamp(1.5rem, 5vw, 5rem)',
        animation: 'float 2.5s ease-in-out infinite',
        opacity: 0.35,
        display: 'flex', alignItems: 'center', gap: '0.6rem',
      }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={P3R.cyanDim} strokeWidth="2">
          <polyline points="6 9 12 15 18 9" />
        </svg>
        <span style={{
          fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
          fontSize: '0.55rem', letterSpacing: '0.4em',
          color: P3R.cyanDim,
        }}>
          SCROLL
        </span>
      </div>
    </section>
  );
}
