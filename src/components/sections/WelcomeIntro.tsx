'use client'

import { useEffect, useState } from 'react'
import './welcome-intro.css'

const SESSION_KEY = 'la-vid-welcome-seen'
const INTRO_DURATION = 3500
const EXIT_DURATION = 950

type Phase = 'checking' | 'playing' | 'leaving' | 'hidden'

export default function WelcomeIntro() {
  const [phase, setPhase] = useState<Phase>('checking')

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === '1' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setPhase('hidden')
        return
      }
    } catch { /* The intro still works if storage is blocked. */ }
    setPhase('playing')
    const timer = window.setTimeout(() => setPhase('leaving'), INTRO_DURATION)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (phase !== 'leaving') return
    try { sessionStorage.setItem(SESSION_KEY, '1') } catch { /* Optional storage. */ }
    const timer = window.setTimeout(() => setPhase('hidden'), EXIT_DURATION)
    return () => window.clearTimeout(timer)
  }, [phase])

  if (phase === 'hidden') return null

  return (
    <div
      className={`lv-welcome lv-welcome--${phase}`}
      role="status"
      aria-label="Bienvenido a la Iglesia Cristiana Cuadrangular La Vid Verdadera"
      aria-live="off"
    >
      <div className="lv-welcome__grain" aria-hidden="true" />
      <div className="lv-welcome__light" aria-hidden="true" />
      <div className="lv-welcome__horizon" aria-hidden="true" />
      <div className="lv-welcome__orbit lv-welcome__orbit--outer" aria-hidden="true" />
      <div className="lv-welcome__orbit lv-welcome__orbit--inner" aria-hidden="true" />

      <svg className="lv-welcome__vine" viewBox="0 0 1100 620" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="lv-welcome-gold" x1="130" y1="540" x2="960" y2="50" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8c7849" stopOpacity="0" />
            <stop offset=".42" stopColor="#e7d09b" stopOpacity=".65" />
            <stop offset=".75" stopColor="#f7e6b6" stopOpacity=".9" />
            <stop offset="1" stopColor="#a08b5d" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="lv-welcome__vine-path" d="M78 540 C205 552 268 450 344 422 C433 390 478 441 532 386 C577 339 535 278 589 246 C650 210 725 282 774 217 C815 163 772 112 849 91 C894 79 939 95 1018 45" stroke="url(#lv-welcome-gold)" strokeWidth="1.6" strokeLinecap="round" />
        <path className="lv-welcome__vine-leaf" d="M582 257 C550 202 576 170 630 165 C625 210 607 237 582 257Z" stroke="#d8c48b" strokeOpacity=".5" strokeWidth="1.2" />
        <path className="lv-welcome__vine-leaf lv-welcome__vine-leaf--two" d="M776 217 C809 223 835 203 844 175 C807 174 787 189 776 217Z" stroke="#d8c48b" strokeOpacity=".45" strokeWidth="1.2" />
      </svg>

      <div className="lv-welcome__composition">
        <div className="lv-welcome__crest">
          <span className="lv-welcome__crest-glow" aria-hidden="true" />
          <img src="/images/logo.png" alt="" width="86" height="86" className="lv-welcome__logo" />
        </div>
        <div className="lv-welcome__eyebrow-mask">
          <p className="lv-welcome__eyebrow">Iglesia Cristiana Cuadrangular</p>
        </div>
        <div className="lv-welcome__title-mask">
          <h2 className="lv-welcome__title">La Vid <em>Verdadera</em></h2>
        </div>
        <div className="lv-welcome__divider" aria-hidden="true"><span /></div>
        <div className="lv-welcome__subtitle-mask">
          <p className="lv-welcome__subtitle">«Permaneced en mí» <span>— Juan 15:4</span></p>
        </div>
      </div>

      <div className="lv-welcome__footer" aria-hidden="true">
        <span>Buritaca · Magdalena · Colombia</span>
        <span className="lv-welcome__footer-mark">FE · COMUNIDAD · PROPÓSITO</span>
      </div>
      <button
        type="button"
        className="lv-welcome__skip"
        onClick={() => setPhase('leaving')}
        disabled={phase === 'leaving'}
        aria-label="Omitir animación de bienvenida"
      >
        Saltar introducción <span aria-hidden="true">↗</span>
      </button>
    </div>
  )
}
