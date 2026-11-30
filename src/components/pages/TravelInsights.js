import { travelArticles } from '../../data/travelArticles.js';
import { escapeHtml as e } from '../../utils/escapeHtml.js';

const arrow =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
const clock =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></svg>';

function articleCard(article, index) {
  return `
    <article class="travel-insights__card travel-insights__card--${index}">
      <img
        src="${article.photo.src}"
        alt="${e(article.photo.alt)}"
        width="240"
        height="200"
        loading="lazy"
        decoding="async"
      />
      <div class="travel-insights__card-body">
        <span class="travel-insights__category">${e(article.category)}</span>
        <h3>
          <button type="button" data-travel-article="${article.id}" aria-haspopup="dialog">
            ${e(article.title)}
          </button>
        </h3>
        <div class="travel-insights__meta">
          <span>Draft guide</span>
          <span aria-hidden="true">·</span>
          <span>${clock} ${article.readMinutes} min read</span>
        </div>
      </div>
      <button
        class="travel-insights__arrow"
        type="button"
        data-travel-article="${article.id}"
        aria-label="Read: ${e(article.title)}"
        aria-haspopup="dialog"
      >
        ${arrow}
      </button>
    </article>
  `;
}

function photoCredits() {
  return travelArticles
    .filter((article) => article.photo.source)
    .map(
      ({ photo }) => `
      <li>
        <a href="${e(photo.source)}">${e(photo.title || photo.alt)}</a>
        ${photo.author ? ` · ${e(photo.author)}` : ''}
        ${photo.licenseUrl ? ` · <a href="${e(photo.licenseUrl)}">${e(photo.license)}</a>` : ''}
      </li>
    `,
    )
    .join('');
}

export function TravelInsights() {
  const featured = travelArticles[0];
  return `
    <section class="travel-insights" id="travel-insights" aria-labelledby="travel-insights-heading">
      <div class="reference-container">
        <header class="travel-insights__heading">
          <div class="reference-heading reference-heading--left">
            <p class="reference-eyebrow">Travel Insights</p>
            <h2 id="travel-insights-heading">Latest travel articles &amp; blog</h2>
            <p class="travel-insights__draft-note">
              Draft planning guides · ideas for your Tanzania journey
            </p>
          </div>
          <button
            class="button button--primary travel-insights__browse"
            type="button"
            data-travel-library
            aria-haspopup="dialog"
          >
            Read all guides ${arrow}
          </button>
        </header>
        <div class="travel-insights__layout">
          <article class="travel-insights__featured">
            <img
              src="${featured.photo.src}"
              alt="${e(featured.photo.alt)}"
              width="1280"
              height="850"
              loading="lazy"
              decoding="async"
            />
            <div class="travel-insights__badges">
              <span>✦ Featured guide</span>
              <span>${clock} ${featured.readMinutes} min read</span>
            </div>
            <div class="travel-insights__featured-content">
              <p class="travel-insights__featured-meta">
                ${e(featured.category)}
                <span aria-hidden="true">·</span>
                Editorial draft
              </p>
              <h3>${e(featured.title)}</h3>
              <p>${e(featured.excerpt)}</p>
              <button
                class="button travel-insights__read"
                type="button"
                data-travel-article="${featured.id}"
                aria-haspopup="dialog"
              >
                Read full story ${arrow}
              </button>
            </div>
          </article>
          <div class="travel-insights__list">${travelArticles.slice(1).map(articleCard).join('')}</div>
        </div>
        <details class="travel-insights__credits">
          <summary>Photo credits</summary>
          <ul>
            ${photoCredits()}
          </ul>
        </details>
      </div>
      <dialog
        class="travel-article"
        id="travel-article-dialog"
        aria-labelledby="travel-article-heading"
      >
        <div class="travel-article__toolbar">
          <button class="button button--quiet" type="button" data-travel-library>All guides</button>
          <form method="dialog">
            <button class="button button--quiet" aria-label="Close travel guide">
              Close
              <span aria-hidden="true">×</span>
            </button>
          </form>
        </div>
        <div data-travel-content></div>
      </dialog>
    </section>
  `;
}

function libraryContent() {
  return `
    <header class="travel-article__heading">
      <p class="travel-insights__eyebrow">Travel Insights</p>
      <h2 id="travel-article-heading" tabindex="-1">Explore our travel guides</h2>
      <p>Editorial drafts for inspiration. Trip arrangements need individual confirmation.</p>
    </header>
    <div class="travel-article__library">${travelArticles.map((article) => `<button type="button" data-travel-article="${article.id}"><img src="${article.photo.src}" alt="" width="120" height="90" /><span><small>${e(article.category)} · ${article.readMinutes} min read</small><strong>${e(article.title)}</strong></span>${arrow}</button>`).join('')}</div>
  `;
}

function articleContent(article) {
  return `
    <header class="travel-article__heading">
      <p class="travel-insights__eyebrow">${e(article.category)}</p>
      <h2 id="travel-article-heading" tabindex="-1">${e(article.title)}</h2>
      <p>Editorial draft · ${article.readMinutes} min read · arrangements to be confirmed</p>
    </header>
    <img
      class="travel-article__photo"
      src="${article.photo.src}"
      alt="${e(article.photo.alt)}"
      width="1280"
      height="850"
    />
    <p class="travel-article__intro">${e(article.excerpt)}</p>
    ${article.sections.map((section) => `<section><h3>${e(section.title)}</h3><p>${e(section.text)}</p></section>`).join('')}
    <a class="button button--secondary" href="#place-${article.destination}">
      Explore this destination ${arrow}
    </a>
  `;
}

export function initTravelInsights(root = document.querySelector('#travel-insights')) {
  const dialog = root.querySelector('#travel-article-dialog');
  const content = dialog.querySelector('[data-travel-content]');
  let returnFocus;
  const click = (event) => {
    const trigger = event.target.closest(
      '[data-travel-article], [data-travel-library]',
    );
    if (!trigger || !root.contains(trigger)) return;
    const article = travelArticles.find(
      (item) => item.id === trigger.dataset.travelArticle,
    );
    if (trigger.hasAttribute('data-travel-article') && !article) return;
    if (!dialog.open) returnFocus = trigger;
    content.innerHTML = article ? articleContent(article) : libraryContent();
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('travel-article-open');
    dialog.scrollTop = 0;
    dialog.querySelector('#travel-article-heading').focus({ preventScroll: true });
  };
  const close = () => {
    document.body.classList.remove('travel-article-open');
    if (returnFocus?.getClientRects().length)
      returnFocus.focus({ preventScroll: true });
  };
  const routeChanged = () => {
    if (dialog.open) dialog.close();
  };
  root.addEventListener('click', click);
  dialog.addEventListener('close', close);
  window.addEventListener('hashchange', routeChanged);
  return () => {
    root.removeEventListener('click', click);
    dialog.removeEventListener('close', close);
    window.removeEventListener('hashchange', routeChanged);
    if (dialog.open) dialog.close();
    document.body.classList.remove('travel-article-open');
  };
}
