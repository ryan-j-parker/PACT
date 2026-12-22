// True when a pointer event started on HTML UI (title cards or the detail panel),
// so the 3D scene can ignore it instead of treating it as a click on a sphere.
export function isUiEvent(event: Event): boolean {
  const target = event.target
  return target instanceof Element && target.closest('.card, .detail') !== null
}