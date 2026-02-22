import type { Itinerary } from '../types'

const API_BASE = import.meta.env.VITE_API_URL || ''

export async function fetchItineraries(destination: string, days?: number | null): Promise<Itinerary[]> {
  const params = new URLSearchParams({ destination })
  if (days != null && days > 0) params.set('days', String(days))
  if (API_BASE) {
    try {
      const res = await fetch(`${API_BASE}/api/itineraries?${params}`)
      const data = await res.json().catch(() => ({}))
      if (res.ok) {
        return Array.isArray(data) ? data : data.itineraries || []
      }
      const message = data.detail || data.error || res.statusText || 'Request failed'
      throw new Error(message)
    } catch (err) {
      if (err instanceof Error) throw err
      throw new Error('Could not load itineraries')
    }
  }
  return getStaticItineraries(destination)
}

export async function fetchItineraryById(id: string): Promise<Itinerary | null> {
  if (API_BASE) {
    try {
      const res = await fetch(`${API_BASE}/api/itineraries/${encodeURIComponent(id)}`)
      if (res.ok) {
        const data = await res.json()
        return data
      }
    } catch (_) {
      // fallback
    }
  }
  return getStaticItineraryById(id)
}

export async function fetchSuggestedThemes(): Promise<{ id: string; label: string; query: string; image: string }[]> {
  if (API_BASE) {
    try {
      const res = await fetch(`${API_BASE}/api/suggested`)
      if (res.ok) {
        const data = await res.json()
        return Array.isArray(data) ? data : data.suggested || []
      }
    } catch (_) {}
  }
  return getStaticSuggested()
}

