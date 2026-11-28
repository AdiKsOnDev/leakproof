import type { Project } from '../../types/content'

/** The project's logo, or its name set as text when there is no logo file */
export function ProjectLogo({ project, className }: { project: Project; className: string }) {
  if (!project.logo) return <span className={`${className} ${className}--text`}>{project.name}</span>

  return <img className={className} src={project.logo.src} alt={project.name} width={project.logo.width} height={project.logo.height} />
}
