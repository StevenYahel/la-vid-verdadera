'use client'

import { useEffect, useRef, useState } from 'react'
import { PASTORS } from '@/data/site'
import './pastors-premium.css'
import './verse-premium.css'

function useReveal<T extends HTMLElement>(threshold = 0.12) {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') { setVisible(true); return }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
    }, { threshold, rootMargin: '0px 0px -32px 0px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])
  return { ref, visible }
}

export default function Pastors() {
  const { ref, visible } = useReveal<HTMLElement>(0.08)
  return (
    <section id="pastores" ref={ref} className={`lv-pastors ${visible ? 'lv-pastors--visible' : ''}`} aria-labelledby="lv-pastors-title">
      <div className="lv-pastors__inner">
        <div className="lv-pastors__heading">
          <span className="lv-pastors__eyebrow"><span aria-hidden="true" /> NUESTRA IGLESIA · LIDERAZGO PASTORAL</span>
          <h2 id="lv-pastors-title">Pastores que guían <em>con amor.</em></h2>
          <p>Conoce a quienes sirven y acompañan a nuestra comunidad en su caminar con Cristo.</p>
        </div>

        <div className="lv-pastors__composition">
          <article className="lv-pastors__person lv-pastors__person--first">
            <div className="lv-pastors__portrait">
              <img src={PASTORS[0].image} alt={`Retrato de ${PASTORS[0].name}`} loading="lazy" decoding="async" />
              <span className="lv-pastors__photo-index" aria-hidden="true">01</span>
            </div>
            <div className="lv-pastors__identity">
              <h3>{PASTORS[0].name}</h3>
              <p>{PASTORS[0].role}</p>
            </div>
          </article>

          <div className="lv-pastors__message">
            <span className="lv-pastors__message-label">UN MENSAJE DE BIENVENIDA</span>
            <span className="lv-pastors__quote-mark" aria-hidden="true">“</span>
            <blockquote>
              Nuestro deseo es que cada persona pueda conocer el amor de Cristo y encontrar una familia donde crecer espiritualmente. Siempre serán bienvenidos en <strong>La Vid Verdadera.</strong>
            </blockquote>
            <span className="lv-pastors__message-rule" aria-hidden="true" />
            <p className="lv-pastors__signature">Con amor, sus pastores</p>
          </div>

          <article className="lv-pastors__person lv-pastors__person--second">
            <div className="lv-pastors__portrait">
              <img src={PASTORS[1].image} alt={`Retrato de ${PASTORS[1].name}`} loading="lazy" decoding="async" />
              <span className="lv-pastors__photo-index" aria-hidden="true">02</span>
            </div>
            <div className="lv-pastors__identity">
              <h3>{PASTORS[1].name}</h3>
              <p>{PASTORS[1].role}</p>
            </div>
          </article>
        </div>

        {/* Conexión visible entre los dos retratos: fuera del bloque del mensaje. */}
        <div className="lv-pastors__bond" aria-label="Unidos en un mismo propósito">
          <div className="lv-pastors__bond-track" aria-hidden="true">
            <span className="lv-pastors__bond-end lv-pastors__bond-end--left" />
            <span className="lv-pastors__bond-stroke lv-pastors__bond-stroke--left"><span className="lv-pastors__bond-flow lv-pastors__bond-flow--left" /></span>
            <span className="lv-pastors__bond-heart"><span className="lv-pastors__bond-heart-symbol">♥</span><span className="lv-pastors__bond-heart-halo" /></span>
            <span className="lv-pastors__bond-stroke lv-pastors__bond-stroke--right"><span className="lv-pastors__bond-flow lv-pastors__bond-flow--right" /></span>
            <span className="lv-pastors__bond-end lv-pastors__bond-end--right" />
          </div>
          <p className="lv-pastors__bond-label">UNIDOS EN UN MISMO PROPÓSITO</p>
        </div>

        <div className="lv-pastors__closing">
          <span className="lv-pastors__closing-line" aria-hidden="true" />
          <p>Dos vidas, un propósito: pastorear con amor, <strong>guiar con sabiduría y servir juntos al Reino de Dios.</strong></p>
          <span className="lv-pastors__closing-line" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}

// Sección independiente en su diseño, conservada como exportación para page.tsx.
export function VerseSection() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [videoReady, setVideoReady] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.16, rootMargin: '0px 0px -24px 0px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    if (!reduced && !saveData) setVideoReady(true)
  }, [visible])

  return (
    <section
      ref={ref}
      className={`lv-verse ${visible ? 'lv-verse--visible' : ''}`}
      aria-labelledby="lv-verse-title"
    >
      <div className="lv-verse__ambient" aria-hidden="true" />
      {videoReady && (
        <div className="lv-verse__video" aria-hidden="true">
          <iframe
            src="https://www.youtube-nocookie.com/embed/3O1zS5s_kRw?autoplay=1&mute=1&loop=1&playlist=3O1zS5s_kRw&controls=0&playsinline=1&rel=0&disablekb=1"
            title="Video ambiental de la sección Juan 15"
            loading="lazy"
            tabIndex={-1}
            allow="autoplay; encrypted-media; picture-in-picture"
          />
        </div>
      )}
      <div className="lv-verse__veil" aria-hidden="true" />
      <div className="lv-verse__inner">
        <p className="lv-verse__eyebrow"><span /> LA PALABRA QUE NOS IDENTIFICA <span /></p>
        <blockquote className="lv-verse__quote" id="lv-verse-title">
          <p className="lv-verse__lead">«Yo soy la vid;</p>
          <p className="lv-verse__highlight">ustedes son las ramas.»</p>
          <p className="lv-verse__continuation">El que permanece en mí, como yo en él, ese lleva mucho fruto.</p>
        </blockquote>
        <div className="lv-verse__rule" aria-hidden="true" />
        <p className="lv-verse__reference">JUAN 15:5 <span aria-hidden="true">·</span> LA VID VERDADERA</p>
      </div>
    </section>
  )
}
