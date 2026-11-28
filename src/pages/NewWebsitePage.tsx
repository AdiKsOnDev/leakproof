import { AftercareSection } from '../components/AftercareSection'
import { ConventionsSection } from '../components/ConventionsSection'
import { HostingSection } from '../components/HostingSection'
import { NewWebsiteHero } from '../components/NewWebsiteHero'

export function NewWebsitePage() {
  return (
    <>
      <NewWebsiteHero />
      <AftercareSection />
      <ConventionsSection />
      <HostingSection />
    </>
  )
}
