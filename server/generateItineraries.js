/**
 * Uses OpenAI GPT to generate 3 itineraries for any destination.
 * - Country/state: 2 itineraries for that place only, 1 longer trip with a neighboring country.
 * - City: 2 itineraries for that city only, 1 including neighboring cities.
 * Each itinerary has stays and experiences mapped to days (dayCheckIn, dayIndex).
 *
 * Uses OPENAI_API_KEY and optional OPENAI_BASE_URL (e.g. custom proxy or Azure endpoint).
 */

function getOpenAIConfig() {
  const key = process.env.OPENAI_API_KEY
  let baseUrl = (process.env.OPENAI_BASE_URL || process.env.OPENAI_API_BASE || '').trim().replace(/\/$/, '')
  if (!baseUrl) baseUrl = 'https://api.openai.com'
  if (!baseUrl.endsWith('chat/completions')) {
    baseUrl = baseUrl + (baseUrl.endsWith('/v1') ? '/' : '/v1/') + 'chat/completions'
  }
  return { key, url: baseUrl }
}

const SYSTEM_PROMPT = `You are a travel itinerary expert. You output only valid JSON, no markdown or explanation.

Given a destination (country, state/region, or city) and an optional number of days, return an array of exactly 3 itineraries.

Rules:
- If the destination is a COUNTRY or STATE/REGION: create 2 itineraries that focus only on that country/region, and 1 itinerary that is a longer trip combining that place with a neighboring country or region (e.g. "Paris cafes to Swiss chalet").
- If the destination is a CITY: create 2 itineraries that focus only on that city, and 1 itinerary that includes that city plus one or two neighboring cities for a richer trip.

For each itinerary you must output:
- id: unique slug (lowercase, hyphens), e.g. "3-day-retreat-interlaken"
- title: catchy title (e.g. "3-Day Retreat in Interlaken", "Jungfrau Mountain Ranges")
- subtitle: one short line (e.g. "Alps, lakes & adventure")
- durationDays: number (use the requested days when provided)
- cities: array of city/region names in order
- theme: one word or short phrase (e.g. "Adventure", "Cultural", "Food & Drink")
- summary: 2–4 sentences that make the trip sound attractive and specific. Mention real places, vibes, and what makes it special.
- image: one real Unsplash image URL that fits the destination. Use format: https://images.unsplash.com/photo-XXXXX?w=800
- popularityScore: number between 85 and 99
- routeSegments: array of { from, to, distanceKm, durationFormatted } for multi-city trips; empty array for single-city
- stays: array of stays. Each stay: id (e.g. "stay-1"), title, type ("Entire apartment" or "Private room" etc), location (address/area), city, image (Unsplash URL), rating (4.5-4.95), reviewCount (50-300), pricePerNight (realistic for the place), nights, dayCheckIn (1-based day of check-in)
- experiences: array of experiences. Each: id (e.g. "exp-1"), title, category, duration (e.g. "2 hours"), image (Unsplash URL), rating, reviewCount, price, dayIndex (1-based day)

Use realistic place names, prices in USD, and plausible activities. Map stays and experiences across the trip days so each day has a clear program.`

function buildUserPrompt(destination, days) {
  const daysPart = days ? ` Preferred trip length: ${days} days.` : ''
  return `Destination: "${destination}".${daysPart} Return a JSON object with a single key "itineraries" whose value is an array of exactly 3 itineraries. Each itinerary must have: id, title, subtitle, durationDays, cities, theme, summary, image, popularityScore, routeSegments, stays (each with dayCheckIn), experiences (each with dayIndex). Use double quotes for strings. No code blocks or markdown.`
}

export async function generateItineraries(destination, days) {
  const { key, url } = getOpenAIConfig()
  if (!key) {
    throw new Error('OPENAI_API_KEY is not set')
  }
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: buildUserPrompt(destination, days) },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7,
    }),
  })
  if (!response.ok) {
    const err = await response.text()
    throw new Error(`OpenAI API error: ${response.status} ${err}`)
  }
  const data = await response.json()
  const content = data.choices?.[0]?.message?.content
  if (!content) throw new Error('Empty response from OpenAI')
  let parsed
  try {
    parsed = JSON.parse(content)
  } catch (e) {
    throw new Error('Invalid JSON from OpenAI: ' + content.slice(0, 200))
  }
  const list = Array.isArray(parsed) ? parsed : parsed.itineraries || parsed.data || []
  if (!Array.isArray(list) || list.length === 0) {
    throw new Error('Expected an array of itineraries; got: ' + JSON.stringify(parsed).slice(0, 200))
  }
  return list.slice(0, 3).map((it, index) => normalizeItinerary(it, index))
}

function normalizeItinerary(it, index) {
  const id = (it.id || `itinerary-${index + 1}`).toString().toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
  const stays = (it.stays || []).map((s, i) => ({
    id: s.id || `stay-${index}-${i}`,
    title: s.title || 'Stay',
    type: s.type || 'Entire apartment',
    location: s.location || '',
    city: s.city || (it.cities && it.cities[0]),
    image: s.image || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400',
    rating: Number(s.rating) || 4.8,
    reviewCount: Number(s.reviewCount) || 100,
    pricePerNight: Number(s.pricePerNight) || 80,
    nights: Number(s.nights) || 2,
    dayCheckIn: s.dayCheckIn != null ? Number(s.dayCheckIn) : 1,
  }))
  const experiences = (it.experiences || []).map((e, i) => ({
    id: e.id || `exp-${index}-${i}`,
    title: e.title || 'Experience',
    category: e.category || 'Culture',
    duration: e.duration || '2 hours',
    image: e.image || 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=400',
    rating: Number(e.rating) || 4.8,
    reviewCount: Number(e.reviewCount) || 80,
    price: Number(e.price) || 40,
    dayIndex: e.dayIndex != null ? Number(e.dayIndex) : 1,
  }))
  return {
    id: id || `gen-${index}`,
    title: it.title || 'Generated Itinerary',
    subtitle: it.subtitle || '',
    durationDays: Number(it.durationDays) || 3,
    cities: Array.isArray(it.cities) ? it.cities : [it.title || 'Destination'],
    theme: it.theme || 'Adventure',
    image: it.image || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800',
    popularityScore: Number(it.popularityScore) || 90,
    summary: it.summary || '',
    routeSegments: Array.isArray(it.routeSegments) ? it.routeSegments : [],
    stays,
    experiences,
  }
}
