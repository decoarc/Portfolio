import { Link, useParams } from 'react-router'
import { ExternalLink } from '../components/ExternalLink/ExternalLink.tsx'
import { Sheet } from '../components/Sheet/Sheet.tsx'
import {
  caseBackHref,
  caseStudyAccess,
  findProject,
} from '../content/publication.ts'
import type { Locale } from '../content/types.ts'
import { assetUrl } from '../lib/basePath.ts'
import { canFly, markTitleFlight } from '../motion/titleFlight.ts'
import styles from './CaseStudyRoute.module.css'
import { INSTANT_SCROLL } from './navigationState.ts'
import { useContent, useLocale } from './LocaleContext.ts'
import { NotFoundRoute } from './NotFoundRoute.tsx'
import { useRouteHead } from './useRouteHead.ts'

const HEADING_ID = 'case-study-title'

/** Só monta com case acessível: `routeHead` falha para slug sem acesso. */
function CaseHead({ locale, slug }: { locale: Locale; slug: string }) {
  useRouteHead({ locale, page: 'case', slug })
  return null
}

/**
 * Case study: a ficha aberta. A ficha técnica fica no trilho de margem a
 * partir de 768px; abaixo disso, entra em linha antes do resumo.
 */
export function CaseStudyRoute() {
  const { slug } = useParams()
  const locale = useLocale()
  const { site, projects } = useContent()
  const project = findProject(projects, slug)
  const access = caseStudyAccess(project)
  if (!project || access === 'none') return <NotFoundRoute />

  const copy = site.caseStudy
  return (
    <Sheet tone="sheet" labelledBy={HEADING_ID} className={styles.page}>
      <CaseHead locale={locale} slug={project.slug} />
      <Link
        to={caseBackHref(locale, projects, project.slug)}
        state={INSTANT_SCROLL}
        className={styles.back}
        // Só o case com ficha clicável volta voando: a do preview não tem
        // link para receber o título.
        viewTransition={access === 'full' && canFly()}
        onClick={() => markTitleFlight('close')}
      >
        {copy.backToWork}
      </Link>

      <header className={styles.head}>
        {access === 'preview' && (
          <p className={styles.notice}>{copy.previewNotice}</p>
        )}
        <p className={styles.type}>{site.projectType[project.type]}</p>
        <h1
          id={HEADING_ID}
          className={styles.title}
          tabIndex={-1}
          data-route-focus
        >
          <span className={styles.titleText}>{project.title}</span>
        </h1>
        {project.type === 'concept' && (
          <p className={styles.notice}>{copy.conceptNotice}</p>
        )}
      </header>

      <div className={styles.body}>
        <dl className={styles.facts}>
          <div className={styles.fact}>
            <dt>{copy.roleLabel}</dt>
            <dd>{project.role}</dd>
          </div>
          <div className={styles.fact}>
            <dt>{copy.yearLabel}</dt>
            <dd>{project.year}</dd>
          </div>
          <div className={styles.fact}>
            <dt>{copy.stackLabel}</dt>
            {project.stack.map((item) => (
              <dd key={item} className={styles.stackItem}>
                {item}
              </dd>
            ))}
          </div>
          {project.links.length > 0 && (
            <div className={styles.fact}>
              <dt>{copy.linksLabel}</dt>
              {project.links.map((link) => (
                <dd key={link.href} className={styles.linkItem}>
                  <ExternalLink href={link.href} hint={site.links.externalHint}>
                    {site.links.labels[link.kind]}
                  </ExternalLink>
                </dd>
              ))}
            </div>
          )}
        </dl>

        <div className={styles.text}>
          <p className={styles.summary}>{project.summary}</p>
          {project.cover &&
            (project.cover.caption ? (
              <figure className={styles.coverFigure}>
                <img
                  className={styles.cover}
                  src={assetUrl(project.cover.src)}
                  alt={project.cover.alt}
                  width={project.cover.width}
                  height={project.cover.height}
                  loading="eager"
                />
                <figcaption>{project.cover.caption}</figcaption>
              </figure>
            ) : (
              <img
                className={styles.cover}
                src={assetUrl(project.cover.src)}
                alt={project.cover.alt}
                width={project.cover.width}
                height={project.cover.height}
                loading="eager"
              />
            ))}
          {project.sections.map((section) => (
            <section key={section.heading} className={styles.section}>
              <h2 className={styles.sectionTitle}>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.items && section.items.length > 0 && (
                <ul className={styles.items}>
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.figures?.map((figure) => (
                <figure key={figure.src} className={styles.figure}>
                  <img
                    src={assetUrl(figure.src)}
                    alt={figure.alt}
                    width={figure.width}
                    height={figure.height}
                    loading="lazy"
                  />
                  <figcaption>{figure.caption}</figcaption>
                </figure>
              ))}
            </section>
          ))}
        </div>
      </div>
    </Sheet>
  )
}
