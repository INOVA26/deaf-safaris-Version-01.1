import safariGiraffesPhoto from '../../assets/images/savannah-giraffes.jpg';
import kiliSunrisePhoto from '../../assets/images/hero/hero-kili-sunrise.jpg';
import ngorongoroElephantsPhoto from '../../assets/images/destinations/ngorongoro-1.jpg';
import kiliTeamPhoto from '../../assets/images/hero/hero-real-kili-team.jpg';
import kiliPeakPhoto from '../../assets/images/deaf-safaris/kilimanjaro-lemosho.jpg';
import kiliTrailPhoto from '../../assets/images/destinations/kilimanjaro-2.jpg';
import meruGiraffePhoto from '../../assets/images/deaf-safaris/arusha-giraffe.png';

const packages = [
  {
    id: 'safari-5d',
    category: 'safari',
    featured: true,
    badge: '5 Days · 4 Nights',
    priceBadge: 'From $1,550',
    image: safariGiraffesPhoto,
    alt: 'Giraffes walking across the golden plains of Serengeti National Park.',
    route: 'Tarangire · Serengeti · Ngorongoro',
    title: '5-Day Northern Circuit Safari',
    meta: '1 Guest $2,300 · 4 Guests $1,650 · 6 Guests $1,550 / pp',
    href: '#booking-request',
  },
  {
    id: 'kili-machame',
    category: 'mountain',
    featured: true,
    badge: '7 Days · 6 Nights',
    priceBadge: '$2,250 / pp',
    image: kiliSunrisePhoto,
    alt: 'Climbers ascending snow-capped Mount Kilimanjaro under a golden sunrise.',
    route: 'Mount Kilimanjaro · Machame Route',
    title: 'Kilimanjaro Machame Summit',
    meta: '5,895 m Uhuru Peak · WFR Signing Guides · Bottled Oxygen',
    href: '#booking-request',
  },
  {
    id: 'safari-3d',
    category: 'safari',
    featured: true,
    badge: '3 Days · 2 Nights',
    priceBadge: 'From $600',
    image: ngorongoroElephantsPhoto,
    alt: 'Wild elephants beside safari Land Cruisers in northern Tanzania.',
    route: 'Tarangire · Ngorongoro Crater',
    title: '3-Day Classic Tanzania Safari',
    meta: '1 Guest $1,300 · 4 Guests $860 · 6 Guests $600 / pp',
    href: '#booking-request',
  },
  {
    id: 'kili-lemosho',
    category: 'mountain',
    featured: false,
    badge: '8 Days · 7 Nights',
    priceBadge: '$2,380 / pp',
    image: kiliTeamPhoto,
    alt: 'Deaf Safaris climbers celebrating above the clouds on Mount Kilimanjaro.',
    route: 'Mount Kilimanjaro · Lemosho Route',
    title: 'Kilimanjaro Lemosho Expedition',
    meta: 'Best Acclimatisation · WFR Signing Guides · Full Camp',
    href: '#booking-request',
  },
  {
    id: 'kili-marangu',
    category: 'mountain',
    featured: false,
    badge: '6 Days · 5 Nights',
    priceBadge: '$1,850 / pp',
    image: kiliPeakPhoto,
    alt: 'Snow-capped Mount Kilimanjaro rising above the Tanzanian clouds.',
    route: 'Mount Kilimanjaro · Marangu Route',
    title: 'Kilimanjaro Marangu Trail',
    meta: 'Mountain Sleeping Huts · WFR Signing Guides · All Meals',
    href: '#booking-request',
  },
  {
    id: 'kili-rongai',
    category: 'mountain',
    featured: false,
    badge: '7 Days · 6 Nights',
    priceBadge: '$2,000 / pp',
    image: kiliTrailPhoto,
    alt: 'Climbers trekking the quiet northern wilderness trail of Kilimanjaro.',
    route: 'Mount Kilimanjaro · Rongai Route',
    title: 'Kilimanjaro Rongai Wilderness',
    meta: 'Quiet Northern Trail · WFR Signing Guides · Tented Camp',
    href: '#booking-request',
  },
  {
    id: 'mount-meru',
    category: 'mountain',
    featured: false,
    badge: '4 Days · 3 Nights',
    priceBadge: '$1,000 / pp',
    image: meruGiraffePhoto,
    alt: 'Giraffe and lush montane forest beneath Mount Meru in Arusha National Park.',
    route: 'Arusha National Park · 4,566 m',
    title: 'Mount Meru Summit Trek',
    meta: '4,566 m Peak · Signing Guide & Armed Ranger · Huts',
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
      class="fig-pkg-card lux-poster-card"
      data-pkg-category="${pkg.category}"
      data-pkg-featured="${pkg.featured ? 'true' : 'false'}"
      ${pkg.featured ? '' : 'hidden'}
    >
      <img
        class="lux-poster-card__img"
        src="${pkg.image}"
        alt="${pkg.alt}"
        width="640"
        height="680"
        loading="lazy"
        decoding="async"
      />
      <div class="lux-poster-card__scrim" aria-hidden="true"></div>

      <div class="lux-poster-card__top">
        <span class="lux-poster-card__pill">${pkg.badge}</span>
        <span class="lux-poster-card__price">${pkg.priceBadge}</span>
      </div>

      <div class="lux-poster-card__bottom">
        <p class="lux-poster-card__route">${pkg.route}</p>
        <h3>${pkg.title}</h3>
        <p class="lux-poster-card__meta">${pkg.meta}</p>
        <a class="lux-poster-card__cta" href="${pkg.href}">
          <span>Book Now</span>
          <span class="material-symbols-rounded" aria-hidden="true">arrow_forward</span>
        </a>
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
