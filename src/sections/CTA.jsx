import Reveal from '../components/Reveal';
import Magnetic from '../components/Magnetic';

export default function CTA() {
  return (
    <section id="contact" className="container-px py-32">
      <Reveal>
        <div className="aurora relative overflow-hidden rounded-card border border-line-subtle bg-bg-elevated px-8 py-20 text-center">
          <h2 className="relative z-10 mx-auto max-w-2xl text-h1">
            Transforming Ideas Into{' '}
            <span className="text-gradient">Digital Success</span>
          </h2>
          <p className="relative z-10 mx-auto mt-5 max-w-md text-ink-secondary">
            Websites | Branding | Social Media | Creative Design 
          </p>
          <Magnetic>
            <a
              href="mailtocontact.zenithstudiodigital@gmail.com"
              className="btn-primary relative z-10 mt-8"
            >
               Follow and DM us on Instagram @zenithstudio.digital
            </a>
          </Magnetic>
        </div>
      </Reveal>

      <footer className="mt-24 flex flex-col items-center justify-between gap-6 border-t border-line-subtle pt-8 text-sm text-ink-secondary md:flex-row">
        <span>© {new Date().getFullYear()} Zenith Studio</span>
        <div className="flex gap-6">
          {['Mail','LinkedIn', 'Instagram'].map((s) => (
            <a key={s} href="#" className="transition-colors hover:text-ink-primary">
              {s}
            </a>
          ))}
        </div>
      </footer>
    </section>
  );
}