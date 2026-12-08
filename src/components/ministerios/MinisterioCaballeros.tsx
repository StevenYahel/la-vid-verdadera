'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, ChevronDown, Clock3, UserRound, Users } from 'lucide-react'
import './ministerio-caballeros.css'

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

export default function MinisterioCaballeros({ ministry }: { ministry: Ministry }) {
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
    <section ref={sectionRef} id={ministry.id} aria-labelledby="mc-heading" className={`mc-section ${entered ? 'mc-entered' : ''}`}>
      <div className="mc-shell">
        <header className="mc-header">
          <div className="mc-kicker"><span className="mc-kicker-rule" /> 04 / NUESTRA COMUNIDAD</div>
          <span className="mc-header-side">LA VID VERDADERA · BURITACA</span>
        </header>

        <div className="mc-grid">
          <div className="mc-visual">
            <div className="mc-photo-mask">
              <div className="mc-photo">
                <Image src={ministry.image} alt="Encuentro del Ministerio de Caballeros de La Vid Verdadera" fill sizes="(max-width: 900px) 100vw, 48vw" className="mc-photo-image" />
                <div className="mc-photo-overlay" />
                <span className="mc-photo-caption">HOMBRES QUE CAMINAN EN FE</span>
              </div>
            </div>
            <div className="mc-photo-index"><span>04</span><span>— 05</span></div>
          </div>

          <div className="mc-content">
            <div className="mc-title-wrap">
              <p className="mc-overline">{ministry.tagline}</p>
              <h2 id="mc-heading">Ministerio <em>de Caballeros.</em></h2>
            </div>
            <p className="mc-description">{ministry.description}</p>
            <div className="mc-meta" aria-label="Información del ministerio">
              <span><Clock3 size={16} aria-hidden="true" />{ministry.schedule}</span>
              <span><UserRound size={16} aria-hidden="true" />{ministry.leader}</span>
              <span><Users size={16} aria-hidden="true" />{ministry.members}</span>
            </div>
            <div className="mc-program-heading"><span>FORMACIÓN · FRATERNIDAD · SERVICIO</span><span>01 — 04</span></div>
            <div className="mc-activities">
              {ministry.pillars.map((pillar, index) => {
                const expanded = open === index
                const panelId = `mc-detail-${index}`
                return (
                  <div className={`mc-activity ${expanded ? 'mc-activity-open' : ''}`} key={pillar.title} style={{ '--mc-delay': `${index * 95}ms` } as React.CSSProperties}>
                    <button className="mc-activity-button" type="button" aria-expanded={expanded} aria-controls={panelId} onClick={() => setOpen(expanded ? null : index)}>
                      <span className="mc-activity-num">0{index + 1}</span>
                      <span className="mc-activity-title">{pillar.title}</span>
                      <ChevronDown size={18} className="mc-chevron" aria-hidden="true" />
                    </button>
                    <div id={panelId} className="mc-activity-panel" inert={!expanded}><div><p>{pillar.desc}</p></div></div>
                  </div>
                )
              })}
            </div>
            <a className="mc-cta" href="/#contacto">Quiero unirme <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
