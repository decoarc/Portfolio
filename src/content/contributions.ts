import type { ContributionCalendar } from '../lib/contributions.ts'
import data from './contributions.json' with { type: 'json' }

/**
 * Último calendário de contribuições salvo. `scripts/contributions.ts` o
 * regrava no build quando há token; sem token, fica o do último commit.
 */
export const contributions = data as ContributionCalendar
