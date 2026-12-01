import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function ContactButton({ to = '/contact', light = false }: { to?: string; light?: boolean }) {
  const className = `button${light ? ' button--light' : ''}`
  const content = (
    <>
      Discuss your website
      <span className="button__arrow" aria-hidden="true"><ArrowRight size={18} /><ArrowRight size={18} /></span>
    </>
  )

  if (to.startsWith('#')) {
    return <a className={className} href={to}>{content}</a>
  }

  return <Link className={className} to={to}>{content}</Link>
}
