import { BookOpen } from 'lucide-react'
import brandMark from '../../../assets/favicon.svg'
import { careServices, handoverSections } from '../../data/careScene'
import { StudioWindow } from './StudioWindow'

function HandoverCard() {
  return (
    <div className="ui-card care-scene__docs">
      <div className="care-scene__card-head">
        <span className="care-scene__icon"><BookOpen /></span>
        <span><strong className="ui-card__title">Handover guide</strong><span className="ui-card__meta">README.md</span></span>
      </div>
      {handoverSections.map((section) => (
        <div className="care-scene__doc-section" key={section}>
          <span className="care-scene__doc-heading"><span>##</span> {section}</span>
          <span className="ui-card__bar" />
          <span className="ui-card__bar ui-card__bar--short" />
        </div>
      ))}
    </div>
  )
}

function CarePlanCard() {
  return (
    <div className="ui-card care-scene__plan">
      <div className="care-scene__card-head">
        <img className="care-scene__brand" src={brandMark} alt="" width="40" height="40" />
        <span><strong className="ui-card__title">Leakproof care</strong><span className="ui-card__meta">Here whenever you need us</span></span>
      </div>
      <ul className="care-scene__services">
        {careServices.map(({ title, icon: Icon }) => (
          <li key={title}><span className="care-scene__icon"><Icon /></span>{title}</li>
        ))}
      </ul>
    </div>
  )
}

export function CareScene() {
  return (
    <div className="care-scene" aria-hidden="true">
      <div>
        <StudioWindow />
        <HandoverCard />
        <CarePlanCard />
      </div>
    </div>
  )
}
