'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, ArrowRight, Star, Zap, Heart, Circle, Music2 } from 'lucide-react'
import './ministries-premium.css'

const MINISTRIES = [
  { id: 'ninos', name: 'Niños', tagline: 'Semillitas de fe', description: 'Formamos a la próxima generación en el amor de Jesús.', image: '/images/ministerio-ninos.jpg', icon: Star },
  { id: 'jovenes', name: 'Jóvenes', tagline: 'Generación de impacto', description: 'Conectamos jóvenes con propósito y una fe que transforma su presente y su futuro.', image: '/images/ministerio-jovenes.jpg', icon: Zap },
  { id: 'damas', name: 'Damas', tagline: 'Mujeres de fe', description: 'Creamos espacios para que las mujeres crezcan y sean fortalecidas.', image: '/images/ministerio-damas.jpg', icon: Heart },
  { id: 'caballeros', name: 'Caballeros', tagline: 'Hombres de Dios', description: 'Desarrollamos hombres íntegros que lideran con sabiduría.', image: '/images/ministerio-caballeros.jpg', icon: Circle },
  { id: 'musica', name: 'Música', tagline: 'Alabanza y adoración', description: 'Llevamos a la congregación a la presencia de Dios con cada nota y cada canto.', image: '/images/ministerio-musica.jpg', icon: Music2 },
]

export default function Ministries() {
  const sectionRef = useRef<HTMLElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !('IntersectionObserver' in window)) {
      setReady(true)
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('mp-in-view')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' })
    section.querySelectorAll<HTMLElement>('[data-mp-reveal]').forEach((node) => observer.observe(node))
    setReady(true)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="ministerios" ref={sectionRef} className={`mp-section ${ready ? 'mp-ready' : ''}`} aria-labelledby="mp-heading">
      <div className="mp-container">
        <header className="mp-header" data-mp-reveal>
          <div className="mp-heading-wrap">
            <p className="mp-eyebrow"><span className="mp-eyebrow-line" /> 02 / NUESTRA COMUNIDAD</p>
            <h2 id="mp-heading" className="mp-title">Hay un lugar para ti<br />y tu <em>familia.</em></h2>
            <p className="mp-intro">Distintas generaciones, una misma fe. Descubre los espacios donde crecemos y servimos juntos.</p>
          </div>
          <Link href="/ministerios" className="mp-all-link">Explorar ministerios <ArrowUpRight size={17} strokeWidth={1.7} /></Link>
        </header>

        <div className="mp-grid">
          {MINISTRIES.map((ministry, index) => {
            const Icon = ministry.icon
            return (
              <article key={ministry.id} className={`mp-card mp-card--${ministry.id}`} data-mp-reveal style={{ '--mp-order': index } as React.CSSProperties}>
                <Link className="mp-card-link" href={`/ministerios#${ministry.id}`} aria-label={`Conoce más sobre el ministerio de ${ministry.name}`}>
                  <div className="mp-photo-frame">
                    <img className="mp-photo" src={ministry.image} alt={`Ministerio de ${ministry.name} de La Vid Verdadera`} loading="lazy" decoding="async" />
                    <div className="mp-photo-shade" aria-hidden="true" />
                    <div className="mp-photo-index" aria-hidden="true">0{index + 1}</div>
                    <div className="mp-photo-caption">
                      <span className="mp-photo-tagline">{ministry.tagline}</span>
                      <h3>{ministry.name}</h3>
                    </div>
                    <span className="mp-photo-arrow" aria-hidden="true"><ArrowUpRight size={19} strokeWidth={1.7} /></span>
                  </div>
                  <div className="mp-card-detail">
                    <span className="mp-detail-icon" aria-hidden="true"><Icon size={17} strokeWidth={1.55} /></span>
                    <p>{ministry.description}</p>
                    <span className="mp-detail-cta">Conoce más <ArrowRight size={15} strokeWidth={1.7} /></span>
                  </div>
                </Link>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
