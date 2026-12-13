import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FaEnvelope, FaGithub, FaLinkedin, FaPaperPlane, FaPhoneAlt } from 'react-icons/fa';
import { profile } from '../data.js';
import Reveal from './Reveal.jsx';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    const form = formRef.current;

    // Honeypot: real visitors never fill this hidden field.
    if (form.company.value) {
      setStatus('success');
      form.reset();
      return;
    }

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setError('The email service is not set up yet. Add the EmailJS keys to your .env file.');
      setStatus('error');
      return;
    }

    setStatus('sending');
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, { publicKey: PUBLIC_KEY });
      setStatus('success');
      form.reset();
    } catch (err) {
      console.error('EmailJS error:', err);
      setError("Your message didn't go through. Please try again or email me directly.");
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container contact-grid">
        <div className="contact">
          <Reveal as="h2" className="contact-title" from="up">Have a project in mind?</Reveal>
          <Reveal as="p" from="up" delay={0.1}>I'm open to full-stack and front-end work. Send a message and I'll reply as soon as I can.</Reveal>
          <Reveal className="links" from="zoom" delay={0.2}>
            {profile.mobile && (
              <a className="btn" href={`tel:${profile.mobile.replace(/\s+/g, '')}`}>
                <FaPhoneAlt aria-hidden="true" /> {profile.mobile}
              </a>
            )}
            {profile.email && <a className="btn" href={`mailto:${profile.email}`}><FaEnvelope aria-hidden="true" /> {profile.email}</a>}
            {profile.linkedin && <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer"><FaLinkedin aria-hidden="true" /> LinkedIn</a>}
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> GitHub</a>
          </Reveal>
        </div>

        <Reveal from="right" delay={0.1}>
          <form ref={formRef} className="contact-form" onSubmit={onSubmit}>
            <label>
              Your name
              <input type="text" name="from_name" required autoComplete="name" />
            </label>
            <label>
              Your email
              <input type="email" name="from_email" required autoComplete="email" />
            </label>
            <label>
              Message
              <textarea name="message" rows="5" required />
            </label>
            {/* Honeypot field, hidden from people */}
            <input className="hp" type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            <motion.button className="btn btn-primary" type="submit" disabled={status === 'sending'} whileTap={{ scale: 0.97 }}>
              <FaPaperPlane aria-hidden="true" /> {status === 'sending' ? 'Sending...' : 'Send message'}
            </motion.button>

            <div aria-live="polite">
              <AnimatePresence mode="wait">
                {status === 'success' && (
                  <motion.p key="ok" className="form-msg ok" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    Message sent. Thanks, I'll get back to you soon.
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p key="err" className="form-msg bad" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
