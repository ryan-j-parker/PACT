import { useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import { Canvas } from '@react-three/fiber'
import { SECTIONS } from './data/sections'
import { CAMERA_POSITION } from './scene/config'
import { Scene } from './scene/Scene'
import { DetailPanel } from './ui/DetailPanel'

export default function App() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [fixedLayer, setFixedLayer] = useState<HTMLElement | null>(null)

  const close = useCallback(() => setActiveId(null), [])
  const activeSection = SECTIONS.find((s) => s.id === activeId) ?? null

  return (
    <>
      <Canvas camera={{ position: CAMERA_POSITION, fov: 45 }}>
        <Scene
          activeId={activeId}
          onSelect={setActiveId}
          onClose={close}
          onFixedLayer={setFixedLayer}
        />
      </Canvas>

      {/* rendered into the pinned scroll layer so wheel/trackpad scrolling keeps working */}
      {fixedLayer && createPortal(<DetailPanel section={activeSection} onClose={close} />, fixedLayer)}
    </>
  )
}