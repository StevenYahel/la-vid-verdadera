'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ArrowRight, MapPin, Phone, Clock3, Camera, Share2 } from 'lucide-react'
import { NAV_LINKS, SITE, SCHEDULES } from '@/data/site'
import './footer-premium.css'

const navigation = NAV_LINKS.filter((link) => link.label !== 'Galería')
const isConfiguredSocial = (url: string | null | undefined, platform: string) =>
  Boolean(url && url !== '#' && url !== `https://${platform}.com` && url !== `https://www.${platform}.com`)

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [year, setYear] = useState(2026)

  useEffect(() => {
    setYear(new Date().getFullYear())
    const element = footerRef.current
    if (!element || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.08 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const whatsapp = SITE.contact.whatsapp?.replace(/\D/g, '') || '573145109891'
  const whatsappUrl = `https://wa.me/${whatsapp}`
  const socials = [
    { label: 'Facebook', href: SITE.contact.facebook, Icon: Share2, platform: 'facebook' },
    { label: 'Instagram', href: SITE.contact.instagram, Icon: Camera, platform: 'instagram' },
  ].filter(({ href, platform }) => isConfiguredSocial(href, platform))

  return (
    <footer id="contacto" ref={footerRef} className={`lv-footer ${visible ? 'lv-footer--visible' : ''}`}>
      <div className="lv-footer__ambient" aria-hidden="true" />
      <div className="lv-footer__container">
        <div className="lv-footer__intro lv-footer__reveal" style={{ '--lv-delay': '0ms' } as React.CSSProperties}>
          <div>
            <span className="lv-footer__eyebrow"><span /> UN LUGAR PARA TODOS</span>
            <h2>Siempre hay un lugar<br /><em>para ti.</em></h2>
            <p>Te esperamos para compartir, crecer en la fe y caminar juntos en Cristo.</p>
          </div>
          <a className="lv-footer__main-cta" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            Escríbenos por WhatsApp <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>

        <div className="lv-footer__rule" aria-hidden="true"><span /></div>

        <div className="lv-footer__columns">
          <div className="lv-footer__brand lv-footer__reveal" style={{ '--lv-delay': '130ms' } as React.CSSProperties}>
            <div className="lv-footer__identity">
              <img src="/images/logo.png" alt="Logotipo de La Vid Verdadera" width={70} height={70} loading="lazy" />
              <div>
                <strong>La Vid Verdadera</strong>
                <span>Iglesia Cristiana Cuadrangular</span>
              </div>
            </div>
            <p>{SITE.description}</p>
            {socials.length > 0 && (
              <div className="lv-footer__socials" aria-label="Redes sociales">
                {socials.map(({ href, Icon, label }) => (
                  <a key={label} href={href!} target="_blank" rel="noopener noreferrer" aria-label={label}>
                    <Icon size={17} strokeWidth={1.7} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <nav className="lv-footer__column lv-footer__reveal" style={{ '--lv-delay': '210ms' } as React.CSSProperties} aria-label="Navegación del pie de página">
            <h3>Explora</h3>
            <ul>
              {navigation.map((link) => (
                <li key={link.href}><a href={link.href}>{link.label}<ArrowUpRight size={13} aria-hidden="true" /></a></li>
              ))}
            </ul>
          </nav>

          <div className="lv-footer__column lv-footer__reveal" style={{ '--lv-delay': '290ms' } as React.CSSProperties}>
            <h3>Nos reunimos</h3>
            <ul className="lv-footer__times">
              {SCHEDULES.map((schedule) => (
                <li key={schedule.day}>
                  <span>{schedule.day}<small>{schedule.name}</small></span>
                  <strong>{schedule.time}</strong>
                </li>
              ))}
            </ul>
            <a className="lv-footer__subtle-link" href="/#horarios">Ver horarios <ArrowRight size={14} aria-hidden="true" /></a>
          </div>

          <div className="lv-footer__column lv-footer__contact lv-footer__reveal" style={{ '--lv-delay': '370ms' } as React.CSSProperties}>
            <h3>Encuéntranos</h3>
            <div className="lv-footer__contact-item">
              <MapPin size={18} aria-hidden="true" />
              <div><strong>{SITE.location.address}</strong><span>{SITE.location.city}</span></div>
            </div>
            <div className="lv-footer__contact-item">
              <Phone size={18} aria-hidden="true" />
              <div><a href={`tel:+${whatsapp}`}>314 510 9891</a><span>Teléfono y WhatsApp</span></div>
            </div>
            <a className="lv-footer__directions" href={SITE.location.mapsUrl} target="_blank" rel="noopener noreferrer">
              Cómo llegar <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lv-footer__verse lv-footer__reveal" style={{ '--lv-delay': '420ms' } as React.CSSProperties}>
          <Clock3 size={15} aria-hidden="true" />
          <span>«{SITE.verse.text}»</span>
          <cite>{SITE.verse.ref}</cite>
        </div>

        <div className="lv-footer__bottom">
          <span>© {year} {SITE.fullName}. Todos los derechos reservados.</span>
          <span>Buritaca · Magdalena · Colombia</span>
        </div>
      </div>
    </footer>
  )
}
