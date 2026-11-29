// Files in /public, with the site's base path in front.
// On GitHub Pages the site lives at /basta_portfolio/, locally at /.
// ?v=<content hash> makes browsers load a file again whenever it changes (set in vite.config.ts).
declare const __ASSET_HASHES__: Record<string, string>

export const asset = (path: string) => {
  const file = path.replace(/^\//, '')
  const v = __ASSET_HASHES__[file]
  return import.meta.env.BASE_URL + file + (v ? `?v=${v}` : '')
}
