import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { contentByLocale } from '../content/index.ts'
import type { Locale } from '../content/types.ts'
import { createRoutes } from './routes.tsx'

function renderAt(url: string) {
  const router = createMemoryRouter(createRoutes(), { initialEntries: [url] })
  return render(<RouterProvider router={router} />)
}

function projectOf(locale: Locale, slug: string) {
  const project = contentByLocale[locale].projects.find(
    (item) => item.slug === slug,
  )
  if (!project) throw new Error(`projeto ausente: ${slug}`)
  return project
}

describe('case study', () => {
  it('/work/local-email-client: h1 sem aviso, título e seções', async () => {
    const { site } = contentByLocale.en
    const project = projectOf('en', 'local-email-client')
    renderAt('/work/local-email-client')
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Local Email Client',
      }),
    ).toBeVisible()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.queryByText(site.caseStudy.conceptNotice)).toBeNull()
    expect(screen.queryByText(site.caseStudy.previewNotice)).toBeNull()
    expect(document.title).toBe('Local Email Client — André Arcodaci')
    for (const section of project.sections) {
      expect(
        screen.getByRole('heading', { level: 2, name: section.heading }),
      ).toBeVisible()
    }
  })

  it('/work/local-email-client: ficha técnica como <dl>, com o repositório', async () => {
    const { site } = contentByLocale.en
    renderAt('/work/local-email-client')
    await screen.findByRole('heading', { level: 1 })
    const terms = screen.getAllByRole('term').map((term) => term.textContent)
    expect(terms).toEqual([
      site.caseStudy.roleLabel,
      site.caseStudy.yearLabel,
      site.caseStudy.stackLabel,
      site.caseStudy.linksLabel,
    ])
    expect(
      screen.getByRole('link', {
        name: `${site.links.labels.repo} ${site.links.externalHint}`,
      }),
    ).toHaveAttribute(
      'href',
      'https://github.com/decoarc/Local_Email_Client-LEC',
    )
  })

  it('/work/portfolio: figuras com legenda nas seções de destaque', async () => {
    const project = projectOf('pt', 'portfolio')
    renderAt('/pt/work/portfolio')
    await screen.findByRole('heading', { level: 1, name: 'Portfólio' })
    const figures = project.sections.flatMap((s) => s.figures ?? [])
    expect(figures).toHaveLength(2)
    for (const figure of figures) {
      const img = screen.getByRole('img', { name: figure.alt })
      expect(img).toHaveAttribute('loading', 'lazy')
      expect(img.closest('figure')).toHaveTextContent(figure.caption)
    }
  })

  it('/work/nexus: capa com legenda, figura com legenda e repositório', async () => {
    const { site } = contentByLocale.en
    const project = projectOf('en', 'nexus')
    renderAt('/work/nexus')
    await screen.findByRole('heading', { level: 1, name: 'Nexus' })
    const cover = screen.getByRole('img', { name: project.cover?.alt })
    expect(cover).toHaveAttribute('loading', 'eager')
    expect(cover.closest('figure')).toHaveTextContent(
      project.cover?.caption ?? '',
    )
    const [figure] = project.sections.flatMap((s) => s.figures ?? [])
    const img = screen.getByRole('img', { name: figure?.alt })
    expect(img.closest('figure')).toHaveTextContent(figure?.caption ?? '')
    expect(
      screen.getByRole('link', {
        name: `${site.links.labels.repo} ${site.links.externalHint}`,
      }),
    ).toHaveAttribute(
      'href',
      'https://github.com/decoarc/Nexus-Transaction-Intelligence-Platform',
    )
  })

  it('/work/map-areas: capa sem legenda fica fora de <figure>', async () => {
    const project = projectOf('en', 'map-areas')
    renderAt('/work/map-areas')
    await screen.findByRole('heading', { level: 1, name: 'Map Areas' })
    const cover = screen.getByRole('img', { name: project.cover?.alt })
    expect(cover.closest('figure')).toBeNull()
  })

  it('/work/map-areas: sem aviso, capa, demo e repositório', async () => {
    const { site } = contentByLocale.en
    const project = projectOf('en', 'map-areas')
    renderAt('/work/map-areas')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Map Areas' }),
    ).toBeVisible()
    expect(screen.queryByText(site.caseStudy.previewNotice)).toBeNull()
    expect(screen.queryByText(site.caseStudy.conceptNotice)).toBeNull()

    const cover = screen.getByRole('img', { name: project.cover?.alt })
    expect(cover).toHaveAttribute('width', '1200')
    expect(cover).toHaveAttribute('height', '900')
    expect(cover).toHaveAttribute('loading', 'eager')

    const demo = screen.getByRole('link', {
      name: `${site.links.labels.live} ${site.links.externalHint}`,
    })
    expect(demo).toHaveAttribute('href', 'https://geo-areas-php.onrender.com/')
    expect(
      screen.getByRole('link', {
        name: `${site.links.labels.repo} ${site.links.externalHint}`,
      }),
    ).toHaveAttribute('href', 'https://github.com/decoarc/geo-areas-php')
  })

  it('/pt/work/map-areas (fora da home): título e seções em PT, volta para o cartão na galeria em /pt', async () => {
    const { site } = contentByLocale.pt
    const project = projectOf('pt', 'map-areas')
    renderAt('/pt/work/map-areas')
    expect(
      await screen.findByRole('heading', { level: 1, name: project.title }),
    ).toBeVisible()
    expect(document.title).toBe(`${project.title}${site.meta.titleSuffix}`)
    for (const section of project.sections) {
      expect(
        screen.getByRole('heading', { level: 2, name: section.heading }),
      ).toBeVisible()
    }
    expect(screen.getByText(project.summary)).toBeVisible()
    expect(
      screen.getByRole('link', { name: site.caseStudy.backToWork }),
    ).toHaveAttribute('href', '/pt/projects#work-map-areas')
  })

  it('/work/portfolio (primeiro da lista): volta para a ficha na home', async () => {
    renderAt('/work/portfolio')
    expect(
      await screen.findByRole('link', {
        name: contentByLocale.en.site.caseStudy.backToWork,
      }),
    ).toHaveAttribute('href', '/#work-portfolio')
  })

  it('/work/map-areas (fora da home): volta para o cartão na galeria', async () => {
    renderAt('/work/map-areas')
    expect(
      await screen.findByRole('link', {
        name: contentByLocale.en.site.caseStudy.backToWork,
      }),
    ).toHaveAttribute('href', '/projects#work-map-areas')
  })

  it('/work/local-email-client (fora da home): volta para o cartão na galeria', async () => {
    renderAt('/work/local-email-client')
    expect(
      await screen.findByRole('link', {
        name: contentByLocale.en.site.caseStudy.backToWork,
      }),
    ).toHaveAttribute('href', '/projects#work-local-email-client')
  })

  it('/pt/work/the-abyss: volta para a ficha em /pt', async () => {
    renderAt('/pt/work/the-abyss')
    expect(
      await screen.findByRole('link', {
        name: contentByLocale.pt.site.caseStudy.backToWork,
      }),
    ).toHaveAttribute('href', '/pt#work-the-abyss')
  })

  it('/pt/work/local-email-client (fora da home): volta para o cartão na galeria em /pt', async () => {
    renderAt('/pt/work/local-email-client')
    expect(
      await screen.findByRole('link', {
        name: contentByLocale.pt.site.caseStudy.backToWork,
      }),
    ).toHaveAttribute('href', '/pt/projects#work-local-email-client')
  })

  it('o h1 recebe o foco ao abrir a página', async () => {
    renderAt('/work/local-email-client')
    const title = await screen.findByRole('heading', { level: 1 })
    expect(title).toHaveAttribute('tabindex', '-1')
    expect(title).toHaveAttribute('data-route-focus')
  })

  it('/work/..%2F dá 404', async () => {
    renderAt('/work/..%2F')
    expect(
      await screen.findByRole('heading', { name: 'Page not found' }),
    ).toBeInTheDocument()
  })

  // O Pages serve /work/Local-Email-Client de work/local-email-client.html: o app casa
  // igual, ou a hidratação trocaria o case pelo 404.
  it('/work/Local-Email-Client abre o case, sem diferenciar caixa', async () => {
    renderAt('/work/Local-Email-Client')
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Local Email Client',
      }),
    ).toBeInTheDocument()
  })
})
