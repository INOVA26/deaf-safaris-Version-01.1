import arushaPhoto from '../../assets/images/destinations/arusha-1.jpg';
import safariTransferPhoto from '../../assets/images/destinations/ngorongoro-1.jpg';
import photoReportImg from '../../assets/images/hero/hero-real-safari-signing.jpg';
import mountainCoverPhoto from '../../assets/images/destinations/kilimanjaro-2.jpg';

const services = [
  {
    title: 'Visa & Entry Support',
    copy: 'We provide clear Tanzania e-Visa guidance for travellers from any country, with visual step-by-step support before you fly.',
    image: arushaPhoto,
    alt: 'Scenic arrival views of Mount Meru and Arusha, Tanzania.',
  },
  {
    title: 'Private Transfer & Hotels',
    copy: 'We arrange private Kilimanjaro Airport (JRO) pickups, hand-picked Arusha hotels, and seamless Zanzibar extensions after your safari.',
    image: safariTransferPhoto,
    alt: 'Deaf Safaris 4x4 Land Cruisers travelling across northern Tanzania.',
  },
  {
    title: 'Photo & Video Report',
    copy: 'Add a full photo and video story of your safari or Kilimanjaro summit — including personal wildlife and cultural portraits.',
    image: photoReportImg,
    alt: 'Travellers and Deaf Safaris guide enjoying scenic views on the Tanzanian savannah.',
  },
  {
    title: 'Travel & Mountain Cover',
    copy: 'Trusted guidance on high-altitude travel insurance and evacuation cover, backed by WFR guides and daily oxygen checks.',
    image: mountainCoverPhoto,
    alt: 'Climbers trekking together along the scenic trail on Mount Kilimanjaro.',
  },
];

export function AdditionalServices() {
  return `
    <section
      id="additional-services"
      class="lux-services"
      aria-labelledby="additional-services-heading"
    >
      <div class="lux-container">
        <header class="lux-services__head">
          <h2 id="additional-services-heading">Additional Services We Provide</h2>
          <div class="lux-services__dots" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </div>
        </header>

        <div class="lux-services__grid">
          ${services
            .map(
              (item) => `
            <article class="lux-services__item">
              <div class="lux-services__media">
                <img
                  src="${item.image}"
                  alt="${item.alt}"
                  width="480"
                  height="300"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3>${item.title}</h3>
              <p>${item.copy}</p>
            </article>
          `,
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}
