import kilimanjaroPhoto from '../../assets/images/destinations/kilimanjaro-1.jpg';
import ngorongoroPhoto from '../../assets/images/destinations/ngorongoro-1.jpg';
import serengetiPhoto from '../../assets/images/destinations/serengeti-2.jpg';
import teamPhoto from '../../assets/images/team-group.jpeg';

const slides = [
  {
    index: '01',
    image: serengetiPhoto,
    place: 'Serengeti',
    teaser: 'Endless Golden Plains',
    badge: 'Northern Circuit · Tanzania',
    kicker: 'Golden Plains',
    alt: 'An acacia tree across the golden Serengeti plains.',
    title: 'Custom Tanzania Wildlife Safaris',
    copy: 'Explore Serengeti, Ngorongoro, and Tarangire in a private 4×4 with Deaf-inclusive guides, clear visual briefings, and an unhurried pace built around you.',
    tags: ['Private 4×4 Cruiser', 'Visual Wildlife Briefings'],
    exploreHref: '#place-serengeti',
    exploreLabel: 'Explore Serengeti',
  },
  {
    index: '02',
    image: kilimanjaroPhoto,
    place: 'Kilimanjaro',
    teaser: 'Roof of Africa · 5,895m',
    badge: 'WFR Guides · Oxygen Included',
    kicker: 'Above the Clouds',
    alt: 'Snow-capped Mount Kilimanjaro rising above the clouds.',
    title: 'Climb Kilimanjaro With Sign Support',
    copy: 'Reach Uhuru Peak with WFR-certified mountain guides, oxygen on every climb, thoughtful acclimatization pacing, and direct sign-language communication.',
    tags: ['WFR-Certified Crew', 'Tailored Acclimatization'],
    exploreHref: '#place-kilimanjaro',
    exploreLabel: 'Explore Kilimanjaro',
  },
  {
    index: '03',
    image: ngorongoroPhoto,
    place: 'Ngorongoro',
    teaser: 'Big Five Crater Rim',
    badge: 'UNESCO World Heritage',
    kicker: 'Crater Wildlife',
    alt: 'An elephant beside safari vehicles in Ngorongoro Crater.',
    title: 'Ngorongoro & Northern Circuit Wildlife',
    copy: 'Witness elephants, lions, and dramatic crater landscapes up close with front-row visual positioning and relaxed photography stops.',
    tags: ['Front-Row Sightlines', 'Relaxed Photo Stops'],
    exploreHref: '#place-ngorongoro',
    exploreLabel: 'Explore Ngorongoro',
  },
  {
    index: '04',
    image: teamPhoto,
    place: 'Our Team',
    teaser: 'ASL · BSL · TSL · Intl.',
    badge: 'Arusha · Deaf-Led Hospitality',
    kicker: 'Deaf-Led Hospitality',
    alt: 'The Deaf Safaris team together at Kilimanjaro summit.',
    title: 'Guided by a Deaf-Inclusive Local Team',
    copy: 'Travel alongside people who understand Deaf culture and communicate naturally in ASL, BSL, TSL, or International Sign from arrival to farewell.',
    tags: ['Deaf & Signing Guides', 'Barrier-Free Care'],
    exploreHref: '#guides',
    exploreLabel: 'Meet Our Team',
  },
];

function renderTags(tags) {
  return tags
    .map(
      (tag) =>
        `<span class="showcase-banner__tag"><span class="material-symbols-rounded" aria-hidden="true">check_circle</span>${tag}</span>`,
    )
    .join('');
}

