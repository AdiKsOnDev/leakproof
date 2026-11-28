import { ArrowRight } from 'lucide-react'
import type { Project, ProjectScreenshot } from '../../types/content'

export function ProjectImage({ screenshot, eager = false, className = '' }: { screenshot: ProjectScreenshot; eager?: boolean; className?: string }) {
  return (
    <img
      className={`project-image ${className}`}
      src={screenshot.src}
      alt={screenshot.alt}
      width={screenshot.width}
      height={screenshot.height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}

export function ProjectCaption({ screenshot }: { screenshot: ProjectScreenshot }) {
  return (
    <>
      <h2>{screenshot.title}</h2>
      <p>{screenshot.description}</p>
      {screenshot.details && <p>{screenshot.details}</p>}
    </>
  )
}

export function TrafficResult({ project }: { project: Project }) {
  if (!project.traffic) return null

  return (
    <div className="project-traffic">
      <p className="project-traffic__label">{project.traffic.label}</p>
      <div className="project-traffic__comparison" aria-label={`${project.traffic.before} before the rebuild, ${project.traffic.after.replace('~', 'approximately ')} after the rebuild`}>
        <div><strong>{project.traffic.before}</strong><span>Before the rebuild</span></div>
        <ArrowRight aria-hidden="true" strokeWidth={1.2} />
        <div><strong>{project.traffic.after}</strong><span>After the rebuild</span></div>
      </div>
      <p className="project-traffic__source">{project.traffic.source}</p>
    </div>
  )
}
