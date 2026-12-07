'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Image as ImageIcon } from 'lucide-react'
import './about-premium.css'

const VALUES = [
  { number: '01', title: 'Amamos a Dios', description: 'Levantamos a Jesús como el centro de todo lo que hacemos.' },
  { number: '02', title: 'Amamos a las personas', description: 'Construimos relaciones que transforman vidas.' },
  { number: '03', title: 'Servimos a nuestra comunidad', description: 'Llevamos esperanza y servicio a nuestra ciudad y más allá.' },
]

// Cuando recibas la foto, guárdala en public/images/congregacion-la-vid.jpg y activa esta opción.
const HAS_CONGREGATION_PHOTO = false
const CONGREGATION_PHOTO = '/images/congregacion-la-vid.jpg'

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const targets = Array.from(section.querySelectorAll<HTMLElement>('[data-about-reveal]'))
    // Se activa la preparación solo después de que el navegador tenga disponible el observador.
    // Los elementos que ya están en pantalla se muestran inmediatamente.
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('lv-about--entered')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.13, rootMargin: '0px 0px -35px 0px' })

    targets.forEach((target) => {
      if (target.getBoundingClientRect().top < window.innerHeight * 0.87) {
        target.classList.add('lv-about--entered')
      } else {
        observer.observe(target)
      }
    })
    section.classList.add('lv-about--motion-ready')
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="nosotros" className="lv-about" aria-labelledby="lv-about-title">
      <div className="lv-about__container">
        <div className="lv-about__topline" data-about-reveal="line">
          <span className="lv-about__eyebrow"><span className="lv-about__eyebrow-line" /> 01 / QUIÉNES SOMOS</span>
          <span className="lv-about__topline-brand">LA VID VERDADERA · BURITACA</span>
        </div>

        <div className="lv-about__main">
          <div className="lv-about__content">
            <h2 id="lv-about-title" className="lv-about__title" data-about-reveal="words">
              Una iglesia para<br className="lv-about__desktop-break" /> toda la <em>familia.</em>
            </h2>
            <p className="lv-about__description" data-about-reveal="rise">
              Iglesia Cristiana Cuadrangular La Vid Verdadera existe para llevar el amor
              de Cristo a cada persona, ayudarles a crecer en su fe y equiparlos para
              servir a Dios y a los demás en <strong>Buritaca, Magdalena</strong> y más allá.
            </p>
            <Link href="/nosotros" className="lv-about__link" data-about-reveal="rise">
              <span>Conoce nuestra historia</span>
              <span className="lv-about__link-icon" aria-hidden="true"><ArrowUpRight size={19} strokeWidth={1.7} /></span>
            </Link>
          </div>

          <div className="lv-about__visual" data-about-reveal="photo">
            <div className="lv-about__visual-inner">
              {HAS_CONGREGATION_PHOTO ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={CONGREGATION_PHOTO} alt="Congregación de la Iglesia Cristiana Cuadrangular La Vid Verdadera reunida en un culto" className="lv-about__photo" loading="lazy" decoding="async" />
              ) : (
                <div className="lv-about__placeholder" aria-label="Espacio reservado para una fotografía de la congregación">
                  <span className="lv-about__placeholder-frame" aria-hidden="true" />
                  <ImageIcon size={32} strokeWidth={1.1} aria-hidden="true" />
                  <span className="lv-about__placeholder-title">Nuestra comunidad</span>
                  <span className="lv-about__placeholder-subtitle">Aquí irá una fotografía real de la congregación</span>
                </div>
              )}
            </div>
            <div className="lv-about__image-caption"><span>UNA COMUNIDAD DE FE</span><span>BURITACA, MAGDALENA</span></div>
          </div>
        </div>

        <div className="lv-about__values" aria-label="Nuestros valores">
          {VALUES.map((value) => (
            <div className="lv-about__value" key={value.number} data-about-reveal="value">
              <span className="lv-about__value-number">{value.number}</span>
              <div><h3>{value.title}</h3><p>{value.description}</p></div>
            </div>
          ))}
        </div>

        <div className="lv-about__closing" data-about-reveal="rise">
          <span className="lv-about__closing-line" aria-hidden="true" />
          <p>«Porque de él, y por él, y para él, son todas las cosas. A él sea la gloria por los siglos. Amén.»</p>
          <span className="lv-about__closing-reference">ROMANOS 11:36</span>
        </div>
      </div>
    </section>
  )
}
