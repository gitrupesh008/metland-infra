import React from 'react';
import { motion } from 'motion/react';
import { Megaphone, Map, Building2, Handshake, Award, Smartphone } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function Services() {
  const { t } = useLanguage();

  const services = [
    { title: t.service1, icon: Megaphone },
    { title: t.service2, icon: Map },
    { title: t.service3, icon: Building2 },
    { title: t.service4, icon: Handshake },
    { title: t.service5, icon: Award },
    { title: t.service6, icon: Smartphone },
  ];

  return (
    <div className="pt-20 bg-brand-sand min-h-screen pb-24">
      <SEO title={t.seoServicesTitle} description={t.seoServicesDesc} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-brand-secondary font-light tracking-tight mb-6">
            <span className="italic text-brand-primary">{t.servicesTitle.split(' ')[0]}</span> {t.servicesTitle.split(' ').slice(1).join(' ')}
          </h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white border border-brand-gold shadow-sm hover:shadow-xl transition-all duration-300 p-10 flex flex-col items-center text-center group hover:border-brand-primary"
              >
                <div className="w-16 h-16 border border-brand-gold bg-brand-sand flex items-center justify-center mb-6 group-hover:bg-brand-primary transition-colors duration-300">
                  <Icon className="w-8 h-8 text-brand-primary group-hover:text-brand-sand transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-serif text-brand-secondary group-hover:text-brand-primary transition-colors">
                  {service.title}
                </h3>
              </motion.div>
            );
          })}
        </div>
        
        {/* Call to action connecting to contact */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 bg-brand-secondary text-brand-sand p-12 text-center relative overflow-hidden border border-brand-gold"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/20 rounded-full blur-2xl -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-gold/20 rounded-full blur-2xl -ml-16 -mb-16"></div>
          
          <h3 className="font-serif text-3xl md:text-4xl mb-4 relative z-10 italic">Ready to boost your project?</h3>
          <p className="font-sans text-white/80 mb-8 max-w-xl mx-auto relative z-10">Let our expert team handle the marketing, promotion, and development of your next premium real estate venture.</p>
          <Link to="/contact" className="inline-block relative z-10 px-8 py-4 bg-brand-primary text-white font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-brand-sand hover:text-brand-primary transition-colors">
            {t.contactUs}
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
