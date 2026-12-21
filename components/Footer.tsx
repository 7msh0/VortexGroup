'use client';
import { useApp } from './Providers';

export default function Footer() {
  const { lang } = useApp();

  return (
    <footer className="relative z-10 border-t border-[var(--border)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-7 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
        <span className="font-semibold tracking-tight text-[var(--text)]">Vortex Group</span>
        <p>
          © 2026 Vortex Group.{' '}
          {lang === 'en'
            ? 'All rights reserved.'
            : 'جميع الحقوق محفوظة.'}
        </p>
      </div>
    </footer>
  );
}
