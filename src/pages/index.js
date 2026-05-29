import Head from 'next/head'
import dynamic from 'next/dynamic'
import Navbar from '../components/layout/Navbar'
import Hero from '../components/sections/Hero'
import Solutions from '../components/sections/Solutions'
import BankingShowcase from '../components/sections/BankingShowcase'
import CoreBankingFeatures from '../components/sections/CoreBankingFeatures'
import CaseStudies from '../components/sections/CaseStudies'

// Dynamic imports for below-the-fold components to reduce initial JS payload
const CTA = dynamic(() => import('../components/sections/CTA'))
const MobileShowcase = dynamic(() => import('../components/sections/MobileShowcase'))
const Insights = dynamic(() => import('../components/sections/Insights'))
const PaperlessCTA = dynamic(() => import('../components/sections/PaperlessCTA'))
const Footer = dynamic(() => import('../components/layout/Footer'))

export default function Home() {
  return (
    <>
      <Head>
        <title>N7 — Modern Banking</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="min-h-screen bg-[#000D12] text-white overflow-x-hidden">
        <Navbar />
        <Hero />
        <Solutions />
        <BankingShowcase />
        <CoreBankingFeatures />
        <CTA />
        <MobileShowcase />
        <Insights/>
        <CaseStudies />
        <PaperlessCTA />
        <Footer />
      </main>
    </>
  )
}
