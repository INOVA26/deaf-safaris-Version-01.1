const trustHighlights = [
  {
    icon: 'sign_language',
    value: '4+ Sign Languages',
    label: 'ASL · BSL · TSL · Intl. Sign',
  },
  {
    icon: 'landscape',
    value: '7+ Iconic Parks',
    label: 'Safaris & Kilimanjaro',
  },
  {
    icon: 'verified_user',
    value: 'Deaf-Led Team',
    label: 'Based in Arusha, Tanzania',
  },
  {
    icon: 'forum',
    value: 'Direct Visual Care',
    label: 'WhatsApp Text & Video',
  },
];

export function TrustStrip() {
  return `
    <section id="trust-highlights" class="trust-strip" aria-label="Deaf Safaris highlights">
      <div class="trust-strip__inner">
        <ul class="trust-strip__list" role="list">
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
        </ul>
      </div>
    </section>
  `;
}
