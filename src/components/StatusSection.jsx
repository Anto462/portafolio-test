'use client';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { P3R } from '@/lib/p3r';
import { statBarFill } from '@/lib/animations';
import Icon from './Icon';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function barGradient(level) {
  if (level >= 85) return `linear-gradient(90deg, ${P3R.cyan}, ${P3R.smtvGold}cc)`;
  if (level >= 70) return `linear-gradient(90deg, ${P3R.cyan}, ${P3R.cyanDim})`;
  return `linear-gradient(90deg, ${P3R.cyanDim}, ${P3R.cyanDim}88)`;
}

export default function StatusSection({ skills }) {
  const sectionRef = useRef(null);

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 78%',
      once: true,
      onEnter: () => {
        const bars = Array.from(sectionRef.current.querySelectorAll('.stat-bar-fill'));
        statBarFill(bars);
      },
    });
  }, { scope: sectionRef });

  return (
    <section
      id="skills"
      ref={sectionRef}
      style={{ padding: '4rem 2rem', maxWidth: '980px', margin: '0 auto', position: 'relative', zIndex: 2 }}
    >
      {/* ── HUD header ── */}
      <div style={{ position: 'relative', marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '3px', height: '2.8rem', flexShrink: 0,
            background: `linear-gradient(180deg, ${P3R.cyan}, ${P3R.cyanDim}44)`,
            boxShadow: `0 0 10px ${P3R.cyan}88`,
          }} />

          <div>
            <p style={{
              fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
              fontSize: '0.58rem', fontWeight: 700,
              color: P3R.cyanDim, letterSpacing: '0.55em',
              textTransform: 'uppercase', margin: '0 0 0.2rem',
            }}>
              ARCANA · KNOWLEDGE
            </p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem' }}>
              <span style={{
                fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
                fontSize: '1.7rem', fontWeight: 900,
                color: P3R.white, letterSpacing: '0.1em',
                textShadow: `0 0 30px ${P3R.cyan}33`,
              }}>
                STATUS
              </span>
              <span style={{
                fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
                fontSize: '0.85rem', color: P3R.textDim, letterSpacing: '0.25em',
                textTransform: 'uppercase',
              }}>
                Conocimientos
              </span>
            </div>
          </div>

          <span style={{
            marginLeft: 'auto', alignSelf: 'flex-start',
            fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
            fontSize: '0.58rem', color: `${P3R.cyan}55`, letterSpacing: '0.3em',
          }}>
            02
          </span>
        </div>

        <div style={{
          position: 'absolute', bottom: '-0.8rem', left: 0, right: 0, height: '1px',
          background: `linear-gradient(90deg, ${P3R.cyan}99, ${P3R.cyan}22, transparent)`,
        }} />
      </div>

      {/* ── Main grid ── */}
      <div className="status-grid">

        {/* LEFT — portrait/data panel */}
        <div style={{
          position: 'relative',
          clipPath: 'polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)',
          background: `linear-gradient(155deg, ${P3R.surfaceBlue}, ${P3R.midBlue})`,
          border: `1px solid ${P3R.cyan}20`,
          padding: '1.8rem 1.5rem',
          overflow: 'hidden',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          minHeight: '280px',
        }}>
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.12) 2px, rgba(0,0,0,0.12) 4px)',
          }} />

          <div style={{
            position: 'absolute', bottom: '-1rem', right: '-0.5rem',
            fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
            fontSize: '7.5rem', fontWeight: 900, lineHeight: 1,
            color: 'transparent',
            WebkitTextStroke: `1px ${P3R.cyan}14`,
            userSelect: 'none', pointerEvents: 'none',
          }}>
            02
          </div>

          <div style={{ position: 'absolute', top: 0, left: 0, width: '28px', height: '2px', background: P3R.cyan, boxShadow: `0 0 8px ${P3R.cyan}` }} />
          <div style={{ position: 'absolute', top: 0, left: 0, width: '2px', height: '28px', background: P3R.cyan, boxShadow: `0 0 8px ${P3R.cyan}` }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <p style={{
              fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
              fontSize: '0.55rem', color: P3R.cyanDim,
              letterSpacing: '0.45em', margin: '0 0 0.4rem',
            }}>
              UNIT PROFILE
            </p>
            <p style={{
              fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
              fontSize: '1.15rem', fontWeight: 700,
              color: P3R.white, letterSpacing: '0.12em', margin: 0,
            }}>
              ANTO<span style={{ color: P3R.cyan }}>462</span>
            </p>
          </div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            {[
              { label: 'LVL',  value: '24' },
              { label: 'FOCUS', value: 'DESKTOP AND WEB' },
              { label: 'STATUS',  value: 'IMPROVING' },
            ].map(({ label, value }) => (
              <div key={label} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '0.4rem 0',
                borderBottom: `1px solid ${P3R.cyan}18`,
              }}>
                <span style={{
                  fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
                  fontSize: '0.7rem', color: P3R.cyanDim, letterSpacing: '0.2em',
                }}>
                  {label}
                </span>
                <span style={{
                  fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
                  fontSize: '0.62rem', color: P3R.white,
                }}>
                  {value}
                </span>
              </div>
            ))}
          </div>

          <div style={{ position: 'relative', zIndex: 1, marginTop: '1rem' }}>
            {[
              { label: 'HP', pct: 100, color: P3R.ddsGreen },
              { label: 'SP', pct: 85,  color: P3R.cyan      },
            ].map(({ label, pct, color }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
                <span style={{
                  fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
                  fontSize: '0.52rem', color: P3R.cyanDim, width: '18px',
                }}>
                  {label}
                </span>
                <div style={{
                  flex: 1, height: '4px',
                  background: P3R.midBlue,
                  clipPath: 'polygon(3px 0, 100% 0, calc(100% - 3px) 100%, 0 100%)',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${pct}%`, height: '100%',
                    background: color,
                    boxShadow: `0 0 6px ${color}88`,
                  }} />
                </div>
                <span style={{
                  fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
                  fontSize: '0.52rem', color, width: '26px', textAlign: 'right',
                }}>
                  {pct}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — stat bars */}
        <div>
          <div style={{
            display: 'grid', gridTemplateColumns: '20px 88px 1fr 38px',
            gap: '0.75rem', alignItems: 'center',
            paddingBottom: '0.6rem',
            borderBottom: `1px solid ${P3R.cyan}18`,
            marginBottom: '0.3rem',
          }}>
            {['', 'SKILL', 'PROFICIENCY', 'LVL'].map((h, i) => (
              <span key={i} style={{
                fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
                fontSize: '0.52rem', color: `${P3R.cyanDim}77`,
                letterSpacing: '0.3em',
                textAlign: i === 3 ? 'right' : 'left',
              }}>
                {h}
              </span>
            ))}
          </div>

          {skills.map((skill, i) => (
            <StatRow key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatRow({ skill, index }) {
  const [hovered, setHovered] = useState(false);
  const isEven = index % 2 === 0;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'grid', gridTemplateColumns: '20px 88px 1fr 38px',
        gap: '0.75rem', alignItems: 'center',
        padding: '0.55rem 0.5rem',
        background: hovered ? `${P3R.cyan}0a` : isEven ? `${P3R.surfaceBlue}33` : 'transparent',
        transition: 'background 0.2s ease',
        cursor: 'default',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <Icon name={skill.icon} size={15} color={hovered ? P3R.cyan : P3R.cyanDim} />
      </div>

      <span style={{
        fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
        fontSize: '0.8rem', fontWeight: 600,
        color: hovered ? P3R.white : P3R.textDim,
        letterSpacing: '0.1em', textTransform: 'uppercase',
        transition: 'color 0.2s ease',
        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
      }}>
        {skill.name}
      </span>

      <div style={{
        height: '5px',
        background: `${P3R.midBlue}cc`,
        clipPath: 'polygon(3px 0, 100% 0, calc(100% - 3px) 100%, 0 100%)',
        overflow: 'hidden',
      }}>
        <div
          className="stat-bar-fill"
          data-level={skill.level}
          style={{
            width: '0%', height: '100%',
            background: barGradient(skill.level),
          }}
        />
      </div>

      <span style={{
        fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
        fontSize: '0.65rem', fontWeight: 700,
        color: hovered ? P3R.cyan : P3R.cyanDim,
        letterSpacing: '0.05em', textAlign: 'right',
        transition: 'color 0.2s ease',
      }}>
        {String(skill.level).padStart(3, '0')}
      </span>
    </div>
  );
}
