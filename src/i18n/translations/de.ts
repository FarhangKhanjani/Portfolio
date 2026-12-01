import type { Dictionary } from './en';

/**
 * German UI strings. Must contain every key from en.ts (enforced by TypeScript).
 * Copy rule: no em dashes. Use colons, commas or full stops.
 */
export const de: Dictionary = {
  meta: {
    siteName: 'Farhang Khanjani',
    title: 'Farhang Khanjani | KI-Engineer, der liefert',
    description:
      'MSc-AI-Student an der JKU Linz, der funktionierende KI-Systeme von Anfang bis Ende baut. Offen für Werkstudent- und Einstiegsstellen in KI/ML, Data Science und Digitalisierung in Österreich.',
    ogImageAlt: 'Farhang Khanjani: Früher baute ich Monster in meinem Kopf. Heute baue ich Dinge, die funktionieren.',
  },
  a11y: {
    skipToContent: 'Zum Inhalt springen',
    mainNav: 'Hauptnavigation',
    menu: 'Menü',
    switchLanguage: 'Sprache wechseln',
    currentLanguage: 'aktuelle Sprache',
    opensInNewTab: '(öffnet in neuem Tab)',
  },
  nav: {
    home: 'Farhang, zurück zum Anfang',
    about: 'Geschichte',
    work: 'Projekte',
    skills: 'Skills',
    experience: 'Erfahrung',
    contact: 'Kontakt',
  },
  hero: {
    name: 'Farhang',
    headlineStart: 'Früher baute ich Monster in meinem Kopf.',
    headlineEnd: 'Heute baue ich Dinge, die funktionieren.',
    subline:
      'Ich mache aus echten Problemen funktionierende KI: Computer Vision, LLM-Pipelines und klassisches Machine Learning. Klein anfangen, testen, ausliefern.',
    caption: 'MSc AI @ JKU Linz · offen für Werkstudentenstellen in Wien, bis 20 h/Woche',
    ctaWork: 'Meine Projekte',
    ctaCv: 'Lebenslauf herunterladen',
    cvHref: '/de/lebenslauf.pdf',
    scrollCue: 'Prolog',
    imageAlt:
      'Eine Person steht in der Abenddämmerung auf einem Hügel und hält einen offenen Laptop, aus dem ein Band aus Licht in den Himmel steigt.',
  },
  story: {
    prologue: {
      label: 'Prolog',
      meta: '2017',
      headlineStart: 'Alles begann mit',
      headlineEnd: 'einem Interview.',
      body: [
        '2017 sah ich ein Interview mit dem CEO eines der größten Tech-Unternehmen im Silicon Valley. Er sprach darüber, wohin uns KI führt. Ich war gefesselt. Nicht vom Hype, sondern davon, wie klar die Zukunft aussah, wenn ich mir Raum zum Nachdenken gab.',
        'Ich wählte Technische Informatik in Teheran als meinen Weg hinein.',
      ],
    },
    monster: {
      label: 'Kapitel',
      meta: 'Das Monster',
      headlineStart: 'Jede Idee wurde zum',
      headlineEnd: 'Monster.',
      body: [
        'Programmieren habe ich nie um seiner selbst willen geliebt. Ich liebte es, Dinge zu bauen, besonders für Gesundheit und Medizin. Aber jede Idee wuchs in meinem Kopf zu einem Monster: zu groß, um anzufangen, zu groß, um fertig zu werden.',
        'Mein erstes Computer-Vision-Praktikum hat es deutlich gemacht. Wissen war nie mein Problem. Fertigwerden schon.',
      ],
      imageAlt:
        'Eine Person sitzt mit einem Laptop auf dem Boden, umgeben von einem wirbelnden Tunnel aus leuchtenden Fragmenten.',
    },
    turn: {
      label: 'Kapitel',
      meta: 'Der Wendepunkt',
      headlineStart: 'Klein liefern.',
      headlineEnd: 'Dann wachsen lassen.',
      body: [
        'Der Umzug nach Österreich hat das verändert. Weit weg von allem Vertrauten konnte ich mich nicht mehr vor mir selbst verstecken, also hörte ich auf, vor der Angst zu scheitern davonzulaufen. Heute baue ich zuerst die kleinste funktionierende Version, liefere sie aus und lasse sie dann wachsen.',
        'Ich baue mit KI, nicht nur an KI. KI-Agenten helfen mir, ein Monster in kleine Schritte zu zerlegen, Entwürfe zu schreiben und zu prüfen. Die Entscheidungen treffe ich, ich teste alles und liefere nichts aus, was ich nicht erklären kann.',
      ],
      proofBefore: 'Diese Website ist der Beweis: in kleinen Phasen gebaut, ',
      proofLink: 'jeder Commit öffentlich auf GitHub',
      proofAfter: '.',
    },
    proof: {
      label: 'Kapitel',
      meta: 'Der Beweis',
      headlineStart: 'Dinge, die',
      headlineEnd: 'funktionieren.',
      intro:
        'Echte Projekte für echte Kunden und echte Probleme, mit echten Ergebnissen und Links zur Arbeit, wo sie öffentlich ist.',
    },
    why: {
      label: 'Kapitel',
      meta: 'Das Warum',
      headlineStart: 'Warum',
      headlineEnd: 'Medizin.',
      body: [
        'Meine Mutter lebt mit Diabetes, und ich wollte schon immer verstehen, wie Körper und Gehirn funktionieren. Deshalb möchte ich dort arbeiten, wo KI auf Medizin trifft: damit Menschen besser mit Krankheiten wie ihrer leben können.',
      ],
      projectsLead: 'Zwei meiner Projekte arbeiten bereits mit Diabetes:',
      projectsJoin: 'und',
    },
    vienna: {
      label: 'Epilog',
      meta: 'Wien',
      headlineStart: 'Nächster Halt:',
      headlineEnd: 'Wien.',
      body: [
        'Seit meiner Jugend ist Wien für mich das Bild einer modernen Stadt, in der man seine Seele nicht verliert: Geschichte, Kunst und Menschen in jeder Straße. Dort möchte ich bauen.',
      ],
    },
  },
  sections: {
    comingSoon: 'Dieser Bereich entsteht gerade.',
    skills: {
      label: 'Skills',
      titleStart: 'Womit ich',
      titleEnd: 'baue.',
      learning: 'Aktuell im Aufbau',
      languages: 'Sprachen',
    },
    experience: {
      label: 'Erfahrung',
      titleStart: 'Der Weg',
      titleEnd: 'bisher.',
      work: 'Berufserfahrung',
      education: 'Ausbildung',
      present: 'heute',
    },
    contact: {
      label: 'Kontakt',
      titleStart: 'Sprechen',
      titleEnd: 'wir.',
      intro:
        'Ich suche eine Werkstudentenstelle, ein Praktikum oder eine Einstiegsstelle (bis 20 h/Woche) in KI/ML, Data Science oder Digitalisierung, am liebsten in Wien. Freelance-Projekte gerne über Upwork.',
      location: 'Wohnhaft in Linz, Österreich.',
      email: 'E-Mail',
      emailNote: 'Direkt schreiben',
      emailFallback: 'farhang.khanjani [at] gmail [dot] com',
      linkedin: 'LinkedIn',
      linkedinNote: 'Profil und Werdegang',
      github: 'GitHub',
      githubNote: 'Code und Projekte',
      upwork: 'Upwork',
      upworkNote: 'Freelance-Aufträge, 5,0-Bewertung',
      cv: 'Lebenslauf herunterladen (PDF)',
    },
  },
  legal: {
    title: 'Impressum & Datenschutz',
    description: 'Impressum (Offenlegung gemäß Mediengesetz) und Datenschutzerklärung für farhangkhanjani.com.',
    footerLink: 'Impressum & Datenschutz',
    updated: 'Stand: Dezember 2026',
    imprint: {
      title: 'Impressum',
      subtitle: 'Offenlegung gemäß § 25 Mediengesetz (MedienG)',
      ownerLabel: 'Medieninhaber',
      owner: 'Farhang Khanjani',
      residenceLabel: 'Wohnort',
      residence: 'Linz, Österreich',
      contactLabel: 'Kontakt',
      purposeLabel: 'Grundlegende Richtung',
      purpose: 'Persönliche Website mit Informationen über meine Arbeit, meine Projekte und meinen beruflichen Werdegang.',
    },
    privacy: {
      title: 'Datenschutz',
      controller: {
        title: 'Verantwortlicher',
        body: ['Farhang Khanjani, Linz, Österreich. Sie erreichen mich unter der oben genannten E-Mail-Adresse.'],
      },
      cookies: {
        title: 'Keine Cookies',
        body: [
          'Diese Website setzt keine Cookies und verwendet kein Tracking, das Sie über mehrere Besuche hinweg wiedererkennt. Schriften und Bilder werden direkt von dieser Website geladen, es gibt also keine Anfragen an Google Fonts oder ähnliche Dienste.',
        ],
      },
      hosting: {
        title: 'Hosting',
        body: [
          'Diese Website wird von Vercel Inc. gehostet. Beim Aufruf verarbeitet Vercel technische Daten, die jeder Browser übermittelt, etwa Ihre IP-Adresse, den Browsertyp, die aufgerufene Seite und den Zeitpunkt. Das ist nötig, um die Website auszuliefern und abzusichern (Art. 6 Abs. 1 lit. f DSGVO, berechtigtes Interesse). Vercel kann diese Daten auch in den USA verarbeiten.',
        ],
        linkText: 'Datenschutzerklärung von Vercel',
      },
      analytics: {
        title: 'Besucherstatistik',
        body: [
          'Ich nutze Vercel Web Analytics, um zu sehen, wie viele Menschen die Website besuchen und welche Seiten sie lesen. Laut Vercel werden dabei keine Cookies verwendet; Besuche werden über eine kurzlebige anonyme Kennung gezählt, die innerhalb von 24 Stunden verworfen wird. Sie können daher an späteren Tagen nicht wiedererkannt werden. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO, mein berechtigtes Interesse, die Nutzung der Website zu verstehen.',
        ],
      },
      email: {
        title: 'E-Mail',
        body: [
          'Wenn Sie mir schreiben, verwende ich Ihre E-Mail-Adresse und Ihre Nachricht nur, um zu antworten, und lösche sie, sobald sie dafür nicht mehr nötig sind (Art. 6 Abs. 1 lit. b und f DSGVO).',
        ],
      },
      links: {
        title: 'Links zu anderen Websites',
        body: [
          'Links zu GitHub, LinkedIn, Upwork und YouTube öffnen diese Dienste, wo deren eigene Datenschutzerklärungen gelten. Solange Sie auf dieser Website sind, wird nichts von ihnen geladen.',
        ],
      },
      rights: {
        title: 'Ihre Rechte',
        body: [
          'Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung Ihrer Daten, auf Datenübertragbarkeit sowie auf Widerspruch gegen die Verarbeitung. Schreiben Sie mir dazu an die oben genannte E-Mail-Adresse.',
          'Außerdem können Sie sich bei der österreichischen Datenschutzbehörde beschweren:',
        ],
      },
    },
  },
  footer: {
    builtWith: 'Gebaut mit Astro und einem KI-Pair-Programmer.',
    source: 'Quellcode auf GitHub',
    rights: 'Farhang',
  },
  project: {
    problem: 'Problem',
    approach: 'Ansatz',
    result: 'Ergebnis',
    stack: 'Stack',
    demo: 'Demo',
    code: 'Code',
    live: 'Live',
    back: 'Zurück zu allen Projekten',
    more: 'Weitere Projekte',
    context: { client: 'Kundenprojekt', personal: 'Eigenes Projekt', study: 'Studienprojekt' },
    inProgress: 'In Arbeit',
    links: {
      github: 'Code auf GitHub',
      video: 'Video ansehen',
      live: 'Live-Demo öffnen',
      client: 'Kundenarbeit auf Upwork',
    },
    translationPending: 'Dieses Projekt ist noch nicht übersetzt und wird daher auf Englisch angezeigt.',
  },
  notFound: {
    title: 'Seite nicht gefunden',
    body: 'Diese Seite gibt es nicht. Vielleicht wurde sie verschoben.',
    home: 'Zurück zum Start',
  },
};
