const features = [
  {
    title: 'Good health',
    copy: 'Share your wellbeing needs when planning.',
    icon: '<path d="M20.8 4.6a5.4 5.4 0 0 0-7.6 0L12 5.8l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6L12 21l8.8-8.8a5.4 5.4 0 0 0 0-7.6Z"/><path d="M6 12h3l2-4 2 8 2-4h3"/>',
  },
  {
    title: 'Clear communication',
    copy: 'Tell us your signing and written preferences.',
    icon: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l-3 3v-8.5A8.5 8.5 0 0 1 9.5 6H13"/><path d="M16 3h6v6M22 3l-8 8M6 14h9M6 17h6"/>',
  },
  {
    title: 'Your own pace',
    copy: 'Shape your route around your interests.',
    icon: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6 6-2Z"/>',
  },
  {
    title: 'Travel with care',
    copy: 'Respect wildlife, local people and places.',
    icon: '<path d="M20 3c0 10-3 16-10 16a7 7 0 0 1-7-7C3 5 9 3 20 3Z"/><path d="M3 21 15 9M8 16v-5M8 16h5"/>',
  },
];

export function TravelFeatures() {
  return `<section class="travel-features" id="travel-features" aria-labelledby="travel-features-heading">
    <div class="reference-container">
      <h2 class="sr-only" id="travel-features-heading">A thoughtful approach to your journey</h2>
      <ul class="travel-features__list" role="list">
        ${features
          .map(
            ({ title, copy, icon }) => `<li class="travel-features__item">
              <span class="travel-features__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icon}</svg></span>
              <h3>${title}</h3>
              <p>${copy}</p>
            </li>`,
          )
          .join('')}
      </ul>
    </div>
  </section>`;
}
