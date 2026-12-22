import { useRef, useState } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { useScroll, Html, useCursor } from '@react-three/drei'
import type { Section } from '../data/sections'
import {
  RADIUS,
  PITCH,
  STEP,
  OPEN_RANGE,
  BASE_SCALE,
  FRONT_ZOOM,
  OPEN_FRONT_ZOOM,
} from './config'
import { TitleCard } from '../ui/TitleCard'
import { isUiEvent } from '../ui/isUiEvent'

type SectionSphereProps = {
  index: number
  section: Section
  progress: { current: number } // the ring's position, owned by Carousel
  hideCard: boolean             // true while a detail panel is open
  onSelect: (index: number) => void
}

export function SectionSphere({ index, section, progress, hideCard, onSelect }: SectionSphereProps) {
  const scroll = useScroll() // still needed for the pinned layer the card portals into
  const group = useRef<THREE.Group>(null!)
  const card = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)
  useCursor(hovered)

  useFrame(({ clock }, delta) => {
    const slot = index - progress.current // 0 = front of the ring
    const angle = slot * STEP

    group.current.position.set(
      Math.sin(angle) * RADIUS,
      slot * PITCH + Math.sin(clock.elapsedTime * 1.5 + index) * 0.08,
      Math.cos(angle) * RADIUS,
    )

    // front sphere is larger; much larger while its panel is open. Eased so it swells smoothly.
    const focus = Math.max(0, 1 - Math.abs(slot))
    const zoom = hideCard ? OPEN_FRONT_ZOOM : FRONT_ZOOM
    const targetScale = BASE_SCALE + focus * zoom
    group.current.scale.setScalar(
      THREE.MathUtils.damp(group.current.scale.x, targetScale, 6, delta),
    )

    // title card shows while this sphere is at the front, unless the side panel is open
    card.current?.classList.toggle('is-open', !hideCard && Math.abs(slot) < OPEN_RANGE)
  })

  return (
    <group ref={group}>
      <mesh
        onClick={(e) => {
          if (isUiEvent(e.nativeEvent)) return // click landed on a card or the panel, not the sphere
          e.stopPropagation()
          onSelect(index)
        }}
        onPointerOver={(e) => {
          if (isUiEvent(e.nativeEvent)) return
          e.stopPropagation()
          setHovered(true)
        }}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.6, 64, 64]} />
        <meshPhysicalMaterial
          color={section.color}
          roughness={0.1}
          metalness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.05}
          emissive={section.color}
          emissiveIntensity={hovered ? 0.45 : 0.1}
        />
      </mesh>
      {/*
        portal into the pinned layer so cards stay on screen while the page scrolls.
        pointerEvents="none" (outer wrapper) and style pointerEvents "none" (drei's inner wrapper)
        stop a hidden card's box from blocking clicks; the card re-enables clicks when open.
        zIndexRange keeps cards below the detail panel.
      */}
      <Html
        position={[0, 0.85, 0]}
        portal={{ current: scroll.fixed }}
        pointerEvents="none"
        style={{ pointerEvents: 'none' }}
        zIndexRange={[10, 0]}
      >
        <TitleCard
          cardRef={card}
          title={section.title}
          summary={section.summary}
          onOpen={() => onSelect(index)}
        />
      </Html>
    </group>
  )
}