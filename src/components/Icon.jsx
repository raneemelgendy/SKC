// Simple line-icon set (24x24, stroke-based) used across the site.
const P = {
  external: <path d="M7 17 17 7M8 7h9v9" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M19.100 4.900l-1.400 1.400M6.300 17.700l-1.400 1.400" /></>,
  moon: <path d="M20 14.500A8 8 0 0 1 9.500 4 8 8 0 1 0 20 14.500z" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
  pin: <><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  send: <path d="m21 3-9 18-2-8-8-2zM21 3 10 13" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  chevrons: <path d="m7 6 6 6-6 6M13 6l6 6-6 6" />,
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  check: <path d="m5 12 5 5 9-10" />,
  star: <path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1 6.2-5.5-3-5.5 3 1-6.2L3 9.7l6.2-.9z" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  calculator: <><rect x="5" y="3" width="14" height="18" rx="2" /><rect x="8" y="6" width="8" height="3" /><path d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01" /></>,
  percent: <><circle cx="12" cy="12" r="9" /><path d="m8 16 8-8" /><circle cx="9" cy="9" r="1" /><circle cx="15" cy="15" r="1" /></>,
  cart: <><path d="M3 4h2l2.5 11h10L20 8H7" /><circle cx="9" cy="19" r="1.5" /><circle cx="17" cy="19" r="1.5" /></>,
  chart: <><path d="M4 20v-7M10 20V9M16 20v-5M22 20H2" /><path d="m4 9 5-4 4 3 7-5" /><path d="M16 3h4v4" /></>,
  helmet: <><path d="M4 16a8 8 0 0 1 16 0" /><path d="M2 16h20v3H2z" /><path d="M10 8V5h4v3" /></>,
  headset: <><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="13" width="4" height="6" rx="1.5" /><rect x="17" y="13" width="4" height="6" rx="1.5" /><path d="M19 19a4 4 0 0 1-4 3h-2" /></>,
  home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></>,
  bricks: <><rect x="3" y="4" width="18" height="16" rx="1" /><path d="M3 9h18M3 14h18M9 4v5M15 9v5M9 14v6" /></>,
  ship: <><path d="M3 15h18l-2 5H5z" /><path d="M7 15V9h10v6M12 9V4" /></>,
  tools: <><path d="M14 6a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3z" /><path d="m4 4 5 5M20 4l-6 6" /></>,
  store: <><path d="M4 9 5.5 4h13L20 9z" /><path d="M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 9v11H4z" /><path d="M10 20v-5h4v5" /></>,
  handshake: <><path d="m11 17 2 2a1 1 0 1 0 3-3" /><path d="m14 14 2.500 2.500a1 1 0 1 0 3-3l-3.880-3.880a3 3 0 0 0-4.240 0l-.88.880a1 1 0 1 1-3-3l2.810-2.810a5.790 5.790 0 0 1 7.060-.87l.47.280a2 2 0 0 0 1.420.250L21 4" /><path d="m21 3 1 11h-2M3 3 2 14l6.500 6.500a1 1 0 1 0 3-3M3 4h8" /></>,
  shield: <><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>,
  map: <path d="M9 3 4 6l1 6-2 4 4 4 5-2 6 1 2-5-3-6-3-4-5 2z" />,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /></>,
  people: <><circle cx="12" cy="7" r="3" /><circle cx="5" cy="10" r="2.2" /><circle cx="19" cy="10" r="2.2" /><path d="M6 20a6 6 0 0 1 12 0zM1.5 18a4 4 0 0 1 4-4M22.5 18a4 4 0 0 0-4-4" /></>,
  scale: <><path d="M12 4v16M6 20h12M5 7h14" /><path d="m5 7-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z" /></>,
  award: <><circle cx="12" cy="9" r="6" /><path d="m9 14-2 7 5-3 5 3-2-7" /></>,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></>,
  trophy: <><path d="M8 4h8v6a4 4 0 0 1-8 0z" /><path d="M8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 14v4M8 21h8" /></>,
  eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  diamond: <path d="m6 4-4 6 10 11 10-11-4-6zM2 10h20M9 4l3 17M15 4l-3 17" />,
  puzzle: <path d="M10 3h4v3a2 2 0 1 0 0 4h-0v0h3v3a2 2 0 1 1 0 4v3h-4v-3a2 2 0 1 0-4 0v3H5v-5a2 2 0 1 0 0-4V6h5z" />,
  doc: <><path d="M6 3h9l4 4v14H6z" /><path d="M9 12h7M9 16h7" /></>,
  building: <><path d="M5 21V4h10v17M15 9h4v12M3 21h18" /><path d="M8 8h4M8 12h4M8 16h4" /></>,
  bank: <><path d="m3 9 9-6 9 6zM5 9v9M9 9v9M15 9v9M19 9v9M3 21h18" /></>,
  crane: <path d="M5 21V3h14v6M5 7l6-4M9 21v-9h10v9M3 21h18" />,
};

export default function Icon({ name, className = 'h-5 w-5', stroke = 1.8 }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {P[name] || P.check}
    </svg>
  );
}

export const WhatsAppIcon = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M3.5 20.5 5 16A8.5 8.5 0 1 1 8 19z" />
    <path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l1-1.500-2-1-1 .8c-1-.4-2-1.400-2.400-2.400l.8-1-1-2z" fill="currentColor" stroke="none" />
  </svg>
);

export const LinkedInIcon = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm2.5 5.2a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3zM5.300 9.500V18h2.700V9.500zm4.300 0V18h2.700v-4.300c0-1.200.5-1.900 1.500-1.900s1.300.7 1.300 1.800V18h2.700v-4.800c0-2.200-1.100-3.900-3-3.900-1 0-1.800.5-2.400 1.300V9.500z" /></svg>
);
export const XIcon = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d="M17.800 3h3l-6.600 7.600L22 21h-6.100l-4.800-6.200L5.600 21h-3l7-8.100L2.200 3h6.200l4.300 5.700zm-1 16.200h1.700L7.300 4.700H5.500z" /></svg>
);
export const YouTubeIcon = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d="M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5 3z" /></svg>
);
