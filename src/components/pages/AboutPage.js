import portrait from '../../assets/images/about-mountain-portrait.jpg';
import aboutHeroBg from '../../assets/images/savannah-sunset.jpg';
import safariSigningPhoto from '../../assets/images/hero/hero-real-safari-signing.jpg';
import uhuruSummitPhoto from '../../assets/images/hero/hero-uhuru-summit.jpg';
import kiliCampPhoto from '../../assets/images/hero/hero-real-kili-camp.jpg';
import gallery1 from '../../assets/images/safari-elephants.jpg';
import { Guides } from '../home/Guides.js';

const text = (key, fallback) => `data-i18n="${key}">${fallback}`;
const html = (key, fallback) => `data-i18n-html="${key}">${fallback}`;

const values = [
  {
    num: '01',
    headingKey: 'aboutPage.value1.heading',
    heading: 'Communication comes first',
    bodyKey: 'aboutPage.value1.body',
    body: 'Share your preferred sign language — ASL, BSL, TSL, or International Sign — and any written briefing preferences before you land so every moment is effortless.',
  },
  {
    num: '02',
    headingKey: 'aboutPage.value2.heading',
    heading: 'Kilimanjaro & safari mastery',
    bodyKey: 'aboutPage.value2.body',
    body: 'Operated directly by our own Kaloleni, Arusha mountain and safari crew with Wilderness First Responder guides, twice-daily oxygen checks, and unhurried pacing.',
  },
  {
    num: '03',
    headingKey: 'aboutPage.value3.heading',
    heading: 'Travel with care',
    bodyKey: 'aboutPage.value3.body',
    body: 'Respect wildlife, pay porters fairly, support Deaf Tanzanian artisans like Shanga, and leave every trail cleaner than we found it.',
  },
];

