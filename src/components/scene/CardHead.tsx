import type { ReactNode } from 'react'

export function CardHead({ icon, title, meta }: { icon: ReactNode; title: string; meta: string }) {
  return (
    <div className="ui-card__head">
      <span className="ui-card__icon">{icon}</span>
      <span><strong className="ui-card__title">{title}</strong><span className="ui-card__meta">{meta}</span></span>
    </div>
  )
}
