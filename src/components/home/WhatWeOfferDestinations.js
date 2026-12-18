import kiliCampPhoto from '../../assets/images/hero/hero-real-kili-camp.jpg';
import culturePhoto from '../../assets/images/destinations/culture-2.jpg';
import serengetiPhoto from '../../assets/images/destinations/serengeti-2.jpg';
import ngorongoroPhoto from '../../assets/images/destinations/ngorongoro-2.jpg';

const items = [
  {
    name: 'Kilimanjaro',
    copy: 'Summit Africa’s highest peak at 5,895 m with WFR-certified signing guides and steady acclimatization.',
    image: kiliCampPhoto,
    alt: 'Snow-capped Mount Kilimanjaro towering above an expedition tent.',
    href: '#place-kilimanjaro',
  },
  {
    name: 'Safaris & Culture Walking',
    copy: 'Meet Deaf artisans at Shanga, dress in Maasai shuka, and walk through Arusha’s living heritage.',
    image: culturePhoto,
    alt: 'Maasai cultural heritage and walking safari experience in Arusha.',
    href: '#place-culture',
  },
  {
    name: 'Serengeti Plains',
    copy: 'Witness the Great Migration and big cats across endless golden savannahs in a private 4×4 Cruiser.',
    image: serengetiPhoto,
    alt: 'Acacia tree on the open golden plains of Serengeti National Park.',
    href: '#place-serengeti',
  },
  {
    name: 'Ngorongoro Crater',
    copy: 'Descend into the world’s largest intact volcanic caldera to spot black rhinos, lions, and flamingos.',
    image: ngorongoroPhoto,
    alt: 'Wildlife roaming the lush floor of Ngorongoro Crater in Tanzania.',
    href: '#place-ngorongoro',
  },
];

export function WhatWeOfferDestinations() {
  return `
    <section
      id="what-we-offer"
      class="fig-dest"
      aria-labelledby="what-we-offer-heading"
    >
      <div class="lux-container">
        <header class="lux-head">
          <p class="lux-script">Destinations Safaris</p>
          <h2 id="what-we-offer-heading" class="lux-title">
            Iconic Destinations Across Tanzania
          </h2>
        </header>
      </div>

      <div class="fig-dest__strip">
        ${items
          .map(
            (item) => `
          <a class="fig-dest__tile" href="${item.href}">
            <img
              src="${item.image}"
              alt="${item.alt}"
              width="520"
              height="680"
              loading="lazy"
              decoding="async"
            />
            <span class="fig-dest__scrim" aria-hidden="true"></span>
            <div class="fig-dest__body">
              <h3>${item.name}</h3>
              <p>${item.copy}</p>
            </div>
          </a>
        `,
          )
          .join('')}
      </div>
    </section>
  `;
}

export function initWhatWeOfferDestinations() {
  return () => {};
}
