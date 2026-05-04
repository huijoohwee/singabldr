import fs from 'node:fs/promises'
import path from 'node:path'

const isDryRun = process.argv.includes('--dry-run')
const keepState = process.argv.includes('--keep-state')
const pruneVendoredGit = process.argv.includes('--prune-vendored-git')

const ARTIFACT_PATHS = [
  // top-level
  'node_modules',
  '.pnpm-store',
  '.next',
  '.vite',
  'dist',
  'build',
  'coverage',
  'logs',
  'temp',
]

const STATE_PATHS = []
const VENDORED_GIT_PATHS = []

const removePath = async (absPath) => {
  try {
    const stat = await fs.lstat(absPath)
    const kind = stat.isDirectory() ? 'dir' : 'file'
    if (isDryRun) {
      // eslint-disable-next-line no-console
      console.log(`[dry-run] remove ${kind}: ${absPath}`)
      return
    }
    await fs.rm(absPath, { recursive: stat.isDirectory(), force: true })
    // eslint-disable-next-line no-console
    console.log(`removed ${kind}: ${absPath}`)
  } catch (err) {
    // Ignore missing paths; keep command idempotent.
    const code = err && typeof err === 'object' ? err.code : null
    if (code === 'ENOENT') return
    // eslint-disable-next-line no-console
    console.warn(`skip: ${absPath} (${String(code || err)})`)
  }
}

async function main() {
  const repoRoot = process.cwd()
  const artifacts = ARTIFACT_PATHS.map((p) => String(p || '').trim()).filter(Boolean)
  const state = STATE_PATHS.map((p) => String(p || '').trim()).filter(Boolean)
  const vendoredGit = VENDORED_GIT_PATHS.map((p) => String(p || '').trim()).filter(Boolean)
  const excluded = keepState ? new Set(state) : new Set()
  const targets = pruneVendoredGit ? artifacts.concat(vendoredGit) : artifacts
  const unique = Array.from(new Set(targets)).filter((p) => !excluded.has(p))

  // eslint-disable-next-line no-console
  const modeParts = [keepState ? 'keep-state' : 'default', pruneVendoredGit ? 'prune-vendored-git' : null]
    .filter(Boolean)
    .join(', ')
  console.log(isDryRun ? `Cleaning artifacts (dry-run, ${modeParts})` : `Cleaning artifacts (${modeParts})`)
  // eslint-disable-next-line no-console
  console.log(`repo: ${repoRoot}`)

  for (let i = 0; i < unique.length; i += 1) {
    const rel = unique[i]
    const abs = path.resolve(repoRoot, rel)
    await removePath(abs)
  }
}

await main()
