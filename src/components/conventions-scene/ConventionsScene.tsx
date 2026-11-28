import { Check, FileText, Package } from 'lucide-react'
import { bundleBudget, bundleFiles, ciSteps, readableCode } from '../../data/conventionsScene'
import { tokenizeMarkedLine } from '../../utils/codeTokens'
import { BrandLogo } from '../scene/BrandLogo'
import { CardHead } from '../scene/CardHead'
import { CodeTokens } from '../scene/CodeTokens'
import { PulseLinks } from '../scene/PulseLinks'
import { TerminalWindow } from './TerminalWindow'
import { indexStyle } from '../../utils/cssVars'

// Commits are linted on the left, pushes run CI on the right
const linkPaths = ['M400 116 H260', 'M800 116 H940']
const linkEnds = [[290, 116], [910, 116]]

function LintCard() {
  return (
    <div className="ui-card conventions-scene__lint">
      <CardHead icon={<BrandLogo name="eslint" />} title="ESLint" meta="npm run lint" />
      <div className="conventions-scene__result">
        <span className="conventions-scene__tick"><Check /></span>
        <span><strong>0 problems</strong><span className="ui-card__meta">48 files checked</span></span>
      </div>
    </div>
  )
}

function ReadableCodeCard() {
  return (
    <div className="ui-card conventions-scene__code">
      <CardHead icon={<FileText />} title="Readable code" meta="tours.ts" />
      <ol className="conventions-scene__snippet">
        {readableCode.map((line) => <li key={line}><CodeTokens tokens={tokenizeMarkedLine(line)} block="conventions-scene" /></li>)}
      </ol>
    </div>
  )
}

function CiCard() {
  return (
    <div className="ui-card conventions-scene__ci">
      <CardHead icon={<BrandLogo name="githubActions" />} title="CI" meta="on: push" />
      <ul className="conventions-scene__steps">
        {ciSteps.map((step, index) => (
          <li style={indexStyle(index)} key={step}><span className="conventions-scene__step"><Check /></span>{step}</li>
        ))}
      </ul>
    </div>
  )
}

function ChangelogCard() {
  return (
    <div className="ui-card conventions-scene__changelog">
      <CardHead icon={<FileText />} title="CHANGELOG.md" meta="Keep a Changelog" />
      <span className="conventions-scene__release">## [1.4.0] - 2026-11-20</span>
      <span className="conventions-scene__group">### Added</span>
      <span className="ui-card__bar" />
      <span className="conventions-scene__group">### Fixed</span>
      <span className="ui-card__bar ui-card__bar--short" />
    </div>
  )
}

function BundleCard() {
  const total = bundleFiles.reduce((sum, file) => sum + file.size, 0)

  return (
    <div className="ui-card conventions-scene__bundle">
      <div className="ui-card__row">
        <CardHead icon={<Package />} title="Bundle size" meta={`Budget ${bundleBudget} kB`} />
        <strong className="ui-card__figure">{total} kB</strong>
      </div>
      <ul className="conventions-scene__files">
        {bundleFiles.map(({ name, size }) => (
          <li key={name}>
            <span>{name}</span>
            <span className="conventions-scene__meter"><span style={{ width: `${(size / bundleBudget) * 100}%` }} /></span>
            <span>{size} kB</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ConventionsScene() {
  return (
    <div className="conventions-scene" aria-hidden="true">
      <div>
        <PulseLinks viewBox="0 0 1200 600" paths={linkPaths} ends={linkEnds} />
        <TerminalWindow />
        <LintCard />
        <ReadableCodeCard />
        <CiCard />
        <ChangelogCard />
        <BundleCard />
      </div>
    </div>
  )
}
