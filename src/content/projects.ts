// Your projects ("quests"). Add, remove or reorder entries here.
// tier: 'main' = the ones you want people to see first, 'side' = smaller or experimental.
// status is shown as a label, so be honest: unfinished is fine.

export type Status = 'live' | 'school' | 'personal' | 'prototype' | 'in-progress'

export const statusLabel: Record<Status, string> = {
  live: 'Live',
  school: 'School project',
  personal: 'Personal project',
  prototype: 'Prototype',
  'in-progress': 'In progress',
}

export interface Quest {
  id: string
  title: string
  tier: 'main' | 'side'
  status: Status
  year?: string
  summary: string
  points?: string[]
  stack: string[]
  links?: { label: string; href: string }[]
  images?: string[]
}

export const quests: Quest[] = [
  {
    id: 'loved-it',
    title: 'Loved-IT',
    tier: 'main',
    status: 'live',
    year: '2026',
    summary:
      'A Philippine online marketplace. Buyers, sellers, riders, hub staff and courier companies all work on the same order and delivery system.',
    points: [
      'Website, REST API and an Android app that installs from the site',
      'Cash on delivery and GCash checkout',
      'Courier branches nationwide, with hub-to-hub transfers',
    ],
    stack: ['React', 'TypeScript', 'Laravel', 'Flutter', 'Cloudflare'],
    links: [{ label: 'Visit loved-it.shop', href: 'https://loved-it.shop' }],
  },
  {
    id: 'plantifier',
    title: 'PlantifierAI',
    tier: 'main',
    status: 'school',
    year: '2026',
    summary: 'A plant workspace built with a team and presented in October 2026.',
    stack: ['Laravel', 'React', 'TypeScript', 'Tailwind CSS', 'Laravel Echo'],
  },
  {
    id: 'medimoms',
    title: 'MediMoms',
    tier: 'main',
    status: 'school',
    year: '2024–2025',
    summary:
      'Health records for midwives in Santa Cruz, Laguna: immunization, family planning, maternal care and senior citizen care across 27 barangays.',
    points: [
      'Built three times: a desktop app, a web app, then a mobile app',
      'Admin and midwife roles, up to 3 barangays per midwife',
      'Excel and PDF export, audit log',
    ],
    stack: ['Python', 'Tkinter', 'Flask', 'Supabase', 'React', 'Laravel', 'Flutter'],
    images: ['/images/medimoms-1.png', '/images/medimoms-2.png', '/images/medimoms-3.png', '/images/medimoms-4.png'],
  },
  {
    id: 'barber',
    title: "Kuya Lito's Barbershop",
    tier: 'main',
    status: 'in-progress',
    summary: 'A website for a barbershop, with a classic, premium look.',
    stack: ['Laravel', 'Blade', 'Tailwind CSS', 'Alpine.js', 'GSAP'],
  },
  {
    id: 'hologram',
    title: 'Hologram Glitch Band',
    tier: 'side',
    status: 'prototype',
    summary: 'Show both hands to the webcam and a glowing ribbon stretches between your fingertips, rippling as you move.',
    stack: ['Python', 'OpenCV', 'MediaPipe'],
  },
  {
    id: 'smoke-fire',
    title: 'Smoke & Fire Detector',
    tier: 'side',
    status: 'in-progress',
    summary: 'Webcam smoke and fire detection using classic computer vision, no machine-learning model. Step 1 of 4 is done.',
    stack: ['Python', 'OpenCV', 'NumPy'],
  },
  {
    id: 'reviewhub',
    title: 'ReviewHub',
    tier: 'side',
    status: 'prototype',
    summary: 'Turns study notes and PDFs into reviewers, flashcards and practice exams using AI.',
    stack: ['Node.js', 'Express', 'MySQL', 'Groq'],
  },
  {
    id: 'nexora',
    title: 'Nexora Technologies',
    tier: 'side',
    status: 'school',
    summary: 'A company profile website, made for a client-server technologies course.',
    stack: ['Laravel', 'Blade', 'Tailwind CSS'],
  },
  {
    id: 'fitness',
    title: 'Fitness Limitation',
    tier: 'side',
    status: 'personal',
    summary:
      'A fitness web app with workout programs, an exercise timer, nutrition planning and a community feed. The idea: no VIP, only consistency counts.',
    stack: ['Flask', 'MySQL', 'JavaScript', 'JWT'],
    images: ['/images/fitness-1.png', '/images/fitness-2.png', '/images/fitness-3.png', '/images/fitness-4.png'],
  },
]
