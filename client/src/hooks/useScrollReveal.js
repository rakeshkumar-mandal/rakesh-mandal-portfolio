import { useEffect } from 'react';

export const useScrollReveal = () => {
  useEffect(() => {
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            intersectionObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -20px 0px',
      }
    );

    const observeElement = (el) => {
      if (!el.classList.contains('revealed')) {
        intersectionObserver.observe(el);
      }
    };

    // Observe all existing .reveal elements on mount
    document.querySelectorAll('.reveal').forEach(observeElement);

    // Watch for newly mounted or re-rendered .reveal elements (e.g. API data, HMR)
    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.classList.contains('reveal')) {
            observeElement(node);
          }
          node.querySelectorAll('.reveal').forEach(observeElement);
        });
      });
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      intersectionObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, []);
};
