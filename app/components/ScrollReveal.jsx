'use client';
import { useEffect } from 'react';

export default function ScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || !window.IntersectionObserver ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('reveal-enter');
        observer.unobserve(target);
      }
    });

    document.querySelectorAll('.reveal, .stagger > *').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
