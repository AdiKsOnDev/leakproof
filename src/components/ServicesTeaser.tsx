import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { servicesTeaser } from '../data/siteContent'
import { BrandLogo, type BrandName } from './scene/BrandLogo'

const stack: BrandName[] = ['figma', 'nextjs', 'react', 'typescript', 'sass', 'sanity', 'vercel', 'githubActions']

export function ServicesTeaser() {
  return (
    <section className="services-teaser" aria-labelledby="services-teaser-heading">
      <div className="container services-teaser__layout">
        <div className="services-teaser__copy" data-reveal="rise">
          <h2 id="services-teaser-heading">{servicesTeaser.title}</h2>
          <p>{servicesTeaser.text}</p>
          <Link className="button button--light" to="/services">See how we build websites <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <ul className="services-teaser__stack" aria-hidden="true">
          {stack.map((brand) => <li key={brand}><BrandLogo name={brand} /></li>)}
        </ul>
      </div>
    </section>
  )
}
