import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = () => {
    if (window.scrollY > 50) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={\`fixed top-0 left-0 w-full z-10 \${scrolled ? 'bg-black' : 'bg-transparent'} transition-all\`}>
      <div className="max-w-screen-xl mx-auto flex justify-between items-center py-6 px-4">
        <div className="text-white text-2xl font-semibold">SOLENNE SYSTEMS</div>
        <ul className="flex space-x-8 text-white">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#engineering">Engineering</a></li>
          <li><a href="#technology">Technology</a></li>
          <li><a href="#capabilities">Capabilities</a></li>
          <li><a href="#careers">Careers</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button className="border-2 border-white px-6 py-2 text-white rounded">Partner With Us</button>
      </div>
    </nav>
  );
}
