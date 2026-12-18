import arushaPhoto from '../../assets/images/destinations/arusha-1.jpg';
import tarangirePhoto from '../../assets/images/destinations/tarangire-1.jpg';
import ngorongoroPhoto from '../../assets/images/destinations/ngorongoro-1.jpg';
import manyaraPhoto from '../../assets/images/destinations/serengeti-2.jpg';
import chemkaPhoto from '../../assets/images/destinations/chemka-1.jpg';
import shangaPhoto from '../../assets/images/destinations/culture-1.jpg';
import ernestPortrait from '../../assets/images/about-mountain-portrait.jpg';
import mikePortrait from '../../assets/images/mike-profile.png';
import hyunePhoto from '../../assets/images/hero/hero-real-safari-signing.jpg';
import kiliTeamPhoto from '../../assets/images/hero/hero-real-kili-team.jpg';

const WHATSAPP_NUMBER = '255693442933';

const dayTrips = [
  {
    id: 'arusha-national-park',
    tag: 'National Park',
    duration: 'Full Day · 45 min from Arusha',
    title: 'Arusha National Park Day Trip',
    summary:
      'Montane forests, sparkling Momella Lakes, giraffes, colobus monkeys, and optional walking or canoe safaris beneath Mount Meru.',
    description:
      'Enjoy a full-day safari exploring Arusha National Park, a hidden gem at the foot of Mount Meru. The park offers diverse landscapes — from lush montane forests and sparkling Momella Lakes to open savannahs. Expect sightings of giraffes, buffalo, zebras, waterbucks, and black-and-white colobus monkeys, with optional armed-ranger walking safaris and Momella Lakes canoeing against stunning Mount Meru and Kilimanjaro backdrops.',
    highlights: [
      'Montane forest, Ngurdoto Crater & Momella Lakes',
      'Giraffes, buffalo, zebras & black-and-white colobus monkeys',
      'Optional armed-ranger walking safari & canoe excursion',
      'Rich lakeside birdlife with Mount Meru & Kilimanjaro views',
    ],
    schedule: [
      { time: '07:30', text: 'Hotel pickup in Arusha & visual sign-language briefing' },
      { time: '08:30', text: 'Game drive through montane forest & Ngurdoto Crater rim' },
      { time: '13:00', text: 'Scenic picnic lunch overlooking the Momella Lakes' },
      { time: '14:30', text: 'Afternoon wildlife drive or guided walking safari; return ~17:00' },
    ],
    image: arushaPhoto,
    alt: 'Mount Meru and green savannah in Arusha National Park.',
  },
  {
    id: 'tarangire-national-park',
    tag: 'Wildlife Safari',
    duration: 'Full Day · 2 hrs from Arusha',
    title: 'Tarangire National Park Day Trip',
    summary:
      'Giant ancient baobab trees, northern Tanzania’s largest elephant herds, and unforgettable game drives along the Tarangire River.',
    description:
      'Discover the wonders of Tarangire on a full-day safari from Arusha. Famous for its giant ancient baobab trees and the largest elephant herds in northern Tanzania, the park offers unforgettable game drives along the Tarangire River. Spot lions, giraffes, zebras, wildebeest, and over 500 bird species across golden savannah landscapes before returning to Arusha in the evening.',
    highlights: [
      'Northern Tanzania’s largest elephant herds up close',
      'Iconic ancient baobab tree landscapes & river valleys',
      'Lions, giraffes, zebras, wildebeest & 500+ bird species',
      'Private pop-up roof 4×4 Land Cruiser with signing guide',
    ],
    schedule: [
      { time: '06:30', text: 'Early Arusha departure through scenic Maasai steppe' },
      { time: '09:00', text: 'Morning game drive along the elephant-lined Tarangire River' },
      { time: '13:00', text: 'Picnic lunch at a shaded riverside viewpoint' },
      { time: '14:30', text: 'Baobab plains wildlife tracking; return to Arusha ~18:30' },
    ],
    image: tarangirePhoto,
    alt: 'Wild elephants walking past baobab trees in Tarangire National Park.',
  },
  {
    id: 'ngorongoro-crater',
    tag: 'Big Five Wonder',
    duration: 'Full Day · World’s Largest Caldera',
    title: 'Ngorongoro Crater Day Trip',
    summary:
      'Descend 600 meters into the world’s largest unbroken caldera for Big Five sightings, rare black rhinos, and crater-floor picnic lunch.',
    description:
      'Embark on a full-day adventure to the world’s largest unbroken volcanic caldera — the Ngorongoro Crater. Descend 600 meters into this natural wonder to witness one of Africa’s most diverse wildlife havens. Spot the Big Five, including the rare black rhino, alongside lions, elephants, wildebeest, zebras, and hippos in lush crater landscapes, followed by a scenic picnic lunch on the crater floor before returning to Arusha in the evening.',
    highlights: [
      '600 m descent into the UNESCO Ngorongoro Crater floor',
      'High Big Five density including rare endangered black rhino',
      'Hippo pools, flamingos, lions & vast savannah herds',
      'Hot or packed picnic lunch beside Ngoitokitok Hippo Pool',
    ],
    schedule: [
      { time: '06:00', text: 'Early pickup from Arusha toward the Ngorongoro highlands' },
      { time: '09:30', text: 'Crater rim overlook & descent to the 600 m caldera floor' },
      { time: '13:00', text: 'Picnic lunch by the hippo pool with panoramic views' },
      { time: '14:30', text: 'Afternoon Big Five game drive; return to Arusha ~19:00' },
    ],
    image: ngorongoroPhoto,
    alt: 'Wildlife and safari Land Cruisers inside Ngorongoro Crater.',
  },
  {
    id: 'lake-manyara',
    tag: 'Rift Valley Gem',
    duration: 'Full Day · 2 hrs from Arusha',
    title: 'Lake Manyara National Park Day Trip',
    summary:
      'Lush groundwater forest, dramatic Rift Valley escarpment, famous tree-climbing lions, flamingos, hippos, and 400+ bird species.',
    description:
      'Set out on a full-day safari to Lake Manyara, a park famous for its lush groundwater forest, shimmering soda lake, and dramatic Rift Valley escarpment. Discover Manyara’s legendary tree-climbing lions, large elephant herds, and lively troops of baboons alongside hippo pools, pink flamingos, and over 400 bird species packed into one remarkably diverse park before heading back to Arusha in the evening.',
    highlights: [
      'Lush groundwater forest & dramatic Rift Valley cliffs',
      'Famous tree-climbing lions, elephants & baboon troops',
      'Hippo pools, flamingos & over 400 recorded bird species',
      'Compact, scenic full-day route ideal for families & photographers',
    ],
    schedule: [
      { time: '07:00', text: 'Depart Arusha along the Great Rift Valley scenic road' },
      { time: '09:30', text: 'Groundwater forest drive & baboon/blue-monkey viewing' },
      { time: '13:00', text: 'Lunch overlooking the soda lake & flamingo shoreline' },
      { time: '14:30', text: 'Acacia woodland lion search & hippo pool; return ~18:00' },
    ],
    image: manyaraPhoto,
    alt: 'Wildlife roaming the lush plains and acacia woodlands of Lake Manyara.',
  },
  {
    id: 'chemka-hot-springs',
    tag: 'Thermal Oasis',
    duration: 'Full Day · 1.5 hrs from Arusha',
    title: 'Chemka Hot Springs Retreat',
    summary:
      'Unwind and swim in crystal-clear turquoise geothermal waters shaded by wild fig trees — perfect before or after Kilimanjaro.',
    description:
      'Escape the dust of the trails for a relaxing full-day retreat at Kikuletwa (Chemka) Hot Springs. Nestled among towering fig trees and desert savannah, these naturally warm, crystal-clear turquoise geothermal pools are ideal for swimming, floating, and unwinding after a Kilimanjaro climb or safari. Enjoy a freshly prepared local lunch and unhurried visual storytelling with your signing guide.',
    highlights: [
      'Crystal-clear, naturally warm turquoise geothermal pools',
      'Shaded wild fig-tree oasis & rope swing',
      'Fresh local lunch & chilled drinking water included',
      'Ideal recovery day after a Mount Kilimanjaro summit',
    ],
    schedule: [
      { time: '09:00', text: 'Relaxed morning pickup from your Arusha hotel' },
      { time: '10:30', text: 'Arrive at Chemka Oasis — swim, float & unwind' },
      { time: '13:00', text: 'Freshly prepared Tanzanian lunch under the fig trees' },
      { time: '15:30', text: 'Scenic late-afternoon drive back to Arusha' },
    ],
    image: chemkaPhoto,
    alt: 'Crystal-clear turquoise geothermal waters at Chemka Hot Springs.',
  },
  {
    id: 'shanga-maasai-arusha-culture',
    tag: 'Deaf & Cultural Heritage',
    duration: 'Half or Full Day · Arusha',
    title: 'Shanga, Maasai & Arusha Artists Tour',
    summary:
      'Connect with Deaf artisans at Shanga, wear traditional Maasai shuka for cultural portraits, and explore Arusha’s vinyago & Tingatinga studios.',
    description:
      'Experience the living heart of Arusha through a deeply personal, barrier-free cultural day trip. Begin at Shanga — Arusha’s celebrated social enterprise where Deaf and disabled Tanzanian artisans handcraft recycled glassware, beadwork, and woven textiles — signing directly with the makers. Continue to an authentic Maasai cultural experience where you can wear traditional shuka and capture portraits, followed by Arusha’s Tingatinga painters and hand-carved vinyago wood sculptures.',
    highlights: [
      'Visit Shanga — sign directly with Tanzanian Deaf artisans',
      'Glassblowing, beadwork & recycled textile demonstrations',
      'Maasai cultural welcome, traditional shuka & portrait moments',
      'Arusha Tingatinga painting studios & hand-carved vinyago crafts',
    ],
    schedule: [
      { time: '09:00', text: 'Arusha pickup & welcome visit to Shanga Deaf artisan studios' },
      { time: '11:30', text: 'Arusha artists, Tingatinga gallery & vinyago craft walk' },
      { time: '13:00', text: 'Traditional Tanzanian lunch in Arusha' },
      { time: '14:30', text: 'Maasai cultural visit, shuka experience & photo session' },
    ],
    image: shangaPhoto,
    alt: 'Handmade beadwork and cultural crafts by Tanzanian artisans in Arusha.',
  },
];

