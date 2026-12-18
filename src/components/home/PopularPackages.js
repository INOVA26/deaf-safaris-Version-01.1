import serengetiPhoto from '../../assets/images/destinations/serengeti-1.jpg';
import kilimanjaro1Photo from '../../assets/images/destinations/kilimanjaro-1.jpg';
import ngorongoroPhoto from '../../assets/images/destinations/ngorongoro-1.jpg';
import kilimanjaro2Photo from '../../assets/images/destinations/kilimanjaro-2.jpg';
import kilimanjaro3Photo from '../../assets/images/destinations/kilimanjaro-3.jpg';
import kilimanjaroMainPhoto from '../../assets/images/kilimanjaro.jpg';
import arushaPhoto from '../../assets/images/destinations/arusha-1.jpg';

const packages = [
  {
    id: 'safari-5d',
    category: 'safari',
    featured: true,
    badge: '5 Days · 4 Nights',
    image: serengetiPhoto,
    alt: 'Golden plains and distant mountains in Serengeti National Park at dusk.',
    route: 'Arusha · Tarangire · Serengeti · Ngorongoro',
    title: '5-Day / 4-Night Tanzania Safari',
    tiers: [
      { label: '1 Guest', rate: '$2,300' },
      { label: '4 Guests', rate: '$1,650/pp' },
      { label: '6 Guests', rate: '$1,550/pp' },
    ],
    priceLabel: 'From',
    price: '$1,550',
    unit: '/ person',
    href: '#booking-request',
  },
  {
    id: 'kili-machame',
    category: 'mountain',
    featured: true,
    badge: '7 Days · 6 Nights',
    image: kilimanjaro1Photo,
    alt: 'Snow-capped Mount Kilimanjaro rising above highland plains.',
    route: 'Kilimanjaro N.P. · Scenic "Whiskey" Route',
    title: 'Kilimanjaro — Machame Route',
    highlight: 'WFR Signing Guides · Meals · Bottled Oxygen',
    priceLabel: 'Per person',
    price: '$2,250',
    unit: '',
    href: '#booking-request',
  },
  {
    id: 'safari-3d',
    category: 'safari',
    featured: true,
    badge: '3 Days · 2 Nights',
    image: ngorongoroPhoto,
    alt: 'Wild elephants and safari vehicles crossing the savannah in Tanzania.',
    route: 'Arusha · Tarangire · Ngorongoro Crater',
    title: '3-Day / 2-Night Classic Safari',
    tiers: [
      { label: '1 Guest', rate: '$1,300' },
      { label: '4 Guests', rate: '$860/pp' },
      { label: '6 Guests', rate: '$600/pp' },
    ],
    priceLabel: 'From',
    price: '$600',
    unit: '/ person',
    href: '#booking-request',
  },
  {
    id: 'kili-lemosho',
    category: 'mountain',
    featured: false,
    badge: '8 Days · 7 Nights',
    image: kilimanjaro2Photo,
    alt: 'Climbers ascending the scenic western slopes of Mount Kilimanjaro.',
    route: 'Kilimanjaro N.P. · Best Acclimatisation',
    title: 'Kilimanjaro — Lemosho Route',
    highlight: 'WFR Signing Guides · Full Camp & Meals',
    priceLabel: 'Per person',
    price: '$2,380',
    unit: '',
    href: '#booking-request',
  },
  {
    id: 'kili-marangu',
    category: 'mountain',
    featured: false,
    badge: '6 Days · 5 Nights',
    image: kilimanjaro3Photo,
    alt: 'High-altitude alpine trail leading toward Uhuru Peak on Kilimanjaro.',
    route: 'Kilimanjaro N.P. · Mountain Hut Trail',
    title: 'Kilimanjaro — Marangu Route',
    highlight: 'WFR Signing Guides · Sleeping Huts & Meals',
    priceLabel: 'Per person',
    price: '$1,850',
    unit: '',
    href: '#booking-request',
  },
  {
    id: 'kili-rongai',
    category: 'mountain',
    featured: false,
    badge: '7 Days · 6 Nights',
    image: kilimanjaroMainPhoto,
    alt: 'Quiet northern approach toward the snow-capped summit of Mount Kilimanjaro.',
    route: 'Kilimanjaro N.P. · Quiet Northern Trail',
    title: 'Kilimanjaro — Rongai Route',
    highlight: 'WFR Signing Guides · Dry Scenic Wilderness',
    priceLabel: 'Per person',
    price: '$2,000',
    unit: '',
    href: '#booking-request',
  },
  {
    id: 'mount-meru',
    category: 'mountain',
    featured: false,
    badge: '4 Days · 3 Nights',
    image: arushaPhoto,
    alt: 'Mount Meru rising above the lush forest of Arusha National Park.',
    route: 'Arusha National Park · 4,566 m Peak',
    title: 'Mount Meru Summit Trek',
    highlight: 'WFR Signing Guides · Armed Ranger & Huts',
    priceLabel: 'Per person',
    price: '$1,000',
    unit: '',
    href: '#booking-request',
  },
];

