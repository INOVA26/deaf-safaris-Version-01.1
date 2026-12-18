const highlights = [
  {
    num: '01',
    title: 'Expert Guides',
    detail: 'Deaf-led local guides fluent in ASL, BSL, TSL & International Sign.',
    icon: `<path d="M12 2 4 6v6c0 5 3.4 9.3 8 10 4.6-.7 8-5 8-10V6l-8-4Z"/><path d="m9 12 2 2 4-4"/>`,
  },
  {
    num: '02',
    title: 'Hand-Picked Lodges, Camps & Hotels',
    detail: 'Carefully vetted stays combining comfort, warmth, and visual care.',
    icon: `<path d="M3 20h18"/><path d="M5 20 12 6l7 14"/><path d="M9.5 20 12 14.5 14.5 20"/>`,
  },
  {
    num: '03',
    title: 'Tailor-Made Safaris',
    detail: 'Private itineraries for families, honeymooners, solo travellers & groups.',
    icon: `<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z"/>`,
  },
  {
    num: '04',
    title: 'Affordable Without Compromise',
    detail: 'Transparent local Arusha rates with uncompromising mountain & safari quality.',
    icon: `<path d="M6 3h12l4 6-10 12L2 9l4-6Z"/><path d="M2 9h20"/><path d="m12 21 4-12-4-6-4 6 4 12Z"/>`,
  },
];

export function TrustStrip() {
  return `
    <section class="lux-highlights" aria-label="Deaf Safaris highlights">
      <div class="lux-container">
        <ul class="lux-highlights__grid" role="list">
          ${highlights
            .map(
              (item) => `
            <li class="lux-highlights__item">
              <div class="lux-highlights__top">
                <span class="lux-highlights__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" focusable="false">${item.icon}</svg>
                </span>
                <span class="lux-highlights__num">${item.num}</span>
              </div>
              <h2 class="lux-highlights__title">${item.title}</h2>
              <p class="lux-highlights__detail">${item.detail}</p>
            </li>
          `,
            )
            .join('')}
        </ul>
      </div>
    </section>
  `;
}
