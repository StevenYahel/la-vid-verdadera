'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Heart, HandHeart, UsersRound, Music2, Cross, Sprout, GitBranch } from 'lucide-react'
import './vision-mision-premium.css'

const VALUES = [
  { label: 'Fe genuina', Icon: Cross },
  { label: 'Amor incondicional', Icon: Heart },
  { label: 'Servicio desinteresado', Icon: HandHeart },
  { label: 'Comunidad auténtica', Icon: UsersRound },
  { label: 'Adoración de corazón', Icon: Music2 },
]

export default function VisionMision() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -35px 0px' },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="vision-mision"
      aria-labelledby="vmv-heading"
      className={`vmv-section${visible ? ' vmv-is-visible' : ''}`}
    >
      <div className="vmv-container">
        <header className="vmv-heading">
          <span className="vmv-eyebrow"><span aria-hidden="true" />Nuestra esencia<span aria-hidden="true" /></span>
          <h2 id="vmv-heading">Lo que nos <em>define.</em></h2>
          <p>Una misma fe, un propósito compartido.</p>
          <span className="vmv-heading-rule" aria-hidden="true" />
        </header>

        <div className="vmv-feature-grid">
          <article className="vmv-panel vmv-vision">
            <div className="vmv-botanical vmv-botanical--sprout" aria-hidden="true"><Image src="/images/vmv-brote.webp" alt="" fill sizes="(max-width: 600px) 190px, 300px" className="vmv-botanical-img" /></div>
            <div className="vmv-panel-top">
              <span className="vmv-index vmv-index--with-icon"><Sprout size={19} strokeWidth={1.65} aria-hidden="true" /><span className="vmv-index-text">01 <span aria-hidden="true">/</span> VISIÓN</span></span>
            </div>
            <div className="vmv-panel-content">
              <span className="vmv-overline">Nuestra visión</span>
              <h3>Ser una iglesia<br />que transforma.</h3>
              <p>Ser una iglesia que transforma personas, familias y comunidades con el poder del evangelio de Jesucristo, llevando su amor hasta los confines de Buritaca, Magdalena y más allá.</p>
            </div>
            <div className="vmv-panel-bottom" aria-hidden="true"><span className="vmv-draw-line" /><span className="vmv-small-cross">✦</span></div>
          </article>

          <article className="vmv-panel vmv-mission">
            <div className="vmv-botanical vmv-botanical--branch" aria-hidden="true"><Image src="/images/vmv-rama.webp" alt="" fill sizes="(max-width: 600px) 210px, 340px" className="vmv-botanical-img" /></div>
            <div className="vmv-panel-top">
              <span className="vmv-index vmv-index--with-icon"><GitBranch size={19} strokeWidth={1.65} aria-hidden="true" /><span className="vmv-index-text">02 <span aria-hidden="true">/</span> MISIÓN</span></span>
            </div>
            <div className="vmv-panel-content">
              <span className="vmv-overline">Nuestra misión</span>
              <h3>Hacer discípulos<br />que hagan discípulos.</h3>
              <p>Llevar el amor de Cristo a cada persona, ayudarles a crecer en su fe, equiparlos para servir a Dios y a los demás, y enviarlos a cumplir el gran mandamiento.</p>
            </div>
            <div className="vmv-panel-bottom" aria-hidden="true"><span className="vmv-draw-line" /><span className="vmv-small-cross">✦</span></div>
          </article>
        </div>

        <article className="vmv-values">
          <div className="vmv-botanical vmv-botanical--grapes" aria-hidden="true"><Image src="/images/vmv-racimo.webp" alt="" fill sizes="(max-width: 600px) 140px, 260px" className="vmv-botanical-img" /></div>
          <div className="vmv-values-intro">
            <span className="vmv-index">03 <span aria-hidden="true">/</span> VALORES</span>
            <h3>Lo que nos mueve<br /><em>cada día.</em></h3>
          </div>
          <div className="vmv-values-body">
            <p>Fe genuina, amor incondicional, servicio desinteresado, comunidad auténtica y adoración de corazón. Los pilares que sostienen todo lo que hacemos.</p>
            <ul className="vmv-values-list" aria-label="Nuestros valores">
              {VALUES.map((value, index) => (
                <li key={value.label} style={{ '--vmv-delay': `${index * 100}ms` } as React.CSSProperties}>
                  <value.Icon className="vmv-value-icon" size={18} strokeWidth={1.75} aria-hidden="true" /><span>{value.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <svg className="vmv-values-watermark" viewBox="0 0 160 160" fill="none" aria-hidden="true">
            <path d="M80 9 98 57 150 59 109 91 124 143 80 113 36 143 51 91 10 59 62 57 80 9Z" stroke="currentColor" strokeWidth="1.3" />
          </svg>
        </article>
      </div>
    </section>
  )
}
