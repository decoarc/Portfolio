export type Locale = 'en' | 'pt'
export type ProjectType = 'verified' | 'concept'
export type ProjectStatus = 'draft' | 'preview' | 'published'
export type ProjectLinkKind = 'live' | 'repo'
export type HomeSectionId =
  | 'trajectory'
  | 'tools'
  | 'work'
  | 'activity'
  | 'approach'
  | 'about'
  | 'interests'
  | 'contact'

export interface ProjectLink {
  kind: ProjectLinkKind
  href: string
}
export interface ProjectCover {
  src: string
  alt: string
  width: number
  height: number
  /** Miniatura 800×600 (4:3); a capa guarda a proporção da captura. */
  thumbSrc?: string
  /** Legenda no case, como a das figuras. O cartão não mostra. */
  caption?: string
}
/** Imagem dentro de uma seção do case study, com legenda. */
export interface CaseFigure {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}
/** Ao menos um de `paragraphs`/`items` é não vazio. */
export interface CaseSection {
  heading: string
  paragraphs?: string[]
  items?: string[]
  /** Vêm depois do texto da seção. */
  figures?: CaseFigure[]
}

export interface Project {
  slug: string
  title: string
  type: ProjectType
  status: ProjectStatus
  /** Dado inventado para exercitar layout. Bloqueia `pnpm build`. */
  mock?: true
  summary: string
  role: string
  /** Texto livre: '2025' ou '2025–2026'. */
  year: string
  stack: string[]
  cover?: ProjectCover
  sections: CaseSection[]
  links: ProjectLink[]
}

/** Um cargo na linha do tempo da Trajetória. */
export interface ExperienceItem {
  /** Texto do período como o visitante lê: 'Out 2025 — hoje'. */
  period: string
  /** Mês de início em ISO, para `<time dateTime>`: '2025-10'. */
  start: string
  /** Cargo atual: o marcador destacado e o "hoje"/"present" no período. */
  current: boolean
  mode: string
  role: string
  company: string
  contract: string
  summary: string
  tech: string[]
}
export interface EducationItem {
  period: string
  course: string
  institution: string
}
export interface ToolGroup {
  name: string
  items: string[]
}

export interface ApproachItem {
  title: string
  body: string
  mock?: true
}
export interface ContactChannel {
  id: 'github' | 'linkedin'
  label: string
  href: string
  peek: { mark: string; note: string }
}

export interface SiteContent {
  meta: {
    homeTitle: string
    titleSuffix: string
    description: string
    ogImageAlt: string
  }
  shell: {
    skipToContent: string
    homeMark: string
    /** Nome do *outro* idioma, escrito nele: 'Português' no site EN, 'English' no PT. */
    localeSwitch: string
    footerNote: string
  }
  person: { name: string; role: string; location: string }
  hero: {
    statement: string
    ctaPrimary: string
    ctaSecondary: string
    metaLeft: string
    metaRight: string
    /** Rótulo do cubo de pontos, que troca de forma a cada clique. */
    shapeLabel: string
  }
  release: { label: string; entries: Record<HomeSectionId, string> }
  projectType: Record<ProjectType, string>
  links: { labels: Record<ProjectLinkKind, string>; externalHint: string }
  trajectory: {
    label: string
    intro: string
    experienceLabel: string
    educationLabel: string
    experience: ExperienceItem[]
    education: EducationItem[]
  }
  tools: { label: string; groups: ToolGroup[] }
  work: {
    label: string
    intro: string
    previewNote: string
    noCapture: string
    /** Link da home para a galeria com todos os projetos. */
    viewAll: string
  }
  /** Página `/projects`: a galeria com todos os projetos. */
  gallery: {
    title: string
    intro: string
    /** `description` do `<head>` da galeria. */
    description: string
    backToHome: string
  }
  /** Atividade: o calendário de contribuições do GitHub (dados no build). */
  activity: {
    label: string
    intro: string
    /** Frase do total; `{count}` vira o número formatado no idioma. */
    total: string
    /** Jan…Dez, abreviados, na ordem. */
    months: string[]
    /** Rótulos das linhas de segunda, quarta e sexta. */
    weekdays: [string, string, string]
    /** Dica ao passar o mouse num dia; `{count}` e `{date}` são trocados. */
    day: { none: string; one: string; other: string }
    less: string
    more: string
    profile: string
  }
  approach: { label: string; intro: string; items: ApproachItem[] }
  about: { label: string; lead: string; body: string }
  interests: { label: string; items: string[] }
  contact: { label: string; lead: string; channels: ContactChannel[] }
  caseStudy: {
    backToWork: string
    roleLabel: string
    yearLabel: string
    stackLabel: string
    linksLabel: string
    previewNotice: string
    conceptNotice: string
  }
  notFound: { title: string; body: string; homeLabel: string }
}

export interface LocaleContent {
  site: SiteContent
  projects: Project[]
}
