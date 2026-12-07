'use client'

import { ArrowDown, ArrowUpRight, CalendarDays, Church, Heart, MapPin, Users } from 'lucide-react'
import './hero-premium.css'

const stats = [
  { icon: Users, value: '+100', label: 'Personas', description: 'Nuestra familia' },
  { icon: Church, value: '5', label: 'Ministerios', description: 'Sirviendo con propósito' },
  { icon: Heart, value: '+15', label: 'Años', description: 'Compartiendo la fe' },
]

function VineArtwork() {
  return (
    <div className="lv-vine-photo" aria-hidden="true">
      <img src="/images/vid-realista.png" alt="" loading="eager" decoding="async" />
    </div>
  )
}

function Waves() {
  return (
    <svg className="lv-waves" viewBox="0 0 1440 460" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="lv-silk" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#0E3C2E" stopOpacity="0" />
          <stop offset=".5" stopColor="#337C58" stopOpacity=".28" />
          <stop offset="1" stopColor="#77BA86" stopOpacity=".10" />
        </linearGradient>
        <linearGradient id="lv-light-line" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#E5C991" stopOpacity="0" />
          <stop offset=".48" stopColor="#F1D99B" stopOpacity=".55" />
          <stop offset="1" stopColor="#E5C991" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path className="lv-wave-layer lv-wave-layer-a" d="M0 385C280 430 480 360 700 285S1130 210 1440 275V460H0Z" fill="url(#lv-silk)" />
      <path className="lv-wave-layer lv-wave-layer-b" d="M0 425C330 455 550 385 790 320S1180 365 1440 245V460H0Z" fill="#4A9770" fillOpacity=".12" />
      <path className="lv-wave-line" d="M0 385C280 430 480 360 700 285S1130 210 1440 275" stroke="url(#lv-light-line)" strokeWidth="1.7" fill="none" />
      <path className="lv-wave-line lv-wave-line-second" d="M0 425C330 455 550 385 790 320S1180 365 1440 245" stroke="#B6DBAD" strokeOpacity=".25" strokeWidth="1.2" fill="none" />
    </svg>
  )
}

export default function Hero() {
  return (
    <section id="inicio" className="lv-hero" aria-labelledby="lv-hero-title">
      <div className="lv-ambient lv-ambient-one" aria-hidden="true" />
      <div className="lv-ambient lv-ambient-two" aria-hidden="true" />
      <div className="lv-hero-grain" aria-hidden="true" />
      <Waves />
      <VineArtwork />

      <div className="lv-hero-inner">
        <div className="lv-hero-main">
          <div className="lv-hero-copy">
            <p className="lv-eyebrow"><span /> Iglesia Cristiana Cuadrangular · Buritaca</p>
            <h1 id="lv-hero-title" className="lv-hero-title">
              <span>Un lugar para</span>
              <em>crecer en la fe.</em>
            </h1>
            <p className="lv-hero-description">Una comunidad que busca a Dios, crece en familia y vive su fe cada día.</p>
            <div className="lv-hero-actions">
              <a className="lv-button lv-button-primary" href="#nosotros">Conócenos <ArrowUpRight size={18} strokeWidth={1.8}/></a>
              <a className="lv-button lv-button-glass" href="#horarios"><CalendarDays size={18} strokeWidth={1.8}/> Horarios de reunión</a>
            </div>
          </div>
          <aside className="lv-verse-editorial" aria-label="Juan 15 versículo 5">
            <div className="lv-verse-heading">
              <span className="lv-verse-heading-line" aria-hidden="true" />
              <span>Juan 15:5</span>
              <span className="lv-verse-heading-line" aria-hidden="true" />
            </div>
            <blockquote className="lv-verse-quote">
              <span className="lv-verse-open" aria-hidden="true">“</span>
              <p>Yo soy la vid<br />verdadera...</p>
              <span className="lv-verse-close" aria-hidden="true">”</span>
            </blockquote>
            <img
              className="lv-verse-flourish-image"
              src="/images/linea-dorada.png"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
            />
          </aside>
        </div>

        <div className="lv-hero-bottom">
          <div className="lv-stats" aria-label="Nuestra comunidad en cifras">
            {stats.map(({ icon: Icon, value, label, description }) => (
              <div className="lv-stat" key={label}>
                <div className="lv-stat-top"><Icon size={21} strokeWidth={1.6} aria-hidden="true"/><strong>{value}</strong></div>
                <span className="lv-stat-label">{label}</span>
                <span className="lv-stat-description">{description}</span>
              </div>
            ))}
          </div>
          <div className="lv-hero-location"><MapPin size={16} aria-hidden="true" /> Buritaca · Magdalena · Colombia</div>
        </div>
        <a className="lv-scroll-cue" href="#nosotros" aria-label="Desplazarse a la sección Nosotros"><ArrowDown size={18}/></a>
      </div>
    </section>
  )
}
