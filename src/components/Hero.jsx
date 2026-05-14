import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Icosahedron, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// 3D Particles Component
const ParticleField = () => {
  const ref = useRef();
  
  // Generate random points for 1200 particles
  const [positions] = useState(() => {
    const pos = new Float32Array(1200 * 3);
    for (let i = 0; i < 1200 * 3; i++) {
      pos[i] = (Math.random() - 0.5) * 15;
    }
    return pos;
  });

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial transparent color="#ffffff" size={0.015} sizeAttenuation={true} depthWrite={false} />
    </Points>
  );
};

// Main 3D Shape Component
const Shape = () => {
  const meshRef = useRef();
  const { mouse, camera } = useThree();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.2;
      meshRef.current.rotation.x += delta * 0.1;

      // Mouse parallax
      camera.position.x += (mouse.x * 2 - camera.position.x) * 0.05;
      camera.position.y += (mouse.y * 2 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);
    }
  });

  useEffect(() => {
    if (!meshRef.current) return;
    
    // GSAP Scroll animation: scale down and move up
    ScrollTrigger.create({
      trigger: "#hero-section",
      start: "top top",
      end: "bottom top",
      scrub: 1,
      animation: gsap.to(meshRef.current.scale, {
        x: 0.2, y: 0.2, z: 0.2,
        ease: "none"
      })
    });
    
    ScrollTrigger.create({
      trigger: "#hero-section",
      start: "top top",
      end: "bottom top",
      scrub: 1,
      animation: gsap.to(meshRef.current.position, {
        y: 4, // moves up towards navbar
        x: -4, // moves left towards logo
        ease: "none"
      })
    });

  }, []);

  return (
    <Icosahedron ref={meshRef} args={[2, 0]} position={[0, 0, 0]}>
      <meshBasicMaterial color="#C9A84C" wireframe={true} wireframeLinewidth={2} transparent opacity={0.6} />
    </Icosahedron>
  );
};

export default function Hero() {
  const titleRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const preloaderRef = useRef(null);

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    // Preloader Animation
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(preloaderRef.current, {
            opacity: 0,
            duration: 0.5,
            onComplete: () => setLoading(false)
          });
          
          // Trigger title animation after preloader
          if (titleRef.current) {
            const chars = titleRef.current.querySelectorAll('.char');
            gsap.fromTo(chars, 
              { opacity: 0, y: 50 },
              { opacity: 1, y: 0, duration: 0.8, stagger: 0.05, ease: "back.out(1.7)" }
            );
          }
        }
      });

      tl.fromTo(".preloader-path", 
        { strokeDasharray: 200, strokeDashoffset: 200 },
        { strokeDashoffset: 0, duration: 1.5, stagger: 0.1, ease: "power2.inOut" }
      ).to(".preloader-path", { fill: "currentColor", duration: 0.5 }, "-=0.5");
    });

    return () => ctx.revert();
  }, []);

  // Split text for animation
  const title = "We Build. We Scale. We Reign.";
  const renderTitle = () => {
    return title.split('').map((char, index) => (
      <span key={index} className="char inline-block" style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}>
        {char}
      </span>
    ));
  };

  return (
    <section id="hero-section" className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
      
      {/* Preloader */}
      {loading && (
        <div ref={preloaderRef} className="absolute inset-0 z-50 flex items-center justify-center bg-black">
          <div className="w-32 h-32 text-white">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <path className="preloader-path" d="M50 18 L42 26 L30 22 L36 32 L25 36 L25 50 L30 65 L50 90 L70 65 L75 50 L75 36 L64 32 L70 22 L58 26 Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              <path className="preloader-path" d="M37 42 L44 46 L46 42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path className="preloader-path" d="M63 42 L56 46 L54 42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path className="preloader-path" d="M46 45 L46 58 L50 62 L54 58 L54 45" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              <path className="preloader-path" d="M42 66 L50 62 L58 66 L50 76 Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              <path className="preloader-path" d="M32 50 L38 58 L35 68" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path className="preloader-path" d="M68 50 L62 58 L65 68" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      )}

      {/* 3D Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <ParticleField />
          <Shape />
        </Canvas>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 text-center px-4 mt-20 pointer-events-none">
        <h1 ref={titleRef} className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          {renderTitle()}
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl mb-10 opacity-0 animate-[fadeIn_1s_ease_2.5s_forwards]">
          Zyron Tech delivers world-class websites and rock-solid database infrastructure.
        </p>
        <div className="opacity-0 animate-[fadeIn_1s_ease_3s_forwards] pointer-events-auto">
          <a 
            href="#contact" 
            onClick={(e) => handleScroll(e, '#contact')}
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white bg-transparent border border-white overflow-hidden transition-all duration-300 hover:border-gold cursor-none"
          >
            <span className="relative z-10 flex items-center gap-2 tracking-wider group-hover:text-black transition-colors duration-300 delay-75">
              START YOUR PROJECT 
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </span>
            {/* Liquid Sweep Animation */}
            <div className="absolute inset-0 bg-gold translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out z-0 rounded-b-[50%] group-hover:rounded-none scale-x-150"></div>
          </a>
        </div>
      </div>

      <style jsx="true">{`
        @keyframes fadeIn {
          to { opacity: 1; }
        }
      `}</style>
    </section>
  );
}
