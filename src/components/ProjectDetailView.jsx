'use client';
import { useState, useEffect } from 'react';
import TransitionLink from './TransitionLink';
import { P3R } from '@/lib/p3r';
import Bubbles from './Bubbles';
import P3RCarousel from './P3RCarousel';
import FeatureItem from './FeatureItem';
import TechTag from './TechTag';

export default function ProjectDetailView({ project, allProjects }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject  = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject  = allProjects[(currentIndex + 1) % allProjects.length];

  const isCompleted  = project.status === 'Completado';
  const statusColor  = isCompleted ? P3R.smtvGold : P3R.ddsOrange;

  return (
    <div style={{
      minHeight: '100vh',
      background: P3R.deepBlue, color: P3R.white,
      fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
      overflowX: 'hidden', position: 'relative',
    }}>
      <Bubbles count={15} />

      {/* Scanline global */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0,
        height: '2px',
        background: `linear-gradient(90deg, transparent, ${P3R.cyan}22, transparent)`,
        animation: 'scanline 8s linear infinite',
        zIndex: 100, pointerEvents: 'none',
      }} />

      {/* ---- NAV DETALLE ---- */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        padding: '0 2rem', height: '56px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: `${P3R.deepBlue}ee`,
        backdropFilter: 'blur(20px)',
        borderBottom: `1px solid ${P3R.cyan}18`,
      }}>
        {/* Botón volver */}
        <TransitionLink href="/" style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
          fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
          fontSize: '0.8rem', fontWeight: 600,
          color: P3R.textDim, letterSpacing: '0.12em', textTransform: 'uppercase',
          padding: '0.4rem 1rem 0.4rem 0.7rem',
          textDecoration: 'none',
          border: `1px solid ${P3R.cyan}33`,
          clipPath: 'polygon(12px 0, 100% 0, calc(100% - 4px) 100%, 0 100%)',
          transition: 'all 0.3s ease',
        }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = P3R.cyan; e.currentTarget.style.color = P3R.cyan; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = `${P3R.cyan}33`; e.currentTarget.style.color = P3R.textDim; }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <polyline points="8 1 3 6 8 11" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          VOLVER
        </TransitionLink>

        {/* Indicador de posición */}
        <div style={{
          fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
          fontSize: '0.7rem', fontWeight: 600,
          color: P3R.cyanDim, letterSpacing: '0.2em', textTransform: 'uppercase',
        }}>
          PROYECTO {String(currentIndex + 1).padStart(2, '0')} / {String(allProjects.length).padStart(2, '0')}
        </div>

        {/* Controles prev/next */}
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <NavArrow href={`/proyecto/${prevProject.id}`} dir="prev" />
          <NavArrow href={`/proyecto/${nextProject.id}`} dir="next" />
        </div>
      </nav>

      {/* ---- CONTENIDO ---- */}
      <div style={{
        opacity: loaded ? 1 : 0,
        transform: loaded ? 'translateY(0)' : 'translateY(10px)',
        transition: 'all 0.4s ease',
        paddingTop: '56px',
      }}>
        {/* Carrusel */}
        <P3RCarousel images={project.images} />

        {/* Info del proyecto */}
        <div style={{
          position: 'relative', zIndex: 2,
          maxWidth: '960px', margin: '0 auto', padding: '3rem 2rem 4rem',
        }}>
          {/* Patrón de fondo */}
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            backgroundImage: `radial-gradient(${P3R.cyan}08 1px, transparent 1px)`,
            backgroundSize: '25px 25px',
          }} />

          {/* Header del proyecto */}
          <div style={{
            position: 'relative', marginBottom: '3rem',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
          }}>
            {/* Número grande decorativo */}
            <span style={{
              position: 'absolute', top: '-1.5rem', left: '-0.5rem',
              fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
              fontSize: '6rem', fontWeight: 900,
              color: 'transparent',
              WebkitTextStroke: `1px ${P3R.cyan}15`,
              lineHeight: 1, userSelect: 'none', pointerEvents: 'none',
            }}>
              {String(currentIndex + 1).padStart(2, '0')}
            </span>

            <p style={{
              fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
              fontSize: '0.8rem', fontWeight: 600,
              color: P3R.cyanDim, letterSpacing: '0.35em', textTransform: 'uppercase',
              marginBottom: '0.5rem', position: 'relative',
            }}>
              {project.subtitle}
            </p>

            <h1 style={{
              fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
              fontSize: 'clamp(1.8rem, 5vw, 3rem)', fontWeight: 800,
              color: P3R.white, letterSpacing: '0.06em', lineHeight: 1.1,
              margin: '0 0 1rem',
              textShadow: `0 0 30px ${P3R.cyan}22`,
              position: 'relative',
            }}>
              {project.title}
            </h1>

            <div style={{
              width: '80px', height: '2px',
              background: `linear-gradient(90deg, ${P3R.cyan}, transparent)`,
              marginBottom: '1rem',
            }} />

            {/* Metadata: año y status */}
            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
              <MetaItem label={project.year} />
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{
                  width: '6px', height: '6px',
                  background: statusColor,
                  transform: 'rotate(45deg)',
                  boxShadow: `0 0 8px ${statusColor}88`,
                }} />
                <span style={{
                  fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
                  fontSize: '0.8rem', color: statusColor, letterSpacing: '0.1em',
                }}>
                  {project.status}
                </span>
              </div>
            </div>
          </div>

          {/* Grid descripción + features */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2.5rem', position: 'relative',
          }}>
            {/* Columna izquierda */}
            <div>
              {/* Panel descripción */}
              <Panel delay={0.3} loaded={loaded} clipVariant="left">
                <PanelHeading>◈ Descripción</PanelHeading>
                <p style={{
                  fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
                  fontSize: '0.95rem', color: P3R.textDim,
                  lineHeight: 1.8, letterSpacing: '0.02em',
                }}>
                  {project.description}
                </p>
              </Panel>

              {/* Tech Stack */}
              <div style={{
                marginTop: '1.5rem',
                opacity: loaded ? 1 : 0,
                transform: loaded ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.5s',
              }}>
                <h3 style={{
                  fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
                  fontSize: '0.75rem', fontWeight: 600,
                  color: P3R.cyanDim, letterSpacing: '0.25em', textTransform: 'uppercase',
                  marginBottom: '1rem',
                }}>
                  TECH STACK
                </h3>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {project.tags?.map((tag, i) => (
                    <TechTag key={tag} name={tag} index={i} />
                  ))}
                </div>
              </div>

              {/* Botones de acción */}
              <div style={{
                marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap',
                opacity: loaded ? 1 : 0,
                transform: loaded ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.7s',
              }}>
                {project.link && (
                  <ActionBtn href={project.link} label="VER REPOSITORIO" primary />
                )}
                {project.liveUrl && (
                  <ActionBtn href={project.liveUrl} label="VER EN VIVO" />
                )}
              </div>
            </div>

            {/* Columna derecha — Features */}
            <div style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.4s',
            }}>
              <Panel loaded clipVariant="right">
                <PanelHeading>✦ Características</PanelHeading>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                  {project.features?.map((f, i) => (
                    <FeatureItem key={i} text={f} index={i} />
                  ))}
                </div>
              </Panel>
            </div>
          </div>

          {/* Navegación inferior entre proyectos */}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            marginTop: '4rem', paddingTop: '2rem',
            borderTop: `1px solid ${P3R.cyan}15`,
            gap: '1rem', flexWrap: 'wrap',
          }}>
            <ProjectNavBtn project={prevProject} dir="prev" />

            <div style={{
              width: '8px', height: '8px',
              background: P3R.cyan, transform: 'rotate(45deg)',
              animation: 'glowPulse 2s ease-in-out infinite',
              boxShadow: `0 0 10px ${P3R.cyan}44`,
              flexShrink: 0,
            }} />

            <ProjectNavBtn project={nextProject} dir="next" />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{
        borderTop: `1px solid ${P3R.cyan}15`,
        padding: '1.2rem 2rem', textAlign: 'center',
        position: 'relative', zIndex: 2,
      }}>
        <p style={{
          fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
          fontSize: '0.7rem', color: P3R.cyanDim,
          letterSpacing: '0.2em', textTransform: 'uppercase',
        }}>
          © 2026 ANTO462 — P3R DESIGN SYSTEM
        </p>
      </footer>
    </div>
  );
}

