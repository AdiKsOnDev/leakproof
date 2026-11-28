import type { CSSProperties } from 'react'
import { GitBranch } from 'lucide-react'
import { editorCode, editorStatus, editorTabs, editorTree, typedLineIndex, type TreeIcon } from '../../data/stackScene'
import { tokenizeMarkedLine, tokensLength, type CodeToken } from '../../utils/codeTokens'
import { ReactLogo, SassLogo } from '../scene/TechLogos'

function FileIcon({ icon }: { icon: TreeIcon }) {
  if (icon === 'react') return <ReactLogo className="nvim__icon" />
  if (icon === 'sass') return <SassLogo className="nvim__icon" />
  return <span className={`nvim__icon nvim__icon--${icon}`} />
}

function Tokens({ tokens }: { tokens: CodeToken[] }) {
  return tokens.map(({ kind, text }, index) => <span className={kind && `nvim__${kind}`} key={index}>{text}</span>)
}

function CodeLine({ line, typed }: { line: string; typed: boolean }) {
  const code = line.trimStart()
  const indent = line.length - code.length
  const tokens = tokenizeMarkedLine(code)

  return (
    <li className={typed ? 'nvim__line nvim__line--current' : 'nvim__line'}>
      {indent > 0 && <span className="nvim__indent" style={{ '--indent': indent } as CSSProperties} />}
      {typed
        ? <span className="nvim__typed" style={{ '--chars': tokensLength(tokens) } as CSSProperties}><Tokens tokens={tokens} /></span>
        : <Tokens tokens={tokens} />}
    </li>
  )
}

export function NeovimWindow() {
  return (
    <div className="ui-window nvim">
      <div className="nvim__body">
        <ul className="nvim__tree">
          {editorTree.map(({ name, depth, icon, active }) => (
            <li className={active ? 'nvim__entry nvim__entry--active' : 'nvim__entry'} style={{ '--depth': depth } as CSSProperties} key={name}>
              {icon.startsWith('folder') && <span className={`nvim__chevron nvim__chevron--${icon}`} />}
              <FileIcon icon={icon} />{name}
            </li>
          ))}
        </ul>
        <div className="nvim__tabs">
          {editorTabs.map((tab, index) => (
            <span className={index === 0 ? 'nvim__tab nvim__tab--active' : 'nvim__tab'} key={tab}>
              <FileIcon icon={tab.endsWith('.scss') ? 'sass' : 'react'} />{tab}
            </span>
          ))}
        </div>
        <ol className="nvim__code">
          {editorCode.map((line, index) => <CodeLine line={line} typed={index === typedLineIndex} key={index} />)}
        </ol>
      </div>

      <div className="nvim__status">
        <span className="nvim__mode">{editorStatus.mode}</span>
        <span className="nvim__segment"><ReactLogo className="nvim__icon" />{editorStatus.file}</span>
        <span className="nvim__segment"><GitBranch className="nvim__icon" />{editorStatus.branch}</span>
        <span className="nvim__segment nvim__segment--push">LSP ~ {editorStatus.lsp}</span>
        <span className="nvim__project">{editorStatus.project}</span>
        <span className="nvim__segment">{editorStatus.position}</span>
      </div>
    </div>
  )
}
