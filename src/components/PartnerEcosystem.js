const networkItems = [
  {
    name: 'TANAPA',
    detail: 'Tanzania National Parks',
  },
  {
    name: 'Ngorongoro',
    detail: 'Conservation Area',
  },
  {
    name: 'Tanzania Safari',
    detail: 'Northern & Southern Circuits',
  },
  {
    name: 'Zanzibar',
    detail: 'Spice Island Extensions',
  },
  {
    name: 'TripAdvisor',
    detail: 'Traveller Listing (Pending)',
  },
];

export function PartnerEcosystem() {
  return `<section id="safari-network" class="partner-network" aria-labelledby="network-heading">
    <div class="reference-container">
      <header class="partner-network__head">
        <p class="partner-network__script">Tanzania Ecosystem</p>
        <h2 id="network-heading">Destinations &amp; Travel Networks</h2>
        <p>Sample partner &amp; circuit directory — official accreditations and external listings to be confirmed.</p>
      </header>
      <ul class="partner-network__list" role="list">
        ${networkItems
          .map(
            ({ name, detail }) => `<li class="partner-network__item">
              <strong>${name}</strong>
              <span>${detail}</span>
            </li>`,
          )
          .join('')}
      </ul>
    </div>
  </section>`;
}
