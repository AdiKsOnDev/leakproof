import { Link } from 'react-router-dom'
import { ArrowLink } from '../components/ui/ArrowLink'
import { CallToAction } from '../components/ui/CallToAction'
import { PageHero } from '../components/ui/PageHero'
import { ProjectImage } from '../components/work/ProjectEvidence'
import { pageIllustrations } from '../data/illustrations'
import { projects } from '../data/projects'
import type { Project } from '../types/content'

function ProjectLogo({ project }: { project: Project }) {
  if (!project.logo) return <span className="work-entry__wordmark">{project.name}</span>

  return <img className="work-entry__logo" src={project.logo.src} alt={project.name} width={project.logo.width} height={project.logo.height} />
}

export function WorkPage() {
  const orderedProjects = [...projects].sort((first, second) => Number(Boolean(second.featured)) - Number(Boolean(first.featured)))

  return (
    <>
      <PageHero
        illustration={pageIllustrations.work}
        title="Our work"
        description="Websites we’ve built, with a closer look at the choices behind them."
      />
      <section className="container work-list" aria-label="Projects">
        {orderedProjects.map((project, index) => {
          const isConcept = project.kind === 'concept'
          const path = `/work/${project.slug}`

          return (
            <article className="work-entry" key={project.slug}>
              <div className="work-entry__copy">
                <h2><ProjectLogo project={project} /></h2>
                <p className="work-entry__line">{project.service}{isConcept && <span className="work-entry__tag">Concept</span>}</p>
                <hr />
                <p className="work-entry__excerpt">{project.overview ?? project.summary}</p>
                <ArrowLink to={path}>{isConcept ? 'View design notes' : 'Read the case study'}</ArrowLink>
              </div>
              <Link className="work-entry__shot" to={path} tabIndex={-1} aria-hidden="true">
                <ProjectImage screenshot={project.screenshots[0]} eager={index === 0} />
              </Link>
            </article>
          )
        })}
      </section>
      <CallToAction title="Send us your website" text="We’ll take a look and tell you what we’d fix first." />
    </>
  )
}
