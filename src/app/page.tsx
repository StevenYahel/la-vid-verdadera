
import type { Metadata } from 'next'
import WelcomeIntro from '@/components/sections/WelcomeIntro'
import Navbar from '@/components/sections/Navbar'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Ministries from '@/components/sections/Ministries'
import Pastors, { VerseSection } from '@/components/sections/Pastors'
import Schedule from '@/components/sections/Schedule'
import Footer from '@/components/sections/Footer'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function Home() {
  return (
    <main>
      <WelcomeIntro />
      <Navbar />
      <Hero />
      <About />
      <Ministries />
      <Pastors />
      <VerseSection />
      <Schedule />
      <Footer />
    </main>
  )
}
