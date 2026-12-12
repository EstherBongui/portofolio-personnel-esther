import React from 'react';

const FOREST = '#2D5A3D';
const SAGE = '#9FB2AC';
const BURG = '#5D0D18';

export const Leaf = ({ size = 20, color = FOREST, rotate = 0, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"
    style={{ transform: `rotate(${rotate}deg)`, ...style }}>
    <path d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16z" fill={color} />
    <path d="M4 20L14 10" stroke="#FFF9EB" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const Sprout = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
    <path d="M16 29V15" stroke={FOREST} strokeWidth="2" strokeLinecap="square" />
    <path d="M16 17C16 11 11 7 4 7c0 6 5 10 12 10z" fill={FOREST} />
    <path d="M16 14c0-5 4-8 11-8 0 5-4 8-11 8z" fill={SAGE} />
    <rect x="13" y="27" width="6" height="2" fill={BURG} />
    <rect x="21" y="19" width="3" height="3" fill={BURG} />
    <path d="M16 21h5" stroke={BURG} strokeWidth="1.5" />
  </svg>
);

/* Feuilles qui flottent comme les symboles de code */
const LEAVES = [
  { top: '16%', left: '46%', size: 22, rot: 20,  duration: '7s',   delay: '0s'   },
  { top: '72%', left: '44%', size: 18, rot: -35, duration: '8s',   delay: '1.5s' },
  { top: '8%',  left: '70%', size: 16, rot: 60,  duration: '6.5s', delay: '2.5s' },
  { top: '88%', left: '72%', size: 20, rot: -10, duration: '7.5s', delay: '0.8s' },
  { top: '40%', left: '3%',  size: 20, rot: 40,  duration: '9s',   delay: '3s'   },
  { top: '90%', left: '30%', size: 16, rot: -50, duration: '6s',   delay: '2s'   },
];

export const FloatingLeaves = () => (
  <div aria-hidden="true">
    {LEAVES.map((l, i) => (
      <span key={i} className="particle"
        style={{ top: l.top, left: l.left, opacity: 0.35, '--duration': l.duration, '--delay': l.delay }}>
        <Leaf size={l.size} rotate={l.rot} color={i % 2 ? SAGE : FOREST} />
      </span>
    ))}
  </div>
);

/* Liane circuit imprimé qui s'enroule autour de la fenêtre terminal */
export const VineFrame = () => (
  <svg aria-hidden="true" viewBox="0 0 120 300"
    style={{ position: 'absolute', top: '-28px', right: '-34px', width: '110px', height: '290px', zIndex: 20, pointerEvents: 'none' }}>
    <path d="M60 295 V230 H92 V170 H40 V110 H84 V50 H60 V12" fill="none" stroke={FOREST} strokeWidth="2" />
    <path d="M60 230 H28 V205" fill="none" stroke={BURG} strokeWidth="1.5" opacity="0.6" />
    <circle cx="28" cy="203" r="3.5" fill={BURG} />
    <circle cx="92" cy="170" r="3.5" fill={FOREST} />
    <circle cx="40" cy="110" r="3.5" fill={FOREST} />
    <circle cx="60" cy="10" r="4.5" fill="#FFF9EB" stroke={FOREST} strokeWidth="2" />
    <g transform="translate(92 178) rotate(35)"><path d="M0 0C0-9 6-15 15-15c0 9-6 15-15 15z" fill={FOREST} /></g>
    <g transform="translate(40 118) rotate(-150)"><path d="M0 0C0-9 6-15 15-15c0 9-6 15-15 15z" fill={SAGE} /></g>
    <g transform="translate(84 58) rotate(20)"><path d="M0 0C0-9 6-15 15-15c0 9-6 15-15 15z" fill={FOREST} /></g>
    <g transform="translate(60 238) rotate(-170)"><path d="M0 0C0-9 6-15 15-15c0 9-6 15-15 15z" fill={SAGE} /></g>
    <g transform="translate(60 22) rotate(-45)"><path d="M0 0C0-9 6-15 15-15c0 9-6 15-15 15z" fill={FOREST} /></g>
  </svg>
);
