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

/**
 * Big markers in the chapter margin: Roman numerals for chapters, a light
 * "spark" for the prologue and epilogue. Decorative; the label carries the number
 * for screen readers.
 */
export const chapterMarkers = {
  prologue: 'spark',
  monster: 'I',
  turn: 'II',
  proof: 'III',
  why: 'IV',
  vienna: 'spark',
} as const;
