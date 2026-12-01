import { useRef, type ReactNode } from 'react'
import { useHeroIntro } from '../hooks/useHeroIntro'
import { StackScene } from './stack-scene/StackScene'

interface StackHeroProps {
  lines: string[]
  /** The row of cards laid over the front of the editor */
  cards: ReactNode
  /** One line under the heading saying what we do */
  lede?: string
  actions?: ReactNode
  /** Types the heading out inside the opening brackets, which then hold the button */
  intro?: boolean
  /** Splits the editor to show the page it builds */
  preview?: boolean
  /** The home page's opening hero: a lede under the heading, filling the first screen on phones */
  landing?: boolean
}

const lineClass = (index: number) => (index === 0 ? 'stack-hero__line stack-hero__line--quiet' : 'stack-hero__line')

function TypedHeading({ lines }: { lines: string[] }) {
  return (
    <h1 aria-label={lines.join(' ')} tabIndex={-1}>
      {lines.map((line, lineIndex) => (
        <span className={lineClass(lineIndex)} aria-hidden="true" key={line}>
          {Array.from(line).map((character, index) => <span className="stack-hero__character" key={index}>{character}</span>)}
        </span>
      ))}
    </h1>
  )
}

export function StackHero({ lines, cards, lede, actions, intro = false, preview = false, landing = false }: StackHeroProps) {
  const heroRef = useRef<HTMLElement>(null)
  useHeroIntro(heroRef, intro)

  return (
    <section className={landing ? 'stack-hero stack-hero--landing' : 'stack-hero'} ref={heroRef}>
      <div className="container stack-hero__head" data-reveal={intro ? undefined : 'rise'}>
        {intro
          ? <TypedHeading lines={lines} />
          : <h1>{lines.map((line, index) => <span className={lineClass(index)} key={line}>{line}</span>)}</h1>}
        {lede && <p className="stack-hero__lede">{lede}</p>}
        {actions && <div className="stack-hero__actions">{actions}</div>}
      </div>
      <div className="stack-hero__scene">
        <StackScene cards={cards} preview={preview} />
      </div>
    </section>
  )
}
