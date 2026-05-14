import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const nav = navRef.current;
    
    // GSAP Scroll animation for navbar
    ScrollTrigger.create({
      start: 'top -50',
      end: 99999,
      toggleClass: {
        className: 'nav-scrolled',
        targets: nav
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleScroll = (e, target) => {
    e.preventDefault();
    let sectionId;
    if (target === 'Developers') {
      sectionId = '#team';
    } else if (target === 'About Us') {
      sectionId = '#about';
    } else {
      sectionId = `#${target.toLowerCase()}`;
    }
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const links = ['Portfolio', 'Developers', 'About Us', 'Services', 'Process'];

  return (
    <header ref={navRef} className="fixed top-0 left-0 w-full z-50 transition-colors duration-300 border-b border-transparent">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 flex items-center justify-center text-white group-hover:text-gold transition-colors duration-300">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <path d="M50 18 L42 26 L30 22 L36 32 L25 36 L25 50 L30 65 L50 90 L70 65 L75 50 L75 36 L64 32 L70 22 L58 26 Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/>
              <path d="M37 42 L44 46 L46 42" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M63 42 L56 46 L54 42" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M46 45 L46 58 L50 62 L54 58 L54 45" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/>
              <path d="M42 66 L50 62 L58 66 L50 76 Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/>
              <path d="M32 50 L38 58 L35 68" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M68 50 L62 58 L65 68" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="font-bold text-xl tracking-wider">ZYRON TECH</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a 
              key={link} 
              href={link === 'About Us' ? '#about' : `#${link.toLowerCase()}`}
              onClick={(e) => handleScroll(e, link)}
              className="text-sm uppercase tracking-widest hover:text-gold transition-colors duration-300 relative group cursor-none"
            >
              {link}
              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-gold transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <a 
            href="#contact" 
            onClick={(e) => handleScroll(e, 'Contact')}
            className="relative overflow-hidden px-6 py-2 border border-gold text-gold group transition-all duration-300 font-medium text-sm tracking-widest cursor-none"
          >
            <span className="relative z-10 group-hover:text-black transition-colors duration-300 delay-75">LET'S TALK</span>
            <div className="absolute inset-0 bg-gold translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out z-0 rounded-b-[50%] group-hover:rounded-none scale-x-150"></div>
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white hover:text-gold" onClick={toggleMenu}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-black/95 backdrop-blur-sm z-40 flex flex-col items-center justify-center transition-transform duration-500 ease-in-out ${isOpen ? 'translate-y-0' : '-translate-y-full'} md:hidden`}>
        <nav className="flex flex-col gap-8 text-center">
          {links.map((link) => (
            <a 
              key={link} 
              href={link === 'About Us' ? '#about' : `#${link.toLowerCase()}`}
              onClick={(e) => handleScroll(e, link)}
              className="text-2xl font-medium tracking-wider hover:text-gold transition-colors"
            >
              {link}
            </a>
          ))}
          <a 
            href="#contact" 
            onClick={(e) => handleScroll(e, 'Contact')}
            className="relative overflow-hidden px-8 py-3 border border-gold text-gold mx-auto group transition-all duration-300 font-medium text-sm tracking-widest"
          >
            <span className="relative z-10 group-hover:text-black transition-colors duration-300 delay-75">LET'S TALK</span>
            <div className="absolute inset-0 bg-gold translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out z-0 rounded-b-[50%] group-hover:rounded-none scale-x-150"></div>
          </a>
        </nav>
      </div>
    </header>
  );
}
