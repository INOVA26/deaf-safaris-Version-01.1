import { destinations } from '../../data/destinations.js';
import { escapeHtml as e } from '../../utils/escapeHtml.js';

const star =
  '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z"/></svg>';

function ratingButton(value) {
  return `
    <button
      type="button"
      data-review-star="${value}"
      aria-label="Rate ${value} out of 5 stars"
      aria-pressed="${value === 3}"
    >
      ${star}
      <span class="review-studio__star-number" aria-hidden="true">${value}</span>
    </button>
  `;
}

export function ReviewForm() {
  return `
    <form
      class="review-form"
      id="review-form"
      aria-labelledby="review-form-heading"
      aria-describedby="review-privacy"
    >
      <header class="form-heading">
        <div>
          <h2 id="review-form-heading">Review details</h2>
          <p class="review-studio__form-description">
            Complete the details below to save your feedback.
          </p>
        </div>
        <span class="review-studio__draft-badge">Local draft</span>
      </header>
      <fieldset class="review-studio__step">
        <legend>
          <span aria-hidden="true">01</span>
          Your experience
        </legend>
        <p class="review-studio__step-hint">Choose what you’re reviewing and select a rating.</p>
        <div class="form-grid">
          <div class="form-field">
            <label for="review-experience">What are you reviewing?</label>
            <select id="review-experience" name="experience">
              <option>Safari experience</option>
              <option>Website experience</option>
            </select>
          </div>
          <div class="form-field">
            <label for="review-destination">
              Place visited
              <span>(required)</span>
            </label>
            <select id="review-destination" name="destination" required>
              <option value="">Choose a place</option>
              ${destinations.map((place) => `<option>${e(place.name)}</option>`).join('')}
              <option value="Tanzania">Other places in Tanzania</option>
            </select>
          </div>
        </div>
        <div class="review-rating">
          <div class="review-rating__heading">
            <span id="review-stars-label">How would you rate it?</span>
            <output id="review-rating-value" for="review-rating" aria-live="polite">3 / 5</output>
          </div>
          <input id="review-rating" name="rating" type="hidden" value="3" />
          <div class="review-stars" role="group" aria-labelledby="review-stars-label">
            ${[1, 2, 3, 4, 5].map(ratingButton).join('')}
          </div>
          <div class="review-studio__rating-scale" aria-hidden="true">
            <span>Could be better</span>
            <span>Loved it</span>
          </div>
        </div>
      </fieldset>
      <fieldset class="review-studio__step">
        <legend>
          <span aria-hidden="true">02</span>
          Your feedback
        </legend>
        <p class="review-studio__step-hint">Describe your experience in your own words.</p>
        <div class="form-grid">
          <div class="form-field form-field--wide">
            <label for="review-title">
              Review title
              <span>(optional)</span>
            </label>
            <input
              id="review-title"
              name="title"
              type="text"
              maxlength="120"
              placeholder="Summarise your experience"
            />
          </div>
          <div class="form-field form-field--wide">
            <label for="review-message">
              Your review
              <span>(required)</span>
            </label>
            <textarea
              id="review-message"
              name="review"
              rows="6"
              minlength="20"
              maxlength="2000"
              required
              aria-describedby="review-length"
              placeholder="Share the highlights, the little details, and anything that could be better."
            ></textarea>
            <div class="review-studio__message-hints">
              <p class="form-hint" id="review-length">
                20–2,000 characters. Share your own experience.
              </p>
              <span id="review-character-count" aria-label="Characters used">0 / 2,000</span>
            </div>
          </div>
        </div>
        <div class="review-media">
          <label class="review-media__picker" for="review-media">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.4"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="15" rx="2" />
              <path d="m3 16 5-5 5 5 3-3 5 5M8 5l2-3h4l2 3" />
              <circle cx="16" cy="9" r="1" />
            </svg>
            <span>
              <strong>Add photos or videos</strong>
              <small>Optional · up to 4 files, 10 MB each</small>
            </span>
            <input
              id="review-media"
              type="file"
              accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
              multiple
              aria-describedby="review-media-hint"
            />
          </label>
          <p class="form-hint" id="review-media-hint">
            JPG, PNG, WebP, MP4 or WebM. Media is previewed privately and is not uploaded or saved with
            your review.
          </p>
          <p id="review-media-status" role="status"></p>
          <div class="review-media__previews" id="review-media-previews"></div>
        </div>
      </fieldset>
      <fieldset class="review-studio__step review-studio__step--last">
        <legend>
          <span aria-hidden="true">03</span>
          About you
        </legend>
        <div class="form-field">
          <label for="review-name">
            Display name
            <span>(optional)</span>
          </label>
          <input
            id="review-name"
            name="name"
            type="text"
            maxlength="80"
            autocomplete="nickname"
            placeholder="Your name or nickname"
          />
          <p class="form-hint">Leave blank to appear as “Visitor”. Avoid personal contact details.</p>
        </div>
      </fieldset>
      <div class="review-studio__save-panel">
        <p id="review-privacy">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            aria-hidden="true"
          >
            <rect x="5" y="10" width="14" height="11" rx="2" />
            <path d="M8 10V6a4 4 0 0 1 8 0v4M12 14v3" />
          </svg>
          <span>
            <strong>Saved on this device only.</strong>
            Saving creates a private review and a downloadable copy. It does not publish online.
          </span>
        </p>
        <div class="review-form__actions">
          <button class="button button--quiet" type="reset">Clear draft</button>
          <button class="button button--primary" type="submit">
            Save review
            <span aria-hidden="true">→</span>
          </button>
        </div>
        <p id="review-status" role="status"></p>
      </div>
    </form>
  `;
}

export function ReviewDraftPreview() {
  return `
    <article class="review-preview" id="review-preview" aria-labelledby="review-preview-heading" hidden>
      <p class="eyebrow">Saved privately · Not published</p>
      <h2 id="review-preview-heading" tabindex="-1">Review saved</h2>
      <p class="review-preview__rating" id="review-preview-rating"></p>
      <h3 id="review-preview-title"></h3>
      <p class="review-preview__body" id="review-preview-body"></p>
      <p class="review-preview__byline">
        <strong id="review-preview-name"></strong>
        ·
        <span id="review-preview-destination"></span>
        ·
        <span id="review-preview-experience"></span>
      </p>
      <button class="button button--quiet" id="download-review" type="button">
        Download review (.txt)
        <span aria-hidden="true">↓</span>
      </button>
    </article>
  `;
}
