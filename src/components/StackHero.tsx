import type { ReactNode } from 'react'
import { SiteIntro } from './SiteIntro'
import { StackScene } from './stack-scene/StackScene'

interface StackHeroProps {
  lines: string[]
  /** The row of cards laid over the front of the editor */
  cards: ReactNode
  actions?: ReactNode
  /** Types the heading out on a dark screen before the page appears */
  intro?: boolean
  /** Splits the editor to show the page it builds */
  preview?: boolean
}

function TypedHeading({ lines }: { lines: string[] }) {
  return (
    <h1 aria-label={lines.join(' ')} tabIndex={-1}>
      {lines.map((line) => (
        <span className="stack-hero__line" aria-hidden="true" key={line}>
          {Array.from(line).map((character, index) => <span className="stack-hero__character" key={index}>{character}</span>)}
        </span>
      ))}
    </h1>
  )
}

export function StackHero({ lines, cards, actions, intro = false, preview = false }: StackHeroProps) {
  return (
    <section className="stack-hero">
      <div className="container stack-hero__head" data-reveal={intro ? undefined : 'rise'}>
        {intro
          ? <TypedHeading lines={lines} />
          : <h1>{lines.map((line) => <span className="stack-hero__line" key={line}>{line}</span>)}</h1>}
        {actions && <div className="stack-hero__actions">{actions}</div>}
      </div>
      <div className="stack-hero__scene">
        <StackScene cards={cards} preview={preview} />
      </div>
      {intro && <SiteIntro />}
    </section>
  )
}
