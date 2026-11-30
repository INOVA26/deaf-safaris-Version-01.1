import { ReviewGuidance } from '../shared/ReviewGuidance.js';
import { ReviewLibrary } from '../shared/ReviewLibrary.js';
import { ReviewForm, ReviewDraftPreview } from '../shared/ReviewForm.js';
import { initReviewComposer, reviewSummary } from '../../utils/reviewComposer.js';
import { createReviewDraft, reviewAsText } from '../../utils/reviewDraft.js';
import { featuredReviews } from '../../data/reviews.js';
import {
  getStoredReviews,
  saveStoredReview,
  newestReviews,
} from '../../utils/reviewStore.js';
import { ReviewCards } from '../shared/ReviewCards.js';

export function Reviews() {
  return `
    <section class="reviews review-studio" id="reviews" aria-labelledby="reviews-heading" hidden>
      <div class="container">
        <a class="reviews__back text-link" href="#latest-reviews">
          <span aria-hidden="true">←</span>
          Back to traveller stories
        </a>
        <header class="review-studio__heading">
          <div>
            <p class="eyebrow">Feedback workspace</p>
            <h1 id="reviews-heading" tabindex="-1">Write a review</h1>
            <p>Share your experience. Keep a personal copy of your feedback.</p>
          </div>
          <span class="review-studio__device-badge">
            <span aria-hidden="true"></span>
            Private to this device
          </span>
        </header>
        <nav class="review-studio__navigation" aria-label="Review workspace">
          <a href="#review-form" aria-current="location">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              aria-hidden="true"
            >
              <path d="m16 3 5 5-12 12-6 1 1-6L16 3ZM13 6l5 5" />
            </svg>
            Compose review
          </a>
          <a href="#review-stories-heading">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              aria-hidden="true"
            >
              <path d="M7 3h14v16H7zM3 7v14h14M11 8h6M11 12h6" />
            </svg>
            Review library
          </a>
        </nav>
        <div class="review-studio__workspace">
          <div>${ReviewForm()}${ReviewDraftPreview()}</div>
          ${ReviewGuidance()}
        </div>
        ${ReviewLibrary()}
      </div>
    </section>
  `;
}
export function initReviews() {
  const form = document.querySelector('#review-form');
  const body = document.querySelector('#review-message');
  const characterCount = document.querySelector('#review-character-count');
  const syncCharacterCount = () => {
    if (characterCount)
      characterCount.textContent = `${body.value.length.toLocaleString('en')} / 2,000`;
  };
  syncCharacterCount();
  const status = document.querySelector('#review-status');
  const reviewList = document.querySelector('#reviews-list');
  const filter = document.querySelector('#reviews-place-filter');
  const rating = document.querySelector('#review-rating');
  const ratingValue = document.querySelector('#review-rating-value');
  const disposers = [initReviewComposer(form)];
  const sort = document.querySelector('#reviews-sort');
  const listen = (target, type, handler) => {
    target.addEventListener(type, handler);
    disposers.push(() => target.removeEventListener(type, handler));
  };
  const workspaceLinks = [
    ...(document.querySelectorAll?.('.review-studio__navigation a') || []),
  ];
  for (const link of workspaceLinks) {
    listen(link, 'click', (event) => {
      event.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      const focusTarget =
        target === form ? document.querySelector('#review-destination') : target;
      if (focusTarget === target) target.setAttribute('tabindex', '-1');
      focusTarget.focus({ preventScroll: true });
      const scrollTarget = target.closest('.review-studio__stories') || target;
      scrollTarget.scrollIntoView({ block: 'start' });
      for (const item of workspaceLinks) item.removeAttribute('aria-current');
      link.setAttribute('aria-current', 'location');
    });
  }
  const syncRating = () => {
    const value = Number(rating.value);
    rating.style.setProperty('--rating-progress', `${((value - 1) / 4) * 100}%`);
    rating.setAttribute('aria-valuetext', `${value} out of 5 stars`);
    ratingValue.textContent = `${value} / 5`;
  };
  syncRating();
  listen(rating, 'input', syncRating);
  listen(rating, 'change', syncRating);
  let draft;
  const renderReviews = () => {
    const reviews = getStoredReviews();
    const sample = !reviews.length;
    const visible = newestReviews(sample ? featuredReviews : reviews).filter(
      (review) => !filter.value || review.destination === filter.value,
    );
    if (sort?.value === 'highest') visible.sort((a, b) => b.rating - a.rating);
    if (sort?.value === 'lowest') visible.sort((a, b) => a.rating - b.rating);
    const summary = document.querySelector('#reviews-summary');
    if (summary) summary.innerHTML = reviewSummary(reviews);
    reviewList.innerHTML = visible.length
      ? ReviewCards(visible, { sample })
      : '<p class="reviews__list-empty">No reviews for this place yet. Share your experience using the form.</p>';
    document.querySelector('#reviews-count').textContent =
      `${visible.length} ${sample ? 'sample ' : 'saved '}${visible.length === 1 ? 'review' : 'reviews'}`;
  };
  renderReviews();
  listen(filter, 'change', renderReviews);
  if (sort) listen(sort, 'change', renderReviews);
  listen(form, 'reset', () =>
    queueMicrotask(() => {
      rating.value = '3';
      rating.dispatchEvent(new Event('change', { bubbles: true }));
      syncRating();
      syncCharacterCount();
      body.setCustomValidity('');
      status.textContent = '';
    }),
  );
  listen(window, 'storage', (event) => {
    if (!event.key || event.key === 'deaf-safaris-reviews') renderReviews();
  });
  listen(document.querySelector('[data-write-review]'), 'click', () => {
    document.querySelector('#review-destination').focus({ preventScroll: true });
    form.scrollIntoView({ block: 'start' });
  });
  listen(body, 'input', () => {
    body.setCustomValidity('');
    syncCharacterCount();
  });
  listen(form, 'submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    try {
      draft = createReviewDraft(Object.fromEntries(new FormData(form)));
    } catch (error) {
      status.textContent = error.message;
      body.setCustomValidity(error.message);
      body.reportValidity();
      return;
    }
    const fields = ['name', 'experience', 'title', 'destination'];
    fields.forEach((field) => {
      document.querySelector(`#review-preview-${field}`).textContent = draft[field];
    });
    document.querySelector('#review-preview-body').textContent = draft.review;
    document.querySelector('#review-preview-rating').textContent =
      `${draft.rating} out of 5 stars`;
    const saved = saveStoredReview(draft);
    filter.value = '';
    renderReviews();
    document.querySelector('#review-preview').hidden = false;
    status.textContent = saved.persisted
      ? 'Your review is saved on this device and appears in the latest stories. It has not been published online.'
      : 'Your review is visible for this session only because browser storage is unavailable. Download it to keep a copy.';
    window.dispatchEvent(new Event('reviews:updated'));
    document.querySelector('#review-preview-heading').focus();
  });
  listen(document.querySelector('#download-review'), 'click', () => {
    if (!draft) return;
    const url = URL.createObjectURL(
      new Blob([reviewAsText(draft)], { type: 'text/plain;charset=utf-8' }),
    );
    const link = document.createElement('a');
    link.href = url;
    link.download = 'deaf-safaris-my-review.txt';
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = 'Download requested. Your review has not been submitted.';
  });
  return () => disposers.forEach((dispose) => dispose());
}
