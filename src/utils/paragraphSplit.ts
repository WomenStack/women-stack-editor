// 一键分段: split over-long prose paragraphs at sentence punctuation so
// each paragraph reads as roughly 3-4 lines on a phone (120-180 chars).
// Only plain paragraphs longer than 180 chars are touched; headings,
// quotes, lists, code blocks, tables and image lines pass through as-is.

const MAX_LEN = 180
const MIN_LEN = 90

function isProtectedBlock(block: string): boolean {
  const first = block.trimStart()
  return (
    first.startsWith(`#`)
    || first.startsWith(`>`)
    || first.startsWith(`- `)
    || first.startsWith(`* `)
    || first.startsWith(`+ `)
    || first.startsWith(`|`)
    || first.startsWith(`![`)
    || /^\d+[.)]\s/.test(first)
    || /^<[^>]+>/.test(first)
  )
}

function splitParagraph(paragraph: string): string[] {
  const sentences
    = paragraph.match(/[^。？！…]+[。？！…]+[”’」』）)]*|[^。？！…]+$/g) ?? [paragraph]
  const result: string[] = []
  let current = ``
  for (const sentence of sentences) {
    if (current && current.length + sentence.length > MAX_LEN && current.length >= MIN_LEN) {
      result.push(current)
      current = sentence
    }
    else {
      current += sentence
    }
  }
  if (current)
    result.push(current)
  return result
}

export interface SplitResult {
  text: string
  splitCount: number
  resultCount: number
}

export function splitLongParagraphsWithStats(markdown: string): SplitResult {
  let splitCount = 0
  let resultCount = 0
  // Keep fenced code blocks untouched by splitting around them first.
  const segments = markdown.split(/(^```[\s\S]*?^```[^\n]*$|^~~~[\s\S]*?^~~~[^\n]*$)/m)
  const text = segments
    .map((segment) => {
      if (/^(```|~~~)/.test(segment))
        return segment
      return segment
        .split(/\n{2,}/)
        .flatMap((block) => {
          const trimmed = block.trim()
          if (!trimmed || trimmed.length <= MAX_LEN || isProtectedBlock(trimmed))
            return [block]
          // Multi-line blocks (e.g. hard-wrapped text) are left alone unless
          // they are a single prose line.
          if (trimmed.includes(`\n`))
            return [block]
          const parts = splitParagraph(trimmed)
          if (parts.length > 1) {
            splitCount += 1
            resultCount += parts.length
          }
          return parts
        })
        .join(`\n\n`)
    })
    .join(``)
  return { text, splitCount, resultCount }
}

export function splitLongParagraphs(markdown: string): string {
  return splitLongParagraphsWithStats(markdown).text
}
