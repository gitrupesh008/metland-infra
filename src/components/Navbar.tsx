import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import { Language } from '../translations';
import { MetlandLogo } from './Logo';

export default function Navbar() {
  const { t, language, setLanguage } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
  };

  const navLinks = [
    { label: t.home, href: '/' },
    { label: t.about, href: '/about' },
    { label: t.services, href: '/services' },
    { label: t.contact, href: '/contact' },
  ];

  return (
    <nav className="fixed w-full z-50 transition-all duration-300 bg-white/80 backdrop-blur-sm border-b border-brand-gold h-20 px-4 sm:px-6 lg:px-12 flex items-center">
      <div className="w-full flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0 flex items-center gap-3 decoration-transparent">
          <MetlandLogo className="w-12 h-12" />
          <span className="font-bold tracking-tight text-base uppercase text-brand-secondary">METLAND INFRA</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`text-sm font-medium transition-colors uppercase tracking-widest ${location.pathname === link.href ? 'text-brand-primary font-bold' : 'text-brand-secondary hover:text-brand-primary'}`}
            >
              {link.label}
            </Link>
          ))}
          
          <div className="h-4 w-[1px] bg-brand-gold"></div>
          
          {/* Language Switcher */}
          <div className="flex items-center text-brand-primary font-sans text-xs border border-brand-gold/30 rounded px-2 py-1 hover:border-brand-primary/50 transition-colors">
            <Globe className="w-4 h-4 mr-1.5 opacity-70" />
            <select
              value={language}
              onChange={(e) => changeLanguage(e.target.value as Language)}
              className="bg-transparent border-none outline-none cursor-pointer uppercase font-bold text-brand-primary appearance-none pr-4"
              style={{ backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right center', backgroundSize: '12px' }}
            >
              <option value="en">ENGLISH</option>
              <option value="te">తెలుగు</option>
              <option value="hi">हिंदी</option>
            </select>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-brand-secondary hover:text-brand-primary"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-20 left-0 w-full bg-white border-b border-brand-gold overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-3 py-2 text-base font-medium rounded-sm uppercase tracking-widest ${location.pathname === link.href ? 'text-brand-primary font-bold bg-brand-sand' : 'text-brand-secondary hover:text-brand-primary hover:bg-brand-sand'}`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex items-center text-brand-primary font-sans text-sm px-3 py-2 mt-4 border-t border-brand-gold/50 pt-4">
                 <Globe className="w-5 h-5 mr-3 opacity-70" />
                 <select
                   value={language}
                   onChange={(e) => { changeLanguage(e.target.value as Language); setIsMenuOpen(false); }}
                   className="bg-transparent border-none outline-none cursor-pointer uppercase font-bold text-brand-primary flex-1 appearance-none"
                   style={{ backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right center', backgroundSize: '16px' }}
                 >
                   <option value="en">ENGLISH</option>
                   <option value="te">తెలుగు</option>
                   <option value="hi">हिंदी</option>
                 </select>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
