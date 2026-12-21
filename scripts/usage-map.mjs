import { readdirSync, readFileSync, statSync, mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { join, basename, extname } from 'node:path'
import { execSync } from 'node:child_process'

const walk = (dir) => {
  if (!existsSync(dir)) return []
  let out = []
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) out = out.concat(walk(full))
    else out.push(full)
  }
  return out
}

const stem = (file) => basename(file, extname(file))
const read = (file) => readFileSync(file, 'utf-8')

const KIND_BY_DIR = [
  ['components/atoms/', 'atom'],
  ['components/molecules/', 'molecule'],
  ['components/organisms/', 'organism'],
  ['layouts/', 'layout'],
  ['pages/', 'sayfa'],
  ['stores/', 'store'],
  ['composables/', 'composable'],
  ['middleware/', 'middleware'],
  ['plugins/', 'eklenti'],
  ['utils/', 'yardımcı'],
]

const kindOf = (file) => {
  if (file === 'app.vue') return 'uygulama'
  const hit = KIND_BY_DIR.find(([dir]) => file.startsWith(dir))
  return hit ? hit[1] : 'diğer'
}

const labelOf = (file) => (file.startsWith('pages/') ? file.slice('pages/'.length).replace(/\.vue$/, '') : stem(file))

const sources = [
  ...walk('components'), ...walk('layouts'), ...walk('pages'), ...walk('stores'),
  ...walk('composables'), ...walk('middleware'), ...walk('plugins'), ...walk('utils'),
  ...(existsSync('app.vue') ? ['app.vue'] : []),
]
  .filter((f) => ['.vue', '.ts'].includes(extname(f)))
  .map((file) => ({ file, kind: kindOf(file), label: labelOf(file), text: read(file) }))

const of = (kind) => sources.filter((s) => s.kind === kind)
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

const group = (users) => {
  const by = {}
  for (const u of users) (by[u.kind] ??= []).push(u.label)
  const parts = Object.entries(by).map(([k, v]) => `${k}: ${[...new Set(v)].sort().join(', ')}`)
  return parts.length ? parts.join(' · ') : '— henüz kullanılmıyor —'
}

const lines = []
const unused = []
const add = (s = '') => lines.push(s)

const componentSection = (kind, title) => {
  add(`## ${title}`)
  add()
  for (const c of of(kind)) {
    const name = c.label
    const re = new RegExp(`<(${name}|${kebab(name)})(?=[\\s/>])`)
    const users = sources.filter((s) => s.file !== c.file && s.file.endsWith('.vue') && re.test(s.text))
    if (users.length === 0) unused.push(`${title}: ${name}`)
    add(`- **${name}** → ${group(users)}`)
  }
  add()
}

const exportedSection = (kind, title, pattern) => {
  add(`## ${title}`)
  add()
  for (const f of of(kind)) {
    const names = [...f.text.matchAll(pattern)].map((m) => m[1])
    for (const fn of names) {
      const users = sources.filter((s) => s.file !== f.file && s.text.includes(`${fn}(`))
      if (users.length === 0) unused.push(`${title}: ${fn}`)
      add(`- **${fn}** (${f.label}.ts) → ${group(users)}`)
    }
  }
  add()
}

const pages = of('sayfa').filter((p) => p.file.endsWith('.vue'))
const metaOf = (p) => (p.text.match(/definePageMeta\(\{[\s\S]*?\}\)/) ?? [''])[0]

add('# Kullanım Haritası')
add()
add('> `npm run harita` komutuyla otomatik üretilir. Hangi parçanın nerede kullanıldığını gösterir.')
add()

componentSection('atom', 'Atomlar')
componentSection('molecule', 'Molecule bileşenleri')
componentSection('organism', 'Organism bileşenleri')
exportedSection('store', 'Pinia store\'ları', /export const (use\w+Store)/g)
exportedSection('composable', 'Composable\'lar', /export const (use[A-Z]\w*)/g)

