import kilimanjaroBannerPhoto from '../../assets/images/kilimanjaro.jpg';
import kilimanjaroPortraitPhoto from '../../assets/images/destinations/kilimanjaro-1.jpg';

const editorialRows = [
  {
    icon: `<path d="m3 19 6.5-11 4.5 7 3-4.5L21 19H3Z"/><path d="m8.2 11.5 2.1 1.7 2.2-1.7"/>`,
    title: 'Scenic Camping Routes:',
    copy: 'Gradual “climb high, sleep low” acclimatization across five climate zones.',
    links: [
      { label: 'Lemosho (7–8 Days)', href: '#place-kilimanjaro' },
      { label: 'Machame (6–7 Days)', href: '#place-kilimanjaro' },
    ],
  },
  {
    icon: `<path d="M3 19h18"/><path d="M5 19 12 6l7 13"/><path d="M9.5 19v-5h5v5"/>`,
    title: 'Hut & Quiet Northern Trails:',
    copy: 'A-frame mountain huts from $1,850 or the drier, peaceful northern flank.',
    links: [
      { label: 'Marangu Huts (5–6 Days)', href: '#place-kilimanjaro' },
      { label: 'Rongai North (6–7 Days)', href: '#place-kilimanjaro' },
    ],
  },
  {
    icon: `<path d="M12 3 4 6v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>`,
    title: 'Deaf-Led Alpine Safety:',
    copy: 'WFR-certified signing guides, 2× daily pulse oximeter checks, and emergency oxygen carried on every climb.',
    links: [],
  },
  {
    icon: `<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><path d="M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18"/>`,
    title: 'Four Climate Zones:',
    copy: '1,800 m Rainforest · 3,000 m Moorland · 4,600 m Alpine Desert · 5,895 m Uhuru Peak.',
    links: [],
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
              src="${kilimanjaroBannerPhoto}"
              alt=""
              width="720"
              height="240"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="kili-strip__copy">
            <p class="kili-strip__eyebrow">Roof of Africa · 5,895 m</p>
            <h2 id="kili-section-heading">Mount Kilimanjaro Expeditions</h2>
            <p class="kili-strip__sub">
              WFR-certified signing guides · Twice-daily health checks · Oxygen on every ascent
            </p>
          </div>
        </div>

        <div class="kili-editorial">
          <div class="kili-editorial__panel">
            <div class="kili-editorial__head">
              <p class="kili-editorial__kicker">Guided in ASL, BSL, TSL &amp; International Sign</p>
              <h3>Choose Your Kilimanjaro Ascent</h3>
            </div>

            <ul class="kili-editorial__list" role="list">
              ${editorialRows
                .map(
                  (row) => `
                <li class="kili-editorial__row">
                  <span class="kili-editorial__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" focusable="false">${row.icon}</svg>
                  </span>
                  <div class="kili-editorial__text">
                    <h4>${row.title}</h4>
                    <p>${row.copy}</p>
                    ${
                      row.links.length
                        ? `<div class="kili-editorial__links">${row.links
                            .map((l) => `<a href="${l.href}">${l.label}</a>`)
                            .join('<span>,</span> ')}</div>`
                        : ''
                    }
                  </div>
                </li>
              `,
                )
                .join('')}
            </ul>

            <div class="kili-editorial__actions">
              <a class="kili-cta" href="#booking-request">Plan My Kilimanjaro Climb</a>
              <a class="kili-text-link" href="#place-kilimanjaro">Explore Full Route Guide</a>
            </div>
          </div>

          <figure class="kili-editorial__media">
            <img
              src="${kilimanjaroPortraitPhoto}"
              alt="Snow-capped slopes of Mount Kilimanjaro rising above the Tanzanian highlands."
              width="720"
              height="900"
              loading="lazy"
              decoding="async"
            />
            <figcaption class="kili-editorial__caption">
              <strong>Uhuru Peak</strong> · 5,895 m / 19,341 ft
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  `;
}
