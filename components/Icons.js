function Svg({ children, className }) {
  return (
    <svg
      className={className}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
      focusable='false'
    >
      {children}
    </svg>
  );
}

export function IconShield(p) {
  return (
    <Svg {...p}>
      <path d='M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z' />
      <path d='M9 12l2 2 4-4' />
    </Svg>
  );
}

export function IconCloud(p) {
  return (
    <Svg {...p}>
      <path d='M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 9.5 4.25 4.25 0 0 0 7 18z' />
    </Svg>
  );
}

export function IconChart(p) {
  return (
    <Svg {...p}>
      <path d='M3 20h18' />
      <path d='M6 16v-5' />
      <path d='M11 16V6' />
      <path d='M16 16v-8' />
      <path d='M20 16v-3' />
    </Svg>
  );
}

export function IconBriefcase(p) {
  return (
    <Svg {...p}>
      <rect x='3' y='7' width='18' height='13' rx='2' />
      <path d='M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2' />
      <path d='M3 13h18' />
    </Svg>
  );
}

export function IconCap(p) {
  return (
    <Svg {...p}>
      <path d='M2 9l10-5 10 5-10 5-10-5z' />
      <path d='M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5' />
      <path d='M22 9v6' />
    </Svg>
  );
}

export function IconCode(p) {
  return (
    <Svg {...p}>
      <path d='M8 8l-4 4 4 4' />
      <path d='M16 8l4 4-4 4' />
      <path d='M14 5l-4 14' />
    </Svg>
  );
}

export function IconGear(p) {
  return (
    <Svg {...p}>
      <circle cx='12' cy='12' r='3.5' />
      <path d='M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1' />
    </Svg>
  );
}

export function IconLayers(p) {
  return (
    <Svg {...p}>
      <path d='M12 3l9 5-9 5-9-5 9-5z' />
      <path d='M3 13l9 5 9-5' />
    </Svg>
  );
}

export function IconSpark(p) {
  return (
    <Svg {...p}>
      <path d='M12 3v5M12 16v5M3 12h5M16 12h5M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M6.3 17.7l2.8-2.8M14.9 9.1l2.8-2.8' />
    </Svg>
  );
}

export function IconSeal(p) {
  return (
    <Svg {...p}>
      <circle cx='12' cy='9' r='6' />
      <path d='M8.6 13.8L7.5 21l4.5-2.6 4.5 2.6-1.1-7.2' />
    </Svg>
  );
}

export function IconDoc(p) {
  return (
    <Svg {...p}>
      <path d='M7 3h7l5 5v13H7z' />
      <path d='M14 3v5h5' />
      <path d='M10 13h6M10 17h4' />
    </Svg>
  );
}
