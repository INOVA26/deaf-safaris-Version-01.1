import { destinations } from '../../data/destinations.js';
import { places } from '../legacy/Places.js';
import { escapeHtml as e } from '../../utils/escapeHtml.js';
import { destinationExperiences } from '../../data/destinationExperiences.js';
import {
  DestinationItinerary,
  DestinationInclusions,
  DestinationStay,
} from '../shared/DestinationTripSections.js';

export const detailPlaces = [
  ...new Map([...destinations, ...places].map((place) => [place.id, place])).values(),
];

function photoGallery(place) {
  if (!place.photos?.length)
    return '<p class="destination-page__notice">A photograph of this specific place is awaiting confirmation. The page banner is illustrative of Tanzania.</p>';
  return `<div class="destination-page__photos" aria-label="${e(place.name)} photographs">${place.photos
    .slice(0, 3)
    .map(
      (photo) =>
        `<figure><img src="${e(photo.src)}" alt="${e(photo.alt)}" width="900" height="600" loading="lazy" decoding="async" ${photo.position ? `style="object-position: ${e(photo.position)}"` : ''} /><figcaption>${e(photo.alt)}${photo.source ? ` <a href="${e(photo.source)}">Photo source ↗</a>` : ''}</figcaption></figure>`,
    )
    .join('')}</div>`;
}

export function DestinationPages() {
  return detailPlaces
    .map((place) => {
      const guide = destinationExperiences[place.id];
      const prefix = `place-${place.id}`;
      const price =
        place.id === 'kilimanjaro'
          ? '$1,850 / per person'
          : place.priceLabel
            ? `${place.priceLabel}${place.priceUnit ? ` / ${place.priceUnit}` : ''}`
            : 'Request a personal proposal';
      const duration =
        guide.facts.find(([label]) => /duration/i.test(label))?.[1] ||
        'A visit shaped around you';
      return `<section class="destination-page destination-tour" id="${e(prefix)}" aria-labelledby="${e(prefix)}-heading" hidden>
      <div class="destination-tour__booking-wrap container">
        <div class="destination-tour__booking">
          <div class="destination-tour__booking-row"><div><span class="destination-tour__duration">${e(duration)}</span><span class="destination-page__price">${e(price)}</span><small>Current listing · final quote to be confirmed</small></div><a class="button button--dark" href="#enquiries" data-place-brief="${e(place.name)}">Ask about this trip <span aria-hidden="true">→</span></a></div>
          <nav class="destination-page__chapters" aria-label="${e(place.name)} page sections">${[
            ['overview', 'Overview'],
            ['itinerary', 'Itinerary'],
            ['inclusions', 'Inclusions'],
            ['stay', 'Where to stay'],
            ['planning', 'Plan your visit'],
          ]
            .map(
              ([id, label], index) =>
                `<button type="button" data-destination-jump="${e(prefix)}-${id}" aria-controls="${e(prefix)}-${id}" ${index === 0 ? 'aria-current="location"' : ''}>${label}</button>`,
            )
            .join('')}</nav>
        </div>
      </div>
      <section class="destination-tour__overview destination-page__chapter" id="${e(prefix)}-overview" tabindex="-1" aria-labelledby="${e(prefix)}-heading">
        <div class="container">
          <div class="destination-page__topline"><a class="text-link" href="#traveller-destinations"><span aria-hidden="true">←</span> All destinations</a><span>${e(guide.category)}</span></div>
          <div class="destination-tour__overview-grid">
            <div class="destination-page__intro-copy"><p class="reference-eyebrow">Discover Tanzania</p><h2 id="${e(prefix)}-heading">${e(place.name)}</h2><p class="destination-tour__tagline">${e(guide.title)}</p>
              <dl class="destination-tour__facts">${guide.facts.map(([label, value]) => `<div><dt>${e(label)}</dt><dd>${e(value)}</dd></div>`).join('')}</dl>
              <p class="destination-page__lead">${e(guide.intro)}</p><p>${e(guide.story)}</p>
              ${guide.source ? `<a class="destination-page__source" href="${e(guide.source.url)}">${e(guide.source.label)} <span aria-hidden="true">↗</span></a>` : ''}
              <ul class="destination-page__highlights" aria-label="Visit highlights">${place.highlights.map(([, label]) => `<li>${e(label)}</li>`).join('')}</ul>
            </div>
            <div class="destination-tour__gallery">${photoGallery(place)}<a class="text-link" href="#photo-gallery">Explore Tanzania photographs <span aria-hidden="true">↗</span></a></div>
          </div>
          <div class="destination-tour__highlights"><p class="reference-eyebrow">A closer look</p><h2>What makes this visit special</h2><div class="destination-page__features">${guide.features.map(([title, copy], index) => `<article class="destination-page__feature"><span aria-hidden="true">0${index + 1}</span><div><h3>${e(title)}</h3><p>${e(copy)}</p></div></article>`).join('')}</div></div>
        </div>
      </section>
      ${DestinationItinerary(guide, prefix)}
      ${DestinationInclusions(prefix)}
      ${DestinationStay(place, guide, prefix)}
      <section class="destination-tour__band destination-page__chapter" id="${e(prefix)}-planning" tabindex="-1" aria-labelledby="${e(prefix)}-planning-heading"><div class="container"><p class="reference-eyebrow">Make it your journey</p><h2 id="${e(prefix)}-planning-heading">Plan your visit</h2>
        <div class="destination-tour__planning-grid"><div><ul class="destination-page__checklist">${guide.practical.map((item) => `<li>${e(item)}</li>`).join('')}</ul><div class="destination-page__communication"><h3>Communication is part of the experience</h3><p>Tell us your preferred sign language, written communication needs and how you like to receive explanations. Discuss visual briefings, group check-ins and time for questions. Specific support and availability are agreed before travel.</p></div></div>
        <aside class="destination-tour__invitation"><p class="reference-eyebrow">Your pace. Your perspective.</p><h3>Let’s shape your visit.</h3><p>Start with your dates, group and interests. Final availability, inclusions and arrangements are confirmed in your proposal.</p><a class="button button--dark" href="#enquiries" data-place-brief="${e(place.name)}">Plan this visit <span aria-hidden="true">→</span></a></aside></div>
        <div class="destination-tour__questions"><h2>Your questions, explored</h2><div class="destination-page__faqs">${guide.faqs.map(([question, answer]) => `<details><summary>${e(question)}</summary><p>${e(answer)}</p></details>`).join('')}</div></div>
      </div></section>
      <section class="destination-tour__band destination-tour__band--soft destination-page__related" aria-labelledby="${e(prefix)}-related-heading"><div class="container"><p class="reference-eyebrow">Keep exploring</p><h2 id="${e(prefix)}-related-heading">More inspiration for your journey</h2><div class="destination-page__related-grid">${guide.related
        .map((id) => {
          const related = detailPlaces.find((item) => item.id === id);
          return `<a href="#place-${e(id)}">${related.photos?.[0] ? `<img src="${e(related.photos[0].src)}" alt="${e(related.photos[0].alt)}" width="640" height="420" loading="lazy" decoding="async" />` : ''}<span><strong>${e(related.name)}</strong><span>${e(destinationExperiences[id].category)} <span aria-hidden="true">→</span></span></span></a>`;
        })
        .join(
          '',
        )}</div><div class="destination-tour__reviews"><h2>Stories from fellow travellers</h2><a class="text-link" href="#reviews">View traveller reviews <span aria-hidden="true">→</span></a></div></div></section>
    </section>`;
    })
    .join('');
}

