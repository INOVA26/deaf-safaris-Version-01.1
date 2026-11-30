import { destinations } from '../../data/destinations.js';
import { escapeHtml } from '../../utils/escapeHtml.js';

export function ReviewLibrary() {
  return `
    <section class="review-studio__stories" aria-labelledby="review-stories-heading">
      <header>
        <div>
          <p class="eyebrow">Review library</p>
          <h2 id="review-stories-heading">Your saved reviews &amp; sample stories</h2>
        </div>
        <p>
          Saved reviews live here on this device.
          <br />
          Sample stories are labelled for clarity.
        </p>
      </header>
      <div class="review-studio__stories-layout">
        <div class="reviews__summary" id="reviews-summary"></div>
        <div class="reviews__intro">
          <div class="reviews__toolbar">
            <p id="reviews-count" role="status"></p>
            <div>
              <label for="reviews-place-filter">Place visited</label>
              <select id="reviews-place-filter">
                <option value="">All places</option>
                ${destinations.map((place) => `<option>${escapeHtml(place.name)}</option>`).join('')}
                <option value="Tanzania">Other places in Tanzania</option>
              </select>
            </div>
            <label class="reviews__order" for="reviews-sort">
              Sort by
              <select id="reviews-sort">
                <option value="newest">Newest</option>
                <option value="highest">Highest rating</option>
                <option value="lowest">Lowest rating</option>
              </select>
            </label>
          </div>
          <div class="reviews__list" id="reviews-list" data-review-stack></div>
        </div>
      </div>
    </section>
  `;
}
