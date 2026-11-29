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
  degree: "Bachelor's degree in Information Technology (ongoing)",
  since: '2024',
  studio: 'Del Valle Studios',
  location: 'Laguna, Philippines',
  timezone: 'Philippine Time (UTC+8)',
  status: 'Open to opportunities and collaborations',
  statusShort: 'Open to opportunities',
  photo: asset('images/profile.jpg'),
  resume: asset('resume.pdf'),
  about: [
    "I'm an Information Technology student at Laguna State Polytechnic University. I started out in front-end and graphic design, and now I build full apps: the database, the API, and the screens on web and Android.",
    "Most of what I know I learned by building. Some projects shipped, some are still half done, and every one taught me something the last one didn't.",
    "My biggest so far is Loved-IT, a live marketplace with a website, a REST API and an Android app. I'm looking for real-world work where I can help a team and keep growing.",
  ],
  goal: 'Become a full-stack developer who builds systems that real communities rely on.',
}

/** The kinds of work I do, shown as cards on the Profile page. */
export const services = [
  {
    title: 'Web apps',
    text: 'Full-stack sites: React or Blade on the front, Laravel, Flask or Express behind them, with real databases.',
    tags: ['React', 'Laravel', 'MySQL'],
  },
  {
    title: 'Mobile apps',
    text: 'Flutter apps for Android, from MediMoms Mobile to the Loved-IT app people install straight from the site.',
    tags: ['Flutter', 'Android'],
  },
  {
    title: 'UI & graphic design',
    text: 'Layouts, typography and colour that stay readable and accessible, designed before I code them.',
    tags: ['UI/UX', 'Typography', 'Figma'],
  },
  {
    title: 'Computer vision',
    text: 'Webcam experiments in Python: hand tracking effects and smoke and fire detection.',
    tags: ['OpenCV', 'MediaPipe'],
  },
]

export const contacts = [
  { label: 'Email', value: 'jaymarkdelvalle42@gmail.com', href: 'mailto:jaymarkdelvalle42@gmail.com', note: 'Best way to reach me' },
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
      { name: 'Laravel (PHP)', match: ['Laravel', 'Laravel Echo'] },
      { name: 'Flask (Python)', match: ['Flask'] },
      { name: 'Node.js & Express', match: ['Node.js', 'Express'] },
      { name: 'REST APIs', match: ['Laravel', 'Flask', 'Express'] },
      { name: 'Auth (JWT, roles)', match: ['JWT'] },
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
    group: 'Computer vision & AI',
    blurb: 'Seeing and generating',
    items: [
      { name: 'OpenCV', match: ['OpenCV'] },
      { name: 'MediaPipe', match: ['MediaPipe'] },
      { name: 'NumPy', match: ['NumPy'] },
      { name: 'AI APIs (Groq)', match: ['Groq'] },
    ],
  },
  {
    group: 'Design',
    blurb: 'Before the code',
    items: [{ name: 'UI/UX design' }, { name: 'Typography' }, { name: 'Colour theory' }, { name: 'Web accessibility' }, { name: 'SEO fundamentals' }],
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

export type JourneyKind = 'Project' | 'Education' | 'Milestone'

export const journey: { year: string; kind: JourneyKind; title: string; note: string }[] = [
  { year: '2026', kind: 'Milestone', title: 'Loved-IT goes live', note: 'Marketplace website, REST API and Android app, deployed to the cloud and presented in November.' },
  { year: '2026', kind: 'Project', title: 'PlantifierAI', note: 'Team project with real-time features, presented in October.' },
  { year: '2026', kind: 'Project', title: "Kuya Lito's Barbershop", note: 'Barbershop website with Laravel, Tailwind and GSAP. Still in progress.' },
  { year: '2026', kind: 'Project', title: 'Computer vision experiments', note: 'Hologram Glitch Band (hand tracking) and a smoke and fire detector, both in Python.' },
  { year: '2026', kind: 'Project', title: 'ReviewHub and Nexora', note: 'An AI study helper, and a company profile site for a client-server course.' },
  { year: '2025', kind: 'Project', title: 'MediMoms', note: 'Health records for midwives across 27 barangays in Santa Cruz, Laguna. Later rebuilt as desktop, web and mobile apps.' },
  { year: '2025', kind: 'Project', title: 'Fitness Limitation', note: 'Personal project under Del Valle Studios: a fitness app built on a "no VIP" idea.' },
  { year: '2024', kind: 'Education', title: 'Started IT at LSPU', note: "Bachelor's degree in Information Technology, Laguna State Polytechnic University." },
  { year: '2018', kind: 'Education', title: 'Pedro Guevara Memorial National High School', note: '2018 to 2022. Honor Roll 2018 to 2020, Best in Science 2019.' },
  { year: '2012', kind: 'Education', title: 'Santo Angel Norte Elementary School', note: '2012 to 2018. Best in Mathematics 2014, Perfect Attendance 2015.' },
]

export const awards = [
  { year: '2018–2020', title: 'Honor Roll', where: 'Pedro Guevara Memorial NHS' },
  { year: '2019', title: 'Best in Science', where: 'Pedro Guevara Memorial NHS' },
  { year: '2015', title: 'Perfect Attendance', where: 'Santo Angel Norte ES' },
  { year: '2014', title: 'Best in Mathematics', where: 'Santo Angel Norte ES' },
]
