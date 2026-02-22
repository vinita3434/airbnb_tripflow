export type StepId = 'search' | 'discover' | 'preview' | 'customize' | 'book'

export interface Stay {
  id: string
  title: string
  type: string
  location: string
  image: string
  rating: number
  reviewCount: number
  pricePerNight: number
  nights: number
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
}

export interface SearchState {
  destination: string
  itineraries: Itinerary[]
  selectedItinerary: Itinerary | null
  customizations: {
    swappedExperiences: Record<string, string>
    durationDays: number | null
    addedCities: string[]
  }
}
