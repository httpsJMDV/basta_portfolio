// Menu music. It only starts once the main menu has loaded (never on the title screen),
// then keeps playing on every page. Visitors can turn it off with the Music button.
//
// To add a track: put the file in public/music/ (MP3 or OGG), then set
//   src: asset('music/menu.mp3')      (and add: import { asset } from '../lib/asset')
// Use a track you're allowed to put on a website (for example from Pixabay Music),
// and fill in `credit` if its licence asks for one.
export const music: { src: string | null; title: string; artist: string; credit: string | null } = {
  src: null,
  title: '',
  artist: '',
  credit: null,
}
