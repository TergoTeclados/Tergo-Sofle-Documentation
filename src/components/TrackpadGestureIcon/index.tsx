import React from 'react';

export type TrackpadGestureType =
  | 'mover'
  | 'clique-esquerdo'
  | 'clique-direito'
  | 'rolagem'
  | 'arrastar';

function MaoUmDedo() {
  return (
    <>
      <path d="M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
      <path d="M14 10V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1" />
      <path d="M10 9.5V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v10" />
      <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
    </>
  );
}

function MaoDoisDedos() {
  return (
    <>
      <path d="M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
      <path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v6" />
      <path d="M10 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v10" />
      <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
    </>
  );
}

function GestureSvg({tipo}: {tipo: TrackpadGestureType}) {
  return (
    <svg
      viewBox="-3 -4 30 30"
      width={22}
      height={22}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {tipo === 'mover' && (
        <>
          <path d="M2.5 3.5H-1.5M0.5 1.5l-2 2 2 2" />
          <path d="M13.5 3.5h5.5M17 1.5l2 2-2 2" />
          <MaoUmDedo />
        </>
      )}
      {tipo === 'clique-esquerdo' && (
        <>
          <path d="M3.5 2.2a5.2 5.2 0 0 1 9 0" />
          <path d="M1.5 -0.3a8 8 0 0 1 13 0" strokeOpacity={0.5} />
          <MaoUmDedo />
        </>
      )}
      {tipo === 'clique-direito' && (
        <>
          <path d="M4.5 0.5a4.5 4.5 0 0 1 5.5-0.8" />
          <path d="M10 -0.3a4.5 4.5 0 0 1 5.5 0.8" />
          <MaoDoisDedos />
        </>
      )}
      {tipo === 'rolagem' && (
        <>
          <path d="M21.5 -2v9" />
          <path d="M19.3 0.2l2.2-2.2 2.2 2.2" />
          <path d="M19.3 4.8l2.2 2.2 2.2-2.2" />
          <MaoDoisDedos />
        </>
      )}
      {tipo === 'arrastar' && (
        <>
          <circle cx="8" cy="2" r="3.6" strokeOpacity={0.45} />
          <path d="M14.5 2h8.5M20.5 -0.3L23 2l-2.5 2.3" />
          <MaoUmDedo />
        </>
      )}
    </svg>
  );
}

export default function TrackpadGestureIcon({tipo}: {tipo: TrackpadGestureType}) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '1.9rem',
        height: '1.9rem',
        marginRight: '0.5rem',
        borderRadius: '0.5rem',
        verticalAlign: 'middle',
        color: 'var(--ifm-color-primary)',
        backgroundColor: 'color-mix(in srgb, var(--ifm-color-primary) 12%, transparent)',
      }}
    >
      <GestureSvg tipo={tipo} />
    </span>
  );
}