/* ---- Sub-componentes internos ---- */

function MetaItem({ label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <div style={{
        width: '6px', height: '6px', background: P3R.cyan, transform: 'rotate(45deg)',
      }} />
      <span style={{
        fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
        fontSize: '0.8rem', color: P3R.textDim, letterSpacing: '0.1em',
      }}>
        {label}
      </span>
    </div>
  );
}

function PanelHeading({ children }) {
  return (
    <h2 style={{
      fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
      fontSize: '0.85rem', fontWeight: 700,
      color: P3R.cyan, letterSpacing: '0.2em', textTransform: 'uppercase',
      marginBottom: '1.2rem',
    }}>
      {children}
    </h2>
  );
}

function Panel({ children, delay = 0, loaded = true, clipVariant = 'left' }) {
  const clip = clipVariant === 'left'
    ? 'polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)'
    : 'polygon(0 0, 100% 0, 100% 100%, 16px 100%, 0 calc(100% - 16px))';

  return (
    <div style={{
      background: `linear-gradient(135deg, ${P3R.surfaceBlue}, ${P3R.midBlue})`,
      clipPath: clip, padding: '2rem',
      position: 'relative', overflow: 'hidden',
      opacity: loaded ? 1 : 0,
      transform: loaded ? 'translateY(0)' : 'translateY(20px)',
      transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
    }}>
      <div style={{
        position: 'absolute', inset: 0, clipPath: clip,
        border: `1px solid ${P3R.cyan}22`, pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,240,255,0.01) 2px, rgba(0,240,255,0.01) 4px)',
      }} />
      {clipVariant === 'left' && (
        <div style={{
          position: 'absolute', top: 0, left: 0,
          width: '35px', height: '2px',
          background: `linear-gradient(90deg, ${P3R.cyan}88, transparent)`,
          transform: 'rotate(-45deg) translate(-6px, 10px)',
        }} />
      )}
      {children}
    </div>
  );
}

