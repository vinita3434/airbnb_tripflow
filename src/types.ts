export type StepId = 'search' | 'discover' | 'preview' | 'customize' | 'book'

export interface Stay {
  id: string
  title: string
  type: string
  location: string
  city?: string
  image: string
  rating: number
  reviewCount: number
  pricePerNight: number
  nights: number
  /** Day of trip when check-in happens (1-based). Used to show stays per day. */
  dayCheckIn?: number
}

export interface Experience {
  id: string
  title: string
  category: string
  duration: string
  image: string
  rating: number
  reviewCount: number
  price: number
  dayIndex: number
}

/** Segment between two cities (e.g. Budapest → Vienna: 245 km) */
export interface RouteSegment {
  from: string
  to: string
  distanceKm: number
  durationFormatted?: string
}

export interface Itinerary {
  id: string
  title: string
  subtitle: string
  durationDays: number
  cities: string[]
  theme: string
  image: string
  stays: Stay[]
  experiences: Experience[]
  summary: string
  popularityScore: number
  /** Real route segments with distance/duration (e.g. from Google or static data) */
  routeSegments?: RouteSegment[]
}

export interface ItineraryCustomization {
  durationDays: number | null
  removedStayIds: string[]
  removedExperienceIds: string[]
  removedCityNames: string[]
  addedCities: string[]
  swappedExperiences: Record<string, string>
}

export interface SearchState {
  destination: string
  itineraries: Itinerary[]
  selectedItinerary: Itinerary | null
  customizations: ItineraryCustomization
}
