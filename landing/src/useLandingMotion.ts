import { useLayoutEffect } from 'react'

export function useLandingMotion() {
  useLayoutEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const activate = () => {
    if (preference.matches) return () => {}
    const targets = Array.from(document.querySelectorAll<HTMLElement>('.display-heading, .feature-visual, .engineering-grid article, .creator-bio'))
    const animations: Animation[] = []
    const reset = (element: HTMLElement) => { element.style.removeProperty('opacity'); element.style.removeProperty('transform') }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return
        const element = target as HTMLElement
        observer.unobserve(element)
        const animation = element.animate([
          { opacity: 0, transform: 'translate3d(0, 30px, 0)' },
          { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        ], { duration: 950, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'both' })
        animations.push(animation)
        animation.onfinish = () => { reset(element); animation.cancel() }
      })
    }, { threshold: .18, rootMargin: '0px 0px -12% 0px' })
    targets.forEach((element) => {
      if (element.getBoundingClientRect().top < innerHeight * .85) return
      element.style.opacity = '0'
      element.style.transform = 'translate3d(0,30px,0)'
      observer.observe(element)
    })

    const panels = Array.from(document.querySelectorAll<HTMLElement>('.feature-visual, .responsive-phones'))
    let depthFrame = 0
    const depth = () => {
      depthFrame = 0
      panels.forEach((panel) => {
        const rect = panel.getBoundingClientRect()
        if (rect.bottom < 0 || rect.top > innerHeight) return
        const progress = Math.max(-1, Math.min(1, (rect.top + rect.height / 2 - innerHeight / 2) / innerHeight))
        panel.style.setProperty('--depth-y', `${progress * 18}px`)
        panel.style.setProperty('--depth-angle', `${progress * -3}deg`)
      })
    }
    const onScroll = () => { if (!depthFrame) depthFrame = requestAnimationFrame(depth) }
    addEventListener('scroll', onScroll, { passive: true })
    depth()

    return () => {
      observer.disconnect(); animations.forEach((animation) => animation.cancel()); targets.forEach(reset)
      removeEventListener('scroll', onScroll)
      cancelAnimationFrame(depthFrame)
    }
    }
    let cleanup = () => {}
    const sync = () => { cleanup(); cleanup = activate() }
    sync()
    preference.addEventListener('change', sync)
    return () => { preference.removeEventListener('change', sync); cleanup() }
  }, [])
}
