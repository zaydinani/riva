/**
 * The one brand file. Every colour, font, shape value, logo drawing and contact detail of the
 * site lives here; change a value here and it changes everywhere.
 *
 * How it flows: this file → CSS custom properties on <html> (see `brandCssVariables`) → SCSS
 * helpers (`color()`, `font()`, `radius()`…) → components. `npm run check:brand` fails if a
 * raw colour, a font name or a px radius appears anywhere else in `src`.
 *
 * Light theme only (owner, 2026-12-06): there is no dark palette on purpose.
 */
import { Manrope, Newsreader, Noto_Naskh_Arabic, Noto_Sans_Arabic } from 'next/font/google';

/* ------------------------------------------------------------------ Fonts (self-hosted) */

// next/font downloads the files at build time and serves them from the site itself.
// Only the 'latin' subset: it already covers French (é, ç, œ…), so no extra file is preloaded.
// `variable` exposes each family as a CSS custom property set on <html>.
const displayFont = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-family-display-latin',
});

const textFont = Manrope({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-family-text-latin',
});

// Arabic families: their class is only added on /ar and they are not preloaded, so English
// and French pages never download them.
const arabicDisplayFont = Noto_Naskh_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  preload: false,
  variable: '--font-family-display-arabic',
});

const arabicTextFont = Noto_Sans_Arabic({
  subsets: ['arabic'],
  display: 'swap',
  preload: false,
  variable: '--font-family-text-arabic',
});

/* ------------------------------------------------------------------ Brand values */

export const brand = {
  identity: {
    name: 'Riva',
    /** Company name in the footer and legal pages. */
    legalName: 'Riva Immobilier',
    /** Wordmark text; drawn in the display font with wide letter-spacing. */
    wordmark: 'RIVA',
    /** Short shoreline stroke under the wordmark (also the favicon's tail). */
    logoLine: {
      viewBox: '0 0 80 12',
      width: 80,
      height: 12,
      path: 'M1 8 C6 5 10 5 15 8 S24 11 29 8 L32 8 L32 4 L37 4 L37 6 L41 6 Q44 1 47 6 L50 6 L50 8 C55 5 60 5 65 8 S74 11 79 8',
    },
    /** The signature motif: a wave (the Strait) rising into rooftops, then flattening out. */
    shoreline: {
      viewBox: '0 0 480 120',
      path: 'M0 80 C40 64 80 64 120 80 S200 96 240 80 L262 80 L262 52 L292 52 L292 64 L318 64 Q336 30 354 64 L372 64 L372 80 C400 64 440 64 480 80',
      /** Faint second wave drawn under the main line. */
      echoPath: 'M0 104 C40 88 80 88 120 104 S200 120 240 104 S320 88 360 104 S440 120 480 104',
      /** The same wave without rooftops (no-results state). */
      flatPath: 'M0 80 C40 64 80 64 120 80 S200 96 240 80 S320 64 360 80 S440 96 480 80',
      /**
       * Long, low version across the whole page (footer, home hero edge): small waves either
       * side of the Tangier skyline in the middle. Its own drawing area.
       */
      wide: {
        viewBox: '0 0 1440 72',
        path: 'M0 52 C30 44 60 44 90 52 S150 60 180 52 S240 44 270 52 S330 60 360 52 S420 44 450 52 S510 60 540 52 S590 46 604 52 L616 52 L616 36 L636 36 L636 28 L654 28 L654 40 L672 40 L672 20 L677 20 L677 10 L681 4 L685 10 L685 20 L690 20 L690 40 L702 40 Q714 22 726 40 L742 40 L742 30 L764 30 L764 24 L774 24 L774 30 L790 30 L790 42 L806 42 L806 32 L824 32 L824 52 L836 52 C856 60 876 60 896 52 S956 44 986 52 S1046 60 1076 52 S1136 44 1166 52 S1226 60 1256 52 S1316 44 1346 52 S1406 60 1440 52',
      },
      strokeWidth: 1.5,
    },
  },

  /** Light palette. All text pairs pass WCAG AA on `page` and `surface`. */
  colors: {
    page: '#ffffff',
    surface: '#f7f7f5',
    text: '#141414',
    muted: '#62605b',
    border: '#e8e6e1',
    accent: '#1c2b3a',
    accentHover: '#2c4157',
    onAccent: '#ffffff',
    statusAvailable: '#1c2b3a',
    statusOffer: '#8a5a00',
    statusClosed: '#8a3b2e',
    /** Image placeholder block and its caption (demo content without a photo yet). */
    placeholder: '#ebe9e4',
    placeholderText: '#4f4d48',
    /** Dark tint laid over the hero video so white text stays readable. */
    overlay: '#141e2a',
    /** Form errors (6.9:1 on page). */
    danger: '#a3261b',
    /** Form success (5.9:1 on page). */
    success: '#2f6b47',
    /** Evening over the Strait, top to bottom: the newsletter arch (decoration, no text on it). */
    horizonSky: '#c9d8e6',
    horizonGlow: '#f6d2b5',
    horizonSun: '#eda37f',
    horizonSea: '#4f7896',
  },

  /**
   * `cssVariable` must match the `variable` option given to each loader above (next/font only
   * accepts literal options, so the name is written twice).
   */
  fonts: {
    display: {
      latin: { font: displayFont, cssVariable: '--font-family-display-latin' },
      arabic: { font: arabicDisplayFont, cssVariable: '--font-family-display-arabic' },
      fallback: 'Georgia, serif',
    },
    text: {
      latin: { font: textFont, cssVariable: '--font-family-text-latin' },
      arabic: { font: arabicTextFont, cssVariable: '--font-family-text-arabic' },
      fallback: 'system-ui, sans-serif',
    },
  },

  shape: {
    /** Sharp corners everywhere. */
    radius: 0,
    borderWidth: 1,
    /** The one soft shadow, for hover and raised states only. */
    shadow: { x: 0, y: 12, blur: 32, spread: -12, color: '#141e2a', opacity: 0.18 },
    /** Focus ring: Midnight, 2px, 2px away from the element. */
    focusRing: { width: 2, offset: 2 },
  },

  /** Demo details (invented, shown to clients as an example): replace with the agency's own. */
  contact: {
    placeholder: true,
    phone: '+212 5 39 94 27 15',
    /** Digits only, country code first (used in wa.me links). */
    whatsapp: '212661482730',
    /** The same number as people read it. */
    whatsappDisplay: '+212 6 61 48 27 30',
    email: 'contact@riva-immobilier.ma',
    offices: [
      { city: 'tangier', street: '12 Boulevard Pasteur', postalCode: '90000' },
      { city: 'marrakech', street: '45 Avenue Mohammed VI', postalCode: '40000' },
      { city: 'casablanca', street: '118 Boulevard d’Anfa', postalCode: '20000' },
    ],
    hours: [
      { days: 'mon-fri', opens: '09:30', closes: '19:00' },
      { days: 'sat', opens: '10:00', closes: '14:00' },
    ],
    social: {
      instagram: 'https://www.instagram.com/riva.immobilier',
      facebook: 'https://www.facebook.com/riva.immobilier',
      linkedin: 'https://www.linkedin.com/company/riva-immobilier',
    },
  },

  /** Time zone used for every date shown on the site. */
  timeZone: 'Africa/Casablanca',
  currency: 'MAD',
} as const;

