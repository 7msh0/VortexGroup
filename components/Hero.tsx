'use client';
import { useApp } from './Providers';
import { ArrowDown, ArrowUpRight, MoveUpRight } from 'lucide-react';
import HeroShowcase from './HeroShowcase';

export default function Hero() {
  const { lang } = useApp();

  return (
    <section id="home" className="relative isolate overflow-hidden pb-16 pt-36 sm:pt-40">
      <div className="hero-radial-glow absolute inset-0 -z-10" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
        <div className="min-w-0 text-center lg:text-start">
          <p className="section-eyebrow mb-4" dir={lang === 'en' ? 'ltr' : 'rtl'}>
            {lang === 'en' ? 'Digital Studio' : 'استوديو رقمي'}
          </p>
          <h1 className="mx-auto max-w-3xl text-[var(--text)] text-5xl font-semibold leading-[1.06] tracking-[-0.055em] sm:text-6xl lg:mx-0 lg:text-7xl">
            {lang === 'en'
              ? <>We build <span className="text-[var(--primary)]">digital</span> experiences that move business forward.</>
              : <>نصنع تجارب <span className="text-[var(--primary)]">رقمية</span> تدفع أعمالك إلى الأمام.</>}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8 lg:mx-0">
            {lang === 'en'
              ? 'Your partner in building your website using the latest programming tools.'
              : 'شريكك في بناء موقعك الإلكتروني باستخدام أحدث الأدوات البرمجية.'}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5 hover:shadow-violet-500/30">
              {lang === 'en' ? 'Start a Project' : 'ابدأ مشروعك'} <ArrowUpRight size={16} />
            </a>
            <a href="#portfolio" className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-5 py-3.5 text-sm font-semibold transition hover:bg-[var(--bg-subtle)]">
              {lang === 'en' ? 'Explore our work' : 'اكتشف أعمالنا'} <MoveUpRight size={15} />
            </a>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-3 text-xs font-medium text-[var(--muted)] lg:justify-start">
            {[
              lang === 'en' ? 'Digital products' : 'منتجات رقمية',
              lang === 'en' ? 'Web & commerce' : 'الويب والتجارة',
              lang === 'en' ? 'Custom software' : 'برمجيات مخصصة',
            ].map((item) => <span key={item} className="inline-flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-[var(--primary)]" />{item}</span>)}
          </div>
        </div>

        <div className="relative min-w-0">
          <HeroShowcase />
          <div className="mt-4 flex items-center justify-between px-1 text-xs text-[var(--muted)]">
            <span>{lang === 'en' ? 'Designed for what’s next.' : 'مصمم لما هو قادم.'}</span>
            <ArrowDown size={15} />
          </div>
        </div>
      </div>
    </section>
  );
}
