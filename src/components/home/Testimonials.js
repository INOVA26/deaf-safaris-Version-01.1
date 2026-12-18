import kiliReviewPhoto from '../../assets/images/hero/hero-real-kili-team.jpg';
import safariReviewPhoto from '../../assets/images/hero/hero-real-safari-signing.jpg';
import cultureReviewPhoto from '../../assets/images/destinations/culture-1.jpg';

const testimonials = [
  {
    name: 'Sarah & Daniel K.',
    origin: 'United Kingdom · 8-Day Lemosho Kilimanjaro',
    image: kiliReviewPhoto,
    alt: 'Deaf Safaris climbers celebrating together on Mount Kilimanjaro.',
    quote:
      'Climbing Mount Kilimanjaro with a Deaf-led team changed everything for us. Every morning safety check, summit briefing, and celebration at Uhuru Peak happened directly in sign language — we felt completely safe and never missed a single moment.',
  },
  {
    name: 'Marcus T.',
    origin: 'United States · 5-Day Serengeti & Ngorongoro Safari',
    image: safariReviewPhoto,
    alt: 'Deaf Safaris guide and travellers signing together on the Tanzanian savannah.',
    quote:
      'Having our guide sign wildlife behavior right from the Land Cruiser roof while watching lions and elephants in Tarangire and Serengeti was unforgettable. Well thought-out stops, wonderful lodges, and completely barrier-free from start to finish.',
  },
  {
    name: 'Elena V.',
    origin: 'Germany · Arusha, Shanga & Chemka Day Trips',
    image: cultureReviewPhoto,
    alt: 'Handmade beadwork and cultural visit at Shanga in Arusha, Tanzania.',
    quote:
      'Visiting Shanga to sign directly with Tanzanian Deaf artisans, sharing portraits with our Maasai hosts, and swimming in the turquoise waters of Chemka felt deeply personal. Ernest and his Arusha team treat every guest like family.',
  },
];

export function Testimonials() {
  return `
    <section
      id="testimonials"
      class="lux-testimonials lux-testimonials--dark"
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
                class="lux-testimonial-split${idx === 0 ? ' is-active' : ''}"
                data-testimonial-slide="${idx}"
                ${idx === 0 ? '' : 'hidden'}
              >
                <div class="lux-testimonial-split__media">
                  <img
                    src="${item.image}"
                    alt="${item.alt}"
                    width="640"
                    height="460"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div class="lux-testimonial-split__panel">
                  <span class="lux-testimonial-split__mark" aria-hidden="true">“”</span>
                  <blockquote class="lux-testimonial__quote">${item.quote}</blockquote>
                  <p class="lux-testimonial__author">${item.name}</p>
                  <p class="lux-testimonial__meta">${item.origin}</p>
                </div>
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
