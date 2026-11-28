import { processIntro, processSteps } from '../data/siteContent'
import { stepVisuals } from './process/StepVisuals'

export function ProcessTimeline() {
  return (
    <section className="process-section" aria-labelledby="process-heading">
      <div className="container">
        <div className="process-section__head" data-reveal="rise">
          <h2 id="process-heading">Our process</h2>
          <p>{processIntro}</p>
        </div>
        <ol className="process-steps" role="list">
          {processSteps.map(({ title, text }, index) => {
            const Visual = stepVisuals[index]
            return (
              <li className="process-step" key={title}>
                <Visual />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
