import type { Project } from '../../types.ts'
import { localEmailClient } from './local-email-client.ts'
import { mapAreas } from './map-areas.ts'
import { nexus } from './nexus.ts'
import { portfolio } from './portfolio.ts'
import { theAbyss } from './the-abyss.ts'
import { thirteenRows } from './thirteen-rows.ts'

/**
 * Ordem de exibição: o próprio portfólio sempre em primeiro. A home mostra os
 * primeiros (`homeProjects`); a galeria, todos.
 */
export const projectsEn: Project[] = [
  portfolio,
  nexus,
  theAbyss,
  mapAreas,
  localEmailClient,
  thirteenRows,
]
