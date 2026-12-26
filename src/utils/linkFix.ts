// 处理外链: in WeChat articles only mp.weixin.qq.com links stay clickable
// as text links; other external links lose their click, so replace
// [text](url) with the bare URL readers can copy. Images are untouched.

export interface LinkChange {
  text: string
  url: string
}

export interface LinkFixResult {
  text: string
  changes: LinkChange[]
}

export function fixExternalLinks(markdown: string): LinkFixResult {
  const changes: LinkChange[] = []
  // Keep fenced code blocks untouched.
  const segments = markdown.split(/(^```[\s\S]*?^```[^\n]*$|^~~~[\s\S]*?^~~~[^\n]*$)/m)
  const text = segments
    .map((segment) => {
      if (/^(```|~~~)/.test(segment))
        return segment
      return segment.replace(
        /(?<!!)\[([^\]]*)\]\((https?:\/\/[^)\s]+)(?:\s+"[^"]*")?\)/g,
        (match, linkText: string, url: string) => {
          try {
            if (new URL(url).hostname === `mp.weixin.qq.com`)
              return match
          }
          catch {
            return match
          }
          changes.push({ text: linkText, url })
          return url
        },
      )
    })
    .join(``)
  return { text, changes }
}
