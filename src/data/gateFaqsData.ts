export type FaqCategory =
  | 'All'
  | 'GATE 2027 & Eligibility'
  | 'Batches & Khazana'
  | 'YouTube & Free Prep'
  | 'Practice & Tests'
  | 'Study Strategy';

export interface FaqLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  source: string;
  question: string;
  answer: string;
  links?: FaqLink[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  'All',
  'GATE 2027 & Eligibility',
  'Batches & Khazana',
  'YouTube & Free Prep',
  'Practice & Tests',
  'Study Strategy',
];

export const GATE_FAQS: FaqItem[] = [
  {
    id: 'gate-2027-organizing-eligibility',
    category: 'GATE 2027 & Eligibility',
    source: 'IIT Madras (GATE 2027 Official)',
    question:
      'Who is organizing GATE 2027, and can 3rd-year B.Tech students appear?',
    answer:
      'IIT Madras is the organizing institute for GATE 2027. Candidates currently studying in the 3rd year or higher of an undergraduate engineering, technology, science, architecture, commerce, or arts degree (as well as graduates) are eligible to appear. A valid GATE score remains valid for 3 years from the date of result announcement.',
  },
  {
    id: 'two-paper-combinations',
    category: 'GATE 2027 & Eligibility',
    source: 'IIT Madras (GATE 2027 Official)',
    question:
      'Which two-paper combinations are allowed in GATE 2027 for CS, DA, EC, EE & ME?',
    answer:
      'You can appear for a primary paper plus one approved secondary paper: CS pairs with DA, EC, MA, ME, PH, ST, GE, or RA; DA pairs with CS, EC, EE, MA, ME, PH, ST, XE, or RA; EC pairs with CS, DA, EE, IN, PH, or RA; EE pairs with DA, EC, IN, PH, or RA; and ME pairs with AE, CS, DA, IN, NM, PI, RA, or XE. Most aspirants pick high-overlap pairs such as CS+DA, EC+EE/IN, or ME+XE/PI.',
  },
  {
    id: 'parakram-vs-shreshth',
    category: 'Batches & Khazana',
    source: 'Physics Wallah (pw.live)',
    question:
      'What is the difference between GATE Wallah Parakram and Shreshth batches?',
    answer:
      'Parakram is a 1-year intensive track built for final-year B.Tech students and graduates with 8–11 months before the exam. Shreshth is a 2-year foundation track for 2nd and 3rd-year college students, paced to run smoothly alongside university semesters and internships with extra prerequisite modules. For CS/IT & DA, batches focus on GATE, PSUs, and coding/placements; for core branches (EC, EE, ME, CE, IN), they cover GATE, ESE Prelims/Mains, and PSUs.',
    links: [
      { label: 'Explore PW GATE Batches', href: 'https://www.pw.live/gate', external: true },
    ],
  },
  {
    id: 'what-is-khazana',
    category: 'Batches & Khazana',
    source: 'pw.live & r/GATEtard',
    question: 'What is GATE Khazana and why do students recommend it?',
    answer:
      'Khazana is Physics Wallah’s pre-recorded multi-faculty lecture library included in Infinity/PRO plans or as an add-on. On r/GATEtard, students highlight Khazana as the best way to switch to another teacher’s complete subject playlist if a live class pace doesn’t match yours, or to finish core subjects ahead of schedule at your own speed.',
    links: [
      { label: 'View PW GATE Plans', href: 'https://www.pw.live/gate', external: true },
    ],
  },
  {
    id: 'regular-vs-infinity-pro',
    category: 'Batches & Khazana',
    source: 'Physics Wallah (pw.live)',
    question:
      'What do Infinity and Infinity PRO add over a standard GATE batch?',
    answer:
      'A standard batch includes live/recorded classes, class notes, DPPs, PYQ quizzes with video solutions, and the PW Doubt Engine. Infinity and PRO variants add GATE Khazana access, printed theory & GATE/ESE PYQ books, an expanded All-India Test Series (100+ mocks), and additional placement, coding, and interview guidance modules.',
    links: [
      { label: 'Compare Batches on pw.live', href: 'https://www.pw.live/gate', external: true },
    ],
  },
  {
    id: 'hinglish-vs-english',
    category: 'Batches & Khazana',
    source: 'pw.live & YouTube Comments',
    question: 'Are separate English and Hinglish GATE Wallah batches available?',
    answer:
      'Yes. GATE Wallah runs separate Hinglish and pure English batches (such as Parakram English and Shreshth English) so students across all regions can learn in the medium they are most comfortable with.',
    links: [
      {
        label: 'GATE Wallah (English) YT',
        href: 'https://www.youtube.com/@gatewallahenglish',
        external: true,
      },
      {
        label: 'GATE Wallah Main YT',
        href: 'https://www.youtube.com/@GATEWallahbyPW',
        external: true,
      },
    ],
  },
  {
    id: 'yt-vs-paid',
    category: 'YouTube & Free Prep',
    source: 'r/GATEtard & YouTube Comments',
    question:
      'Are GATE Wallah’s free YouTube playlists enough to crack GATE?',
    answer:
      'Yes—many rankers build their entire subject foundation from GATE Wallah’s free YouTube playlists (full-subject series, One-Shots, and PYQ marathons) paired with official GATE PYQs and timed mock tests. Paid batches primarily add daily structure, DPPs, doubt resolution, and Khazana archives for students who want guided accountability.',
    links: [
      { label: 'Browse Indexed Playlists', href: '/playlists' },
      {
        label: 'GATE Wallah YouTube',
        href: 'https://www.youtube.com/@GATEWallahbyPW',
        external: true,
      },
      {
        label: 'GATE Wallah CSE & DA YT',
        href: 'https://www.youtube.com/@gatewallah_cse_da',
        external: true,
      },
    ],
  },
  {
    id: 'youtube-chapters',
    category: 'YouTube & Free Prep',
    source: 'GATE Wallah YouTube Hub',
    question:
      'How do I quickly revise specific topics inside 2+ hour YouTube lectures?',
    answer:
      'Use the Learn tab on this site: every indexed GATE Wallah lecture breaks down exact chapter timestamps (weightage analysis, key derivations, and PYQ solving blocks) so you can jump straight to the exact subtopic you need without scrubbing through a 2-hour video.',
    links: [{ label: 'Open Chapter Player', href: '/playlists' }],
  },
  {
    id: 'dpp-msq-nat-pyq',
    category: 'Practice & Tests',
    source: 'pw.live & r/GATEtard',
    question:
      'How should I combine DPPs, PYQ books, and mock tests for a Top-100 rank?',
    answer:
      'Solve each lecture’s DPP immediately to lock in MCQ, MSQ (Multiple Select), and NAT (Numerical Answer Type) accuracy, then complete the last 20–30 years of official GATE PYQs topic-wise. In the final 3–4 months, take full-length 3-hour timed mock tests and maintain a dedicated error notebook to eliminate silly mistakes and conceptual gaps.',
  },
  {
    id: 'six-month-prep',
    category: 'Study Strategy',
    source: 'r/GATEtard & Topper Interviews',
    question:
      'Can I prepare for GATE in 6–8 months alongside college or a full-time job?',
    answer:
      'Yes. Working professionals and 3rd/final-year students consistently crack top AIRs in 6–8 months by prioritizing high-weightage subjects first (starting with Engineering Mathematics and General Aptitude, which together carry ~28 marks), watching recorded lectures at 1.25x–1.5x, and solving PYQs daily.',
    links: [{ label: 'Read Verified Ranker Stories', href: '/results' }],
  },
  {
    id: 'app-and-web-access',
    category: 'Study Strategy',
    source: 'Physics Wallah (pw.live)',
    question: 'Can I access GATE Wallah lectures on both mobile and laptop?',
    answer:
      'Yes. Free YouTube playlists work on any browser or the YouTube app, and PW batch classes, notes, DPPs, and tests sync across the PW web portal as well as the official Physics Wallah app on Android (Google Play) and iPhone/iPad (App Store).',
    links: [
      { label: 'PW Web Portal', href: 'https://www.pw.live/gate', external: true },
      {
        label: 'Google Play (Android)',
        href: 'https://play.google.com/store/apps/details?id=xyz.penpencil.physicswala',
        external: true,
      },
      {
        label: 'App Store (iPhone)',
        href: 'https://apps.apple.com/in/app/pw-indias-learning-platform/id1629852780',
        external: true,
      },
    ],
  },
];
