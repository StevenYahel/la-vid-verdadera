'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { NAV_LINKS } from '@/data/site'
import './navbar-liquid-glass.css'

// Galería ya no existe. La filtramos aquí sin alterar site.ts.
const LINKS = NAV_LINKS.filter(link => link.label.toLowerCase() !== 'galería' && link.homeAnchor !== '#galeria')

type LinkItem = (typeof LINKS)[number]
type Capsule = { left: number; top: number; width: number; height: number; ready: boolean }
const EMPTY_CAPSULE: Capsule = { left: 0, top: 0, width: 0, height: 0, ready: false }

function useCapsule(activeKey: string, enabled = true) {
  const container = useRef<HTMLElement | null>(null)
  const items = useRef<Map<string, HTMLElement>>(new Map())
  const [capsule, setCapsule] = useState<Capsule>(EMPTY_CAPSULE)

  const setItem = useCallback((key: string, node: HTMLElement | null) => {
    if (node) items.current.set(key, node)
    else items.current.delete(key)
  }, [])

  const measure = useCallback(() => {
    if (!enabled || !container.current) return
    const item = items.current.get(activeKey)
    if (!item) {
      setCapsule(previous => ({ ...previous, ready: false }))
      return
    }
    const parentRect = container.current.getBoundingClientRect()
    const rect = item.getBoundingClientRect()
    setCapsule({
      left: rect.left - parentRect.left,
      top: rect.top - parentRect.top,
      width: rect.width,
      height: rect.height,
      ready: true,
    })
  }, [activeKey, enabled])

  useLayoutEffect(() => {
    measure()
    if (!enabled) return
    const observer = new ResizeObserver(measure)
    if (container.current) observer.observe(container.current)
    items.current.forEach(node => observer.observe(node))
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [measure, enabled])

  return { container, setItem, capsule }
}

export default function Navbar() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeAnchor, setActiveAnchor] = useState('#inicio')
  const [selectedKey, setSelectedKey] = useState<string | null>(null)
  const selectionTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 100)
        frame = 0
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!isHome) return
    const ids = LINKS.map(link => link.homeAnchor.slice(1))
    let frame = 0
    const detect = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const viewportTarget = Math.min(190, window.innerHeight * 0.34)
        let current = '#inicio'
        for (const id of ids) {
          const element = document.getElementById(id)
          if (element && element.getBoundingClientRect().top <= viewportTarget) current = `#${id}`
        }
        if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 32) {
          const contact = document.getElementById('contacto')
          if (contact) current = '#contacto'
        }
        setActiveAnchor(current)
      })
    }
    detect()
    window.addEventListener('scroll', detect, { passive: true })
    window.addEventListener('resize', detect)
    return () => {
      window.removeEventListener('scroll', detect)
      window.removeEventListener('resize', detect)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [isHome])

  useEffect(() => { setOpen(false); setSelectedKey(null) }, [pathname])

  useEffect(() => () => { if (selectionTimer.current) clearTimeout(selectionTimer.current) }, [])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const hrefOf = (link: LinkItem) => isHome ? link.homeAnchor : link.href
  const isActive = (link: LinkItem) => isHome
    ? activeAnchor === link.homeAnchor
    : link.href === pathname
  const activeKey = selectedKey ?? (LINKS.find(isActive)?.homeAnchor ?? '#inicio')
  const desktop = useCapsule(activeKey)
  const mobile = useCapsule(activeKey, open)

  const onNavigate = (link: LinkItem) => {
    setSelectedKey(link.homeAnchor)
    setOpen(false)
    if (isHome && link.homeAnchor === '#inicio') window.scrollTo({ top: 0, behavior: 'smooth' })
    // La cápsula responde inmediatamente; el seguimiento de scroll toma el control después.
    if (selectionTimer.current) clearTimeout(selectionTimer.current)
    selectionTimer.current = setTimeout(() => setSelectedKey(null), 1100)
  }

  const renderLinks = (mobileView: boolean) => LINKS.map((link, index) => {
    const active = activeKey === link.homeAnchor
    return (
      <a
        key={link.homeAnchor}
        ref={node => (mobileView ? mobile.setItem : desktop.setItem)(link.homeAnchor, node)}
        href={hrefOf(link)}
        onClick={() => onNavigate(link)}
        aria-current={active ? 'page' : undefined}
        className={`lv-nav-link ${mobileView ? 'lv-nav-link--mobile' : ''} ${active ? 'is-active' : ''}`}
      >
        <span>{link.label}</span>
        {mobileView && <span className="lv-nav-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>}
      </a>
    )
  })

  return (
    <>
      <header className={`lv-navbar ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <div className="lv-navbar-glass">
          <a href="/" className="lv-navbar-brand" aria-label="La Vid Verdadera, ir al inicio" onClick={() => setOpen(false)}>
            <img src="/images/logo.png" alt="" width="48" height="48" />
            <span className="lv-navbar-brand-copy">
              <strong>La Vid Verdadera</strong>
            </span>
          </a>

          <nav ref={desktop.container} className="lv-nav-desktop" aria-label="Navegación principal">
            <span
              aria-hidden="true"
              className={`lv-nav-capsule ${desktop.capsule.ready ? 'is-ready' : ''}`}
              style={{ width: desktop.capsule.width, height: desktop.capsule.height, transform: `translate3d(${desktop.capsule.left}px, ${desktop.capsule.top}px, 0)` }}
            />
            {renderLinks(false)}
          </nav>

          <a className="lv-navbar-visit" href={isHome ? '#horarios' : '/#horarios'} onClick={() => setOpen(false)}>
            Visítanos <ArrowUpRight size={17} aria-hidden="true" />
          </a>

          <button
            className="lv-navbar-toggle"
            type="button"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="lv-mobile-panel"
            onClick={() => setOpen(value => !value)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <div className={`lv-mobile-layer ${open ? 'is-open' : ''}`} aria-hidden={!open} inert={!open}>
        <button type="button" className="lv-mobile-backdrop" aria-label="Cerrar menú" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} />
        <div id="lv-mobile-panel" className="lv-mobile-panel" role="dialog" aria-modal={open ? 'true' : undefined} aria-label="Menú de navegación">
          <p className="lv-mobile-caption">Explora nuestra iglesia</p>
          <nav ref={mobile.container} className="lv-nav-mobile" aria-label="Navegación móvil">
            <span
              aria-hidden="true"
              className={`lv-nav-capsule lv-nav-capsule--mobile ${mobile.capsule.ready ? 'is-ready' : ''}`}
              style={{ width: mobile.capsule.width, height: mobile.capsule.height, transform: `translate3d(${mobile.capsule.left}px, ${mobile.capsule.top}px, 0)` }}
            />
            {renderLinks(true)}
          </nav>
          <a href={isHome ? '#horarios' : '/#horarios'} className="lv-mobile-visit" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
            Visítanos <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <p className="lv-mobile-signoff">Un lugar para crecer en la fe.</p>
        </div>
      </div>
    </>
  )
}
