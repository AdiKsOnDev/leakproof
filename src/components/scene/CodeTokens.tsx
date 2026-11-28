import type { CodeToken } from '../../utils/codeTokens'

/** Renders highlighted tokens as `${block}__${kind}` spans, so each window themes its own syntax colours */
export function CodeTokens({ tokens, block }: { tokens: CodeToken[]; block: string }) {
  return tokens.map(({ kind, text }, index) => <span className={kind && `${block}__${kind}`} key={index}>{text}</span>)
}
