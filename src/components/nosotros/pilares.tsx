'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Bird, Cross, Crown, HeartPulse } from 'lucide-react'
import './pilares-premium.css'

const PILARES = [
  {
    id: 0, tag: 'SALVA', name: 'Salvador', lead: 'Él nos salva.',
    subtitle: 'La cruz representa la salvación',
    text: 'Creemos en un Jesús que salva. Su sacrificio en la cruz nos da perdón, nos reconcilia con Dios y nos da vida eterna. La salvación es un regalo por gracia, recibido por fe en Él.',
    quote: 'Que si confesares con tu boca que Jesús es el Señor, y creyeres en tu corazón que Dios le levantó de los muertos, serás salvo.',
    verse: 'Romanos 10:9', image: '/images/pilar-salvador.jpg?v=2', Icon: Cross, color: '#B54C47',
  },
  {
    id: 1, tag: 'SANA', name: 'Sanador', lead: 'Él nos sana.',
    subtitle: 'Jesús restaura cuerpo y alma',
    text: 'Jesús sana, restaura y libera. Su obra redentora alcanza no solo el alma sino también el cuerpo. Creemos en un Dios que sana hoy como lo hizo ayer.',
    quote: 'Mas él herido fue por nuestras rebeliones, molido por nuestros pecados... y por su llaga fuimos nosotros curados.',
    verse: 'Isaías 53:5', image: '/images/pilar-sanador.jpg?v=2', Icon: HeartPulse, color: '#426C91',
  },
  {
    id: 2, tag: 'BAUTIZA', name: 'Bautizador', lead: 'Él nos bautiza.',
    subtitle: 'El Espíritu Santo nos capacita',
    text: 'Jesús bautiza con el Espíritu Santo y nos capacita para vivir y servir en la misión de Dios. La paloma representa su presencia y poder en nuestra vida.',
    quote: 'Y fueron todos llenos del Espíritu Santo, y comenzaron a hablar en otras lenguas, según el Espíritu les daba que hablasen.',
    verse: 'Hechos 2:4', image: '/images/pilar-bautizador.jpg?v=2', Icon: Bird, color: '#A7833D',
  },
  {
    id: 3, tag: 'VOLVERÁ', name: 'Rey Venidero', lead: 'Él volverá.',
    subtitle: 'Vivimos con esperanza eterna',
    text: 'Vivimos con la esperanza del regreso de Jesucristo como Rey. La corona representa su señorío eterno. Él viene pronto y nuestra fe mira hacia ese día glorioso.',
    quote: 'He aquí yo vengo pronto, y mi galardón conmigo, para recompensar a cada uno según sea su obra.',
    verse: 'Apocalipsis 22:12', image: '/images/pilar-rey.jpg?v=2', Icon: Crown, color: '#76618D',
  },
] as const

export default function Pilares() {
  const sectionRef = useRef<HTMLElement>(null)
  const [entered, setEntered] = useState(false)
  const [active, setActive] = useState(0)
  const [displayed, setDisplayed] = useState(0)
  const [changing, setChanging] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const activeRef = useRef(0)
  const pilar = PILARES[displayed]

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

  useEffect(() => () => { if (timeoutRef.current) clearTimeout(timeoutRef.current) }, [])

  function selectPilar(index: number) {
    if (index === activeRef.current) return
    activeRef.current = index
    setActive(index)
    setChanging(true)
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      setDisplayed(index)
      setChanging(false)
    }, 220)
  }

  return (
    <section ref={sectionRef} id="pilares" className={`pilares ${entered ? 'pilares--entered' : ''}`} aria-labelledby="pilares-heading">
      <div className="pilares__container">
        <header className="pilares__header">
          <div className="pilares__eyebrow"><span className="pilares__eyebrow-line"/> NUESTRA IDENTIDAD · IGLESIA CUADRANGULAR</div>
          <div className="pilares__heading-row">
            <h2 id="pilares-heading">Un mismo Cristo.<br/><em>Cuatro verdades.</em></h2>
            <p>Cuatro verdades bíblicas que expresan nuestra fe y la esperanza que compartimos.</p>
          </div>
        </header>

        <div className="pilares__explorer" style={{ '--pilar-accent': pilar.color } as React.CSSProperties}>
          <div className="pilares__layout">
            <div className={`pilares__photo ${changing ? 'pilares__changing' : ''}`}>
              <div className="pilares__photo-inner">
                <Image src={pilar.image} alt={`Representación de Cristo ${pilar.name.toLowerCase()}`} fill unoptimized sizes="(max-width: 700px) 100vw, (max-width: 1100px) 45vw, 540px" className="pilares__image" />
                <div className="pilares__photo-shade" />
                <span className="pilares__photo-index">0{displayed + 1} / 04</span>
                <div className="pilares__photo-bottom">
                  <span className="pilares__photo-caption">CRISTO {pilar.name.toUpperCase()}</span>
                  <span className="pilares__photo-tag">{pilar.tag}</span>
                </div>
              </div>
            </div>
            <article className={`pilares__article ${changing ? 'pilares__changing' : ''}`} aria-live="polite" aria-atomic="true">
              <div className="pilares__article-top"><span>EL EVANGELIO CUADRANGULAR</span><span>0{displayed + 1} — 04</span></div>
              <div className="pilares__article-body">
                <span className="pilares__small-label">CRISTO {pilar.name.toUpperCase()}</span>
                <h3>{pilar.lead}</h3>
                <p className="pilares__subtitle">{pilar.subtitle}</p>
                <p className="pilares__description">{pilar.text}</p>
              </div>
              <blockquote className="pilares__verse">
                <span className="pilares__verse-symbol" aria-hidden="true">“</span>
                <p>{pilar.quote}</p>
                <footer><span className="pilares__verse-rule" /> {pilar.verse}</footer>
              </blockquote>
            </article>
          </div>
          <nav className="pilares__nav" aria-label="Seleccionar pilar de la fe">
            <div className="pilares__nav-head"><span>EXPLORA LOS CUATRO PILARES</span><span>SELECCIONA UNA VERDAD</span></div>
            <div className="pilares__tabs">
              {PILARES.map((item) => {
                const Icon = item.Icon
                const selected = item.id === active
                return (
                  <button type="button" key={item.id} onClick={() => selectPilar(item.id)} className={`pilares__tab ${selected ? 'pilares__tab--active' : ''}`} aria-pressed={selected} style={{ '--tab-accent': item.color } as React.CSSProperties}>
                    <span className="pilares__tab-icon"><Icon size={21} strokeWidth={1.65} aria-hidden="true" /></span>
                    <span className="pilares__tab-copy"><span className="pilares__tab-overline">0{item.id + 1} / CRISTO</span><strong>{item.name}</strong></span>
                  </button>
                )
              })}
            </div>
          </nav>
        </div>
      </div>
    </section>
  )
}
