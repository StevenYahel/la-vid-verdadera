'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ArrowDown } from 'lucide-react'
import './ministries-hero.css'

/** Solo el hero. La página, navbar y los cinco ministerios permanecen en MinistriesPage.tsx. */
export default function MinistriesHero() {
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <section
      className={`mh-hero ${entered ? 'mh-hero--entered' : ''}`}
      aria-labelledby="mh-heading"
    >
      <div className="mh-hero__photo" aria-hidden="true">
        <Image
          src="/images/ministerios-vid-cruz.webp"
          alt=""
          fill
          priority
          quality={88}
          sizes="100vw"
          className="mh-hero__image"
        />
      </div>
      <div className="mh-hero__shade" aria-hidden="true" />

      <div className="mh-hero__container">
        <div className="mh-hero__content">
          <div className="mh-hero__eyebrow">
            <span className="mh-hero__eyebrow-rule" aria-hidden="true" />
            LA VID VERDADERA
          </div>

          <h1 id="mh-heading" className="mh-hero__title">
            <span className="mh-hero__title-line"><span>Nuestros</span></span>
            <span className="mh-hero__title-line mh-hero__title-line--gold"><span>Ministerios</span></span>
          </h1>

          <p className="mh-hero__description">
            Cinco espacios de crecimiento, comunidad y servicio donde cada persona
            encuentra su lugar en la familia de La Vid Verdadera.
          </p>

          <a className="mh-hero__cta" href="#ninos">
            <span>Conoce nuestros ministerios</span>
            <span className="mh-hero__cta-icon" aria-hidden="true">
              <ArrowDown size={18} strokeWidth={1.8} />
            </span>
          </a>
        </div>
      </div>

      <a className="mh-hero__scroll" href="#ninos" aria-label="Desplazarse a los ministerios">
        <ArrowDown size={18} strokeWidth={1.5} aria-hidden="true" />
      </a>
      <div className="mh-hero__transition" aria-hidden="true" />
    </section>
  )
}
