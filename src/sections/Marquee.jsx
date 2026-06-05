const words = [
  'Strategy',
  'Branding',
  'Web Design',
  'Development',
  'Motion',
  '3D / WebGL',
  'Product',
];

export default function Marquee() {
  return (
    <section className="border-y border-line-subtle py-6 overflow-hidden">
      <div className="flex w-max animate-marquee gap-12">
        {[...words, ...words].map((w, i) => (
          <span
            key={i}
            className="flex items-center gap-12 text-2xl font-medium text-ink-primary/80"
          >
            {w} <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}