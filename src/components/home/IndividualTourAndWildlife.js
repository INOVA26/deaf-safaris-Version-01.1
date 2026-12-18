import leopardCutout from '../../assets/images/brand-icons/leopard-cutout.png';
import rhinoPhoto from '../../assets/images/destinations/ngorongoro-2.jpg';
import bigCatsPhoto from '../../assets/images/destinations/serengeti-3.jpg';
import elephantPhoto from '../../assets/images/destinations/tarangire-1.jpg';
import zebraPhoto from '../../assets/images/serval-wildlife/zebras.jpg';

const customSteps = [
  {
    num: '01',
    title: 'Contact Us',
    copy: 'Tell us your destinations, travel dates, preferred sign language, and personal pace for your dream Tanzania trip.',
    icon: 'backpack',
  },
  {
    num: '02',
    title: 'Get an Initial Consultation',
    copy: 'Ernest and our Arusha specialists design a clear visual itinerary tailored around your interests — no phone calls needed.',
    icon: 'support_agent',
  },
  {
    num: '03',
    title: 'Select the Best Offer',
    copy: 'Review transparent local Tanzanian pricing with hand-picked lodges, tented camps, or Kilimanjaro routes.',
    icon: 'public',
  },
  {
    num: '04',
    title: 'Prepare for Your Trip!',
    copy: 'Confirm your itinerary and arrive ready for a barrier-free safari with our Deaf-led guides and private 4×4 Land Cruisers.',
    icon: 'pets',
  },
];

const animals = [
  {
    name: 'Black Rhino',
    fact: 'One of Africa’s rarest Big Five icons, black rhinos reach up to 3.5 meters in length and weigh over 1.3 tons across Tanzania’s crater plains.',
    places: ['Ngorongoro Crater', 'Serengeti National Park'],
    image: rhinoPhoto,
    alt: 'Wildlife roaming the lush floor of Ngorongoro Crater in Tanzania.',
  },
  {
    name: 'Cheetah & Big Cats',
    fact: 'The fastest land animal on Earth can sprint up to 112 km/h across open savannahs, sharing the plains with lions and elusive leopards.',
    places: ['Serengeti National Park', 'Tarangire National Park'],
    image: bigCatsPhoto,
    alt: 'Big cats and wildlife resting in Serengeti National Park, Tanzania.',
  },
  {
    name: 'African Elephant',
    fact: 'True giants of the bush weighing 3 to 6 tons, Tanzanian elephant families gather in unforgettable herds beneath ancient baobab trees.',
    places: ['Tarangire National Park', 'Lake Manyara & Ngorongoro'],
    image: elephantPhoto,
    alt: 'Wild elephants walking past baobab trees in Tarangire National Park.',
  },
  {
    name: 'Plains Zebra',
    fact: 'Every zebra carries a one-of-a-kind stripe pattern. Hundreds of thousands move together across Tanzania’s endless Great Migration plains.',
    places: ['Serengeti National Park', 'Arusha & Ngorongoro'],
    image: zebraPhoto,
    alt: 'Plains zebras standing together on the Tanzanian savannah.',
  },
];

export function IndividualTour() {
  return `
    <section
      id="individual-tour"
      class="lux-custom-tour"
      aria-labelledby="individual-tour-heading"
    >
      <div class="lux-container lux-custom-tour__grid">
        <div class="lux-custom-tour__visual" aria-hidden="true">
          <svg class="lux-custom-tour__africa" viewBox="0 0 260 280" fill="none">
            <path
              d="M95 14h62l34 26 24 14 26 42-18 38-20 22-14 48-24 52-24 10-18-34-12-38-26-14-36-20-16-36 16-48 24-38 22-24Z"
              fill="url(#africaGoldGrad)"
            />
            <defs>
              <linearGradient id="africaGoldGrad" x1="30" y1="20" x2="230" y2="260" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#ffb800" />
                <stop offset="100%" stop-color="#d97706" />
              </linearGradient>
            </defs>
          </svg>
          <img
            class="lux-custom-tour__leopard"
            src="${leopardCutout}"
            alt=""
            width="460"
            height="460"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div class="lux-custom-tour__body">
          <h2 id="individual-tour-heading">Create Your Individual Tour</h2>
          <p class="lux-custom-tour__lead">
            If our standard programs do not suit your dates or pace, our Arusha team will craft an
            exclusive private safari or Kilimanjaro climb around you.
          </p>

          <ol class="lux-custom-tour__steps">
            ${customSteps
              .map(
                (step) => `
              <li class="lux-custom-tour__step">
                <span class="lux-custom-tour__icon" aria-hidden="true">
                  <span class="material-symbols-rounded">${step.icon}</span>
                </span>
                <div>
                  <h3>${step.num}. ${step.title}</h3>
                  <p>${step.copy}</p>
                </div>
              </li>
            `,
              )
              .join('')}
          </ol>
        </div>
      </div>
    </section>
  `;
}

export function AnimalsYouMeet() {
  return `
    <section
      id="animals-you-meet"
      class="lux-animals"
      aria-labelledby="animals-you-meet-heading"
    >
      <div class="lux-container">
        <header class="lux-animals__head">
          <h2 id="animals-you-meet-heading">Animals You’ll Meet</h2>
          <p>You will see Tanzania’s iconic wildlife up close in their natural habitat.</p>
        </header>

        <div class="lux-animals__grid">
          ${animals
            .map(
              (animal) => `
            <article class="lux-animal-card">
              <div class="lux-animal-card__media">
                <img
                  src="${animal.image}"
                  alt="${animal.alt}"
                  width="460"
                  height="420"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div class="lux-animal-card__body">
                <h3>${animal.name}</h3>
                <p class="lux-animal-card__fact">${animal.fact}</p>
                <p class="lux-animal-card__where">Best places to see:</p>
                <ul class="lux-animal-card__parks" role="list">
                  ${animal.places.map((p) => `<li>${p}</li>`).join('')}
                </ul>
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
