'use client'

import { useEffect, useRef, useState } from 'react'
import './historia-premium.css'

// CONTENIDO PROVISIONAL: reemplazar por acontecimientos históricos verificados.
const EVENTS = [
  { year: '2006', tag: 'El comienzo', title: 'Los primeros pasos', description: 'Aquí contaremos cómo comenzó la congregación en Buritaca y quiénes hicieron parte de sus primeros años.' },
  { year: '2012', tag: 'Crecimiento', title: 'Crecimiento y consolidación', description: 'Espacio reservado para documentar una etapa importante del crecimiento de la iglesia.' },
  { year: '2016', tag: 'Ministerios', title: 'Nuevos caminos de servicio', description: 'Aquí podremos contar cómo surgieron o se fortalecieron los ministerios de la congregación.' },
  { year: '2020', tag: 'Fe', title: 'Una fe que permanece', description: 'Espacio para recordar cómo vivió la congregación los desafíos y aprendizajes de esta etapa.' },
  { year: 'Hoy', tag: 'Presente', title: 'Seguimos construyendo', description: 'Nuestra historia continúa. Seguimos creciendo en la fe y sirviendo a nuestra comunidad.' },
]

function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return reduced
}

export default function Historia() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const [activeItems, setActiveItems] = useState<number[]>([])
  const reduced = useReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const elements = Array.from(section.querySelectorAll<HTMLElement>('[data-history-index]'))
    const observer = new IntersectionObserver(entries => {
      setActiveItems(previous => {
        const next = new Set(previous)
        for (const entry of entries) {
          if (entry.isIntersecting) next.add(Number((entry.target as HTMLElement).dataset.historyIndex))
        }
        return [...next]
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' })
    elements.forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (reduced) { setProgress(1); return }
    let frame = 0
    const update = () => {
      frame = 0
      const track = trackRef.current
      if (!track) return
      const rect = track.getBoundingClientRect()
      const viewportMarker = window.innerHeight * 0.58
      const total = Math.max(rect.height, 1)
      const next = Math.max(0, Math.min(1, (viewportMarker - rect.top) / total))
      setProgress(current => Math.abs(current - next) > 0.001 ? next : current)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [reduced])

  // Una sola vid visual: cinco etapas de crecimiento sobre el mismo encuadre.
  // Las transiciones son reversibles y siguen el avance del scroll.
  const growth = reduced ? 1 : progress
  return (
    <section ref={sectionRef} id="historia" className="history" aria-labelledby="history-title">
      <div className="history__ambient" aria-hidden="true" />
      <div className="history__botanical history__botanical--top" aria-hidden="true">
        <img src="/images/vid-historia.webp" alt="" width="1168" height="1346" decoding="async" />
      </div>
      <div className="history__container">
        <header className="history__heading">
          <span className="history__eyebrow"><span /> NUESTRA HISTORIA <span /></span>
          <h2 id="history-title">El camino <em>recorrido</em></h2>
          <div className="history__heading-rule" aria-hidden="true" />
          <p>Una historia de fe, obediencia y fidelidad de Dios a lo largo de los años.</p>
        </header>

        <div className="history__timeline" ref={trackRef} style={{ '--history-progress': progress } as React.CSSProperties}>
          {/* Una sola fotografía, sin duplicados ni fondos repetidos. */}
          <div className="history__vine-rail" aria-hidden="true">
            <div className="history__vine-growth"
              style={{ '--vine-reveal': `${(growth * 100).toFixed(3)}%` } as React.CSSProperties}>
              <img
                className="history__vine-single"
                src="/images/historia/vid-cronologia.webp"
                alt=""
                decoding="async"
                width="724"
                height="2172"
              />
            </div>
          </div>
          {EVENTS.map((event, index) => {
            const visible = reduced || activeItems.includes(index)
            return (
              <article key={event.year} data-history-index={index} className={`history__event ${index % 2 ? 'history__event--reverse' : ''} ${visible ? 'is-visible' : ''}`}>
                <div className="history__visual">
                  <div className="history__landscape" aria-label={`Año ${event.year}`}>
                    <span className="history__landscape-sun" aria-hidden="true" />
                    <span className="history__landscape-mist" aria-hidden="true" />
                    <span className="history__landscape-leaf" aria-hidden="true">❧</span>
                    <span className="history__visual-year">{event.year}</span>
                    <span className="history__visual-stroke" aria-hidden="true" />
                    <span className="history__visual-caption">LA VID VERDADERA · BURITACA</span>
                  </div>
                </div>
                <div className="history__node" aria-hidden="true"><span /><i /></div>
                <div className="history__story">
                  <span className="history__tag"><span aria-hidden="true">✦</span>{event.tag}</span>
                  <h3>{event.title}</h3>
                  <span className="history__story-rule" aria-hidden="true" /><span className="history__story-corner" aria-hidden="true" />
                  <p>{event.description}</p>
                  <span className="history__story-date">{event.year}</span>
                </div>
              </article>
            )
          })}
        </div>
        <p className="history__draft-note">Cronología ilustrativa. Las fechas y los relatos se actualizarán con la historia documentada de la iglesia.</p>
      </div>
    </section>
  )
}
