import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import './TileCursor.css'

export default function TileCursor() {
  const dotRef = useRef(null)
  const frameRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    const dot = dotRef.current
    const frame = frameRef.current
    if (!dot || !frame) return

    const xDot = gsap.quickTo(dot, 'left', { duration: 0.08, ease: 'power3.out' })
    const yDot = gsap.quickTo(dot, 'top', { duration: 0.08, ease: 'power3.out' })
    const xFrame = gsap.quickTo(frame, 'left', { duration: 0.28, ease: 'power3.out' })
    const yFrame = gsap.quickTo(frame, 'top', { duration: 0.28, ease: 'power3.out' })

    const onMove = (e) => {
      dot.style.opacity = '1'
      frame.style.opacity = '1'
      xDot(e.clientX)
      yDot(e.clientY)
      xFrame(e.clientX)
      yFrame(e.clientY)

      const target = e.target.closest('a, button, [role="button"], .card, .stat-card, .menu__item')
      frame.classList.toggle('is-hovering', Boolean(target))
    }

    const onDown = () => frame.classList.add('is-pressed')
    const onUp = () => frame.classList.remove('is-pressed')
    const onLeave = () => {
      dot.style.opacity = '0'
      frame.style.opacity = '0'
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.addEventListener('mouseleave', onLeave)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <>
      <div ref={frameRef} className="tile-cursor-frame" aria-hidden="true" />
      <div ref={dotRef} className="tile-cursor-dot" aria-hidden="true" />
    </>
  )
}