add('## Route middleware')
add()
for (const m of of('middleware')) {
  const name = m.label
  const users = pages.filter((p) => new RegExp(`middleware\\s*:\\s*(\\[[^\\]]*['"]${name}['"][^\\]]*\\]|['"]${name}['"])`).test(metaOf(p)))
  if (users.length === 0) unused.push(`Middleware: ${name}`)
  add(`- **${name}** → ${group(users)}`)
}
add()

add('## Layout (template) kullanımı')
add()
for (const l of of('layout')) {
  const name = l.label
  const users = pages.filter((p) => {
    const meta = metaOf(p)
    const m = meta.match(/layout\s*:\s*['"]([^'"]+)['"]/)
    return m ? m[1] === name : name === 'default'
  })
  if (users.length === 0) unused.push(`Layout: ${name}`)
  add(`- **${name}** → ${group(users)}`)
}
add()

add('## Sayfalar ve kullandıkları parçalar')
add()
const componentNames = sources.filter((s) => ['atom', 'molecule', 'organism'].includes(s.kind)).map((s) => s.label)
for (const p of pages) {
  const used = componentNames.filter((n) => new RegExp(`<(${n}|${kebab(n)})(?=[\\s/>])`).test(p.text))
  const stores = [...p.text.matchAll(/(use\w+Store)\(/g)].map((m) => m[1])
  add(`- **${p.label}** → bileşenler: ${used.join(', ') || '—'} · store: ${[...new Set(stores)].join(', ') || '—'}`)
}
add()

const count = (kind) => of(kind).length
const dynamicRoutes = pages.filter((p) => /\[[^\]]+\]/.test(p.file)).length
const api = existsSync('server-api/index.ts') ? (read('server-api/index.ts').match(/app\.get\(/g) ?? []).length : 0
const dbText = sources.map((s) => s.text).join('\n')
const collections = new Set([...dbText.matchAll(/(?:doc|collection)\(\s*\$db,\s*'([^']+)'/g)].map((m) => m[1]))
const typeCount = existsSync('types') ? walk('types').map(read).join('\n').match(/export (interface|type) /g)?.length ?? 0 : 0
let commits = 0
try {
  commits = Number(execSync('git rev-list --count HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim())
} catch {
  commits = 0
}

const checks = [
  ['Sayfa', pages.length, 15], ['Layout', count('layout'), 4], ['Atom', count('atom'), 15],
  ['Molecule', count('molecule'), 12], ['Organism', count('organism'), 8], ['Pinia store', count('store'), 5],
  ['Composable', count('composable'), 6], ['Route middleware', count('middleware'), 3],
  ['Dinamik/iç içe rota', dynamicRoutes, 4], ['Express GET ucu', api, 12],
  ['Firestore koleksiyonu', collections.size, 4], ['TypeScript tip/arayüz', typeCount, 12], ['Commit', commits, 50],
]

add('## Gereksinim kontrolü')
add()
add('| Kalem | Şu an | Asgari | Durum |')
add('|---|---|---|---|')
for (const [name, now, min] of checks) add(`| ${name} | ${now} | ${min} | ${now >= min ? 'tamam' : `eksik (${min - now})`} |`)
add()
add(`Firestore koleksiyonları: ${[...collections].join(', ') || '—'}`)
add()

mkdirSync('docs', { recursive: true })
writeFileSync('docs/KULLANIM-HARITASI.md', lines.join('\n'))

console.log('\nGereksinim kontrolü')
for (const [name, now, min] of checks) console.log(`${now >= min ? '✓' : '✗'} ${name.padEnd(24)} ${String(now).padStart(3)} / ${min}`)
if (unused.length) {
  console.log('\nHenüz hiçbir yerde kullanılmayanlar:')
  for (const u of unused) console.log(`  - ${u}`)
}
console.log('\nDosya yazıldı: docs/KULLANIM-HARITASI.md')
