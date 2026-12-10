// Sube dist/ a la rama gh-pages, que GitHub Pages publica. Uso: npm run deploy
import { execSync } from 'node:child_process'
import { cpSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const out = (cmd) => execSync(cmd).toString().trim()
const remote = out('git remote get-url origin')
const who = `-c user.name="${out('git config user.name')}" -c user.email="${out('git config user.email')}"`
const dir = mkdtempSync(join(tmpdir(), 'gh-pages-'))
const run = (cmd) => execSync(cmd, { cwd: dir, stdio: 'inherit' })

cpSync('dist', dir, { recursive: true })
writeFileSync(join(dir, '.nojekyll'), '')
run('git init -q -b gh-pages')
run('git add -A')
run(`git ${who} commit -q -m "Publicar ${new Date().toISOString().slice(0, 10)}"`)
run(`git push -q -f ${remote} gh-pages`)
rmSync(dir, { recursive: true, force: true })
console.log('Publicado. Tarda uno o dos minutos en verse.')
