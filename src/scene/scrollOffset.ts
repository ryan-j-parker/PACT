// Reads scroll progress (0 at the top, 1 at the bottom) straight from the scrolling element,
// instead of relying on drei's internal value, which can fall out of sync after code moves the scroll.
export function getScrollOffset(el: HTMLElement): number {
  const max = el.scrollHeight - el.clientHeight
  if (max <= 0) return 0
  return Math.min(1, Math.max(0, el.scrollTop / max))
}