// Your projects ("quests"). Add, remove or reorder entries here.
// tier: 'main' = the ones you want people to see first, 'side' = smaller or experimental.
// status is shown as a label, so be honest: unfinished is fine.
import { asset } from '../lib/asset'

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
  /** An award or win, shown as a ribbon on the project. */
  award?: { title: string; detail: string }
  /** Everyone who built it (shown as the team). */
  team?: string[]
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
      'AI checks product listings and answers support chats',
    ],
    stack: ['React', 'TypeScript', 'Laravel', 'Flutter', 'Groq', 'Cloudflare'],
    links: [{ label: 'Visit loved-it.shop', href: 'https://loved-it.shop' }],
    images: [1, 2, 3].map((n) => asset(`images/lovedit-${n}.webp`)),
  },
  {
    id: 'reviewhub',
    title: 'ReviewHub',
    tier: 'main',
    status: 'school',
    year: 'Mar–May 2026',
    award: { title: 'Champion', detail: 'CSS Department Expo, LSPU Main Campus · May 25, 2026' },
    summary:
      'An AI-powered study platform that turns PDFs, notes and custom reviewers into structured study material: key concepts, detailed explanations and practice questions. It won the CSS department expo at LSPU Main Campus.',
    points: [
      'Upload a PDF, paste notes or build a reviewer by hand',
      'Flashcards for active recall and timed practice exams with instant feedback',
      'Library, notes, progress tracking and a study dashboard',
      'Easy, medium or hard, matched to the grade level',
    ],
    stack: ['Node.js', 'Express', 'MySQL', 'Groq'],
    team: ['Rene Tuazon', 'Mia Cambe', 'Jay Mark Del Valle'],
    links: [{ label: 'View the code on GitHub', href: 'https://github.com/httpsJMDV/basta_review_hub' }],
    images: [1, 2, 3].map((n) => asset(`images/reviewhub-${n}.webp`)),
  },
  {
    id: 'plantifier',
    title: 'PlantifierAI',
    tier: 'main',
    status: 'school',
    year: '2026',
    summary:
      'A botanical discovery platform: identify a plant from a photo, learn about it in an AI chat, keep your own collection and journal, and share finds with a community. Built as a team and presented in October 2026.',
    points: [
      'Photo identification with Pl@ntNet, and plant Q&A in a Groq-powered AI workspace',
      'Personal plant collection, notes and a growth journal',
      'Private and public discovery maps for where each plant was found',
      'Community feed, stories, messages and plant ID requests, updated live',
    ],
    stack: ['Laravel', 'React', 'TypeScript', 'Inertia', 'Tailwind CSS', 'Laravel Echo', 'Groq', 'Pl@ntNet'],
    images: [1, 2, 3, 4, 5].map((n) => asset(`images/plantifier-${n}.webp`)),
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
    images: [1, 2, 3, 4].map((n) => asset(`images/medimoms-${n}.png`)),
  },
  {
    id: 'barber',
    title: "Kuya Lito's Barbershop",
    tier: 'main',
    status: 'in-progress',
    year: '2026',
    summary: 'A website for a barbershop, with a classic, premium look.',
    points: [
      'Reusable Blade components styled with Tailwind CSS v4',
      'Scroll and entrance animations with AOS and GSAP',
      'Its own colour system: deep maroon, charcoal and brass',
    ],
    stack: ['Laravel', 'Blade', 'Tailwind CSS', 'Alpine.js', 'GSAP'],
  },
  {
    id: 'hologram',
    title: 'Hologram Glitch Band',
    tier: 'side',
    status: 'prototype',
    year: '2026',
    summary: 'Show both hands to the webcam and a glowing ribbon stretches between your fingertips, rippling as you move.',
    points: [
      'Tracks both hands in real time with MediaPipe',
      "The ribbon's corners lock onto the thumb and index fingertips",
      'Falls back to a one-hand effect when only one hand is visible',
    ],
    stack: ['Python', 'OpenCV', 'MediaPipe'],
  },
  {
    id: 'smoke-fire',
    title: 'Smoke & Fire Detector',
    tier: 'side',
    status: 'in-progress',
    year: '2026',
    summary: 'Webcam smoke and fire detection using classic computer vision, no machine-learning model. Step 1 of 4 is done.',
    points: [
      "Layered colour, motion and persistence checks, so one noisy frame can't set off an alarm",
      'A calibration view that shows exactly what the detector sees',
    ],
    stack: ['Python', 'OpenCV', 'NumPy'],
  },
  {
    id: 'nexora',
    title: 'Nexora Technologies',
    tier: 'side',
    status: 'school',
    year: '2026',
    summary: 'A company profile website, made for a client-server technologies course.',
    points: ['Made for ITST 302, Client-Server Technologies', 'Laravel 11 with Blade templates and Tailwind CSS'],
    stack: ['Laravel', 'Blade', 'Tailwind CSS'],
  },
  {
    id: 'fitness',
    title: 'Fitness Limitation',
    tier: 'side',
    status: 'personal',
    year: '2025–now',
    points: [
      'Workout programs from beginner to advanced, with an exercise timer',
      'Nutrition planning, a community feed and achievements',
      'Dark and light themes, sign-in with JWT and OTP',
    ],
    summary:
      'A fitness web app with workout programs, an exercise timer, nutrition planning and a community feed. The idea: no VIP, only consistency counts.',
    stack: ['Flask', 'MySQL', 'JavaScript', 'JWT'],
    images: [1, 2, 3, 4].map((n) => asset(`images/fitness-${n}.png`)),
  },
]
