'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, ChevronDown, Clock3, UserRound, Users } from 'lucide-react'
import './ministerio-damas.css'

type Ministry = {
  id: string
  name: string
  tagline: string
  image: string
  leader: string
  schedule: string
  members: string
  description: string
  pillars: { title: string; desc: string }[]
}

export default function MinisterioDamas({ ministry }: { ministry: Ministry }) {
  const ref = useRef<HTMLElement>(null)
  const [entered, setEntered] = useState(false)
  const [open, setOpen] = useState<number | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setEntered(true)
        observer.disconnect()
      }
    }, { threshold: 0.1 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} id={ministry.id} aria-labelledby="md-heading" className={`md-section ${entered ? 'md-entered' : ''}`}>
      <div className="md-container">
        <header className="md-heading-wrap">
          <div className="md-heading-main">
            <p className="md-eyebrow"><span /> 03 / NUESTRA COMUNIDAD</p>
            <h2 id="md-heading">Ministerio <em>de Damas.</em></h2>
          </div>
          <div className="md-heading-side">
            <span className="md-overline">{ministry.tagline}</span>
            <p>{ministry.description}</p>
          </div>
        </header>

        <div className="md-photo-wrap">
          <div className="md-photo">
            <Image src={ministry.image} fill priority={false} sizes="(max-width: 900px) 100vw, 1250px" alt="Encuentro del Ministerio de Damas de La Vid Verdadera" className="md-photo-image" />
            <div className="md-photo-shade" />
            <div className="md-photo-caption"><span>MUJERES QUE CRECEN JUNTAS EN FE</span><span>03 / 05</span></div>
          </div>
        </div>

        <div className="md-info">
          <div><Clock3 size={17} aria-hidden="true"/><span>{ministry.schedule}</span></div>
          <div><UserRound size={17} aria-hidden="true"/><span>{ministry.leader}</span></div>
          <div><Users size={17} aria-hidden="true"/><span>{ministry.members}</span></div>
        </div>

        <div className="md-program">
          <div className="md-program-intro">
            <p className="md-overline">CRECER · COMPARTIR · SERVIR</p>
            <h3>Un lugar para <em>florecer.</em></h3>
            <p>Conoce los espacios en los que compartimos nuestra fe y caminamos juntas.</p>
            <a href="/#contacto" className="md-cta">Quiero unirme <ArrowUpRight size={18} aria-hidden="true"/></a>
          </div>
          <div className="md-activities">
            {ministry.pillars.map((pillar, index) => {
              const expanded = open === index
              const id = `md-detail-${index}`
              return (
                <div className={`md-activity ${expanded ? 'md-activity-open' : ''}`} key={pillar.title} style={{ '--md-delay': `${index * 90}ms` } as React.CSSProperties}>
                  <button type="button" aria-expanded={expanded} aria-controls={id} className="md-activity-button" onClick={() => setOpen(expanded ? null : index)}>
                    <span className="md-number">0{index + 1}</span>
                    <span className="md-activity-title">{pillar.title}</span>
                    <ChevronDown size={18} className="md-chevron" aria-hidden="true"/>
                  </button>
                  <div id={id} className="md-activity-detail" inert={!expanded}><div><p>{pillar.desc}</p></div></div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
