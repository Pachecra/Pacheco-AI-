import React from 'react';
import { Button } from './ui/Button';
import { ChevronRight, Monitor, Cpu, TrendingUp } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-dark-900 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-600/10 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-[100px]"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/5 mb-8 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
          <span className="text-xs uppercase tracking-widest text-gray-300">Limited Capacity Q2 2025</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
          Exzellenz im <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500">
            Digitalen Raum.
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-3xl mx-auto font-light">
          Wir verbinden High-End Webdesign mit intelligenter Automatisierung.
          <span className="block mt-2 text-white/90">Für Marken, die den Status Quo nicht akzeptieren.</span>
        </p>

        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <Button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="group flex items-center gap-2"
          >
            Strategiegespräch vereinbaren
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/5 pt-10">
           <div className="flex flex-col items-center">
              <Monitor className="w-8 h-8 text-brand-500 mb-2" />
              <h3 className="text-2xl font-bold text-white">Premium</h3>
              <p className="text-sm text-gray-500 uppercase tracking-wider">UI/UX Design</p>
           </div>
           <div className="flex flex-col items-center">
              <Cpu className="w-8 h-8 text-brand-500 mb-2" />
              <h3 className="text-2xl font-bold text-white">Smart</h3>
              <p className="text-sm text-gray-500 uppercase tracking-wider">AI Integration</p>
           </div>
           <div className="flex flex-col items-center">
              <TrendingUp className="w-8 h-8 text-brand-500 mb-2" />
              <h3 className="text-2xl font-bold text-white">Growth</h3>
              <p className="text-sm text-gray-500 uppercase tracking-wider">Focus</p>
           </div>
        </div>
      </div>
    </section>
  );
};