import type { ReactNode } from 'react'

// Turns [label](https://example.com) inside a string into a real link.
// Everything else is rendered as plain text.
const LINK = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g

type RichTextProps = {
  text: string
}

export function RichText({ text }: RichTextProps) {
  const parts: ReactNode[] = []
  let last = 0

  for (const match of text.matchAll(LINK)) {
    const start = match.index ?? 0
    if (start > last) parts.push(text.slice(last, start))

    const [whole, label, href] = match
    parts.push(
      <a
        key={start}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: 3 }}
      >
        {label}
      </a>,
    )
    last = start + whole.length
  }

  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}