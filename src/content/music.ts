import { asset } from '../lib/asset'

// Menu music. It only starts once the main menu has loaded (never on the title screen),
// then keeps playing on every page. Visitors can turn it off with the Music button.
//
// To change the track: put the file in public/music/ (MP3 or OGG) and update these.
export const music: { src: string | null; title: string; artist: string; credit: string | null } = {
  src: asset('music/kulay.mp3'),
  title: 'Kulay',
  artist: 'Jay Mark Del Valle',
  credit: null,
}
