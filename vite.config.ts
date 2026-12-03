import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Versione del service worker dal contenuto della build: hash di tutti i file
 * pubblicati (sw.js escluso) scritto in `const VERSION` di dist/sw.js. Ogni build
 * che cambia qualcosa (anche un'immagine in public/) svuota le cache vecchie dei
 * giocatori; una build identica tiene la stessa versione.
 */
function swVersion(): Plugin {
  let outDir = 'dist'
  return {
    name: 'dominio-sw-version',
    apply: 'build',
    configResolved(config) { outDir = config.build.outDir },
    closeBundle() {
      const files: string[] = []
      const walk = (dir: string) => {
        for (const name of readdirSync(dir)) {
          const path = join(dir, name)
          if (statSync(path).isDirectory()) walk(path)
          else if (relative(outDir, path) !== 'sw.js') files.push(path)
        }
      }
      walk(outDir)
      const hash = createHash('sha256')
      for (const path of files.sort()) hash.update(relative(outDir, path)).update(readFileSync(path))
      const version = `dominio-${hash.digest('hex').slice(0, 10)}`
      const swPath = join(outDir, 'sw.js')
      const sw = readFileSync(swPath, 'utf8')
      const next = sw.replace(/const VERSION = '[^']*';/, `const VERSION = '${version}';`)
      if (next === sw) throw new Error('sw.js: riga `const VERSION = \'…\';` non trovata')
      writeFileSync(swPath, next)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), swVersion()],
})
