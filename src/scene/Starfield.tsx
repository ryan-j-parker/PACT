import { useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Stars, useScroll } from '@react-three/drei'
import { getScrollOffset } from './scrollOffset'

export function StarField() {
  const scroll = useScroll()
  const group = useRef<THREE.Group>(null!)

  useFrame((_, delta) => {
    // turns with the scroll, eased; plus a very slow idle drift
    const target = getScrollOffset(scroll.el) * 0.6
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, target, 4, delta)
    group.current.rotation.z += delta * 0.005
  })

  return (
    <group ref={group}>
      <Stars radius={80} depth={40} count={3000} factor={3} saturation={0} fade speed={0.5} />
    </group>
  )
}