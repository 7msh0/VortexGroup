'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowDownLeft, ArrowUpRight, Globe, Mail, Menu, Moon, Sun, X } from 'lucide-react';
import { useApp } from './Providers';
import { asset } from '@/lib/asset';

const links = [
  { href: '#services', en: 'Services', ar: 'الخدمات' },
  { href: '#portfolio', en: 'Work', ar: 'أعمالنا' },
  { href: '#about', en: 'About', ar: 'من نحن' },
  { href: '#contact', en: 'Contact', ar: 'اتصل بنا' },
];

export default function Navbar() {
  const { theme, lang, toggleTheme, toggleLang } = useApp();
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const progressRef = useRef<HTMLDivElement>(null);
  const scrolledRef = useRef(false);

  useEffect(() => {
    let frame = 0;
    const updateScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
        progressRef.current?.style.setProperty('--scroll-progress', String(progress));
        const scrolled = window.scrollY > 24;
        if (scrolled !== scrolledRef.current) {
          scrolledRef.current = scrolled;
          setIsScrolled(scrolled);
        }
        frame = 0;
      });
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);

    const sections = links
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver((entries) => {
      const current = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (current) setActiveSection(`#${current.target.id}`);
    }, { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.1, 0.25, 0.5] });
    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  const labels = lang === 'en'
    ? { start: 'Start Project', changeLanguage: 'Change language', theme: `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`, menu: 'Open menu', close: 'Close menu', whatsapp: 'WhatsApp', email: 'Email' }
    : { start: 'ابدأ مشروعك', changeLanguage: 'تغيير اللغة', theme: 'تغيير المظهر', menu: 'فتح القائمة', close: 'إغلاق القائمة', whatsapp: 'واتساب', email: 'البريد الإلكتروني' };

  return (
    <>
      <div ref={progressRef} className="navbar-progress" aria-hidden="true" />
      <nav className={`nav-shell fixed inset-x-0 top-4 z-[70] px-3 sm:px-4 ${isScrolled ? 'is-scrolled' : ''}`} aria-label={lang === 'en' ? 'Main navigation' : 'التنقل الرئيسي'}>
        <div className="nav-pill mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)]/95 px-2.5 py-2.5 shadow-xl shadow-black/5 backdrop-blur-xl sm:px-5">
          <Link href="#home" onClick={() => setOpen(false)} className="flex min-w-0 items-center gap-2 sm:gap-2.5" aria-label="Vortex Group home">
            <Image src={asset('/img/img-artguru.png')} alt="" width={36} height={36} className="rounded-xl object-cover" />
            <span className="text-xs font-bold tracking-tight sm:text-sm">Vortex Group</span>
          </Link>

          <div className="hidden items-center gap-6 lg:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className={`nav-link text-sm font-medium transition-colors hover:text-[var(--text)] ${activeSection === link.href ? 'nav-link-active text-[var(--text)]' : 'text-[var(--muted)]'}`}>
                {lang === 'en' ? link.en : link.ar}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="nav-controls" aria-label="Display preferences">
              <button type="button" onClick={toggleTheme} className="nav-control" aria-label={labels.theme}>
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              <button type="button" onClick={toggleLang} className="nav-control font-semibold" aria-label={labels.changeLanguage}>
                <Globe size={14} /> {lang === 'en' ? 'AR' : 'EN'}
              </button>
            </div>
            <a href="#contact" className="nav-cta hidden min-h-[40px] items-center gap-1.5 rounded-xl bg-[var(--primary)] px-3.5 text-xs font-semibold text-white transition hover:opacity-90 sm:inline-flex">
              {labels.start}<ArrowUpRight size={14} />
            </a>
            <button type="button" onClick={() => setOpen((value) => !value)} className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border)] lg:hidden" aria-label={open ? labels.close : labels.menu} aria-expanded={open} aria-controls="mobile-navigation">
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div id="mobile-navigation" className="mobile-drawer lg:hidden">
          <div className="mx-auto flex min-h-full max-w-xl flex-col">
            <p className="mb-4 px-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">{lang === 'en' ? 'Explore Vortex' : 'اكتشف فورتكس'}</p>
            <div>
              {links.map((link, index) => (
                <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="mobile-nav-row">
                  <span className="mobile-nav-number">{String(index + 1).padStart(2, '0')}</span>
                  <span>{lang === 'en' ? link.en : link.ar}</span>
                  <ArrowDownLeft size={16} className="ms-auto text-[var(--muted)]" />
                </a>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <button type="button" onClick={toggleTheme} className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] text-sm font-medium">
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                {theme === 'dark' ? (lang === 'en' ? 'Light mode' : 'الوضع الفاتح') : (lang === 'en' ? 'Dark mode' : 'الوضع الداكن')}
              </button>
              <button type="button" onClick={toggleLang} className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] text-sm font-medium">
                <Globe size={16} /> {lang === 'en' ? 'العربية' : 'English'}
              </button>
            </div>

            <div className="mt-auto border-t border-[var(--border)] pt-6">
              <p className="mb-3 text-xs font-medium text-[var(--muted)]">{lang === 'en' ? 'Have a project in mind?' : 'هل لديك مشروع؟'}</p>
              <div className="grid grid-cols-2 gap-3">
                <a href="https://wa.me/963945349776" target="_blank" rel="noopener noreferrer" className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-emerald-600 text-sm font-semibold text-white">
                  {labels.whatsapp}<ArrowUpRight size={15} />
                </a>
                <a href="mailto:vortexgroup.dev@gmail.com" className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] text-sm font-semibold">
                  <Mail size={15} />{labels.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
