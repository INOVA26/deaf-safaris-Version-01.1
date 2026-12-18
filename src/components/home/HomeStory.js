import storyPillarsPhoto from '../../assets/images/figma/story-pillars-photo.png';
import hakunaMatataEmblem from '../../assets/images/figma/hakuna-matata-emblem.png';
import zebraCutout from '../../assets/images/zebra-cutout.jpg';
import reasonsBlackSand from '../../assets/images/reasons-black-sand.jpg';
import readyBeachAerial from '../../assets/images/ready-beach-aerial.jpg';

const whyItems = [
  {
    title: 'Expert Signing Guides',
    copy: 'Deaf-led Tanzanian guides fluent in ASL, BSL, TSL, and International Sign for zero communication barriers.',
    icon: 'sign_language',
  },
  {
    title: 'Hand-Picked Lodges & Camps',
    copy: 'Carefully vetted safari lodges, tented camps, and Arusha hotels chosen for comfort, warmth, and visual care.',
    icon: 'camping',
  },
  {
    title: 'Tailor-Made Safaris',
    copy: 'Private itineraries crafted for families, honeymooners, solo travellers, and groups at your own pace.',
    icon: 'explore',
  },
  {
    title: 'Affordable Quality',
    copy: 'Transparent local Arusha pricing with WFR mountain safety, bottled oxygen, and uncompromising service.',
    icon: 'workspace_premium',
  },
];

const safariReasons = [
  {
    title: 'Experience',
    copy: 'Go beyond the main streets to experience Tanzania’s wildlife, mountains, and living cultures directly in ASL, BSL, TSL, or International Sign.',
    svg: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8l24 32M36 8L12 40"/><ellipse cx="24" cy="24" rx="8.5" ry="13" fill="#141210"/><path d="M24 11v26M16 20h16M16 28h16M19 15l10 18M29 15L19 33"/></svg>`,
  },
  {
    title: 'Escape',
    copy: 'Leave the bustle of big cities behind and step closer to untouched savannahs, volcanic craters, and alpine trails.',
    svg: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 41c1.5-5 1.8-12 1-19m8 19c-1.5-5-1.8-12-1-19"/><path d="M14 41h20"/><path d="M20 22c-5-1-8-4-7-8 1-3 4-4 7-4 1-3 7-3 8 0 3 0 6 1 7 4 1 4-2 7-7 8"/><path d="M24 16v8m-3-5l3 3 3-3"/></svg>`,
  },
  {
    title: 'See',
    copy: 'Witness the Big Five, elephant herds, and Great Migration up close through unhurried, deeply visual storytelling.',
    svg: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 14c-3-2-6 1-5 5-3 3-2 9 1 12 1 5 6 9 14 9s13-4 14-9c3-3 4-9 1-12 1-4-2-7-5-5-3-4-17-4-20 0z"/><path d="M18 22h2m8 0h2"/><path d="M21 28l3 2 3-2m-3 2v4m-4-1c2 2 6 2 8 0"/></svg>`,
  },
  {
    title: 'Stay',
    copy: 'Rest in hand-picked safari lodges, luxury tented camps, and Arusha hotels chosen for warmth, comfort, and attentive care.',
    svg: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 39l10-25 10 25"/><path d="M8 39h32"/><path d="M19 39l5-12 5 12"/><path d="M24 14V9m-3 2h6"/></svg>`,
  },
  {
    title: 'Travel',
    copy: 'Explore with our own Deaf-led Tanzanian guides, private 4×4 Land Cruisers, and WFR-certified Kilimanjaro specialists.',
    svg: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 9h10l6 6 5 3-3 7-4 4-3 10-5 2-4-8-2-6-6-2-2-6 4-7 4-3z"/><path d="M35 31c1 2 1 5-1 6"/></svg>`,
  },
];

