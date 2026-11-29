import { EMAILJS_CONFIG } from '../config/emailjs.config';

export const LIMITS = { user_name: 80, user_email: 120, title: 120, message: 4000 };
export const EMPTY_NOTE = { user_name: '', user_email: '', title: '', message: '' };
const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;
const SINGLE_LINE = /[\r\n]/;

export function readNote(form) {
  const data = new FormData(form);
  return Object.fromEntries(Object.keys(LIMITS).map((key) => [key, String(data.get(key) ?? '')]));
}

export function validateNote(note) {
  const errors = {};
  if (!note.user_name.trim()) errors.user_name = 'Please add your name.';
  else if (SINGLE_LINE.test(note.user_name) || note.user_name.includes('\0'))
    errors.user_name = 'Please keep your name on one line.';
  if (!EMAIL.test(note.user_email.trim())) errors.user_email = 'That email doesn’t look right.';
  if (note.message.trim().length < 10)
    errors.message = 'A few more words, please (10+ characters).';
  if (SINGLE_LINE.test(note.title) || note.title.includes('\0'))
    errors.title = 'Please keep the subject on one line.';
  for (const [key, limit] of Object.entries(LIMITS)) {
    if (note[key].length > limit) errors[key] = `Please use ${limit} characters or fewer.`;
  }
  return errors;
}

/** Same public EmailJS integration, using abortable native fetch instead of its XHR wrapper. */
export async function deliverNote(note, signal) {
  const body = new FormData();
  for (const key of Object.keys(LIMITS)) body.append(key, note[key].trim());
  body.append('service_id', EMAILJS_CONFIG.SERVICE_ID);
  body.append('template_id', EMAILJS_CONFIG.TEMPLATE_ID);
  body.append('user_id', EMAILJS_CONFIG.PUBLIC_KEY);
  const response = await fetch('https://api.emailjs.com/api/v1.0/email/send-form', {
    method: 'POST',
    body,
    signal,
    credentials: 'omit',
  });
  if (!response.ok) throw new Error(response.status === 429 ? 'rate-limit' : 'delivery');
}
