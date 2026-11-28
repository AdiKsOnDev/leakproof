export type TreeIcon = 'folder-open' | 'folder' | 'react' | 'sass' | 'file'

export interface TreeEntry {
  name: string
  depth: number
  icon: TreeIcon
  active?: boolean
}

export const editorTree: TreeEntry[] = [
  { name: 'public', depth: 0, icon: 'folder' },
  { name: 'src', depth: 0, icon: 'folder-open' },
  { name: 'components', depth: 1, icon: 'folder-open' },
  { name: 'Booking.tsx', depth: 2, icon: 'react' },
  { name: 'Hero.tsx', depth: 2, icon: 'react', active: true },
  { name: 'Reviews.tsx', depth: 2, icon: 'react' },
  { name: 'TourCard.tsx', depth: 2, icon: 'react' },
  { name: 'styles', depth: 1, icon: 'folder-open' },
  { name: '_hero.scss', depth: 2, icon: 'sass' },
  { name: '_tokens.scss', depth: 2, icon: 'sass' },
  { name: 'main.tsx', depth: 1, icon: 'react' },
  { name: 'package.json', depth: 0, icon: 'file' },
  { name: 'vite.config.ts', depth: 0, icon: 'file' },
]

export const editorTabs = ['Hero.tsx', '_hero.scss', 'Booking.tsx']

// {k:…} keyword, {s:…} string, {t:…} type or component, {f:…} function, {a:…} attribute
export const editorCode = [
  "{k:import} { {t:Booking} } {k:from} {s:'./Booking'}",
  "{k:import} { {t:Reviews} } {k:from} {s:'./Reviews'}",
  "{k:import} styles {k:from} {s:'./hero.module.scss'}",
  '',
  '{k:export function} {f:Hero}({ tour }) {',
  '  {k:const} slots = {f:useOpenSlots}(tour.id)',
  '',
  '  {k:return} (',
  '    <{t:section} {a:className}={styles.hero}>',
  '      <{t:h1}>{tour.name}</{t:h1}>',
  '      <{t:Booking} {a:slots}={slots} />',
  '      <{t:Reviews} {a:stars}={tour.rating} />',
  '    </{t:section}>',
  '  )',
  '}',
]

export const typedLineIndex = 10

export const editorStatus = { mode: 'NORMAL', file: 'Hero.tsx', branch: 'main', lsp: 'ts_ls', project: 'tour-site', position: '11:31' }

export const bookingSlots = ['09:00', '10:30', '12:00', '13:30', '15:00', '16:30']