export function About() {
  return `
    <section class="lux-section lux-story-minimal" id="our-story" aria-labelledby="about-heading">
      <div class="lux-container lux-story-minimal__inner">
        <p class="lux-story-minimal__script">Our Story</p>
        <p class="lux-story-minimal__sub">Deaf-Led Safaris &amp; Kilimanjaro Climbs</p>
        <h2 id="about-heading" class="lux-story-minimal__title">
          Your Gateway to Unforgettable Tanzania Journeys
        </h2>
        <p class="lux-story-minimal__copy">
          Founded in Arusha by CEO Ernest Josephat with a passion for exploration and a commitment
          to exceptional service, Deaf Safaris brings you face-to-face with Africa’s wildlife,
          mountains, and cultures — with zero communication barriers. Every briefing, game drive,
          and summit moment is guided directly in ASL, BSL, TSL, or International Sign.
        </p>
        <a class="fig-story-link" href="#about">Deaf Safaris Story</a>
      </div>
    </section>

    <section class="fig-story-split" aria-label="Who We Are">
      <div class="lux-container fig-story-split__grid">
        <div class="fig-pillars-mask">
          <svg
            class="fig-pillars-svg"
            viewBox="0 0 530 442"
            role="img"
            aria-label="Deaf Safaris Land Cruiser spare wheel covers on the Tanzanian savannah."
          >
            <defs>
              <clipPath id="story-pillars-clip">
                <rect x="0" y="16.32" width="169.7" height="348.55" rx="14" />
                <rect x="180.15" y="0" width="169.7" height="395.54" rx="14" />
                <rect x="360.3" y="103.13" width="169.7" height="338.1" rx="14" />
              </clipPath>
            </defs>
            <image
              href="${storyPillarsPhoto}"
              x="-24"
              y="-36"
              width="578"
              height="510"
              preserveAspectRatio="xMidYMax slice"
              clip-path="url(#story-pillars-clip)"
            />
          </svg>
        </div>
        <div class="fig-story-split__copy">
          <p class="lux-story-minimal__script">Who We Are</p>
          <h3 class="fig-story-split__heading">Not Just the Destination, But the Journey Itself</h3>
          <p>
            At Deaf Safaris, we believe travel is never just about reaching a destination — it is
            about every shared moment along the way. Based in Kaloleni, Arusha, our local Deaf and
            signing team plans and leads every Kilimanjaro ascent and Northern Circuit safari
            personally.
          </p>
        </div>
      </div>
    </section>

    <section class="fig-hakuna" aria-label="Hakuna Matata — Tanzania">
      <div class="lux-container fig-hakuna__inner">
        <img
          src="${hakunaMatataEmblem}"
          alt="Hakuna Matata — no worries, enjoy your Tanzania safari journey."
          width="380"
          height="232"
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>

    <section class="lux-zebra-band" aria-labelledby="visual-safaris-heading">
      <div class="lux-zebra-band__grid">
        <div class="lux-zebra-band__copy">
          <h2 id="visual-safaris-heading">Visual, Barrier-Free Safaris</h2>
          <div class="lux-zebra-band__dots" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </div>
          <p>
            Every journey with Deaf Safaris is crafted from the ground up for Deaf, Hard-of-Hearing,
            and visual travellers. From your first message in Arusha to tracking wildlife across the
            Serengeti and standing on Uhuru Peak, your private 4×4 Land Cruiser and mountain team
            communicate directly in ASL, BSL, TSL, or International Sign — personal, unhurried, and
            completely free of barriers.
          </p>
          <a class="lux-btn lux-zebra-band__cta" href="#about">Learn More</a>
        </div>
        <div class="lux-zebra-band__media">
          <img
            src="${zebraCutout}"
            alt="High-contrast studio profile portrait of a Tanzanian Plains Zebra."
            width="960"
            height="720"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  `;
}

export function WhyDeafSafaris() {
  return `
    <section class="lux-section fig-why" id="why-deaf-safaris" aria-labelledby="why-deaf-safaris-heading">
      <div class="lux-container">
        <header class="fig-why__head">
          <p class="fig-why__eyebrow">Why Choose Us</p>
          <h2 id="why-deaf-safaris-heading" class="lux-title">
            The Deaf Safaris Difference
          </h2>
        </header>

        <ul class="fig-why__grid" role="list">
          ${whyItems
            .map(
              (item) => `
            <li class="fig-why__item">
              <span class="fig-why__icon" aria-hidden="true">
                <span class="material-symbols-rounded">${item.icon}</span>
              </span>
              <h3>${item.title}</h3>
              <p>${item.copy}</p>
            </li>
          `,
            )
            .join('')}
        </ul>
      </div>
    </section>
  `;
}

export function ReasonsAndReady() {
  return `
    <section class="lux-reasons" id="reasons-to-safari" aria-labelledby="reasons-safari-heading">
      <img class="lux-reasons__bg" src="${reasonsBlackSand}" alt="" aria-hidden="true" width="1600" height="1067" loading="lazy" decoding="async" />
      <div class="lux-container lux-reasons__inner">
        <header class="lux-reasons__head">
          <h2 id="reasons-safari-heading">Reasons to Go on Safari</h2>
          <div class="lux-reasons__dots" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </div>
        </header>

        <ul class="lux-reasons__grid" role="list">
          ${safariReasons
            .map(
              (item) => `
            <li class="lux-reasons__card">
              <span class="lux-reasons__icon" aria-hidden="true">${item.svg}</span>
              <h3>${item.title}</h3>
              <p>${item.copy}</p>
            </li>
          `,
            )
            .join('')}
        </ul>
      </div>
    </section>

    <section class="lux-ready-banner" aria-labelledby="ready-safari-heading">
      <img class="lux-ready-banner__bg" src="${readyBeachAerial}" alt="" aria-hidden="true" width="1600" height="1200" loading="lazy" decoding="async" />
      <div class="lux-ready-banner__veil" aria-hidden="true"></div>
      <div class="lux-container lux-ready-banner__inner">
        <div class="lux-ready-banner__content">
          <h2 id="ready-safari-heading">Ready to Go on a Safari?</h2>
          <div class="lux-ready-banner__dots" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </div>
          <p>
            Press the button and get a tailored offer with the best local Arusha pricing on your
            selected safari or Kilimanjaro climb!
          </p>
          <a class="lux-btn lux-ready-banner__cta" href="#booking-request">Request a Quote</a>
        </div>
      </div>
    </section>
  `;
}
