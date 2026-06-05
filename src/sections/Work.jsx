import logo from '../assets/logo.png';
import zenithImage from '../assets/zenith.jpeg';
import pawCareImage from '../assets/PawCare.png';
import drinkImage from '../assets/Drink.jpeg';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal';

const projects = [
  {
    title: 'Bloom & Thread',
    cat: 'Logo & Brand Identity',
    year: '2026',
    img: logo,
  },
  {
    title: 'Paw Care Foundation',
    cat: 'Social Media Campaign',
    year: '2025',
    img: pawCareImage,
  },
  {
    title: 'Zenith Studio',
    cat: 'Website Development',
    year: '2026',
    img: zenithImage,
  },
  {
  title: 'Drink',
    cat: 'Designing',
    year: '2026',
    img: drinkImage,
},
];

function ProjectCard({ p, i }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <Reveal delay={(i % 2) * 0.1}>
      <a href="#" ref={ref} data-cursor className="group block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-line-subtle">
          <motion.img
  src={p.img}
  alt={p.title}
  style={{ y }}
  className="absolute inset-0 h-full w-full object-cover"
/>
          <div className="absolute inset-0 bg-gradient-to-t from-bg/70 to-transparent" />
          <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:rotate-45">
            <ArrowUpRight size={18} className="text-white" />
          </div>
        </div>
        <div className="mt-4 flex items-start justify-between">
          <div>
            <h3 className="text-xl font-medium transition-colors group-hover:text-accent">
              {p.title}
            </h3>
            <p className="text-sm text-ink-secondary">{p.cat}</p>
          </div>
          <span className="font-mono text-xs text-ink-secondary/60">{p.year}</span>
        </div>
      </a>
    </Reveal>
  );
}

export default function Work() {
  return (
    <section id="work" className="container-px py-32">
      <Reveal className="mb-16 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Selected work
          </p>
          <h2 className="mt-3 text-h2">OUR RECENT PROJECTS & DESIGNS.</h2>
        </div>
        <a href="#" className="btn-ghost">
          All projects
        </a>
      </Reveal>
      <div className="grid gap-x-6 gap-y-16 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}