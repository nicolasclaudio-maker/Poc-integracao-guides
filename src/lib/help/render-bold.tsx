import * as React from 'react'

/**
 * Renders inline **bold** and `code` segments safely without dangerouslySetInnerHTML.
 */
export function renderBold(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-[var(--fg)]">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={index}
          className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1 py-0.5 font-mono text-[0.85em] text-[var(--fg)]"
        >
          {part.slice(1, -1)}
        </code>
      )
    }
    return <React.Fragment key={index}>{part}</React.Fragment>
  })
}
