import { newWebsiteConventions } from '../data/siteContent'
import { ConventionsScene } from './conventions-scene/ConventionsScene'

export function ConventionsSection() {
  const { title, intro, practices } = newWebsiteConventions

  return (
    <section className="conventions" aria-labelledby="conventions-heading">
      <div className="container conventions__head" data-reveal="rise">
        <h2 id="conventions-heading">{title}</h2>
        <p>{intro}</p>
        <ul className="visually-hidden">
          {practices.map((practice) => <li key={practice}>{practice}</li>)}
        </ul>
      </div>
      <div className="conventions__scene">
        <ConventionsScene />
      </div>
    </section>
  )
}
