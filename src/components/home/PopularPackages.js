import serengetiPhoto from '../../assets/images/destinations/serengeti-1.jpg';
import ngorongoroPhoto from '../../assets/images/destinations/ngorongoro-1.jpg';
import kilimanjaroPhoto from '../../assets/images/destinations/kilimanjaro-1.jpg';
import tarangirePhoto from '../../assets/images/destinations/tarangire-1.jpg';
import chemkaPhoto from '../../assets/images/destinations/chemka-1.jpg';

const safariPackages = [
  {
    id: 'serengeti',
    badge: 'Private Safari',
    image: serengetiPhoto,
    alt: 'Wildlife and acacia trees across the golden plains of Serengeti National Park.',
    route: 'Arusha → Tarangire NP → Serengeti → Ngorongoro',
    title: '4-Day Serengeti & Ngorongoro Deaf-Led Safari',
    highlight: 'Big Five & Great Migration Plains',
    price: '$1,450',
    href: '#place-serengeti',
  },
  {
    id: 'kilimanjaro',
    badge: 'Summit Climb',
    image: kilimanjaroPhoto,
    alt: 'Snow-capped slopes of Mount Kilimanjaro rising above highland trails.',
    route: 'Moshi → Mandara → Horombo → Uhuru Peak',
    title: '6-Day Kilimanjaro Marangu Route Climb',
    highlight: 'Oxygen-Backed Sign Language Guided',
    price: '$1,850',
    href: '#place-kilimanjaro',
  },
  {
    id: 'ngorongoro',
    badge: 'Mid-Range',
    image: ngorongoroPhoto,
    alt: 'Panoramic wildlife view inside Tanzania’s Ngorongoro Crater.',
    route: 'Arusha → Tarangire NP → Ngorongoro Crater',
    title: '3-Day Tarangire & Ngorongoro Crater Escape',
    highlight: 'Elephants, Baobabs & Crater Wildlife',
    price: '$890',
    href: '#place-ngorongoro',
  },
  {
    id: 'tarangire',
    badge: 'Tailor-Made',
    image: tarangirePhoto,
    alt: 'Elephants walking beneath giant baobab trees in Tarangire National Park.',
    route: 'Arusha → Tarangire → Serengeti → Maasai Boma',
    title: '5-Day Northern Circuit Wildlife & Culture',
    highlight: 'Wildlife Tracking & Visual-First Culture',
    price: '$1,680',
    href: '#place-tarangire',
  },
  {
    id: 'chemka',
    badge: 'Day Trip',
    image: chemkaPhoto,
    alt: 'Crystal-clear turquoise water at Chemka Hot Springs near Arusha.',
    route: 'Arusha → Arusha NP → Chemka Hot Springs',
    title: '1-Day Arusha Park & Chemka Springs Retreat',
    highlight: 'Forest Giraffes & Thermal Springs',
    price: '$240',
    href: '#place-chemka',
  },
];

export function PopularPackages() {
  return `
    <section
      id="popular-packages"
      class="popular-packages"
      aria-labelledby="popular-packages-heading"
    >
      <div class="popular-packages__inner">
        <header class="popular-packages__header">
          <div class="popular-packages__titles">
            <p class="popular-packages__kicker">Popular Tanzania Safari Packages</p>
            <h2 id="popular-packages-heading">
              Discover Tanzania’s Untamed Beauty With Our Expertly Crafted Safari Experiences.
            </h2>
          </div>

          <div class="popular-packages__nav" aria-label="Safari package slider controls">
            <button
              type="button"
              class="popular-packages__arrow popular-packages__arrow--prev"
              data-packages-prev
              aria-label="Previous safari packages"
              disabled
            >
              <span class="material-symbols-rounded" aria-hidden="true">arrow_back</span>
            </button>
            <button
              type="button"
              class="popular-packages__arrow popular-packages__arrow--next"
              data-packages-next
              aria-label="Next safari packages"
            >
              <span class="material-symbols-rounded" aria-hidden="true">arrow_forward</span>
            </button>
          </div>
        </header>

        <div class="popular-packages__track" data-packages-track tabindex="0" aria-label="Popular Tanzania safari packages">
          ${safariPackages
            .map(
              (pkg) => `
            <article class="popular-package-card">
              <a class="popular-package-card__media" href="${pkg.href}" aria-label="${pkg.title}">
                <img
                  src="${pkg.image}"
                  alt="${pkg.alt}"
                  width="640"
                  height="400"
                  loading="lazy"
                  decoding="async"
                />
                <span class="popular-package-card__badge">${pkg.badge}</span>
              </a>

              <div class="popular-package-card__body">
                <p class="popular-package-card__route">
                  <span class="material-symbols-rounded" aria-hidden="true">location_on</span>
                  <span>${pkg.route}</span>
                </p>

                <h3 class="popular-package-card__title">
                  <a href="${pkg.href}">${pkg.title}</a>
                </h3>

                <p class="popular-package-card__quote">
                  <span class="material-symbols-rounded" aria-hidden="true">format_quote</span>
                  <span>${pkg.highlight}</span>
                </p>

                <div class="popular-package-card__footer">
                  <p class="popular-package-card__price">
                    <span>Starting From</span>
                    <strong>${pkg.price}</strong>
                  </p>
                  <a class="popular-package-card__link" href="${pkg.href}">
                    <span>View Details</span>
                    <span class="material-symbols-rounded" aria-hidden="true">arrow_forward</span>
                  </a>
                </div>
              </div>
            </article>
          `,
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

export function initPopularPackages() {
  const track = document.querySelector('[data-packages-track]');
  const prevBtn = document.querySelector('[data-packages-prev]');
  const nextBtn = document.querySelector('[data-packages-next]');
  if (!track || !prevBtn || !nextBtn) return () => {};

  const getStep = () => {
    const firstCard = track.querySelector('.popular-package-card');
    if (!firstCard) return 360;
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.columnGap || style.gap || '24') || 24;
    return firstCard.getBoundingClientRect().width + gap;
  };

  const syncButtons = () => {
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth - 4);
    prevBtn.disabled = track.scrollLeft <= 4;
    nextBtn.disabled = track.scrollLeft >= maxScroll;
  };

  const onPrev = () => {
    track.scrollBy({ left: -getStep(), behavior: 'smooth' });
  };

  const onNext = () => {
    track.scrollBy({ left: getStep(), behavior: 'smooth' });
  };

  prevBtn.addEventListener('click', onPrev);
  nextBtn.addEventListener('click', onNext);
  track.addEventListener('scroll', syncButtons, { passive: true });
  window.addEventListener('resize', syncButtons, { passive: true });
  syncButtons();

  return () => {
    prevBtn.removeEventListener('click', onPrev);
    nextBtn.removeEventListener('click', onNext);
    track.removeEventListener('scroll', syncButtons);
    window.removeEventListener('resize', syncButtons);
  };
}
