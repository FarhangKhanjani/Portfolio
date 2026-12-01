/**
 * English UI strings (source of truth for the shape of every translation).
 * Copy rule: no em dashes. Use colons, commas or full stops.
 * The story copy mirrors docs/story.md.
 */
export const en = {
  meta: {
    siteName: 'Farhang Khanjani',
    title: 'Farhang Khanjani | AI engineer who ships',
    description:
      'MSc AI student at JKU Linz building real, working AI systems end to end. Open to Werkstudent and entry-level roles in AI/ML, data science and digitalization in Austria.',
    ogImageAlt: 'Farhang Khanjani: I used to build monsters in my head. Now I build things that work.',
  },
  a11y: {
    skipToContent: 'Skip to content',
    mainNav: 'Main navigation',
    menu: 'Menu',
    switchLanguage: 'Switch language',
    currentLanguage: 'current language',
    opensInNewTab: '(opens in a new tab)',
  },
  nav: {
    home: 'Farhang, back to the start',
    about: 'Story',
    work: 'Work',
    skills: 'Skills',
    experience: 'Experience',
    contact: 'Contact',
  },
  hero: {
    name: 'Farhang',
    /** Headline, split so the second half can be set in italic. */
    headlineStart: 'I used to build monsters in my head.',
    headlineEnd: 'Now I build things that work.',
    subline:
      'I turn real problems into working AI: computer vision, LLM pipelines and classic machine learning. Small first, tested, shipped.',
    /** Bracketed narrator caption at the bottom of the hero. Holds the key facts. */
    caption: 'MSc AI @ JKU Linz · open to Werkstudent roles in Vienna, up to 20h/week',
    ctaWork: 'See my work',
    ctaCv: 'Download CV',
    cvHref: '/cv.pdf',
    scrollCue: 'Prologue',
    imageAlt:
      'A person stands on a hilltop at dusk holding an open laptop, a ribbon of light rising from the screen into the sky.',
  },
  story: {
    prologue: {
      label: 'Prologue',
      meta: '2017',
      headlineStart: 'It started with',
      headlineEnd: 'one interview.',
      body: [
        "In 2017 I watched an interview with the CEO of one of Silicon Valley's biggest tech companies, talking about where AI is taking us. I was hooked. Not by the hype, but by how clear the future looked when I gave myself space to think about it.",
        'I chose Computer Engineering in Tehran as my way in.',
      ],
    },
    monster: {
      label: 'Chapter',
      meta: 'The monster',
      headlineStart: 'Every idea grew into',
      headlineEnd: 'a monster.',
      body: [
        'I never loved programming for its own sake. I loved building things, especially for health and medicine. But every idea grew into a monster in my head: too big to start, too big to finish.',
        'My first computer vision internship made it clear. Knowing things was never my problem. Finishing was.',
      ],
      imageAlt:
        'A person sits on the ground with a laptop, surrounded by a swirling tunnel of glowing fragments.',
    },
    turn: {
      label: 'Chapter',
      meta: 'The turning point',
      headlineStart: 'Ship it small.',
      headlineEnd: 'Then let it grow.',
      body: [
        'Moving to Austria changed that. Far from everything familiar, there was nowhere to hide from myself, so I stopped running from the fear of failing. Now I build the smallest working version first, ship it, then let it grow.',
        "I build with AI, not just on it. AI agents help me break a monster into small steps, draft and review. I make the calls, test everything, and I don't ship what I can't explain.",
      ],
      proofBefore: 'This site is proof: built in small phases, ',
      proofLink: 'every commit public on GitHub',
      proofAfter: '.',
    },
    proof: {
      label: 'Chapter',
      meta: 'The proof',
      headlineStart: 'Things that',
      headlineEnd: 'work.',
      intro:
        'Real projects for real clients and real problems, with real results and links to the work wherever it is public.',
    },
    why: {
      label: 'Chapter',
      meta: 'The why',
      headlineStart: 'Why',
      headlineEnd: 'medicine.',
      body: [
        "My mom lives with diabetes, and I've always been curious about how the body and the brain work. That's why I want to work where AI meets medicine: helping people live better with diseases like hers.",
      ],
      projectsLead: 'Two of my projects already work on diabetes:',
      projectsJoin: 'and',
    },
    vienna: {
      label: 'Epilogue',
      meta: 'Vienna',
      headlineStart: 'Next stop:',
      headlineEnd: 'Vienna.',
      body: [
        "Since I was a teenager, Vienna has been my picture of a modern city where you don't lose your soul: history, art and people in every street. That's where I want to build.",
      ],
    },
  },
  sections: {
    comingSoon: 'This section is being built.',
    skills: {
      label: 'Skills',
      titleStart: 'What I',
      titleEnd: 'build with.',
      learning: 'Currently learning',
      languages: 'Languages',
    },
    experience: {
      label: 'Experience',
      titleStart: 'The path',
      titleEnd: 'so far.',
      work: 'Experience',
      education: 'Education',
      present: 'present',
    },
    contact: {
      label: 'Contact',
      titleStart: "Let's",
      titleEnd: 'talk.',
      intro:
        "I'm looking for a Werkstudent, internship or entry-level role (up to 20h/week) in AI/ML, data science or digitalization, ideally in Vienna. Freelance projects are welcome through Upwork.",
      location: 'Based in Linz, Austria.',
      email: 'Email',
      emailNote: 'Write to me directly',
      emailFallback: 'farhang.khanjani [at] gmail [dot] com',
      linkedin: 'LinkedIn',
      linkedinNote: 'Profile and experience',
      github: 'GitHub',
      githubNote: 'Code and projects',
      upwork: 'Upwork',
      upworkNote: 'Freelance work, 5.0 rating',
      cv: 'Download CV (PDF)',
    },
  },
  legal: {
    title: 'Imprint & privacy',
    description: 'Imprint (disclosure under the Austrian Media Act) and privacy information for farhangkhanjani.com.',
    footerLink: 'Imprint & privacy',
    updated: 'Last updated: December 2026',
    imprint: {
      title: 'Imprint',
      subtitle: 'Disclosure under § 25 of the Austrian Media Act (MedienG)',
      ownerLabel: 'Owner and publisher',
      owner: 'Farhang Khanjani',
      residenceLabel: 'Place of residence',
      residence: 'Linz, Austria',
      contactLabel: 'Contact',
      purposeLabel: 'Purpose of this website',
      purpose: 'Personal portfolio with information about my work, projects and professional background.',
    },
    privacy: {
      title: 'Privacy',
      controller: {
        title: 'Who is responsible',
        body: ['Farhang Khanjani, Linz, Austria. You can reach me at the email address above.'],
      },
      cookies: {
        title: 'No cookies',
        body: [
          'This website does not set cookies and does not use tracking that recognizes you across visits. Fonts and images are served from this website itself, so no requests go to Google Fonts or similar services.',
        ],
      },
      hosting: {
        title: 'Hosting',
        body: [
          'This website is hosted by Vercel Inc. When you visit, Vercel processes technical data that every browser sends, such as your IP address, browser type, the requested page and the time. This is necessary to deliver the website and keep it secure (Art. 6(1)(f) GDPR, legitimate interest). Vercel may process this data in the USA.',
        ],
        linkText: "Vercel's privacy policy",
      },
      analytics: {
        title: 'Visitor statistics',
        body: [
          'I use Vercel Web Analytics to see how many people visit and which pages they read. According to Vercel, it does not use cookies and counts visits with a short-lived anonymous identifier that is discarded within 24 hours, so you cannot be recognized on later days. Legal basis: Art. 6(1)(f) GDPR, my legitimate interest in understanding how the website is used.',
        ],
      },
      email: {
        title: 'Email',
        body: [
          'If you write to me, I use your email address and message only to reply, and delete them once they are no longer needed for that conversation (Art. 6(1)(b) and (f) GDPR).',
        ],
      },
      links: {
        title: 'Links to other websites',
        body: [
          'Links to GitHub, LinkedIn, Upwork and YouTube open those services, where their own privacy policies apply. Nothing is loaded from them while you are on this website.',
        ],
      },
      rights: {
        title: 'Your rights',
        body: [
          'You have the right to access, correct, delete or restrict the processing of your data, to data portability, and to object to processing. To use these rights, write to me at the email address above.',
          'You can also lodge a complaint with the Austrian Data Protection Authority (Datenschutzbehörde):',
        ],
      },
    },
  },
  footer: {
    builtWith: 'Built with Astro and an AI pair programmer.',
    source: 'Source on GitHub',
    rights: 'Farhang',
  },
  project: {
    problem: 'Problem',
    approach: 'Approach',
    result: 'Result',
    stack: 'Stack',
    demo: 'Demo',
    code: 'Code',
    live: 'Live',
    back: 'Back to all projects',
    more: 'More projects',
    context: { client: 'Client project', personal: 'Personal project', study: 'Study project' },
    inProgress: 'In progress',
    links: {
      github: 'Code on GitHub',
      video: 'Watch the video',
      live: 'Open the live demo',
      client: 'Client work on Upwork',
    },
    translationPending: 'This project is not translated yet, so it is shown in English.',
  },
  notFound: {
    title: 'Page not found',
    body: 'This page does not exist. Maybe it moved.',
    home: 'Back to the start',
  },
};

/** Deep shape of the English dictionary: strings stay strings, string arrays stay string arrays. */
type DeepStrings<T> = {
  [K in keyof T]: T[K] extends string ? string : T[K] extends readonly string[] ? string[] : DeepStrings<T[K]>;
};
export type Dictionary = DeepStrings<typeof en>;
