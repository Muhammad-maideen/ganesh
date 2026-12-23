import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function SectionAnimator() {
  const { pathname } = useLocation()

  useEffect(() => {
    let ctx
    const raf = requestAnimationFrame(() => {
      ctx = gsap.context(() => {
        const sections = gsap.utils.toArray('main section')
        sections.forEach((section) => {
          gsap.fromTo(
            section,
            { y: 40, opacity: 0, filter: 'blur(20px)' },
            {
              y: 0,
              opacity: 1,
              filter: 'blur(0px)',
              duration: 0.9,
              ease: 'power3.out',
              clearProps: 'filter',
              scrollTrigger: {
                trigger: section,
                start: 'top 88%',
                toggleActions: 'play pause resume reset',
              },
            }
          )
        })
      })
      ScrollTrigger.refresh()
    })

    return () => {
      cancelAnimationFrame(raf)
      if (ctx) ctx.revert()
    }
  }, [pathname])

  return null
}
