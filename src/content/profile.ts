// Everything about you lives here. Edit this file to change the text on the site.
import { asset } from '../lib/asset'

export const profile = {
  name: 'Jay Mark Del Valle',
  firstName: 'Jay Mark',
  lastName: 'Del Valle',
  tag: 'JMDV',
  role: 'IT Student · Web & Mobile Developer',
  school: 'Laguna State Polytechnic University',
  location: 'Laguna, Philippines',
  photo: asset('images/profile.jpg'),
  resume: asset('resume.pdf'),
  about: [
    "I'm an IT student at Laguna State Polytechnic University. I build web and mobile apps from end to end: the database, the API, the screens people tap on.",
    'Most of what I know I learned by building. Some projects shipped, some are still half done, and every one taught me something the last one didn\'t.',
    'My biggest so far is Loved-IT, a live marketplace with a website, a REST API and an Android app.',
  ],
  goal: 'Become a full-stack developer who builds systems that real communities rely on.',
}

export const contacts = [
  { label: 'Email', value: 'jaymarkdelvalle42@gmail.com', href: 'mailto:jaymarkdelvalle42@gmail.com' },
  { label: 'GitHub', value: 'github.com/httpsJMDV', href: 'https://github.com/httpsJMDV' },
  { label: 'Facebook', value: 'facebook.com/https.JMDV', href: 'https://facebook.com/https.JMDV' },
]

export const skills = [
  { group: 'Front end', items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML & CSS', 'GSAP'] },
  { group: 'Back end', items: ['Laravel (PHP)', 'Flask (Python)', 'Node.js & Express', 'REST APIs'] },
  { group: 'Mobile', items: ['Flutter (Dart)', 'Android release builds'] },
  { group: 'Data', items: ['MySQL', 'PostgreSQL', 'Supabase'] },
  { group: 'Computer vision', items: ['OpenCV', 'MediaPipe', 'NumPy'] },
  { group: 'Tools', items: ['Git & GitHub', 'Docker', 'Cloudflare', 'Figma'] },
]

export const journey = [
  { year: '2026', title: 'Loved-IT goes live', note: 'Marketplace website, API and Android app, deployed to the cloud.' },
  { year: '2026', title: 'PlantifierAI', note: 'Team project, presented October 2026.' },
  { year: '2025', title: 'MediMoms', note: 'Health records system for midwives across 27 barangays in Santa Cruz, Laguna.' },
  { year: '2024', title: 'Started IT at LSPU', note: 'Laguna State Polytechnic University.' },
  { year: '2022', title: 'Senior High School', note: 'Laguna Senior High School, STEM strand.' },
  { year: '2018', title: 'Elementary', note: 'Santo Angel Norte Elementary School.' },
]
