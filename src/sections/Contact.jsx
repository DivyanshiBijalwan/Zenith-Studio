import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Loader2 } from 'lucide-react';
import Reveal from '../components/Reveal';

const budgets = ['< $10k', '$10k–25k', '$25k–50k', '$50k+'];

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    budget: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | done

  const update = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value });
    setErrors({ ...errors, [k]: undefined });
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required';
    if (!form.message.trim()) e.message = 'Tell us a bit more';
    return e;
  };

  const submit = async (e) => {
    e.preventDefault();
    const eObj = validate();
    if (Object.keys(eObj).length) return setErrors(eObj);

    setStatus('loading');
    // 🔌 Replace with your real endpoint (Formspree, Resend, API route, etc.)
    await new Promise((r) => setTimeout(r, 1400));
    setStatus('done');
  };

  const inputClass = (field) =>
    `w-full rounded-xl border bg-white/5 px-4 py-3 text-sm text-ink-primary placeholder:text-ink-secondary/60 outline-none transition-colors focus:border-accent ${
      errors[field] ? 'border-red-500/60' : 'border-line-subtle'
    }`;

  return (
    <section id="contact" className="container-px py-32">
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
        {/* Left — pitch */}
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Start a project
          </p>
          <h2 className="mt-3 text-h1">
            Let's build something{' '}
            <span className="text-gradient">worth remembering.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-ink-secondary">
            Tell us about your project and we'll get back to you within 24 hours.
            No sales fluff — just a real conversation about your goals.
          </p>

          <div className="mt-10 space-y-4 text-sm">
            <a
              href="mailto:contact.zenithstudiodigital@gmail.com"
              className="flex items-center gap-3 text-ink-tertiary transition-colors hover:text-accent"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              contact.zenithstudiodigital@gmail.com
            </a>
            <p className="flex items-center gap-3 text-ink-tertiary">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Based remotely · Working worldwide
            </p>
          </div>
        </Reveal>

        {/* Right — form */}
        <Reveal delay={0.15}>
          <div className="glass rounded-card p-8">
            {status === 'done' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Check size={28} />
                </div>
                <h3 className="mt-5 text-xl font-medium">Message sent!</h3>
                <p className="mt-2 text-sm text-ink-secondary">
                  Thanks {form.name.split(' ')[0]} — we'll be in touch shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={submit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs text-ink-secondary">Name</label>
                    <input
                      className={inputClass('name')}
                      placeholder="abc"
                      value={form.name}
                      onChange={update('name')}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label className="mb-2 block text-xs text-ink-secondary">Email</label>
                    <input
                      className={inputClass('email')}
                      placeholder="abc@company.com"
                      value={form.email}
                      onChange={update('email')}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs text-ink-secondary">Budget</label>
                  <div className="flex flex-wrap gap-2">
                    {budgets.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setForm({ ...form, budget: b })}
                        className={`rounded-pill border px-4 py-2 text-xs transition-colors ${
                          form.budget === b
                            ? 'border-accent bg-accent/15 text-ink-primary'
                            : 'border-line-subtle text-ink-secondary hover:border-line'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs text-ink-secondary">
                    Project details
                  </label>
                  <textarea
                    rows={4}
                    className={`${inputClass('message')} resize-none`}
                    placeholder="Tell us about your project, goals, and timeline…"
                    value={form.message}
                    onChange={update('message')}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-400">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-primary w-full justify-center disabled:opacity-60"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      Send message <ArrowUpRight size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}