import React from 'react';
import { XCircle, CheckCircle2, ArrowRight } from 'lucide-react';

export const Comparison: React.FC = () => {
  return (
    <section id="problem" className="py-24 bg-dark-800 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Design bestimmt Wahrnehmung</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            In einer digitalen Welt ist Ihre Website Ihr Showroom. 
            Standard-Templates kosten Sie Vertrauen und Umsatz.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Old Way */}
          <div className="p-8 rounded-sm bg-dark-900 border border-white/5 flex flex-col relative overflow-hidden group">
            <h3 className="text-xl font-bold text-gray-500 mb-6 uppercase tracking-wider">Standard Templates</h3>
            <ul className="space-y-4 flex-1">
              {[
                "Austauschbares 'Baukasten' Design",
                "Langsame Ladezeiten & schlechte UX",
                "Keine Markenidentität erkennbar",
                "Statisch & ohne Intelligenz",
                "Niedrige Conversion-Rates"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-500">
                  <XCircle className="w-5 h-5 text-gray-700 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pacheco Way */}
          <div className="p-8 rounded-sm bg-gradient-to-br from-dark-card to-black border border-brand-500/20 flex flex-col relative overflow-hidden shadow-[0_0_50px_rgba(59,130,246,0.05)] group">
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <CheckCircle2 size={120} className="text-brand-500" />
            </div>
            <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-wider flex items-center gap-2">
              Pacheco Signature Stack
              <span className="px-2 py-0.5 bg-brand-500 text-white text-[10px] font-bold rounded-sm">PRO</span>
            </h3>
            <ul className="space-y-4 flex-1">
              {[
                "Maßgeschneidertes High-End UI/UX",
                "React & Next.js für maximale Performance",
                "Tiefenpsychologisches Verkaufsdesign",
                "Integrierte AI-Funktionalitäten",
                "Skalierbare Architektur"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-white">
                  <CheckCircle2 className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 pt-6 border-t border-brand-500/10 flex justify-between items-center">
              <p className="text-sm text-brand-500 font-mono">Ergebnis: Marktführerschaft</p>
              <ArrowRight className="text-brand-500 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};