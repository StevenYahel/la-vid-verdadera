'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, CalendarDays, Clock3, Heart, MapPin, MessageCircle, Navigation } from 'lucide-react'
import { SITE } from '@/data/site'
import './schedule-premium.css'

const PHONE_DISPLAY = '314 510 9891'
const PHONE_E164 = '573145109891'
const WHATSAPP_URL = `https://wa.me/${PHONE_E164}?text=${encodeURIComponent('Hola, Dios les bendiga. Quisiera recibir información para visitar la Iglesia La Vid Verdadera.')}`

const MEETINGS = [
  { day: 'Lunes', title: 'Culto de oración', time: '6:00 p. m.', note: 'Duración aproximada: 1 hora', number: '01' },
  { day: 'Miércoles', title: 'Día de ayuno', time: 'Congregacional', note: 'Durante el día', number: '02' },
  { day: 'Jueves', title: 'Culto formal', time: '7:00 p. m.', note: 'Duración aproximada: 1 hora', number: '03' },
  { day: 'Domingo', title: 'Escuela dominical y culto principal', time: '7:30 a. m.', note: 'Hasta las 9:30 a. m.', number: '04' },
]

export default function Schedule() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    if (!('IntersectionObserver' in window)) { setVisible(true); return }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.unobserve(entry.target) }
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="horarios" ref={sectionRef} className={`lv-schedule ${visible ? 'lv-schedule--visible' : ''}`} aria-labelledby="lv-schedule-title">
      <div className="lv-schedule__container">
        <header className="lv-schedule__heading lv-schedule__reveal">
          <span className="lv-schedule__eyebrow"><span aria-hidden="true" /> TE ESPERAMOS</span>
          <div className="lv-schedule__heading-grid">
            <h2 id="lv-schedule-title">Siempre hay un <em>lugar para ti.</em></h2>
            <p>Nos reunimos para adorar, aprender de la Palabra y crecer juntos en la fe. Nos alegrará recibirte.</p>
          </div>
        </header>

        <div className="lv-schedule__layout">
          <div className="lv-schedule__meetings lv-schedule__reveal">
            <div className="lv-schedule__section-top"><span><CalendarDays size={16} aria-hidden="true" /> Nuestras reuniones</span><span>SEMANA A SEMANA</span></div>
            <div className="lv-schedule__meeting-list">
              {MEETINGS.map((meeting, index) => (
                <article className="lv-schedule__meeting" key={meeting.day} style={{ '--item-index': index } as React.CSSProperties}>
                  <span className="lv-schedule__meeting-number" aria-hidden="true">{meeting.number}</span>
                  <div className="lv-schedule__meeting-main"><h3>{meeting.day}</h3><p>{meeting.title}</p></div>
                  <div className="lv-schedule__meeting-time"><strong>{meeting.time}</strong><span>{meeting.note}</span></div>
                </article>
              ))}
            </div>
            <div className="lv-schedule__welcome"><Heart size={20} strokeWidth={1.6} aria-hidden="true"/><div><strong>¿Es tu primera vez?</strong><p>Ven como eres. Queremos que te sientas en familia desde el primer momento. La entrada es gratuita y los niños son bienvenidos.</p></div></div>
          </div>

          <aside className="lv-schedule__visit lv-schedule__reveal" aria-label="Información para visitarnos">
            <div className="lv-schedule__visit-top"><span>PLANEA TU VISITA</span><ArrowUpRight size={18} aria-hidden="true"/></div>
            <div className="lv-schedule__visit-content">
              <div className="lv-schedule__visit-mark" aria-hidden="true"><MapPin size={27} strokeWidth={1.25}/></div>
              <h3>Nos encantará <em>conocerte.</em></h3>
              <p>Estamos en Buritaca, Magdalena, Colombia. Si es tu primera visita, escríbenos y te ayudaremos a llegar.</p>
              <div className="lv-schedule__contact-block">
                <span>CONTACTO DE LA IGLESIA</span>
                <a className="lv-schedule__phone" href="tel:+573145109891">{PHONE_DISPLAY}</a>
                <span className="lv-schedule__contact-note">Llamadas y WhatsApp</span>
              </div>
              <a className="lv-schedule__whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} aria-hidden="true"/> Escríbenos por WhatsApp <ArrowUpRight size={17} aria-hidden="true"/></a>
              {SITE.location.mapsUrl && <a className="lv-schedule__directions" href={SITE.location.mapsUrl} target="_blank" rel="noopener noreferrer"><Navigation size={16} aria-hidden="true"/> Cómo llegar <ArrowUpRight size={16} aria-hidden="true"/></a>}
            </div>
            <div className="lv-schedule__visit-footer"><Clock3 size={15} aria-hidden="true"/> Te esperamos en nuestras reuniones</div>
          </aside>
        </div>
      </div>
    </section>
  )
}
