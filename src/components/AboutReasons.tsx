import { aboutReasons } from '../data/siteContent'
import { CareCalendar } from './about/CareCalendar'

export function AboutReasons() {
  return (
    <section className="reasons" aria-labelledby="reasons-heading">
      <div className="container" data-frame-reveal>
        <div className="reasons__head">
          <h2 id="reasons-heading">{aboutReasons.title}</h2>
          <p>{aboutReasons.text}</p>
        </div>
        <ul className="reasons__bento" role="list">
          {aboutReasons.points.map(({ title, text, icon: Icon, featured }) => (
            <li className={featured ? 'reasons__tile reasons__tile--featured' : 'reasons__tile'} key={title} data-frame-unit>
              <div className="reasons__visual" aria-hidden="true">
                {featured ? <CareCalendar /> : <span className="reasons__icon"><Icon size={64} strokeWidth={1.5} /></span>}
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
