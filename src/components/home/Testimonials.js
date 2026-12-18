const testimonials = [
  {
    initials: 'SD',
    name: 'Sarah & Daniel K.',
    origin: 'United Kingdom · 8-Day Lemosho Kilimanjaro',
    quote:
      'Climbing Mount Kilimanjaro with a Deaf-led team changed everything for us. Every morning safety check, summit briefing, and celebration at Uhuru Peak happened directly in sign language — we never missed a single moment.',
  },
  {
    initials: 'MT',
    name: 'Marcus T.',
    origin: 'United States · 5-Day Serengeti & Ngorongoro Safari',
    quote:
      'Having our guide sign wildlife behavior right from the Land Cruiser roof while watching lions and elephants in Tarangire and Serengeti was unforgettable. Clear, unhurried, and completely barrier-free from Arusha pickup to drop-off.',
  },
  {
    initials: 'EV',
    name: 'Elena V.',
    origin: 'Germany · Arusha, Shanga & Chemka Day Trips',
    quote:
      'Visiting Shanga to sign directly with Tanzanian Deaf artisans, sharing portraits with our Maasai hosts, and swimming in the turquoise waters of Chemka felt deeply personal. Ernest and his Arusha team treat every guest like family.',
  },
];

export function Testimonials() {
  return `
    <section
      id="testimonials"
      class="lux-testimonials"
      aria-labelledby="testimonials-heading"
    >
      <div class="lux-container lux-testimonials__inner">
        <header class="lux-testimonials__head">
          <h2 id="testimonials-heading">Our Customers Say</h2>
          <div class="lux-testimonials__dots" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </div>
        </header>

        <div class="lux-testimonials__stage" data-testimonial-carousel>
          <button
            type="button"
            class="lux-testimonials__nav lux-testimonials__nav--prev"
            data-testimonial-prev
            aria-label="Previous testimonial"
          >
            <span class="material-symbols-rounded" aria-hidden="true">chevron_left</span>
          </button>

          <div class="lux-testimonials__slides">
            ${testimonials
              .map(
                (item, idx) => `
              <article
                class="lux-testimonial${idx === 0 ? ' is-active' : ''}"
                data-testimonial-slide="${idx}"
                ${idx === 0 ? '' : 'hidden'}
              >
                <div class="lux-testimonial__avatar" aria-hidden="true">${item.initials}</div>
                <div class="lux-testimonial__stars" aria-label="5 out of 5 stars">★★★★★</div>
                <blockquote class="lux-testimonial__quote">“${item.quote}”</blockquote>
                <p class="lux-testimonial__author">${item.name}</p>
                <p class="lux-testimonial__meta">${item.origin}</p>
              </article>
            `,
              )
              .join('')}
          </div>

          <button
            type="button"
            class="lux-testimonials__nav lux-testimonials__nav--next"
            data-testimonial-next
            aria-label="Next testimonial"
          >
            <span class="material-symbols-rounded" aria-hidden="true">chevron_right</span>
          </button>
        </div>

        <div class="lux-testimonials__pager" role="tablist" aria-label="Choose a testimonial">
          ${testimonials
            .map(
              (item, idx) => `
            <button
              type="button"
              class="lux-testimonials__dot${idx === 0 ? ' is-active' : ''}"
              role="tab"
              aria-selected="${idx === 0 ? 'true' : 'false'}"
              aria-label="Show review from ${item.name}"
              data-testimonial-dot="${idx}"
            ></button>
          `,
            )
            .join('')}
        </div>

        <div class="lux-testimonials__foot">
          <a class="lux-text-link" href="#reviews">Read &amp; Share Traveller Stories</a>
        </div>
      </div>
    </section>
  `;
}

export function initTestimonials() {
  const section = document.querySelector('#testimonials');
  if (!section) return () => {};

  const slides = [...section.querySelectorAll('[data-testimonial-slide]')];
  const dots = [...section.querySelectorAll('[data-testimonial-dot]')];
  const prevBtn = section.querySelector('[data-testimonial-prev]');
  const nextBtn = section.querySelector('[data-testimonial-next]');
  if (!slides.length) return () => {};

  let activeIndex = 0;

  const show = (nextIdx) => {
    activeIndex = (nextIdx + slides.length) % slides.length;
    slides.forEach((slide, idx) => {
      const isCurrent = idx === activeIndex;
      slide.hidden = !isCurrent;
      slide.classList.toggle('is-active', isCurrent);
    });
    dots.forEach((dot, idx) => {
      const isCurrent = idx === activeIndex;
      dot.classList.toggle('is-active', isCurrent);
      dot.setAttribute('aria-selected', String(isCurrent));
    });
  };

  const onPrev = () => show(activeIndex - 1);
  const onNext = () => show(activeIndex + 1);
  const onDotClick = (event) => {
    const idx = Number(event.currentTarget.dataset.testimonialDot);
    if (!Number.isNaN(idx)) show(idx);
  };

  prevBtn?.addEventListener('click', onPrev);
  nextBtn?.addEventListener('click', onNext);
  dots.forEach((dot) => dot.addEventListener('click', onDotClick));

  return () => {
    prevBtn?.removeEventListener('click', onPrev);
    nextBtn?.removeEventListener('click', onNext);
    dots.forEach((dot) => dot.removeEventListener('click', onDotClick));
  };
}
