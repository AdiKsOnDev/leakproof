import { ComponentCards } from './ComponentCards'
import { NeovimWindow } from './NeovimWindow'
import { ReactLogo, SassLogo } from './TechLogos'

// Both links start under their badge, so pulses leave the badge and end inside the editor
const linkPaths = [
  'M80 124 V258 Q80 284 106 284 H220',
  'M1120 250 V120 Q1120 94 1094 94 H980',
]
const linkLayers = ['edge', 'flow', 'pulse']
const linkEnds = [[170, 284], [1030, 94]]

export function StackScene() {
  return (
    <div className="stack-scene" aria-hidden="true">
      <div className="stack-scene__stage">
        <svg className="stack-scene__links" viewBox="0 0 1200 625" fill="none">
          {linkLayers.map((layer) => (
            <g className={`stack-scene__link-${layer}`} key={layer}>
              {linkPaths.map((path) => <path d={path} pathLength={layer === 'pulse' ? 100 : undefined} key={path} />)}
            </g>
          ))}
          <g className="stack-scene__link-ripple">
            {linkEnds.map(([x, y]) => <circle cx={x} cy={y} r="12" key={x} />)}
          </g>
        </svg>
        <span className="stack-scene__badge stack-scene__badge--sass"><SassLogo /></span>
        <span className="stack-scene__badge stack-scene__badge--react"><ReactLogo /></span>
        <NeovimWindow />
        <ComponentCards />
      </div>
    </div>
  )
}
