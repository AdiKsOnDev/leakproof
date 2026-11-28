export const terminalBranch = 'feat/booking-calendar'

export const terminalCommits = [
  { hash: 'a1f3c2e', type: 'feat', scope: 'booking', subject: 'add calendar' },
  { hash: '9b2d410', type: 'fix', scope: 'nav', subject: 'close the menu after a tap' },
  { hash: '4c8e7aa', type: 'docs', scope: 'readme', subject: 'add deploy steps' },
  { hash: '2e61b9f', type: 'chore', scope: 'deps', subject: 'update react' },
  { hash: '7d0a5c3', type: 'refactor', scope: 'tours', subject: 'split the tour card' },
]

export const ciSteps = ['Lint', 'Test', 'Build', 'Deploy']

export const bundleFiles = [
  { name: 'index.js', size: 41 },
  { name: 'index.css', size: 8 },
  { name: 'tours.js', size: 6 },
]

export const bundleBudget = 150

// {k:…} keyword, {f:…} function, {c:…} comment
export const readableCode = [
  '{c:// Under €50, cheapest first}',
  '{k:const} budgetTours = tours',
  '  .{f:filter}({f:isUnder}(50))',
  '  .{f:sort}(byPrice)',
]
