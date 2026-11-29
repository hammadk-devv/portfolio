import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { person, socials } from '../data/profile';
import { EASE_OUT } from '../lib/motion';
import SectionHead from '../components/SectionHead';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import ContactDispatch from './ContactDispatch';
import { deliverNote, EMPTY_NOTE, LIMITS, readNote, validateNote } from './contactForm';
import './Contact.css';

const Field = ({ name, label, index, error, count, as: Tag = 'input', ...rest }) => (
  <div className="contact-field">
    <label htmlFor={`contact-${name}`} className="contact-label">
      <span aria-hidden="true">0{index}</span>
      {label}
      {rest.required && <span className="sr-only"> (required)</span>}
    </label>
    <div className="contact-input-wrap">
      <Tag
        id={`contact-${name}`}
        name={name}
        maxLength={LIMITS[name]}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          [error && `${name}-error`, name === 'message' && 'message-count']
            .filter(Boolean)
            .join(' ') || undefined
        }
        className="contact-input"
        {...rest}
      />
    </div>
    <div className="contact-field-note">
      {error && (
        <p id={`${name}-error`} role="alert">
          ↳ {error}
        </p>
      )}
      {name === 'message' && (
        <span id="message-count" className="contact-count">
          {count} / {LIMITS.message}
        </span>
      )}
    </div>
  </div>
);

const Contact = () => {
  const form = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);
  const [draft, setDraft] = useState(EMPTY_NOTE);
  const [failure, setFailure] = useState('delivery');
  const request = useRef(null);
  const inFlight = useRef(false);
  const attempted = useRef(false);
  const alive = useRef(true);
  const copyTimer = useRef(0);
  const reduced = useReducedMotion();
  const invalid = validateNote(draft);
  const ready = ['user_name', 'user_email', 'message'].map(
    (key) => Boolean(draft[key]) && !invalid[key]
  );

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      request.current?.abort();
      clearTimeout(copyTimer.current);
    };
  }, []);

  const syncNote = (event) => {
    if (inFlight.current || status === 'sent') return;
    const name = event.target.name;
    if (!Object.hasOwn(LIMITS, name)) return;
    const note = readNote(form.current);
    setDraft(note);
    if (attempted.current) setErrors(validateNote(note));
    else if (errors[name])
      setErrors((current) => ({ ...current, [name]: validateNote(note)[name] }));
  };

  const checkField = (event) => {
    if (inFlight.current || status === 'sent') return;
    const name = event.target.name;
    if (!Object.hasOwn(LIMITS, name)) return;
    const note = readNote(form.current);
    setDraft(note);
    setErrors((current) => ({ ...current, [name]: validateNote(note)[name] }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (inFlight.current || status === 'sent') return;
    if (new FormData(form.current).get('company')) return;
    const data = readNote(form.current);
    setDraft(data);
    attempted.current = true;
    const found = validateNote(data);
    setErrors(found);
    if (Object.keys(found).length) {
      requestAnimationFrame(() => form.current?.elements.namedItem(Object.keys(found)[0])?.focus());
      return;
    }
    setStatus('sending');
    inFlight.current = true;
    const controller = new AbortController();
    request.current = controller;
    const timeout = setTimeout(() => controller.abort('timeout'), 20000);
    try {
      await deliverNote(data, controller.signal);
      if (alive.current) setStatus('sent');
    } catch (err) {
      if (alive.current) {
        setFailure(controller.signal.reason === 'timeout' ? 'timeout' : err.message);
        setStatus('failed');
      }
    } finally {
      clearTimeout(timeout);
      inFlight.current = false;
      request.current = null;
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => {
        if (alive.current) setCopied(false);
      }, 1800);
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
            lineClassName="contact-headline-line"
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
                <p className="label text-[13px] text-ink">Email</p>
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
                    className="contact-copy label inline-flex items-center gap-2 rounded-full border border-ink/40 px-4 py-2 transition-colors hover:bg-ink hover:text-cream"
                  >
                    <Icon name={copied ? 'check' : 'copy'} size={13} />
                    <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
              <div className="mt-6">
                <p className="label text-[13px] text-ink">Phone</p>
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
              <ContactDispatch ready={ready} status={status} />
            </div>

            <form
              ref={form}
              onSubmit={onSubmit}
              onInput={syncNote}
              onBlur={checkField}
              onFocus={syncNote}
              noValidate
              aria-labelledby="contact-note-title"
              aria-busy={status === 'sending'}
              className="contact-fields lg:col-span-6 lg:col-start-7"
            >
              <div className="contact-form-heading">
                <h3 id="contact-note-title">Your note</h3>
                <span className="label">01 — 04 / Correspondence</span>
              </div>
              <fieldset disabled={status === 'sending' || status === 'sent'}>
                <legend className="sr-only">
                  Your note. Name, email and message are required.
                </legend>
                <div className="contact-field-pair">
                  <Field
                    name="user_name"
                    label="Name"
                    index={1}
                    autoComplete="name"
                    placeholder="Your name"
                    required
                    error={errors.user_name}
                  />
                  <Field
                    name="user_email"
                    label="Email"
                    index={2}
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="you@example.com"
                    required
                    error={errors.user_email}
                  />
                </div>
                <Field
                  name="title"
                  label="Subject (optional)"
                  index={3}
                  error={errors.title}
                  placeholder="What’s on your mind?"
                />
                <Field
                  name="message"
                  label="Message"
                  index={4}
                  as="textarea"
                  count={draft.message.length}
                  placeholder="Tell me what you’re building…"
                  rows={4}
                  required
                  error={errors.message}
                />
              </fieldset>
              {/* Honeypot — hidden from people and assistive tech. */}
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="contact-send-actions">
                <button
                  type="submit"
                  disabled={status === 'sending' || status === 'sent'}
                  className="contact-submit"
                  data-cursor="Send"
                >
                  <span>
                    {status === 'sending'
                      ? 'Sending…'
                      : status === 'sent'
                        ? 'Message sent'
                        : 'Send message'}
                  </span>
                  <Icon name={status === 'sent' ? 'check' : 'arrow'} size={14} />
                </button>
                {status === 'sent' && (
                  <button
                    type="button"
                    className="contact-another"
                    onClick={() => {
                      form.current.reset();
                      setDraft(EMPTY_NOTE);
                      setErrors({});
                      attempted.current = false;
                      setStatus('idle');
                      requestAnimationFrame(() =>
                        form.current?.elements.namedItem('user_name')?.focus()
                      );
                    }}
                  >
                    Write another note
                  </button>
                )}
              </div>
              <div aria-live="polite" aria-atomic="true" className="contact-status">
                {status === 'sending' && <p>Sending your note. Please keep this page open.</p>}
                {(status === 'sent' || status === 'failed') && (
                  <motion.p
                    key={status}
                    initial={reduced ? false : { opacity: 0, y: 5 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: { ease: EASE_OUT, duration: reduced ? 0 : 0.35 },
                    }}
                    className="font-medium"
                  >
                    {status === 'sent' ? (
                      'Thanks — message received. I’ll reply soon.'
                    ) : (
                      <>
                        {failure === 'timeout'
                          ? 'Delivery could not be confirmed. '
                          : failure === 'rate-limit'
                            ? 'Too many attempts. Please wait a moment before retrying. '
                            : 'Couldn’t send. '}
                        Your note is kept here. Please email{' '}
                        <a href={`mailto:${person.email}`}>{person.email}</a> directly, or try
                        again.
                      </>
                    )}
                  </motion.p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
