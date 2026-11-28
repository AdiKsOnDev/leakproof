export interface CodeToken {
  kind?: string
  text: string
}

const markedToken = /\{([a-z]):([^}]*)\}/g

/** Splits a line written as `{k:import} x {s:'y'}` into plain and highlighted tokens. */
export function tokenizeMarkedLine(line: string): CodeToken[] {
  const tokens: CodeToken[] = []
  let cursor = 0
  for (const match of line.matchAll(markedToken)) {
    if (match.index > cursor) tokens.push({ text: line.slice(cursor, match.index) })
    tokens.push({ kind: match[1], text: match[2] })
    cursor = match.index + match[0].length
  }
  if (cursor < line.length) tokens.push({ text: line.slice(cursor) })
  return tokens
}

export const tokensLength = (tokens: CodeToken[]) => tokens.reduce((length, token) => length + token.text.length, 0)
