import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import Reveal from '../components/Reveal';

const testimonials = [
  {
    quote:
      'Zenith transformed our brand from invisible to unforgettable. The new site doubled our demo requests in six weeks.',
    name: 'Sarah Chen',
    role: 'CEO, Nova Finance',
    avatar: 'https://i.pravatar.cc/150?img=47',
  },
  {
    quote:
      'Working with Zenith felt like adding a senior design team overnight. Their attention to motion and detail is unmatched.',
    name: 'Marcus Webb',
    role: 'Head of Product, Lumen',
    avatar: 'https://i.pravatar.cc/150?img=12',
  },
  {
    quote:
      'The most collaborative agency we have ever worked with. They understood our vision better than we did.',
    name: 'Elena Rossi',
    role: 'CMO, Pulse AI',
    avatar: 'https://i.pravatar.cc/150?img=45',
  },
  {
    quote:
      'Pixel-perfect, on time, and genuinely creative. Our investors were blown away by the final product.',
    name: 'David Park',
    role: 'Founder, Atlas Studio',
    avatar: 'https://i.pravatar.cc/150?img=33',
  },
  {
    quote:
      'Zenith does not just design — they think about your business. The ROI was clear within the first quarter.',
    name: 'Aisha Khan',
    role: 'VP Growth, Lumen Health',
    avatar: 'https://i.pravatar.cc/150?img=44',
  },
];

function Card({ t }) {
  return (
    <div className="flex w-[340px] shrink-0 flex-col justify-between rounded-card border border-line-subtle bg-bg-elevated p-8 md:w-[420px]">
      <div>
        <Quote className="text-accent" size={28} />
        <p className="mt-5 text-base leading-relaxed text-ink-tertiary">
          “{t.quote}”
        </p>
      </div>
      <div className="mt-8 flex items-center gap-3">
        <img
          src={t.avatar}
          alt={t.name}
          className="h-11 w-11 rounded-full border border-line object-cover"
        />
        <div>
          <p className="text-sm font-medium text-ink-primary">{t.name}</p>
          <p className="text-xs text-ink-secondary">{t.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const row = [...testimonials, ...testimonials];

  return (
    <section className="py-32">
      <Reveal className="container-px mb-16 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          Testimonials
        </p>
        <h2 className="mt-3 text-h2">Trusted by teams who care about craft.</h2>
      </Reveal>

      {/* Marquee row */}
      <div className="relative overflow-hidden">
        {/* fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bg to-transparent" />

        <motion.div
          className="flex w-max gap-6"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        >
          {row.map((t, i) => (
            <Card key={i} t={t} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}