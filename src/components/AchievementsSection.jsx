'use client';
import { useState, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { P3R } from '@/lib/p3r';
import Icon from './Icon';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function AchievementsSection({ certificates, objectives }) {
  const sectionRef = useRef(null);

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        const entries = Array.from(sectionRef.current.querySelectorAll('.ach-entry'));
        const flashes = Array.from(sectionRef.current.querySelectorAll('.ach-flash'));

        // Entrada escalonada con scale pop — sensación de unlock
        gsap.fromTo(entries,
          { opacity: 0, y: 18, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.48, stagger: 0.09, ease: 'power4.out' }
        );

        // Flash dorado simultáneo al unlock
        gsap.fromTo(flashes,
          { opacity: 0 },
          { opacity: 0.65, duration: 0.18, stagger: 0.09, ease: 'none',
            onComplete: () => gsap.to(flashes, { opacity: 0, duration: 0.28, stagger: 0.09, ease: 'power2.out' }) }
        );
      },
    });
  }, { scope: sectionRef });

  return (
    <section
      id="certs"
      ref={sectionRef}
      style={{ padding: '4rem 2rem', maxWidth: '980px', margin: '0 auto', position: 'relative', zIndex: 2 }}
    >
      {/* ── HUD header ── */}
      <div style={{ position: 'relative', marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '3px', height: '2.8rem', flexShrink: 0,
            background: `linear-gradient(180deg, ${P3R.smtvGold}, ${P3R.smtvGold}44)`,
            boxShadow: `0 0 10px ${P3R.smtvGold}88`,
          }} />
          <div>
            <p style={{
              fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
              fontSize: '0.58rem', fontWeight: 700,
              color: P3R.smtvGold, letterSpacing: '0.55em',
              textTransform: 'uppercase', margin: '0 0 0.2rem',
            }}>
              COMPENDIUM · RECORDS
            </p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem' }}>
              <span style={{
                fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
                fontSize: '1.7rem', fontWeight: 900,
                color: P3R.white, letterSpacing: '0.1em',
                textShadow: `0 0 30px ${P3R.smtvGold}33`,
              }}>
                LOGROS
              </span>
              <span style={{
                fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
                fontSize: '0.85rem', color: P3R.textDim, letterSpacing: '0.25em',
                textTransform: 'uppercase',
              }}>
                Achievements & Goals
              </span>
            </div>
          </div>
          <span style={{
            marginLeft: 'auto', alignSelf: 'flex-start',
            fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
            fontSize: '0.58rem', color: `${P3R.smtvGold}55`, letterSpacing: '0.3em',
          }}>
            03
          </span>
        </div>
        <div style={{
          position: 'absolute', bottom: '-0.8rem', left: 0, right: 0, height: '1px',
          background: `linear-gradient(90deg, ${P3R.smtvGold}99, ${P3R.smtvGold}22, transparent)`,
        }} />
      </div>

      {/* ── Two-column grid ── */}
      <div className="certs-grid">

        <Column label="OBTAINED" labelColor={P3R.smtvGold} count={certificates.length}>
          {certificates.map((cert, i) => (
            <AchievementEntry
              key={i}
              id={i + 1}
              title={cert.title}
              subtitle={cert.subtitle}
              icon={cert.icon}
              meta={cert.date}
              progress={100}
              statusLabel="OBTAINED"
              accentColor={P3R.smtvGold}
              verifyUrl={cert.verifyUrl}
            />
          ))}
        </Column>

        <Column label="TARGETS" labelColor={P3R.ddsOrange} count={objectives.length}>
          {objectives.map((obj, i) => (
            <AchievementEntry
              key={i}
              id={i + 1}
              title={obj.title}
              subtitle={obj.subtitle}
              icon={obj.icon}
              meta={obj.status === 'in-progress' ? 'EN PROGRESO' : 'PLANIFICADO'}
              progress={obj.status === 'in-progress' ? 40 : 0}
              statusLabel={obj.status === 'in-progress' ? 'IN PROGRESS' : 'PLANNED'}
              accentColor={obj.status === 'in-progress' ? P3R.ddsOrange : P3R.red}
            />
          ))}
        </Column>
      </div>
    </section>
  );
}

