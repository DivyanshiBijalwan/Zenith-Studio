import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Magnetic from './Magnetic';

const links = ['Work', 'Services', 'Studio', 'Insights'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`container-px mt-4 flex items-center justify-between rounded-pill py-3 transition-all duration-300 ${
          scrolled ? 'glass' : ''
        }`}
      >
        <a href="#" className="text-lg font-semibold tracking-tight text-ink-primary">
          Zenith Studio<span className="text-accent">.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="group relative text-sm text-ink-secondary transition-colors hover:text-ink-primary"
            >
              {l}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <Magnetic>
          <a href="#contact" className="btn-primary hidden md:inline-flex">
            Start a project
          </a>
        </Magnetic>

        <button className="md:hidden text-ink-primary" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="container-px mt-2 flex flex-col gap-4 glass rounded-card p-6 md:hidden"
          >
            {links.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="text-ink-secondary hover:text-ink-primary"
              >
                {l}
              </a>
            ))}
            <a href="#contact" className="btn-primary justify-center">
              Start a project
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}