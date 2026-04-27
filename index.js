import Hero from '../components/Hero';
import Capabilities from '../components/Capabilities';

export default function Home() {
  return (
    <div className="bg-black text-white">
      <Hero />
      <Capabilities />
      {/* Add other sections like Features, Stats, News, etc. */}
    </div>
  );
}
