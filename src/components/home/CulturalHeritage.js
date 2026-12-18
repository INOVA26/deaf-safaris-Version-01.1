import arushaPhoto from '../../assets/images/destinations/arusha-1.jpg';
import chemkaPhoto from '../../assets/images/destinations/chemka-1.jpg';
import shangaPhoto from '../../assets/images/destinations/culture-1.jpg';
import maasaiPhoto from '../../assets/images/destinations/culture-2.jpg';
import tarangirePhoto from '../../assets/images/destinations/tarangire-1.jpg';
import galleryPhoto from '../../assets/images/destinations/culture-3.jpg';
import ernestPortrait from '../../assets/images/about-mountain-portrait.jpg';
import mikePortrait from '../../assets/images/mike-profile.png';
import kiliTeamPhoto from '../../assets/images/hero/hero-real-kili-team.jpg';

const dayTrips = [
  {
    tag: 'National Park',
    title: 'Arusha National Park Safari',
    copy: 'Forest giraffes, Momella Lakes, and guided walking safaris right near Arusha.',
    image: arushaPhoto,
    alt: 'Mount Meru and green savannah in Arusha National Park.',
    href: '#place-arusha',
  },
  {
    tag: 'Thermal Oasis',
    title: 'Chemka Hot Springs Retreat',
    copy: 'Swim in crystal-clear turquoise geothermal waters shaded by wild fig trees.',
    image: chemkaPhoto,
    alt: 'Turquoise geothermal pool at Chemka Hot Springs.',
    href: '#place-chemka',
  },
  {
    tag: 'Deaf Artisans',
    title: 'Shanga — Made by Deaf Hands',
    copy: 'Visit Arusha’s Deaf artisan workshop for glassblowing, beadwork, and signing together.',
    image: shangaPhoto,
    alt: 'Handmade beadwork and crafts by Tanzanian artisans.',
    href: '#place-culture',
  },
  {
    tag: 'Living Culture',
    title: 'Maasai Boma & Shuka Visit',
    copy: 'Wear traditional red shuka, learn Maasai heritage, and capture unforgettable portraits.',
    image: maasaiPhoto,
    alt: 'Maasai cultural heritage and traditional shuka in Arusha.',
    href: '#place-culture',
  },
  {
    tag: 'Wildlife Day Trip',
    title: 'Tarangire Elephants & Baobabs',
    copy: 'Full-day game drive among ancient baobab trees and Tanzania’s largest elephant herds.',
    image: tarangirePhoto,
    alt: 'Wild elephants walking past baobab trees in Tarangire.',
    href: '#place-tarangire',
  },
  {
    tag: 'Art & Craft',
    title: 'Arusha Artists & Vinyago Tour',
    copy: 'Explore Tingatinga painting studios, hand-carved vinyago sculptures, and local crafts.',
    image: galleryPhoto,
    alt: 'Colourful Tanzanian paintings and vinyago crafts in Arusha.',
    href: '#place-culture',
  },
];

const team = [
  {
    name: 'Ernest Josephat',
    role: 'Founder & CEO · Arusha',
    bio: 'Deaf-led pioneer crafting accessible Mount Kilimanjaro climbs and Tanzania safaris.',
    image: ernestPortrait,
    alt: 'Ernest Josephat smiling on snow near Kilimanjaro’s summit glaciers.',
  },
  {
    name: 'Mike',
    role: 'Senior Safari Guide',
    bio: 'Veteran Northern Circuit wildlife tracker sharing visual briefings in sign language.',
    image: mikePortrait,
    alt: 'Portrait of Mike, Senior Safari Guide at Deaf Safaris Tanzania.',
  },
  {
    name: 'Our Mountain Crew',
    role: 'WFR Kilimanjaro Specialists',
    bio: 'Certified Arusha guides, mountain cooks, and porters supporting every Uhuru Peak ascent.',
    image: kiliTeamPhoto,
    alt: 'Deaf Safaris mountain crew celebrating together on Mount Kilimanjaro.',
  },
];

export function CulturalHeritage() {
  return `
    <section
      id="cultural-heritage"
      class="lux-section fig-daytrips"
      aria-labelledby="cultural-heritage-heading"
    >
      <div class="lux-container">
        <header class="fig-daytrips__head">
          <p class="lux-script">Popular Tanzania Excursions</p>
          <h2 id="cultural-heritage-heading" class="lux-title">Day Trips</h2>
        </header>

        <div class="fig-daytrips__grid">
          ${dayTrips
            .map(
              (trip) => `
            <a class="fig-daytrip-card" href="${trip.href}">
              <img
                src="${trip.image}"
                alt="${trip.alt}"
                width="540"
                height="380"
                loading="lazy"
                decoding="async"
              />
              <span class="fig-daytrip-card__scrim" aria-hidden="true"></span>
              <div class="fig-daytrip-card__body">
                <span class="fig-daytrip-card__tag">${trip.tag}</span>
                <h3>${trip.title}</h3>
                <p>${trip.copy}</p>
              </div>
            </a>
          `,
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="lux-section fig-team" aria-labelledby="home-team-heading">
      <div class="lux-container">
        <header class="lux-head">
          <p class="lux-script">Meeting Our Team</p>
          <h2 id="home-team-heading" class="lux-title">
            Guided by Deaf &amp; Signing Local Experts
          </h2>
          <p class="lux-lead">
            From your first conversation in Arusha to the summit of Uhuru Peak and the plains of
            the Serengeti, every climb and safari is led directly by our own Tanzanian team in your
            preferred sign language.
          </p>
        </header>

        <div class="fig-team__grid">
          ${team
            .map(
              (member) => `
            <article class="fig-team__card">
              <div class="fig-team__photo">
                <img
                  src="${member.image}"
                  alt="${member.alt}"
                  width="480"
                  height="420"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div class="fig-team__body">
                <h3>${member.name}</h3>
                <p class="fig-team__role">${member.role}</p>
                <p class="fig-team__bio">${member.bio}</p>
              </div>
            </article>
          `,
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}
