import workData from '../data/work.json'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import ProofBar from './components/ProofBar.jsx'
import Positioning from './components/Positioning.jsx'
import Work from './components/Work.jsx'
import { WhatWeMake, Process, WorkWithUs, FAQ } from './components/InfoSections.jsx'
import FinalCTA from './components/FinalCTA.jsx'
import { Footer, StickyBar } from './components/Footer.jsx'

const brands = workData.brands

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero brands={brands} />
        <ProofBar />
        <Positioning />
        <Work brands={brands} />
        <WhatWeMake />
        <Process />
        <WorkWithUs />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyBar />
    </>
  )
}
