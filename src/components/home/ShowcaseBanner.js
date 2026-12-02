import kilimanjaroPhoto from '../../assets/images/destinations/kilimanjaro-1.jpg';
import ngorongoroPhoto from '../../assets/images/destinations/ngorongoro-1.jpg';
import serengetiPhoto from '../../assets/images/destinations/serengeti-2.jpg';
import teamPhoto from '../../assets/images/team-group.jpeg';

const slides = [
  {
    image: serengetiPhoto,
    place: 'Serengeti',
    kicker: 'Golden Plains',
    alt: 'An acacia tree across the golden Serengeti plains.',
    title: 'We Also Offer Custom Tanzania Safaris',
    copy: 'Explore Serengeti, Ngorongoro, and Tarangire with Deaf-inclusive guides, clear visual briefings, and a pace built around you.',
  },
  {
    image: kilimanjaroPhoto,
    place: 'Kilimanjaro',
    kicker: 'Above the Clouds',
    alt: 'Snow-capped Mount Kilimanjaro rising above the clouds.',
    title: 'Climb Kilimanjaro With Sign Support',
    copy: 'Prepare for Uhuru Peak with experienced mountain guides, thoughtful acclimatization pacing, and sign-language communication.',
  },
  {
    image: ngorongoroPhoto,
    place: 'Ngorongoro',
    kicker: 'Crater Wildlife',
    alt: 'An elephant beside safari vehicles in Ngorongoro Crater.',
    title: 'Ngorongoro & Northern Circuit Wildlife',
    copy: 'Witness elephants, lions, and crater landscapes up close with front-row visual positioning and relaxed viewing stops.',
  },
  {
    image: teamPhoto,
    place: 'Our Team',
    kicker: 'Deaf-Led Hospitality',
    alt: 'The Deaf Safaris team together at Kilimanjaro summit.',
    title: 'Guided by a Deaf-Inclusive Local Team',
    copy: 'Travel alongside people who understand Deaf culture and communicate naturally in ASL, BSL, TSL, or International Sign.',
  },
];

export function ShowcaseBanner() {
  return `<section id="safari-showcase" class="showcase-banner" aria-labelledby="showcase-heading">
    <div class="showcase-banner__stage">
      ${slides
        .map(
          (slide, index) =>
            `<img class="showcase-banner__photo${index === 0 ? ' is-active' : ''}" src="${slide.image}" alt="${slide.alt}" width="1280" height="720" loading="lazy" data-showcase-photo="${index}" />`,
        )
        .join('')}
      <div class="showcase-banner__shade" aria-hidden="true"></div>
      <div class="showcase-banner__content" aria-live="polite" aria-atomic="true">
        <p class="showcase-banner__script" data-showcase-kicker>${slides[0].kicker}</p>
        <h2 id="showcase-heading">${slides[0].title}</h2>
        <p data-showcase-copy>${slides[0].copy}</p>
        <a class="showcase-banner__cta" href="#booking-request" data-track="book_now_click">Book Your Safari</a>
      </div>
    </div>
    <div class="showcase-banner__thumbs" role="group" aria-label="Choose a safari highlight">
      ${slides
        .map(
          (
            slide,
            index,
          ) => `<button class="showcase-banner__thumb${index === 0 ? ' is-active' : ''}" type="button" data-showcase-thumb="${index}" aria-label="${slide.place}: ${slide.title}" aria-pressed="${index === 0}">
            <img src="${slide.image}" alt="" width="320" height="180" loading="lazy" />
            <span class="showcase-banner__thumb-label">${slide.place}</span>
          </button>`,
        )
        .join('')}
    </div>
  </section>`;
}

export function initShowcaseBanner(root = document.querySelector('#safari-showcase')) {
  if (!root) return () => {};
  const photos = [...root.querySelectorAll('[data-showcase-photo]')];
  const thumbs = [...root.querySelectorAll('[data-showcase-thumb]')];
  const kicker = root.querySelector('[data-showcase-kicker]');
  const heading = root.querySelector('#showcase-heading');
  const copy = root.querySelector('[data-showcase-copy]');

  function select(index) {
    const slide = slides[index];
    if (!slide) return;
    photos.forEach((el, i) => el.classList.toggle('is-active', i === index));
    thumbs.forEach((btn, i) => {
      btn.classList.toggle('is-active', i === index);
      btn.setAttribute('aria-pressed', String(i === index));
    });
    if (kicker) kicker.textContent = slide.kicker;
    heading.textContent = slide.title;
    copy.textContent = slide.copy;
  }

  function onClick(event) {
    const btn = event.target.closest('[data-showcase-thumb]');
    if (!btn) return;
    select(Number(btn.dataset.showcaseThumb));
  }

  root.addEventListener('click', onClick);
  return () => root.removeEventListener('click', onClick);
}
