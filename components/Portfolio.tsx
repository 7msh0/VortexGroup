'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useApp } from './Providers';
import { asset } from '@/lib/asset';
import SpotlightCard from './SpotlightCard';

type Project = {
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  img: string;
  url: string;
  tags: string[];
  status: 'live' | 'complete' | 'progress';
};

const projects: Project[] = [
  {
    titleEn: 'Shamia Industrial',
    titleAr: 'الشامية للصناعة',
    descEn: 'Refrigeration company website with modern design and full responsiveness.',
    descAr: 'موقع ويب لشركة تبريد بتصميم حديث واستجابة كاملة.',
    img: asset('/img/website1.png'),
    url: 'https://7msh0.github.io/shamia-industrial/',
    tags: ['HTML/CSS', 'JavaScript', 'Responsive'],
    status: 'live',
  },
  {
    titleEn: 'Sahratna App',
    titleAr: 'تطبيق سهرتنا',
    descEn: 'A completed social app project.',
    descAr: 'تطبيق اجتماعي مكتمل.',
    img: asset('/img/website2.png'),
    url: '',
    tags: ['Node.js', 'Database', 'Frontend'],
    status: 'complete',
  },
  {
    titleEn: 'Internal Sales Management System',
    titleAr: 'نظام داخلي لإدارة المبيعات',
    descEn: 'Sales application with representative tracking and supervision system.',
    descAr: 'تطبيق للمبيعات بنظام تتبع وإشراف على المندوبين.',
    img: asset('/img/website3.png'),
    url: 'https://rays-client.onrender.com/',
    tags: ['Full-Stack', 'Tracking System', 'Dashboard'],
    status: 'live',
  },
];

export default function Portfolio() {
  const { lang } = useApp();

  return (
    <section id="portfolio" className="reveal py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="section-eyebrow mb-4">{lang === 'en' ? '02. Work' : '02. الأعمال'}</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
              {lang === 'en' ? 'Our Work' : 'أعمالنا'}
            </h2>
          </div>
          <p className="max-w-md leading-7 text-[var(--muted)]">
            {lang === 'en' ? 'Check out our latest projects.' : 'تحقق من أحدث مشاريعنا.'}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <SpotlightCard
              as="article"
              key={project.titleEn}
              className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] transition duration-300 hover:-translate-y-1 hover:border-[var(--primary)]/50"
            >
              {project.url ? (
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="block">
                  <ProjectCard project={project} lang={lang} />
                </a>
              ) : (
                <ProjectCard project={project} lang={lang} />
              )}
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, lang }: { project: Project; lang: 'en' | 'ar' }) {
  const [imageFailed, setImageFailed] = useState(false);
  const title = lang === 'en' ? project.titleEn : project.titleAr;
  const statusLabel = project.status === 'live'
    ? lang === 'en' ? 'Live' : 'منشور'
    : project.status === 'complete'
      ? lang === 'en' ? 'Completed' : 'مكتمل'
      : lang === 'en' ? 'In Progress' : 'قيد التنفيذ';
  const statusClass = project.status === 'progress'
    ? 'border-[var(--border)] bg-[var(--bg)]/85 text-[var(--muted)]'
    : project.status === 'complete'
      ? 'border-violet-400/25 bg-violet-950/80 text-violet-200'
      : 'border-emerald-400/20 bg-emerald-950/75 text-emerald-300';
  const imageClassName = project.titleEn === 'Sahratna App'
    ? 'h-full w-full object-cover object-center transition-transform duration-500'
    : 'h-full w-full object-contain object-center';
  const imageFrameClassName = project.titleEn === 'Sahratna App'
    ? 'relative aspect-[16/10] overflow-hidden bg-[var(--bg-subtle)]'
    : 'relative aspect-[16/10] overflow-hidden bg-[var(--bg-subtle)] p-2';

  return (
    <>
      <div className={imageFrameClassName}>
        {project.img && !imageFailed ? (
          <Image
            src={project.img}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={imageClassName}
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[var(--bg-subtle)]">
            <span className="rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-xs font-semibold text-[var(--muted)]">
              {lang === 'en' ? 'Project preview' : 'معاينة المشروع'}
            </span>
          </div>
        )}
        <span className={`absolute start-4 top-4 rounded-full border px-3 py-1.5 text-[10px] font-semibold ${statusClass}`}>
          {statusLabel}
        </span>
        {project.url && (
          <span className="absolute end-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white opacity-0 transition group-hover:opacity-100">
            <ArrowUpRight size={16} />
          </span>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
          {project.url && (
            <ArrowUpRight className="mt-1 shrink-0 text-[var(--muted)] transition group-hover:text-[var(--primary)]" size={16} />
          )}
        </div>
        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{lang === 'en' ? project.descEn : project.descAr}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-lg bg-[var(--bg-subtle)] px-2.5 py-1.5 text-[10px] font-medium text-[var(--muted)]">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
