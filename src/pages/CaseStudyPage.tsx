import { useParams } from 'react-router-dom'
import { CallToAction } from '../components/ui/CallToAction'
import { CaseHeader } from '../components/work/CaseHeader'
import { ProjectCaption } from '../components/work/ProjectEvidence'
import { ProjectGallery } from '../components/work/ProjectGallery'
import { getProject } from '../data/projects'
import { NotFoundPage } from './NotFoundPage'

export function CaseStudyPage() {
  const { projectSlug } = useParams()
  const project = getProject(projectSlug)

  if (!project) return <NotFoundPage />

  return (
    <>
      <article className="case-study">
        <div className="container">
          <CaseHeader project={project} />
          <ProjectGallery
            key={project.slug}
            project={project}
            introduction={<div className="case-lead-note"><ProjectCaption screenshot={project.screenshots[0]} /></div>}
          />
        </div>
      </article>
      <CallToAction title="Send us your website" text="We’ll take a look and tell you what we’d fix first." />
    </>
  )
}
