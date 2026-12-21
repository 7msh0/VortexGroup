'use client';
import { useApp } from './Providers';
import { ArrowUpRight, Mail, MessageCircle, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';

export default function Contact() {
  const { lang } = useApp();
  const [form, setForm] = useState({ name: '', email: '', project: '', message: '' });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name || !form.project || !form.message) return;
    const message = [
      lang === 'en' ? '*New Project Inquiry*' : '*استفسار مشروع جديد*',
      `*${lang === 'en' ? 'Name' : 'الاسم'}:* ${form.name}`,
      `*${lang === 'en' ? 'Email' : 'البريد الإلكتروني'}:* ${form.email || '-'}`,
      `*${lang === 'en' ? 'Project' : 'المشروع'}:* ${form.project}`,
      `*${lang === 'en' ? 'Details' : 'التفاصيل'}:* ${form.message}`,
    ].join('\n');
    window.open(`https://wa.me/963945349776?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="reveal py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-12 max-w-2xl">
          <p className="section-eyebrow mb-4">{lang === 'en' ? '05. Contact' : '05. تواصل'}</p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
          {lang === 'en' ? 'Start Your Project' : 'ابدأ مشروعك'}
          </h2>
          <p className="mt-4 leading-7 text-[var(--muted)]">
          {lang === 'en' ? "Let's build something amazing together." : 'لنبني شيئاً مذهلاً معاً.'}
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div data-scroll-item className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8">
            <div>
              <h3 className="text-xl font-semibold">{lang === 'en' ? 'Get in touch' : 'تواصل معنا'}</h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--muted)]">{lang === 'en' ? 'Tell us about your idea. We would love to hear what you are building.' : 'أخبرنا عن فكرتك، يسعدنا معرفة ما تعمل على بنائه.'}</p>
              <div className="mt-8 space-y-3">
                <a href="mailto:vortexgroup.dev@gmail.com" className="flex items-center gap-4 rounded-xl border border-[var(--border)] p-4 transition hover:bg-[var(--bg-subtle)]">
                  <Mail className="shrink-0 text-[var(--primary)]" size={18} /><span className="break-all text-sm">vortexgroup.dev@gmail.com</span>
                </a>
                <a href="tel:+963945349776" className="flex items-center gap-4 rounded-xl border border-[var(--border)] p-4 transition hover:bg-[var(--bg-subtle)]">
                  <Phone className="shrink-0 text-[var(--primary)]" size={18} /><span className="text-sm" dir="ltr">+963 945 349 776</span>
                </a>
                <a href="https://wa.me/963945349776" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-xl border border-[var(--border)] p-4 transition hover:bg-[var(--bg-subtle)]">
                  <MessageCircle className="shrink-0 text-[var(--primary)]" size={18} />
                  <span className="text-sm">
                    {lang === 'en' ? 'WhatsApp' : 'واتساب'}
                  </span>
                  <span className="ms-auto text-sm" dir="ltr">+963 945 349 776</span>
                </a>
                <div className="flex items-center gap-4 rounded-xl border border-[var(--border)] p-4">
                  <MapPin className="shrink-0 text-[var(--primary)]" size={18} /><span className="text-sm">{lang === 'en' ? 'Remote worldwide' : 'عن بعد في جميع أنحاء العالم'}</span>
                </div>
              </div>
            </div>
            <p className="mt-8 text-xs text-[var(--muted)]">{lang === 'en' ? 'Usually reply within 1–2 business days.' : 'عادةً ما نرد خلال يوم إلى يومي عمل.'}</p>
          </div>

          <form data-scroll-item onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                {lang === 'en' ? 'Your name' : 'الاسم'}
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-base outline-none transition placeholder:text-[var(--muted)]/70 focus:border-[var(--primary)]" placeholder={lang === 'en' ? 'Name' : 'الاسم'} required />
              </label>
              <label className="block text-sm font-medium">
                {lang === 'en' ? 'Email address' : 'البريد الإلكتروني'}
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-base outline-none transition placeholder:text-[var(--muted)]/70 focus:border-[var(--primary)]" placeholder={lang === 'en' ? 'you@example.com' : 'you@example.com'} />
              </label>
            </div>
            <label className="block text-sm font-medium">
              {lang === 'en' ? 'Project name or idea' : 'اسم المشروع أو فكرته'}
              <input value={form.project} onChange={(e) => setForm({ ...form, project: e.target.value })} className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-base outline-none transition placeholder:text-[var(--muted)]/70 focus:border-[var(--primary)]" placeholder={lang === 'en' ? 'What are you planning?' : 'ما الذي تخطط له؟'} required />
            </label>
            <label className="block text-sm font-medium">
              {lang === 'en' ? 'Project details' : 'تفاصيل المشروع'}
              <textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-2 w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-base outline-none transition placeholder:text-[var(--muted)]/70 focus:border-[var(--primary)]" placeholder={lang === 'en' ? 'A little about your goals, timeline, or requirements…' : 'أخبرنا عن أهدافك أو متطلباتك…'} required />
            </label>
            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3.5 text-sm font-semibold text-white transition hover:opacity-90">
              {lang === 'en' ? 'Send to WhatsApp' : 'إرسال إلى واتساب'}
              <ArrowUpRight size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
