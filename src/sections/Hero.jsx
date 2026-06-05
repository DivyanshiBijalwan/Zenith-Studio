import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Magnetic from '../components/Magnetic';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function Hero() {
  return (
    <section className="aurora relative flex min-h-screen items-center overflow-hidden pt-32">
      {/* subtle grid */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="container-px relative z-10 text-center"
      >
        <motion.div
          variants={item}
          className="mx-auto mb-8 inline-flex items-center gap-2 rounded-pill border border-line-subtle bg-white/5 px-4 py-1.5 text-xs text-ink-tertiary"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
          Available for Q3 — 2 slots remaining
        </motion.div>

        <motion.h1 variants={item} className="mx-auto max-w-4xl text-display">
          We design <span className="text-gradient">bold brands</span>
          <br />
          & build experiences people remember.
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-secondary"
        >
          Zenith Studio is a creative studio crafting digital products, identities, and
          interactive experiences for ambitious teams.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap justify-center gap-4">
          <Magnetic>
            <a href="#contact" className="btn-primary">
              Start a project <ArrowUpRight size={16} />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#work" className="btn-ghost">
              View our work
            </a>
          </Magnetic>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-xs uppercase tracking-widest text-ink-secondary/60"
        >
          {['Stripe', 'Vercel', 'Linear', 'Notion', 'Framer'].map((b) => (
            <span key={b}>{b}</span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}