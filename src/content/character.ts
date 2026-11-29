import { asset } from '../lib/asset'

// Character poses (see-through WebP files in public/character/).
// To add one: drop the file in that folder and add a line here.
export const poses = {
  'guy-reach': asset('character/guy-reach.webp'),
  'guy-arms': asset('character/guy-arms.webp'),
  'girl-pocket': asset('character/girl-pocket.webp'),
  'girl-wave': asset('character/girl-wave.webp'),
}

export type Pose = keyof typeof poses

/** Pose on the title screen. Each menu item picks its own pose in menu.ts. */
export const titlePose: Pose = 'guy-reach'

// If the art ever needs a credit, write it here, e.g. 'Character art by …'.
// It shows small on the Profile page.
export const characterCredit: string | null = null
