import { SECTIONS } from '../data/sections'

export const BG = '#0b0d12'

export const RADIUS = 3.2                            // size of the ring
export const PITCH = 1.1                             // vertical drop between neighbouring spheres
export const STEP = (Math.PI * 2) / SECTIONS.length  // angle between spheres
export const OPEN_RANGE = 0.35                       // how close to the front a sphere must be to count as "active"

export const BASE_SCALE = 0.7        // size of spheres away from the front
export const FRONT_ZOOM = 0.4        // extra size for the front sphere while browsing (0.7 + 0.4 = 1.1)
export const OPEN_FRONT_ZOOM = 1.6   // extra size for the front sphere while its panel is open (0.7 + 1.6 = 2.3)

export const CAMERA_POSITION: [number, number, number] = [0, 0.6, 9]