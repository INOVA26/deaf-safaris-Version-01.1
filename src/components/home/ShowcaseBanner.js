import pawWatermark from '../../assets/images/brand-icons/paw-watermark.png';
import culturePhoto from '../../assets/images/destinations/culture-1.jpg';
import kilimanjaroPhoto from '../../assets/images/destinations/kilimanjaro-1.jpg';
import elephantsPhoto from '../../assets/images/safari-elephants.jpg';
import giraffesPhoto from '../../assets/images/savannah-giraffes.jpg';
import sunsetPhoto from '../../assets/images/savannah-sunset.jpg';

const storyCards = [
  {
    featured: true,
    image: elephantsPhoto,
    icon: 'pets',
    tag: 'Big Five Wildlife',
    title: 'Simba & The Wild Giants',
    copy: 'Have you locked eyes with <strong>Simba</strong> in the golden grass or watched <strong>elephants</strong> cross just meters from your 4×4?',
    href: '#place-serengeti',
    cta: 'Explore Serengeti',
    alt: 'Wild African elephants walking close along a red Tanzania safari trail.',
  },
  {
    featured: true,
    image: kilimanjaroPhoto,
    icon: 'landscape',
    tag: '5,895m · Roof of Africa',
    title: 'Climb Mount Kilimanjaro',
    copy: 'Have you stood atop <strong>Africa’s highest peak</strong> — above the clouds where no other mountain rises higher?',
    href: '#place-kilimanjaro',
    cta: 'Explore Kilimanjaro',
    alt: 'Snow-capped Mount Kilimanjaro rising majestically above the clouds.',
  },
  {
    featured: false,
    image: giraffesPhoto,
    icon: 'photo_camera',
    tag: 'Nature & Photography',
    title: 'Walk With Giraffes',
    copy: 'Have you walked peacefully beside <strong>giraffes</strong> and captured unforgettable photos in untouched nature?',
    href: '#place-arusha',
    cta: 'Explore Arusha',
    alt: 'Giraffes strolling gracefully across the open Tanzanian savannah.',
  },
  {
    featured: false,
    image: culturePhoto,
    icon: 'diversity_3',
    tag: 'Tanzanian Heritage',
    title: 'Living Local Culture',
    copy: 'Have you shared smiles, stories, and timeless traditions with Tanzania’s vibrant <strong>local communities</strong>?',
    href: '#place-culture',
    cta: 'Explore Culture',
    alt: 'Warm cultural exchange and vibrant Tanzanian traditions.',
  },
  {
    featured: false,
    image: sunsetPhoto,
    icon: 'nights_stay',
    tag: 'Peaceful Retreats',
    title: 'Rest in Wild Sanctuary',
    copy: 'Have you rested in serene, hand-picked <strong>lodges &amp; natural springs</strong> beneath an endless African sky?',
    href: '#place-chemka',
    cta: 'Explore Sanctuaries',
    alt: 'Golden African sunset glowing behind acacia trees on a tranquil safari trail.',
  },
];

export function ShowcaseBanner() {
  return `<section id="safari-showcase" class="story-bento" aria-labelledby="showcase-heading">
    <img class="story-bento__paw story-bento__paw--tl" src="${pawWatermark}" alt="" loading="lazy" aria-hidden="true" />
    <img class="story-bento__paw story-bento__paw--br" src="${pawWatermark}" alt="" loading="lazy" aria-hidden="true" />
    <div class="story-bento__container">
      <header class="story-bento__head">
        <p class="story-bento__script">Imagine Yourself Here</p>
        <h2 id="showcase-heading">Have You Ever Experienced Tanzania Beyond Words?</h2>
        <p class="story-bento__intro">Feel the wild with your eyes — every lion’s gaze, every summit sunrise, every quiet walk in nature, shared effortlessly in your sign language.</p>
      </header>
      <div class="story-bento__grid" data-story-track>
        ${storyCards
          .map(
            (card, index) => `
          <a class="story-bento__card${card.featured ? ' story-bento__card--featured' : ''}" href="${card.href}" data-story-card="${index}">
            <img class="story-bento__photo" src="${card.image}" alt="${card.alt}" width="960" height="640" loading="lazy" decoding="async" />
            <div class="story-bento__shade" aria-hidden="true"></div>
            <span class="story-bento__chip">
              <span class="material-symbols-rounded" aria-hidden="true">${card.icon}</span>
              <span>${card.tag}</span>
            </span>
            <div class="story-bento__body">
              <h3>${card.title}</h3>
              <p>${card.copy}</p>
              <span class="story-bento__link">${card.cta} <span class="story-bento__arrow" aria-hidden="true">&rarr;</span></span>
            </div>
          </a>`,
          )
          .join('')}
      </div>
      <div class="story-bento__dots" role="tablist" aria-label="Swipe Tanzania story moments" data-story-dots>
        ${storyCards
          .map(
            (card, index) =>
              `<button class="story-bento__dot${index === 0 ? ' is-active' : ''}" type="button" role="tab" aria-selected="${index === 0}" aria-label="View ${card.title}" data-story-dot="${index}"></button>`,
          )
          .join('')}
      </div>
      <div class="story-bento__footer">
        <a class="story-bento__cta" href="#booking-request" data-track="book_now_click">Start Your Tanzania Story <span aria-hidden="true">&rarr;</span></a>
      </div>
    </div>
  </section>`;
}

export function initShowcaseBanner(root = document.querySelector('#safari-showcase')) {
  if (!root) return () => {};
  const track = root.querySelector('[data-story-track]');
  const cards = [...root.querySelectorAll('[data-story-card]')];
  const dots = [...root.querySelectorAll('[data-story-dot]')];
  if (!track || !cards.length || !dots.length) return () => {};

  let rafId = 0;

  function setActive(activeIndex) {
    dots.forEach((dot, i) => {
      const active = i === activeIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  }

  function syncFromScroll() {
    rafId = 0;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;
    cards.forEach((card, i) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(cardCenter - center);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = i;
      }
    });
    setActive(closestIndex);
  }

  function onScroll() {
    if (rafId) return;
    rafId = window.requestAnimationFrame(syncFromScroll);
  }

  function onDotClick(event) {
    const dot = event.target.closest('[data-story-dot]');
    if (!dot) return;
    const index = Number(dot.dataset.storyDot);
    const card = cards[index];
    if (!card) return;
    setActive(index);
    const targetLeft = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  }

  track.addEventListener('scroll', onScroll, { passive: true });
  root.addEventListener('click', onDotClick);

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    track.removeEventListener('scroll', onScroll);
    root.removeEventListener('click', onDotClick);
  };
}
