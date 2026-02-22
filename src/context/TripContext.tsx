import { createContext, useContext, useCallback, useMemo, useState, type ReactNode } from 'react'
import type { Itinerary, Stay, Experience, ItineraryCustomization } from '../types'

const defaultCustomization: ItineraryCustomization = {
  durationDays: null,
  removedStayIds: [],
  removedExperienceIds: [],
  removedCityNames: [],
  addedCities: [],
  swappedExperiences: {},
}

type TripContextValue = {
  baseItinerary: Itinerary | null
  setBaseItinerary: (it: Itinerary | null) => void
  customization: ItineraryCustomization
  setDurationDays: (d: number) => void
  removeStay: (stayId: string) => void
  addStay: (stayId: string) => void
  removeExperience: (expId: string) => void
  addExperience: (expId: string) => void
  removeCity: (cityName: string) => void
  addCity: (cityName: string) => void
  setAddedCities: (cities: string[]) => void
  swapExperience: (expId: string, newExpId: string) => void
  resetCustomization: () => void
  getFinalItinerary: () => Itinerary | null
  isStayRemoved: (id: string) => boolean
  isExperienceRemoved: (id: string) => boolean
  isCityRemoved: (name: string) => boolean
}

const TripContext = createContext<TripContextValue | null>(null)

export function TripProvider({ children }: { children: ReactNode }) {
  const [baseItinerary, setBaseItinerary] = useState<Itinerary | null>(null)
  const [customization, setCustomization] = useState<ItineraryCustomization>(defaultCustomization)

  const setDurationDays = useCallback((d: number) => {
    setCustomization((c) => ({ ...c, durationDays: d }))
  }, [])

  const removeStay = useCallback((stayId: string) => {
    setCustomization((c) => ({
      ...c,
      removedStayIds: c.removedStayIds.includes(stayId) ? c.removedStayIds : [...c.removedStayIds, stayId],
    }))
  }, [])

  const addStay = useCallback((stayId: string) => {
    setCustomization((c) => ({
      ...c,
      removedStayIds: c.removedStayIds.filter((id) => id !== stayId),
    }))
  }, [])

  const removeExperience = useCallback((expId: string) => {
    setCustomization((c) => ({
      ...c,
      removedExperienceIds: c.removedExperienceIds.includes(expId) ? c.removedExperienceIds : [...c.removedExperienceIds, expId],
    }))
  }, [])

  const addExperience = useCallback((expId: string) => {
    setCustomization((c) => ({
      ...c,
      removedExperienceIds: c.removedExperienceIds.filter((id) => id !== expId),
    }))
  }, [])

  const removeCity = useCallback((cityName: string) => {
    setCustomization((c) => ({
      ...c,
      removedCityNames: c.removedCityNames.includes(cityName) ? c.removedCityNames : [...c.removedCityNames, cityName],
    }))
  }, [])

  const addCity = useCallback((cityName: string) => {
    setCustomization((c) => ({
      ...c,
      removedCityNames: c.removedCityNames.filter((n) => n !== cityName),
    }))
  }, [])

  const setAddedCities = useCallback((cities: string[]) => {
    setCustomization((c) => ({ ...c, addedCities: cities }))
  }, [])

  const swapExperience = useCallback((expId: string, newExpId: string) => {
    setCustomization((c) => ({
      ...c,
      swappedExperiences: { ...c.swappedExperiences, [expId]: newExpId },
    }))
  }, [])

  const resetCustomization = useCallback(() => {
    setCustomization(defaultCustomization)
  }, [])

  const isStayRemoved = useCallback(
    (id: string) => customization.removedStayIds.includes(id),
    [customization.removedStayIds]
  )

  const isExperienceRemoved = useCallback(
    (id: string) => customization.removedExperienceIds.includes(id),
    [customization.removedExperienceIds]
  )

  const isCityRemoved = useCallback(
    (name: string) => customization.removedCityNames.includes(name),
    [customization.removedCityNames]
  )

  const getFinalItinerary = useCallback((): Itinerary | null => {
    if (!baseItinerary) return null
    const dur = customization.durationDays ?? baseItinerary.durationDays
    const cities = [...baseItinerary.cities.filter((c) => !customization.removedCityNames.includes(c)), ...customization.addedCities]
    let stays: Stay[] = baseItinerary.stays
      .filter((s) => !customization.removedStayIds.includes(s.id))
      .filter((s) => {
        const city = s.city || s.location.split(',')[0]?.trim() || ''
        return !customization.removedCityNames.some((r) => city.includes(r) || r.includes(city))
      })
    const totalNightsOriginal = stays.reduce((sum, s) => sum + s.nights, 0)
    if (dur > 0 && totalNightsOriginal > 0 && totalNightsOriginal !== dur) {
      const scale = dur / totalNightsOriginal
      stays = stays.map((s) => ({
        ...s,
        nights: Math.max(1, Math.round(s.nights * scale)),
      }))
    }
    const experiences: Experience[] = baseItinerary.experiences.filter(
      (e) => !customization.removedExperienceIds.includes(e.id)
    )
    return {
      ...baseItinerary,
      durationDays: dur,
      cities,
      stays,
      experiences,
    }
  }, [baseItinerary, customization])

  const value = useMemo<TripContextValue>(
    () => ({
      baseItinerary,
      setBaseItinerary,
      customization,
      setDurationDays,
      removeStay,
      addStay,
      removeExperience,
      addExperience,
      removeCity,
      addCity,
      setAddedCities,
      swapExperience,
      resetCustomization,
      getFinalItinerary,
      isStayRemoved,
      isExperienceRemoved,
      isCityRemoved,
    }),
    [
      baseItinerary,
      customization,
      setDurationDays,
      removeStay,
      addStay,
      removeExperience,
      addExperience,
      removeCity,
      addCity,
      setAddedCities,
      swapExperience,
      resetCustomization,
      getFinalItinerary,
      isStayRemoved,
      isExperienceRemoved,
      isCityRemoved,
    ]
  )

  return <TripContext.Provider value={value}>{children}</TripContext.Provider>
}

export function useTrip() {
  const ctx = useContext(TripContext)
  if (!ctx) throw new Error('useTrip must be used within TripProvider')
  return ctx
}
