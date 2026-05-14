import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Layout, Server, Code, Terminal } from 'lucide-react';

const team = [
  {
    name: "Krish",
    role: "Front-End Engineer & Website Manager",
    image: "/images/krish_avatar.png",
    icon: <Layout size={24} className="text-gold" />,
    description: "Krish manages the entire website operations and brings designs to life. He specializes in crafting premium, dynamic front-end experiences with seamless animations and striking UI/UX."
  },
  {
    name: "Tushar",
    role: "Back-End Engineer & Tech Architect",
    image: "/images/tushar_avatar.png",
    icon: <Server size={24} className="text-gold" />,
    description: "Tushar possesses deep technical knowledge and builds the robust back-end systems that power our applications. He ensures our infrastructure is incredibly fast, secure, and infinitely scalable."
  }
];

export default function Team() {
  const containerRef = useRef(null);

  return (
    <section id="team" ref={containerRef} className="py-32 bg-black text-white relative overflow-hidden border-t border-border">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-gold/5 blur-[120px] rounded-full -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-blue-900/10 blur-[120px] rounded-full -translate-y-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-gold tracking-widest text-sm font-bold uppercase mb-4">Meet The Engineers</h2>
          <h3 className="text-4xl md:text-5xl font-bold">
            The Minds Behind Zyron Tech
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto mt-6">
            A dynamic duo combining brilliant front-end aesthetics with rock-solid back-end architecture.
          </p>
        </div>

        {/* Team Stack */}
        <div className="flex flex-col gap-12 max-w-4xl mx-auto">
          {team.map((member, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-surface border border-border rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12 group hover:border-gold transition-colors duration-500 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

              {/* Image Container (Circular) */}
              <div className="w-48 h-48 md:w-56 md:h-56 shrink-0 relative overflow-hidden rounded-full border-4 border-black group-hover:border-gold/30 shadow-[0_0_30px_rgba(201,168,76,0.1)] transition-all duration-500 z-10">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover object-center filter grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
              </div>

              {/* Content Container */}
              <div className="flex-1 text-center md:text-left relative flex flex-col justify-center z-10">
                <div className="mb-4 flex items-center justify-center md:justify-start gap-4">
                  <div className="w-12 h-12 shrink-0 bg-black border border-border rounded-full flex items-center justify-center text-gold shadow-[0_0_15px_rgba(201,168,76,0.15)] group-hover:border-gold transition-colors duration-300">
                    {member.icon}
                  </div>
                  <h4 className="text-3xl font-bold">{member.name}</h4>
                </div>
                
                <p className="text-gold text-sm font-bold tracking-widest uppercase mb-6">
                  {member.role}
                </p>
                <p className="text-gray-400 leading-relaxed text-lg">
                  {member.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
