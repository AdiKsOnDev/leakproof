import { servicesTeaser } from '../data/siteContent'
import { BrandLogo, type BrandName } from './scene/BrandLogo'
import { ArrowLink } from './ui/ArrowLink'

const stack: BrandName[] = ['figma', 'nextjs', 'react', 'typescript', 'sass', 'sanity', 'vercel', 'githubActions']

export function ServicesTeaser() {
  return (
    <section className="services-teaser" aria-labelledby="services-teaser-heading">
      <div className="container services-teaser__layout" data-frame-reveal>
        <div className="services-teaser__copy">
          <h2 id="services-teaser-heading">{servicesTeaser.title}</h2>
          <p>{servicesTeaser.text}</p>
          <ArrowLink to="/services">See how we build websites</ArrowLink>
        </div>
        <ul className="services-teaser__stack" aria-hidden="true" data-frame-unit>
          {stack.map((brand) => <li key={brand}><BrandLogo name={brand} /></li>)}
        </ul>
      </div>
    </section>
  )
}
