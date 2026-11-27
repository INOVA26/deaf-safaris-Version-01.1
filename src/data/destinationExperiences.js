// Editorial destination guides. Activities are ideas to discuss, not booked inclusions.
// Official references checked 8 October 2026; operator arrangements remain unconfirmed.
const parkSource = (park) => ({
  label: 'TANAPA destination guide',
  url: `https://www.tanzaniaparks.go.tz/${park}/attractions`,
});

export const destinationExperiences = {
  kilimanjaro: {
    category: 'Mountain journey',
    title: 'A new landscape with every step.',
    intro:
      'The appeal of Kilimanjaro is in the whole journey: forest shade, open mountain country and the anticipation of the next view. For travellers drawn to a personal challenge, it offers a powerful reason to slow down, look around and enjoy the progress along the way.',
    story:
      'Kilimanjaro’s landscapes include montane forest, moorland and alpine desert, with volcanic peaks and remnant glaciers above. A route determines which environments and viewpoints you experience. Marangu is the featured route; preparation, pace and time on the mountain deserve a careful conversation before you choose.',
    features: [
      [
        'Changing scenery',
        'From green forest to exposed mountain landscapes, the setting changes as you climb. Think about whether you want a full trekking journey or a shorter mountain experience.',
      ],
      [
        'Marangu route',
        'The Marangu journey is listed as 5–6 days with mountain hut accommodation. Ask for the day-by-day route, overnight stops and the preparation expected for your proposed dates.',
      ],
      [
        'A shared challenge',
        'Discuss how briefings, trail instructions and group check-ins will be communicated. Your preferred sign language, written information and rest pace should be part of the plan.',
      ],
    ],
    moments: [
      'Start with the forest and the rhythm of the trail.',
      'Take time for changing terrain, views and rest stops.',
      'Review the next stage together before continuing.',
    ],
    practical: [
      'Agree the route, overnight accommodation and full duration.',
      'Ask for a packing list, equipment arrangements and weather preparation.',
      'Discuss fitness, altitude preparation and emergency communication with the team.',
    ],
    faqs: [
      [
        'Is the summit the only option?',
        'TANAPA also lists guided day hikes and lower-forest nature walks. Ask which option is available and appropriate for your interests; none is included automatically.',
      ],
      [
        'Are all mountain photos on the Marangu route?',
        'No. This gallery shows Kilimanjaro scenery, including a Lemosho image. Confirm the chosen route rather than treating every photograph as a stop on your itinerary.',
      ],
    ],
    facts: [
      ['Experience', 'Mountain trekking'],
      ['Listed route', 'Marangu'],
      ['Listed duration', '5–6 days'],
      ['Accommodation', 'Mountain huts'],
    ],
    source: parkSource('kilimanjaro'),
    related: ['arusha', 'chemka'],
  },
  serengeti: {
    category: 'Wildlife safari',
    title: 'Wide horizons. A closer look at the wild.',
    intro:
      'The Serengeti invites you to spend time watching. An animal crossing the grassland, a bird settling on a branch or a change in the light can become the moment you remember most. This is an idea for travellers who enjoy wildlife, photography and the space to notice small details.',
    story:
      'Open plains, rocky kopjes and river landscapes give the Serengeti its distinctive character. TANAPA highlights the Great Migration, predators, grazing herds and birdlife among the park’s attractions. The experience depends on your dates and the areas visited; a thoughtful route leaves room for observation rather than promising a particular sighting.',
    features: [
      [
        'Wildlife in context',
        'Watch how animals use the landscape, from grazing herds to predators. Bring your interests to the planning conversation so time can be allowed for the subjects you most enjoy.',
      ],
      [
        'Plains & rocky outcrops',
        'The scenery is part of the story: open horizons, kopjes and rivers give photographs different textures and perspectives. Ask which areas fit your route.',
      ],
      [
        'Photography at your pace',
        'Discuss viewing time, vehicle seating and camera needs. A slower approach may suit travellers who prefer to observe before moving on.',
      ],
    ],
    moments: [
      'Set out with your interests and a flexible viewing plan.',
      'Pause for wildlife, landscape photographs and shared observations.',
      'Reflect on the encounters and decide what you hope to see next.',
    ],
    practical: [
      'Match the areas visited to your dates and overall route.',
      'Confirm transfers, accommodation and time allocated to game viewing.',
      'Ask how guides will share sightings and explanations with your group.',
    ],
    faqs: [
      [
        'Will we see the migration or a specific animal?',
        'Wildlife moves freely. Migration viewing depends on timing and location, and no individual sighting is guaranteed. Discuss realistic possibilities for your dates.',
      ],
      [
        'Can we focus on photography?',
        'Share the subjects you enjoy, your equipment and the time you prefer at stops. Vehicle and itinerary arrangements need confirmation.',
      ],
    ],
    facts: [
      ['Experience', 'Wildlife & landscapes'],
      ['Interests', 'Game viewing, photography'],
      ['Duration', 'Tailored to your route'],
      ['Sightings', 'Naturally variable'],
    ],
    source: parkSource('serengeti'),
    related: ['ngorongoro', 'tarangire'],
  },
  ngorongoro: {
    category: 'Crater landscape',
    title: 'A remarkable setting for shared discoveries.',
    intro:
      'Ngorongoro brings landscape and wildlife together in a dramatic setting. The crater gives the journey a strong sense of place: broad views, changing perspectives and time to discover the details within the scene. It is a compelling idea for travellers who enjoy scenery as much as animal encounters.',
    story:
      'The Ngorongoro Conservation Area includes the famous volcanic crater, which the conservation authority describes as a scenic landscape with a large concentration of wildlife. A crater-focused visit should be planned around entry arrangements, the viewing route and the time available, with stops that allow your group to take in both the wider landscape and the closer encounters.',
    features: [
      [
        'Crater perspectives',
        'Look at the landscape as a whole before concentrating on the details. Discuss scenic viewpoints and how they fit into the visit.',
      ],
      [
        'Wildlife watching',
        'Leave time to observe animals within this distinctive setting. Sightings vary, so keep the experience open to what the day brings.',
      ],
      [
        'Scenic storytelling',
        'Combine wide views with close observations in your photographs and memories. Ask about stop arrangements and the viewing time available.',
      ],
    ],
    moments: [
      'Begin with the crater landscape and the plan for the visit.',
      'Explore wildlife-viewing opportunities along the agreed route.',
      'Pause to photograph and discuss what your group has discovered.',
    ],
    practical: [
      'Confirm conservation-area entry and crater arrangements.',
      'Discuss transport, viewing stops and the total time needed.',
      'Agree how explanations and changes to the plan will be communicated.',
    ],
    faqs: [
      [
        'Is a crater visit the whole conservation area?',
        'No. The conservation area includes other places and landscapes. Ask exactly which stops are included in the proposed visit.',
      ],
      [
        'Can this fit alongside another safari?',
        'Share your wider wish list so travel time and overnight arrangements can be discussed. A combined route needs individual confirmation.',
      ],
    ],
    facts: [
      ['Experience', 'Crater scenery & wildlife'],
      ['Visit focus', 'Confirm selected stops'],
      ['Duration', 'To be agreed'],
      ['Entry', 'Confirm with your itinerary'],
    ],
    source: {
      label: 'NCAA attractions guide',
      url: 'https://geopark.ncaa.go.tz/major-attractions/',
    },
    related: ['serengeti', 'tarangire'],
  },
  tarangire: {
    category: 'Wildlife safari',
    title: 'Elephant country, with room to pause.',
    intro:
      'Tarangire is an invitation to enjoy the details of a wildlife landscape. Watch a herd move through the trees, frame a baobab against the sky or take time to notice the birds around you. For travellers who enjoy unhurried observation, the scenery is as engaging as the encounters.',
    story:
      'TANAPA highlights elephant herds, baobabs, the Tarangire River, swamp landscapes and varied birdlife. Woodland and open country give the park a changing backdrop for wildlife viewing. Seasons influence where animals gather, so the route and timing should be discussed around your dates rather than built around a guaranteed encounter.',
    features: [
      [
        'Elephant landscapes',
        'Elephants are one of Tarangire’s signature attractions. Allow time to watch movement and group behaviour from an appropriate viewing distance.',
      ],
      [
        'Baobab scenery',
        'Distinctive baobabs add shape and scale to the landscape. Make space for scenic photographs as well as animal observations.',
      ],
      [
        'Birds & smaller details',
        'Birdlife and varied habitats reward a closer look. Tell the team if birdwatching or slower observation is an important part of your visit.',
      ],
    ],
    moments: [
      'Begin with an agreed wildlife-viewing route.',
      'Pause for elephant country, tree silhouettes and birdlife.',
      'Take time to share photographs and observations along the way.',
    ],
    practical: [
      'Discuss seasonal conditions and the areas to visit.',
      'Confirm vehicle arrangements, viewing time and any overnight stay.',
      'Plan visual explanations and shared sighting cues before setting out.',
    ],
    faqs: [
      [
        'Is Tarangire only about elephants?',
        'Elephants are a signature attraction, but baobabs, river landscapes and birdlife also shape the experience. The day’s sightings remain variable.',
      ],
      [
        'Are walking activities included?',
        'TANAPA lists guided walking among park activities. Availability, permissions, suitability and any additional cost need specific confirmation.',
      ],
    ],
    facts: [
      ['Experience', 'Wildlife & nature'],
      ['Signature scenery', 'Elephants & baobabs'],
      ['Pace', 'Discuss viewing priorities'],
      ['Duration', 'To be agreed'],
    ],
    source: parkSource('tarangire'),
    related: ['serengeti', 'arusha'],
  },
  arusha: {
    category: 'Nature & wildlife',
    title: 'A different side of Tanzania’s landscapes.',
    intro:
      'Arusha National Park is an idea for travellers drawn to a mix of scenery and wildlife. Forested surroundings, lake views and the presence of Mount Meru give the visit a different mood from the open plains. Think about the details you enjoy most: a photograph, a landscape or time spent watching animals.',
    story:
      'Mount Meru scenery, the Momella Lakes and wildlife-rich landscapes come together here. Rather than treating the visit as a list of stops to complete, start with the parts that interest your group. An agreed route can give each part of the landscape room to be appreciated at your preferred pace.',
    features: [
      [
        'Mount Meru scenery',
        'Mountain views bring a striking backdrop to the experience. Discuss viewpoints and allow for changing weather and visibility.',
      ],
      [
        'Lake landscapes',
        'The Momella Lakes are part of the park’s appeal. Ask how lake-viewing stops fit alongside wildlife and scenic interests.',
      ],
      [
        'Wildlife & woodland',
        'Enjoy a quieter focus on the surrounding landscape and its animals. Share the subjects you would like to observe or photograph.',
      ],
    ],
    moments: [
      'Choose the scenery and wildlife interests that matter most.',
      'Explore the agreed route with time for viewing stops.',
      'Leave room for photographs and shared explanations.',
    ],
    practical: [
      'Confirm the exact activities and stops proposed.',
      'Ask about transport, walking demands and facilities.',
      'Agree a comfortable pace and communication arrangements.',
    ],
    faqs: [
      [
        'Does visiting the park mean climbing Mount Meru?',
        'No. A park visit and a mountain climb are different plans. Confirm what the proposed experience includes.',
      ],
      [
        'Can we keep the visit relaxed?',
        'Share your preferred pace, rest needs and activity interests. The route and support arrangements should be agreed before travel.',
      ],
    ],
    facts: [
      ['Experience', 'Scenery & wildlife'],
      ['Landscape', 'Mountain, lakes & woodland'],
      ['Activities', 'Confirm individually'],
      ['Duration', 'To be agreed'],
    ],
    related: ['tarangire', 'culture'],
  },
  chemka: {
    category: 'Nature escape',
    title: 'Clear water, green shade and a change of pace.',
    intro:
      'Chemka offers a different kind of travel moment: a nature stop where water and greenery take centre stage. It can appeal to travellers who want to balance bigger adventures with time to pause, enjoy the surroundings and share a quieter experience with their group.',
    story:
      'Also known as Kikuletwa, Chemka brings together clear spring water and leafy surroundings. Decide whether your ideal visit is about photographs, relaxing beside the water or discussing water activities. These choices affect the arrangements you need; a visit to the springs does not automatically include swimming or specific facilities.',
    features: [
      [
        'Spring scenery',
        'Clear water and surrounding greenery give this stop its character. Take time to look at the setting rather than rushing through for a photograph.',
      ],
      [
        'A gentler travel moment',
        'Make room for a quieter stop between other travel ideas. Discuss how much time your group would like to spend here.',
      ],
      [
        'Your choice of activity',
        'Share whether you prefer staying beside the water or want to ask about swimming. Access, supervision and facilities require confirmation.',
      ],
    ],
    moments: [
      'Arrive and get familiar with the access and facilities.',
      'Enjoy the spring setting in the way agreed for your group.',
      'Allow time to rest and get ready for the onward journey.',
    ],
    practical: [
      'Confirm the transfer and access to the spring area.',
      'Ask about water conditions, supervision and changing facilities.',
      'Discuss suitable footwear and what to bring for your chosen activities.',
    ],
    faqs: [
      [
        'Do I have to swim?',
        'No. Share your interest in scenery, photographs or relaxing by the water. Agree a visit that fits your preferences.',
      ],
      [
        'Is the site accessible to everyone?',
        'Access and facilities must be checked for your individual needs. Explain any mobility, assistance or communication requirements before deciding.',
      ],
    ],
    facts: [
      ['Experience', 'Springs & nature'],
      ['Also known as', 'Kikuletwa'],
      ['Water activities', 'Confirm separately'],
      ['Duration', 'To be agreed'],
    ],
    related: ['kilimanjaro', 'culture'],
  },
  culture: {
    category: 'Arts & culture',
    title: 'Discover stories through art and creativity.',
    intro:
      'An arts-and-culture visit adds another perspective to your Tanzania journey. Instead of looking only at landscapes, take time with paintings, sculpture and craft: the materials, shapes and details that catch your attention can open up a different conversation about the places you visit.',
    story:
      'This arts-and-culture visit centres on Arusha’s Cultural Heritage Centre. Think about whether you enjoy architecture, browsing art or discovering craft details. A slower visit allows space to explore your interests and ask questions, with any interpretation or communication support arranged in advance.',
    features: [
      [
        'Art & sculpture',
        'Spend time with the pieces that interest you rather than trying to see everything at once. Share particular creative interests in your travel brief.',
      ],
      [
        'Architecture & detail',
        'The building and outdoor displays are part of the visual inspiration. Ask about photography permissions before taking or sharing images.',
      ],
      [
        'A personal perspective',
        'Art invites different responses. Make room for questions and conversation in the signing or written format agreed for your group.',
      ],
    ],
    moments: [
      'Begin with the areas and creative interests you hope to explore.',
      'Browse at your pace and pause at the details that interest you.',
      'Allow time for questions or optional shopping before leaving.',
    ],
    practical: [
      'Confirm the venue, opening arrangements and visit duration.',
      'Ask about photography permissions and any guided interpretation.',
      'Keep purchases separate from the visit arrangements.',
    ],
    faqs: [
      [
        'Do we have to buy anything?',
        'Purchases are a personal choice. Ask for a clear distinction between visit costs and optional shopping.',
      ],
      [
        'Will interpretation be available in my sign language?',
        'Support must be agreed individually. Share your preferred sign language and whether written explanations would also be useful.',
      ],
    ],
    facts: [
      ['Experience', 'Art, sculpture & craft'],
      ['Venue', 'Arusha Cultural Heritage Centre'],
      ['Purchases', 'Optional & separate'],
      ['Duration', 'To be agreed'],
    ],
    related: ['arusha', 'markets-place'],
  },
  'wildlife-place': {
    category: 'Wildlife visit',
    title: 'A wildlife moment to plan thoughtfully.',
    intro:
      'The Serval Wildlife photographs offer inspiration for a visit centred on animals and memorable images. If wildlife photography is part of your wish list, use this page to begin a conversation about the experience, the rules on site and the pace that would suit your group.',
    story:
      'Giraffes and zebras are the focus of this wildlife idea, with a zebra photograph shown here. A photograph is a record of one moment, rather than a promise of the same encounter for every visitor. Confirm the current visit format, animal-viewing arrangements and staff instructions before making plans.',
    features: [
      [
        'Wildlife interest',
        'Share which animals and observations draw you to the visit. The current animal-viewing experience needs confirmation with the venue.',
      ],
      [
        'Photography moments',
        'Discuss where photographs are permitted and how viewing is managed. Follow staff instructions and allow the experience to unfold without recreating a specific image.',
      ],
      [
        'Clear instructions',
        'Ask how on-site rules and briefings can be shared visually or in writing. Arrange communication support before you arrive.',
      ],
    ],
    moments: [
      'Receive the venue briefing and understand the visit rules.',
      'Enjoy the confirmed animal-viewing experience at your group’s pace.',
      'Allow time for permitted photographs and questions.',
    ],
    practical: [
      'Confirm venue availability and the current visit format.',
      'Clarify what the listed 150K per person covers and its currency.',
      'Discuss transfers, communication and any access requirements.',
    ],
    faqs: [
      [
        'Are animal interactions guaranteed?',
        'No. Confirm current venue rules and arrangements. The photograph does not promise an identical encounter.',
      ],
      [
        'What does 150K include?',
        'The listed price is 150K per person. Ask the team to confirm the currency, inclusions, transport and final total.',
      ],
    ],
    facts: [
      ['Experience', 'Wildlife visit'],
      ['Listed price', '150K / per person'],
      ['Inclusions', 'Confirm with the team'],
      ['Duration', 'To be agreed'],
    ],
    related: ['arusha', 'tarangire'],
  },
  'markets-place': {
    category: 'Local discoveries',
    title: 'Take a closer look at everyday Arusha.',
    intro:
      'Markets and street walks offer a chance to notice the everyday details of a place: colour, movement, goods on display and the character of the surrounding streets. For curious travellers, a locally focused visit can add a personal layer to a wider safari journey.',
    story:
      'Start with the parts of Arusha you would like to explore and the pace you enjoy. A market visit can be about browsing, photographs where permission is given, or simply understanding the setting. School visits are a separate possibility requiring advance arrangements and permission; they should never be treated as an unplanned stop.',
    features: [
      [
        'Market browsing',
        'Explore with curiosity and respect for traders and other visitors. Purchases are optional, so decide how you would like to spend your time.',
      ],
      [
        'Street discoveries',
        'A walk can bring smaller details into view. Discuss the route, walking distance, rest needs and how explanations will be shared.',
      ],
      [
        'Visits with permission',
        'Ask before photographing people. Any school visit must be arranged in advance, with clear expectations and permission from the host.',
      ],
    ],
    moments: [
      'Agree the neighbourhood or market and the walking plan.',
      'Browse, observe and ask questions at a comfortable pace.',
      'Leave time for optional purchases or a rest before returning.',
    ],
    practical: [
      'Agree meeting points, route and walking demands.',
      'Confirm transport costs and keep purchases or gifts separate.',
      'Arrange school visits in advance rather than on arrival.',
    ],
    faqs: [
      [
        'Is there a visit fee?',
        'Markets, school visits and street walks have no visit fee in this visit idea. School visits require advance arrangements; transport, purchases and gifts are separate.',
      ],
      [
        'Can I photograph people?',
        'Ask permission and respect a refusal. Discuss any location-specific photography rules with your host.',
      ],
    ],
    facts: [
      ['Experience', 'Markets & street walks'],
      ['Visit fee', 'No visit fee'],
      ['School visits', 'Advance arrangements required'],
      ['Other costs', 'Transport, purchases & gifts separate'],
    ],
    related: ['culture', 'arusha'],
  },
  'waterfall-place': {
    category: 'Draft nature idea',
    title: 'Shape a nature visit around your interests.',
    intro:
      'A waterfall visit could add a nature-focused moment to your journey, with time outdoors and a different setting for photographs. This listing is still a draft: the exact waterfall and location need confirmation before we can describe the scenery or promise a particular experience.',
    story:
      'Use the idea to explain what you enjoy: walking in nature, photographing water and landscapes, or finding a quieter stop between other activities. The venue, trail and conditions need to be identified first, so your group can make an informed choice about access and activity demands.',
    features: [
      [
        'Nature inspiration',
        'Tell us the kind of setting you hope to experience. The scenery can only be described accurately once the specific waterfall is confirmed.',
      ],
      [
        'Walking preferences',
        'Share how far you like to walk and any assistance you need. Trail surface, gradients and access remain unverified.',
      ],
      [
        'Photo opportunities',
        'Explain your interest in photography. Viewpoints and any permitted water activities must be confirmed for the chosen location.',
      ],
    ],
    moments: [
      'Confirm the waterfall name and location first.',
      'Review the proposed access, walking route and visit conditions.',
      'Agree activities and timing that suit your group.',
    ],
    practical: [
      'Confirm the venue identity before booking.',
      'Ask for walking distance, terrain and weather considerations.',
      'Clarify the $120 listing, inclusions and transfer arrangements.',
    ],
    faqs: [
      [
        'Which waterfall is this?',
        'The exact location has not been confirmed. We have not labelled it Materuni or another waterfall without approval.',
      ],
      [
        'Is swimming or a trail included?',
        'Activities and access are unverified. Ask for a specific plan once the venue has been identified.',
      ],
    ],
    facts: [
      ['Experience', 'Nature idea — draft'],
      ['Location', 'Awaiting confirmation'],
      ['Listed price', '$120 / per person'],
      ['Route & duration', 'Awaiting confirmation'],
    ],
    related: ['chemka', 'arusha'],
  },
  'napur-place': {
    category: 'Draft destination',
    title: 'Your next discovery starts with a clear plan.',
    intro:
      'Napur is currently a draft destination in the collection. Before presenting it as a finished experience, the spelling, location and type of visit need confirmation. You can still use this idea to share what you are looking for and help shape a suitable addition to your journey.',
    story:
      'A useful plan starts with an identified place and clear expectations. Tell us whether your interest is scenery, nature, photography or a relaxed outing. Once the destination is verified, the team can discuss what there is to see, how you get there and which arrangements your group will need.',
    features: [
      [
        'A personal starting point',
        'Describe the experience you hope to have. Your interests help guide the discussion while this listing is being confirmed.',
      ],
      [
        'Details before decisions',
        'The venue identity, route and activities must be verified before you choose. No specific landscape or activity is promised here.',
      ],
      [
        'Planning for your group',
        'Share travel dates, pace and communication preferences so the eventual proposal can address your practical needs.',
      ],
    ],
    moments: [
      'Verify the destination name and exact location.',
      'Review the proposed features, access and available activities.',
      'Agree the final visit details and costs before travel.',
    ],
    practical: [
      'Confirm spelling and venue identity.',
      'Request access, terrain and activity information.',
      'Clarify the $120 listing and what the final proposal includes.',
    ],
    faqs: [
      [
        'Does Napur mean Napuru?',
        'That identity has not been approved. This page keeps the supplied name until the location is confirmed.',
      ],
      [
        'Why are there no destination photos?',
        'No verified photograph of this specific place is available in the current record. The banner is illustrative of Tanzania.',
      ],
    ],
    facts: [
      ['Experience', 'Destination idea — draft'],
      ['Identity', 'Awaiting confirmation'],
      ['Listed price', '$120 / per person'],
      ['Activities', 'Awaiting confirmation'],
    ],
    related: ['chemka', 'culture'],
  },
};
