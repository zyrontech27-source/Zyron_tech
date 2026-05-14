import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 15, suffix: '+', label: "Websites Delivered" },
  { value: 100, suffix: '%', label: "Responsive Designs" },
  { value: 3, suffix: '', label: "Creative Team Members" },
  { isText: true, text: "Top", label: "Growing Digital Solutions Brand" }
];

export default function Stats() {
  const sectionRef = useRef(null);
  const countersRef = useRef([]);
  countersRef.current = [];

  const addToRefs = el => {
    if (el && !countersRef.current.includes(el)) {
      countersRef.current.push(el);
    }
  };

  useEffect(() => {
    // Horizontal pinned effect (optional, or just a reveal if better suited)
    // We'll stick to the requested "Horizontal pinned scroll panel" layout logic,
    // though for just 4 items a flex row is often enough. Let's make it a horizontal scroll section if needed,
    // but a grid looks cleaner for stats. Let's make it a full-width container that pins.

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top center",
      onEnter: () => {
        const numStats = stats.filter(s => !s.isText);
        countersRef.current.forEach((counter, i) => {
          const stat = numStats[i];
          if (!stat) return;
          const target = { val: 0 };
          const finalVal = stat.value;
          const isFloat = finalVal % 1 !== 0;

          gsap.to(target, {
            val: finalVal,
            duration: 2,
            ease: "power2.out",
            onUpdate: () => {
              if (counter) {
                counter.innerHTML = isFloat 
                  ? target.val.toFixed(1) 
                  : Math.floor(target.val);
              }
            }
          });
        });
      },
      once: true
    });

  }, []);

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden bg-black border-y border-border">
      
      {/* Background Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none w-full max-w-3xl flex justify-center">
        <svg viewBox="0 0 100 100" fill="none" className="w-[800px] h-[800px]">
          <path d="M50 10 L60 20 L75 25 L80 40 L70 50 L85 60 L75 80 L50 95 L25 80 L15 60 L30 50 L20 40 L25 25 L40 20 Z" stroke="#C9A84C" strokeWidth="1" strokeLinejoin="round"/>
          <path d="M35 45 L45 55 L50 70 L55 55 L65 45 M40 35 L45 40 M60 35 L55 40" stroke="#C9A84C" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 divide-x-0 md:divide-x divide-border">
          {stats.map((stat, index) => (
            <div key={index} className="text-center flex flex-col items-center justify-center">
              <div className="text-5xl md:text-7xl font-bold text-white mb-2 flex items-baseline justify-center">
                {stat.isText ? (
                  <span className="text-gold text-5xl md:text-7xl">{stat.text}</span>
                ) : (
                  <>
                    <span ref={addToRefs}>0</span>
                    <span className="text-gold text-4xl md:text-5xl ml-1">{stat.suffix}</span>
                  </>
                )}
              </div>
              <p className="text-gray-400 uppercase tracking-widest text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
