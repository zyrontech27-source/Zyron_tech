import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-black pt-20 pb-10 border-t border-border text-center">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Animated Logo Container */}
        <div className="flex justify-center mb-12">
          <div className="relative flex items-center justify-center w-32 h-32">
            {/* Glowing Rings */}
            <div className="absolute inset-0 rounded-full border border-gold/30 animate-[spin_10s_linear_infinite]"></div>
            <div className="absolute inset-2 rounded-full border border-gold/20 animate-[spin_15s_linear_infinite_reverse]"></div>
            <div className="absolute inset-0 bg-gold/5 rounded-full blur-xl animate-pulse"></div>
            
            {/* Logo */}
            <div className="relative z-10 w-20 h-20 text-gold flex items-center justify-center">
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
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-8 mb-12">
          {['Services', 'Portfolio', 'Contact', 'Privacy Policy'].map((link) => (
            <a 
              key={link} 
              href={link === 'Privacy Policy' ? '#' : `#${link.toLowerCase()}`}
              className="text-gray-400 hover:text-gold transition-colors text-sm uppercase tracking-widest font-medium"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div className="text-gray-600 text-sm border-t border-border pt-8">
          &copy; 2025 Zyron Tech. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
