import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: "Editor Portfolio",
    category: "Web Dev",
    developer: "Krish",
    tags: ["Portfolio", "Motion Design", "React"],
    description: "Personal portfolio showcasing creative works, featuring backend email integration.",
    mockupType: "landing",
    liveUrl: "https://editor-krish.vercel.app/"
  },
  {
    id: 2,
    title: "Showroom Website",
    category: "Web Dev",
    developer: "Krish",
    tags: ["HTML", "CSS", "JavaScript"],
    description: "Corporate website built from scratch using vanilla web technologies.",
    mockupType: "landing",
    liveUrl: "https://bangadekrish-wq.github.io/my-pro/"
  },
  {
    id: 3,
    title: "Developer Portfolio",
    category: "Web Dev",
    developer: "Tushar",
    tags: ["React", "Tailwind CSS", "MongoDB"],
    description: "Portfolio of a web developer showcasing modern skills and projects.",
    mockupType: "landing",
    liveUrl: "https://tusharbhavik.vercel.app/"
  },
  {
    id: 4,
    title: "Kishor Portfolio",
    category: "Web Dev",
    developer: "Tushar",
    tags: ["React", "Lovable", "EmailJS"],
    description: "Interactive portfolio developed with React, Lovable, and EmailJS integration.",
    mockupType: "landing",
    liveUrl: "https://kishor-folio.lovable.app/"
  },
  {
    id: 5,
    title: "Krish Bangade Portfolio",
    category: "Web Dev",
    developer: "Tushar",
    tags: ["v0 AI", "React", "Stitch"],
    description: "Portfolio application built utilizing v0 AI, React, and Stitch.",
    mockupType: "landing",
    liveUrl: "https://krish-bangade.lovable.app/"
  }
];

