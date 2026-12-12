import kiliCampPhoto from '../../assets/images/hero/hero-real-kili-camp.jpg';
import kiliTeamPhoto from '../../assets/images/hero/hero-real-kili-team.jpg';
import kiliPhoto1 from '../../assets/images/destinations/kilimanjaro-1.jpg';
import kiliPhoto2 from '../../assets/images/destinations/kilimanjaro-2.jpg';
import kiliPhoto3 from '../../assets/images/destinations/kilimanjaro-3.jpg';
import arushaMountainPhoto from '../../assets/images/destinations/arusha-1.jpg';

const routes = [
  {
    name: 'Lemosho Route',
    days: '7–8 Days',
    tag: 'Most Scenic · Highest Acclimatization',
    copy: 'Approaching from the quiet western rainforest across the sweeping Shira Plateau, Lemosho offers our highest acclimatization profile and breathtaking panoramic ridges.',
    meta: 'Tented Camp · All-Inclusive',
    image: kiliCampPhoto,
    alt: 'High-altitude expedition tent beneath snow-capped Mount Kilimanjaro on the Lemosho route.',
    href: '#place-kilimanjaro',
  },
  {
    name: 'Machame Route',
    days: '6–7 Days',
    tag: 'The Whiskey Route · Dramatic Ridges',
    copy: 'Kilimanjaro’s iconic southern circuit climbing through lush cloud forest, Lava Tower, and the exhilarating Barranco Wall before summiting via Stella Point.',
    meta: 'Tented Camp · Scenic Ascent',
    image: kiliPhoto2,
    alt: 'Alpine ridge and glaciers along Mount Kilimanjaro’s Machame route.',
    href: '#place-kilimanjaro',
  },
  {
    name: 'Marangu Route',
    days: '5–6 Days',
    tag: 'Mountain Huts · Classic Approach',
    copy: 'The only route offering comfortable A-frame mountain huts instead of tents, with a steady, gradual gradient ideal for climbers seeking shelter each evening.',
    meta: 'Sleeping Huts · From $1,850',
    image: kiliPhoto1,
    alt: 'Snow-capped slopes of Mount Kilimanjaro rising above the Marangu trail.',
    href: '#place-kilimanjaro',
  },
  {
    name: 'Rongai Route',
    days: '6–7 Days',
    tag: 'Quiet Northern Wilderness',
    copy: 'Approaching from the drier Kenyan border side, Rongai delivers peaceful trails, crisp skies, and sweeping views across the Amboseli plains.',
    meta: 'Tented Camp · Less Crowded',
    image: kiliPhoto3,
    alt: 'Peaceful northern trail ascending Mount Kilimanjaro along the Rongai route.',
    href: '#place-kilimanjaro',
  },
  {
    name: 'Shira Route',
    days: '7 Days',
    tag: 'High Western Plateau',
    copy: 'Beginning high on the Shira Ridge for wide-open alpine vistas from day one, joining the dramatic southern circuit beneath Kibo’s glaciers.',
    meta: 'Tented Camp · Experienced Hikers',
    image: kiliTeamPhoto,
    alt: 'Deaf Safaris climbers celebrating on Mount Kilimanjaro with the Deaf Safaris banner.',
    href: '#place-kilimanjaro',
  },
  {
    name: 'Mount Meru',
    days: '3–4 Days',
    tag: '4,562 m · Ideal Kilimanjaro Warm-Up',
    copy: 'Tanzania’s second-highest peak inside Arusha National Park — wildlife-lined forest trails, dramatic crater rim views, and the ultimate acclimatization trek.',
    meta: 'Mountain Huts · Arusha NP',
    image: arushaMountainPhoto,
    alt: 'Mount Meru rising above the green forests of Arusha National Park.',
    href: '#place-arusha',
  },
];

export function KilimanjaroFeatures() {
  return `
    <section
      id="kilimanjaro-guide"
      class="lux-section lux-section--sand"
      aria-labelledby="kili-section-heading"
    >
      <div class="lux-container">
        <header class="lux-head lux-head--split">
          <div>
            <p class="lux-script">Roof of Africa · 5,895 m</p>
            <h2 id="kili-section-heading" class="lux-title">
              Mount Kilimanjaro &amp; Mount Meru Expeditions
            </h2>
            <p class="lux-lead">
              A non-technical, high-altitude trek to Uhuru Peak — Africa’s highest summit and the
              world’s largest free-standing mountain. Every climb is led by our own Arusha mountain
              team in your preferred sign language.
            </p>
          </div>
          <a class="lux-btn" href="#booking-request">Plan My Kilimanjaro Climb</a>
        </header>

        <dl class="lux-kili__glance">
          <div class="lux-kili__stat">
            <dt>Summit Elevation</dt>
            <dd>Uhuru Peak · 5,895 m</dd>
          </div>
          <div class="lux-kili__stat">
            <dt>Volcanic Cones</dt>
            <dd>Kibo · Mawenzi · Shira</dd>
          </div>
          <div class="lux-kili__stat">
            <dt>Trek Duration</dt>
            <dd>5–9 Days Non-Technical</dd>
          </div>
          <div class="lux-kili__stat">
            <dt>Safety Protocol</dt>
            <dd>WFR Guides · O₂ Standard</dd>
          </div>
        </dl>

        <div class="lux-kili__grid">
          ${routes
            .map(
              (route) => `
            <article class="lux-route-card">
              <div class="lux-route-card__media">
                <img
                  src="${route.image}"
                  alt="${route.alt}"
                  width="640"
                  height="420"
                  loading="lazy"
                  decoding="async"
                />
                <span class="lux-route-card__badge">${route.days}</span>
              </div>
              <div class="lux-route-card__body">
                <p class="lux-route-card__tag">${route.tag}</p>
                <h3>${route.name}</h3>
                <p>${route.copy}</p>
                <div class="lux-route-card__foot">
                  <span>${route.meta}</span>
                  <a class="lux-text-link" href="${route.href}">Explore Route</a>
                </div>
              </div>
            </article>
          `,
            )
            .join('')}
        </div>

        <div class="lux-kili__safety">
          <div>
            <h4>Twice-Daily Health Checks</h4>
            <p>
              Pulse and blood-oxygen levels are checked every morning and evening, with bottled
              oxygen and a full mountain medical kit carried on every departure.
            </p>
          </div>
          <div>
            <h4>Visual Trail &amp; Summit Briefings</h4>
            <p>
              Clear evening route maps, headlamp sign cues on summit night, and direct ASL, BSL,
              TSL, or International Sign communication with your lead guide.
            </p>
          </div>
          <div>
            <h4>Fair Porter Care &amp; Private Dates</h4>
            <p>
              Operated directly by our own Arusha team — never outsourced — with ethical porter
              wages, hearty hot mountain meals, and flexible private departure dates.
            </p>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initKilimanjaroFeatures() {
  return () => {};
}