function Column({ label, labelColor, count, children }) {
  return (
    <div>
      <div style={{
        display: 'flex', alignItems: 'center', gap: '0.75rem',
        marginBottom: '1rem', paddingBottom: '0.6rem',
        borderBottom: `1px solid ${labelColor}33`,
      }}>
        <div style={{ width: '6px', height: '6px', background: labelColor, transform: 'rotate(45deg)', boxShadow: `0 0 6px ${labelColor}` }} />
        <span style={{
          fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
          fontSize: '0.62rem', fontWeight: 700,
          color: labelColor, letterSpacing: '0.4em',
        }}>
          {label}
        </span>
        <span style={{
          marginLeft: 'auto',
          fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
          fontSize: '0.55rem', color: `${labelColor}77`, letterSpacing: '0.2em',
        }}>
          {String(count).padStart(2, '0')}
        </span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {children}
      </div>
    </div>
  );
}

function AchievementEntry({ id, title, subtitle, icon, meta, progress, statusLabel, accentColor, verifyUrl }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="ach-entry"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => verifyUrl && window.open(verifyUrl, '_blank')}
      style={{
        position: 'relative',
        background: hovered
          ? `linear-gradient(135deg, ${P3R.surfaceBlue}, ${accentColor}0d)`
          : P3R.midBlue,
        border: `1px solid ${hovered ? accentColor + '44' : accentColor + '18'}`,
        clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)',
        padding: '1rem 1.1rem 0.9rem',
        cursor: verifyUrl ? 'pointer' : 'default',
        transition: 'background 0.25s ease, border-color 0.25s ease',
        opacity: 0,
        overflow: 'hidden',
      }}
    >
      {/* Flash overlay */}
      <div
        className="ach-flash"
        style={{
          position: 'absolute', inset: 0,
          background: `linear-gradient(135deg, ${accentColor}44, transparent 70%)`,
          pointerEvents: 'none', zIndex: 2,
          opacity: 0,
        }}
      />

      {/* Left accent line */}
      <div style={{
        position: 'absolute', left: 0, top: '15%',
        width: '2px', height: hovered ? '70%' : '0%',
        background: accentColor,
        boxShadow: `0 0 6px ${accentColor}`,
        transition: 'height 0.3s ease',
      }} />

      {/* Top row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.55rem' }}>
        <span style={{
          fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
          fontSize: '0.52rem', color: `${accentColor}77`, letterSpacing: '0.2em',
          flexShrink: 0,
        }}>
          #{String(id).padStart(3, '0')}
        </span>

        <div style={{ width: '1px', flex: 1, height: '1px', background: `${accentColor}22` }} />

        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          width: '28px', height: '28px', flexShrink: 0,
          border: `1px solid ${accentColor}44`,
          clipPath: 'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)',
          background: `${accentColor}11`,
        }}>
          <Icon name={icon} size={14} color={accentColor} />
        </div>

        <span style={{
          fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
          fontSize: '0.5rem', fontWeight: 700,
          color: accentColor, letterSpacing: '0.15em',
          border: `1px solid ${accentColor}44`,
          padding: '0.12rem 0.4rem',
          clipPath: 'polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%)',
          flexShrink: 0,
        }}>
          {statusLabel}
        </span>
      </div>

      {/* Title */}
      <div style={{
        fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
        fontSize: '0.9rem', fontWeight: 700,
        color: hovered ? accentColor : P3R.white,
        letterSpacing: '0.06em',
        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        transition: 'color 0.25s ease',
        marginBottom: '0.15rem',
      }}>
        {title}
      </div>

      {/* Subtitle + meta */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: '0.7rem',
      }}>
        <span style={{
          fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
          fontSize: '0.7rem', color: P3R.textDim, letterSpacing: '0.08em',
          textTransform: 'uppercase',
        }}>
          {subtitle}
        </span>
        {meta && (
          <span style={{
            fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
            fontSize: '0.52rem', color: `${accentColor}88`, letterSpacing: '0.1em',
            flexShrink: 0, marginLeft: '0.5rem',
          }}>
            {meta}
          </span>
        )}
      </div>

      {/* Progress bar */}
      <div style={{
        height: '3px', width: '100%',
        background: `${P3R.deepBlue}cc`,
        clipPath: 'polygon(3px 0, 100% 0, calc(100% - 3px) 100%, 0 100%)',
        overflow: 'hidden',
      }}>
        <div style={{
          width: `${progress}%`, height: '100%',
          background: progress === 100
            ? `linear-gradient(90deg, ${accentColor}, ${accentColor}99)`
            : `linear-gradient(90deg, ${accentColor}cc, ${accentColor}55)`,
          boxShadow: progress > 0 ? `0 0 6px ${accentColor}66` : 'none',
          transition: 'width 0.8s ease 0.2s',
        }} />
      </div>
    </div>
  );
}
