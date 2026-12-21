'use client';
import { useApp } from './Providers';
import { ArrowUpRight, Code2, Database, Layers3, Server, ShoppingCart, Smartphone } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

export default function Services() {
  const { lang } = useApp();

  const services = [
    {
      number: '01',
      icon: <Server size={20} />,
      titleEn: 'Custom Management Systems',
      titleAr: 'بناء أنظمة إدارية ومتخصصة',
      descEn: 'Tailored administrative and custom systems that fit your workflow.',
      descAr: 'أنظمة إدارية ومتخصصة مصممة حسب احتياج عملك.',
      tagsEn: ['Dashboards', 'Business tools', 'Automation'],
      tagsAr: ['لوحات تحكم', 'أدوات أعمال', 'أتمتة'],
    },
    {
      number: '02',
      icon: <ShoppingCart size={20} />,
      titleEn: 'Websites & E-Commerce',
      titleAr: 'تصميم مواقع إلكترونية ومتاجر بالدفع الإلكتروني',
      descEn: 'Modern websites and online stores with secure electronic payment integration.',
      descAr: 'مواقع إلكترونية حديثة ومتاجر أونلاين مع دفع إلكتروني آمن.',
      tagsEn: ['Web design', 'Online stores', 'Payments'],
      tagsAr: ['تصميم مواقع', 'متاجر إلكترونية', 'دفع إلكتروني'],
    },
    {
      number: '03',
      icon: <Smartphone size={20} />,
      titleEn: 'App Development',
      titleAr: 'برمجة تطبيقات باستخدام أحدث الأدوات البرمجية',
      descEn: 'Mobile and web applications built with the latest programming tools.',
      descAr: 'تطبيقات موبايل وويب باستخدام أحدث الأدوات البرمجية.',
      tagsEn: ['Mobile apps', 'Web apps', 'Product design'],
      tagsAr: ['تطبيقات جوال', 'تطبيقات ويب', 'تصميم المنتجات'],
    },
  ];

  const stack = [
    { name: 'HTML', icon: <Code2 size={16} /> },
    { name: 'CSS', icon: <Layers3 size={16} /> },
    { name: 'JavaScript', icon: <Code2 size={16} /> },
    { name: 'Python', icon: <Code2 size={16} /> },
    { name: 'TypeScript', icon: <Code2 size={16} /> },
    { name: 'Next.js', icon: <Layers3 size={16} /> },
    { name: 'React', icon: <Layers3 size={16} /> },
    { name: 'Node.js', icon: <Server size={16} /> },
    { name: 'Express', icon: <Code2 size={16} /> },
    { name: 'PostgreSQL', icon: <Database size={16} /> },
    { name: 'MySQL', icon: <Database size={16} /> },
    { name: 'Tailwind CSS', icon: <Layers3 size={16} /> },
  ];

  return (
    <section id="services" className="reveal py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-12 max-w-2xl">
          <p className="section-eyebrow mb-4">{lang === 'en' ? '01. Services' : '01. الخدمات'}</p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
          {lang === 'en' ? 'Our Services' : 'خدماتنا'}
          </h2>
          <p className="mt-4 leading-7 text-[var(--muted)]">
          {lang === 'en' ? 'We build digital solutions that transform businesses.' : 'نبني حلولاً رقمية تحوّل الأعمال.'}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {services.map((s) => (
            <SpotlightCard as="article" key={s.number} className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--primary)]/50 sm:p-7">
              <div className="mb-10 flex items-center justify-between">
                <span className="text-sm font-medium tracking-widest text-[var(--muted)]">{s.number}</span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--primary)]">{s.icon}</div>
              </div>
              <h3 className="text-xl font-semibold tracking-tight">{lang === 'en' ? s.titleEn : s.titleAr}</h3>
              <p className="mt-3 min-h-[3.5rem] text-sm leading-6 text-[var(--muted)]">{lang === 'en' ? s.descEn : s.descAr}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {(lang === 'en' ? s.tagsEn : s.tagsAr).map((tag) => (
                  <span key={tag} className="rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-[11px] text-[var(--muted)]">{tag}</span>
                ))}
              </div>
              <ArrowUpRight className="absolute end-6 top-6 text-[var(--muted)] opacity-0 transition group-hover:opacity-100" size={16} />
            </SpotlightCard>
          ))}
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/60 py-5">
          <div className="mb-4 px-5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)] sm:px-7">
            {lang === 'en' ? 'Core technology stack' : 'التقنيات الأساسية'}
          </div>
          <div className="tech-marquee text-left" dir="ltr" style={{ direction: 'ltr', unicodeBidi: 'isolate' }} aria-label={lang === 'en' ? 'Technology stack' : 'التقنيات'}>
            <div className="tech-marquee-track text-left" dir="ltr" style={{ direction: 'ltr', unicodeBidi: 'isolate' }}>
              {[0, 1].map((repeat) => (
                <div key={repeat} className="tech-marquee-group text-left" dir="ltr" style={{ direction: 'ltr', unicodeBidi: 'isolate' }} aria-hidden={repeat === 1}>
                  {stack.map((technology) => (
                    <span key={technology.name} className="tech-marquee-item">
                      <span className="text-[var(--primary)]">{technology.icon}</span>{technology.name}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
