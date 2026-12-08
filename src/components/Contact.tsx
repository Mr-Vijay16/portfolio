import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Linkedin, Github, Code2 } from 'lucide-react';
import emailjs from '@emailjs/browser';
import SectionHeading from './common/SectionHeading';
import Stagger from './common/Stagger';
import { item } from './common/variants';
import { profile } from '../data/profile';

// Set these in .env (see .env.example). Fallbacks keep the form working out of the box.
const EMAILJS = {
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID ?? 'service_ofmckr6',
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? 'template_hlke2ww',
  key: import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? '4d53bfX8aUiFkr4cQ',
};

const c = profile.contact;
const contactInfo = [
  { icon: Phone, label: 'Phone', value: c.phone, href: `tel:${c.phone.replace(/\s/g, '')}` },
  { icon: Mail, label: 'Email', value: c.email, href: `mailto:${c.email}` },
  { icon: Linkedin, label: 'LinkedIn', value: c.linkedin.replace('https://', ''), href: c.linkedin },
  { icon: Github, label: 'GitHub', value: c.github.replace('https://', ''), href: c.github },
  { icon: Code2, label: 'LeetCode', value: c.leetcode.replace('https://', ''), href: c.leetcode },
];

const inputCls =
  'w-full px-4 py-2 border border-primary-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors';

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const form = formRef.current!;
    // Honeypot: bots fill the hidden field, humans never see it.
    if ((form.elements.namedItem('website') as HTMLInputElement).value) {
      setIsSubmitted(true);
      return;
    }
    setIsSubmitting(true);
    try {
      await emailjs.sendForm(EMAILJS.service, EMAILJS.template, form, EMAILJS.key);
      setIsSubmitted(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (err) {
      console.error('EmailJS Error:', err);
      setError('Failed to send message. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section bg-surface">
      <div className="container-custom">
        <SectionHeading title="Contact Me" subtitle="Let's get in touch" />
        <Stagger gap={0.2} className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div variants={item} className="h-full">
            <h3 className="text-xl font-medium text-primary-900 mb-6">Get In Touch</h3>
            <p className="text-primary-700 mb-8">
              Feel free to reach out if you're looking for a developer, have a question, or just want to connect.
            </p>
            <div className="space-y-4">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="flex items-center p-4 rounded-xl transition-all hover:bg-primary-100">
                  <div className="flex-shrink-0 h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                    <Icon size={20} />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-primary-600">{label}</p>
                    <p className="text-primary-900 font-medium">{value}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={item} className="h-full">
            <div className="bg-primary-50 p-8 rounded-2xl h-full">
              <h3 className="text-xl font-medium text-primary-900 mb-6">Send Me a Message</h3>
              {isSubmitted ? (
                <div className="bg-green-50 border border-green-200 text-green-700 dark:bg-green-900/30 dark:border-green-800 dark:text-green-300 p-4 rounded-lg">
                  Thank you for your message! I'll get back to you as soon as possible.
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                  {(['name', 'email'] as const).map((f) => (
                    <div key={f}>
                      <label htmlFor={f} className="block text-sm font-medium text-primary-700 mb-1 capitalize">{f}</label>
                      <input type={f === 'email' ? 'email' : 'text'} id={f} name={f} value={formState[f]} onChange={handleChange} required className={inputCls} placeholder={`Your ${f}`} />
                    </div>
                  ))}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-primary-700 mb-1">Message</label>
                    <textarea id="message" name="message" value={formState.message} onChange={handleChange} required rows={5} className={`${inputCls} resize-none`} placeholder="Your message" />
                  </div>
                  {error && <div className="text-red-600 text-sm" role="alert">{error}</div>}
                  <button type="submit" disabled={isSubmitting} className={`w-full btn btn-primary ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}>
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </Stagger>
      </div>
    </section>
  );
};

export default Contact;
