'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Clock3, UserRound, Users, Plus } from 'lucide-react'
import './ministerio-jovenes.css'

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

export default function MinisterioJovenes({ ministry }: { ministry: Ministry }) {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [open, setOpen] = useState<number | null>(null)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.12 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section id={ministry.id} ref={sectionRef} aria-labelledby="mj-heading" className={`mj-section ${visible ? 'mj-visible' : ''}`}>
      <div className="mj-wrap">
        <div className="mj-intro">
          <div className="mj-copy">
            <div className="mj-kicker"><span /> 02 / NUESTROS MINISTERIOS</div>
            <h2 id="mj-heading" className="mj-heading"><span>Ministerio</span><em>de Jóvenes.</em></h2>
            <p className="mj-tagline">{ministry.tagline}</p>
            <p className="mj-description">{ministry.description}</p>
            <a className="mj-join" href="/#contacto">Quiero unirme <ArrowUpRight size={18} /></a>
          </div>
          <div className="mj-visual">
            <div className="mj-photo">
              <Image src={ministry.image} alt="Encuentro del Ministerio de Jóvenes de La Vid Verdadera" fill sizes="(max-width: 900px) 100vw, 50vw" className="mj-img" />
              <div className="mj-photo-caption"><span>CRECER JUNTOS EN LA FE</span><span>02 / 05</span></div>
            </div>
            <div className="mj-facts">
              <span><Clock3 size={15} />{ministry.schedule}</span>
              <span><UserRound size={15} />{ministry.leader}</span>
              <span><Users size={15} />{ministry.members}</span>
            </div>
          </div>
        </div>
        <div className="mj-program">
          <div className="mj-program-heading"><span>UNA GENERACIÓN CON PROPÓSITO</span><h3>Lo que nos mueve.</h3><p>Explora las áreas en las que crecemos y servimos.</p></div>
          <div className="mj-cards">
            {ministry.pillars.map((item, index) => {
              const expanded = open === index
              return (
                <div className={`mj-card ${expanded ? 'mj-card-open' : ''}`} key={item.title} style={{ '--mj-delay': `${index * 95}ms` } as React.CSSProperties}>
                  <button type="button" aria-expanded={expanded} aria-controls={`mj-detail-${index}`} onClick={() => setOpen(expanded ? null : index)} className="mj-card-trigger">
                    <span className="mj-card-number">0{index + 1}</span>
                    <span className="mj-card-title">{item.title}</span>
                    <span className="mj-card-plus"><Plus size={17} /></span>
                  </button>
                  <div id={`mj-detail-${index}`} className="mj-card-detail" inert={!expanded}><div><p>{item.desc}</p></div></div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
