// @vitest-environment node
import { afterEach, expect, it, vi } from 'vitest'
import worker from './index.ts'

const env = { DEPLOY_HOOK_URL: 'https://hook.example/segredo' }

afterEach(() => vi.unstubAllGlobals())

it('chama o deploy hook com POST', async () => {
  const fetchMock = vi.fn(async () => new Response('{}'))
  vi.stubGlobal('fetch', fetchMock)
  await worker.scheduled(null, env)
  expect(fetchMock).toHaveBeenCalledExactlyOnceWith(env.DEPLOY_HOOK_URL, {
    method: 'POST',
  })
})

it('falha, sem expor a URL, quando o hook recusa', async () => {
  vi.stubGlobal('fetch', async () => new Response('', { status: 404 }))
  await expect(worker.scheduled(null, env)).rejects.toThrow(
    /^Deploy hook: HTTP 404$/,
  )
})

it('falha quando o secret não foi cadastrado', async () => {
  await expect(worker.scheduled(null, {})).rejects.toThrow('DEPLOY_HOOK_URL')
})
