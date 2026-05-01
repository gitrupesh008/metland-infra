import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import SEO from '../components/SEO';

export default function Home() {
  const { t } = useLanguage();

  const images = {
    hero: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80',
    project1: 'https://images.unsplash.com/photo-1628624747186-a941c476b7ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    project2: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    project3: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  };

  return (
    <>
      <SEO title={t.seoHomeTitle} description={t.seoHomeDesc} ogImage={images.hero} />
      {/* Hero Section */}
      <section className="flex flex-col lg:flex-row min-h-[90vh] pt-20 border-b border-brand-gold bg-brand-sand">
        <div className="relative w-full lg:w-3/5 min-h-[50vh] lg:min-h-full">
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            src={images.hero}
            alt="South Indian Luxury Villa"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-brand-gold/10 mix-blend-multiply" />
          
          <div className="absolute bottom-8 right-8 left-8 lg:bottom-12 lg:left-12 lg:right-12 bg-white/90 p-8 border-l-4 border-brand-primary shadow-lg hidden md:block">
            <h2 className="text-3xl italic mb-2 text-brand-secondary">{t.project1Title}</h2>
            <p className="text-sm text-gray-600 leading-relaxed max-w-md font-sans">{t.project1Desc}</p>
          </div>
        </div>
        
        <div className="relative z-10 w-full lg:w-2/5 p-8 lg:p-12 flex flex-col justify-center border-l lg:border-brand-gold bg-brand-sand">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <h1 className="font-serif text-5xl lg:text-5xl xl:text-6xl text-brand-secondary font-light tracking-tight leading-[1.1]">
              <span className="italic text-brand-primary">{t.heroTitle.split(' ')[0]}</span> {t.heroTitle.split(' ').slice(1).join(' ')}
            </h1>
            <p className="text-base text-gray-700 leading-relaxed font-sans">
              {t.heroSubtitle}
            </p>
            <div className="flex flex-col gap-4 max-w-xs">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-4 bg-brand-primary text-white font-semibold tracking-[0.2em] shadow-md hover:bg-brand-secondary transition-colors w-full uppercase text-xs"
              >
                {t.exploreProjects}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="ml-3">
                  <path d="M5 12h14m-7-7l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-24 bg-brand-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-brand-secondary font-light tracking-tight mb-6">
              <span className="italic text-brand-primary">{t.ourProjects.split(' ')[0]}</span> {t.ourProjects.split(' ').slice(1).join(' ')}
            </h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: t.project1Title, desc: t.project1Desc, img: images.project1 },
              { title: t.project2Title, desc: t.project2Desc, img: images.project2 },
              { title: t.project3Title, desc: t.project3Desc, img: images.project3 },
            ].map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group cursor-pointer bg-white shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <div className="absolute inset-0 bg-brand-secondary/20 group-hover:bg-transparent transition-colors z-10"></div>
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-8 border border-t-0 border-brand-gold/30">
                  <h3 className="text-2xl font-serif italic text-brand-secondary mb-3 group-hover:text-brand-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-6 line-clamp-2 font-sans text-sm">
                    {project.desc}
                  </p>
                  <div className="flex items-center text-brand-primary font-bold uppercase tracking-widest text-[10px]">
                    {t.viewDetails}
                    <ChevronRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
