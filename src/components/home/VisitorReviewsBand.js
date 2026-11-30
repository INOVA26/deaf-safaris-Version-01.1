import { featuredReviews } from '../../data/reviews.js';
import { escapeHtml } from '../../utils/escapeHtml.js';

const stories = [
  ...featuredReviews,
  {
    name: 'Sophie Martin',
    destination: 'Tarangire',
    review:
      'Watching elephants beneath the baobabs was the highlight of our day. Having clear visual briefings and unhurried time made every stop unforgettable.',
  },
  {
    name: 'David Chen',
    destination: 'Arusha National Park',
    review:
      'Forest scenery, lake views, and relaxed communication in sign language made our first Tanzania safari feel effortless from arrival to departure.',
  },
];

function ratingDots() {
  return `<div class="visitor-reviews__dots" aria-label="Sample 5 out of 5 rating" role="img">${Array.from(
    { length: 5 },
    () => '<span aria-hidden="true"></span>',
  ).join('')}</div>`;
}

export function VisitorReviewsBand() {
  return `<section id="visitor-reviews" class="visitor-reviews" aria-labelledby="visitor-reviews-heading">
    <div class="container visitor-reviews__inner">
      <header class="visitor-reviews__head">
        <h2 id="visitor-reviews-heading">Reviews From Visitors</h2>
        <p class="visitor-reviews__note">Illustrative sample stories — verified guest &amp; TripAdvisor reviews will appear here as trips are completed.</p>
      </header>
      <div class="visitor-reviews__grid" data-visitor-reviews-grid>
        ${stories
          .slice(0, 3)
          .map(
            (item) => `<article class="visitor-reviews__card">
              ${ratingDots()}
              <p class="visitor-reviews__quote">${escapeHtml(item.review)}</p>
              <footer class="visitor-reviews__footer">
                <div>
                  <strong>${escapeHtml(item.name)}</strong>
                  <span>${escapeHtml(item.destination)} · Sample</span>
                </div>
                <span class="visitor-reviews__badge" aria-hidden="true">★</span>
              </footer>
            </article>`,
          )
          .join('')}
      </div>
      <div class="visitor-reviews__controls">
        <button class="visitor-reviews__arrow" type="button" data-visitor-dir="-1" aria-label="Previous visitor reviews">&lsaquo;</button>
        <button class="visitor-reviews__arrow" type="button" data-visitor-dir="1" aria-label="Next visitor reviews">&rsaquo;</button>
      </div>
      <div class="visitor-reviews__cta-row">
        <a class="button visitor-reviews__all" href="#reviews">View All</a>
      </div>
    </div>
    <div class="visitor-reviews__brush-edge" aria-hidden="true"></div>
  </section>`;
}

export function initVisitorReviewsBand(
  root = document.querySelector('#visitor-reviews'),
) {
  if (!root) return () => {};
  const grid = root.querySelector('[data-visitor-reviews-grid]');
  let offset = 0;

  function render() {
    const visible = Array.from(
      { length: 3 },
      (_, i) => stories[(offset + i) % stories.length],
    );
    grid.innerHTML = visible
      .map(
        (item) => `<article class="visitor-reviews__card">
          ${ratingDots()}
          <p class="visitor-reviews__quote">${escapeHtml(item.review)}</p>
          <footer class="visitor-reviews__footer">
            <div>
              <strong>${escapeHtml(item.name)}</strong>
              <span>${escapeHtml(item.destination)} · Sample</span>
            </div>
            <span class="visitor-reviews__badge" aria-hidden="true">★</span>
          </footer>
        </article>`,
      )
      .join('');
  }

  function onClick(event) {
    const btn = event.target.closest('[data-visitor-dir]');
    if (!btn) return;
    const step = Number(btn.dataset.visitorDir);
    offset = (offset + step + stories.length) % stories.length;
    render();
  }

  root.addEventListener('click', onClick);
  return () => root.removeEventListener('click', onClick);
}
