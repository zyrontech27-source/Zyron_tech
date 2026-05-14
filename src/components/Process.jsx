import React, { useEffect, useRef } from 'react';
import { Search, PenTool, Code, Rocket } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    title: "Discover",
    description: "Deep dive into your business goals, target audience, and technical requirements.",
    icon: <Search className="text-black" size={24} />
  },
  {
    title: "Design",
    description: "Crafting intuitive UX and stunning UI with interactive prototypes.",
    icon: <PenTool className="text-black" size={24} />
  },
  {
    title: "Build",
    description: "Developing scalable, high-performance architecture using modern tech stacks.",
    icon: <Code className="text-black" size={24} />
  },
  {
    title: "Launch",
    description: "Rigorous testing, deployment, and post-launch support to ensure reign.",
    icon: <Rocket className="text-black" size={24} />
  }
];

export default function Process() {
  const containerRef = useRef(null);
  const lineRef = useRef(null);
  const stepsRef = useRef([]);
  stepsRef.current = [];

  const addToSteps = el => {
    if (el && !stepsRef.current.includes(el)) {
      stepsRef.current.push(el);
    }
  };

  useEffect(() => {
    // Draw line animation
    if (lineRef.current) {
      const length = lineRef.current.getTotalLength();
      gsap.set(lineRef.current, { strokeDasharray: length, strokeDashoffset: length });

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 60%",
        end: "bottom 80%",
        scrub: 1,
        animation: gsap.to(lineRef.current, { strokeDashoffset: 0, ease: "none" })
      });
    }

    // Step icons bounce in
    stepsRef.current.forEach((step, i) => {
      ScrollTrigger.create({
        trigger: step,
        start: "top 80%",
        animation: gsap.fromTo(step.querySelector('.icon-container'), 
          { scale: 0 },
          { scale: 1, duration: 1, ease: "elastic.out(1, 0.5)" }
        )
      });

      ScrollTrigger.create({
        trigger: step,
        start: "top 80%",
        animation: gsap.fromTo(step.querySelector('.text-container'), 
          { opacity: 0, x: 50 },
          { opacity: 1, x: 0, duration: 0.8, ease: "power2.out", delay: 0.2 }
        )
      });
    });

  }, []);

  return (
    <section id="process" ref={containerRef} className="py-32 bg-black text-white px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">How We Work</h2>
          <p className="text-gray-400">A streamlined process from concept to kingdom.</p>
        </div>

        <div className="relative">
          {/* Vertical SVG Line */}
          <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 z-0">
            <svg width="2" height="100%" preserveAspectRatio="none" className="h-full w-full">
              <line ref={lineRef} x1="1" y1="0" x2="1" y2="100%" stroke="#C9A84C" strokeWidth="2" strokeDasharray="5,5" />
            </svg>
          </div>

          {/* Steps */}
          <div className="flex flex-col gap-16 md:gap-24 relative z-10">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} ref={addToSteps} className={`flex flex-col md:flex-row items-start md:items-center gap-8 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Empty space for centering */}
                  <div className="hidden md:block md:w-1/2"></div>
                  
                  {/* Icon */}
                  <div className="icon-container flex-shrink-0 w-20 h-20 rounded-full bg-gold border-4 border-black flex items-center justify-center relative md:-ml-10 z-20">
                    {step.icon}
                  </div>

                  {/* Text Content */}
                  <div className={`text-container w-full md:w-1/2 pl-8 md:pl-0 ${isEven ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'}`}>
                    <div className="text-gold font-mono mb-2 text-sm">STEP 0{index + 1}</div>
                    <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
