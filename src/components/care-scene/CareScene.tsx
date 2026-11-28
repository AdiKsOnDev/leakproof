import { BookOpen } from 'lucide-react'
import brandMark from '../../../assets/favicon.svg'
import { careServices, handoverSections } from '../../data/careScene'
import { CardHead } from '../scene/CardHead'
import { StudioWindow } from './StudioWindow'

function HandoverCard() {
  return (
    <div className="ui-card care-scene__docs">
      <CardHead icon={<BookOpen />} title="Handover guide" meta="README.md" />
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
      <CardHead icon={<img src={brandMark} alt="" width="40" height="40" />} title="Leakproof care" meta="Here whenever you need us" />
      <ul className="care-scene__services">
        {careServices.map(({ title, icon: Icon }) => (
          <li key={title}><span className="ui-card__icon"><Icon /></span>{title}</li>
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
