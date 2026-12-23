import type { Project } from '../../types.ts'
import { localEmailClient } from './local-email-client.ts'
import { mapAreas } from './map-areas.ts'
import { nexus } from './nexus.ts'
import { portfolio } from './portfolio.ts'
import { theAbyss } from './the-abyss.ts'
import { thirteenRows } from './thirteen-rows.ts'

/** Mesma ordem de `en/projects/index.ts`; o teste de paridade confere. */
export const projectsPt: Project[] = [
  portfolio,
  nexus,
  theAbyss,
  mapAreas,
  localEmailClient,
  thirteenRows,
]
