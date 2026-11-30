import { escapeHtml as e } from '../../utils/escapeHtml.js';

const icons = {
  route:
    '<path d="M4 5h11a4 4 0 0 1 0 8H9a4 4 0 0 0 0 8h11"/><circle cx="4" cy="5" r="2"/><path d="m17 18 3 3-3 3"/>',
  guide:
    '<path d="M3 4h7l2 2 2-2h7v16h-7l-2 2-2-2H3V4Zm9 2v16M6 8h3M15 8h3M6 12h3M15 12h3"/>',
  meals:
    '<path d="M5 2v7M2 2v5a3 3 0 0 0 6 0V2M5 10v12M18 2c-3 3-3 8 0 9h3V2h-3Zm3 9v11"/>',
  transfer:
    '<rect x="4" y="3" width="16" height="17" rx="3"/><path d="M4 11h16M8 3v8M16 3v8M7 16h1M16 16h1M7 20v2M17 20v2"/>',
  stay: '<path d="M3 21V5h18v16M7 21v-5h10v5M7 9h2M15 9h2M7 12h2M15 12h2"/>',
  care: '<path d="M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6l-9-4Zm-4 10 3 3 5-6"/>',
};

export function TripIcon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icons[name] || icons.route}</svg>`;
}

export function DestinationItinerary(guide, prefix) {
  return `<section class="destination-tour__band destination-tour__band--warm destination-page__chapter" id="${e(prefix)}-itinerary" tabindex="-1" aria-labelledby="${e(prefix)}-itinerary-heading">
    <div class="container">
      <p class="reference-eyebrow">The journey, at a glance</p>
      <h2 id="${e(prefix)}-itinerary-heading">How your visit could unfold</h2>
      <p class="destination-tour__section-lead">A draft visit flow, ready to shape around you. These are suggested stages, not a confirmed day-by-day itinerary.</p>
      <div class="destination-tour__itinerary">${guide.moments
        .map(
          (moment, index) => `<details class="destination-tour__stage" open>
            <summary><span class="destination-tour__stage-number"><small>Stage</small>${String(index + 1).padStart(2, '0')}</span><span>${e(moment)}</span><span class="destination-tour__toggle" aria-hidden="true"></span></summary>
            <div class="destination-tour__stage-body"><p>${e(guide.features[index][1])}</p>
              <div class="destination-tour__stage-note">${TripIcon(index === 2 ? 'care' : 'route')}<div><h3>Before this stage</h3><p>${e(guide.practical[index])}</p></div></div>
            </div>
          </details>`,
        )
        .join('')}</div>
    </div>
  </section>`;
}

export function DestinationInclusions(prefix) {
  const items = [
    [
      'route',
      'Activities & entrance fees',
      'Ask which visits, permits and entrance fees are included in your proposed route.',
    ],
    [
      'guide',
      'Guiding & communication',
      'Agree guiding arrangements, your preferred sign language and written or visual briefings.',
    ],
    [
      'meals',
      'Meals & drinking water',
      'Confirm meals, water arrangements and any dietary needs before choosing your plan.',
    ],
    [
      'transfer',
      'Transfers & transport',
      'Check pick-up points, vehicle arrangements, journey times and any additional transfer costs.',
    ],
    [
      'stay',
      'Accommodation',
      'Ask whether overnight stays are needed and which accommodation is included.',
    ],
    [
      'care',
      'Personal preparation',
      'Discuss access, walking conditions, equipment and the support your group needs.',
    ],
  ];
  return `<section class="destination-tour__band destination-tour__band--soft destination-page__chapter" id="${e(prefix)}-inclusions" tabindex="-1" aria-labelledby="${e(prefix)}-inclusions-heading"><div class="container">
    <p class="reference-eyebrow">A clear plan before you travel</p><h2 id="${e(prefix)}-inclusions-heading">Inclusions to confirm</h2>
    <p class="destination-tour__section-lead">Your personal proposal sets out what is included and excluded. Use these points to guide the conversation.</p>
    <div class="destination-tour__inclusions">${items.map(([icon, title, copy]) => `<article>${TripIcon(icon)}<div><h3>${e(title)}</h3><p>${e(copy)}</p></div></article>`).join('')}</div>
  </div></section>`;
}

export function DestinationStay(place, guide, prefix) {
  const overnight = guide.facts.find(([label]) => label === 'Accommodation');
  return `<section class="destination-tour__band destination-tour__band--teal destination-page__chapter" id="${e(prefix)}-stay" tabindex="-1" aria-labelledby="${e(prefix)}-stay-heading"><div class="container">
    <p class="reference-eyebrow">Room to rest</p><h2 id="${e(prefix)}-stay-heading">Where you could stay</h2>
    <div class="destination-tour__stay-grid">
      <div><p>${overnight ? `The current ${e(place.name)} listing describes ${e(overnight[1].toLowerCase())}. Confirm the overnight stops and facilities for your chosen route.` : 'Accommodation depends on your wider journey and whether this visit needs an overnight stop. Share your preferences when planning.'}</p><a class="button button--secondary" href="#enquiries" data-place-brief="${e(place.name)}">Discuss my stay <span aria-hidden="true">→</span></a></div>
      <div class="destination-tour__stay-card">${TripIcon('stay')}<div><h3>${overnight ? e(overnight[1]) : 'A stay that suits your journey'}</h3><p>Specific properties, room types, meals, access and availability are awaiting confirmation in your proposal.</p><span>Accommodation details to be confirmed</span></div></div>
    </div>
  </div></section>`;
}
