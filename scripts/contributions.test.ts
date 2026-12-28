// @vitest-environment node
import { spawnSync } from 'node:child_process'
import { expect, it } from 'vitest'

/** Roda o script sem token, então ele nunca chega à rede nem grava o JSON. */
function runWithoutToken(env: Record<string, string>) {
  return spawnSync(process.execPath, ['scripts/contributions.ts'], {
    encoding: 'utf8',
    env: {
      ...process.env,
      GH_CONTRIB_TOKEN: '',
      GITHUB_TOKEN: '',
      CF_PAGES: '',
      CF_PAGES_BRANCH: '',
      ...env,
    },
  })
}

it('mantém o JSON salvo no build local', () => {
  const result = runWithoutToken({})
  expect(result.status).toBe(0)
  expect(result.stderr).toContain('mantendo contributions.json')
})

it('mantém o JSON salvo nos previews do Cloudflare', () => {
  const env = { CF_PAGES: '1', CF_PAGES_BRANCH: 'feat/x' }
  expect(runWithoutToken(env).status).toBe(0)
})

it('derruba o build de produção do Cloudflare', () => {
  const result = runWithoutToken({ CF_PAGES: '1', CF_PAGES_BRANCH: 'main' })
  expect(result.status).toBe(1)
  expect(result.stderr).toContain('GH_CONTRIB_TOKEN')
})
