import { useRef, useState } from 'react'
import type { Copy } from './content'

export default function Skills({ items }: { items: Copy['skills'] }) {
  const [active, setActive] = useState('react')
  const tabs = useRef<HTMLDivElement>(null)
  const selected = items.find((item) => item.id === active) || items[0]
  return <>
    <div ref={tabs} className="tech-stack" dir="ltr" lang="en" role="tablist" aria-label="Technology stack" onKeyDown={(event) => {
      const current = items.findIndex((item) => item.id === active)
      let next = current
      if (event.key === 'ArrowRight') next = (current + 1) % items.length
      else if (event.key === 'ArrowLeft') next = (current - 1 + items.length) % items.length
      else if (event.key === 'Home') next = 0
      else if (event.key === 'End') next = items.length - 1
      else return
      event.preventDefault(); setActive(items[next].id)
      tabs.current?.querySelector<HTMLButtonElement>(`#skill-${items[next].id}`)?.focus()
    }}>{items.map((item) => <button key={item.id} id={`skill-${item.id}`} type="button" role="tab" aria-selected={active === item.id} aria-controls="skill-panel" tabIndex={active === item.id ? 0 : -1} onClick={() => setActive(item.id)}>{item.label}</button>)}</div>
    <div id="skill-panel" role="tabpanel" aria-labelledby={`skill-${selected.id}`} className="skill-panel" tabIndex={0}><h3>{selected.title}</h3><p>{selected.body}</p><ul>{selected.examples.map((example) => <li key={example}>{example}</li>)}</ul></div>
  </>
}
