/** The bracket-and-dot symbol from the logo, in logo units (684 x 736); place it inside an <svg> */
export function MarkSymbol({ className }: { className?: string }) {
  return (
    <g className={className}>
      <path d="M179 35H35V701H179" />
      <path d="M505 35H649V701H505" />
      <circle cx="342" cy="368.5" r="126.5" />
    </g>
  )
}
