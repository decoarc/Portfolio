import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import type { Locale, SiteContent } from '../../content/types.ts'
import { ExternalLink } from '../../components/ExternalLink/ExternalLink.tsx'
import { SectionHead } from '../../components/SectionHead/SectionHead.tsx'
import { Sheet } from '../../components/Sheet/Sheet.tsx'
import {
  monthStarts,
  type ContributionCalendar,
} from '../../lib/contributions.ts'
import styles from './Activity.module.css'
import { dayLabel, numberFormat } from './dayLabel.ts'

interface ActivityProps {
  /** Posição da seção na home: o mesmo número do índice. */
  index: number
  copy: SiteContent['activity']
  calendar: ContributionCalendar
  locale: Locale
  externalHint: string
}

const HEADING_ID = 'activity-heading'
const CAPTION_ID = 'activity-total'

/** Distância (px) da borda da figura em que a dica deixa de centrar no dia. */
const EDGE = 96

interface Tip {
  text: string
  x: number
  y: number
  align: 'start' | 'center' | 'end'
}

/** Linhas com rótulo: segunda, quarta e sexta (domingo é a linha 0). */
const LABELED_ROWS = [1, 3, 5]

/**
 * Atividade: o calendário de contribuições do GitHub, redesenhado na paleta
 * do site. Ilustrativo: os dados vêm do build (`scripts/contributions.ts`) e
 * a grade é decorativa; o total, em texto, é o que a leitura de tela recebe.
 * A grade é HTML (CSS grid), não SVG: o texto dos rótulos não encolhe com a
 * largura e o contraste dele é medível. Passar o ponteiro num dia mostra a
 * contagem e a data, como no GitHub; a dica é só visual, como a grade.
 */
export function Activity({
  index,
  copy,
  calendar,
  locale,
  externalHint,
}: ActivityProps) {
  const total = numberFormat(locale).format(calendar.total)
  const figureRef = useRef<HTMLElement>(null)
  const [tip, setTip] = useState<Tip | null>(null)
  const counts = new Map(
    calendar.weeks.flatMap((week) => week.days.map((d) => [d.date, d.count])),
  )

  /** Um só ouvinte na grade: a dica segue o dia sob o ponteiro. */
  const showTip = (event: PointerEvent<HTMLDivElement>) => {
    const cell = (event.target as HTMLElement).closest<HTMLElement>(
      '[data-day]',
    )
    const figure = figureRef.current
    const date = cell?.dataset.day
    if (!cell || !figure || !date) return setTip(null)
    const box = cell.getBoundingClientRect()
    const frame = figure.getBoundingClientRect()
    const x = box.left + box.width / 2 - frame.left
    setTip({
      text: dayLabel(copy, locale, { date, count: counts.get(date) ?? 0 }),
      x,
      y: box.top - frame.top,
      align: x < EDGE ? 'start' : x > frame.width - EDGE ? 'end' : 'center',
    })
  }

  return (
    <Sheet
      tone="sheet"
      id="activity"
      labelledBy={HEADING_ID}
      className={styles.activity}
    >
      <SectionHead
        index={index}
        headingId={HEADING_ID}
        title={copy.label}
        intro={copy.intro}
      />
      <figure
        ref={figureRef}
        className={styles.figure}
        aria-labelledby={CAPTION_ID}
      >
        <div className={styles.frame}>
          <div
            className={styles.graph}
            style={{ '--weeks': calendar.weeks.length } as CSSProperties}
            aria-hidden="true"
            data-graph=""
            onPointerOver={showTip}
            onPointerLeave={() => setTip(null)}
          >
            {monthStarts(calendar).map(({ week, month }) => (
              <span
                key={`${week}-${month}`}
                className={styles.month}
                style={{ gridColumn: `${week + 2} / span 3` }}
              >
                {copy.months[month]}
              </span>
            ))}
            {LABELED_ROWS.map((row, i) => (
              <span
                key={row}
                className={styles.weekday}
                style={{ gridRow: row + 2 }}
              >
                {copy.weekdays[i]}
              </span>
            ))}
            {calendar.weeks.map((week, column) =>
              week.days.map((day) => (
                <span
                  key={day.date}
                  className={styles.cell}
                  data-level={day.level}
                  data-day={day.date}
                  style={{
                    gridColumn: column + 2,
                    gridRow: new Date(`${day.date}T00:00:00Z`).getUTCDay() + 2,
                  }}
                />
              )),
            )}
          </div>
        </div>
        {tip && (
          <span
            className={styles.tip}
            data-align={tip.align}
            style={{ left: tip.x, top: tip.y }}
            aria-hidden="true"
            data-tip=""
          >
            {tip.text}
          </span>
        )}
        <figcaption className={styles.caption}>
          <span id={CAPTION_ID} className={styles.total}>
            {copy.total.replace('{count}', total)}
          </span>
          <span className={styles.legend} aria-hidden="true">
            {copy.less}
            {[0, 1, 2, 3, 4].map((level) => (
              <span key={level} className={styles.swatch} data-level={level} />
            ))}
            {copy.more}
          </span>
          <ExternalLink
            href={`https://github.com/${calendar.login}`}
            hint={externalHint}
          >
            {copy.profile}
          </ExternalLink>
        </figcaption>
      </figure>
    </Sheet>
  )
}
