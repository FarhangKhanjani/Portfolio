/**
 * Skills, experience and education. Source: Farhang's CV (EN and DE, November 2026).
 * Text fields are bilingual: { en, de }. Tool and technology names are not translated.
 * Copy rule: no em dashes.
 */
import type { Localized } from '@/i18n/utils';

export interface SkillGroup {
  title: Localized;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: { en: 'AI & LLMs', de: 'KI & LLMs' },
    items: ['Claude API', 'RAG pipelines', 'LangChain', 'ChromaDB', 'Vector embeddings', 'Prompt engineering', 'Image & TTS generation', 'Higgsfield'],
  },
  {
    title: { en: 'Machine learning & vision', de: 'Machine Learning & Vision' },
    items: ['scikit-learn', 'TensorFlow', 'XGBoost', 'SHAP', 'OpenCV', 'CNNs', 'Object detection', 'Feature engineering', 'Explainability'],
  },
  {
    title: { en: 'Data', de: 'Daten' },
    items: ['Python', 'SQL', 'NumPy', 'Pandas', 'SciPy', 'Matplotlib'],
  },
  {
    title: { en: 'Backend & tools', de: 'Backend & Tools' },
    items: ['FastAPI', 'Flask', 'Pydantic', 'Supabase', 'REST APIs', 'Docker', 'Git & GitHub', 'FFmpeg', 'C# / .NET'],
  },
  {
    title: { en: 'AI-assisted development', de: 'KI-gestützte Entwicklung' },
    items: ['Claude Code (daily)', 'Cursor', 'ChatGPT', 'Lovable'],
  },
];

export const currentlyLearning = ['AI agents', 'MLflow', 'PostgreSQL', 'Power BI', 'GitHub Actions'];

export const spokenLanguages: { name: Localized; level: Localized }[] = [
  { name: { en: 'English', de: 'Englisch' }, level: { en: 'fluent', de: 'fließend' } },
  { name: { en: 'German', de: 'Deutsch' }, level: { en: 'B2, improving', de: 'B2, laufende Verbesserung' } },
  { name: { en: 'Persian', de: 'Persisch' }, level: { en: 'native', de: 'Muttersprache' } },
];

export interface TimelineItem {
  title: Localized;
  org: Localized;
  place: Localized;
  /** YYYY-MM */
  start: string;
  /** YYYY-MM, or undefined while ongoing */
  end?: string;
  points: Localized[];
}

/** Newest first. */
export const experience: TimelineItem[] = [
  {
    title: { en: 'Freelance Computer Vision Engineer', de: 'Freelance Computer Vision Engineer' },
    org: { en: 'Upwork' },
    place: { en: 'Remote' },
    start: '2026-04',
    points: [
      {
        en: 'Delivered a complete PPE detection pipeline end to end in 5 days: auto-labeling, Vision Transformer training, validation and documentation.',
        de: 'Komplette PPE-Erkennungspipeline in 5 Tagen geliefert: Auto-Labeling, Training mit Vision Transformer, Validierung und Dokumentation.',
      },
      {
        en: 'Earned a 5.0 client rating for quality, clear communication and attention to detail.',
        de: '5,0-Kundenbewertung, u. a. für Qualität, klare Kommunikation und Detailgenauigkeit.',
      },
    ],
  },
  {
    title: { en: 'Web Development Intern', de: 'Praktikum Webentwicklung' },
    org: { en: 'Tehran University Accelerator' },
    place: { en: 'Tehran', de: 'Teheran' },
    start: '2024-03',
    end: '2024-06',
    points: [
      {
        en: 'Built responsive web apps with C#, .NET, HTML, CSS and Bootstrap, helped redesign 2 internal interfaces and integrated 3 REST API endpoints.',
        de: 'Responsive Webanwendungen mit C#, .NET, HTML, CSS und Bootstrap entwickelt, am Redesign von 2 internen Oberflächen mitgearbeitet und 3 REST-API-Endpunkte integriert.',
      },
    ],
  },
  {
    title: { en: 'Computer Vision Intern', de: 'Praktikum Computer Vision' },
    org: { en: 'Qeshm Voltage Company' },
    place: { en: 'Tehran', de: 'Teheran' },
    start: '2023-06',
    end: '2024-01',
    points: [
      {
        en: 'Processed and analyzed 500+ industrial images with OpenCV; automated inspection scripts cut manual review effort by about 30%.',
        de: '500+ Industriebilder mit OpenCV verarbeitet und analysiert; automatisierte Prüfskripte senkten den manuellen Prüfaufwand um ca. 30 %.',
      },
    ],
  },
];

export const education: TimelineItem[] = [
  {
    title: { en: 'M.Sc. Artificial Intelligence', de: 'M.Sc. Artificial Intelligence' },
    org: { en: 'Johannes Kepler University Linz', de: 'Johannes Kepler Universität Linz' },
    place: { en: 'Linz, Austria', de: 'Linz, Österreich' },
    start: '2024-10',
    points: [
      {
        en: 'Courses: Machine Learning, Neural Networks, Image Processing, Statistics for AI.',
        de: 'Kurse: Maschinelles Lernen, Neuronale Netze, Bildverarbeitung, Statistik für KI.',
      },
    ],
  },
  {
    title: { en: 'B.Sc. Computer Engineering', de: 'B.Sc. Computer Engineering' },
    org: { en: 'IAU, Tehran Branch' },
    place: { en: 'Tehran', de: 'Teheran' },
    start: '2019-10',
    end: '2023-10',
    points: [
      {
        en: 'Focus: programming, data structures, mathematics for computer science.',
        de: 'Schwerpunkt: Programmierung, Datenstrukturen, Mathematik für Informatik.',
      },
    ],
  },
];
