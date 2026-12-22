import { Environment, Lightformer } from '@react-three/drei'

// Studio-style reflections for the glossy spheres, built from light panels
// so nothing is downloaded and the reflections can be tuned to the palette.
export function Reflections() {
  return (
    <Environment resolution={256}>
      {/* large soft panel overhead: the main highlight on each sphere */}
      <Lightformer form="rect" intensity={2} position={[0, 5, -2]} rotation-x={Math.PI / 2} scale={[10, 4, 1]} />
      {/* cool strip on the left */}
      <Lightformer form="rect" intensity={1} color="#bfe6ff" position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 1.5, 1]} />
      {/* faint green ring on the right, echoing the card text */}
      <Lightformer form="ring" intensity={0.6} color="#4cff9a" position={[6, 2, 2]} rotation-y={-Math.PI / 2} scale={3} />
    </Environment>
  )
}