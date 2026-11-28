import type { ReactNode } from 'react'
import { PulseLinks } from '../scene/PulseLinks'
import { BrandLogo } from '../scene/BrandLogo'
import { NeovimWindow } from './NeovimWindow'

const linkPaths = [
  'M80 124 V258 Q80 284 106 284 H220',
  'M1120 250 V120 Q1120 94 1094 94 H980',
]
const linkEnds = [[170, 284], [1030, 94]]

export function StackScene({ cards, preview = false }: { cards: ReactNode; preview?: boolean }) {
  return (
    <div className="stack-scene" aria-hidden="true">
      <div>
        <PulseLinks viewBox="0 0 1200 625" paths={linkPaths} ends={linkEnds} />
        <span className="tech-badge stack-scene__badge--sass"><BrandLogo name="sass" /></span>
        <span className="tech-badge tech-badge--second stack-scene__badge--react"><BrandLogo name="react" /></span>
        <NeovimWindow preview={preview} />
        {cards}
      </div>
    </div>
  )
}
