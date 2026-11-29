// Everything about you lives here. Edit this file to change the text on the site.
import { asset } from '../lib/asset'

export const profile = {
  name: 'Jay Mark Del Valle',
  firstName: 'Jay Mark',
  lastName: 'Del Valle',
  tag: 'JMDV',
  role: 'IT Student · Web & Mobile Developer',
  headline: 'I build web and mobile apps end to end, from the database to the screen people tap on.',
  school: 'Laguna State Polytechnic University',
  campus: 'Main Campus, Santa Cruz',
  degree: 'BS Information Technology',
  yearLevel: '3rd year',
  schoolYears: 'Sep 2024 – Apr 2028 (expected)',
  since: '2024',
  studio: 'Del Valle Studios',
  location: 'Laguna, Philippines',
  timezone: 'Philippine Time (UTC+8)',
  workSetup: 'On-site or hybrid, in the Philippines',
  status: 'Open to opportunities and collaborations',
  statusShort: 'Open to opportunities',
  photo: asset('images/profile.jpg'),
  resume: asset('resume.pdf'),
  about: [
    "I'm Jay Mark Del Valle, a 3rd year BS Information Technology student at Laguna State Polytechnic University (Main Campus) in Santa Cruz, Laguna. I started out in front-end and graphic design, and now I build full apps: the database, the API, and the screens on web and Android.",
    "Most of what I know I learned by building. Some projects shipped, some are still half done, and every one taught me something the last one didn't.",
    'Lately I lean into AI and automation. Loved-IT, my live marketplace, uses AI to check product listings and answer support chats, and ReviewHub turns notes and PDFs into study material. I want real-world work where I can help a team and keep growing.',
  ],
  goal: 'Become a full-stack developer who builds systems that real communities rely on.',
}

/** The five skills I most want to be known for. */
export const topSkills = ['Web development', 'Artificial intelligence', 'Machine learning', 'Prompt engineering', 'Automation']

/** Skills built up through the BS IT program at LSPU. */
export const schoolSkills = ['PHP', 'Web development', 'Software development', 'Mobile app development', 'Analytical skills', 'Graphic design']

export const experience = [
  {
    role: 'Web Developer',
    org: 'Del Valle Studios',
    year: '2025',
    when: '2025 – Present',
    text: 'Designed and built Fitness Limitation, a fitness web concept about fairness and user accountability, using front-end design principles and responsive layouts.',
  },
  {
    role: 'Web Developer',
    org: 'ReviewHub',
    year: '2026',
    when: 'Mar – May 2026',
    text: 'Designed and built ReviewHub with Rene Tuazon and Mia Cambe: an AI-powered study platform that turns notes and PDFs into structured learning material, with flashcards and timed practice exams. Champion at the CSS Department Expo, May 2026.',
  },
]

/** The kinds of work I do, shown as cards on the Profile page. */
export const services = [
  {
    title: 'Web apps',
    text: 'Full-stack sites: React or Blade on the front, Laravel, Flask or Express behind them, with real databases.',
    tags: ['React', 'Laravel', 'PHP'],
  },
  {
    title: 'Mobile apps',
    text: 'Flutter apps for Android, from MediMoms Mobile to the Loved-IT app people install straight from the site.',
    tags: ['Flutter', 'Android'],
  },
  {
    title: 'AI features',
    text: 'Putting AI models to work inside apps: listing checks, support chat, and study tools built from your notes.',
    tags: ['Prompt engineering', 'Automation'],
  },
  {
    title: 'UI & graphic design',
    text: 'Layouts, typography and colour that stay readable and accessible, designed before I code them.',
    tags: ['UI/UX', 'Typography', 'Figma'],
  },
]

export const contacts = [
  { label: 'Email', value: 'jaymarkdelvalle42@gmail.com', href: 'mailto:jaymarkdelvalle42@gmail.com', note: 'Best way to reach me' },
  {
    label: 'LinkedIn',
    value: 'in/jay-mark-del-valle-200230301',
    href: 'https://www.linkedin.com/in/jay-mark-del-valle-200230301',
    note: 'Experience and skills',
  },
  { label: 'GitHub', value: 'github.com/httpsJMDV', href: 'https://github.com/httpsJMDV', note: 'Code for my projects' },
  { label: 'Facebook', value: 'facebook.com/https.JMDV', href: 'https://facebook.com/https.JMDV', note: 'Messages welcome' },
]

/**
 * Skills, grouped. `match` lists the names used in projects.ts stacks,
 * so the Skills page can show which projects each skill was used in.
 */
