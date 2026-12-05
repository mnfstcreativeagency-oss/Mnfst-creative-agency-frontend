import { useEffect } from 'react';
import workData from '../data/ugcWork.json';
import '../styles/ugc.css';
import BookCallProvider from '../components/ugc/BookCallProvider.jsx';
import Hero from '../components/ugc/Hero.jsx';
import ProofBar from '../components/ugc/ProofBar.jsx';
import Positioning from '../components/ugc/Positioning.jsx';
import Work from '../components/ugc/Work.jsx';
import { WhatWeMake, Process, WorkWithUs, FAQ } from '../components/ugc/InfoSections.jsx';
import FinalCTA from '../components/ugc/FinalCTA.jsx';
import { Footer, StickyBar } from '../components/ugc/Footer.jsx';
import { loadAnalytics } from '../utils/ugcTrack.js';

const brands = workData.brands;

export default function UGC() {
  useEffect(() => {
    window.scrollTo(0, 0);
    loadAnalytics();
  }, []);

  return (
    <div className="ugc-page">
      <BookCallProvider>
        <a className="skip-link" href="#main">Skip to content</a>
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
      </BookCallProvider>
    </div>
  );
}
