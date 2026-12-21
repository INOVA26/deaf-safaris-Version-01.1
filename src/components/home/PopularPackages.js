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
    kicker: '5 Days · 4 Nights · Private Safari',
    price: 'From $1,550',
    image: safariGiraffesPhoto,
    alt: 'Giraffes walking across the golden plains of Serengeti National Park.',
    title: '5-Day Northern Circuit Safari',
    perks: [
      { icon: 'directions_car', label: 'Private 4×4' },
      { icon: 'sign_language', label: 'Signing Guide' },
      { icon: 'pets', label: 'Big Five Parks' },
    ],
    rateNote: '1p $2,300 · 4p $1,650 · 6p $1,550',
    href: '#booking-request',
  },
  {
    id: 'kili-machame',
    category: 'mountain',
    featured: true,
    kicker: '7 Days · 6 Nights · Machame Route',
    price: '$2,250 / pp',
    image: kiliSunrisePhoto,
    alt: 'Climbers ascending snow-capped Mount Kilimanjaro under a golden sunrise.',
    title: 'Kilimanjaro Machame Summit',
    perks: [
      { icon: 'terrain', label: '5,895 m Peak' },
      { icon: 'health_and_safety', label: 'WFR + Oxygen' },
      { icon: 'camping', label: 'Full Camp' },
    ],
    rateNote: 'All-inclusive · Park fees & meals',
    href: '#booking-request',
  },
  {
    id: 'safari-3d',
    category: 'safari',
    featured: true,
    kicker: '3 Days · 2 Nights · Classic Escape',
    price: 'From $600',
    image: ngorongoroElephantsPhoto,
    alt: 'Wild elephants beside safari Land Cruisers in northern Tanzania.',
    title: '3-Day Classic Tanzania Safari',
    perks: [
      { icon: 'directions_car', label: 'Private 4×4' },
      { icon: 'sign_language', label: 'Signing Guide' },
      { icon: 'landscape', label: 'Crater & Tarangire' },
    ],
    rateNote: '1p $1,300 · 4p $860 · 6p $600',
    href: '#booking-request',
  },
  {
    id: 'kili-lemosho',
    category: 'mountain',
    featured: false,
    kicker: '8 Days · 7 Nights · Lemosho Route',
    price: '$2,380 / pp',
    image: kiliTeamPhoto,
    alt: 'Deaf Safaris climbers celebrating above the clouds on Mount Kilimanjaro.',
    title: 'Kilimanjaro Lemosho Expedition',
    perks: [
      { icon: 'terrain', label: 'Best Acclimatisation' },
      { icon: 'health_and_safety', label: 'WFR + Oxygen' },
      { icon: 'camping', label: 'Full Camp' },
    ],
    rateNote: 'All-inclusive · High summit success',
    href: '#booking-request',
  },
  {
    id: 'kili-marangu',
    category: 'mountain',
    featured: false,
    kicker: '6 Days · 5 Nights · Marangu Route',
    price: '$1,850 / pp',
    image: kiliPeakPhoto,
    alt: 'Snow-capped Mount Kilimanjaro rising above the Tanzanian clouds.',
    title: 'Kilimanjaro Marangu Trail',
    perks: [
      { icon: 'cabin', label: 'Mountain Huts' },
      { icon: 'health_and_safety', label: 'WFR + Oxygen' },
      { icon: 'sign_language', label: 'Signing Guides' },
    ],
    rateNote: 'All-inclusive · Comfortable hut stays',
    href: '#booking-request',
  },
  {
    id: 'kili-rongai',
    category: 'mountain',
    featured: false,
    kicker: '7 Days · 6 Nights · Rongai Route',
    price: '$2,000 / pp',
    image: kiliTrailPhoto,
    alt: 'Climbers trekking the quiet northern wilderness trail of Kilimanjaro.',
    title: 'Kilimanjaro Rongai Wilderness',
    perks: [
      { icon: 'landscape', label: 'Quiet North Trail' },
      { icon: 'health_and_safety', label: 'WFR + Oxygen' },
      { icon: 'camping', label: 'Tented Camp' },
    ],
    rateNote: 'All-inclusive · Scenic dry approach',
    href: '#booking-request',
  },
  {
    id: 'mount-meru',
    category: 'mountain',
    featured: false,
    kicker: '4 Days · 3 Nights · Arusha N.P.',
    price: '$1,000 / pp',
    image: meruGiraffePhoto,
    alt: 'Giraffe and lush montane forest beneath Mount Meru in Arusha National Park.',
    title: 'Mount Meru Summit Trek',
    perks: [
      { icon: 'terrain', label: '4,566 m Peak' },
      { icon: 'cabin', label: 'Mountain Huts' },
      { icon: 'sign_language', label: 'Signing + Ranger' },
    ],
    rateNote: 'All-inclusive · Ideal Kili warm-up',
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
      class="fig-pkg-card lux-exp-card"
      data-pkg-category="${pkg.category}"
      data-pkg-featured="${pkg.featured ? 'true' : 'false'}"
      ${pkg.featured ? '' : 'hidden'}
    >
      <a class="lux-exp-card__link" href="${pkg.href}">
        <div class="lux-exp-card__media">
          <img
            src="${pkg.image}"
            alt="${pkg.alt}"
            width="640"
            height="400"
            loading="lazy"
            decoding="async"
          />
          <span class="lux-exp-card__price">${pkg.price}</span>
        </div>

        <div class="lux-exp-card__body">
          <p class="lux-exp-card__kicker">${pkg.kicker}</p>
          <h3 class="lux-exp-card__title">${pkg.title}</h3>

          <ul class="lux-exp-card__perks" role="list">
            ${pkg.perks
              .map(
                (perk) =>
                  `<li><span class="material-symbols-rounded" aria-hidden="true">${perk.icon}</span><span>${perk.label}</span></li>`,
              )
              .join('')}
          </ul>

          <div class="lux-exp-card__foot">
            <span class="lux-exp-card__note">${pkg.rateNote}</span>
            <span class="lux-exp-card__btn">
              <span>Book</span>
              <span class="material-symbols-rounded" aria-hidden="true">arrow_forward</span>
            </span>
          </div>
        </div>
      </a>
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
