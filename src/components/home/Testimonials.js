import kiliReviewPhoto from '../../assets/images/hero/hero-real-kili-team.jpg';
import safariReviewPhoto from '../../assets/images/hero/hero-real-safari-signing.jpg';
import cultureReviewPhoto from '../../assets/images/destinations/culture-1.jpg';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = '01d3b84b-b493-4e3a-a138-80a8f2a61ff1';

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

        <div class="lux-testimonials__actions">
          <button
            type="button"
            class="lux-testimonials__write-btn"
            data-review-modal-open
          >
            <span class="material-symbols-rounded" aria-hidden="true">rate_review</span>
            <span>Write a Review</span>
          </button>
        </div>
      </div>

      <div
        class="lux-email-modal"
        id="write-review-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="write-review-title"
        hidden
      >
        <div class="lux-email-modal__backdrop" data-review-modal-close></div>
        <div class="lux-email-modal__card">
          <button
            class="lux-email-modal__close"
            type="button"
            data-review-modal-close
            aria-label="Close review form"
          >
            <span class="material-symbols-rounded" aria-hidden="true">close</span>
          </button>

          <header class="lux-email-modal__head">
            <span class="lux-email-modal__kicker">Traveller Stories · Deaf Safaris</span>
            <h2 id="write-review-title">Share Your Experience</h2>
            <p class="lux-email-modal__to">
              Your review is sent directly to Ernest’s team for verification and featured on our site.
            </p>
          </header>

          <form class="lux-email-modal__form" data-quick-review-form>
            <div class="lux-email-modal__row">
              <label class="lux-email-modal__field">
                <span>Your Name</span>
                <input
                  type="text"
                  name="name"
                  required
                  maxlength="80"
                  autocomplete="name"
                  placeholder="e.g. Sarah &amp; Daniel"
                />
              </label>
              <label class="lux-email-modal__field">
                <span>Country</span>
                <input
                  type="text"
                  name="country"
                  required
                  maxlength="60"
                  autocomplete="country-name"
                  placeholder="e.g. United Kingdom"
                />
              </label>
            </div>

            <label class="lux-email-modal__field">
              <span>Trip or Route</span>
              <select name="trip" required>
                <option value="8-Day Lemosho Kilimanjaro Climb">8-Day Lemosho Kilimanjaro Climb</option>
                <option value="7-Day Machame Kilimanjaro Climb">7-Day Machame Kilimanjaro Climb</option>
                <option value="6-Day Marangu Kilimanjaro Climb">6-Day Marangu Kilimanjaro Climb</option>
                <option value="7-Day Rongai Kilimanjaro Climb">7-Day Rongai Kilimanjaro Climb</option>
                <option value="4-Day Mount Meru Climb">4-Day Mount Meru Climb</option>
                <option value="5-Day Northern Circuit Safari">5-Day Northern Circuit Safari</option>
                <option value="3-Day Tanzania Safari">3-Day Tanzania Safari</option>
                <option value="Day Trips & Cultural Experience">Day Trips &amp; Cultural Experience</option>
              </select>
            </label>

            <div class="lux-email-modal__field">
              <span>Your Rating</span>
              <div class="lux-star-picker" role="radiogroup" aria-label="Rating out of 5 stars" data-star-picker>
                <input type="hidden" name="rating" value="5" data-star-value />
                ${[1, 2, 3, 4, 5]
                  .map(
                    (star) => `
                  <button
                    type="button"
                    class="lux-star-picker__btn is-filled"
                    data-star-btn="${star}"
                    aria-label="${star} out of 5 stars"
                    aria-pressed="${star === 5 ? 'true' : 'false'}"
                  >
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
                    </svg>
                  </button>
                `,
                  )
                  .join('')}
                <span class="lux-star-picker__label" data-star-label>5 / 5 Stars</span>
              </div>
            </div>

            <label class="lux-email-modal__field">
              <span>Your Review</span>
              <textarea
                name="review"
                rows="4"
                required
                minlength="15"
                maxlength="1500"
                placeholder="Tell future Deaf and Hard-of-Hearing travellers about your guides, sign language experience, lodges, or summit day..."
              ></textarea>
            </label>

            <p class="lux-email-modal__status" data-quick-review-status role="status" aria-live="polite" hidden></p>

            <div class="lux-email-modal__actions">
              <button class="lux-email-modal__submit" type="submit" data-quick-review-submit>
                <span class="material-symbols-rounded" aria-hidden="true">send</span>
                <span data-quick-review-submit-label>Submit Review</span>
              </button>
            </div>
          </form>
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

  // Write a Review modal + Web3Forms submission
  const modal = section.querySelector('#write-review-modal');
  const openBtn = section.querySelector('[data-review-modal-open]');
  const closeTargets = [...section.querySelectorAll('[data-review-modal-close]')];
  const form = section.querySelector('[data-quick-review-form]');
  const statusEl = section.querySelector('[data-quick-review-status]');
  const submitBtn = section.querySelector('[data-quick-review-submit]');
  const submitLabel = section.querySelector('[data-quick-review-submit-label]');
  const starButtons = [...section.querySelectorAll('[data-star-btn]')];
  const starInput = section.querySelector('[data-star-value]');
  const starLabel = section.querySelector('[data-star-label]');

  const setStars = (value) => {
    const num = Math.min(5, Math.max(1, Number(value) || 5));
    if (starInput) starInput.value = String(num);
    if (starLabel) starLabel.textContent = `${num} / 5 Stars`;
    starButtons.forEach((btn) => {
      const btnVal = Number(btn.dataset.starBtn);
      btn.classList.toggle('is-filled', btnVal <= num);
      btn.setAttribute('aria-pressed', String(btnVal === num));
    });
  };

  const openModal = () => {
    if (!modal) return;
    if (statusEl) {
      statusEl.hidden = true;
      statusEl.textContent = '';
      statusEl.className = 'lux-email-modal__status';
    }
    modal.hidden = false;
    document.body.classList.add('lux-modal-open');
    form?.querySelector('input[name="name"]')?.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove('lux-modal-open');
    openBtn?.focus();
  };

  const onKeyDown = (event) => {
    if (event.key === 'Escape' && modal && !modal.hidden) {
      closeModal();
    }
  };

  const onStarClick = (event) => {
    setStars(event.currentTarget.dataset.starBtn);
  };

  const onReviewSubmit = async (event) => {
    event.preventDefault();
    if (!form || !statusEl || !submitBtn || !submitLabel) return;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const country = String(data.get('country') || '').trim();
    const trip = String(data.get('trip') || '').trim();
    const rating = String(data.get('rating') || '5').trim();
    const review = String(data.get('review') || '').trim();
    if (!name || !review) return;

    submitBtn.disabled = true;
    submitLabel.textContent = 'Submitting...';
    statusEl.hidden = true;

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: 'Deaf Safaris Reviews',
          subject: `[New Guest Review · ${rating}/5 ★] ${name} — ${trip}`,
          name,
          country,
          trip,
          rating: `${rating} / 5 Stars`,
          message: review,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success) {
        throw new Error(result.message || `HTTP ${response.status}`);
      }
      statusEl.textContent =
        'Thank you! Your review has been sent to Ernest’s team and will be featured on our website after a quick check.';
      statusEl.className = 'lux-email-modal__status is-success';
      statusEl.hidden = false;
      form.reset();
      setStars(5);
    } catch {
      statusEl.textContent =
        'Could not submit right now — please try again in a moment or email info.deafsafaris@gmail.com.';
      statusEl.className = 'lux-email-modal__status is-error';
      statusEl.hidden = false;
    } finally {
      submitBtn.disabled = false;
      submitLabel.textContent = 'Submit Review';
    }
  };

  openBtn?.addEventListener('click', openModal);
  closeTargets.forEach((el) => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', onKeyDown);
  starButtons.forEach((btn) => btn.addEventListener('click', onStarClick));
  form?.addEventListener('submit', onReviewSubmit);

  return () => {
    prevBtn?.removeEventListener('click', onPrev);
    nextBtn?.removeEventListener('click', onNext);
    dots.forEach((dot) => dot.removeEventListener('click', onDotClick));
    openBtn?.removeEventListener('click', openModal);
    closeTargets.forEach((el) => el.removeEventListener('click', closeModal));
    document.removeEventListener('keydown', onKeyDown);
    starButtons.forEach((btn) => btn.removeEventListener('click', onStarClick));
    form?.removeEventListener('submit', onReviewSubmit);
  };
}
