import { destinations } from '../../data/destinations.js';
import { TourCard } from '../shared/TourCard.js';

const categories = {
  kilimanjaro: 'Mountain',
  serengeti: 'National parks',
  ngorongoro: 'Crater',
  tarangire: 'National parks',
  arusha: 'National parks',
  chemka: 'Hot springs',
  culture: 'Culture',
};

const shortNames = {
  kilimanjaro: 'Kilimanjaro',
  serengeti: 'Serengeti',
  ngorongoro: 'Ngorongoro',
  tarangire: 'Tarangire',
  arusha: 'Arusha NP',
  chemka: 'Chemka',
  culture: 'Culture',
};

const filters = ['All places', ...new Set(Object.values(categories))];

export function DestinationListings() {
  return `<section class="explore-places section-space" id="traveller-destinations" aria-labelledby="destination-listings-heading">
    <div class="dest-showcase">
      <header class="dest-showcase__head">
        <p class="dest-showcase__script">Taking you to the places you want to see</p>
        <h2 class="dest-showcase__title">The <strong>best safari destinations</strong> in Tanzania</h2>
      </header>

      <div class="dest-showcase__viewport">
        <button
          type="button"
          class="dest-showcase__arrow dest-showcase__arrow--prev"
          data-dest-prev
          aria-label="Previous Tanzania destinations"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
        </button>

        <div class="dest-showcase__strip" data-dest-strip tabindex="0" aria-label="Tanzania safari destinations">
          ${destinations
            .map((place) => {
              const photo = place.photos?.[0];
              const label = shortNames[place.id] || place.name;
              return `
                <a class="dest-showcase__panel" href="#place-${place.id}">
                  ${
                    photo
                      ? `<img src="${photo.src}" alt="${photo.alt}" width="520" height="720" loading="lazy" decoding="async" />`
                      : ''
                  }
                  <span class="dest-showcase__scrim" aria-hidden="true"></span>
                  <span class="dest-showcase__label">${label}</span>
                </a>
              `;
            })
            .join('')}
        </div>

        <button
          type="button"
          class="dest-showcase__arrow dest-showcase__arrow--next"
          data-dest-next
          aria-label="Next Tanzania destinations"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>
    </div>

    <div class="container dest-listings-wrap">
      <header class="explore-places__heading">
        <div>
          <p class="reference-eyebrow">Explore your possibilities</p>
          <h2 id="destination-listings-heading">All Tours &amp; Destinations</h2>
          <p>Compare mountain journeys, wildlife destinations, natural springs and arts experiences. Open a destination to explore its photographs, highlights and practical planning notes, then collect the ideas that suit your group.</p>
        </div>
        <a class="button button--outline" href="#home">
          Back to home
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
        </a>
      </header>
      <div class="explore-places__filters" role="group" aria-label="Filter destinations">${filters.map((filter, i) => `<button type="button" data-place-filter="${filter}" aria-pressed="${i === 0}" aria-controls="destination-listings-track">${filter}</button>`).join('')}</div>
      <p class="explore-places__count" data-place-count role="status"></p>
      <div class="reference-trip-grid reference-trip-grid--listing" id="destination-listings-track">
        ${destinations
          .map((place, i) =>
            TourCard(place, {
              category: categories[place.id],
              hidden: i > 5,
            }),
          )
          .join('')}
      </div>
      <div class="explore-places__more"><button class="button button--outline" type="button" data-places-more aria-expanded="false" aria-controls="destination-listings-track">Show all places</button></div>
    </div>
  </section>`;
}

export function initDestinationListings(
  root = document.querySelector('#traveller-destinations'),
  onChoose,
) {
  const cards = [...root.querySelectorAll('[data-listing-destination]')];
  const buttons = [...root.querySelectorAll('[data-place-filter]')];
  const more = root.querySelector('[data-places-more]');
  const status = root.querySelector('[data-place-count]');
  const strip = root.querySelector('[data-dest-strip]');
  const prevBtn = root.querySelector('[data-dest-prev]');
  const nextBtn = root.querySelector('[data-dest-next]');
  const hasStripControls =
    typeof strip?.scrollBy === 'function' &&
    typeof prevBtn?.addEventListener === 'function' &&
    typeof nextBtn?.addEventListener === 'function';

  let filter = 'All places';
  let expanded = false;
  function render() {
    const matching = cards.filter(
      (card) => filter === 'All places' || card.dataset.placeCategory === filter,
    );
    cards.forEach((card) => {
      card.hidden =
        !matching.includes(card) || (!expanded && matching.indexOf(card) >= 6);
    });
    buttons.forEach((button) =>
      button.setAttribute(
        'aria-pressed',
        String(button.dataset.placeFilter === filter),
      ),
    );
    more.hidden = matching.length <= 6;
    more.setAttribute('aria-expanded', String(expanded));
    more.textContent = expanded ? 'Show fewer places' : 'Show all places';
    status.textContent = `${Math.min(matching.length, expanded ? matching.length : 6)} of ${matching.length} places`;
  }

  const onPrev = () => {
    strip.scrollBy({ left: -340, behavior: 'smooth' });
  };
  const onNext = () => {
    strip.scrollBy({ left: 340, behavior: 'smooth' });
  };
  if (hasStripControls) {
    prevBtn.addEventListener('click', onPrev);
    nextBtn.addEventListener('click', onNext);
  }

  function click(event) {
    const filterButton = event.target.closest('[data-place-filter]');
    if (filterButton) {
      filter = filterButton.dataset.placeFilter;
      expanded = false;
      render();
      return;
    }
    if (event.target.closest('[data-places-more]')) {
      expanded = !expanded;
      render();
      return;
    }
    const link = event.target.closest('[data-listing-link]');
    if (
      !link ||
      !onChoose ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    onChoose(link.dataset.listingLink);
  }
  render();
  root.addEventListener('click', click);
  return () => {
    root.removeEventListener('click', click);
    if (hasStripControls) {
      prevBtn.removeEventListener('click', onPrev);
      nextBtn.removeEventListener('click', onNext);
    }
  };
}
