import { useRef, type CSSProperties } from 'react'
import { processIntro, processSteps } from '../data/siteContent'
import { useScrollStep } from '../hooks/useScrollStep'
import { stepVisuals } from './process/StepVisuals'

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null)
  const { active, goTo } = useScrollStep(sectionRef, processSteps.length)

  return (
    <section className="process-section" ref={sectionRef} style={{ '--steps': processSteps.length } as CSSProperties} aria-labelledby="process-heading">
      <div className="process-section__pin">
        <div className="container" data-frame-reveal>
          <div className="process-section__head">
            <h2 id="process-heading">Our process</h2>
            <p>{processIntro}</p>
          </div>

          <div className="process-ruler" style={{ '--active': active } as CSSProperties} aria-hidden="true" data-frame-unit>
            {processSteps.map(({ title }, index) => (
              <button
                className={index === active ? 'process-ruler__step process-ruler__step--active' : 'process-ruler__step'}
                type="button"
                tabIndex={-1}
                onClick={() => goTo(index)}
                key={title}
                data-frame-unit
              >
                {title}
              </button>
            ))}
            <span className="process-ruler__indicator" />
          </div>

          <ol className="process-steps" role="list">
            {processSteps.map(({ title, text, detail }, index) => {
              const Visual = stepVisuals[index]
              return (
                <li
                  className={`process-step${index === active ? ' process-step--active' : ''}${Math.abs(index - active) === 1 ? ' process-step--near' : ''}`}
                  style={{ '--offset': index - active } as CSSProperties}
                  key={title}
                >
                  <div className="process-step__text">
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                  <div className="process-step__visual"><Visual /></div>
                  <p className="process-step__detail">{detail}</p>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
