import { designSwatches, nextRoutes, tourType } from '../../data/techStack'
import { tokenizeMarkedLine } from '../../utils/codeTokens'
import { BrandLogo } from '../scene/BrandLogo'
import { CardHead } from '../scene/CardHead'
import { CodeTokens } from '../scene/CodeTokens'

function NextCard() {
  return (
    <div className="ui-card">
      <CardHead icon={<BrandLogo name="nextjs" />} title="Next.js" meta="Framework" />
      <ul className="tech-card__code">
        {nextRoutes.map((route) => <li key={route}>{route}</li>)}
      </ul>
    </div>
  )
}

function TypeScriptCard() {
  return (
    <div className="ui-card">
      <CardHead icon={<BrandLogo name="typescript" />} title="TypeScript" meta="Type safety" />
      <ul className="tech-card__code">
        {tourType.map((line) => <li key={line}><CodeTokens tokens={tokenizeMarkedLine(line)} block="tech-card" /></li>)}
      </ul>
    </div>
  )
}

function SanityCard() {
  return (
    <div className="ui-card">
      <CardHead icon={<BrandLogo name="sanity" />} title="Sanity" meta="Content" />
      <span className="ui-card__field-label">Tour title</span>
      <span className="ui-card__field">Coastal jeep tour</span>
      <span className="ui-card__button">Publish</span>
    </div>
  )
}

function VercelCard() {
  return (
    <div className="ui-card tech-card--bookend">
      <CardHead icon={<BrandLogo name="vercel" />} title="Vercel" meta="Hosting" />
      <span className="tech-card__status"><i />Ready</span>
      <span className="tech-card__url">tour-site.vercel.app</span>
      <span className="ui-card__bar" />
    </div>
  )
}

function FigmaCard() {
  return (
    <div className="ui-card tech-card--bookend">
      <CardHead icon={<BrandLogo name="figma" />} title="Figma" meta="Design" />
      <span className="tech-card__swatches">
        {designSwatches.map((colour) => <i style={{ background: colour }} key={colour} />)}
      </span>
      <span className="tech-card__type">Aa</span>
    </div>
  )
}

export function TechStackCards() {
  return (
    <div className="ui-cards">
      <FigmaCard />
      <NextCard />
      <TypeScriptCard />
      <SanityCard />
      <VercelCard />
    </div>
  )
}
