import SmoothScroll from './lib/SmoothScroll';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Marquee from './sections/Marquee';
import Services from './sections/Services';
import Work from './sections/Work';
import Contact from './sections/Contact';
import CTA from './sections/CTA';

export default function App() {
  return (
    <SmoothScroll>
      <Cursor />
      <Navbar />
      <main className="relative">
        <Hero />
        <Marquee />
        <Services />
        <Work />
        <Contact/>
        <CTA />
      </main>
    </SmoothScroll>
  );
}