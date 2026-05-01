import React from 'react';
import { Facebook, Instagram, Youtube, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-secondary text-white/60 text-[10px] uppercase tracking-widest py-8 border-t border-brand-primary mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex gap-6 md:gap-8">
          <span className="hover:text-white transition-colors cursor-pointer">HQ: Guntur</span>
        </div>
        
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 text-center md:text-left">
          <div className="flex gap-4 items-center">
            <a href="https://www.facebook.com/profile.php?id=61552661816401&rdid=IBy3q7ECneGNb4TL&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1E5Loxzo9W%2F#" className="text-white/60 hover:text-brand-primary transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://www.instagram.com/arunsugun5?igsh=NTFoMjA2MjNuaGhr" className="text-white/60 hover:text-brand-primary transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://www.youtube.com/@MetlandRealty" className="text-white/60 hover:text-brand-primary transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
            <a href="https://www.linkedin.com/in/arun-sugun-80680a360/" className="text-white/60 hover:text-brand-primary transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="text-white/60 hover:text-brand-primary transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
              </svg>
            </a>
          </div>
          <span className="text-white hover:text-brand-gold transition-colors cursor-pointer">Call: +91 7416647416</span>
          <span className="text-white/40">
            &copy; {new Date().getFullYear()} METLAND INFRA CONSTRUCTION BUILDERS PRIVATE LIMITED
          </span>
        </div>
      </div>
    </footer>
  );
}
