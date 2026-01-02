import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { Comparison } from './components/Comparison';
import { FeatureShowcase } from './components/FeatureShowcase';
import { ROICalculator } from './components/ROICalculator';
import { Contact } from './components/Contact';

function App() {
  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-brand-500 selection:text-white">
      <Header />
      <main>
        <Hero />
        <SocialProof />
        <Comparison />
        <FeatureShowcase />
        <ROICalculator />
        <Contact />
      </main>
    </div>
  );
}

export default App;