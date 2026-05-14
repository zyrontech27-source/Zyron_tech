import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: "Zyron Tech didn't just build us a website; they transformed our entire digital infrastructure. Our SaaS platform now handles 10x the traffic with zero latency.",
    author: "Sarah Jenkins",
    role: "CEO, NexaCore"
  },
  {
    id: 2,
    quote: "Their database optimization strategies saved us thousands in monthly cloud costs. The team is incredibly technically gifted and professional.",
    author: "David Chen",
    role: "CTO, DataBridge"
  },
  {
    id: 3,
    quote: "Our e-commerce conversion rate doubled within a month of launching the new site. The 3D elements and smooth scrolling create a premium feel our customers love.",
    author: "Elena Rodriguez",
    role: "Founder, LuxeCart"
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-32 bg-surface text-white border-y border-border px-6">
      <div className="max-w-4xl mx-auto text-center relative">
        <Quote className="mx-auto text-gold opacity-20 mb-8" size={80} />
        
        <div className="h-64 md:h-48 relative flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="absolute w-full"
            >
              <p className="text-2xl md:text-3xl font-medium leading-relaxed mb-8">
                "{testimonials[currentIndex].quote}"
              </p>
              <div>
                <h4 className="font-bold text-lg">{testimonials[currentIndex].author}</h4>
                <p className="text-gold text-sm uppercase tracking-widest mt-1">
                  {testimonials[currentIndex].role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentIndex === index ? 'bg-gold w-8' : 'bg-white/20 hover:bg-white/50'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
