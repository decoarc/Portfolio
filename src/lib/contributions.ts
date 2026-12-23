/**
 * Calendário de contribuições do GitHub, na forma que a seção Atividade lê.
 * O arquivo `src/content/contributions.json` é gravado por
 * `scripts/contributions.ts` no build; aqui ficam o tipo e a conversão da
 * resposta da API GraphQL, sem Node nem DOM.
 */

/** 0 = nenhuma, 1–4 = quartis do próprio GitHub. */
export type ContributionLevel = 0 | 1 | 2 | 3 | 4

export interface ContributionDay {
  /** ISO, `2026-12-22`. */
  date: string
  count: number
  level: ContributionLevel
}

export interface ContributionCalendar {
  login: string
  total: number
  /** Quando os dados foram buscados (ISO). */
  fetchedAt: string
  /** Colunas de domingo a sábado; a primeira e a última podem vir incompletas. */
  weeks: { days: ContributionDay[] }[]
}

/** Forma de `user.contributionsCollection.contributionCalendar` na GraphQL. */
export interface GraphqlCalendar {
  totalContributions: number
  weeks: {
    contributionDays: {
      date: string
      contributionCount: number
      contributionLevel: string
    }[]
  }[]
}

export const CALENDAR_QUERY = `query ($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays { date contributionCount contributionLevel }
        }
      }
    }
  }
}`

const LEVELS: Record<string, ContributionLevel> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
}

export function toCalendar(
  login: string,
  source: GraphqlCalendar,
  fetchedAt: Date,
): ContributionCalendar {
  return {
    login,
    total: source.totalContributions,
    fetchedAt: fetchedAt.toISOString(),
    weeks: source.weeks.map((week) => ({
      days: week.contributionDays.map((day) => {
        const level = LEVELS[day.contributionLevel]
        if (level === undefined)
          throw new Error(`nível desconhecido: ${day.contributionLevel}`)
        return { date: day.date, count: day.contributionCount, level }
      }),
    })),
  }
}

/** Índice da semana em que cada mês aparece pela primeira vez (rótulos do topo). */
export function monthStarts(
  calendar: ContributionCalendar,
): { week: number; month: number }[] {
  const starts: { week: number; month: number }[] = []
  let previous = -1
  calendar.weeks.forEach((week, index) => {
    const first = week.days[0]
    if (!first) return
    const month = Number(first.date.slice(5, 7)) - 1
    if (month !== previous) {
      starts.push({ week: index, month })
      previous = month
    }
  })
  // Um mês que começa colado no seguinte (menos de 3 colunas) some, como no GitHub.
  return starts.filter(
    (start, i) =>
      i === starts.length - 1 || starts[i + 1].week - start.week >= 3,
  )
}
