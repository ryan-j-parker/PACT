import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { useScroll } from '@react-three/drei'
import { SECTIONS } from '../data/sections'
import { SectionSphere } from './SectionSphere'
import { getScrollOffset } from './scrollOffset'
import { isUiEvent } from '../ui/isUiEvent'

type CarouselProps = {
  activeId: string | null
  onSelect: (id: string) => void
  onClose: () => void
  onFixedLayer: (el: HTMLElement) => void
}

const LAST = SECTIONS.length - 1
const FOCUS_SPEED = 4  // how quickly the ring rotates to a newly opened sphere (higher = faster)
const FOLLOW_SPEED = 6 // how smoothly the ring follows the scroll when no panel is open (higher = tighter)

export function Carousel({ activeId, onSelect, onClose, onFixedLayer }: CarouselProps) {
  const scroll = useScroll() // provides the scroll container and the pinned layer
  const viewport = useThree((state) => state.viewport)
  const group = useRef<THREE.Group>(null!)

  // the ring's displayed position, in slots: 0 = first sphere at the front, LAST = last sphere
  const progress = useRef(0)

  const activeIndex = SECTIONS.findIndex((s) => s.id === activeId)

  // the frame loop reads this ref, never render-time values, so it can't act on stale state
  const activeIndexRef = useRef(activeIndex)
  useLayoutEffect(() => {
    activeIndexRef.current = activeIndex
  }, [activeIndex])

  // hand the pinned scroll layer up to App so the side panel can live inside it
  useEffect(() => {
    onFixedLayer(scroll.fixed)
  }, [scroll.fixed, onFixedLayer])

  // scrolling or swiping the scene (not the panel) while a panel is open closes it
  useEffect(() => {
    const el = scroll.el
    const onUserScroll = (e: Event) => {
      if (activeIndexRef.current === -1 || isUiEvent(e)) return
      activeIndexRef.current = -1
      onClose()
    }
    el.addEventListener('wheel', onUserScroll, { passive: true })
    el.addEventListener('touchmove', onUserScroll, { passive: true })
    return () => {
      el.removeEventListener('wheel', onUserScroll)
      el.removeEventListener('touchmove', onUserScroll)
    }
  }, [scroll.el, onClose])

  // move the real scroll position to match the open sphere, so closing the panel doesn't jump
  const syncScroll = useCallback(
    (index: number) => {
      const el = scroll.el
      el.scrollTo({
        top: (index / LAST) * (el.scrollHeight - el.clientHeight),
        behavior: 'auto',
      })
    },
    [scroll],
  )

  const handleSelect = useCallback(
    (index: number) => {
      // clicking the open sphere again closes its panel
      if (index === activeIndexRef.current) {
        activeIndexRef.current = -1
        onClose()
        return
      }

      // update the ref immediately so the very next frame starts rotating to the new sphere
      activeIndexRef.current = index
      syncScroll(index)
      onSelect(SECTIONS[index].id)
    },
    [onClose, onSelect, syncScroll],
  )

  useFrame((_, delta) => {
    const open = activeIndexRef.current !== -1

    // panel open: rotate to the open sphere. Panel closed: follow the real scroll position.
    const target = open ? activeIndexRef.current : getScrollOffset(scroll.el) * LAST
    progress.current = THREE.MathUtils.damp(
      progress.current,
      target,
      open ? FOCUS_SPEED : FOLLOW_SPEED,
      delta,
    )

    // move the ring out of the panel's way: left on wide screens, up on tall ones
    const wide = viewport.aspect >= 1
    const targetX = open && wide ? -viewport.width * 0.25 : 0
    const targetY = open && !wide ? viewport.height * 0.22 : 0
    const targetScale = open ? (wide ? 0.6 : 0.5) : 1

    const g = group.current
    g.position.x = THREE.MathUtils.damp(g.position.x, targetX, 5, delta)
    g.position.y = THREE.MathUtils.damp(g.position.y, targetY, 5, delta)
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, targetScale, 5, delta))
  })

  return (
    <group ref={group}>
      {SECTIONS.map((section, index) => (
        <SectionSphere
          key={section.id}
          index={index}
          section={section}
          progress={progress}
          hideCard={activeIndex !== -1}
          onSelect={handleSelect}
        />
      ))}
    </group>
  )
}