import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../../types/content'
import { TrafficResult } from './ProjectEvidence'
import { ProjectLogo } from './ProjectLogo'

function Quote({ feedback }: { feedback: NonNullable<Project['feedback']> }) {
  return (
    <figure className="case-header__quote">
      <span className="case-header__quote-mark" aria-hidden="true">“</span>
      <blockquote><p>{feedback.quote}</p></blockquote>
      <figcaption>{feedback.attribution}</figcaption>
    </figure>
  )
}

function FactList({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null

  return (
    <div className="case-header__facts">
      <h2>{title}</h2>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>
  )
}

export function CaseHeader({ project }: { project: Project }) {
  const isConcept = project.kind === 'concept'

  return (
    <header className="case-header">
      <div className="case-header__main">
        <Link className="project-back" to="/work"><ArrowLeft size={16} aria-hidden="true" />Our work</Link>
        <h1>{project.name}</h1>
        <p className="case-header__line">{project.tagline}</p>
        {isConcept && <span className="case-header__tag">Concept</span>}
        {project.website && !isConcept && (
          <a className="case-header__visit" href={project.website} target="_blank" rel="noreferrer">
            Visit {project.name} <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        )}
        {project.feedback && <Quote feedback={project.feedback} />}
        <section className="case-header__about" aria-labelledby="case-about">
          <h2 id="case-about">About the project</h2>
          <p>{project.overview ?? project.summary}</p>
          {project.traffic && <TrafficResult project={project} />}
        </section>
      </div>

      <aside className="case-header__card" aria-label="Project details">
        <ProjectLogo project={project} className="case-header__logo" />
        <FactList title="Provided services" items={project.services} />
        <FactList title="Technology stack" items={project.stack} />
      </aside>
    </header>
  )
}