export function ShowcaseBanner() {
  const initial = slides[0];
  return `<section id="safari-showcase" class="showcase-banner" aria-labelledby="showcase-heading">
    <div class="showcase-banner__frame">
      <div class="showcase-banner__stage">
        ${slides
          .map(
            (slide, index) =>
              `<img class="showcase-banner__photo${index === 0 ? ' is-active' : ''}" src="${slide.image}" alt="${slide.alt}" width="1280" height="720" loading="lazy" data-showcase-photo="${index}" />`,
          )
          .join('')}
        <div class="showcase-banner__shade" aria-hidden="true"></div>
        <div class="showcase-banner__top-pill">
          <span class="material-symbols-rounded" aria-hidden="true">location_on</span>
          <span data-showcase-badge>${initial.badge}</span>
        </div>
        <div class="showcase-banner__content" aria-live="polite" aria-atomic="true">
          <p class="showcase-banner__script" data-showcase-kicker>${initial.kicker}</p>
          <h2 id="showcase-heading">${initial.title}</h2>
          <p class="showcase-banner__copy" data-showcase-copy>${initial.copy}</p>
          <div class="showcase-banner__tags" data-showcase-tags>${renderTags(initial.tags)}</div>
          <div class="showcase-banner__actions">
            <a class="showcase-banner__cta" href="#booking-request" data-track="book_now_click">Plan This Experience <span aria-hidden="true">&rarr;</span></a>
            <a class="showcase-banner__secondary" href="${initial.exploreHref}" data-showcase-explore>${initial.exploreLabel}</a>
          </div>
        </div>
      </div>
      <aside class="showcase-banner__rail" aria-label="Choose a safari highlight">
        <div class="showcase-banner__rail-head">
          <span class="showcase-banner__rail-eyebrow">Signature Experiences</span>
          <span class="showcase-banner__rail-count" data-showcase-counter>01 / 04</span>
        </div>
        <div class="showcase-banner__thumbs" role="group" aria-label="Safari experience slides">
          ${slides
            .map(
              (
                slide,
                index,
              ) => `<button class="showcase-banner__thumb${index === 0 ? ' is-active' : ''}" type="button" data-showcase-thumb="${index}" aria-label="${slide.place}: ${slide.title}" aria-pressed="${index === 0}">
                <span class="showcase-banner__thumb-media">
                  <img src="${slide.image}" alt="" width="160" height="120" loading="lazy" />
                </span>
                <span class="showcase-banner__thumb-meta">
                  <span class="showcase-banner__thumb-num">${slide.index}</span>
                  <strong class="showcase-banner__thumb-title">${slide.place}</strong>
                  <span class="showcase-banner__thumb-teaser">${slide.teaser}</span>
                </span>
              </button>`,
            )
            .join('')}
        </div>
      </aside>
    </div>
  </section>`;
}

export function initShowcaseBanner(root = document.querySelector('#safari-showcase')) {
  if (!root) return () => {};
  const photos = [...root.querySelectorAll('[data-showcase-photo]')];
  const thumbs = [...root.querySelectorAll('[data-showcase-thumb]')];
  const badge = root.querySelector('[data-showcase-badge]');
  const kicker = root.querySelector('[data-showcase-kicker]');
  const heading = root.querySelector('#showcase-heading');
  const copy = root.querySelector('[data-showcase-copy]');
  const tags = root.querySelector('[data-showcase-tags]');
  const explore = root.querySelector('[data-showcase-explore]');
  const counter = root.querySelector('[data-showcase-counter]');
  let current = 0;
  let timerId = null;

  function select(index) {
    const slide = slides[index];
    if (!slide) return;
    current = index;
    photos.forEach((el, i) => el.classList.toggle('is-active', i === index));
    thumbs.forEach((btn, i) => {
      btn.classList.toggle('is-active', i === index);
      btn.setAttribute('aria-pressed', String(i === index));
    });
    if (badge) badge.textContent = slide.badge;
    if (kicker) kicker.textContent = slide.kicker;
    if (heading) heading.textContent = slide.title;
    if (copy) copy.textContent = slide.copy;
    if (tags) tags.innerHTML = renderTags(slide.tags);
    if (explore) {
      explore.setAttribute('href', slide.exploreHref);
      explore.textContent = slide.exploreLabel;
    }
    if (counter) counter.textContent = `${slide.index} / 0${slides.length}`;
  }

  function stopAuto() {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function startAuto() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    stopAuto();
    timerId = window.setInterval(() => {
      select((current + 1) % slides.length);
    }, 6500);
  }

  function onClick(event) {
    const btn = event.target.closest('[data-showcase-thumb]');
    if (!btn) return;
    stopAuto();
    select(Number(btn.dataset.showcaseThumb));
  }

  root.addEventListener('click', onClick);
  root.addEventListener('mouseenter', stopAuto);
  root.addEventListener('mouseleave', startAuto);
  startAuto();

  return () => {
    stopAuto();
    root.removeEventListener('click', onClick);
    root.removeEventListener('mouseenter', stopAuto);
    root.removeEventListener('mouseleave', startAuto);
  };
}
