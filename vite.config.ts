import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { join, relative } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// A short content hash for every file in public/. asset() adds it as ?v=<hash>, so when a
// picture or song is replaced, browsers fetch the new one instead of showing their old copy.
function publicHashes(dir = 'public', root = dir): Record<string, string> {
  const out: Record<string, string> = {}
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name)
    if (e.isDirectory()) Object.assign(out, publicHashes(p, root))
    else out[relative(root, p).split('\\').join('/')] = createHash('sha1').update(readFileSync(p)).digest('hex').slice(0, 8)
  }
  return out
}

export default defineConfig({
  plugins: [react()],
  define: { __ASSET_HASHES__: JSON.stringify(publicHashes()) },
})
