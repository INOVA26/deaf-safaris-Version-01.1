import storyPillarsPhoto from '../../assets/images/figma/story-pillars-photo.png';
import storyPillarsMask from '../../assets/images/figma/story-pillars-mask.svg';
import hakunaMatataEmblem from '../../assets/images/figma/hakuna-matata-emblem.png';

const whyItems = [
  {
    title: 'Expert Signing Guides',
    copy: 'Deaf-led Tanzanian guides fluent in ASL, BSL, TSL, and International Sign for zero communication barriers.',
    icon: `<path d="M12 2.5 4.5 6v5.5c0 4.8 3.2 9.1 7.5 10 4.3-.9 7.5-5.2 7.5-10V6L12 2.5Z"/><path d="m9.2 12.2 2 2 3.8-4.2"/>`,
  },
  {
    title: 'Hand-Picked Lodges & Camps',
    copy: 'Carefully vetted safari lodges, tented camps, and Arusha hotels chosen for comfort, warmth, and visual care.',
    icon: `<path d="M2.5 19.5h19"/><path d="M4 19.5 12 6l8 13.5"/><path d="M9.5 19.5 12 14.5l2.5 5"/>`,
  },
  {
    title: 'Tailor-Made Safaris',
    copy: 'Private itineraries crafted for families, honeymooners, solo travellers, and groups at your own pace.',
    icon: `<circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.2 5.4-5.4 2.2 2.2-5.4 5.4-2.2Z"/>`,
  },
  {
    title: 'Affordable Quality',
    copy: 'Transparent local Arusha pricing with WFR mountain safety, bottled oxygen, and uncompromising service.',
    icon: `<path d="M6.5 4h11l3.5 5.5L12 20 3 9.5 6.5 4Z"/><path d="M3 9.5h18"/>`,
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
        <div class="fig-pillars-mask" style="--pillars-mask: url('${storyPillarsMask}')">
          <img
            src="${storyPillarsPhoto}"
            alt="Deaf Safaris Land Cruiser spare wheel cover on the Tanzanian savannah."
            width="530"
            height="441"
            loading="lazy"
            decoding="async"
          />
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
                <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" focusable="false">${item.icon}</svg>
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
