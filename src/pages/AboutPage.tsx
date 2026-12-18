import { pageIllustrations } from '../data/illustrations'
import { AboutReasons } from '../components/AboutReasons'
import { FounderNote } from '../components/FounderNote'
import { CallToAction } from '../components/ui/CallToAction'
import { PageHero } from '../components/ui/PageHero'

export function AboutPage() {
  return (
    <>
      <PageHero
        illustration={pageIllustrations.about}
        title="About Leakproof"
        description="Leakproof is a web agency in Dubai. Clients speak directly to the person who reviews, designs and builds their website."
      />

      <AboutReasons />

      <FounderNote />

      <CallToAction centered title="Send the website. We'll start with one specific problem." />
    </>
  )
}
