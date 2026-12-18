import {
  BookOpen,
  KeyRound,
  PanelsTopLeft,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

export const servicesTeaser = {
  title: 'We make websites following the best practices.',
  text: 'Planned, designed, coded and hosted by us, then handed over with an admin panel and documentation anyone can follow.',
}

export const newWebsiteHeadline = ['You run the business.', 'We build your website.']

export const newWebsiteAftercare = {
  title: 'We stay after launch.',
  points: [
    { title: 'Admin panel', text: 'Change text, prices and photos without calling a developer.', icon: PanelsTopLeft },
    { title: 'Clear documentation', text: 'Any developer can pick up the code where we left it.', icon: BookOpen },
    { title: 'Maintenance on request', text: 'Updates, backups and fixes whenever you want us to handle them.', icon: Wrench },
  ],
}

const [adminPanel, documentation, maintenance] = newWebsiteAftercare.points
const reasons: { title: string; text: string; icon: LucideIcon; featured?: boolean }[] = [
  { ...maintenance, featured: true },
  { title: 'You own everything', text: 'You keep every login, so the site, the domain and the code stay yours.', icon: KeyRound },
  adminPanel,
  documentation,
]

export const aboutReasons = {
  title: 'Why work with Leakproof',
  text: 'We build your website so you never depend on us, and we stay on if you want us to.',
  points: reasons,
}

export const newWebsiteConventions = {
  title: 'Code the next developer will thank you for.',
  intro: 'We follow the conventions experienced teams rely on, so your codebase stays clean, predictable and easy to hand over.',
  practices: [
    'Code formatted and checked with ESLint',
    'Conventional Commits and branch names',
    'Automated checks and deploys with GitHub Actions',
    'A changelog in the Keep a Changelog format',
    'A lightweight bundle',
    'A readable codebase',
  ],
}

export const newWebsiteHosting = {
  title: 'Hosted on platforms built to stay up.',
}

export const processIntro = 'Five steps from the first call to a site that keeps running.'

export const processSteps = [
  {
    title: 'Talk it through',
    text: 'We start with your business, your customers and what the site has to do for them.',
    detail: 'You leave with a clear plan: the pages you need and what each one should get people to do.',
  },
  {
    title: 'Compare mockups',
    text: 'We design a few different directions for your site.',
    detail: 'You compare them side by side and pick the one that feels most like your business.',
  },
  {
    title: 'Refine the design',
    text: 'We revise the layout and copy with you until you are happy to sign off.',
    detail: 'Nothing is built until you have approved how every page looks and reads.',
  },
  {
    title: 'Go live',
    text: 'We build the approved design and launch it on hosting you own.',
    detail: 'You keep every login, so the site, the domain and the code stay yours.',
  },
  {
    title: 'Keep it running',
    text: 'We stay on for updates, fixes and new pages whenever you need them.',
    detail: 'Or take the documentation and run it yourself. Either way, the site keeps working.',
  },
]
