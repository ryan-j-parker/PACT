import { useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { ScrollControls, useScroll, Html, Stars } from '@react-three/drei'

type Section = { id: string; title: string; color: string; body: string }

const SECTIONS: Section[] = [
  { id: 'letter',     title: 'Letter from the Chairman', color: '#c9a227', body: 'Placeholder: a short introduction, in character.' },
  { id: 'highlights', title: 'Year in Review',           color: '#e8734f', body: 'Placeholder: key numbers and milestones.' },
  { id: 'divisions',  title: 'Divisions',                color: '#4fb3e8', body: 'Placeholder: skills presented as business units.' },
  { id: 'onisland',   title: 'Featured Initiative',      color: '#7ed957', body: 'Placeholder: onisland.io case study.' },
  { id: 'holdings',   title: 'Portfolio of Holdings',    color: '#b57be8', body: 'Placeholder: other projects.' },
  { id: 'contact',    title: 'Investor Relations',       color: '#e8e8e8', body: 'Placeholder: contact details.' },
]

const RADIUS = 3.2
const PITCH = 1.1
const STEP = (Math.PI * 2) / SECTIONS.length
const OPEN_RANGE = 0.35 // how close to the front a sphere must be for its card to open

function StarField() {
  const scroll = useScroll()
  const group = useRef<THREE.Group>(null!)

  useFrame((_, delta) => {
    group.current.rotation.y = scroll.offset * 0.6 // turns with the scroll
    group.current.rotation.z += delta * 0.005      // very slow idle drift
  })

  return (
    <group ref={group}>
      <Stars
        radius={80}     // distance of the star sphere
        depth={40}      // thickness of the star layer — more depth = more parallax
        count={3000}
        factor={3}      // star size
        saturation={0}  // white stars; raise for colour
        fade
        speed={0.5}     // twinkle speed
      />
    </group>
  )
}

function Sphere({ index, section }: { index: number; section: Section }) {
  const scroll = useScroll()
  const group = useRef<THREE.Group>(null!)
  const card = useRef<HTMLDivElement>(null!)
  const [hovered, setHovered] = useState(false)

  useFrame(({ clock }) => {
    const progress = scroll.offset * (SECTIONS.length - 1)
    const slot = index - progress // 0 = front and centre
    const angle = slot * STEP

    group.current.position.set(
      Math.sin(angle) * RADIUS,
      slot * PITCH + Math.sin(clock.elapsedTime * 1.5 + index) * 0.08,
      Math.cos(angle) * RADIUS,
    )

    const focus = Math.max(0, 1 - Math.abs(slot))
    group.current.scale.setScalar(0.7 + focus * 0.4)

    // open the card whenever this sphere is at the front, close it once scrolled past
    card.current?.classList.toggle('is-open', Math.abs(slot) < OPEN_RANGE)
  })

  return (
    <group ref={group}>
      <mesh onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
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
      {/* portal into the pinned layer so cards stay on screen while the page scrolls */}
      <Html position={[0, 0.85, 0]} portal={{ current: scroll.fixed }}>
        <div className="card-anchor">
          <div ref={card} className="card">
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </div>
        </div>
      </Html>
    </group>
  )
}

export default function App() {
  return (
    <Canvas camera={{ position: [0, 0.6, 9], fov: 45 }}>
      <color attach="background" args={['#0b0d12']} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} />
      <ScrollControls pages={SECTIONS.length} damping={0.25}>
        <StarField />
        {SECTIONS.map((s, i) => (
          <Sphere key={s.id} index={i} section={s} />
        ))}
      </ScrollControls>
    </Canvas>
  )
}