function ActionBtn({ href, label, primary = false }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={href} target="_blank" rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.7rem',
        fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
        fontSize: '0.75rem', fontWeight: 700,
        letterSpacing: '0.18em', textDecoration: 'none', textTransform: 'uppercase',
        padding: '0.7rem 2rem',
        clipPath: 'polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%)',
        transition: 'all 0.3s ease',
        ...(primary
          ? {
              color: P3R.deepBlue,
              background: `linear-gradient(135deg, ${P3R.cyan}, ${P3R.cyanDim})`,
              filter: hovered ? `drop-shadow(0 0 15px ${P3R.cyan}66)` : 'none',
              transform: hovered ? 'scale(1.03)' : 'scale(1)',
            }
          : {
              color: hovered ? P3R.smtvGold : P3R.textDim,
              background: 'transparent',
              border: `1px solid ${hovered ? P3R.smtvGold : P3R.cyan + '33'}`,
            }),
      }}
    >
      {label}
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M3 11L11 3M11 3H5M11 3V9"
          stroke={primary ? P3R.deepBlue : (hovered ? P3R.smtvGold : P3R.textDim)}
          strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}

function NavArrow({ href, dir }) {
  const [hovered, setHovered] = useState(false);
  return (
    <TransitionLink
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '36px', height: '36px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        border: `1px solid ${hovered ? P3R.cyan : P3R.cyan + '33'}`,
        background: hovered ? `${P3R.cyan}11` : 'none',
        transition: 'all 0.3s ease',
        textDecoration: 'none',
      }}
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        {dir === 'prev'
          ? <polyline points="9 2 4 7 9 12" stroke={P3R.cyan} strokeWidth="1.5" />
          : <polyline points="5 2 10 7 5 12" stroke={P3R.cyan} strokeWidth="1.5" />
        }
      </svg>
    </TransitionLink>
  );
}

function ProjectNavBtn({ project, dir }) {
  const [hovered, setHovered] = useState(false);
  const isPrev = dir === 'prev';

  return (
    <TransitionLink
      href={`/proyecto/${project.id}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: isPrev ? 'flex-start' : 'flex-end',
        gap: '1rem', flex: 1, minWidth: '200px',
        border: `1px solid ${hovered ? P3R.cyan + '66' : P3R.cyan + '22'}`,
        padding: '1rem 1.5rem',
        clipPath: isPrev
          ? 'polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)'
          : 'polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)',
        background: hovered ? P3R.surfaceBlue : 'none',
        transition: 'all 0.3s ease',
        textDecoration: 'none',
      }}
    >
      {isPrev && (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <polyline points="10 2 4 8 10 14" stroke={P3R.cyan} strokeWidth="1.5" />
        </svg>
      )}
      <div style={{ textAlign: isPrev ? 'left' : 'right' }}>
        <div style={{
          fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
          fontSize: '0.65rem', color: P3R.cyanDim,
          letterSpacing: '0.2em', textTransform: 'uppercase',
        }}>
          {isPrev ? 'ANTERIOR' : 'SIGUIENTE'}
        </div>
        <div style={{
          fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
          fontSize: '0.8rem', fontWeight: 600, color: P3R.white, letterSpacing: '0.05em',
        }}>
          {project.title}
        </div>
      </div>
      {!isPrev && (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <polyline points="6 2 12 8 6 14" stroke={P3R.cyan} strokeWidth="1.5" />
        </svg>
      )}
    </TransitionLink>
  );
}
