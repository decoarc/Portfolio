import type { Locale, SiteContent } from '../../content/types.ts'
import type { ContributionDay } from '../../lib/contributions.ts'

export function numberFormat(locale: Locale) {
  return new Intl.NumberFormat(locale === 'pt' ? 'pt-BR' : 'en-US')
}

/** Texto da dica de um dia: '3 contribuições em 21 de dezembro'. */
export function dayLabel(
  copy: SiteContent['activity'],
  locale: Locale,
  day: Pick<ContributionDay, 'date' | 'count'>,
): string {
  const date = new Intl.DateTimeFormat(locale === 'pt' ? 'pt-BR' : 'en-US', {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${day.date}T00:00:00Z`))
  const template =
    day.count === 0
      ? copy.day.none
      : day.count === 1
        ? copy.day.one
        : copy.day.other
  return template
    .replace('{count}', numberFormat(locale).format(day.count))
    .replace('{date}', date)
}
