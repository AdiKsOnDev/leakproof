import { useRef } from 'react'
import { servicesTeaser } from '../data/siteContent'
import { useCycle } from '../hooks/useCycle'
import { BrandLogo, type BrandName } from './scene/BrandLogo'
import { ArrowLink } from './ui/ArrowLink'

const stack: BrandName[] = ['figma', 'nextjs', 'react', 'typescript', 'sass', 'sanity', 'vercel', 'githubActions']

export function ServicesTeaser() {
  const stackRef = useRef<HTMLUListElement>(null)
  const held = useCycle(stackRef, stack.length, 1.8)

  return (
    <section className="services-teaser" aria-labelledby="services-teaser-heading">
      <div className="container services-teaser__layout" data-frame-reveal>
        <div className="services-teaser__copy">
          <h2 id="services-teaser-heading">{servicesTeaser.title}</h2>
          <p>{servicesTeaser.text}</p>
          <ArrowLink to="/services">See how we build websites</ArrowLink>
        </div>
        <ul className="services-teaser__stack" ref={stackRef} aria-hidden="true" data-frame-unit>
          {stack.map((brand, index) => <li className={index === held ? 'is-held' : undefined} key={brand}><BrandLogo name={brand} /></li>)}
        </ul>
      </div>
    </section>
  )
}
