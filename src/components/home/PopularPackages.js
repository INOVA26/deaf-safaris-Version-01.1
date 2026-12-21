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
    tag: 'Most Popular',
    badge: '5 Days · 4 Nights',
    image: serengetiPhoto,
    alt: 'Golden plains and distant mountains in Serengeti National Park at dusk.',
    route: 'Tarangire · Serengeti · Ngorongoro',
    title: '5-Day Northern Circuit Safari',
    specs: [
      { label: '1 Guest', value: '$2,300' },
      { label: '4 Guests', value: '$1,650/pp' },
      { label: '6 Guests', value: '$1,550/pp' },
    ],
    priceLabel: 'Starting from',
    price: '$1,550',
    unit: '/ person',
    href: '#booking-request',
  },
  {
    id: 'kili-machame',
    category: 'mountain',
    featured: true,
    tag: 'Signature Climb',
    badge: '7 Days · 6 Nights',
    image: kilimanjaro1Photo,
    alt: 'Snow-capped Mount Kilimanjaro rising above highland plains.',
    route: 'Mount Kilimanjaro · Machame Route',
    title: 'Kilimanjaro Machame Summit',
    specs: [
      { label: 'Summit', value: '5,895 m' },
      { label: 'Safety', value: 'WFR + O₂' },
      { label: 'Style', value: 'Tented Camp' },
    ],
    priceLabel: 'All-inclusive',
    price: '$2,250',
    unit: '/ person',
    href: '#booking-request',
  },
  {
    id: 'safari-3d',
    category: 'safari',
    featured: true,
    tag: 'Short Escape',
    badge: '3 Days · 2 Nights',
    image: ngorongoroPhoto,
    alt: 'Wild elephants and safari vehicles crossing the savannah in Tanzania.',
    route: 'Tarangire · Ngorongoro Crater',
    title: '3-Day Classic Tanzania Safari',
    specs: [
      { label: '1 Guest', value: '$1,300' },
      { label: '4 Guests', value: '$860/pp' },
      { label: '6 Guests', value: '$600/pp' },
    ],
    priceLabel: 'Starting from',
    price: '$600',
    unit: '/ person',
    href: '#booking-request',
  },
  {
    id: 'kili-lemosho',
    category: 'mountain',
    featured: false,
    tag: 'Best Acclimatisation',
    badge: '8 Days · 7 Nights',
    image: kilimanjaro2Photo,
    alt: 'Climbers ascending the scenic western slopes of Mount Kilimanjaro.',
    route: 'Mount Kilimanjaro · Lemosho Route',
    title: 'Kilimanjaro Lemosho Expedition',
    specs: [
      { label: 'Summit', value: '5,895 m' },
      { label: 'Safety', value: 'WFR + O₂' },
      { label: 'Style', value: 'Full Camp' },
    ],
    priceLabel: 'All-inclusive',
    price: '$2,380',
    unit: '/ person',
    href: '#booking-request',
  },
  {
    id: 'kili-marangu',
    category: 'mountain',
    featured: false,
    tag: 'Hut Route',
    badge: '6 Days · 5 Nights',
    image: kilimanjaro3Photo,
    alt: 'High-altitude alpine trail leading toward Uhuru Peak on Kilimanjaro.',
    route: 'Mount Kilimanjaro · Marangu Route',
    title: 'Kilimanjaro Marangu Trail',
    specs: [
      { label: 'Summit', value: '5,895 m' },
      { label: 'Safety', value: 'WFR + O₂' },
      { label: 'Style', value: 'Mountain Huts' },
    ],
    priceLabel: 'All-inclusive',
    price: '$1,850',
    unit: '/ person',
    href: '#booking-request',
  },
  {
    id: 'kili-rongai',
    category: 'mountain',
    featured: false,
    tag: 'Quiet North',
    badge: '7 Days · 6 Nights',
    image: kilimanjaroMainPhoto,
    alt: 'Quiet northern approach toward the snow-capped summit of Mount Kilimanjaro.',
    route: 'Mount Kilimanjaro · Rongai Route',
    title: 'Kilimanjaro Rongai Wilderness',
    specs: [
      { label: 'Summit', value: '5,895 m' },
      { label: 'Safety', value: 'WFR + O₂' },
      { label: 'Style', value: 'Tented Camp' },
    ],
    priceLabel: 'All-inclusive',
    price: '$2,000',
    unit: '/ person',
    href: '#booking-request',
  },
  {
    id: 'mount-meru',
    category: 'mountain',
    featured: false,
    tag: 'Acclimatisation Trek',
    badge: '4 Days · 3 Nights',
    image: arushaPhoto,
    alt: 'Mount Meru rising above the lush forest of Arusha National Park.',
    route: 'Arusha National Park · 4,566 m',
    title: 'Mount Meru Summit Trek',
    specs: [
      { label: 'Summit', value: '4,566 m' },
      { label: 'Guide', value: 'Signing + Ranger' },
      { label: 'Style', value: 'Mountain Huts' },
    ],
    priceLabel: 'All-inclusive',
    price: '$1,000',
    unit: '/ person',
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
  return `
    <article
      class="fig-pkg-card lux-tour-card"
      data-pkg-category="${pkg.category}"
      data-pkg-featured="${pkg.featured ? 'true' : 'false'}"
      ${pkg.featured ? '' : 'hidden'}
    >
      <div class="lux-tour-card__media">
        <img
          src="${pkg.image}"
          alt="${pkg.alt}"
          width="640"
          height="460"
          loading="lazy"
          decoding="async"
        />
        <div class="lux-tour-card__scrim" aria-hidden="true"></div>
        <span class="lux-tour-card__duration">${pkg.badge}</span>
        <span class="lux-tour-card__tag">${pkg.tag}</span>
      </div>
      <div class="lux-tour-card__body">
        <p class="lux-tour-card__route">
          <span class="material-symbols-rounded" aria-hidden="true">location_on</span>
          <span>${pkg.route}</span>
        </p>
        <h3>${pkg.title}</h3>
        <div class="lux-tour-card__specs" aria-label="Package highlights and rates">
          ${pkg.specs
            .map(
              (spec) =>
                `<div class="lux-tour-card__spec"><span>${spec.label}</span><strong>${spec.value}</strong></div>`,
            )
            .join('')}
        </div>
        <div class="lux-tour-card__foot">
          <div class="lux-tour-card__price-wrap">
            <span class="lux-tour-card__price-label">${pkg.priceLabel}</span>
            <p class="lux-tour-card__price"><strong>${pkg.price}</strong> <span>${pkg.unit}</span></p>
          </div>
          <a class="lux-tour-card__cta" href="${pkg.href}">
            <span>Book Now</span>
            <span class="material-symbols-rounded" aria-hidden="true">arrow_forward</span>
          </a>
        </div>
      </div>
    </article>
  `;
}

export function PopularPackages() {
  return `
    <section
      id="popular-packages"
      class="lux-section fig-packages fig-packages--dark"
      aria-labelledby="popular-packages-heading"
    >
      <div class="lux-container">
        <header class="lux-head">
          <p class="lux-script">Our Tours</p>
          <h2 id="popular-packages-heading" class="lux-title">
            Deaf-Led Safaris &amp; Kilimanjaro Climbs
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
