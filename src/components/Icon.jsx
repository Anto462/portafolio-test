import {
  Code2, Atom, Server, Palette, GitBranch, Terminal,
  Box, Database, Cloud, Shield, Target, Brain, Rocket, Compass,
  Award, Cpu, Globe, Layers, Lock, Zap, Activity,
} from 'lucide-react';

const MAP = {
  python:  Code2,
  react:   Atom,
  nodejs:  Server,
  'css/ui': Palette,
  css:     Palette,
  git:     GitBranch,
  linux:   Terminal,
  docker:  Box,
  sql:     Database,
  cloud:   Cloud,
  shield:  Shield,
  lock:    Lock,
  target:  Target,
  brain:   Brain,
  rocket:  Rocket,
  compass: Compass,
  award:   Award,
  cpu:     Cpu,
  globe:   Globe,
  layers:  Layers,
  zap:     Zap,
  activity:Activity,
};

export default function Icon({ name, size = 20, color = '#00f0ff', strokeWidth = 1.5 }) {
  const key = name?.toLowerCase();
  const Comp = MAP[key];

  if (!Comp) {
    return (
      <span style={{
        fontFamily: "'Orbitron', sans-serif",
        fontSize: '0.5rem', fontWeight: 800,
        color, letterSpacing: '-0.02em',
        lineHeight: 1,
      }}>
        {(name || '?').slice(0, 3).toUpperCase()}
      </span>
    );
  }

  return <Comp size={size} color={color} strokeWidth={strokeWidth} />;
}