export type Brand = typeof brand;
export type BrandColor = keyof Brand['colors'];

/* ------------------------------------------------------------------ CSS output */

/** `accentHover` → `accent-hover` */
function kebab(name: string): string {
  return name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
}

function hexToRgb(hex: string): string {
  const value = hex.replace('#', '');
  const r = Number.parseInt(value.slice(0, 2), 16);
  const g = Number.parseInt(value.slice(2, 4), 16);
  const b = Number.parseInt(value.slice(4, 6), 16);
  return `${r} ${g} ${b}`;
}

/**
 * Builds the brand's CSS custom properties.
 * Every colour also gets an `-rgb` channel variable so styles can add transparency:
 * `rgb(var(--color-overlay-rgb) / 0.4)`.
 */
export function brandCssVariables(source: Brand = brand): string {
  const { colors, fonts, shape } = source;
  const shadow = shape.shadow;

  const root: string[] = [];
  for (const [name, value] of Object.entries(colors)) {
    root.push(`--color-${kebab(name)}: ${value};`);
    root.push(`--color-${kebab(name)}-rgb: ${hexToRgb(value)};`);
  }
  root.push(
    `--font-display: var(${fonts.display.latin.cssVariable}), ${fonts.display.fallback};`,
    `--font-text: var(${fonts.text.latin.cssVariable}), ${fonts.text.fallback};`,
    `--radius: ${shape.radius}px;`,
    `--border-width: ${shape.borderWidth}px;`,
    `--shadow-raised: ${shadow.x}px ${shadow.y}px ${shadow.blur}px ${shadow.spread}px rgb(${hexToRgb(shadow.color)} / ${shadow.opacity});`,
    `--focus-ring-width: ${shape.focusRing.width}px;`,
    `--focus-ring-offset: ${shape.focusRing.offset}px;`,
    `--shoreline-stroke: ${source.identity.shoreline.strokeWidth}px;`,
  );

  // Arabic pages: Arabic families first, Latin ones after for digits and Latin words.
  const arabic = [
    `--font-display: var(${fonts.display.arabic.cssVariable}), var(${fonts.display.latin.cssVariable}), ${fonts.display.fallback};`,
    `--font-text: var(${fonts.text.arabic.cssVariable}), var(${fonts.text.latin.cssVariable}), ${fonts.text.fallback};`,
  ];

  return `:root{${root.join('')}}:root:lang(ar){${arabic.join('')}}`;
}

/** Font classes for <html>: the Latin families always, the Arabic ones only on /ar. */
export function fontClassNames(locale: string, source: Brand = brand): string {
  const { display, text } = source.fonts;
  const classes = [display.latin.font.variable, text.latin.font.variable];
  if (locale === 'ar') classes.push(display.arabic.font.variable, text.arabic.font.variable);
  return classes.join(' ');
}
