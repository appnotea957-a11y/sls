import '../styles/globals.css';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Capabilities from '../components/Capabilities';

function MyApp({ Component, pageProps }) {
  return (
    <div className="bg-black text-white">
      <Navbar />
      <Hero />
      <Capabilities />
      <Component {...pageProps} />
    </div>
  );
}

export default MyApp;