export const skills: { group: string; blurb: string; items: { name: string; match?: string[] }[] }[] = [
  {
    group: 'Front end',
    blurb: 'Interfaces for the web',
    items: [
      { name: 'React', match: ['React'] },
      { name: 'TypeScript', match: ['TypeScript'] },
      { name: 'JavaScript', match: ['JavaScript', 'Alpine.js'] },
      { name: 'Tailwind CSS', match: ['Tailwind CSS'] },
      { name: 'HTML & CSS', match: ['Blade'] },
      { name: 'GSAP', match: ['GSAP'] },
    ],
  },
  {
    group: 'Back end',
    blurb: 'APIs, auth and business logic',
    items: [
      { name: 'PHP', match: ['Laravel'] },
      { name: 'Laravel', match: ['Laravel', 'Laravel Echo'] },
      { name: 'Flask (Python)', match: ['Flask'] },
      { name: 'Node.js & Express', match: ['Node.js', 'Express'] },
      { name: 'REST APIs', match: ['Laravel', 'Flask', 'Express'] },
      { name: 'Auth (JWT, roles)', match: ['JWT'] },
    ],
  },
  {
    group: 'AI & machine learning',
    blurb: 'Models inside real features',
    items: [
      { name: 'AI APIs (Groq)', match: ['Groq'] },
      { name: 'Prompt engineering', match: ['Groq'] },
      { name: 'Automation' },
      { name: 'Machine learning (MediaPipe)', match: ['MediaPipe'] },
    ],
  },
  {
    group: 'Mobile',
    blurb: 'Apps people install',
    items: [
      { name: 'Flutter (Dart)', match: ['Flutter'] },
      { name: 'Android release builds', match: ['Flutter'] },
    ],
  },
  {
    group: 'Data',
    blurb: 'Where the records live',
    items: [
      { name: 'MySQL', match: ['MySQL'] },
      { name: 'PostgreSQL & Supabase', match: ['Supabase'] },
    ],
  },
  {
    group: 'Computer vision',
    blurb: 'Seeing through a webcam',
    items: [
      { name: 'OpenCV', match: ['OpenCV'] },
      { name: 'MediaPipe', match: ['MediaPipe'] },
      { name: 'NumPy', match: ['NumPy'] },
    ],
  },
  {
    group: 'Design',
    blurb: 'Before the code',
    items: [
      { name: 'UI/UX design' },
      { name: 'Graphic design' },
      { name: 'Typography' },
      { name: 'Colour theory' },
      { name: 'Web accessibility' },
      { name: 'SEO fundamentals' },
    ],
  },
  {
    group: 'Tools',
    blurb: 'Day to day',
    items: [
      { name: 'Git & GitHub' },
      { name: 'Docker' },
      { name: 'Cloudflare', match: ['Cloudflare'] },
      { name: 'Figma' },
      { name: 'Python & Tkinter', match: ['Python', 'Tkinter'] },
    ],
  },
]

export type JourneyKind = 'Project' | 'Education' | 'Milestone' | 'Work'

export const journey: { year: string; kind: JourneyKind; title: string; note: string }[] = [
  { year: '2026', kind: 'Milestone', title: 'Loved-IT goes live', note: 'Marketplace website, REST API and Android app, deployed to the cloud and presented in November.' },
  { year: '2026', kind: 'Project', title: 'PlantifierAI', note: 'Team project with real-time features, presented in October.' },
  { year: '2026', kind: 'Project', title: "Kuya Lito's Barbershop", note: 'Barbershop website with Laravel, Tailwind and GSAP. Still in progress.' },
  { year: '2026', kind: 'Project', title: 'Computer vision experiments', note: 'Hologram Glitch Band (hand tracking) and a smoke and fire detector, both in Python.' },
  {
    year: '2026',
    kind: 'Milestone',
    title: 'Champion, CSS Department Expo',
    note: 'May 25. ReviewHub won the expo at LSPU Main Campus. Built with Rene Tuazon and Mia Cambe.',
  },
  { year: '2026', kind: 'Work', title: 'Web Developer, ReviewHub', note: 'March to May. An AI study platform with flashcards and timed practice exams.' },
  { year: '2026', kind: 'Project', title: 'Nexora Technologies', note: 'A company profile site for a client-server technologies course.' },
  { year: '2025', kind: 'Work', title: 'Web Developer, Del Valle Studios', note: 'My own label for personal projects, starting with Fitness Limitation. Still going.' },
  { year: '2025', kind: 'Project', title: 'MediMoms', note: 'Health records for midwives across 27 barangays in Santa Cruz, Laguna. Later rebuilt as desktop, web and mobile apps.' },
  { year: '2024', kind: 'Education', title: 'BS Information Technology, LSPU', note: 'Laguna State Polytechnic University, Main Campus (Santa Cruz). Started September 2024; now in 3rd year, expected to finish in 2028.' },
  { year: '2022', kind: 'Education', title: 'Laguna Senior High School', note: 'STEM strand, 2022 to 2024.' },
  { year: '2018', kind: 'Education', title: 'Pedro Guevara Memorial National High School', note: 'Junior high, 2018 to 2022. Honor Roll 2018 to 2020, Best in Science 2019.' },
  { year: '2012', kind: 'Education', title: 'Santo Angel Norte Elementary School', note: '2012 to 2018. Best in Mathematics 2014, Perfect Attendance 2015.' },
]

export const education = [
  { years: '2024 – 2028', school: 'Laguna State Polytechnic University', detail: 'BS Information Technology, Main Campus. 3rd year (expected 2028).' },
  { years: '2022 – 2024', school: 'Laguna Senior High School', detail: 'Senior high, STEM strand.' },
  { years: '2018 – 2022', school: 'Pedro Guevara Memorial National High School', detail: 'Junior high. Honor Roll, Best in Science.' },
  { years: '2012 – 2018', school: 'Santo Angel Norte Elementary School', detail: 'Best in Mathematics, Perfect Attendance.' },
]

export const awards = [
  { year: '2026', title: 'Champion, CSS Expo', where: 'LSPU Main Campus · ReviewHub' },
  { year: '2018–2020', title: 'Honor Roll', where: 'Pedro Guevara Memorial NHS' },
  { year: '2019', title: 'Best in Science', where: 'Pedro Guevara Memorial NHS' },
  { year: '2015', title: 'Perfect Attendance', where: 'Santo Angel Norte ES' },
  { year: '2014', title: 'Best in Mathematics', where: 'Santo Angel Norte ES' },
]
