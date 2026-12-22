import { useEffect, useState } from 'react'
import type { MouseEvent, PointerEvent } from 'react'
import type { Section } from '../data/sections'
import { RichText } from './RichText'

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

  // handle the close button entirely here, and stop the event from reaching the 3D scene
  const stop = (e: PointerEvent<HTMLButtonElement>) => e.stopPropagation()
  const handleClose = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    onClose()
  }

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
            <button
              type="button"
              className="detail-close"
              aria-label="Close"
              style={{ zIndex: 1 }}
              onPointerDown={stop}
              onPointerUp={stop}
              onClick={handleClose}
            >
              ×
            </button>

            <h2>{shown.title}</h2>

            {shown.greeting && (
              <p>
                <RichText text={shown.greeting} />
              </p>
            )}

            {shown.details.map((paragraph, i) => (
              <p key={i}>
                <RichText text={paragraph} />
              </p>
            ))}

            {shown.signoff && (
              <footer style={{ marginTop: 32 }}>
                <p style={{ marginBottom: 24 }}>{shown.signoff.closing}</p>
                {shown.signoff.lines.map((line, i) => (
                  <p
                    key={i}
                    style={{
                      margin: 0,
                      textAlign: 'right',
                      opacity: i === 0 ? 1 : 0.7,
                      fontWeight: i === 0 ? 600 : 400,
                    }}
                  >
                    {line}
                  </p>
                ))}
              </footer>
            )}
          </>
        )}
      </aside>
    </div>
  )
}