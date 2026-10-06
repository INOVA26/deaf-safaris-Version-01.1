import { destinations } from '../data/destinations.js';
import { places } from './Places.js';
import { escapeHtml as e } from '../utils/escapeHtml.js';

// Use the same approved records as the cards; do not invent itineraries or photos.
export const detailPlaces = [
  ...new Map([...destinations, ...places].map((place) => [place.id, place])).values(),
];

export function DestinationPages() {
  return detailPlaces
    .map((place) => {
      const photos = place.photos || [];
      const routeName = place.route?.name || 'To be agreed with you';
      const distance = Number.isFinite(place.route?.distanceKm)
        ? `${place.route.distanceKm} km`
        : 'To be confirmed';
      const duration = place.route?.duration || 'Confirm with your itinerary';
      const price =
        place.id === 'kilimanjaro'
          ? '$1,850 / per person'
          : place.priceLabel
            ? `${place.priceLabel}${place.priceUnit ? ` / ${place.priceUnit}` : ''}`
            : 'To be confirmed';
      const imageGallery = photos.length
        ? `<div class="destination-page__gallery" role="group" aria-label="Photographs of ${e(place.name)}">${photos
            .slice(0, 3)
            .map(
              (
                photo,
                index,
              ) => `<figure class="destination-page__photo${index === 0 ? ' destination-page__photo--featured' : ''}">
                <img src="${e(photo.src)}" alt="${e(photo.alt)}" width="900" height="600" loading="lazy" />
                <figcaption>${e(place.name)} <span>· ${['A closer look', 'Landscape view', 'Another perspective'][index]}</span></figcaption>
              </figure>`,
            )
            .join('')}</div>`
        : '<p class="destination-page__notice">Photography of this specific place is awaiting confirmation. The banner image is illustrative of Tanzania.</p>';

      return `<section class="destination-page" id="place-${e(place.id)}" aria-labelledby="place-${e(place.id)}-heading" hidden>
    <div class="container destination-page__layout">
      <article class="destination-page__story">
        <p class="eyebrow destination-page__eyebrow">Explore Tanzania <span aria-hidden="true">/</span> ${e(place.name)}</p>
        <h2 id="place-${e(place.id)}-heading">Discover ${e(place.name)}</h2>
        <p class="destination-page__lead">${e(place.description || place.eyebrow)}</p>
        ${imageGallery}
        <section class="destination-page__route" aria-labelledby="place-${e(place.id)}-route-heading">
          <div class="destination-page__route-heading">
            <p class="eyebrow">Make the journey yours</p>
            <h3 id="place-${e(place.id)}-route-heading">Route &amp; distance</h3>
            <p>We confirm the exact route and kilometres with you once your starting point and visit plan are agreed.</p>
          </div>
          <dl class="destination-page__facts">
            <div><dt>Route</dt><dd>${e(routeName)}</dd></div>
            <div><dt>Distance</dt><dd>${e(distance)}</dd></div>
            <div><dt>Time</dt><dd>${e(duration)}</dd></div>
          </dl>
          <p class="destination-page__route-note">Distances depend on the selected trail, park access point or local route. No unverified kilometre estimate is shown.</p>
        </section>
        <section class="destination-page__interest" aria-labelledby="place-${e(place.id)}-interest-heading">
          <p class="eyebrow">A few ideas to start</p>
          <h3 id="place-${e(place.id)}-interest-heading">What draws you here?</h3>
          <ul class="destination-page__highlights">${place.highlights.map(([, label]) => `<li>${e(label)}</li>`).join('')}</ul>
        </section>
        <section class="destination-page__planning" aria-labelledby="place-${e(place.id)}-planning-heading">
          <p class="eyebrow">Thoughtful planning</p>
          <h3 id="place-${e(place.id)}-planning-heading">A journey shaped around you</h3>
          <p>Tell us what you would like to experience, your preferred travel dates and the pace that suits your group. Include your signing or written communication preferences so arrangements can be discussed before you travel.</p>
          <p>Routes, transport, entry arrangements and support need confirmation with the team. This page is travel inspiration, not a confirmed itinerary.</p>
          ${place.id === 'markets-place' ? '<p>Markets, school visits and street walks have no visit fee. School visits require advance arrangements; transport, purchases and gifts are separate.</p>' : ''}
          <a class="text-link" href="#photo-gallery">See more Tanzania photographs →</a>
        </section>
      </article>
      <aside class="destination-page__aside" aria-label="Plan this visit">
        <p class="eyebrow">Your next chapter</p>
        <h2>Visit ${e(place.name)}</h2>
        <p class="destination-page__price">${e(price)}</p>
        <p class="destination-page__aside-note">Share your dates, group size and communication preferences. We’ll confirm the route, distance and arrangements with you.</p>
        <a class="button button--dark" href="#enquiries" data-place-brief="${e(place.name)}">Plan this visit</a>
        <a class="text-link" href="#traveller-destinations">Explore all destinations</a>
      </aside>
    </div>
  </section>`;
    })
    .join('');
}
