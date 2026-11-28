import { newWebsiteHeadline } from '../data/siteContent'
import { StackScene } from './stack-scene/StackScene'

export function NewWebsiteHero() {
  return (
    <section className="stack-hero">
      <h1 className="container" data-reveal="rise">
        {newWebsiteHeadline.map((line) => <span className="stack-hero__line" key={line}>{line}</span>)}
      </h1>
      <div className="stack-hero__scene">
        <StackScene />
      </div>
    </section>
  )
}
