import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import { newWebsiteHosting } from '../data/siteContent'
import { vercelBuildSteps } from '../data/hostingGrid'
import { indexStyle } from '../utils/cssVars'
import awsLogo from '../../assets/logos/aws.svg'
import herokuLogo from '../../assets/logos/heroku.svg'
import hostingerLogo from '../../assets/logos/hostinger.svg'
import vercelLogo from '../../assets/logos/vercel.svg'

function VercelDeployment() {
  return (
    <div className="vercel-deploy" aria-hidden="true">
      <div className="vercel-deploy__summary">
        <span className="vercel-deploy__preview">
          <span className="vercel-deploy__chrome"><i /><i /><i /></span>
          <img src="/images/illustrations/tours.webp" alt="" width="1600" height="800" loading="lazy" />
        </span>
        <span className="vercel-deploy__details">
          <span className="vercel-deploy__label">Deployment</span>
          <span className="vercel-deploy__url">tour-site.vercel.app</span>
          <span className="vercel-deploy__status"><i />Ready</span>
          <span className="vercel-deploy__commit">main · feat(booking): add calendar</span>
        </span>
      </div>
      <ul className="vercel-deploy__log">
        {vercelBuildSteps.map((step, index) => <li style={indexStyle(index)} key={step}><Check />{step}</li>)}
      </ul>
    </div>
  )
}

interface PlatformCellProps {
  platform: string
  name: string
  logo: string
  line: string
  tag?: string
  /** Shown between the logo row and the line */
  children?: ReactNode
}

function PlatformCell({ platform, name, logo, line, tag, children }: PlatformCellProps) {
  return (
    <li className={`hosting-cell hosting-cell--${platform}`}>
      <div className="hosting-cell__top">
        <img className="hosting-cell__logo" src={logo} alt={name} />
        {tag && <span className="hosting-cell__tag">{tag}</span>}
      </div>
      {children}
      <p>{line}</p>
    </li>
  )
}

export function HostingSection() {

  return (
    <section className="hosting" aria-labelledby="hosting-heading">
      <div className="container">
        <h2 className="hosting__heading" id="hosting-heading" data-reveal="rise">{newWebsiteHosting.title}</h2>

        <ul className="hosting__grid" role="list">
          <PlatformCell platform="vercel" name="Vercel" logo={vercelLogo} tag="Our usual pick" line="Fast hosting around the world, with a preview link for every change before it goes live.">
            <VercelDeployment />
          </PlatformCell>
          <PlatformCell platform="aws" name="Amazon Web Services" logo={awsLogo} line="For sites that need to grow with heavy traffic." />
          <PlatformCell platform="heroku" name="Heroku" logo={herokuLogo} line="For sites with a backend of their own." />
          <PlatformCell platform="hostinger" name="Hostinger" logo={hostingerLogo} line="Simple, affordable shared hosting." />
        </ul>
      </div>
    </section>
  )
}
