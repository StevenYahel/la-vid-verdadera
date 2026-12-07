'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, CalendarDays, MapPin, Maximize2, X } from 'lucide-react'
import './ubicacion-premium.css'

const IMAGE = '/images/buritaca-ubicacion.png'
const MAPS_URL = 'https://maps.app.goo.gl/hpAKgjn89SdiwmxN7'

export default function Ubicacion() {
  const sectionRef = useRef<HTMLElement>(null)
  const openButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const [visible, setVisible] = useState(false)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (!('IntersectionObserver' in window)) { setVisible(true); return }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
    }, { threshold: 0.08 })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!expanded) return
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpanded(false)
      if (event.key !== 'Tab') return
      const first = closeButtonRef.current
      const last = document.querySelector<HTMLAnchorElement>('.place-lightbox__link')
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = oldOverflow
      window.removeEventListener('keydown', onKeyDown)
      openButtonRef.current?.focus()
    }
  }, [expanded])

  return (
    <>
      <section id="ubicacion" ref={sectionRef} aria-labelledby="place-title" className={`place-section${visible ? ' place-section--visible' : ''}`}>
        <div className="place-section__ambient" aria-hidden="true" />
        <div className="place-section__inner">
          <header className="place-section__header">
            <p className="place-section__eyebrow"><span /> NUESTRO LUGAR <span /></p>
            <h2 id="place-title" className="place-section__title">Nuestra fe tiene raíces en <em>Buritaca.</em></h2>
            <div className="place-section__rule" aria-hidden="true" />
            <p className="place-section__lead">Dios nos ha permitido crecer, servir y compartir el evangelio desde este rincón del Magdalena. Este es el lugar que llamamos hogar y la comunidad a la que servimos.</p>
          </header>

          <figure className="place-section__figure">
            <div className="place-section__image-frame">
              <img className="place-section__image" src={IMAGE} alt="Vista aérea informativa de Buritaca, Magdalena, con la ubicación de la Iglesia Cristiana Cuadrangular, la Troncal del Caribe y la playa" loading="lazy" decoding="async" />
            </div>
            <figcaption className="place-section__caption">
              <span><MapPin size={15} strokeWidth={1.8} aria-hidden="true" /> Buritaca, Magdalena · Colombia</span>
              <button ref={openButtonRef} type="button" onClick={() => setExpanded(true)} className="place-section__expand"><Maximize2 size={16} aria-hidden="true" /> Ampliar imagen</button>
            </figcaption>
          </figure>

          <footer className="place-section__footer">
            <div className="place-section__footer-copy">
              <span className="place-section__footer-kicker"><CalendarDays size={15} aria-hidden="true" /> DESDE 2006</span>
              <p>Una historia de fe que sigue creciendo.</p>
            </div>
            <a className="place-section__maps" href={MAPS_URL} target="_blank" rel="noopener noreferrer">Cómo llegar <ArrowUpRight size={19} aria-hidden="true" /></a>
          </footer>
        </div>
      </section>

      {expanded && (
        <div className="place-lightbox" role="dialog" aria-modal="true" aria-label="Imagen ampliada de Buritaca" onMouseDown={event => { if (event.target === event.currentTarget) setExpanded(false) }}>
          <button ref={closeButtonRef} className="place-lightbox__close" type="button" onClick={() => setExpanded(false)} aria-label="Cerrar imagen"><X size={22} /></button>
          <div className="place-lightbox__image-area"><img src={IMAGE} alt="Vista aérea completa de Buritaca con referencias de la iglesia, la carretera y la playa" /></div>
          <div className="place-lightbox__bottom"><span>Buritaca · Magdalena · Colombia</span><a className="place-lightbox__link" href={MAPS_URL} target="_blank" rel="noopener noreferrer">Cómo llegar <ArrowUpRight size={17} /></a></div>
        </div>
      )}
    </>
  )
}
