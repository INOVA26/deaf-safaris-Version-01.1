import zebraCutout from '../../assets/images/zebra-cutout.jpg';
import readyBeachAerial from '../../assets/images/ready-beach-aerial.jpg';
import hakunaRafikiCutout from '../../assets/images/hakuna-rafiki-cutout.png';
import reasonSigningImg from '../../assets/images/hero/hero-real-safari-signing.jpg';
import reasonSerengetiImg from '../../assets/images/destinations/serengeti-1.jpg';
import reasonKiliImg from '../../assets/images/hero/hero-real-kili-team.jpg';
import reasonCultureImg from '../../assets/images/destinations/culture-1.jpg';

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
    num: '01',
    tag: 'Barrier-Free Guiding',
    title: 'Wildlife Shared in Your Sign Language',
    copy: 'Every lion track, bird call, and savannah story is guided directly in ASL, BSL, TSL, or International Sign — never filtered through an interpreter.',
    image: reasonSigningImg,
    alt: 'Deaf Safaris guide and travellers signing together across the Tanzanian savannah.',
  },
  {
    num: '02',
    tag: 'Iconic National Parks',
    title: 'Witness Africa’s Greatest Theatre',
    copy: 'Explore the endless plains of Serengeti, Ngorongoro’s volcanic crater floor, and Tarangire’s ancient baobabs at an unhurried, visual pace.',
    image: reasonSerengetiImg,
    alt: 'Golden savannah wildlife plains in Serengeti National Park, Tanzania.',
  },
  {
    num: '03',
    tag: 'Roof of Africa · 5,895 m',
    title: 'Summit Kilimanjaro Safely Together',
    copy: 'Trek to Uhuru Peak with WFR-certified mountain leaders, twice-daily oxygen checks, and clear visual briefings from trailhead to summit.',
    image: reasonKiliImg,
    alt: 'Deaf Safaris climbers celebrating together on Mount Kilimanjaro.',
  },
  {
    num: '04',
    tag: 'Culture & Comfort',
    title: 'Living Heritage & Hand-Picked Lodges',
    copy: 'Meet Deaf artisans at Shanga in Arusha, share warm portraits with Maasai hosts, and rest in carefully vetted safari lodges and camps.',
    image: reasonCultureImg,
    alt: 'Handmade beadwork and cultural connection at Shanga in Arusha, Tanzania.',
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

    <section class="fig-hakuna" aria-label="Hakuna Matata — Tanzania">
      <div class="lux-container fig-hakuna__layout">
        <div class="fig-hakuna__inner">
          <span class="fig-hakuna__kicker">Swahili Spirit of Tanzania</span>
          <p class="fig-hakuna__wordmark">Hakuna Matata</p>
          <p class="fig-hakuna__quote">
            “No worries — every trail, game drive, and summit moment is shared directly in your sign
            language.”
          </p>
        </div>
        <div class="fig-hakuna__art" aria-hidden="true">
          <img
            src="${hakunaRafikiCutout}"
            alt=""
            width="420"
            height="360"
            loading="lazy"
            decoding="async"
          />
        </div>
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
    <section class="lux-reasons lux-reasons--editorial" id="reasons-to-safari" aria-labelledby="reasons-safari-heading">
      <div class="lux-container lux-reasons__inner">
        <header class="lux-reasons__head">
          <p class="lux-reasons__eyebrow">Why Travel With Deaf Safaris</p>
          <h2 id="reasons-safari-heading">Reasons to Go on Safari</h2>
          <p class="lux-reasons__sub">
            Four moments that turn a trip to Tanzania into a deeply personal, barrier-free journey you will carry for life.
          </p>
        </header>

        <div class="lux-reasons-bento">
          ${safariReasons
            .map(
              (item) => `
            <article class="lux-reason-tile">
              <img
                src="${item.image}"
                alt="${item.alt}"
                width="800"
                height="600"
                loading="lazy"
                decoding="async"
              />
              <div class="lux-reason-tile__scrim" aria-hidden="true"></div>
              <div class="lux-reason-tile__content">
                <div class="lux-reason-tile__meta">
                  <span class="lux-reason-tile__num">${item.num}</span>
                  <span class="lux-reason-tile__tag">${item.tag}</span>
                </div>
                <h3>${item.title}</h3>
                <p>${item.copy}</p>
              </div>
            </article>
          `,
            )
            .join('')}
        </div>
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
