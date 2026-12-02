import React, { useState } from 'react';
import { Mail, Phone, Github, Linkedin, Send, Copy, Check } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState('');

  const apiUrl = import.meta.env.VITE_API_URL;

  const copyValue = (label, value) => {
    navigator.clipboard.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(''), 1800);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', text: '' });

    // Full-stack mode: submit to Express/Telegram backend when VITE_API_URL is configured
    if (apiUrl) {
      try {
        const res = await fetch(`${apiUrl.replace(/\/$/, '')}/api/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus({ type: 'success', text: 'Message sent via API! I will reply shortly.' });
        setForm({ name: '', email: '', message: '' });
      } catch {
        setStatus({
          type: 'error',
          text: 'Backend unreachable right now. Use the direct email button on the left.',
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Static GitHub Pages fallback: open pre-filled email draft
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}

Reply to: ${form.email}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: 'success',
      text: 'Opening your email client with the message pre-filled.',
    });
    setSubmitting(false);
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-slate-100/70 dark:bg-slate-900/40 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                Contact
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Let&apos;s Build Together
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                Open to Full Stack Developer, Backend, and Cloud/Deployment internships in Phnom
                Penh starting January 2027.
              </p>
            </div>

            <div className="space-y-3">
              {[
                { label: 'Email', value: PROFILE.email, icon: Mail },
                { label: 'Phone / Telegram', value: PROFILE.phone, icon: Phone },
              ].map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className="w-5 h-5 text-indigo-500 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500">{label}</p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                        {value}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue(label, value)}
                    className="p-2 rounded-lg text-slate-500 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    aria-label={`Copy ${label}`}
                  >
                    {copiedField === label ? (
                      <Check className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm font-medium hover:border-indigo-500 transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm font-medium hover:border-indigo-500 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="HR Manager / Recruiter"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@company.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                Message
              </label>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the internship role or project..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-indigo-500 resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-[11px] text-slate-500">
                Mode: {apiUrl ? 'Express API Connected' : 'Direct Email Fallback'}
              </span>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold text-sm shadow-md shadow-indigo-600/20 transition-all"
              >
                <Send className="w-4 h-4" />
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </div>

            {status.text && (
              <p
                className={`text-xs font-medium ${
                  status.type === 'error' ? 'text-rose-500' : 'text-emerald-500'
                }`}
              >
                {status.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
