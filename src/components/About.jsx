import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Rocket, Zap, MonitorSmartphone, ShieldCheck } from 'lucide-react';

export default function About() {
  const containerRef = useRef(null);
  
  const reasons = [
    { title: "Modern & Animated Designs", icon: <Zap size={24} className="text-gold" /> },
    { title: "Fast & Responsive Performance", icon: <MonitorSmartphone size={24} className="text-gold" /> },
    { title: "Creative UI/UX Focused Approach", icon: <Rocket size={24} className="text-gold" /> },
    { title: "Database Setup & Management", icon: <ShieldCheck size={24} className="text-gold" /> },
    { title: "Free Hosting Guidance", icon: <CheckCircle2 size={24} className="text-gold" /> },
    { title: "Affordable Pricing & Personal Support", icon: <CheckCircle2 size={24} className="text-gold" /> }
  ];

  const taglines = ["Innovate.", "Design.", "Deliver.", "Elevating Digital."];

  return (
    <section id="about" ref={containerRef} className="relative py-24 bg-black text-white overflow-hidden border-t border-border">
      {/* Background Effect */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-900/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Top Header & Taglines */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <h2 className="text-gold tracking-widest text-sm font-bold uppercase mb-4">Discover Zyron Tech</h2>
            <h3 className="text-4xl md:text-6xl font-bold leading-tight">
              Where Creativity <br className="hidden md:block" /> Meets Code.
            </h3>
          </div>
          <div className="flex flex-wrap gap-4 md:max-w-md">
            {taglines.map((tag, i) => (
              <span key={i} className="px-4 py-2 bg-surface border border-border text-gray-300 rounded-full text-sm font-medium uppercase tracking-wider">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column: About & Vision */}
          <div className="space-y-12">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-surface p-8 md:p-10 border border-border rounded-2xl relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <h4 className="text-2xl font-bold mb-4 relative z-10">About Us</h4>
              <p className="text-gray-400 leading-relaxed text-lg relative z-10">
                Zyron Tech is a Nagpur-based, creative digital company focused on building high-quality, premium websites. 
                We blend modern aesthetics with flawless functionality to deliver online experiences that stand out. 
                With a passionate team of 3 creators and developers, we ensure every project gets the personal attention it deserves.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-surface p-8 md:p-10 border border-border rounded-2xl relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-tl from-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <h4 className="text-2xl font-bold mb-4 relative z-10">Our Vision</h4>
              <p className="text-gray-400 leading-relaxed text-lg relative z-10">
                Our vision is to empower businesses to grow digitally by providing state-of-the-art web solutions that inspire and engage. 
                In the near future, we plan to expand our horizons into innovative mobile app development, bringing our signature premium UI/UX to the mobile ecosystem.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Why Choose Us */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col justify-center"
          >
            <h4 className="text-3xl font-bold mb-8">Why Choose Us</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {reasons.map((reason, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-xl hover:bg-surface border border-transparent hover:border-border transition-colors duration-300">
                  <div className="mt-1 bg-black p-2 rounded-lg border border-border shadow-[0_0_15px_rgba(201,168,76,0.15)] shrink-0">
                    {reason.icon}
                  </div>
                  <p className="font-medium text-gray-300 text-sm md:text-base leading-snug pt-1">{reason.title}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
