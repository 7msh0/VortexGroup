'use client';

import { ArrowUpRight, Code2, Gauge, Layers3, Workflow } from 'lucide-react';
import { useApp } from './Providers';

const pillars = [
  {
    icon: <Gauge size={20} />,
    titleEn: 'Fast Build',
    titleAr: 'سرعة في التنفيذ',
    descriptionEn: 'Fast development without sacrificing code quality.',
    descriptionAr: 'سرعة في التطوير دون التضحية بجودة الكود.',
  },
  {
    icon: <Layers3 size={20} />,
    titleEn: 'Custom Systems',
    titleAr: 'أنظمة مخصصة لكل احتياجات الشركة',
    descriptionEn: 'Custom systems built for everything a company needs.',
    descriptionAr: 'أنظمة مخصصة لتلبية جميع احتياجات الشركة.',
  },
  {
    icon: <Workflow size={20} />,
    titleEn: 'Easy to Maintain & Professional Team',
    titleAr: 'سهولة الصيانة وفريق محترف',
    descriptionEn: 'Clean, maintainable architecture backed by a professional team.',
    descriptionAr: 'بنية برمجية نظيفة وسهلة الصيانة بدعم من فريق محترف.',
  },
];

export default function About() {
  const { lang } = useApp();

  return (
    <section id="about" className="reveal py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-10 max-w-3xl">
          <p className="section-eyebrow mb-3">{lang === 'en' ? '03. About' : '03. من نحن'}</p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            {lang === 'en' ? 'About Vortex' : 'عن فورتكس'}
          </h2>
          <p className="mt-5 text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">
            {lang === 'en'
              ? 'Vortex Group builds digital products quickly and thoughtfully. We create custom systems for the needs of every company—reliable, easy to maintain, and backed by a professional team.'
              : 'فورتكس جروب تبني المنتجات الرقمية بسرعة واهتمام. نصمم أنظمة مخصصة لكل ما تحتاجه الشركات، سهلة الصيانة ومدعومة بفريق محترف.'}
          </p>
        </div>

        <article className="mb-8 max-w-3xl rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--primary)]">
              <Code2 size={20} />
            </div>
            <div>
              <h3 className="font-semibold">{lang === 'en' ? 'Ahmed Mehgazi' : 'أحمد محجازي'}</h3>
              <p className="mt-1 text-sm text-[var(--primary)]">
                {lang === 'en' ? 'Full Stack Developer' : 'مطور Full Stack'}
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
            {lang === 'en'
              ? 'Born January 1, 2003. A graduate of University of the People with a diploma in Computer Science, continuing toward bachelor’s and master’s degrees. Experienced in cybersecurity, databases, design, and tracking software.'
              : 'مواليد 2003/1/1، خريج جامعة الشعب الأميركية بشهادة دبلوم في علوم الحاسوب، ويكمل دراسته نحو البكالوريوس والماستر. لديه خبرات في الأمن السيبراني، وقواعد البيانات، والتصميم، والبرامج التتبعية.'}
          </p>
        </article>

        <div className="grid gap-4 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <article
              key={pillar.titleEn}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-7"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-sm font-medium tracking-widest text-[var(--muted)]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--primary)]">
                  {pillar.icon}
                </div>
              </div>
              <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                {lang === 'en' ? pillar.titleEn : pillar.titleAr}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                {lang === 'en' ? pillar.descriptionEn : pillar.descriptionAr}
              </p>
            </article>
          ))}
        </div>

        <a
          href="#contact"
          className="mt-8 inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-[var(--primary)] transition hover:gap-3"
        >
          {lang === 'en' ? 'Build something with us' : 'لنبنِ شيئاً معاً'} <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}
