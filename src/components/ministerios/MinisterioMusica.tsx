'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, ChevronDown, Clock3, Music2, Users, UserRound } from 'lucide-react'
import './ministerio-musica.css'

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

export default function MinisterioMusica({ ministry }: { ministry: Ministry }) {
  const sectionRef = useRef<HTMLElement>(null)
  const [entered, setEntered] = useState(false)
  const [open, setOpen] = useState<number | null>(null)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    if (!('IntersectionObserver' in window)) { setEntered(true); return }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setEntered(true); observer.disconnect() }
    }, { threshold: 0.12 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section id={ministry.id} ref={sectionRef}
      className={`mm-section ${entered ? 'mm-entered' : ''}`}
      aria-labelledby="mm-heading">
      <div className="mm-wrap">
        <header className="mm-header">
          <div className="mm-kicker"><Music2 size={16} strokeWidth={1.5}/> 05 / NUESTROS MINISTERIOS</div>
          <div className="mm-heading-row">
            <h2 id="mm-heading">Ministerio <em>de Música.</em></h2>
            <div className="mm-header-side">
              <span className="mm-tagline">{ministry.tagline}</span>
              <p>{ministry.description}</p>
            </div>
          </div>
        </header>

        <div className="mm-visual">
          <Image src={ministry.image} alt="Equipo del Ministerio de Música de La Vid Verdadera"
            fill sizes="(max-width: 800px) 100vw, 1300px"
            className="mm-image" />
          <div className="mm-visual-overlay" aria-hidden="true" />
          <div className="mm-photo-caption"><span>LA VID VERDADERA</span><span>ADORACIÓN · SERVICIO · COMUNIDAD</span></div>
        </div>

        <div className="mm-details">
          <div className="mm-left">
            <div className="mm-label">SERVIMOS CON NUESTROS DONES</div>
            <h3>Más que música,<br/><em>adoración.</em></h3>
            <div className="mm-facts">
              <span><Clock3 size={17}/>{ministry.schedule}</span>
              <span><UserRound size={17}/>{ministry.leader}</span>
              <span><Users size={17}/>{ministry.members}</span>
            </div>
            <a className="mm-cta" href="/#contacto">Quiero unirme <ArrowUpRight size={18}/></a>
          </div>
          <div className="mm-right">
            <div className="mm-activity-heading"><span>LO QUE NOS MUEVE</span><span>01 — 04</span></div>
            {ministry.pillars.map((pillar, index) => {
              const expanded = open === index
              return <div className={`mm-item ${expanded ? 'mm-item-open' : ''}`} key={pillar.title}>
                <button type="button" className="mm-trigger" aria-expanded={expanded}
                  aria-controls={`mm-panel-${index}`}
                  onClick={() => setOpen(expanded ? null : index)}>
                  <span className="mm-num">0{index+1}</span>
                  <strong>{pillar.title}</strong>
                  <ChevronDown size={19} className="mm-chevron"/>
                </button>
                <div id={`mm-panel-${index}`} className="mm-panel" inert={!expanded}>
                  <div><p>{pillar.desc}</p></div>
                </div>
              </div>
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
