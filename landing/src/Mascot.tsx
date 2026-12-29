import { useEffect, useRef } from 'react'

const sequences = {
  blink: [[1, 65], [2, 100], [3, 65], [0, 0]],
  nod: [[4, 240], [5, 280], [4, 200], [0, 0]],
  wave: [[6, 150], [7, 180], [6, 150], [7, 180], [6, 140], [0, 0]],
} as const

export default function Mascot({ source }: { source: string }) {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const node = root.current!, surface = canvas.current!
    const context = surface.getContext('2d')
    if (!context) return
    const image = new Image()
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    let timer = 0, animation = 0, turn = 0, pose = 0
    let disposed = false, loaded = false
    const order = ['blink', 'nod', 'blink', 'wave'] as const
    const draw = (from: number, to: number, progress: number) => {
      if (!loaded || disposed) return
      const cellWidth = image.naturalWidth / 4, cellHeight = image.naturalHeight / 2
      context.clearRect(0, 0, surface.width, surface.height)
      const layer = (frame: number, alpha: number) => {
        context.globalAlpha = alpha
        context.drawImage(image, (frame % 4) * cellWidth, Math.floor(frame / 4) * cellHeight, cellWidth, cellHeight, 0, 0, surface.width, surface.height)
      }
      // Premultiplied additive blending keeps the body opaque between poses.
      context.globalCompositeOperation = 'source-over'
      layer(from, 1 - progress)
      context.globalCompositeOperation = 'lighter'
      layer(to, progress)
      context.globalAlpha = 1
      context.globalCompositeOperation = 'source-over'
    }
    const setPose = (next: number, duration: number) => {
      cancelAnimationFrame(animation)
      const previous = pose
      pose = next
      node.dataset.frame = String(next)
      if (!duration || preference.matches) { draw(next, next, 1); return }
      const start = performance.now()
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration)
        draw(previous, next, t * t * (3 - 2 * t))
        if (t < 1) animation = requestAnimationFrame(step)
      }
      animation = requestAnimationFrame(step)
    }
    const visible = () => { const r = node.getBoundingClientRect(); return !document.hidden && r.bottom > 0 && r.top < innerHeight }
    const schedule = (delay: number) => { timer = window.setTimeout(play, delay) }
    const play = () => {
      if (disposed || preference.matches || !loaded) return
      if (!visible()) { schedule(2000); return }
      const kind = order[turn++ % order.length], sequence = sequences[kind]
      let index = 0
      const advance = () => {
        if (disposed || preference.matches) return
        if (!visible()) { setPose(0, 0); schedule(2000); return }
        const [next, delay] = sequence[index++]
        const blend = kind === 'blink' ? 0 : next === 0 ? 105 : Math.min(110, delay - 20)
        setPose(next, blend)
        if (index < sequence.length) timer = window.setTimeout(advance, delay)
        else schedule(3000 + Math.random() * 1600)
      }
      advance()
    }
    const sync = () => {
      clearTimeout(timer); cancelAnimationFrame(animation); setPose(0, 0)
      if (loaded && !preference.matches && !document.hidden) schedule(1600)
    }
    const size = () => {
      const ratio = Math.min(devicePixelRatio || 1, 2)
      surface.width = Math.round(node.clientWidth * ratio)
      surface.height = Math.round(node.clientHeight * ratio)
      draw(pose, pose, 1)
    }
    const resize = new ResizeObserver(size)
    resize.observe(node)
    image.onload = () => {
      if (disposed) return
      loaded = true; size(); node.dataset.ready = 'true'; sync()
    }
    image.src = source
    preference.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => { disposed = true; clearTimeout(timer); cancelAnimationFrame(animation); resize.disconnect(); preference.removeEventListener('change', sync); document.removeEventListener('visibilitychange', sync) }
  }, [source])
  return <div ref={root} className="brand-mascot mascot-character" aria-hidden="true" data-frame="0">
    <span className="mascot-pose mascot-fallback" style={{ backgroundImage: `url("${source}")`, backgroundPosition: '0% 0%' }} />
    <canvas ref={canvas} className="mascot-canvas" />
  </div>
}
