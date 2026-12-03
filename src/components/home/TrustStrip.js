const trustHighlights = [
  {
    icon: 'sign_language',
    value: 'Sign Language Guides',
    label: 'ASL · BSL · TSL · Intl. Sign',
  },
  {
    icon: 'verified_user',
    value: 'WFR-Certified Guides',
    label: 'Wilderness First Responder',
  },
  {
    icon: 'air',
    value: 'Oxygen on Every Climb',
    label: 'Kilimanjaro Safety Standard',
  },
  {
    icon: 'tune',
    value: '100% Tailor-Made',
    label: 'Built Around Your Pace',
  },
  {
    icon: 'star',
    value: '5-Star Rated',
    label: 'Trusted Traveller Reviews',
  },
];

function renderItems(duplicate = false) {
  return `<ul class="trust-strip__list${duplicate ? ' trust-strip__list--clone' : ''}" role="list"${duplicate ? ' aria-hidden="true"' : ''}>
    ${trustHighlights
      .map(
        ({ icon, value, label }) => `
      <li class="trust-strip__item">
        <span class="trust-strip__icon-wrap" aria-hidden="true">
          <span class="material-symbols-rounded trust-strip__icon">${icon}</span>
        </span>
        <div class="trust-strip__text">
          <strong>${value}</strong>
          <span>${label}</span>
        </div>
      </li>`,
      )
      .join('')}
  </ul>`;
}

export function TrustStrip() {
  return `
    <section id="trust-highlights" class="trust-strip" aria-label="Deaf Safaris highlights">
      <div class="trust-strip__viewport">
        <div class="trust-strip__track">
          ${renderItems(false)}
          ${renderItems(true)}
        </div>
      </div>
    </section>
  `;
}
