import { useRef } from 'react'
import { careMonths } from '../../data/aboutScene'
import { useCycle } from '../../hooks/useCycle'

export function CareCalendar() {
  const ref = useRef<HTMLUListElement>(null)
  const held = useCycle(ref, careMonths.length, 1.4)

  return (
    <ul className="care-calendar" ref={ref} role="list">
      {careMonths.map(({ month, job }, index) => (
        <li className={index === held ? 'is-held' : undefined} key={month}>
          <span>{month}</span>
          <strong>{job}</strong>
        </li>
      ))}
    </ul>
  )
}
