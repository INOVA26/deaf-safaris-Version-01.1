import leopardCutout from '../../assets/images/brand-icons/leopard-cutout.png';
import kiliPhoto1 from '../../assets/images/destinations/kilimanjaro-1.jpg';
import kiliPhoto2 from '../../assets/images/destinations/kilimanjaro-2.jpg';
import kiliPhoto3 from '../../assets/images/destinations/kilimanjaro-3.jpg';
import kiliCampPhoto from '../../assets/images/kilimanjaro.jpg';

const routes = [
  {
    name: 'Lemosho',
    days: '7–8 Days',
    note: 'Shira Plateau · Best Acclimatization',
    image: kiliPhoto1,
    alt: 'Snow-capped slopes of Mount Kilimanjaro along the scenic Lemosho route.',
    href: '#place-kilimanjaro',
  },
  {
    name: 'Machame',
    days: '6–7 Days',
    note: 'Whiskey Trail · Barranco Wall',
    image: kiliPhoto2,
    alt: 'Dramatic alpine ridge and glaciers on Mount Kilimanjaro’s Machame route.',
    href: '#place-kilimanjaro',
  },
  {
    name: 'Marangu',
    days: '5–6 Days',
    note: 'Mountain Huts · From $1,850',
    image: kiliCampPhoto,
    alt: 'High-altitude camp beneath Mount Kilimanjaro’s snow-covered summit.',
    href: '#place-kilimanjaro',
  },
  {
    name: 'Rongai',
    days: '6–7 Days',
    note: 'Quiet Northern Wilderness',
    image: kiliPhoto3,
    alt: 'Peaceful northern trail ascending Mount Kilimanjaro.',
    href: '#place-kilimanjaro',
  },
];

export function KilimanjaroFeatures() {
  return `
    <section
      id="kilimanjaro-guide"
      class="kili-section"
      aria-labelledby="kili-section-heading"
    >
      <div class="kili-section__inner">
        <div class="kili-strip">
          <div class="kili-strip__photo" aria-hidden="true">
            <img
              src="${leopardCutout}"
              alt=""
              width="339"
              height="360"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="kili-strip__copy">
            <h2 id="kili-section-heading">
              <span>Mount Kilimanjaro</span> Expeditions
            </h2>
            <p class="kili-strip__sub">
              ROOF OF AFRICA · 5,895 M · WFR SIGNING GUIDES · OXYGEN ON EVERY CLIMB
            </p>
          </div>
        </div>

        <div class="kili-showcase">
          <header class="kili-showcase__head">
            <p class="kili-showcase__script">Four iconic trails to Uhuru Peak</p>
            <h3 class="kili-showcase__title">
              Choose Your <strong>Kilimanjaro Ascent</strong>
            </h3>
          </header>

          <div class="kili-showcase__grid">
            ${routes
              .map(
                (route) => `
              <a class="kili-panel" href="${route.href}">
                <img
                  src="${route.image}"
                  alt="${route.alt}"
                  width="640"
                  height="880"
                  loading="lazy"
                  decoding="async"
                />
                <span class="kili-panel__scrim" aria-hidden="true"></span>
                <span class="kili-panel__days">${route.days}</span>
                <div class="kili-panel__body">
                  <h4>${route.name}</h4>
                  <p>${route.note}</p>
                  <span class="kili-panel__cta">Explore Route</span>
                </div>
              </a>
            `,
              )
              .join('')}
          </div>

          <div class="kili-showcase__footer">
            <a class="kili-cta" href="#booking-request">Plan My Kilimanjaro Climb</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initKilimanjaroFeatures() {
  return () => {};
}
