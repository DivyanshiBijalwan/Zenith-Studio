import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Palette, Code2, Sparkles, Rocket, Globe, BadgeCentIcon, BadgeCheck,} from 'lucide-react';
import Reveal from '../components/Reveal';

const services = [
  {
    icon: Globe,
    title: 'Website Development',
    desc: 'Modern, responsive websites built to help businesses grow online.',
  },
  {
    icon: Code2,
    title: 'UI/UX Design',
    desc: 'Clean and user friendly interfaces designed for great user experience.',
  },
  {
    icon: Sparkles,
    title: 'Brand Identity',
    desc: 'Logo design, color system, and visuals that makes your business memorable .',
  },
  {
    icon: Palette,
    title: 'Social Media Design',
    desc: 'Creative posts, reels and marketing visuals that help brands stand out.',
  },
];

function TiltCard({ icon: Icon, title, desc, tag }) {
  const ref = useRef(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });
  const ry = useSpring(useTransform(mx, [0, 1], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  });

  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
      className="group relative overflow-hidden rounded-card border border-line-subtle bg-bg-elevated p-8 transition-colors hover:border-line"
    >
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <span className="font-mono text-xs text-ink-secondary/60">{tag}</span>
      <div className="mt-6 inline-flex rounded-xl border border-line-subtle bg-white/5 p-3 text-accent">
        <Icon size={22} />
      </div>
      <h3 className="mt-6 text-xl font-medium">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{desc}</p>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="container-px py-12">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          What we do
        </p>
        <h2 className="mt-3 max-w-2xl text-h2">
          Our Services that turn ideas into iconic products.
        </h2>
      </Reveal>
      <div
        className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        style={{ perspective: 1000 }}
      >
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08}>
            <TiltCard {...s} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}