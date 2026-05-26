import portfolioData from '@/data/portfolio.json';
import { P3R } from '@/lib/p3r';
import Bubbles from '@/components/Bubbles';
import DiagonalSlash from '@/components/DiagonalSlash';
import Nav from '@/components/Nav';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SectionTitle from '@/components/SectionTitle';
import P3Card from '@/components/P3Card';
import StatusSection from '@/components/StatusSection';
import ProjectsSection from '@/components/ProjectsSection';
import AchievementsSection from '@/components/AchievementsSection';

export default function Page() {
  const { profile, skills, certificates, objectives, projects } = portfolioData;

  return (
    <div style={{
      minHeight: '100vh',
      background: P3R.deepBlue, color: P3R.white,
      fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
      overflowX: 'hidden', position: 'relative',
    }}>
      <Bubbles />

      {/* Scanline periódica de fondo — sutil, no interfiere con el boot */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: '2px',
        background: `linear-gradient(90deg, transparent, ${P3R.cyan}15, transparent)`,
        animation: 'scanline 12s linear infinite',
        zIndex: 10, pointerEvents: 'none',
      }} />

      <Nav name={profile.name} />

      {/* ==================== HERO ==================== */}
      <HeroSection profile={profile} />

      {/* ==================== SOBRE MÍ ==================== */}
      <AboutSection profile={profile} />

      <DiagonalSlash />

      {/* ==================== SKILLS ==================== */}
      <StatusSection skills={skills} />

      <DiagonalSlash flip />

      {/* ==================== CERTS & OBJETIVOS ==================== */}
      <AchievementsSection certificates={certificates} objectives={objectives} />

      <DiagonalSlash />

      {/* ==================== PROYECTOS ==================== */}
      <ProjectsSection projects={projects} />

      <DiagonalSlash flip />

      {/* ==================== CONTACTO ==================== */}
      <section id="contact" style={{
        padding: '4rem 2rem 6rem', maxWidth: '700px', margin: '0 auto',
        position: 'relative', zIndex: 2,
      }}>
        <SectionTitle number="05" title="Contacto" subtitle="Get In Touch" />

        <P3Card delay={0.1} style={{ textAlign: 'center', padding: '3rem 2rem' }}>
          <p style={{
            fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
            fontSize: '1.1rem', color: P3R.textDim, lineHeight: 1.7,
            maxWidth: '450px', margin: '0 auto 2rem',
          }}>
            ¿Tienes un proyecto en mente? No dudes en contactarme.
            Siempre estoy abierto a nuevas oportunidades y colaboraciones.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <ContactBtn label="EMAIL"    href={`mailto:${profile.socialLinks.email}`} />
            <ContactBtn label="GITHUB"   href={profile.socialLinks.github} />
            <ContactBtn label="LINKEDIN" href={profile.socialLinks.linkedin} />
          </div>
        </P3Card>
      </section>

      <footer style={{
        borderTop: `1px solid ${P3R.cyan}22`,
        padding: '1.5rem 2rem', textAlign: 'center',
        position: 'relative', zIndex: 2,
      }}>
        <p style={{
          fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
          fontSize: '0.75rem', color: P3R.cyanDim,
          letterSpacing: '0.2em', textTransform: 'uppercase',
        }}>
          © 2026 {profile.name} — I am thou, thou art I...
        </p>
      </footer>
    </div>
  );
}

function ContactBtn({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      target={href.startsWith('mailto') ? undefined : '_blank'}
      rel="noopener noreferrer"
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
        fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
        fontSize: '0.7rem', fontWeight: 700,
        color: P3R.cyan, border: `1px solid ${P3R.cyan}44`,
        padding: '0.7rem 1.5rem',
        clipPath: 'polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)',
        letterSpacing: '0.15em', textDecoration: 'none', background: 'transparent',
      }}
    >
      {label}
    </a>
  );
}
