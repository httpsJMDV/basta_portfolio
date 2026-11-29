export type SectionId = 'profile' | 'quests' | 'skills' | 'journey' | 'resume' | 'contact'

export const menu: { id: SectionId; label: string; hint: string }[] = [
  { id: 'profile', label: 'Profile', hint: 'Who I am and what I do.' },
  { id: 'quests', label: 'Quests', hint: "Everything I've built, finished or not." },
  { id: 'skills', label: 'Skills', hint: 'The tools I work with.' },
  { id: 'journey', label: 'Journey', hint: 'How I got here.' },
  { id: 'resume', label: 'Resume', hint: 'Download the PDF.' },
  { id: 'contact', label: 'Contact', hint: 'Say hello.' },
]
