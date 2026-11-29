import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EMAILJS_CONFIG } from '../config/emailjs.config';
import { person, socials } from '../data/profile';
import { EASE_OUT } from '../lib/motion';
import SectionHead from '../components/SectionHead';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';

const LIMITS = { user_name: 80, user_email: 120, title: 120, message: 4000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Client-side validation; returns a map of field → message. */
function validate(data) {
  const errors = {};
  if (!data.user_name.trim()) errors.user_name = 'Please add your name.';
  if (!EMAIL_RE.test(data.user_email.trim())) errors.user_email = 'That email doesn’t look right.';
  if (data.message.trim().length < 10)
    errors.message = 'A few more words, please (10+ characters).';
  return errors;
}

const Field = ({ name, label, error, as: Tag = 'input', ...rest }) => (
  <div>
    <label htmlFor={name} className="label text-ink/70">
      {label}
    </label>
    <Tag
      id={name}
      name={name}
      maxLength={LIMITS[name]}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${name}-error` : undefined}
      className={`field ${Tag === 'textarea' ? 'min-h-[120px] resize-y' : ''}`}
      {...rest}
    />
    {error && (
      <p id={`${name}-error`} className="label mt-2 normal-case tracking-normal text-ink">
        ↳ {error}
      </p>
    )}
  </div>
);

const Contact = () => {
  const form = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form.current));
    if (data.company) return; // honeypot: bots fill hidden fields
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) {
      form.current.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    setStatus('sending');
    try {
      // Loaded on demand: keeps the EmailJS SDK out of the initial bundle.
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.sendForm(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        form.current,
        EMAILJS_CONFIG.PUBLIC_KEY
      );
      setStatus('sent');
      form.current.reset();
    } catch (err) {
      console.error('Contact form failed', err);
      setStatus('failed');
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };

  return (
    <section id="contact" className="bg-ink pb-[var(--frame)]">
      <div className="sheet grain overflow-hidden bg-ember py-20 text-ink md:py-28 lg:py-32">
        <div
          aria-hidden="true"
          className="halftone absolute inset-0 -z-10 text-ink/20"
          style={{
            WebkitMaskImage: 'linear-gradient(160deg, transparent 40%, #000)',
            maskImage: 'linear-gradient(160deg, transparent 40%, #000)',
          }}
        />
        <div className="wrap">
          <SectionHead n="05" title="Contact" />
          <Reveal
            className="display mt-10 text-[clamp(76px,15vw,260px)] lg:mt-14"
            lines={[
              "Let's build",
              <span key="s" className="serif-i text-cream">
                something real.
              </span>,
            ]}
          />

          <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="max-w-md text-xl leading-relaxed">
                Hiring for a backend, AI or full-stack role — or need a founding engineer? Tell me
                what you’re building.
              </p>
              <div className="mt-10">
                <p className="label text-ink/65">Email</p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${person.email}`}
                    className="ul break-all text-[clamp(22px,2.4vw,34px)] font-semibold tracking-tight"
                  >
                    {person.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="label inline-flex items-center gap-2 rounded-full border border-ink/30 px-3 py-1.5 transition-colors hover:bg-ink hover:text-cream"
                  >
                    <Icon name={copied ? 'check' : 'copy'} size={13} />
                    <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
              <div className="mt-6">
                <p className="label text-ink/65">Phone</p>
                <a
                  href={`tel:${person.phone.replace(/\s/g, '')}`}
                  className="ul mt-2 inline-block text-xl font-semibold tracking-tight"
                >
                  {person.phone}
                </a>
              </div>
              <ul className="mt-10 flex flex-wrap gap-3">
                {socials
                  .filter((s) => s.id !== 'email')
                  .map((s) => (
                    <li key={s.id}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pill pill-ink group"
                      >
                        <Icon name={s.id} size={15} /> {s.label}
                        <Icon
                          name="arrow"
                          size={12}
                          className="transition-transform duration-500 group-hover:rotate-45"
                        />
                      </a>
                    </li>
                  ))}
              </ul>
            </div>

            <form
              ref={form}
              onSubmit={onSubmit}
              noValidate
              className="grid gap-8 lg:col-span-6 lg:col-start-7"
            >
              <div className="grid gap-8 sm:grid-cols-2">
                <Field
                  name="user_name"
                  label="Name"
                  autoComplete="name"
                  required
                  error={errors.user_name}
                />
                <Field
                  name="user_email"
                  label="Email"
                  type="email"
                  autoComplete="email"
                  required
                  error={errors.user_email}
                />
              </div>
              <Field name="title" label="Subject (optional)" />
              <Field
                name="message"
                label="Message"
                as="textarea"
                rows={4}
                required
                error={errors.message}
              />
              {/* Honeypot — hidden from people and assistive tech. */}
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-center gap-6">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="pill pill-ink group disabled:opacity-60"
                  data-cursor="Send"
                >
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                  <Icon
                    name="arrow"
                    size={14}
                    className="transition-transform duration-500 group-hover:rotate-45"
                  />
                </button>
                <div aria-live="polite" className="min-h-[1.5em]">
                  <AnimatePresence mode="wait">
                    {(status === 'sent' || status === 'failed') && (
                      <motion.p
                        key={status}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          transition: { ease: EASE_OUT, duration: 0.5 },
                        }}
                        exit={{ opacity: 0 }}
                        className="font-medium"
                      >
                        {status === 'sent'
                          ? 'Thanks — message received. I’ll reply soon.'
                          : `Couldn’t send. Please email ${person.email} directly.`}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
