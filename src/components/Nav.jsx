'use client';
import { useState } from 'react';
import Link from 'next/link';
import { P3R } from '@/lib/p3r';

const NAV_ITEMS = [
  { label: 'INICIO',    href: '#hero' },
  { label: 'SKILLS',   href: '#skills' },
  { label: 'CERTS',    href: '#certs' },
  { label: 'PROYECTOS', href: '#projects' },
  { label: 'CONTACTO', href: '#contact' },
];

export default function Nav({ name }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      padding: '0 2rem', height: '60px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: `${P3R.deepBlue}dd`,
      backdropFilter: 'blur(20px)',
      borderBottom: `1px solid ${P3R.cyan}22`,
    }}>
      {/* Logo */}
      <a href="#hero" style={{
        fontFamily: "'Orbitron', var(--font-orbitron), sans-serif",
        fontSize: '1.2rem', fontWeight: 800,
        color: P3R.cyan, textDecoration: 'none',
        letterSpacing: '0.15em',
        textShadow: `0 0 20px ${P3R.cyan}44`,
      }}>
        {name?.split(/(\d+)/)[0] || 'ANTO'}
        <span style={{ color: P3R.red }}>
          {name?.match(/\d+/)?.[0] || '462'}
        </span>
      </a>

      {/* Links desktop */}
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.label} href={item.href} label={item.label} />
        ))}
      </div>

      {/* Botón hamburguesa móvil */}
      <button
        onClick={() => setMenuOpen((v) => !v)}
        aria-label="Menú"
        style={{
          display: 'none',
          background: 'none', border: `1px solid ${P3R.cyan}33`,
          padding: '0.4rem 0.6rem', cursor: 'pointer',
          clipPath: 'polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%)',
        }}
      >
        <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
          <line x1="0" y1="1" x2="20" y2="1" stroke={P3R.cyan} strokeWidth="2" />
          <line x1="0" y1="7" x2="20" y2="7" stroke={P3R.cyan} strokeWidth="2" />
          <line x1="0" y1="13" x2="20" y2="13" stroke={P3R.cyan} strokeWidth="2" />
        </svg>
      </button>
    </nav>
  );
}

function NavLink({ href, label }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: "'Rajdhani', var(--font-rajdhani), sans-serif",
        fontSize: '0.8rem', fontWeight: 600,
        color: hovered ? P3R.cyan : P3R.textDim,
        textDecoration: 'none', letterSpacing: '0.15em',
        padding: '0.3rem 0',
        borderBottom: `2px solid ${hovered ? P3R.cyan : 'transparent'}`,
        transition: 'all 0.3s ease',
      }}
    >
      {label}
    </a>
  );
}
