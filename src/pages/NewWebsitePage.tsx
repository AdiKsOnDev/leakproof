import { AftercareSection } from '../components/AftercareSection'
import { ConventionsSection } from '../components/ConventionsSection'
import { HostingSection } from '../components/HostingSection'
import { StackHero } from '../components/StackHero'
import { ComponentCards } from '../components/stack-scene/ComponentCards'
import { newWebsiteHeadline } from '../data/siteContent'

export function NewWebsitePage() {
  return (
    <>
      <StackHero lines={newWebsiteHeadline} cards={<ComponentCards />} />
      <AftercareSection />
      <ConventionsSection />
      <HostingSection />
    </>
  )
}
