'use client';
import { useState, useRef, useCallback } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import TransitionLink from './TransitionLink';
import { P3R } from '@/lib/p3r';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

export default function ProjectsSection({ projects }) {
  const [activeIdx, setActiveIdx]       = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [visible, setVisible]           = useState(false);
  const sectionRef = useRef(null);

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 82%',
      once: true,
      onEnter: () => setVisible(true),
    });
  }, { scope: sectionRef });

  const selectProject = useCallback((idx) => {
    if (idx === activeIdx || transitioning) return;
    setTransitioning(true);
    setTimeout(() => {
      setActiveIdx(idx);
      setTransitioning(false);
    }, 180);
  }, [activeIdx, transitioning]);

  const active = projects[activeIdx];

  return (
    <section
      id="projects"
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
              SOCIAL LINK · FEATURED
            </p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem' }}>
              <span style={{
                fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
                fontSize: '1.7rem', fontWeight: 900,
                color: P3R.white, letterSpacing: '0.1em',
                textShadow: `0 0 30px ${P3R.smtvGold}33`,
              }}>
                PROYECTOS
              </span>
              <span style={{
                fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
                fontSize: '0.85rem', color: P3R.textDim, letterSpacing: '0.25em',
                textTransform: 'uppercase',
              }}>
                Featured Work
              </span>
            </div>
          </div>
          <span style={{
            marginLeft: 'auto', alignSelf: 'flex-start',
            fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
            fontSize: '0.58rem', color: `${P3R.smtvGold}55`, letterSpacing: '0.3em',
          }}>
            04
          </span>
        </div>
        <div style={{
          position: 'absolute', bottom: '-0.8rem', left: 0, right: 0, height: '1px',
          background: `linear-gradient(90deg, ${P3R.smtvGold}88, ${P3R.smtvGold}22, transparent)`,
        }} />
      </div>

      {/* ── Main grid ── */}
      <div className="projects-grid">

        {/* LEFT — Social Link list */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {projects.map((p, i) => (
            <ProjectListEntry
              key={p.id}
              project={p}
              index={i}
              isActive={i === activeIdx}
              visible={visible}
              onClick={() => selectProject(i)}
            />
          ))}

          {/* Total count */}
          <div style={{
            marginTop: '1.5rem', paddingLeft: '1rem',
            fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
            fontSize: '0.55rem', color: `${P3R.cyanDim}66`, letterSpacing: '0.3em',
          }}>
            {String(projects.length).padStart(2, '0')} PROYECTOS
          </div>
        </div>

        {/* RIGHT — Active project panel */}
        <ProjectPanel
          project={active}
          romanNumeral={ROMAN[activeIdx]}
          transitioning={transitioning}
        />
      </div>
    </section>
  );
}

/* ── Project list entry ── */
function ProjectListEntry({ project, index, isActive, visible, onClick }) {
  const [hovered, setHovered] = useState(false);
  const lit = isActive || hovered;

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: '1rem',
        width: '100%', textAlign: 'left', cursor: 'pointer',
        border: 'none', outline: 'none',
        padding: '0.9rem 1rem',
        borderLeft: `2px solid ${isActive ? P3R.smtvGold : P3R.cyan + '22'}`,
        background: isActive
          ? `linear-gradient(90deg, ${P3R.smtvGold}0d, transparent)`
          : hovered ? `${P3R.cyan}07` : 'transparent',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateX(0)' : 'translateX(-24px)',
        transition: `opacity 0.5s ease ${index * 0.1}s, transform 0.5s cubic-bezier(0.16,1,0.3,1) ${index * 0.1}s, background 0.2s ease, border-color 0.2s ease`,
      }}
    >
      {/* Roman numeral */}
      <span style={{
        fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
        fontSize: '1rem', fontWeight: 900, letterSpacing: '0.05em',
        color: isActive ? P3R.smtvGold : hovered ? P3R.cyan : P3R.cyanDim,
        minWidth: '2.2rem',
        transition: 'color 0.2s ease',
      }}>
        {ROMAN[index]}
      </span>

      <div style={{ flex: 1, overflow: 'hidden' }}>
        <div style={{
          fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
          fontSize: '0.78rem', fontWeight: 700,
          color: lit ? P3R.white : P3R.textDim,
          letterSpacing: '0.06em',
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          transition: 'color 0.2s ease',
        }}>
          {project.title}
        </div>
        <div style={{
          fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
          fontSize: '0.7rem', color: P3R.cyanDim, letterSpacing: '0.1em',
          marginTop: '0.1rem',
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>
          {project.subtitle}
        </div>
      </div>

      {/* Active dot */}
      <div style={{
        width: '6px', height: '6px', borderRadius: '50%', flexShrink: 0,
        background: isActive ? P3R.smtvGold : 'transparent',
        border: `1px solid ${isActive ? P3R.smtvGold : P3R.cyanDim + '44'}`,
        boxShadow: isActive ? `0 0 8px ${P3R.smtvGold}` : 'none',
        transition: 'all 0.2s ease',
      }} />
    </button>
  );
}

