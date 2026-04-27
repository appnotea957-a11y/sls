import { useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

export default function Hero() {
  const heroRef = useRef();

  useEffect(() => {
    window.addEventListener('scroll', () => {
      if (heroRef.current) {
        const scrollPos = window.scrollY;
        heroRef.current.style.transform = \`translateY(\${scrollPos * 0.2}px)\`;
      }
    });
  }, []);

  return (
    <section id="home" className="relative h-screen bg-black text-white">
      <div ref={heroRef} className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-50"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-6xl font-bold tracking-widest">SOLENNE SYSTEMS</h1>
          <p className="text-xl mt-4">Engineering the Future. Beyond the Limits.</p>
          <div className="mt-8 space-x-6">
            <button className="bg-white text-black py-2 px-6 rounded">Explore Technology</button>
            <button className="bg-transparent border-2 border-white py-2 px-6 rounded">Watch Film</button>
          </div>
        </div>
      </div>
      <Canvas>
        <ambientLight />
        <spotLight position={[10, 10, 10]} />
        <OrbitControls />
        {/* Replace with 3D Jet Model */}
      </Canvas>
    </section>
  );
}
