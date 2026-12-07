'use client'

import { useEffect, useRef, useState } from 'react'
import './nosotros-hero-premium.css'

/** Hero exclusivo de /nosotros. El Navbar global se renderiza fuera de este componente. */
export default function NosotrosHero() {
  const sectionRef = useRef<HTMLElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08 },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  // Parallax suave, sin renderizar React en cada evento de scroll.
  useEffect(() => {
    const section = sectionRef.current
    const photo = photoRef.current
    if (!section || !photo || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const update = () => {
      frame = 0
      const rect = section.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > window.innerHeight) return
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height)
      photo.style.setProperty('--history-parallax', `${Math.round((progress - 0.5) * 32)}px`)
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`history-hero${visible ? ' history-hero--visible' : ''}`}
      aria-labelledby="history-hero-title"
    >
      <div className="history-hero__photo" ref={photoRef} aria-hidden="true" />
      <div className="history-hero__veil" aria-hidden="true" />
      <div className="history-hero__light" aria-hidden="true" />
      <div className="history-hero__grain" aria-hidden="true" />

      {/* Elementos botánicos transparentes, independientes de la fotografía. */}
      <div className="history-hero__vine history-hero__vine--top" aria-hidden="true">
        <img src="/images/vid-superior.png" alt="" decoding="async" />
      </div>
      <div className="history-hero__vine history-hero__vine--bottom" aria-hidden="true">
        <img src="/images/vid-inferior.png" alt="" decoding="async" />
      </div>

      <div className="history-hero__container">
        <div className="history-hero__content">
          <p className="history-hero__eyebrow">
            <span className="history-hero__eyebrow-line" aria-hidden="true" />
            Nuestra historia
          </p>

          <h1 id="history-hero-title" className="history-hero__title">
            <span className="history-hero__title-line">Donde comenzó</span>
            <span className="history-hero__title-line">nuestra</span>
            <em className="history-hero__title-line history-hero__title-line--gold">historia.</em>
          </h1>

          <p className="history-hero__description">
            Desde 2006, llevando el amor de Cristo a Buritaca,
            Magdalena y más allá. Una historia de fe, familia
            y propósito que continúa.
          </p>

          <div className="history-hero__timeline" aria-label="Desde nuestros comienzos en 2006 hasta hoy">
            <div className="history-hero__milestone">
              <span className="history-hero__milestone-pill">
                <span className="history-hero__milestone-symbol" aria-hidden="true">✦</span>
                2006
              </span>
              <span className="history-hero__milestone-caption">Nuestros comienzos</span>
            </div>
            <div className="history-hero__timeline-track" aria-hidden="true">
              <span className="history-hero__timeline-progress" />
              <span className="history-hero__timeline-spark" />
            </div>
            <div className="history-hero__milestone history-hero__milestone--last">
              <span className="history-hero__milestone-pill">
                <span className="history-hero__milestone-symbol" aria-hidden="true">✦</span>
                Hoy
              </span>
              <span className="history-hero__milestone-caption">Seguimos construyendo</span>
            </div>
          </div>
        </div>
      </div>

      <span className="history-hero__photo-caption">Buritaca, Magdalena · Nuestros comienzos</span>
      <div className="history-hero__bottom-fade" aria-hidden="true" />
    </section>
  )
}
