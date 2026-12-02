export function ReviewGuidance() {
  return `
    <aside class="review-studio__guide" aria-labelledby="review-guide-heading">
      <div class="review-studio__guide-body">
        <div class="review-studio__guide-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
            <path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 2H9s0-1-1-2Z" />
          </svg>
        </div>
        <h2 id="review-guide-heading">A helpful review starts here</h2>
        <p>A few specific details can make your feedback more useful.</p>
        <ul>
          <li>
            <span aria-hidden="true">1</span>
            <div>
              <h3>Share a highlight</h3>
              <p>What stood out about the place or experience?</p>
            </div>
          </li>
          <li>
            <span aria-hidden="true">2</span>
            <div>
              <h3>Include the details</h3>
              <p>Tell us about the pace, communication and support.</p>
            </div>
          </li>
          <li>
            <span aria-hidden="true">3</span>
            <div>
              <h3>Keep it constructive</h3>
              <p>What worked well? What could be improved?</p>
            </div>
          </li>
        </ul>
        <button class="button button--quiet" type="button" data-write-review>
          Start with your destination
          <span aria-hidden="true">→</span>
        </button>
        <div class="review-studio__guide-note">
          <strong>You’re in control</strong>
          <p>
            Reviews are saved locally, not published online. Media previews are temporary. Leave out
            personal contact details.
          </p>
        </div>
      </div>
    </aside>
  `;
}
