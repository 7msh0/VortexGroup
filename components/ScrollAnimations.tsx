'use client';
import { useEffect } from 'react';

export default function ScrollAnimations() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('.reveal, .reveal article, .reveal [data-scroll-item]');
    let itemIndex = 0;
    targets.forEach((target) => {
      target.classList.add('reveal-pending');
      if (!target.matches('.reveal')) {
        target.style.setProperty('--reveal-delay', `${(itemIndex % 3) * 90}ms`);
        itemIndex += 1;
      }
    });
    if (!('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    targets.forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
    };
  }, []);
  return null;
}
