'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, ChevronDown, Clock3, Users, UserRound } from 'lucide-react'
import './ministerio-ninos.css'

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

export default function MinisterioNinos({ ministry }: { ministry: Ministry }) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [opened, setOpened] = useState<number | null>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (!('IntersectionObserver' in window)) {
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.1 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} id={ministry.id}
      className={`mn-section ${visible ? 'mn-visible' : ''}`}
      aria-labelledby="mn-heading">
      <div className="mn-shell">
        <div className="mn-media">
          <div className="mn-photo">
            <Image
              src={ministry.image}
              alt="Niños participando en una enseñanza bíblica en La Vid Verdadera"
              fill
              sizes="(max-width: 900px) 100vw, 48vw"
              className="mn-photo-image"
            />
            <span className="mn-photo-label">UNA GENERACIÓN QUE CRECE EN FE</span>
          </div>
          <div className="mn-meta">
            <span><Clock3 size={15}/>{ministry.schedule}</span>
            <span><UserRound size={15}/>{ministry.leader}</span>
            <span><Users size={15}/>{ministry.members}</span>
          </div>
          <div className="mn-photo-foot"><span>LA VID VERDADERA</span><span>BURITACA · MAGDALENA</span></div>
        </div>

        <div className="mn-content">
          <div className="mn-eyebrow"><span className="mn-rule"/> 01 / NUESTROS MINISTERIOS</div>
          <h2 id="mn-heading" className="mn-title">Ministerio <span>de Niños.</span></h2>
          <p className="mn-tagline">{ministry.tagline}</p>
          <p className="mn-description">{ministry.description}</p>
          <div className="mn-activities-head"><span>LO QUE HACEMOS</span><span>01 — 04</span></div>
          <div className="mn-accordion">
            {ministry.pillars.map((pillar, index) => {
              const open = opened === index
              const panelId = `mn-panel-${index}`
              return (
                <div className={`mn-activity ${open ? 'mn-activity-open' : ''}`} key={pillar.title}>
                  <button className="mn-activity-trigger" type="button"
                    aria-expanded={open} aria-controls={panelId}
                    onClick={() => setOpened(open ? null : index)}>
                    <span className="mn-activity-number">{String(index + 1).padStart(2, '0')}</span>
                    <span className="mn-activity-name">{pillar.title}</span>
                    <ChevronDown className="mn-activity-chevron" size={18} strokeWidth={1.7}/>
                  </button>
                  <div id={panelId} className="mn-activity-panel" inert={!open}>
                    <div><p>{pillar.desc}</p></div>
                  </div>
                </div>
              )
            })}
          </div>
          <a className="mn-cta" href="/#contacto">
            Quiero unirme <ArrowUpRight size={18} strokeWidth={1.8}/>
          </a>
        </div>
      </div>
    </section>
  )
}
