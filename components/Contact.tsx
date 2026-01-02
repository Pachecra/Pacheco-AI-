import React from 'react';
import { Button } from './ui/Button';
import { Mail, Check } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-black to-dark-900 text-center relative overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
          <div className="w-[800px] h-[800px] bg-brand-500/5 rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
          Bereit für das <span className="text-brand-500">Upgrade?</span>
        </h2>
        
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
          Wir akzeptieren aktuell nur 3 neue Projekte pro Quartal, um höchste Qualität zu garantieren.
        </p>

        <div className="flex flex-col items-center gap-6">
          <a 
            href="mailto:service.pachecoai@gmail.com?subject=Projektanfrage&body=Hallo%20PachecoAI%20Team,%0A%0Awir%20m%C3%B6chten%20unsere%20Web-Pr%C3%A4senz%20auf%20das%20n%C3%A4chste%20Level%20heben."
            className="w-full max-w-md"
          >
            <Button fullWidth className="text-lg py-6 shadow-[0_0_40px_rgba(59,130,246,0.2)] hover:shadow-[0_0_60px_rgba(59,130,246,0.4)]">
              Projekt anfragen
            </Button>
          </a>

          <div className="flex items-center gap-2 text-gray-500 bg-black/40 px-4 py-2 rounded-full border border-white/10">
            <Mail size={16} />
            <span className="font-mono text-sm">service.pachecoai@gmail.com</span>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-gray-500">
           {["Persönliche Beratung", "Individuelle Analyse", "Fixed Price Guarantee"].map((item, i) => (
             <div key={i} className="flex items-center gap-2">
               <Check size={14} className="text-brand-500" />
               <span>{item}</span>
             </div>
           ))}
        </div>
        
        <footer className="mt-24 pt-8 border-t border-white/5 text-xs text-gray-600">
          <p>&copy; {new Date().getFullYear()} PachecoAI. Premium Webdesign & Automation.</p>
        </footer>
      </div>
    </section>
  );
};