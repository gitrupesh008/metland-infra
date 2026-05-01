import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import SEO from '../components/SEO';

export default function Contact() {
  const { t } = useLanguage();

  return (
    <div className="pt-20 bg-brand-sand min-h-screen pb-24">
      <SEO title={t.seoContactTitle} description={t.seoContactDesc} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-brand-secondary font-light tracking-tight mb-6">
            <span className="italic text-brand-primary">{t.contactTitle.split(' ')[0]}</span> {t.contactTitle.split(' ').slice(1).join(' ')}
          </h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto"></div>
        </div>

        <div className="bg-white border border-brand-gold shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-brand-gold">
            {/* Contact Information */}
            <div className="p-12 md:p-16 flex flex-col justify-center">
              <div className="space-y-12">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 border border-brand-gold flex items-center justify-center shrink-0 bg-brand-sand">
                    <MapPin className="text-brand-primary w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-2">Office Address</h4>
                    <p className="text-base font-sans text-brand-secondary leading-relaxed max-w-sm">
                      {t.address}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 border border-brand-gold flex items-center justify-center shrink-0 bg-brand-sand">
                    <Phone className="text-brand-primary w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-2">WhatsApp / Phone</h4>
                    <p className="text-base font-sans text-brand-secondary leading-relaxed">{t.phone}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 border border-brand-gold flex items-center justify-center shrink-0 bg-brand-sand">
                    <Mail className="text-brand-primary w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-2">Email Address</h4>
                    <p className="text-base font-sans text-brand-secondary leading-relaxed">{t.emailUs}</p>
                  </div>
                </div>
              </div>

              {/* Map Embed configured for Guntur */}
              <div className="mt-16 border border-brand-gold bg-brand-sand p-2">
                <iframe 
                   title="METLAND INFRA Location"
                   src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15309.282928373729!2d80.4855903!3d16.32629!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4a75e0e0173eeb%3A0xc6cb5a62024ce2dc!2sPedakakani%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1714156637374!5m2!1sen!2sin" 
                   width="100%" 
                   height="250" 
                   style={{ border: 0 }} 
                   allowFullScreen={true} 
                   loading="lazy" 
                   referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

              {/* Social Links */}
              <div className="mt-16 pt-12 border-t border-brand-gold">
                <h4 className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-6">{t.followUs || "Follow Us"}</h4>
                <div className="flex gap-4">
                  <a href="#" className="w-12 h-12 flex items-center justify-center border border-brand-gold bg-brand-sand hover:bg-brand-primary text-brand-primary hover:text-white transition-colors">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                  </a>
                  <a href="#" className="w-12 h-12 flex items-center justify-center border border-brand-gold bg-brand-sand hover:bg-brand-primary text-brand-primary hover:text-white transition-colors">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37a4 4 0 1 1-3.66-4.43 4 4 0 0 1 3.66 4.43z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                  </a>
                  <a href="#" className="w-12 h-12 flex items-center justify-center border border-brand-gold bg-brand-sand hover:bg-brand-primary text-brand-primary hover:text-white transition-colors">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                  </a>
                  <a href="#" className="w-12 h-12 flex items-center justify-center border border-brand-gold bg-brand-sand hover:bg-brand-primary text-brand-primary hover:text-white transition-colors">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                  </a>
                  <a href="#" className="w-12 h-12 flex items-center justify-center border border-brand-gold bg-brand-sand hover:bg-brand-primary text-brand-primary hover:text-white transition-colors">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M16 16c-1 0-2-1-2-1l-1.5 1.5c-2.5-1.5-4-4-4-4l1.5-1.5c0-1-1-2-1-2-.5-1-1-1-1-1s-1 0-1.5.5a4 4 0 0 0-1 2.5c0 1.5 1.5 4.5 4.5 7.5s6 4.5 7.5 4.5c2.5 0 2.5-1 2.5-1 .5-.5.5-1.5.5-1.5s0-1-1-1-2-1-2-1z"/></svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-brand-sand/50 p-12 md:p-16 flex flex-col justify-center">
               <h3 className="text-2xl font-serif italic text-brand-secondary mb-8">Send an Inquiry</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-secondary mb-2">
                    {t.name}
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-4 bg-white border border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary transition-colors text-sm font-sans text-brand-secondary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-secondary mb-2">
                    {t.mobileNumber || "Mobile Number"}
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-4 bg-white border border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary transition-colors text-sm font-sans text-brand-secondary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-secondary mb-2">
                    {t.email}
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-4 bg-white border border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary transition-colors text-sm font-sans text-brand-secondary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-secondary mb-2">
                    {t.message}
                  </label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-4 bg-white border border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary transition-colors text-sm font-sans text-brand-secondary resize-none"
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-5 bg-brand-primary text-white font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-brand-secondary transition-colors mt-4"
                >
                  {t.sendMessage}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