// Reusable Browser Mockup Component built entirely with CSS
const BrowserMockup = ({ type, url }) => {
  return (
    <div className="browser-mockup h-48 w-full group-hover:border-gold transition-colors duration-500">
      <div className="browser-header">
        <div className="flex gap-1.5">
          <div className="browser-dot dot-red"></div>
          <div className="browser-dot dot-yellow"></div>
          <div className="browser-dot dot-green"></div>
        </div>
        <div className="mx-auto w-1/2 h-3 bg-white/5 rounded-full"></div>
      </div>
      <div className="browser-content flex flex-col relative bg-[#0a0a0a]">
        {url && url !== '#' ? (
          <div className="absolute inset-0 w-full h-full pointer-events-none group-hover:pointer-events-auto overflow-hidden">
            <iframe
              src={url}
              className="w-[140%] h-[140%] origin-top-left scale-[0.714]"
              style={{ border: 'none' }}
              title="Project Preview"
              loading="lazy"
            />
          </div>
        ) : (
          <div className="p-4 flex flex-col gap-3 h-full">
            {type === 'dashboard' && (
              <>
                <div className="flex justify-between items-center mb-2">
                  <div className="w-1/4 h-4 bg-white/10 rounded"></div>
                  <div className="w-8 h-8 rounded-full bg-white/10"></div>
                </div>
                <div className="flex gap-3 h-full">
                  <div className="w-1/5 h-full bg-white/5 rounded"></div>
                  <div className="w-4/5 h-full flex flex-col gap-3">
                    <div className="h-1/3 bg-gold/20 rounded"></div>
                    <div className="flex gap-3 h-2/3">
                      <div className="w-1/2 h-full bg-white/5 rounded"></div>
                      <div className="w-1/2 h-full bg-white/5 rounded"></div>
                    </div>
                  </div>
                </div>
              </>
            )}
            {type === 'landing' && (
              <div className="flex flex-col items-center justify-center h-full gap-4 opacity-50">
                <div className="w-1/2 h-6 bg-white/20 rounded"></div>
                <div className="w-3/4 h-3 bg-white/10 rounded"></div>
                <div className="w-1/4 h-8 bg-gold/40 rounded mt-2"></div>
              </div>
            )}
            {type === 'pipeline' && (
              <div className="flex flex-col h-full gap-2 opacity-70">
                <div className="flex justify-between items-center h-1/4 bg-white/5 rounded px-2">
                  <div className="w-1/5 h-2 bg-white/20 rounded"></div>
                  <div className="w-3/5 h-1 bg-white/10 rounded relative"><div className="absolute left-0 top-0 h-full w-1/2 bg-gold"></div></div>
                </div>
                <div className="flex justify-between items-center h-1/4 bg-white/5 rounded px-2">
                  <div className="w-1/5 h-2 bg-white/20 rounded"></div>
                  <div className="w-3/5 h-1 bg-white/10 rounded relative"><div className="absolute left-0 top-0 h-full w-3/4 bg-gold"></div></div>
                </div>
                <div className="flex justify-between items-center h-1/4 bg-white/5 rounded px-2">
                  <div className="w-1/5 h-2 bg-white/20 rounded"></div>
                  <div className="w-3/5 h-1 bg-white/10 rounded relative"><div className="absolute left-0 top-0 h-full w-1/4 bg-gold"></div></div>
                </div>
              </div>
            )}
            {type === 'store' && (
              <div className="h-full flex flex-col gap-2">
                <div className="h-1/4 flex justify-between">
                  <div className="w-1/3 h-full bg-white/10 rounded"></div>
                  <div className="w-1/5 h-full bg-white/5 rounded"></div>
                </div>
                <div className="flex gap-2 h-3/4">
                  <div className="w-1/3 h-full bg-white/5 rounded"></div>
                  <div className="w-1/3 h-full bg-white/5 rounded"></div>
                  <div className="w-1/3 h-full bg-white/5 rounded"></div>
                </div>
              </div>
            )}
            {type === 'fitness' && (
              <div className="h-full relative overflow-hidden bg-white/5 rounded flex items-end p-3">
                <div className="absolute top-0 right-0 w-16 h-full bg-gold/20 -skew-x-12 translate-x-4"></div>
                <div className="w-3/4 h-8 bg-white/20 rounded z-10"></div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('All');
  const sectionRef = useRef(null);
  const titleLineRef = useRef(null);

  const tabs = ['All', 'Web Dev', 'E-commerce', 'SaaS'];

  useEffect(() => {
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 80%",
      onEnter: () => {
        gsap.to(titleLineRef.current, {
          width: "100%",
          duration: 1,
          ease: "power3.out"
        });
      }
    });
  }, []);

  const filteredProjects = activeTab === 'All'
    ? projects
    : projects.filter(p => p.category === activeTab);

  return (
    <section id="portfolio" ref={sectionRef} className="py-32 bg-black text-white px-6">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 relative inline-block">
              Our Work
              <div ref={titleLineRef} className="absolute -bottom-2 left-0 h-1 bg-gold w-0"></div>
            </h2>
            <p className="text-gray-400 max-w-md mt-6">
              A selection of our finest digital products, web applications, and marketing sites.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 relative">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 relative ${activeTab === tab ? 'text-black' : 'text-gray-400 hover:text-white'
                  }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gold rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                className="group relative bg-surface border border-border hover:border-gold transition-all duration-500 rounded-xl overflow-hidden hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(201,168,76,0.15)] cursor-none"
              >
                {/* Mockup Area */}
                <div className="p-6 pb-0 relative overflow-hidden">
                  <BrowserMockup type={project.mockupType} url={project.liveUrl} />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm z-20">
                    <a href={project.liveUrl} target={project.liveUrl !== "#" ? "_blank" : "_self"} rel="noreferrer" className="px-6 py-3 bg-gold text-black font-bold tracking-wider rounded flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      VIEW PROJECT <ExternalLink size={18} />
                    </a>
                  </div>
                </div>

                {/* Details Area */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold">{project.title}</h3>
                    <span className="text-gold text-sm font-medium px-3 py-1 bg-gold/10 rounded-full">
                      {project.category}
                    </span>
                  </div>

                  <p className="text-gray-400 text-sm mb-6 line-clamp-2 h-10">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs text-gray-500 border border-border px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links & Developer Info */}
                  <div className="flex justify-between items-center border-t border-border pt-4">
                    <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">
                      Developed by <span className="text-gold">{project.developer}</span>
                    </p>
                    <div className="flex gap-4 text-sm font-medium">
                      <a href={project.liveUrl} target={project.liveUrl !== "#" ? "_blank" : "_self"} rel="noreferrer" className="flex items-center gap-1 hover:text-gold transition-colors">
                        Live Site <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA Bottom */}
        <div className="mt-20 text-center">
          <a href="#contact" className="inline-flex items-center gap-2 text-xl font-bold hover:text-gold transition-colors group">
            Want to see your project here? Let's talk
            <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
}
