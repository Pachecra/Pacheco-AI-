import React, { useState, useEffect } from 'react';
import { Monitor, Code2, Sparkles, Layout } from 'lucide-react';

export const FeatureShowcase: React.FC = () => {
  const [step, setStep] = useState(0);

  // Simulation loop for visualization
  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    { text: "Brand Analyse...", icon: <Monitor size={20} /> },
    { text: "Design System Erstellung...", icon: <Layout size={20} className="animate-pulse" /> },
    { text: "Code Entwicklung...", icon: <Code2 size={20} /> },
    { text: "AI Integration...", icon: <Sparkles size={20} /> },
  ];

  return (
    <section id="features" className="py-24 bg-black overflow-hidden">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left: Copy */}
        <div>
          <h2 className="text-4xl font-bold text-white mb-6">
            Technologie trifft <br/>
            <span className="text-brand-500">Ästhetik.</span>
          </h2>
          <p className="text-gray-400 mb-8 text-lg leading-relaxed">
            Wir entwickeln keine einfachen Webseiten. Wir erschaffen digitale Ökosysteme, die durch Design beeindrucken und durch Technologie performen.
          </p>
          
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-sm bg-dark-card border border-white/5 flex items-center justify-center text-brand-500 shrink-0">
                <Layout />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg">Signature Design</h4>
                <p className="text-gray-500 text-sm">Einzigartige visuelle Sprache, die Ihre Marke vom Wettbewerb abhebt. Keine Templates.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-sm bg-dark-card border border-white/5 flex items-center justify-center text-brand-500 shrink-0">
                <Sparkles />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg">Intelligent Core</h4>
                <p className="text-gray-500 text-sm">Integration modernster AI-Modelle für dynamische Inhalte und personalisierte User Journeys.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visual Demo Mockup */}
        <div className="relative">
          {/* Glow effect */}
          <div className="absolute inset-0 bg-brand-500/10 blur-[100px] rounded-full"></div>
          
          <div className="relative bg-dark-card border border-white/10 rounded-xl overflow-hidden shadow-2xl max-w-md mx-auto">
            {/* Mock Header */}
            <div className="bg-black/50 p-4 flex justify-between items-center border-b border-white/5">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-600"></div>
                <div className="w-3 h-3 rounded-full bg-gray-600"></div>
              </div>
              <span className="text-xs text-gray-500 font-mono">DEPLOYMENT_STATUS: LIVE</span>
            </div>

            {/* Mock Content */}
            <div className="p-6 h-[400px] flex flex-col relative">
              
              {/* Visual Frame */}
              <div className="flex-1 bg-black/40 rounded-lg mb-4 p-4 relative overflow-hidden group border border-white/5">
                <div className="absolute inset-0 flex items-center justify-center">
                     <div className={`transition-all duration-700 ${step === 0 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
                        <div className="w-24 h-24 rounded-full border border-gray-700 flex items-center justify-center">
                            <span className="text-xs text-gray-500">BRAND</span>
                        </div>
                     </div>
                     <div className={`absolute transition-all duration-700 ${step === 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
                        <div className="grid grid-cols-2 gap-2 w-32">
                            <div className="h-12 bg-gray-800 rounded"></div>
                            <div className="h-12 bg-gray-800 rounded"></div>
                            <div className="h-24 bg-gray-800 rounded col-span-2"></div>
                        </div>
                     </div>
                     <div className={`absolute transition-all duration-700 ${step === 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
                        <div className="font-mono text-xs text-brand-500">
                            &lt;Component /&gt;<br/>
                            &lt;System /&gt;<br/>
                            ...rendering
                        </div>
                     </div>
                     <div className={`absolute transition-all duration-700 ${step === 3 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
                        <div className="text-center">
                            <Sparkles className="mx-auto text-brand-500 mb-2" />
                            <span className="text-white font-bold">Optimized</span>
                        </div>
                     </div>
                </div>
                
                {/* Scanning overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-brand-500/0 via-brand-500/5 to-brand-500/0 h-full w-full pointer-events-none animate-pulse"></div>
              </div>

              {/* Progress Simulation */}
              <div className="space-y-3">
                 <div className="flex items-center gap-2 text-gray-400 text-xs uppercase tracking-wider mb-2">
                   {steps[step].icon}
                   <span>{steps[step].text}</span>
                 </div>
                 
                 <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                   <div 
                    className="h-full bg-brand-500 transition-all duration-500" 
                    style={{ width: `${((step + 1) / 4) * 100}%` }}
                   ></div>
                 </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};