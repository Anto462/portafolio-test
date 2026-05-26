'use client';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { P3R } from '@/lib/p3r';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const DATA_ROWS = [
  { label: 'Lvl',   value: '24' },
  { label: 'CLASE',    value: 'FULL-STACK DEV' },
  { label: 'ESTADO',   value: 'DISPONIBLE' },
];

export default function AboutSection({ profile }) {
  const sectionRef  = useRef(null);
  const portraitRef = useRef(null);
  const dividerRef  = useRef(null);

  useGSAP(() => {
    const trigger = {
      trigger: sectionRef.current,
      start: 'top 78%',
      once: true,
    };

    // Portrait — desliza desde la izquierda
    gsap.fromTo(portraitRef.current,
      { opacity: 0, x: -28 },
      { opacity: 1, x: 0, duration: 0.7, ease: 'power4.out', scrollTrigger: trigger }
    );

    // Elementos de contenido — stagger vertical
    const items = sectionRef.current.querySelectorAll('.about-reveal');
    gsap.fromTo(items,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power4.out',
        scrollTrigger: { ...trigger, start: 'top 80%' } }
    );

    // Divisor — se dibuja de izquierda a derecha
    if (dividerRef.current) {
      gsap.fromTo(dividerRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.45, ease: 'power4.out',
          transformOrigin: 'left center',
          scrollTrigger: { ...trigger, start: 'top 80%' } }
      );
    }
  }, { scope: sectionRef });

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{ padding: '4rem 2rem', maxWidth: '980px', margin: '0 auto', position: 'relative', zIndex: 2 }}
    >
      {/* ── HUD header ── */}
      <div style={{ position: 'relative', marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '3px', height: '2.8rem', flexShrink: 0,
            background: `linear-gradient(180deg, ${P3R.cyan}, ${P3R.cyan}44)`,
            boxShadow: `0 0 10px ${P3R.cyan}88`,
          }} />
          <div>
            <p style={{
              fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
              fontSize: '0.58rem', fontWeight: 700,
              color: P3R.cyanDim, letterSpacing: '0.55em',
              textTransform: 'uppercase', margin: '0 0 0.2rem',
            }}>
              NAVIGATOR · PROFILE
            </p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem' }}>
              <span style={{
                fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
                fontSize: '1.7rem', fontWeight: 900,
                color: P3R.white, letterSpacing: '0.1em',
                textShadow: `0 0 30px ${P3R.cyan}33`,
              }}>
                SOBRE MÍ
              </span>
              <span style={{
                fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
                fontSize: '0.85rem', color: P3R.textDim, letterSpacing: '0.25em',
                textTransform: 'uppercase',
              }}>
                About Me
              </span>
            </div>
          </div>
          <span style={{
            marginLeft: 'auto', alignSelf: 'flex-start',
            fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
            fontSize: '0.58rem', color: `${P3R.cyan}55`, letterSpacing: '0.3em',
          }}>
            01
          </span>
        </div>
        <div style={{
          position: 'absolute', bottom: '-0.8rem', left: 0, right: 0, height: '1px',
          background: `linear-gradient(90deg, ${P3R.cyan}99, ${P3R.cyan}22, transparent)`,
        }} />
      </div>

      {/* ── Main grid ── */}
      <div className="about-grid">

        {/* LEFT — portrait */}
        <div
          ref={portraitRef}
          style={{ position: 'relative', opacity: 0 }}
        >
          <div style={{
            position: 'relative',
            width: '100%',
            paddingTop: '130%',
            clipPath: 'polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)',
            overflow: 'hidden',
            background: `linear-gradient(160deg, ${P3R.surfaceBlue}, ${P3R.midBlue})`,
          }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.avatar}
              alt={profile.name}
              style={{
                position: 'absolute', inset: 0,
                width: '100%', height: '100%',
                objectFit: 'cover', objectPosition: 'top center',
              }}
            />

            <div style={{
              position: 'absolute', inset: 0,
              background: `linear-gradient(160deg, ${P3R.cyan}11, ${P3R.deepBlue}44)`,
              mixBlendMode: 'multiply',
            }} />

            <div style={{
              position: 'absolute', inset: 0,
              background: `linear-gradient(0deg, ${P3R.deepBlue}ee 0%, transparent 45%)`,
            }} />

            <div style={{
              position: 'absolute', inset: 0, pointerEvents: 'none',
              background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)',
            }} />

            <div style={{
              position: 'absolute',
              top: 0, right: '20%',
              width: '1px', height: '60%',
              background: `linear-gradient(180deg, ${P3R.cyan}44, transparent)`,
              transform: 'rotate(15deg)',
              transformOrigin: 'top',
              pointerEvents: 'none',
            }} />

            <div style={{ position: 'absolute', top: 0, left: 0, width: '24px', height: '2px', background: P3R.cyan, boxShadow: `0 0 8px ${P3R.cyan}` }} />
            <div style={{ position: 'absolute', top: 0, left: 0, width: '2px', height: '24px', background: P3R.cyan, boxShadow: `0 0 8px ${P3R.cyan}` }} />
            <div style={{ position: 'absolute', bottom: '20px', right: 0, width: '24px', height: '2px', background: `${P3R.cyan}66` }} />
            <div style={{ position: 'absolute', bottom: '20px', right: 0, width: '2px', height: '24px', background: `${P3R.cyan}66` }} />

            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              padding: '1.2rem 1rem 1rem',
              zIndex: 2,
            }}>
              <p style={{
                fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
                fontSize: '0.52rem', color: P3R.cyanDim,
                letterSpacing: '0.45em', margin: '0 0 0.2rem',
              }}>
                NAVIGATOR
              </p>
              <p style={{
                fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
                fontSize: '1rem', fontWeight: 700,
                color: P3R.white, letterSpacing: '0.1em', margin: 0,
              }}>
                ANTO<span style={{ color: P3R.cyan }}>462</span>
              </p>
            </div>
          </div>

          {/* Arcana badge */}
          <div style={{
            marginTop: '0.8rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem',
            padding: '0.5rem',
            border: `1px solid ${P3R.cyan}22`,
            clipPath: 'polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)',
          }}>
            <div style={{ width: '6px', height: '6px', background: P3R.cyan, transform: 'rotate(45deg)', boxShadow: `0 0 6px ${P3R.cyan}`, animation: 'glowPulse 2s ease-in-out infinite' }} />
            <span style={{
              fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
              fontSize: '0.55rem', color: P3R.cyanDim, letterSpacing: '0.35em',
            }}>
              A HUMAN
            </span>
          </div>
        </div>

        {/* RIGHT — character data */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1.8rem' }}>

          {/* Bio quote */}
          <div className="about-reveal" style={{ opacity: 0 }}>
            <p style={{
              fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
              fontSize: 'clamp(1rem, 2.2vw, 1.25rem)',
              fontWeight: 400, color: P3R.textDim,
              lineHeight: 1.85, letterSpacing: '0.03em',
            }}>
              <span style={{ color: P3R.cyan, fontWeight: 700, fontSize: '1.4em', lineHeight: 0.5 }}>「</span>
              {profile.bio}
              <span style={{ color: P3R.cyan, fontWeight: 700, fontSize: '1.4em', lineHeight: 0.5 }}>」</span>
            </p>
            {profile.bioAuthor && (
              <p style={{
                fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
                fontSize: '0.82rem', color: P3R.cyanDim,
                marginTop: '0.9rem', letterSpacing: '0.14em',
              }}>
                — {profile.bioAuthor}
              </p>
            )}
          </div>

          {/* Divider */}
          <div
            ref={dividerRef}
            style={{
              height: '1px',
              background: `linear-gradient(90deg, ${P3R.cyan}88, ${P3R.cyan}22, transparent)`,
              transformOrigin: 'left center',
              transform: 'scaleX(0)',
            }}
          />

          {/* Data rows */}
          <div className="about-reveal" style={{ opacity: 0 }}>
            {DATA_ROWS.map(({ label, value }) => (
              <div key={label} style={{
                display: 'flex', alignItems: 'center',
                padding: '0.55rem 0',
                borderBottom: `1px solid ${P3R.cyan}15`,
              }}>
                <span style={{
                  fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
                  fontSize: '0.58rem', color: P3R.cyanDim,
                  letterSpacing: '0.3em', width: '110px', flexShrink: 0,
                }}>
                  {label}
                </span>
                <div style={{
                  flex: 1, height: '1px',
                  background: `${P3R.cyan}18`, margin: '0 1rem',
                }} />
                <span style={{
                  fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
                  fontSize: '0.85rem', fontWeight: 700,
                  color: value === 'DISPONIBLE' ? P3R.ddsGreen : P3R.white,
                  letterSpacing: '0.08em',
                  textShadow: value === 'DISPONIBLE' ? `0 0 12px ${P3R.ddsGreen}66` : 'none',
                }}>
                  {value}
                </span>
              </div>
            ))}
          </div>

          {/* Social links */}
          <div className="about-reveal" style={{ opacity: 0, display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {[
              { label: 'EMAIL',    href: `mailto:${profile.socialLinks.email}` },
              { label: 'GITHUB',   href: profile.socialLinks.github },
              { label: 'LINKEDIN', href: profile.socialLinks.linkedin },
            ].map(({ label, href }) => (
              <SocialLink key={label} label={label} href={href} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialLink({ label, href }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={href}
      target={href.startsWith('mailto') ? undefined : '_blank'}
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
        fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
        fontSize: '0.62rem', fontWeight: 700,
        color: hovered ? P3R.deepBlue : P3R.cyan,
        background: hovered
          ? `linear-gradient(135deg, ${P3R.cyan}, ${P3R.cyanDim})`
          : 'transparent',
        border: `1px solid ${hovered ? 'transparent' : P3R.cyan + '55'}`,
        padding: '0.5rem 1.1rem',
        clipPath: 'polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)',
        letterSpacing: '0.15em', textDecoration: 'none',
        transition: 'all 0.2s ease',
      }}
    >
      {label}
    </a>
  );
}
