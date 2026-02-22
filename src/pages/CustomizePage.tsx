import { useParams, useNavigate } from 'react-router-dom'
import { useTrip } from '../context/TripContext'
import { useState, useEffect } from 'react'
import { fetchItineraryById } from '../api/client'
import type { Itinerary } from '../types'

export function CustomizePage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const {
    baseItinerary,
    setBaseItinerary,
    customization,
    setDurationDays,
    setAddedCities,
    removeStay,
    addStay,
    removeExperience,
    addExperience,
    removeCity,
    addCity,
    isStayRemoved,
    isExperienceRemoved,
    isCityRemoved,
  } = useTrip()
  const [itinerary, setItinerary] = useState<Itinerary | null>(baseItinerary)
  const [addedCity, setAddedCityInput] = useState('')
  const [loading, setLoading] = useState(!baseItinerary || baseItinerary.id !== id)

  useEffect(() => {
    if (!id) return
    if (baseItinerary?.id === id) {
      setItinerary(baseItinerary)
      setLoading(false)
      return
    }
    setLoading(true)
    fetchItineraryById(id).then((data) => {
      setItinerary(data)
      if (data) setBaseItinerary(data)
      setLoading(false)
    })
  }, [id, baseItinerary, setBaseItinerary])

  const duration = customization.durationDays ?? itinerary?.durationDays ?? 3
  const cities = [
    ...(itinerary?.cities ?? []).filter((c) => !isCityRemoved(c)),
    ...customization.addedCities,
  ]
  if (addedCity.trim() && !cities.includes(addedCity.trim())) {
    cities.push(addedCity.trim())
  }

  const handleAddCity = () => {
    const city = addedCity.trim()
    if (!city || customization.addedCities.includes(city)) return
    setAddedCities([...customization.addedCities, city])
    setAddedCityInput('')
  }

  if (loading) return <div className="mx-auto max-w-4xl px-4 py-16 text-center text-airbnbGray">Loading…</div>
  if (!itinerary) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center text-airbnbGray">
        Itinerary not found.{' '}
        <button onClick={() => navigate('/discover')} className="font-semibold text-[#FF5A5F] underline hover:no-underline">
          Back to discover
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:py-14">
      <h1 className="text-3xl font-bold text-airbnbBlack">Make it yours</h1>
      <p className="mt-2 text-airbnbGray">Swap activities, adjust duration, drop or add cities.</p>

      <section className="mt-10 card p-6">
        <h2 className="font-bold text-airbnbBlack">Duration</h2>
        <p className="mt-1 text-sm text-airbnbGray">Final booking will use this number of days.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {[2, 3, 4, 5, 7].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDurationDays(d)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                duration === d ? 'bg-[#FF5A5F] text-white' : 'border-2 border-airbnbGrayLighter bg-white text-airbnbGray hover:border-airbnbGrayLight'
              }`}
            >
              {d} days
            </button>
          ))}
        </div>
      </section>

      <section className="mt-6 card p-6">
        <h2 className="font-bold text-airbnbBlack">Stays — drop any</h2>
        <p className="mt-1 text-sm text-airbnbGray">Removed stays won’t appear in your booking.</p>
        <div className="mt-4 space-y-3">
          {itinerary.stays.map((stay) => (
            <div
              key={stay.id}
              className={`flex items-center justify-between rounded-xl border p-4 ${
                isStayRemoved(stay.id) ? 'border-red-200 bg-red-50/50' : 'border-airbnbGrayLighter bg-airbnbGrayLightest'
              }`}
            >
              <span className={isStayRemoved(stay.id) ? 'line-through text-airbnbGray' : 'font-medium text-airbnbBlack'}>
                {stay.title}
              </span>
              <button
                type="button"
                onClick={() => (isStayRemoved(stay.id) ? addStay(stay.id) : removeStay(stay.id))}
                className="text-sm font-semibold text-[#FF5A5F]"
              >
                {isStayRemoved(stay.id) ? 'Add back' : 'Remove'}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 card p-6">
        <h2 className="font-bold text-airbnbBlack">Experiences — drop any</h2>
        <div className="mt-4 space-y-3">
          {itinerary.experiences.map((exp) => (
            <div
              key={exp.id}
              className={`flex items-center justify-between rounded-xl border p-4 ${
                isExperienceRemoved(exp.id) ? 'border-red-200 bg-red-50/50' : 'border-airbnbGrayLighter bg-airbnbGrayLightest'
              }`}
            >
              <span className={isExperienceRemoved(exp.id) ? 'line-through text-airbnbGray' : 'font-medium text-airbnbBlack'}>
                {exp.title} · ${exp.price}
              </span>
              <button
                type="button"
                onClick={() => (isExperienceRemoved(exp.id) ? addExperience(exp.id) : removeExperience(exp.id))}
                className="text-sm font-semibold text-[#FF5A5F]"
              >
                {isExperienceRemoved(exp.id) ? 'Add back' : 'Remove'}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 card p-6">
        <h2 className="font-bold text-airbnbBlack">Cities</h2>
        <p className="mt-1 text-sm text-airbnbGray">Remove a city or add another stop.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {itinerary.cities.map((city) => (
            <span
              key={city}
              className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${
                isCityRemoved(city) ? 'bg-red-100 text-red-700 line-through' : 'bg-airbnbGrayLightest text-airbnbGray'
              }`}
            >
              {city}
              <button
                type="button"
                onClick={() => (isCityRemoved(city) ? addCity(city) : removeCity(city))}
                className="ml-1 font-semibold text-[#FF5A5F]"
              >
                {isCityRemoved(city) ? 'Add back' : '×'}
              </button>
            </span>
          ))}
        </div>
        <div className="mt-4 flex gap-2">
          <input
            type="text"
            value={addedCity}
            onChange={(e) => setAddedCityInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddCity()}
            placeholder="Add city (e.g. Bratislava)"
            className="flex-1 rounded-lg border border-airbnbGrayLighter bg-white px-4 py-2.5 text-airbnbBlack placeholder-airbnbGrayLight focus:border-[#FF5A5F] focus:outline-none focus:ring-2 focus:ring-[#FF5A5F]/20"
          />
          <button type="button" onClick={handleAddCity} className="btn-secondary shrink-0">
            Add city
          </button>
        </div>
        {cities.length > 0 && (
          <p className="mt-2 text-sm text-airbnbGray">Route: {cities.join(' → ')}</p>
        )}
      </section>

      <div className="mt-10 flex flex-wrap gap-4">
        <button onClick={() => navigate(`/itinerary/${id}/book`)} className="btn-primary">
          Continue to book
        </button>
        <button onClick={() => navigate(`/itinerary/${id}`)} className="btn-secondary">
          Back to preview
        </button>
      </div>
    </div>
  )
}
