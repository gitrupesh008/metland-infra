import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../LanguageContext';
import SEO from '../components/SEO';

export default function About() {
  const { t } = useLanguage();

  const images = {
    about: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    team: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80', // Replace with proper team image if needed
  };

  return (
    <div className="pt-20 bg-brand-sand min-h-screen">
      <SEO title={t.seoAboutTitle} description={t.seoAboutDesc} ogImage={images.about} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Core Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/5] relative overflow-hidden shadow-2xl">
              <img 
                src={images.about} 
                alt="METLAND INFRA Buildings" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-brand-primary flex flex-col items-center justify-center text-white shadow-xl p-6 text-center z-10 hidden md:flex border border-brand-gold/50">
              <span className="text-5xl font-serif font-light text-brand-gold">10+</span>
              <span className="text-[10px] uppercase tracking-widest mt-2 font-medium">Years of Trust</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl text-brand-secondary font-light tracking-tight mb-8">
              {t.aboutTitle.split(' ')[0]} <span className="italic text-brand-primary">{t.aboutTitle.split(' ').slice(1).join(' ')}</span>
            </h2>
            <div className="space-y-6 text-gray-700 text-base leading-relaxed font-sans border-l border-brand-gold pl-6 mb-12">
              <p>{t.aboutText1}</p>
              <p>{t.aboutText2}</p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-12 border-t border-brand-gold/50">
              <div>
                <h4 className="text-4xl font-serif font-light text-brand-primary mb-1">2012</h4>
                <p className="text-[10px] uppercase tracking-widest text-gray-500 font-medium">{t.established}</p>
              </div>
              <div>
                <h4 className="text-4xl font-serif font-light text-brand-primary mb-1">25+</h4>
                <p className="text-[10px] uppercase tracking-widest text-gray-500 font-medium">{t.projectsCompleted}</p>
              </div>
              <div>
                <h4 className="text-4xl font-serif font-light text-brand-primary mb-1">500+</h4>
                <p className="text-[10px] uppercase tracking-widest text-gray-500 font-medium">{t.happyFamilies}</p>
              </div>
              <div>
                <h4 className="text-4xl font-serif font-light text-brand-primary mb-1">8</h4>
                <p className="text-[10px] uppercase tracking-widest text-gray-500 font-medium">{t.industryAwards}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mission and Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="bg-white p-12 border border-brand-gold shadow-sm"
           >
              <h3 className="text-3xl font-serif italic text-brand-secondary mb-6">{t.missionTitle}</h3>
              <p className="text-gray-700 font-sans leading-relaxed">{t.missionDesc}</p>
           </motion.div>
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="bg-brand-primary text-white p-12 shadow-lg"
           >
              <h3 className="text-3xl font-serif italic text-brand-gold mb-6">{t.visionTitle}</h3>
              <p className="text-white/90 font-sans leading-relaxed">{t.visionDesc}</p>
           </motion.div>
        </div>

        {/* Core Values */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-brand-secondary font-light tracking-tight mb-6">
            <span className="italic text-brand-primary">{t.valuesTitle.split(' ')[0]}</span> {t.valuesTitle.split(' ').slice(1).join(' ')}
          </h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
           {[t.value1, t.value2, t.value3, t.value4].map((value, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="flex flex-col items-center p-8 bg-white border border-brand-gold/30 text-center hover:border-brand-primary transition-colors"
             >
                <div className="w-12 h-12 rounded-full bg-brand-sand flex items-center justify-center mb-6 border border-brand-gold">
                  <span className="text-brand-primary font-serif italic">{i + 1}</span>
                </div>
                <h4 className="text-lg font-serif font-medium text-brand-secondary">{value}</h4>
             </motion.div>
           ))}
        </div>

        {/* Team Expertise */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
           <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
           >
              <h2 className="font-serif text-4xl mb-6 text-brand-secondary font-light tracking-tight">
                {t.teamTitle.split(' ')[0]} <span className="italic text-brand-primary">{t.teamTitle.split(' ').slice(1).join(' ')}</span>
              </h2>
              <p className="text-gray-700 font-sans leading-relaxed border-l border-brand-gold pl-6 text-lg">
                {t.teamDesc}
              </p>
           </motion.div>
           <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative aspect-[3/2] overflow-hidden shadow-xl"
           >
             <div className="absolute inset-0 bg-brand-secondary/10 z-10 mix-blend-multiply"></div>
              <img 
                src={images.team} 
                alt="Expert Architecture Team" 
                className="w-full h-full object-cover"
              />
           </motion.div>
        </div>

        {/* Strength Section */}
        <div className="bg-brand-secondary text-brand-sand p-12 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
          
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <motion.h2 
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-3xl md:text-5xl text-brand-gold font-light tracking-tight mb-8"
            >
              {t.strengthTitle}
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-white/90 font-sans leading-relaxed mb-12"
            >
              {t.strengthDesc}
            </motion.p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { text: t.strengthPoint1, icon: "🎯" },
                { text: t.strengthPoint2, icon: "📱" },
                { text: t.strengthPoint3, icon: "⭐" }
              ].map((point, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (idx * 0.1) }}
                  className="bg-white/5 border border-brand-gold/30 p-6 flex flex-col items-center hover:bg-white/10 transition-colors"
                >
                  <span className="text-4xl mb-4">{point.icon}</span>
                  <p className="text-brand-sand font-sans text-sm leading-relaxed">{point.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
