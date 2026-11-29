import { asset } from '../lib/asset'

// Character poses (see-through WebP files in public/character/).
// To add one: drop the file in that folder, make its depth map, and add a line here and in depthMaps.
export const poses = {
  'guy-reach': asset('character/guy-reach.webp'),
  'guy-arms': asset('character/guy-arms.webp'),
  'guy-hair': asset('character/guy-hair.webp'),
  'guy-neck': asset('character/guy-neck.webp'),
  'girl-pocket': asset('character/girl-pocket.webp'),
  'girl-wave': asset('character/girl-wave.webp'),
  'girl-jacket': asset('character/girl-jacket.webp'),
  'girl-salute': asset('character/girl-salute.webp'),
}

export type Pose = keyof typeof poses

// Depth map per pose (grey PNG, brighter = closer to the camera), used for the 3D camera effect.
// Made with Depth Anything V2; regenerate if a pose's art changes.
export const depthMaps: Record<Pose, string> = {
  'guy-reach': asset('character/guy-reach-depth.png'),
  'guy-arms': asset('character/guy-arms-depth.png'),
  'guy-hair': asset('character/guy-hair-depth.png'),
  'guy-neck': asset('character/guy-neck-depth.png'),
  'girl-pocket': asset('character/girl-pocket-depth.png'),
  'girl-wave': asset('character/girl-wave-depth.png'),
  'girl-jacket': asset('character/girl-jacket-depth.png'),
  'girl-salute': asset('character/girl-salute-depth.png'),
}

/** Pose on the title screen. Each menu item picks its own poses in menu.ts. */
export const titlePose: Pose = 'guy-reach'

// If the art ever needs a credit, write it here, e.g. 'Character art by …'.
// It shows small on the Profile page.
export const characterCredit: string | null = null
