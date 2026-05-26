import { P3R } from '@/lib/p3r';

export default function DiagonalSlash({ flip = false }) {
  return (
    <div style={{
      width: '100%', height: '60px',
      position: 'relative', overflow: 'hidden',
      transform: flip ? 'scaleY(-1)' : 'none',
    }}>
      <svg width="100%" height="60" preserveAspectRatio="none" viewBox="0 0 1000 60">
        <polygon points="0,60 1000,0 1000,60" fill={P3R.deepBlue} />
        <line x1="0" y1="60" x2="1000" y2="0"
          stroke={P3R.cyan} strokeWidth="2" opacity="0.5" />
      </svg>
    </div>
  );
}
