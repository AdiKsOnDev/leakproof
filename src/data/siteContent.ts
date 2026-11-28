import {
  BookOpen,
  PanelsTopLeft,
  Wrench,
} from 'lucide-react'

export const servicesTeaser = {
  title: 'We make websites following the best practices.',
  text: 'Planned, designed, coded and hosted by us, then handed over with an admin panel and documentation anyone can follow.',
}

export const newWebsiteHeadline = ['You run the business.', 'We build your website.']

export const newWebsiteAftercare = {
  title: 'We stay after launch.',
  intro: 'A new website should not leave you on your own. Run it yourself, hand it to someone else, or leave it with us.',
  points: [
    { title: 'Admin panel', text: 'Change text, prices and photos without calling a developer.', icon: PanelsTopLeft },
    { title: 'Clear documentation', text: 'Any developer can pick up the code where we left it.', icon: BookOpen },
    { title: 'Maintenance on request', text: 'Updates, backups and fixes whenever you want us to handle them.', icon: Wrench },
  ],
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
  { title: 'Talk it through', text: 'Tell us about your business, your customers and what your site needs to do.' },
  { title: 'Compare mockups', text: 'We send you a few designs. You tell us what you like and what you’d change.' },
  { title: 'Refine the design', text: 'Together we revise the layout and copy until you’re ready to sign off.' },
  { title: 'Go live', text: 'We build the approved site and launch it on your infrastructure. You keep control of hosting and access.' },
  { title: 'Keep it running', text: 'After launch, we maintain the site, apply updates and fix issues.' },
]
