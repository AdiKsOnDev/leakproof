const layers = ['edge', 'dash', 'pulse']

interface PulseLinksProps {
  viewBox: string
  /** Each path starts under its badge, so the pulse appears to leave the badge */
  paths: string[]
  /** Where each path meets the window it feeds; a ripple plays there as the pulse arrives */
  ends: number[][]
}

export function PulseLinks({ viewBox, paths, ends }: PulseLinksProps) {
  return (
    <svg className="pulse-links" viewBox={viewBox} fill="none">
      {layers.map((layer) => (
        <g className={`pulse-links__${layer}`} key={layer}>
          {paths.map((path) => <path d={path} pathLength={layer === 'pulse' ? 100 : undefined} key={path} />)}
        </g>
      ))}
      <g className="pulse-links__ripple">
        {ends.map(([x, y]) => <circle cx={x} cy={y} r="12" key={`${x}-${y}`} />)}
      </g>
    </svg>
  )
}
