import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { siteEn } from '../../content/en/site.ts'
import { sitePt } from '../../content/pt/site.ts'
import type { ContributionCalendar } from '../../lib/contributions.ts'
import { Activity } from './Activity.tsx'
import { dayLabel } from './dayLabel.ts'

const calendar: ContributionCalendar = {
  login: 'someone',
  total: 1608,
  fetchedAt: '2026-12-22T03:00:00.000Z',
  weeks: [
    {
      days: [
        { date: '2026-12-20', count: 0, level: 0 },
        { date: '2026-12-21', count: 3, level: 2 },
        { date: '2026-12-22', count: 43, level: 4 },
      ],
    },
  ],
}

describe('Activity', () => {
  it('é a seção #activity, nomeada pelo h2, com o número no índice', () => {
    render(
      <Activity
        index={4}
        copy={siteEn.activity}
        calendar={calendar}
        locale="en"
        externalHint={siteEn.links.externalHint}
      />,
    )
    const section = screen.getByRole('region', { name: siteEn.activity.label })
    expect(section).toHaveAttribute('id', 'activity')
    expect(screen.getByText('04')).toBeInTheDocument()
  })

  it('o total vem em texto, formatado no idioma, e nomeia a figura', () => {
    const { rerender } = render(
      <Activity
        index={4}
        copy={siteEn.activity}
        calendar={calendar}
        locale="en"
        externalHint={siteEn.links.externalHint}
      />,
    )
    expect(
      screen.getByRole('figure', {
        name: '1,608 contributions in the last year',
      }),
    ).toBeInTheDocument()
    rerender(
      <Activity
        index={4}
        copy={sitePt.activity}
        calendar={calendar}
        locale="pt"
        externalHint={sitePt.links.externalHint}
      />,
    )
    expect(
      screen.getByText('1.608 contribuições no último ano'),
    ).toBeInTheDocument()
  })

  it('um quadrado por dia, na linha do dia da semana, com o nível', () => {
    const { container } = render(
      <Activity
        index={4}
        copy={siteEn.activity}
        calendar={calendar}
        locale="en"
        externalHint={siteEn.links.externalHint}
      />,
    )
    const cells = [...container.querySelectorAll<HTMLElement>('[data-day]')]
    expect(cells.map((cell) => cell.dataset.level)).toEqual(['0', '2', '4'])
    // Domingo na linha 2 da grade (a 1 é a dos meses), segunda na 3, terça na 4.
    expect(cells.map((cell) => cell.style.gridRow)).toEqual(['2', '3', '4'])
    expect(container.querySelector('[data-graph]')).toHaveAttribute(
      'aria-hidden',
      'true',
    )
  })

  it('link para o perfil, em nova aba', () => {
    render(
      <Activity
        index={4}
        copy={siteEn.activity}
        calendar={calendar}
        locale="en"
        externalHint={siteEn.links.externalHint}
      />,
    )
    const link = screen.getByRole('link', {
      name: `${siteEn.activity.profile} ${siteEn.links.externalHint}`,
    })
    expect(link).toHaveAttribute('href', 'https://github.com/someone')
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('passar o ponteiro num dia mostra contagem e data; sair esconde', () => {
    const { container } = render(
      <Activity
        index={4}
        copy={sitePt.activity}
        calendar={calendar}
        locale="pt"
        externalHint={sitePt.links.externalHint}
      />,
    )
    const day = container.querySelector('[data-day="2026-12-22"]')!
    fireEvent.pointerOver(day)
    expect(container.querySelector('[data-tip]')).toHaveTextContent(
      '43 contribuições em 22 de dezembro',
    )
    fireEvent.pointerLeave(container.querySelector('[data-graph]')!)
    expect(container.querySelector('[data-tip]')).toBeNull()
  })
})

describe('dayLabel', () => {
  it('nenhuma, uma e várias contribuições, com a data no idioma', () => {
    expect(
      dayLabel(siteEn.activity, 'en', { date: '2026-12-20', count: 0 }),
    ).toBe('No contributions on December 20')
    expect(
      dayLabel(siteEn.activity, 'en', { date: '2026-01-05', count: 1 }),
    ).toBe('1 contribution on January 5')
    expect(
      dayLabel(sitePt.activity, 'pt', { date: '2026-03-01', count: 1200 }),
    ).toBe('1.200 contribuições em 1 de março')
  })
})
