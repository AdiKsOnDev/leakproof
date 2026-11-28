import { CraftStatement } from '../components/CraftStatement'
import { StackHero } from '../components/StackHero'
import { TechStackCards } from '../components/stack-scene/TechStackCards'
import { ServiceList } from '../components/ServiceList'
import { ProcessTimeline } from '../components/ProcessTimeline'
import { heroHeadlineLines } from '../data/heroIntro'
import { LeakCheckButton } from '../components/ui/LeakCheckButton'
import { CallToAction } from '../components/ui/CallToAction'

export function HomePage() {
  return (
    <>
      <StackHero lines={heroHeadlineLines} cards={<TechStackCards />} actions={<LeakCheckButton light />} intro preview />

      <CraftStatement />

      <section className="section services-list-section" aria-label="Services">
        <div className="container">
          <ServiceList />
        </div>
      </section>

      <ProcessTimeline />

      <CallToAction centered />
    </>
  )
}
