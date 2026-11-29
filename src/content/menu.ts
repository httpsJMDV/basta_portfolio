import type { Pose } from './character'

export type SectionId = 'profile' | 'quests' | 'skills' | 'journey' | 'resume' | 'contact'

// pose     = character shown on the main menu while this item is highlighted (big stage, any pose works).
// sidePose = character in the narrow gold panel on the page itself. Use a full-body (tall) pose here;
//            wide poses like 'guy-reach' only show a hand in a narrow panel.
// Every menu item has its own pose, and every page has its own side character.
export const menu: { id: SectionId; label: string; hint: string; pose: Pose; sidePose: Pose }[] = [
  { id: 'profile', label: 'Profile', hint: 'Who I am and what I do', pose: 'guy-reach', sidePose: 'guy-arms' },
  { id: 'quests', label: 'Quests', hint: "Everything I've built, finished or not", pose: 'girl-wave', sidePose: 'girl-jacket' },
  { id: 'skills', label: 'Skills', hint: 'The tools I work with', pose: 'guy-arms', sidePose: 'guy-hair' },
  { id: 'journey', label: 'Journey', hint: 'How I got here', pose: 'girl-pocket', sidePose: 'girl-pocket' },
  { id: 'resume', label: 'Resume', hint: 'Read it here or download the PDF', pose: 'guy-neck', sidePose: 'guy-neck' },
  { id: 'contact', label: 'Contact', hint: 'Say hello', pose: 'girl-salute', sidePose: 'girl-salute' },
]
