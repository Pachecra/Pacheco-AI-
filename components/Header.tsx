import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/Button';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
          <div className="w-8 h-8 bg-gradient-to-br from-white to-gray-500 rounded-sm"></div>
          <span className="text-xl font-bold tracking-widest text-white">PACHECO<span className="text-brand-500">AI</span></span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#problem" className="text-sm uppercase tracking-widest text-gray-400 hover:text-white transition-colors">Konzept</a>
          <a href="#features" className="text-sm uppercase tracking-widest text-gray-400 hover:text-white transition-colors">Expertise</a>
          <a href="#roi" className="text-sm uppercase tracking-widest text-gray-400 hover:text-white transition-colors">ROI</a>
          <Button 
            variant="outline" 
            className="!py-2 !px-6 text-sm"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Kontakt
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-dark-900 border-b border-white/10 py-8 px-6 flex flex-col gap-6">
           <a href="#problem" className="text-lg text-gray-300" onClick={() => setIsMobileMenuOpen(false)}>Konzept</a>
           <a href="#features" className="text-lg text-gray-300" onClick={() => setIsMobileMenuOpen(false)}>Expertise</a>
           <a href="#roi" className="text-lg text-gray-300" onClick={() => setIsMobileMenuOpen(false)}>ROI</a>
           <Button onClick={() => {
             setIsMobileMenuOpen(false);
             document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
           }}>
             Kontakt aufnehmen
           </Button>
        </div>
      )}
    </header>
  );
};