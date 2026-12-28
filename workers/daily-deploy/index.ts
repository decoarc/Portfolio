/**
 * Worker agendado (cron em wrangler.jsonc): chama o deploy hook do Cloudflare
 * Pages para o build buscar o calendário de contribuições do dia
 * (scripts/contributions.ts). A URL do hook é um secret do Worker.
 */
interface Env {
  DEPLOY_HOOK_URL?: string
}

export default {
  async scheduled(_event: unknown, env: Env): Promise<void> {
    if (!env.DEPLOY_HOOK_URL) throw new Error('falta o secret DEPLOY_HOOK_URL')
    const response = await fetch(env.DEPLOY_HOOK_URL, { method: 'POST' })
    if (!response.ok) throw new Error(`Deploy hook: HTTP ${response.status}`)
  },
}
