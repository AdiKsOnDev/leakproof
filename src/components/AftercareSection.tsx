import { newWebsiteAftercare } from '../data/siteContent'
import { CareScene } from './care-scene/CareScene'

export function AftercareSection() {
  const { title, points } = newWebsiteAftercare

  return (
    <section className="aftercare" aria-labelledby="aftercare-heading">
      <div className="container aftercare__layout">
        <div className="aftercare__copy" data-reveal="rise">
          <h2 id="aftercare-heading">{title}</h2>
          <ul className="aftercare__points" role="list">
            {points.map(({ title: pointTitle, text, icon: Icon }) => (
              <li key={pointTitle}>
                <span className="aftercare__point-icon"><Icon size={20} aria-hidden="true" /></span>
                <span><strong>{pointTitle}</strong>{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <CareScene />
      </div>
    </section>
  )
}
