import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services } from '../data/siteContent'
import { pageIllustrations } from '../data/illustrations'

export function ServiceList() {
  return (
    <div className="service-list">
      {services.map((service) => (
        <Link className="service-row" key={service.slug} to={`/services/${service.slug}`} aria-labelledby={`service-${service.slug}`}>
          <div className="service-row__copy">
            <h3 id={`service-${service.slug}`}>{service.title}</h3>
            <p>{service.summary}</p>
            <span className="arrow-link">View service <ArrowUpRight size={18} aria-hidden="true" /></span>
          </div>
          <div className="service-row__image">
            <img src={pageIllustrations[service.illustration]} alt="" width="1200" height="900" loading="lazy" decoding="async" />
          </div>
        </Link>
      ))}
    </div>
  )
}
