import type { Pose } from './character'

export type SectionId = 'profile' | 'quests' | 'skills' | 'journey' | 'resume' | 'contact'

// pose = which character pose shows while this item is highlighted.
export const menu: { id: SectionId; label: string; hint: string; pose: Pose }[] = [
  { id: 'profile', label: 'Profile', hint: 'Who I am and what I do.', pose: 'guy-reach' },
  { id: 'quests', label: 'Quests', hint: "Everything I've built, finished or not.", pose: 'girl-wave' },
  { id: 'skills', label: 'Skills', hint: 'The tools I work with.', pose: 'guy-arms' },
  { id: 'journey', label: 'Journey', hint: 'How I got here.', pose: 'girl-pocket' },
  { id: 'resume', label: 'Resume', hint: 'Download the PDF.', pose: 'guy-reach' },
  { id: 'contact', label: 'Contact', hint: 'Say hello.', pose: 'girl-wave' },
]
