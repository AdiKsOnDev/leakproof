import { AftercareSection } from '../components/AftercareSection'
import { ConventionsSection } from '../components/ConventionsSection'
import { HostingSection } from '../components/HostingSection'
import { StackHero } from '../components/StackHero'
import { TechStackCards } from '../components/stack-scene/TechStackCards'
import { newWebsiteHeadline } from '../data/siteContent'

export function ServicesPage() {
  return (
    <>
      <StackHero lines={newWebsiteHeadline} cards={<TechStackCards />} />
      <AftercareSection />
      <ConventionsSection />
      <HostingSection />
    </>
  )
}
