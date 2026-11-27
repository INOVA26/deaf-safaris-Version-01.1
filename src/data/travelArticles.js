import { destinations } from './destinations.js';

// Editorial drafts for review. No publication dates, readership figures or
// confirmed trip arrangements are implied by these planning notes.
export const travelArticles = [
  {
    id: 'serengeti-moments',
    destination: 'serengeti',
    category: 'Safari stories',
    title: 'Beyond the game drive: a slower look at the Serengeti',
    excerpt:
      'Wide horizons, quiet pauses and shared discoveries. Make room for the moments between the wildlife sightings.',
    sections: [
      {
        title: 'Start with what draws you there',
        text: 'The Serengeti’s open landscapes invite you to look beyond a checklist of animals. Think about what you would like time for: photography, watching a landscape change, or simply taking in a view. These preferences are a useful starting point for a personal travel brief.',
      },
      {
        title: 'Leave room to pause',
        text: 'Discuss your preferred pace before choosing an itinerary. Ask how driving time, stops and rest breaks would fit together, and how the group would share information during a wildlife sighting. Sightings and conditions vary; a draft plan should leave space for that uncertainty.',
      },
      {
        title: 'Turn an idea into a conversation',
        text: 'Bring your wish list to the planning conversation. Ask the operator to confirm the route, accommodation, transport, costs and communication arrangements for your dates. An inspiring destination idea becomes useful when the practical details are clear.',
      },
    ],
  },
  {
    id: 'first-safari',
    destination: 'tarangire',
    category: 'Travel tips',
    title: 'Your first Tanzania safari: where to start',
    excerpt:
      'A few thoughtful questions can turn a long wish list into a clearer travel plan.',
    sections: [
      {
        title: 'Choose the experience before the schedule',
        text: 'Start with your interests rather than trying to fit every destination into one visit. Wildlife, landscape photography and time to relax can lead to different choices. Compare the destination guides and note what matters most to everyone travelling.',
      },
      {
        title: 'Make the practical questions visible',
        text: 'Ask about the proposed start and end points, driving time, vehicle setup, accommodation and what a quoted price includes. Treat website itineraries as ideas until the arrangements for your dates and group have been confirmed.',
      },
      {
        title: 'Share preferences early',
        text: 'Include your group size, preferred pace and communication preferences in your brief. If you have specific access requirements, describe them clearly and ask what can be arranged. Written confirmation helps everyone understand the plan before making a decision.',
      },
    ],
  },
  {
    id: 'shared-communication',
    destination: 'kilimanjaro',
    category: 'Thoughtful travel',
    title: 'A journey at your pace starts with clear communication',
    excerpt:
      'Build a travel brief around the way you like to communicate, explore and take a break.',
    sections: [
      {
        title: 'Describe what works for you',
        text: 'Share the signing, written or visual communication you prefer. A language name alone may not explain every need, so include examples: how you like to receive instructions, ask questions or follow a group discussion.',
      },
      {
        title: 'Connect communication with the day’s activities',
        text: 'Think through the moments when information matters: transfers, briefings, changing plans and breaks. Ask who will communicate with the group and how. Language support and access arrangements need confirmation for the specific trip; they are not assumed from a destination listing.',
      },
      {
        title: 'Keep the plan personal',
        text: 'Mention the pace, rest stops and activities you would like to discuss. For a mountain journey, ask for a separate conversation about the proposed route, physical demands and support. A shared brief makes it easier to identify unanswered questions before booking.',
      },
    ],
  },
  {
    id: 'chemka-day',
    destination: 'chemka',
    category: 'Destination guides',
    title: 'Make space for a slower day at Chemka Springs',
    excerpt:
      'A nature-focused pause can be part of a wider Tanzania journey. Here is what to discuss first.',
    sections: [
      {
        title: 'Decide what a slower day means to you',
        text: 'Chemka appears in our destination ideas as a natural-springs experience. Tell the planning team whether you are drawn to the setting, photography or time to relax. You do not need to choose every suggested activity to enjoy a destination in your own way.',
      },
      {
        title: 'Ask about the visit arrangements',
        text: 'Confirm the transfer, entry arrangements, facilities, terrain and the assistance available for your group. Ask about the conditions and rules for any water activity you are considering. Do not treat a photograph as confirmation of access or suitability.',
      },
      {
        title: 'Leave the details open until confirmed',
        text: 'Include your preferred timing, pace and communication needs in a draft brief. The operator can then discuss what is possible for your visit. Costs, availability and specific access arrangements remain questions to confirm rather than promises in this guide.',
      },
    ],
  },
].map((article) => ({
  ...article,
  photo: destinations.find((place) => place.id === article.destination).photos[0],
  readMinutes: Math.max(
    1,
    Math.ceil(
      article.sections
        .map((section) => section.text)
        .join(' ')
        .split(/\s+/).length / 180,
    ),
  ),
}));
