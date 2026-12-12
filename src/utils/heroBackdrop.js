import { createTypewriter } from './typewriter.js';

export function initHeroBackdrop(root, { clock = window, page = document } = {}) {
  const photos = [...root.querySelectorAll('[data-hero-photo]')];
  const toggle = root.querySelector('[data-backdrop-toggle]');
  // A static Hero needs neither a motion control nor background timers.
  const slideshow = root.dataset.heroSlideshow === 'true';
  const copies = slideshow ? [...root.querySelectorAll('[data-hero-copy]')] : [];
  if (!toggle && !slideshow) {
    root.dataset.backdropMotion = 'paused';
    return () => {};
  }
  const reduced = clock.matchMedia('(prefers-reduced-motion: reduce)');
  const typingElement = root.querySelector('[data-hero-typing]');
  const writer = typingElement
    ? createTypewriter(
        typingElement,
        ['Today & Tomorrow', 'Beyond Words', 'At Your Pace'],
        clock,
      )
    : null;
  const cleanups = [];
  const chapterNames = ['SAFARI', 'KILIMANJARO', 'SERENGETI'];
  const chapterLabel = root.querySelector?.('[data-hero-chapter-label]');
  const counterNum = root.querySelector?.('[data-hero-counter-num]');
  const counterName = root.querySelector?.('[data-hero-counter-name]');
  const dots = root.querySelectorAll
    ? [...root.querySelectorAll('[data-hero-dot]')]
    : [];
  let active = 0;
  let paused = false;
  let visible = true;
  let focused = root.contains(page.activeElement) && page.activeElement !== toggle;
  let timer;

  const listen = (target, event, handler) => {
    target.addEventListener(event, handler);
    cleanups.push(() => target.removeEventListener(event, handler));
  };
  const ready = (photo) => photo.complete && photo.naturalWidth > 0;

  function syncChrome(index) {
    const num = String(index + 1).padStart(2, '0');
    const total = String(photos.length).padStart(2, '0');
    const label = chapterNames[index] || 'TANZANIA';
    if (chapterLabel) chapterLabel.textContent = `${num} · ${label}`;
    if (counterNum) counterNum.textContent = `${num} / ${total}`;
    if (counterName) counterName.textContent = label;
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
  }

  function show(index) {
    root.dataset.heroSlideStarted = 'true';
    photos.forEach((photo, i) => {
      photo.classList.toggle('is-leaving', i === active && i !== index);
      photo.classList.toggle('is-active', i === index);
      photo.setAttribute('aria-hidden', String(i !== index));
    });
    copies.forEach((copy) => {
      const current = Number(copy.dataset.heroCopy) === index;
      copy.classList.toggle('is-active', current);
      copy.setAttribute('aria-hidden', String(!current));
    });
    syncChrome(index);
    active = index;
  }
  function advance() {
    for (let step = 1; step < photos.length; step++) {
      const next = (active + step) % photos.length;
      if (ready(photos[next])) {
        show(next);
        return;
      }
    }
  }
  function sync() {
    clock.clearInterval(timer);
    const running = !paused && !reduced.matches && !page.hidden && visible && !focused;
    root.dataset.backdropMotion = running ? 'running' : 'paused';
    writer?.setEnabled(running);
    if (toggle) {
      toggle.hidden = reduced.matches || photos.length < 2;
      toggle.setAttribute('aria-pressed', String(paused));
      const label = paused ? 'Play hero animation' : 'Pause hero animation';
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
      toggle.querySelector('span').textContent = paused ? 'Play' : 'Pause';
    }
    if (running && photos.length > 1) timer = clock.setInterval(advance, 8000);
  }
  if (toggle)
    listen(toggle, 'click', () => {
      paused = !paused;
      sync();
    });
  listen(root, 'focusin', (event) => {
    focused = event.target !== toggle;
    sync();
  });
  listen(root, 'focusout', (event) => {
    focused = root.contains(event.relatedTarget) && event.relatedTarget !== toggle;
    sync();
  });
  listen(root, 'keydown', (event) => {
    if (event.key === 'Escape') {
      paused = true;
      sync();
    }
  });
  listen(page, 'visibilitychange', sync);
  listen(reduced, 'change', sync);
  // Do not slide to an unfinished image; recover if the first image fails.
  photos.forEach((photo, index) =>
    listen(photo, 'load', () => {
      if (!ready(photos[active])) show(index);
    }),
  );
  const observer = clock.IntersectionObserver
    ? new clock.IntersectionObserver(([entry]) => {
        const wasVisible = visible;
        visible = entry.isIntersecting;
        if (visible && !wasVisible && root.classList) {
          // Replay staggered entrance text animation when scrolling back up into Hero
          root.classList.remove('is-entered');
          if (typeof clock.requestAnimationFrame === 'function') {
            clock.requestAnimationFrame(() => root.classList.add('is-entered'));
          } else {
            root.classList.add('is-entered');
          }
        }
        sync();
      })
    : null;
  observer?.observe(root);

  // Allow clicking right-edge frosted-glass pill dots to jump directly to a slide
  dots.forEach((dot, index) => {
    if (typeof dot.addEventListener === 'function') {
      listen(dot, 'click', () => {
        if (ready(photos[index])) {
          show(index);
          sync();
        }
      });
    }
  });

  // Mbegu-style pinned scroll-driven chapter storytelling & continuous zoom
  if (
    typeof clock.addEventListener === 'function' &&
    typeof root.getBoundingClientRect === 'function' &&
    root.style
  ) {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      if (reduced.matches) {
        root.style.setProperty('--hero-scroll-y', '0');
        return;
      }
      const rect = root.getBoundingClientRect();
      const viewportH = clock.innerHeight || 720;
      const travel = Math.max(rect.height - viewportH, 1);
      const progress = Math.max(0, Math.min(1, -rect.top / travel));
      root.style.setProperty('--hero-scroll-y', progress.toFixed(4));

      // Scrub across chapters smoothly as user scrolls through the pinned stage
      if (photos.length > 1 && -rect.top > 12 && progress < 1) {
        const targetIndex = Math.min(
          photos.length - 1,
          Math.floor(progress * photos.length),
        );
        if (targetIndex !== active) {
          show(targetIndex);
        }
      }
    };
    const onScroll = () => {
      if (!rafId && typeof clock.requestAnimationFrame === 'function') {
        rafId = clock.requestAnimationFrame(updateScroll);
      } else if (!rafId) {
        updateScroll();
      }
    };
    clock.addEventListener('scroll', onScroll, { passive: true });
    cleanups.push(() => {
      clock.removeEventListener('scroll', onScroll);
      if (rafId && typeof clock.cancelAnimationFrame === 'function') {
        clock.cancelAnimationFrame(rafId);
      }
    });
    updateScroll();
  }

  syncChrome(active);
  sync();
  return () => {
    writer?.stop();
    clock.clearInterval(timer);
    observer?.disconnect();
    cleanups.forEach((cleanup) => cleanup());
    root.dataset.backdropMotion = 'paused';
  };
}
