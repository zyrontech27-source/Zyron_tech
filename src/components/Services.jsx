import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Code2, Database, TrendingUp, Smartphone } from 'lucide-react';

const services = [
  {
    icon: <Code2 size={40} className="text-gold mb-6" />,
    title: "Web Development",
    tagline: "Custom websites, landing pages & web apps built for performance",
    description: "We craft lightning-fast, visually stunning digital experiences that convert visitors into loyal customers. From marketing sites to complex web applications."
  },
  {
    icon: <Database size={40} className="text-gold mb-6" />,
    title: "Database Management",
    tagline: "Design, optimize, secure, and scale your data infrastructure",
    description: "Robust data architectures that grow with your business. We handle migrations, optimizations, and maintain 99.9% uptime for your critical systems."
  }
];

export default function Services() {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section id="services" ref={containerRef} className="relative bg-black text-white min-h-[200vh]">
      {/* Pinned Heading Container */}
      <div className="sticky top-0 h-screen w-full flex flex-col md:flex-row items-center justify-center max-w-7xl mx-auto px-6 overflow-hidden">
        
        {/* Left Side: Pinned Heading */}
        <div className="w-full md:w-1/3 text-left mb-12 md:mb-0 z-10 md:self-start md:pt-[30vh]">
          <h2 className="text-gold tracking-widest text-sm font-bold uppercase mb-4">What We Do</h2>
          <h3 className="text-3xl md:text-5xl font-bold leading-tight">
            Build.<br />Scale.<br />Reign.
          </h3>
          <p className="text-gray-400 mt-6 max-w-sm">
            Comprehensive digital solutions tailored for companies ready to dominate their industry.
          </p>
        </div>

        {/* Right Side: Scrolling Cards */}
        <div className="w-full md:w-2/3 flex flex-col gap-8 md:pt-[20vh] pb-[20vh]">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, rotateX: -30, y: 50 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.1 }}
              className="bg-surface p-8 md:p-12 border border-border hover:border-gold transition-colors duration-500 group relative overflow-hidden"
            >
              {/* Background Glow on Hover */}
              <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                {service.icon}
                <h4 className="text-2xl font-bold mb-2">{service.title}</h4>
                <p className="text-gold font-medium mb-4">{service.tagline}</p>
                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
