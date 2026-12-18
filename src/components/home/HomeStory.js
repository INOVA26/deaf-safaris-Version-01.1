import storyPillarsPhoto from '../../assets/images/figma/story-pillars-photo.png';
import hakunaMatataEmblem from '../../assets/images/figma/hakuna-matata-emblem.png';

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