function getStaticSuggested() {
  return [
    { id: 'backpacking-europe', label: 'Backpacking across Europe', query: 'Central Europe', image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600' },
    { id: 'bali-trails', label: 'Bali trails', query: 'Bali', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600' },
    { id: 'weekend-paris', label: 'Weekend in Paris', query: 'Paris', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600' },
    { id: 'central-europe', label: 'Vienna → Budapest → Prague', query: 'Central Europe', image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=600' },
    { id: 'greek-islands', label: 'Greek Islands hop', query: 'Greek Islands', image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=600' },
    { id: 'budapest-culture', label: 'Budapest cultural escape', query: 'Budapest', image: 'https://images.unsplash.com/photo-1549109786-eb80da56e693?w=600' },
  ]
}

function getStaticItineraries(destination: string): Itinerary[] {
  const all = getStaticItinerariesList()
  const q = destination.toLowerCase()
  return all.filter(
    (i) =>
      i.cities.some((c) => c.toLowerCase().includes(q)) ||
      i.theme.toLowerCase().includes(q) ||
      i.title.toLowerCase().includes(q) ||
      (q === 'budapest' && i.cities.some((c) => c.toLowerCase().includes('budapest'))) ||
      (q === 'central europe' && i.cities.length > 1) ||
      (q === 'bali' && i.theme.toLowerCase().includes('bali')) ||
      (q === 'paris' && i.cities.some((c) => c.toLowerCase().includes('paris'))) ||
      (q === 'greek islands' && i.cities.some((c) => c.toLowerCase().includes('greece')))
  )
}

function getStaticItineraryById(id: string): Itinerary | null {
  return getStaticItinerariesList().find((i) => i.id === id) || null
}

function getStaticItinerariesList(): Itinerary[] {
  return [
    {
      id: 'budapest-3day-cultural',
      title: '3-Day Cultural Escape in Budapest',
      subtitle: 'Thermal baths, ruin bars & the Danube',
      durationDays: 3,
      cities: ['Budapest'],
      theme: 'Cultural',
      image: 'https://images.unsplash.com/photo-1549109786-eb80da56e693?w=800',
      popularityScore: 98,
      summary: 'A compact loop built from thousands of real trips: start at the Parliament and Chain Bridge, soak at Széchenyi, explore the Castle District, then evenings in the Jewish Quarter and ruin bars. Stays cluster in District V and VII for walkability.',
      routeSegments: [],
      stays: [
        { id: 'stay-1', title: 'Central Pest Apartment with Danube View', type: 'Entire apartment', location: 'District V, Budapest', city: 'Budapest', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400', rating: 4.92, reviewCount: 124, pricePerNight: 89, nights: 3, dayCheckIn: 1 },
      ],
      experiences: [
        { id: 'exp-1', title: 'Széchenyi Thermal Bath & Spa', category: 'Wellness', duration: '3 hours', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400', rating: 4.9, reviewCount: 210, price: 28, dayIndex: 1 },
        { id: 'exp-2', title: 'Budapest Castle District Walking Tour', category: 'History', duration: '2.5 hours', image: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=400', rating: 4.85, reviewCount: 156, price: 35, dayIndex: 1 },
        { id: 'exp-3', title: 'Ruin Bar Crawl with Local Guide', category: 'Nightlife', duration: '3 hours', image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400', rating: 4.88, reviewCount: 89, price: 42, dayIndex: 2 },
      ],
    },
    {
      id: 'central-europe-7day',
      title: 'Week-Long Central Europe Trail',
      subtitle: 'Vienna → Budapest → Prague',
      durationDays: 7,
      cities: ['Vienna', 'Budapest', 'Prague'],
      theme: 'Multi-city',
      image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800',
      popularityScore: 95,
      summary: 'The most-booked route for first-time Central Europe visitors: two nights in Vienna for palaces and coffee culture, two in Budapest for baths and nightlife, three in Prague for Old Town and castles. Train links between cities; stays near main stations.',
      routeSegments: [
        { from: 'Vienna', to: 'Budapest', distanceKm: 245, durationFormatted: '~2.5 hr by train' },
        { from: 'Budapest', to: 'Prague', distanceKm: 530, durationFormatted: '~6.5 hr by train' },
      ],
      stays: [
        { id: 'stay-v1', title: 'Vienna Innere Stadt Loft', type: 'Entire loft', location: 'Innere Stadt, Vienna', city: 'Vienna', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400', rating: 4.88, reviewCount: 76, pricePerNight: 120, nights: 2, dayCheckIn: 1 },
        { id: 'stay-b1', title: 'Pest Designer Flat', type: 'Entire apartment', location: 'District VII, Budapest', city: 'Budapest', image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400', rating: 4.9, reviewCount: 98, pricePerNight: 72, nights: 2, dayCheckIn: 3 },
        { id: 'stay-p1', title: 'Prague Old Town Apartment', type: 'Entire apartment', location: 'Staré Město, Prague', city: 'Prague', image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400', rating: 4.91, reviewCount: 112, pricePerNight: 95, nights: 3, dayCheckIn: 5 },
      ],
      experiences: [
        { id: 'exp-v1', title: 'Schönbrunn Palace & Gardens', category: 'History', duration: '4 hours', image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=400', rating: 4.93, reviewCount: 320, price: 24, dayIndex: 1 },
        { id: 'exp-b2', title: 'Danube River Dinner Cruise', category: 'Dining', duration: '2 hours', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400', rating: 4.7, reviewCount: 145, price: 65, dayIndex: 4 },
        { id: 'exp-p1', title: 'Prague Castle & St. Vitus Cathedral', category: 'Culture', duration: '3 hours', image: 'https://images.unsplash.com/photo-1541849546-216549ae216d?w=400', rating: 4.89, reviewCount: 278, price: 18, dayIndex: 6 },
      ],
    },
    {
      id: 'budapest-5day-food',
      title: '5-Day Food & Markets in Budapest',
      subtitle: 'Markets, wine & local tastings',
      durationDays: 5,
      cities: ['Budapest'],
      theme: 'Food & Drink',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800',
      popularityScore: 91,
      summary: 'Curated from travelers who prioritize food: Great Market Hall, wine tastings in Buda, cooking class in a local home, and the best ruin bar bites. Stay in District IX for market access and tram to the rest of the city.',
      routeSegments: [],
      stays: [
        { id: 'stay-f1', title: 'Ferencváros Flat near Great Market', type: 'Entire apartment', location: 'District IX, Budapest', city: 'Budapest', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400', rating: 4.87, reviewCount: 67, pricePerNight: 68, nights: 5, dayCheckIn: 1 },
      ],
      experiences: [
        { id: 'exp-f1', title: 'Great Market Hall Food Tour', category: 'Food', duration: '2 hours', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400', rating: 4.92, reviewCount: 134, price: 45, dayIndex: 1 },
        { id: 'exp-f2', title: 'Hungarian Cooking Class in a Local Home', category: 'Cooking', duration: '4 hours', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400', rating: 4.95, reviewCount: 88, price: 78, dayIndex: 3 },
      ],
    },
  ]
}