export function AboutPage() {
  return `
<section class="about-page" id="about" aria-labelledby="about-page-heading" hidden>
  <header class="lux-about-hero">
    <img
      class="lux-about-hero__bg"
      src="${aboutHeroBg}"
      alt=""
      aria-hidden="true"
      width="1280"
      height="720"
      loading="lazy"
      decoding="async"
    />
    <div class="lux-about-hero__shade" aria-hidden="true"></div>
    <div class="lux-about-hero__inner">
      <nav class="lux-about-hero__crumb" aria-label="Breadcrumb">
        <a href="#home" ${text('aboutPage.breadcrumb.home', 'Home')}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" ${text('aboutPage.breadcrumb.current', 'About us')}</span>
      </nav>
      <p class="lux-script" style="color: #e4be84" ${text('aboutPage.hero.eyebrow', 'Meet Deaf Safaris')}</p>
      <h2 id="about-page-heading" tabindex="-1" ${html(
        'aboutPage.hero.heading',
        'A shared language.<br /><em>A world of adventure.</em>',
      )}</h2>
      <p class="lux-about-hero__lead" ${html(
        'aboutPage.hero.lead',
        'Founded in Arusha by CEO Ernest Josephat — crafting barrier-free Mount Kilimanjaro climbs and bespoke Tanzania safaris guided in your sign language.',
      )}</p>
      <div class="lux-about-hero__actions">
        <a class="lux-btn" href="#enquiries">
          <span ${text('aboutPage.hero.primary', 'Shape my journey')}</span>
        </a>
        <a class="lux-btn lux-btn--ghost-light" href="#place-kilimanjaro">
          <span ${text('aboutPage.hero.secondary', 'Explore Kilimanjaro')}</span>
        </a>
      </div>
    </div>
  </header>

  <div id="about-story" tabindex="-1" class="lux-section lux-who">
    <div class="lux-container lux-who__grid">
      <div class="lux-who__copy">
        <p class="lux-who__kicker">Kaloleni, Arusha · Tanzania</p>
        <p class="lux-script" ${text('aboutPage.story.eyebrow', 'Who We Are')}</p>
        <h2 class="lux-title lux-who__title" ${html('aboutPage.story.heading', 'Not just the destination,<br /><em>but the journey itself.</em>')}</h2>
        <p class="lux-lead" ${text(
          'aboutPage.story.lead',
          'Deaf Safaris is your gateway to immersive, unforgettable travel experiences across Tanzania. Founded with a passion for exploration and a commitment to exceptional service, we have built a trusted name in Deaf-led adventure travel.',
        )}</p>
        <blockquote class="lux-who__manifesto">
          Every briefing, wildlife sighting, and summit celebration is shared directly in ASL, BSL,
          TSL, or International Sign — personal, unhurried, and completely barrier-free.
        </blockquote>
        <p class="lux-who__body" ${text(
          'aboutPage.story.body',
          'From our home base in Kaloleni, Arusha, CEO Ernest Josephat and our local signing team craft private Mount Kilimanjaro climbs and Northern Circuit safaris across Serengeti, Ngorongoro, Tarangire, and Zanzibar.',
        )}</p>
        <div class="lux-who__actions">
          <a class="lux-btn" href="#enquiries">
            <span ${text('aboutPage.story.cta', 'Tell us what matters to you')}</span>
          </a>
        </div>
      </div>

      <div class="lux-who__collage">
        <div class="lux-who__main-photo">
          <img
            src="${safariSigningPhoto}"
            alt="A Deaf Safaris guide and travellers sharing stories in sign language overlooking the Tanzanian savannah."
            width="1280"
            height="719"
            loading="lazy"
            decoding="async"
          />
        </div>
        <figure class="lux-who__inset" data-i18n-aria-label="aboutPage.float.aria" aria-label="Founder at Kilimanjaro summit">
          <img
            src="${portrait}"
            data-i18n-alt="aboutPage.float.alt"
            alt="A smiling traveller in a blue jacket and red hat standing on snow near Kilimanjaro's glaciers."
            width="581"
            height="839"
            loading="lazy"
            decoding="async"
          />
          <figcaption class="lux-who__inset-cap">
            <span ${text('aboutPage.float.label', 'Ernest Josephat')}</span>
            <strong ${html('aboutPage.float.caption', 'Founder &amp; CEO · Arusha')}</strong>
          </figcaption>
        </figure>
      </div>
    </div>
  </div>

  <div id="about-values" tabindex="-1" class="lux-section lux-section--sand">
    <div class="lux-container">
      <header class="lux-head">
        <p class="lux-script" ${text('aboutPage.values.eyebrow', 'How we travel')}</p>
        <h2 class="lux-title" ${html('aboutPage.values.heading', 'Thoughtful from the start.')}</h2>
        <p class="lux-lead" ${text(
          'aboutPage.values.intro',
          'Every journey begins with listening to your pace, your mountain goals, and your preferred sign language.',
        )}</p>
      </header>

      <div class="lux-about-values">
        ${values
          .map(
            (v) => `
          <article class="lux-pillar-card">
            <span class="lux-pillar-card__num">${v.num}</span>
            <h3 ${text(v.headingKey, v.heading)}</h3>
            <p ${text(v.bodyKey, v.body)}</p>
          </article>
        `,
          )
          .join('')}
      </div>
    </div>
  </div>

  <div class="lux-section lux-section--compact">
    <div class="lux-container">
      <div class="lux-about-stats">
        <div class="lux-about-stat">
          <span class="lux-about-stat__val">5,895 m</span>
          <span class="lux-about-stat__label" ${text('aboutPage.stat.destinations', 'Uhuru Peak & Northern Circuit specialists')}</span>
        </div>
        <div class="lux-about-stat">
          <span class="lux-about-stat__val">4+</span>
          <span class="lux-about-stat__label" ${text('aboutPage.stat.languages', 'Sign languages supported (ASL · BSL · TSL · IS)')}</span>
        </div>
        <div class="lux-about-stat">
          <span class="lux-about-stat__val">100%</span>
          <span class="lux-about-stat__label" ${text('aboutPage.stat.deafLed', 'Deaf-led local Arusha outfitter')}</span>
        </div>
      </div>
    </div>
  </div>

  ${Guides('about-guides')}

  <div class="lux-section lux-section--sand">
    <div class="lux-container">
      <header class="lux-head">
        <p class="lux-script" ${text('aboutPage.gallery.eyebrow', 'Moments from the trail')}</p>
        <h2 class="lux-title" ${text('aboutPage.gallery.heading', 'Through our eyes')}</h2>
      </header>
      <div class="lux-about-gallery">
        <img src="${safariSigningPhoto}" alt="Deaf Safaris guide and travellers signing together over coffee on the savannah." width="640" height="480" loading="lazy" decoding="async" />
        <img src="${uhuruSummitPhoto}" alt="Deaf Safaris climbers celebrating at Uhuru Peak summit sign." width="640" height="480" loading="lazy" decoding="async" />
        <img src="${kiliCampPhoto}" alt="High-altitude expedition tent beneath snow-capped Mount Kilimanjaro." width="640" height="480" loading="lazy" decoding="async" />
        <img src="${gallery1}" alt="Wild elephants walking across Tanzania's savannah." width="640" height="480" loading="lazy" decoding="async" />
      </div>
    </div>
  </div>

  <div class="lux-section lux-section--dark">
    <div class="lux-container">
      <header class="lux-head" style="margin-bottom: 0">
        <p class="lux-script" ${text('aboutPage.cta.eyebrow', 'Your next chapter')}</p>
        <h2 class="lux-title" ${html('aboutPage.cta.heading', 'Your Tanzania story starts with you.')}</h2>
        <p class="lux-lead" ${text(
          'aboutPage.cta.body',
          'Bring your Kilimanjaro dream, your safari wish list, and your sign language — our Arusha team will craft every step.',
        )}</p>
        <div class="lux-kili__cta-row">
          <a class="lux-btn" href="#enquiries">
            <span ${text('aboutPage.cta.button', 'Start my safari brief')}</span>
          </a>
        </div>
      </header>
    </div>
  </div>
</section>`;
}

export function initAboutPage() {
  return () => {};
}
