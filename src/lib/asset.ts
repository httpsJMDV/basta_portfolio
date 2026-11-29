// Files in /public, with the site's base path in front.
// On GitHub Pages the site lives at /basta_portfolio/, locally at /.
export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '')
