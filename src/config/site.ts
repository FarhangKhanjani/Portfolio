/**
 * Site-wide constants that are not translated.
 */
export const site = {
  repoUrl: 'https://github.com/FarhangKhanjani/Portfolio',
  links: {
    linkedin: 'https://www.linkedin.com/in/farhang-khanjani',
    github: 'https://github.com/FarhangKhanjani',
    upwork: 'https://www.upwork.com/freelancers/~0123b260743baa2213',
  },
  /**
   * Email, stored reversed and split so simple scrapers reading the HTML do not
   * find a plain address. A tiny script in ContactSection assembles it in the browser.
   */
  emailParts: { user: 'inajnahk.gnahraf', domain: 'moc.liamg' },
} as const;

/** Persian chapter markers (decorative, hidden from screen readers). */
export const persianMarkers = {
  prologue: 'آغاز', // "beginning"
  monster: '۱',
  turn: '۲',
  proof: '۳',
  why: '۴',
  vienna: 'فردا', // "tomorrow"
} as const;
