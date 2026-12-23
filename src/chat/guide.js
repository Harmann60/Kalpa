import { fetchJsonCached } from '../hooks/useContentData.js';

export const guidePath = /^\/(?:experiences(?:\/[\w-]+)?|stays|events|map(?:\?place=[\w-]+)?|planning(?:#itinerary-builder)?|contact|faq|reviews)?$/;

const directory = 'Browse [walks and sights](/experiences), compare [places to stay](/stays), or [build an itinerary](/planning#itinerary-builder).';

export async function guideAnswer(question) {
  const q = question.toLowerCase();
  try {
    if (/\b(weather|roads?|permits?|snow|forecast|open now)\b|मौसम/.test(q)) {
      return 'I can’t check live conditions. Check the latest local advisories before travelling. See [transport options](/planning) and [travel FAQs](/faq).';
    }
    if (/\b(stays?|hotels?|homestays?|hostels?|dorms?|zostel|budget|prices?|rooms?|bookings?)\b|ठहर|होटल/.test(q)) {
      const stays = await fetchJsonCached('/data/stays.json');
      const town = ['Reckong Peo', 'Sangla', 'Chitkul'].find(t => q.includes(t.toLowerCase())) || 'Kalpa';
      const type = /hostel|dorm|zostel/.test(q) ? 'Hostel' : /homestay/.test(q) ? 'Homestay' : /hotel/.test(q) ? 'Hotel' : '';
      const mountainView = /mountain (views?|facing)|views? of (the )?(mountains|kinner kailash)/.test(q);
      const matches = stays.filter(s => s.town === town && (!type || s.type === type) &&
        (!mountainView || /mountains|kinner kailash/i.test(s.desc))).slice(0, 3);
      if (!matches.length) return 'I couldn’t find that combination. See [all stays](/stays) for nearby options.';
      return matches.map(s => `- [${s.title}](/map?place=${s.id}) · ${s.area}. ${s.desc}`).join('\n') +
        '\n\nOpen a property for its map and booking link, or compare [all stays](/stays). Check rates directly for your dates.';
    }
    if (/\b(festivals?|events?|raulane|rualne|sazo|phagul|fulaich|tribal)\b|त्योहार/.test(q)) {
      const events = await fetchJsonCached('/data/events.json');
      const event = events.find(e => e.title.toLowerCase().split(' ').some(word =>
        word.length > 3 && word !== 'festival' && q.replace('rualne', 'raulane').includes(word)));
      const details = event ? `**${event.title}** · ${event.date}, ${event.location}\n\n${event.desc}` :
        events.map(e => `- **${e.title}** · ${e.date}`).join('\n');
      return details + '\n\nSee the [festival calendar](/events) and confirm dates locally.';
    }
    if (/\b(reach|route|bus|buses|train|flight|hrtc|shimla|get to|transport)\b|कैसे पहु/.test(q)) {
      return 'The route from Shimla follows NH5 towards Reckong Peo. Check onward connections to Kalpa before leaving. [Compare transport options](/planning).';
    }
    if (/\b(contact|phone|email|office)\b/.test(q)) return 'Prepare a travel inquiry on the [contact page](/contact).';
    if (/\b(two|2)[ -]days?\b|दो दिन/.test(q)) {
      return '**Day 1**\nStart at [Narayan-Nagini Temple](/experiences/narayan-nagini-temple), then take a slow walk through the [orchard lanes](/experiences/orchard-lanes).\n\n**Day 2**\nWatch [sunrise over Kinner Kailash](/experiences/kinner-kailash-sunrise), then explore [Roghi village](/experiences/roghi-village).\n\n[Customise this trip](/planning#itinerary-builder)';
    }
    if (/\b(treks?|hikes?|hiking|walks?|chakka|meadows?|roghi|temple|monastery|sunrise|orchards?|sights?|things to do)\b/.test(q)) {
      const guides = await fetchJsonCached('/data/experiences.json');
      const selected = guides.find(g => g.id.split('-').some(w => w.length > 3 && w !== 'kalpa' && q.includes(w)));
      if (selected) return `[${selected.title}](/experiences/${selected.id})\n\n${selected.overview}`;
      return guides.slice(0, 3).map(g => `- [${g.title}](/experiences/${g.id}) · ${g.desc}`).join('\n') + '\n\n[All experiences](/experiences)';
    }
    return directory;
  } catch {
    return 'The listings couldn’t load. ' + directory;
  }
}
