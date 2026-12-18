const highlights = [
  {
    label: 'Expert Signing Guides',
    icon: `<path d="M12 2.5 4.5 6v5.5c0 4.8 3.2 9.1 7.5 10 4.3-.9 7.5-5.2 7.5-10V6L12 2.5Z" fill="currentColor" fill-opacity="0.12"/><path d="M12 2.5 4.5 6v5.5c0 4.8 3.2 9.1 7.5 10 4.3-.9 7.5-5.2 7.5-10V6L12 2.5Z"/><path d="m9.2 12.2 2 2 3.8-4.2"/>`,
  },
  {
    label: 'Hand-Picked Lodges, Camps & Hotels',
    icon: `<path d="M4 19.5 12 6l8 13.5H4Z" fill="currentColor" fill-opacity="0.12"/><path d="M2.5 19.5h19"/><path d="M4 19.5 12 6l8 13.5"/><path d="M9.5 19.5 12 14.5l2.5 5"/>`,
  },
  {
    label: 'Tailor-Made for Families, Honeymooners & Groups',
    icon: `<circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.12"/><circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.2 5.4-5.4 2.2 2.2-5.4 5.4-2.2Z"/>`,
  },
  {
    label: 'Affordable Packages, Uncompromising Quality',
    icon: `<path d="M6.5 4h11l3.5 5.5L12 20 3 9.5 6.5 4Z" fill="currentColor" fill-opacity="0.12"/><path d="M6.5 4h11l3.5 5.5L12 20 3 9.5 6.5 4Z"/><path d="M3 9.5h18"/>`,
  },
];

export function TrustStrip() {
  return `
    <section class="lux-highlights" aria-label="Deaf Safaris highlights">
      <div class="lux-container">
        <ul class="lux-highlights__row" role="list">
          ${highlights
            .map(
              (item) => `
            <li class="lux-highlights__pill">
              <svg class="lux-highlights__svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${item.icon}</svg>
              <span>${item.label}</span>
            </li>
          `,
            )
            .join('')}
        </ul>
      </div>
    </section>
  `;
}
