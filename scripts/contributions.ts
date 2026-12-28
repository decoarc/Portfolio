/**
 * Atualiza `src/content/contributions.json` com o calendário de contribuições
 * do GitHub, pela API GraphQL. Roda no começo do `pnpm build`; o Worker
 * `workers/daily-deploy` refaz o deploy do Cloudflare Pages todo dia, então o
 * gráfico da seção Atividade fica no máximo um dia atrasado.
 *
 * Token: `GH_CONTRIB_TOKEN` ou `GITHUB_TOKEN`. Sem token (build local), ou se a
 * API falhar, mantém o arquivo como está e sai com 0. A exceção é o build de
 * produção do Cloudflare Pages, que sai com 1: o último deploy continua no ar e
 * a falha aparece no painel, em vez de o gráfico congelar sem ninguém ver.
 */
import fs from 'node:fs'
import path from 'node:path'
import {
  CALENDAR_QUERY,
  toCalendar,
  type GraphqlCalendar,
} from '../src/lib/contributions.ts'

const LOGIN = 'decoarc'
const target = path.resolve(process.cwd(), 'src/content/contributions.json')
const token = process.env.GH_CONTRIB_TOKEN || process.env.GITHUB_TOKEN

// Variáveis que o Cloudflare Pages define em todo build.
const isProduction =
  process.env.CF_PAGES === '1' && process.env.CF_PAGES_BRANCH === 'main'

function keep(reason: string): never {
  if (isProduction) {
    console.error(`contributions: ${reason}; build de produção interrompido`)
    process.exit(1)
  }
  console.warn(`contributions: ${reason}; mantendo ${path.basename(target)}`)
  process.exit(0)
}

if (!token) keep('sem GH_CONTRIB_TOKEN nem GITHUB_TOKEN')

let calendar: GraphqlCalendar
try {
  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      authorization: `bearer ${token}`,
      'content-type': 'application/json',
      'user-agent': 'portfolio-build',
    },
    body: JSON.stringify({
      query: CALENDAR_QUERY,
      variables: { login: LOGIN },
    }),
    signal: AbortSignal.timeout(15_000),
  })
  if (!response.ok) keep(`HTTP ${response.status}`)
  const body = (await response.json()) as {
    data?: {
      user?: {
        contributionsCollection: { contributionCalendar: GraphqlCalendar }
      }
    }
    errors?: { message: string }[]
  }
  const found = body.data?.user?.contributionsCollection.contributionCalendar
  if (!found)
    keep(body.errors?.map((e) => e.message).join('; ') || 'resposta vazia')
  calendar = found
} catch (error) {
  keep((error as Error).message)
}

const data = toCalendar(LOGIN, calendar, new Date())
fs.writeFileSync(target, `${JSON.stringify(data)}\n`)
console.log(
  `contributions: ${data.total} contribuições em ${data.weeks.length} semanas`,
)
