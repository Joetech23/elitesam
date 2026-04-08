import { useEffect, useRef } from 'react';

export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    const children = element.querySelectorAll(
      '.section-reveal, .section-reveal-left, .section-reveal-right'
    );

    children.forEach((child) => observer.observe(child));

    if (
      element.classList.contains('section-reveal') ||
      element.classList.contains('section-reveal-left') ||
      element.classList.contains('section-reveal-right')
    ) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  return ref;
}
