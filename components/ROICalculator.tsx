import React, { useState } from 'react';
import { Calculator } from 'lucide-react';

export const ROICalculator: React.FC = () => {
  const [revenue, setRevenue] = useState<number>(50000);
  
  // Assumptions based on Webdesign Uplift
  const designUplift = 0.35; // 35% revenue increase through better UX/Design

  const projectedRevenue = revenue * (1 + designUplift);
  const extraRevenue = projectedRevenue - revenue;

  return (
    <section id="roi" className="py-24 bg-dark-900 border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Design ist ein Investment</h2>
          <p className="text-gray-400">Schlechtes Design kostet Umsatz. Gutes Design skaliert ihn.</p>
        </div>

        <div className="max-w-4xl mx-auto bg-black p-8 md:p-12 rounded-sm border border-white/10 shadow-2xl">
          <div className="grid md:grid-cols-2 gap-12">
            
            {/* Inputs */}
            <div className="space-y-8">
              <div>
                <label className="block text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">
                  Aktueller Monatsumsatz (€)
                </label>
                <input 
                  type="range" 
                  min="10000" 
                  max="500000" 
                  step="5000"
                  value={revenue}
                  onChange={(e) => setRevenue(Number(e.target.value))}
                  className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-brand-500"
                />
                <div className="mt-2 text-2xl font-mono text-white">€{revenue.toLocaleString()}</div>
              </div>

              <div className="p-4 bg-dark-card rounded border border-white/5 text-sm text-gray-500">
                <p>Kalkulationsbasis:</p>
                <ul className="list-disc ml-4 mt-2 space-y-1">
                  <li>Durchschnittlicher Uplift durch Premium UX: +35%</li>
                  <li>Verbesserte Brand Perception</li>
                  <li>Höhere Customer Lifetime Value</li>
                </ul>
              </div>
            </div>

            {/* Results */}
            <div className="flex flex-col justify-center space-y-6">
              <div className="bg-dark-card p-6 rounded border border-brand-500/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2">
                  <Calculator className="text-brand-500 opacity-20" size={48} />
                </div>
                <p className="text-sm text-gray-400 uppercase mb-1">Neues Potenzial</p>
                <div className="text-4xl md:text-5xl font-bold text-brand-500 font-mono">
                  +€{extraRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </div>
                <p className="text-xs text-brand-500/70 mt-2">Zusätzlicher Umsatz pro Monat</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};