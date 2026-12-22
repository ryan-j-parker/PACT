import type { Ref } from 'react'

type TitleCardProps = {
  cardRef: Ref<HTMLDivElement>
  title: string
  summary: string
  onOpen: () => void
}

export function TitleCard({ cardRef, title, summary, onOpen }: TitleCardProps) {
  return (
    <div className="card-anchor">
      <div ref={cardRef} className="card">
        <h2>{title}</h2>
        <p>{summary}</p>
        <button className="card-open" onClick={onOpen}>
          Open report →
        </button>
      </div>
    </div>
  )
}