/* ── Active project panel ── */
function ProjectPanel({ project, romanNumeral, transitioning }) {
  const thumbnail = project.images?.[0] || '';
  const isCompleted = project.status === 'Completado';

  return (
    <div style={{
      position: 'relative',
      clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 32px), calc(100% - 32px) 100%, 0 100%)',
      overflow: 'hidden',
      minHeight: '400px',
      opacity: transitioning ? 0 : 1,
      transition: 'opacity 0.18s ease',
      background: P3R.surfaceBlue,
    }}>
      {/* Background image */}
      {thumbnail && (
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url('${thumbnail}')`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          filter: 'brightness(0.35) saturate(0.6)',
        }} />
      )}

      {/* Gradient overlays */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `linear-gradient(120deg, ${P3R.deepBlue}e0 0%, ${P3R.deepBlue}55 55%, transparent 100%)`,
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: `linear-gradient(0deg, ${P3R.deepBlue}f0 0%, transparent 55%)`,
      }} />

      {/* Roman numeral ghost */}
      <div style={{
        position: 'absolute',
        top: '-1rem', right: '0.5rem',
        fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
        fontSize: 'clamp(5rem, 14vw, 11rem)', fontWeight: 900, lineHeight: 1,
        color: 'transparent',
        WebkitTextStroke: `1px ${P3R.smtvGold}28`,
        userSelect: 'none', pointerEvents: 'none',
        letterSpacing: '0.05em',
      }}>
        {romanNumeral}
      </div>

      {/* Scanlines */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)',
        zIndex: 3,
      }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 4, padding: '2rem 2rem 2.5rem', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>

        {/* Top meta — status + year */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.8rem' }}>
          <span style={{
            fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
            fontSize: '0.58rem', fontWeight: 700,
            color: isCompleted ? P3R.smtvGold : P3R.ddsOrange,
            border: `1px solid ${isCompleted ? P3R.smtvGold + '66' : P3R.ddsOrange + '66'}`,
            padding: '0.2rem 0.7rem',
            clipPath: 'polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%)',
            letterSpacing: '0.15em',
          }}>
            {project.status}
          </span>
          <span style={{
            fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
            fontSize: '0.75rem', color: P3R.cyanDim, letterSpacing: '0.2em',
          }}>
            {project.year}
          </span>
        </div>

        {/* Title */}
        <h3 style={{
          fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
          fontSize: 'clamp(1.1rem, 3vw, 1.7rem)', fontWeight: 900,
          color: P3R.white, letterSpacing: '0.08em',
          margin: '0 0 0.3rem',
          textShadow: `0 0 40px ${P3R.cyan}44`,
        }}>
          {project.title}
        </h3>

        {/* Subtitle */}
        <p style={{
          fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
          fontSize: '0.85rem', color: P3R.cyanDim,
          letterSpacing: '0.15em', textTransform: 'uppercase',
          margin: '0 0 1rem',
        }}>
          {project.subtitle}
        </p>

        {/* Description — clamped */}
        <p style={{
          fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
          fontSize: '0.88rem', color: P3R.textDim, lineHeight: 1.65,
          maxWidth: '480px', margin: '0 0 1.2rem',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {project.description}
        </p>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
          {project.tags.slice(0, 5).map((tag) => (
            <span key={tag} style={{
              fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
              fontSize: '0.65rem', fontWeight: 600,
              color: P3R.cyanDim,
              border: `1px solid ${P3R.cyan}33`,
              padding: '0.15rem 0.6rem',
              letterSpacing: '0.08em', textTransform: 'uppercase',
            }}>
              {tag}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div>
          <TransitionLink
            href={`/proyecto/${project.id}`}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
              fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
              fontSize: '0.7rem', fontWeight: 700,
              color: P3R.deepBlue,
              background: `linear-gradient(135deg, ${P3R.smtvGold}, #b8862c)`,
              padding: '0.8rem 2rem',
              clipPath: 'polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%)',
              letterSpacing: '0.18em', textDecoration: 'none', textTransform: 'uppercase',
              boxShadow: `0 0 20px ${P3R.smtvGold}44`,
            }}
          >
            VER PROYECTO
            <span style={{ fontSize: '0.8rem' }}>→</span>
          </TransitionLink>
        </div>
      </div>
    </div>
  );
}
