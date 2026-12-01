import { CraftStatement } from '../components/CraftStatement'
import { RecentWork } from '../components/RecentWork'
import { StackHero } from '../components/StackHero'
import { ComponentCards } from '../components/stack-scene/ComponentCards'
import { ProcessTimeline } from '../components/ProcessTimeline'
import { ServicesTeaser } from '../components/ServicesTeaser'
import { heroHeadlineLines, heroLede } from '../data/heroIntro'
import { ContactButton } from '../components/ui/ContactButton'
import { CallToAction } from '../components/ui/CallToAction'

export function HomePage() {
  return (
    <>
      <StackHero lines={heroHeadlineLines} lede={heroLede} cards={<ComponentCards />} actions={<ContactButton light />} intro preview landing />

      <CraftStatement />

      <RecentWork />

      <ProcessTimeline />

      <ServicesTeaser />

      <CallToAction centered />
    </>
  )
}
