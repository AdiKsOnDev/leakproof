/** Puts a <br> wherever the browser wrapped `element`'s text, so splitting it keeps the same lines */
export function pinLineBreaks(element: HTMLElement) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
  const lineStarts: { node: Text; offset: number }[] = []
  let previousTop: number | null = null

  for (let node = walker.nextNode() as Text | null; node; node = walker.nextNode() as Text | null) {
    for (const word of node.data.matchAll(/\S+/g)) {
      const range = document.createRange()
      range.setStart(node, word.index)
      range.setEnd(node, word.index + word[0].length)
      const { top, height } = range.getBoundingClientRect()
      if (previousTop !== null && top - previousTop > height / 2) lineStarts.push({ node, offset: word.index })
      previousTop = top
    }
  }

  // Last first, so earlier offsets in the same text node stay valid
  for (const { node, offset } of lineStarts.reverse()) node.parentNode?.insertBefore(document.createElement('br'), node.splitText(offset))
}
