import { ScrollControls } from '@react-three/drei'
import { SECTIONS } from '../data/sections'
import { BG } from './config'
import { StarField } from './StarField'
import { Reflections } from './Reflections'
import { Carousel } from './Carousel'
import { Effects } from './Effects'

type SceneProps = {
  activeId: string | null
  onSelect: (id: string) => void
  onClose: () => void
  onFixedLayer: (el: HTMLElement) => void
}

export function Scene({ activeId, onSelect, onClose, onFixedLayer }: SceneProps) {
  return (
    <>
      <color attach="background" args={[BG]} />
      {/* front sphere (~6 units away) stays crisp; back of the ring (~12 units) fades */}
      <fog attach="fog" args={[BG, 9, 17]} />

      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <Reflections />

      <ScrollControls pages={SECTIONS.length} damping={0.25}>
        <StarField />
        <Carousel
          activeId={activeId}
          onSelect={onSelect}
          onClose={onClose}
          onFixedLayer={onFixedLayer}
        />
      </ScrollControls>

      <Effects />
    </>
  )
}