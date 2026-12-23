import { describe, expect, it } from 'vitest'
import {
  monthStarts,
  toCalendar,
  type ContributionCalendar,
  type GraphqlCalendar,
} from './contributions.ts'

const source: GraphqlCalendar = {
  totalContributions: 5,
  weeks: [
    {
      contributionDays: [
        { date: '2026-01-04', contributionCount: 0, contributionLevel: 'NONE' },
        {
          date: '2026-01-05',
          contributionCount: 5,
          contributionLevel: 'FOURTH_QUARTILE',
        },
      ],
    },
  ],
}

describe('toCalendar', () => {
  it('converte a resposta da GraphQL, com os quartis em 0–4', () => {
    const calendar = toCalendar(
      'someone',
      source,
      new Date('2026-12-22T03:00:00Z'),
    )
    expect(calendar).toEqual({
      login: 'someone',
      total: 5,
      fetchedAt: '2026-12-22T03:00:00.000Z',
      weeks: [
        {
          days: [
            { date: '2026-01-04', count: 0, level: 0 },
            { date: '2026-01-05', count: 5, level: 4 },
          ],
        },
      ],
    })
  })

  it('falha com nível desconhecido em vez de inventar um', () => {
    const bad = structuredClone(source)
    bad.weeks[0].contributionDays[0].contributionLevel = 'HUGE'
    expect(() => toCalendar('someone', bad, new Date())).toThrow(/HUGE/)
  })
})

function weeksFrom(dates: string[]): ContributionCalendar {
  return {
    login: 'someone',
    total: 0,
    fetchedAt: '2026-12-22T00:00:00.000Z',
    weeks: dates.map((date) => ({ days: [{ date, count: 0, level: 0 }] })),
  }
}

describe('monthStarts', () => {
  it('marca a primeira semana de cada mês', () => {
    const calendar = weeksFrom([
      '2026-01-04',
      '2026-01-11',
      '2026-01-18',
      '2026-01-25',
      '2026-02-01',
      '2026-02-08',
      '2026-02-15',
    ])
    expect(monthStarts(calendar)).toEqual([
      { week: 0, month: 0 },
      { week: 4, month: 1 },
    ])
  })

  it('descarta um mês com menos de 3 colunas antes do seguinte', () => {
    const calendar = weeksFrom([
      '2025-12-28',
      '2026-01-04',
      '2026-01-11',
      '2026-01-18',
    ])
    expect(monthStarts(calendar)).toEqual([{ week: 1, month: 0 }])
  })
})