const team = [
  {
    name: 'Ernest Josephat',
    role: 'Founder & CEO',
    bio: 'Deaf-led pioneer in Arusha crafting accessible Kilimanjaro climbs and private Tanzania safaris.',
    image: ernestPortrait,
    alt: 'Ernest Josephat smiling on snow near Kilimanjaro’s summit glaciers.',
  },
  {
    name: 'Mike',
    role: 'Senior Safari Guide',
    bio: 'Veteran Northern Circuit wildlife tracker sharing rich visual briefings directly in sign language.',
    image: mikePortrait,
    alt: 'Portrait of Mike, Senior Safari Guide at Deaf Safaris Tanzania.',
  },
  {
    name: 'Hyune',
    role: 'Digital & Media',
    bio: 'Visual storyteller capturing barrier-free Tanzania journeys and guiding international guests online.',
    image: hyunePhoto,
    alt: 'Deaf Safaris team and guests sharing stories in sign language on safari.',
  },
  {
    name: 'Our Mountain Crew',
    role: 'WFR Kilimanjaro Guides',
    bio: 'Certified Arusha guides, mountain cooks, and porters supporting every safe Uhuru Peak summit.',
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
        <header class="lux-head fig-daytrips__head">
          <p class="lux-script">Popular Tanzania Excursions</p>
          <h2 id="cultural-heritage-heading" class="lux-title">Day Trips From Arusha</h2>
          <p class="lux-lead">
            Short on time or adding an extra adventure before your climb? Every full-day excursion
            includes a private 4×4 Land Cruiser, Deaf-led signing guide, and picnic lunch.
          </p>
        </header>

        <div class="fig-daytrips__grid">
          ${dayTrips
            .map(
              (trip) => `
            <article class="lux-dt-card">
              <div class="lux-dt-card__media">
                <img
                  src="${trip.image}"
                  alt="${trip.alt}"
                  width="540"
                  height="360"
                  loading="lazy"
                  decoding="async"
                />
                <span class="lux-dt-card__pill">${trip.duration}</span>
              </div>
              <div class="lux-dt-card__body">
                <span class="lux-dt-card__tag">${trip.tag}</span>
                <h3>${trip.title}</h3>
                <p>${trip.summary}</p>
                <div class="lux-dt-card__foot">
                  <button
                    type="button"
                    class="lux-dt-card__btn"
                    data-daytrip-open="${trip.id}"
                  >
                    <span>Explore Details</span>
                    <span class="material-symbols-rounded" aria-hidden="true">arrow_forward</span>
                  </button>
                </div>
              </div>
            </article>
          `,
            )
            .join('')}
        </div>
      </div>

      <div
        class="lux-dt-modal"
        id="daytrip-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="daytrip-modal-title"
        hidden
      >
        <div class="lux-dt-modal__backdrop" data-daytrip-close></div>
        <div class="lux-dt-modal__sheet" role="document">
          <button
            type="button"
            class="lux-dt-modal__close"
            data-daytrip-close
            aria-label="Close day trip details"
          >
            <span class="material-symbols-rounded" aria-hidden="true">close</span>
          </button>
          <div class="lux-dt-modal__content" data-daytrip-content></div>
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
              <div class="fig-team__info">
                <h3>${member.name}</h3>
                <p class="fig-team__role">${member.role}</p>
                <p class="fig-team__bio">${member.bio}</p>
              </div>
            </article>
          `,
            )
            .join('')}
        </div>

        <div class="fig-team__cta">
          <a class="lux-btn lux-btn--outline" href="#about">Meet the Full Team</a>
        </div>
      </div>
    </section>
  `;
}

export function initCulturalHeritage() {
  const section = document.querySelector('#cultural-heritage');
  const modal = document.querySelector('#daytrip-modal');
  const content = modal?.querySelector('[data-daytrip-content]');
  if (!section || !modal || !content) return () => {};

  let lastTrigger = null;

  const renderDetail = (trip) => {
    const waText = encodeURIComponent(
      `Hello Deaf Safaris Tanzania! I would like details and pricing for the ${trip.title}.`,
    );
    return `
      <div class="lux-dt-modal__hero">
        <img src="${trip.image}" alt="${trip.alt}" width="960" height="460" />
        <div class="lux-dt-modal__hero-scrim" aria-hidden="true"></div>
        <div class="lux-dt-modal__hero-text">
          <span class="lux-dt-modal__tag">${trip.tag} · ${trip.duration}</span>
          <h2 id="daytrip-modal-title">${trip.title}</h2>
        </div>
      </div>
      <div class="lux-dt-modal__body">
        <p class="lux-dt-modal__desc">${trip.description}</p>

        <div class="lux-dt-modal__cols">
          <div class="lux-dt-modal__box">
            <h3>Trip Highlights</h3>
            <ul class="lux-dt-modal__list" role="list">
              ${trip.highlights
                .map(
                  (item) =>
                    `<li><span class="material-symbols-rounded" aria-hidden="true">check_circle</span><span>${item}</span></li>`,
                )
                .join('')}
            </ul>
          </div>

          <div class="lux-dt-modal__box">
            <h3>Sample Day Flow</h3>
            <ol class="lux-dt-modal__timeline">
              ${trip.schedule
                .map((step) => `<li><strong>${step.time}</strong><span>${step.text}</span></li>`)
                .join('')}
            </ol>
          </div>
        </div>

        <div class="lux-dt-modal__inclusions">
          <span><strong>Included:</strong> Private 4×4 Land Cruiser · Deaf-Led Signing Guide (ASL, BSL, TSL, Int’l Sign) · Park Fees · Picnic Lunch · Bottled Water</span>
        </div>

        <div class="lux-dt-modal__actions">
          <a class="lux-btn" href="#booking-request" data-daytrip-book>Book This Day Trip</a>
          <a
            class="lux-btn lux-btn--outline"
            href="https://wa.me/${WHATSAPP_NUMBER}?text=${waText}"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp +255 693 442 933
          </a>
        </div>
      </div>
    `;
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    lastTrigger?.focus?.();
  };

  const openModal = (tripId, trigger) => {
    const trip = dayTrips.find((t) => t.id === tripId);
    if (!trip) return;
    lastTrigger = trigger || null;
    content.innerHTML = renderDetail(trip);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modal.querySelector('.lux-dt-modal__close')?.focus();
  };

  const onSectionClick = (event) => {
    const openBtn = event.target.closest('[data-daytrip-open]');
    if (openBtn) {
      openModal(openBtn.dataset.daytripOpen, openBtn);
      return;
    }
    if (event.target.closest('[data-daytrip-close]') || event.target.closest('[data-daytrip-book]')) {
      closeModal();
    }
  };

  const onKeyDown = (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  };

  section.addEventListener('click', onSectionClick);
  document.addEventListener('keydown', onKeyDown);

  return () => {
    section.removeEventListener('click', onSectionClick);
    document.removeEventListener('keydown', onKeyDown);
    document.body.style.overflow = '';
  };
}
