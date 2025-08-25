// utils/smoothScroll.js
export function smoothScrollToElementById(id, duration = 1000, offset = 0) {
  if (typeof window === 'undefined') return

  const target = document.getElementById(id)
  if (!target) return

  const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset
  const startPosition = window.pageYOffset
  const distance = targetPosition - startPosition
  let start = null

  function easeInOutQuad(t, b, c, d) {
    t /= d / 2
    if (t < 1) return c / 2 * t * t + b
    t--
    return -c / 2 * (t * (t - 2) - 1) + b
  }

  function animation(currentTime) {
    if (start === null) start = currentTime
    const timeElapsed = currentTime - start
    const run = easeInOutQuad(timeElapsed, startPosition, distance, duration)
    window.scrollTo(0, run)
    if (timeElapsed < duration) requestAnimationFrame(animation)
  }

  requestAnimationFrame(animation)
}
