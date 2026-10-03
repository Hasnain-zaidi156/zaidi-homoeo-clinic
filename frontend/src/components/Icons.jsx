// Lightweight inline SVG icons (stroke = currentColor). No external icon library.

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const IconPhone = (p) => (
  <svg {...base} {...p}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);

export const IconMail = (p) => (
  <svg {...base} {...p}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 6-10 7L2 6" />
  </svg>
);

export const IconLocation = (p) => (
  <svg {...base} {...p}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const IconClock = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export const IconCheck = (p) => (
  <svg {...base} {...p}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export const IconDirections = (p) => (
  <svg {...base} {...p}>
    <path d="m21.7 11.3-9-9a1 1 0 0 0-1.4 0l-9 9a1 1 0 0 0 0 1.4l9 9a1 1 0 0 0 1.4 0l9-9a1 1 0 0 0 0-1.4Z" />
    <path d="M9 13v-2a2 2 0 0 1 2-2h4" />
    <path d="m13 7 3 2-3 2" />
  </svg>
);

export const IconWhatsapp = (p) => (
  <svg viewBox="0 0 24 24" width={24} height={24} fill="currentColor" {...p}>
    <path d="M17.5 14.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    <path d="M12 2a10 10 0 0 0-8.6 15.05L2 22l5.06-1.33A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3 .79.8-2.93-.2-.31A8.2 8.2 0 1 1 12 20.2Z" />
  </svg>
);

export const IconFacebook = (p) => (
  <svg viewBox="0 0 24 24" width={22} height={22} fill="currentColor" {...p}>
    <path d="M22 12a10 10 0 1 0-11.6 9.9v-7h-2.5V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.75-1.6 1.5V12h2.7l-.43 2.9h-2.27v7A10 10 0 0 0 22 12Z" />
  </svg>
);

export const IconInstagram = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);

export const IconStar = (p) => (
  <svg viewBox="0 0 24 24" width={24} height={24} fill="currentColor" {...p}>
    <path d="M12 2.5 15 8.7l6.8.9-4.9 4.7 1.2 6.7L12 17.8l-6.1 3.2 1.2-6.7-4.9-4.7 6.8-.9L12 2.5Z" />
  </svg>
);

/* -------- Service icons (keyed by clinic.js service.icon) ------------------ */
export const IconChevronDown = (p) => (
  <svg {...base} {...p}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const serviceIcons = {
  chronic: (p) => (
    <svg {...base} {...p}>
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
      <path d="M3.5 12h4l1.5-3 3 6 1.5-3h4" />
    </svg>
  ),
  skin: (p) => (
    <svg {...base} {...p}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="9" cy="10" r="1" />
      <circle cx="14" cy="9" r="1" />
      <circle cx="13" cy="14" r="1" />
      <circle cx="9.5" cy="15" r="1" />
    </svg>
  ),
  digestive: (p) => (
    <svg {...base} {...p}>
      <path d="M9 3v3.2c0 1.5-2 3-2 6C7 17.5 10.3 21 14.6 21c3.6 0 5.6-2.6 5.6-5.4 0-2.2-1.6-3.5-3.2-3.9-2-.5-3.5-1.2-4-3C12.8 7.2 13 5 13 3" fill="currentColor" fillOpacity=".14" />
      <circle cx="12" cy="15.5" r=".8" fill="currentColor" />
      <circle cx="15.3" cy="17.3" r=".6" fill="currentColor" />
      <circle cx="10.6" cy="12.6" r=".5" fill="currentColor" />
    </svg>
  ),
  joints: (p) => (
    <svg {...base} {...p}>
      <path d="M8.5 3v5.2a3 3 0 0 0 6 0V3" />
      <path d="M8.5 21v-5.2a3 3 0 0 1 6 0V21" />
      <circle cx="11.5" cy="12" r="1.3" fill="currentColor" fillOpacity=".3" />
      <path d="m18 8 2.6-1.4M18.6 12h3M18 16l2.6 1.4" />
    </svg>
  ),
  respiratory: (p) => (
    <svg {...base} {...p}>
      <path d="M12 3v8M12 11l-2.2 2.6M12 11l2.2 2.6" />
      <path d="M10 8.6c-3.2.6-5.7 5.2-6 9.4-.1 2 1 3 2.7 3 1.8 0 3.3-1 3.3-3Z" fill="currentColor" fillOpacity=".14" />
      <path d="M14 8.6c3.2.6 5.7 5.2 6 9.4.1 2-1 3-2.7 3-1.8 0-3.3-1-3.3-3Z" fill="currentColor" fillOpacity=".14" />
    </svg>
  ),
  migraine: (p) => (
    <svg {...base} {...p}>
      <path d="M9 21c-.5-2-2-2.5-2-5a5 5 0 0 1 10 0c0 2.5-1.5 3-2 5" />
      <path d="M10 21h4" />
      <path d="M12 3v2M5 6l1.5 1.5M19 6l-1.5 1.5" />
    </svg>
  ),
  child: (p) => (
    <svg {...base} {...p}>
      <circle cx="12" cy="7" r="3.2" />
      <path d="M6 21v-2a6 6 0 0 1 12 0v2" />
      <path d="M10 6.5h.01M14 6.5h.01" />
    </svg>
  ),
  mind: (p) => (
    <svg {...base} {...p}>
      <path d="M9.5 21v-2.2A6 6 0 1 1 16 8.5c0 1.6-.7 2.5-1.5 3.4-.7.8-1 1.4-1 2.6v.5" />
      <path d="M9.5 18h4" />
      <path d="M11.5 8.5v3" />
    </svg>
  ),

  /* --- Condition icons for Zaidi Homoeo Clinic (from the card) ------------- */
  stone: (p) => (
    <svg {...base} {...p}>
      <path d="M4.5 15.5 7 10l5-1.2 4 3-1 5.7-6 1.3Z" fill="currentColor" fillOpacity=".14" />
      <path d="m7 10 3 4.2 5 1.8M10 14.2l-.8 3.1M12 8.8l-2 5.4" />
      <path d="m16.5 4 3.3 1.2.7 3.2-2.8 1.6-2.4-2.2Z" fill="currentColor" fillOpacity=".14" />
    </svg>
  ),
  kidney: (p) => (
    <svg {...base} {...p}>
      <path d="M15.5 3.8C10.8 2.6 6 6.2 6 12c0 5.5 3.7 9 8.6 8.2 2.9-.5 3.7-3 2.2-4.6-1-1.1-1-2.2.1-3.4 1.9-2 .7-7.4-1.4-8.4Z" fill="currentColor" fillOpacity=".14" />
      <path d="M14 12.8c-1.4.2-2.4 1.2-2.4 2.6" />
    </svg>
  ),
  liver: (p) => (
    <svg {...base} {...p}>
      <path d="M2.5 9c3-3 9-4.5 14-3.5 3 .6 5 2.5 5 5 0 4-4 7.5-9 7.5-3 0-5-1.5-6.5-3.5C4.5 13.5 3 11.5 2.5 9Z" fill="currentColor" fillOpacity=".14" />
      <path d="M12.5 5.8 11 11.5" />
      <path d="M15.2 14.2c-1.2.6-1.2 2.4 0 3s2.4-.2 2.2-1.4" />
    </svg>
  ),
  intestine: (p) => (
    <svg {...base} {...p}>
      <path d="M18.5 20.5v-7M5.5 20.5V8A4 4 0 0 1 9.5 4h5A4 4 0 0 1 18.5 8v5.5" />
      <path d="M9.4 8.6c1.6 1.2 3.6 1.2 5.2 0M9.4 12c1.6 1.2 3.6 1.2 5.2 0M9.4 15.4c1.6 1.2 3.6 1.2 5.2 0" />
      <circle cx="18.5" cy="20.5" r="1.2" fill="currentColor" fillOpacity=".3" />
    </svg>
  ),
  spine: (p) => (
    <svg {...base} {...p}>
      <rect x="9" y="2.8" width="6" height="2.8" rx="1.2" fill="currentColor" fillOpacity=".14" />
      <rect x="9" y="7" width="6" height="2.8" rx="1.2" fill="currentColor" fillOpacity=".14" />
      <rect x="9" y="11.2" width="6" height="2.8" rx="1.2" fill="currentColor" fillOpacity=".14" />
      <rect x="9" y="15.4" width="6" height="2.8" rx="1.2" fill="currentColor" fillOpacity=".14" />
      <path d="M12 18.2V21M18.2 6c1.8 2.8 1.8 6.2 0 9.4M5.8 6c-1.8 2.8-1.8 6.2 0 9.4" />
    </svg>
  ),
  brain: (p) => (
    <svg {...base} {...p}>
      <path d="M8.5 4.5A3 3 0 0 0 5.5 8 2.8 2.8 0 0 0 4.5 13a2.8 2.8 0 0 0 3 3.8A2.8 2.8 0 0 0 12 18a2.8 2.8 0 0 0 4.5-1.2 2.8 2.8 0 0 0 3-3.8A2.8 2.8 0 0 0 18.5 8 3 3 0 0 0 15.5 4.5 2.8 2.8 0 0 0 12 5.5a2.8 2.8 0 0 0-3.5-1Z" fill="currentColor" fillOpacity=".14" />
      <path d="m13.2 7-3 5h3.8l-3 5" />
    </svg>
  ),
  shield: (p) => (
    <svg {...base} {...p}>
      <circle cx="8.2" cy="8.2" r="3.2" fill="currentColor" fillOpacity=".14" />
      <path d="M8.2 11.4v7.4M5.4 15.6h5.6" />
      <circle cx="15.6" cy="15.4" r="3.2" fill="currentColor" fillOpacity=".14" />
      <path d="m17.9 13.1 3.1-3.1M17.4 10H21v3.6" />
    </svg>
  ),
};
