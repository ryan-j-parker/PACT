import { useEffect, useState } from 'react'
import type { Section } from '../data/sections'

type DetailPanelProps = {
  section: Section | null
  onClose: () => void
}

export function DetailPanel({ section, onClose }: DetailPanelProps) {
  // keep showing the last section while the panel shrinks away
  const [shown, setShown] = useState<Section | null>(section)
  if (section && section !== shown) setShown(section)

  const isOpen = section !== null

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  return (
    <div className="detail-layer">
      <aside
        className={`detail${isOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-label={shown?.title}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        {shown && (
          <>
            <button className="detail-close" onClick={onClose} aria-label="Close">
              ×
            </button>
            <h2>{shown.title}</h2>
            {shown.details.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </>
        )}
      </aside>
    </div>
  )
}