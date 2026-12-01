import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { useCursorPreview } from '../hooks/useCursorPreview'
import { ArrowLink } from './ui/ArrowLink'
import { ProjectImage } from './work/ProjectEvidence'
import { ProjectLogo } from './work/ProjectLogo'

const featured = projects.find((project) => project.featured) ?? projects[0]
const others = projects.filter((project) => project !== featured)

function FeaturedResult() {
  const { traffic } = featured
  if (!traffic) return null

  return (
    <figure className="featured-work__result" data-frame-unit>
      <p>
        <span className="visually-hidden">{`From ${traffic.before} to ${traffic.after.replace('~', 'about ')}`}</span>
        <span aria-hidden="true">{traffic.before}</span>
        <ArrowRight aria-hidden="true" strokeWidth={1.4} />
        <span aria-hidden="true">{traffic.after}</span>
      </p>
      <figcaption>{traffic.label} after the rebuild. {traffic.source}</figcaption>
    </figure>
  )
}

export function RecentWork() {
  const listRef = useRef<HTMLUListElement>(null)
  const previewRef = useRef<HTMLDivElement>(null)
  useCursorPreview(listRef, previewRef)
  const featuredPath = `/work/${featured.slug}`

  return (
    <section className="recent-work" aria-labelledby="recent-work-heading">
      <div className="container" data-frame-reveal>
        <header className="recent-work__head">
          <h2 id="recent-work-heading">Recent work</h2>
          <p>A rebuild for a client, and two concepts drawn for Dubai businesses.</p>
        </header>

        <article className="featured-work">
          <Link className="featured-work__shot" to={featuredPath} tabIndex={-1} aria-hidden="true" data-frame-unit>
            <ProjectImage screenshot={featured.screenshots[0]} />
          </Link>
          <div className="featured-work__copy">
            <h3 data-frame-unit><ProjectLogo project={featured} className="featured-work__logo" /></h3>
            <p className="featured-work__line">{featured.service} for a company whose software analyses every customer call.</p>
            <FeaturedResult />
            {featured.feedback?.emphasis && (
              <blockquote className="featured-work__quote" data-frame-unit>
                <p>“{featured.feedback.emphasis}.”</p>
                <footer>{featured.feedback.attribution}</footer>
              </blockquote>
            )}
            <ArrowLink to={featuredPath}>Read the case study</ArrowLink>
          </div>
        </article>

        <ul className="work-index" ref={listRef} role="list">
          {others.map((project) => (
            <li key={project.slug} data-frame-unit>
              <Link className="work-row" to={`/work/${project.slug}`} data-preview={project.screenshots[0].src}>
                <span className="work-row__title">{project.name}</span>
                <span className="work-row__line">{project.tagline}</span>
                <span className="work-row__kind">{project.kind === 'concept' ? 'Concept' : project.service}</span>
                <ArrowUpRight className="work-row__arrow" aria-hidden="true" strokeWidth={1.6} />
                <img className="work-row__thumb" src={project.screenshots[0].src} alt="" width={project.screenshots[0].width} height={project.screenshots[0].height} loading="lazy" decoding="async" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="work-preview" ref={previewRef} aria-hidden="true">
        <img alt="" width="1600" height="967" />
      </div>
    </section>
  )
}
