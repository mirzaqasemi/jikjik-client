import { useLayoutEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { ChevronLeft, ChevronRight, Minus, Plus, RotateCcw, X } from 'lucide-react'
import type { Copy } from './content'

export type GalleryImage = { id: string; source: string; thumbnail: string; width: number; height: number; title: string; alt: string }
type Props = { items: readonly GalleryImage[]; initialIndex: number; copy: Copy; opener: RefObject<HTMLButtonElement | null>; onClose: () => void }

export default function ScreenshotViewer({ items, initialIndex, copy, opener, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null)
  const [index, setIndex] = useState(Math.min(initialIndex, items.length - 1))
  const [zoom, setZoom] = useState(1)
  const [box, setBox] = useState({ width: 400, height: 500 })
  const item = items[index]
  useLayoutEffect(() => {
    const node = dialog.current!, area = viewport.current!, trigger = opener.current
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    node.showModal()
    const resize = new ResizeObserver(() => setBox({ width: area.clientWidth, height: area.clientHeight }))
    resize.observe(area)
    return () => { resize.disconnect(); node.close(); document.body.style.overflow = previous; trigger?.focus({ preventScroll: true }) }
  }, [opener])
  const changeZoom = (value: number) => setZoom(Math.max(1, Math.min(5, value)))
  const show = (next: number) => {
    setIndex(Math.max(0, Math.min(items.length - 1, next))); setZoom(1)
    viewport.current?.scrollTo({ left: 0, top: 0, behavior: 'instant' })
  }
  const fitWidth = Math.max(1, Math.min(box.width - 32, (box.height - 32) * item.width / item.height))
  const renderedWidth = fitWidth * zoom, renderedHeight = renderedWidth * item.height / item.width
  return <dialog ref={dialog} className="image-dialog zoom-viewer" aria-labelledby="image-dialog-title"
    onCancel={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
    onKeyDown={(event) => {
      if (event.key === '+' || event.key === '=') { event.preventDefault(); changeZoom(zoom + .5) }
      if (event.key === '-') { event.preventDefault(); changeZoom(zoom - .5) }
      if (event.key === '0') { event.preventDefault(); changeZoom(1) }
      if (event.target instanceof Element && event.target.closest('.gallery-toolbar,.gallery-thumbnails') && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
        event.preventDefault()
        const direction = document.documentElement.dir === 'rtl' ? -1 : 1
        show(index + (event.key === 'ArrowRight' ? direction : -direction))
      }
      if (event.key === 'Tab') {
        const nodes = Array.from(dialog.current!.querySelectorAll<HTMLElement>('button:not(:disabled),[tabindex="0"]'))
        const first = nodes[0], last = nodes[nodes.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
      }
    }}>
    <div className="dialog-content">
      <div className="dialog-toolbar"><h2 id="image-dialog-title">{item.title}</h2><button autoFocus type="button" aria-label={copy.close} onClick={onClose}><X size={24} /></button></div>
      <div className="gallery-toolbar" aria-label={copy.galleryBrowse}>
        <button type="button" className="gallery-arrow" aria-label={copy.galleryPrevious} disabled={index === 0} onClick={() => show(index - 1)}><ChevronLeft size={20} /></button>
        <output dir="ltr" aria-live="polite">{index + 1} / {items.length}</output>
        <button type="button" className="gallery-arrow" aria-label={copy.galleryNext} disabled={index === items.length - 1} onClick={() => show(index + 1)}><ChevronRight size={20} /></button>
      </div>
      <div className="zoom-controls" aria-label={copy.zoom}>
        <button type="button" aria-label={copy.zoomOut} disabled={zoom === 1} onClick={() => changeZoom(zoom - .5)}><Minus size={20} /></button>
        <output aria-live="polite" dir="ltr">{Math.round(zoom * 100)}%</output>
        <button type="button" aria-label={copy.zoomIn} disabled={zoom === 5} onClick={() => changeZoom(zoom + .5)}><Plus size={20} /></button>
        <button type="button" className="zoom-reset" onClick={() => changeZoom(1)}><RotateCcw size={17} />{copy.zoomReset}</button>
      </div>
      <div ref={viewport} className={`zoom-viewport ${zoom > 1 ? 'is-zoomed' : ''}`} tabIndex={0} role="region" aria-label={copy.zoomHint}
        onPointerDown={(event) => {
          if (zoom === 1 || event.pointerType === 'touch' || event.button !== 0) return
          const node = event.currentTarget
          drag.current = { x: event.clientX, y: event.clientY, left: node.scrollLeft, top: node.scrollTop }
          node.setPointerCapture(event.pointerId)
        }}
        onPointerMove={(event) => {
          if (!drag.current) return
          event.currentTarget.scrollLeft = drag.current.left - event.clientX + drag.current.x
          event.currentTarget.scrollTop = drag.current.top - event.clientY + drag.current.y
        }} onPointerUp={() => { drag.current = null }} onPointerCancel={() => { drag.current = null }} onLostPointerCapture={() => { drag.current = null }}>
        <div className="zoom-canvas" style={{ width: `max(100%, ${renderedWidth + 32}px)`, minHeight: `max(100%, ${renderedHeight + 32}px)` }}>
          <img className={['group', 'groupMembers', 'groupInvite', 'groupEdit', 'profile', 'profileOverview', 'blocked'].includes(item.id) ? 'dialog-capture' : undefined} src={item.source} alt={item.alt} width={item.width} height={item.height} draggable={false} style={{ width: renderedWidth, height: renderedHeight }} />
        </div>
      </div>
      <div className="gallery-thumbnails" aria-label={copy.galleryBrowse}>{items.map((image, position) => <button key={image.id} type="button" aria-label={image.title} aria-pressed={position === index} onClick={() => show(position)}><img src={image.thumbnail} alt="" width={image.width} height={image.height} /><span>{image.title}</span></button>)}</div>
      <p className="zoom-hint">{copy.zoomHint}</p><p className="dialog-caption">{copy.caption}</p>
    </div>
  </dialog>
}