const includedItems = [
  '4×4 Safari Land Cruiser',
  'Deaf-Led Signing Guide',
  'All Meals & Bottled Water',
  'Camp, Luxury Lodge & Hotel Options',
];

function renderCard(pkg) {
  const detailsMarkup = pkg.tiers
    ? `<div class="fig-pkg-tiers" aria-label="Group rates per person">
        ${pkg.tiers
          .map(
            (t) =>
              `<div class="fig-pkg-tier"><span>${t.label}</span><strong>${t.rate}</strong></div>`,
          )
          .join('')}
      </div>`
    : `<p class="fig-pkg-card__highlight">${pkg.highlight}</p>`;

  return `
    <article
      class="fig-pkg-card"
      data-pkg-category="${pkg.category}"
      data-pkg-featured="${pkg.featured ? 'true' : 'false'}"
      ${pkg.featured ? '' : 'hidden'}
    >
      <div class="fig-pkg-card__media">
        <img
          src="${pkg.image}"
          alt="${pkg.alt}"
          width="640"
          height="400"
          loading="lazy"
          decoding="async"
        />
        <span class="fig-pkg-card__badge">${pkg.badge}</span>
      </div>
      <div class="fig-pkg-card__body">
        <p class="fig-pkg-card__route">${pkg.route}</p>
        <h3>${pkg.title}</h3>
        ${detailsMarkup}
        <div class="fig-pkg-card__foot">
          <span class="fig-pkg-card__price">${pkg.priceLabel} <strong>${pkg.price}</strong>${pkg.unit ? ` ${pkg.unit}` : ''}</span>
          <a class="lux-text-link" href="${pkg.href}">Book Now</a>
        </div>
      </div>
    </article>
  `;
}

export function PopularPackages() {
  return `
    <section
      id="popular-packages"
      class="lux-section fig-packages"
      aria-labelledby="popular-packages-heading"
    >
      <div class="lux-container">
        <header class="lux-head">
          <p class="lux-script">Popular Tanzania Safari Packages</p>
          <h2 id="popular-packages-heading" class="lux-title">
            Discover Tanzania’s Untamed Beauty With Our Expertly Crafted Safari Experiences.
          </h2>
        </header>

        <div class="fig-pkg-tabs" role="tablist" aria-label="Filter safari and mountain packages">
          <button type="button" class="fig-pkg-tab is-active" role="tab" aria-selected="true" data-pkg-filter="all">
            All Packages <span>(7)</span>
          </button>
          <button type="button" class="fig-pkg-tab" role="tab" aria-selected="false" data-pkg-filter="safari">
            Tanzania Safaris <span>(2)</span>
          </button>
          <button type="button" class="fig-pkg-tab" role="tab" aria-selected="false" data-pkg-filter="mountain">
            Kilimanjaro &amp; Meru <span>(5)</span>
          </button>
        </div>

        <div class="fig-pkg-grid" data-pkg-grid>
          ${packages.map(renderCard).join('')}
        </div>

        <div class="fig-pkg-actions">
          <button type="button" class="lux-btn lux-btn--outline fig-pkg-more" data-pkg-toggle aria-expanded="false">
            View All 7 Packages
          </button>
        </div>

        <div class="fig-pkg-inclusions" aria-label="Included on every trip">
          <span class="fig-pkg-inclusions__label">Included on Every Trip:</span>
          <ul class="fig-pkg-inclusions__list" role="list">
            ${includedItems.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>
      </div>
    </section>
  `;
}

export function initPopularPackages() {
  const section = document.querySelector('#popular-packages');
  if (!section) return () => {};

  const tabs = [...section.querySelectorAll('[data-pkg-filter]')];
  const cards = [...section.querySelectorAll('.fig-pkg-card')];
  const toggleBtn = section.querySelector('[data-pkg-toggle]');

  let activeFilter = 'all';
  let expanded = false;

  const sync = () => {
    tabs.forEach((tab) => {
      const selected = tab.dataset.pkgFilter === activeFilter;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', String(selected));
    });

    cards.forEach((card) => {
      const cat = card.dataset.pkgCategory;
      const isFeatured = card.dataset.pkgFeatured === 'true';
      const matchesFilter = activeFilter === 'all' || cat === activeFilter;
      const shouldShow = matchesFilter && (activeFilter !== 'all' || expanded || isFeatured);
      card.hidden = !shouldShow;
    });

    if (toggleBtn) {
      const showToggle = activeFilter === 'all';
      toggleBtn.hidden = !showToggle;
      toggleBtn.setAttribute('aria-expanded', String(expanded));
      toggleBtn.textContent = expanded ? 'Show Fewer Packages' : 'View All 7 Packages';
    }
  };

  const onTabClick = (event) => {
    const btn = event.currentTarget;
    activeFilter = btn.dataset.pkgFilter || 'all';
    sync();
  };

  const onToggleClick = () => {
    expanded = !expanded;
    sync();
  };

  tabs.forEach((tab) => tab.addEventListener('click', onTabClick));
  toggleBtn?.addEventListener('click', onToggleClick);
  sync();

  return () => {
    tabs.forEach((tab) => tab.removeEventListener('click', onTabClick));
    toggleBtn?.removeEventListener('click', onToggleClick);
  };
}