export function initDestinationPages(root = document.querySelector('#main-content')) {
  if (!root) return () => {};
  let frame = 0;
  const setCurrent = (page, id) => {
    for (const button of page.querySelectorAll('[data-destination-jump]')) {
      if (button.dataset.destinationJump === id)
        button.setAttribute('aria-current', 'location');
      else button.removeAttribute('aria-current');
    }
  };
  const update = () => {
    frame = 0;
    const page = root.querySelector('.destination-tour:not([hidden])');
    if (!page) return;
    const booking = page.querySelector('.destination-tour__booking-wrap');
    const stickyTop = parseFloat(window.getComputedStyle(booking).top);
    booking.classList.toggle(
      'is-stuck',
      page.getBoundingClientRect().top < stickyTop &&
        !booking
          .querySelector('.destination-tour__booking-row')
          .contains(document.activeElement),
    );
    page.style.setProperty(
      '--destination-tour-nav-height',
      `${booking.offsetHeight}px`,
    );
    const marker = booking.getBoundingClientRect().bottom + 40;
    const chapters = [...page.querySelectorAll('.destination-page__chapter')];
    const current =
      chapters
        .filter((section) => section.getBoundingClientRect().top <= marker)
        .at(-1) || chapters[0];
    setCurrent(page, current.id);
  };
  const schedule = () => {
    if (!frame) frame = window.requestAnimationFrame(update);
  };
  const jump = (event) => {
    const button = event.target.closest('[data-destination-jump]');
    if (!button) return;
    const page = button.closest('.destination-page');
    const target = page?.querySelector(`#${button.dataset.destinationJump}`);
    if (!target) return;
    setCurrent(page, target.id);
    const booking = page.querySelector('.destination-tour__booking-wrap');
    booking.classList.toggle('is-stuck', target.id !== `${page.id}-overview`);
    const stickyTop = parseFloat(window.getComputedStyle(booking).top);
    page.style.setProperty(
      '--destination-tour-nav-height',
      `${booking.offsetHeight}px`,
    );
    target.focus({ preventScroll: true });
    window.scrollTo({
      top:
        target.getBoundingClientRect().top +
        window.scrollY -
        stickyTop -
        booking.offsetHeight -
        16,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  };
  root.addEventListener('click', jump);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('hashchange', schedule);
  schedule();
  return () => {
    root.removeEventListener('click', jump);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    window.removeEventListener('hashchange', schedule);
    window.cancelAnimationFrame(frame);
  };
}
