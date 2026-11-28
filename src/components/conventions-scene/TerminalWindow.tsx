import { terminalBranch, terminalCommits } from '../../data/conventionsScene'
import { BrandLogo } from '../scene/BrandLogo'

function Prompt({ branch = 'main', command, current = false }: { branch?: string; command: string; current?: boolean }) {
  return (
    <li className={current ? 'term__current' : undefined}>
      <span className="term__branch">{branch}</span> <span className="term__sign">$</span> {command}
    </li>
  )
}

export function TerminalWindow() {
  return (
    <div className="ui-window term">
      <div className="term__bar">
        <BrandLogo name="conventionalCommits" className="term__logo" />
        <span>zsh — tour-site</span>
      </div>
      <ul className="term__lines">
        <Prompt command={`git switch -c ${terminalBranch}`} />
        <li className="term__muted">Switched to a new branch '{terminalBranch}'</li>
        <Prompt branch={terminalBranch} command={'git commit -m "feat(booking): add calendar"'} />
        <Prompt branch={terminalBranch} command="git log --oneline" />
        {terminalCommits.map(({ hash, type, scope, subject }) => (
          <li key={hash}>
            <span className="term__muted">{hash}</span> <span className="term__type">{type}</span>(<span className="term__scope">{scope}</span>): {subject}
          </li>
        ))}
        <Prompt branch={terminalBranch} command="git push" current />
      </ul>
    </div>
  )
}
