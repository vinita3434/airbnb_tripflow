import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { mockItineraries } from '../data/mockItineraries'
import type { Experience } from '../types'

const alternateExperiences: Experience[] = [
  {
    id: 'alt-1',
    title: 'Jewish Quarter Walking Tour',
    category: 'History',
    duration: '2 hours',
    image: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=400',
    rating: 4.86,
    reviewCount: 102,
    price: 32,
    dayIndex: 1,
  },
  {
    id: 'alt-2',
    title: 'Budapest Street Food Tour',
    category: 'Food',
    duration: '3 hours',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc84e?w=400',
    rating: 4.9,
    reviewCount: 78,
    price: 55,
    dayIndex: 2,
  },
]

export function CustomizePage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const itinerary = mockItineraries.find((i) => i.id === id)
  const [duration, setDuration] = useState(itinerary?.durationDays ?? 3)
  const [addedCity, setAddedCity] = useState('')

  if (!itinerary) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center text-airbnbGray">
        Itinerary not found.{' '}
        <button onClick={() => navigate('/discover')} className="font-semibold text-[#FF5A5F] underline hover:no-underline">Back to discover</button>
      </div>
    )
  }

  const cities = [...itinerary.cities]
  if (addedCity.trim()) cities.push(addedCity.trim())

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:py-14">
      <p className="text-sm font-semibold uppercase tracking-wider text-[#FF5A5F]">
        Step 4 — Customize
      </p>
      <h1 className="mt-2 text-3xl font-bold text-airbnbBlack">
        Make it yours
      </h1>
      <p className="mt-2 text-airbnbGray">
        Swap activities, adjust duration, or add cities.
      </p>

      <section className="mt-10 card p-6">
        <h2 className="font-bold text-airbnbBlack">Duration</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {[2, 3, 4, 5, 7].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDuration(d)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                duration === d
                  ? 'bg-[#FF5A5F] text-white'
                  : 'border-2 border-airbnbGrayLighter bg-white text-airbnbGray hover:border-airbnbGrayLight'
              }`}
            >
              {d} days
            </button>
          ))}
        </div>
      </section>

      <section className="mt-6 card p-6">
        <h2 className="font-bold text-airbnbBlack">Swap an experience</h2>
        <p className="mt-1 text-sm text-airbnbGray">
          Replace any activity with an alternative below.
        </p>
        <div className="mt-4 space-y-4">
          {itinerary.experiences.map((exp) => (
            <div key={exp.id} className="flex flex-wrap items-center gap-4 rounded-xl border border-airbnbGrayLighter bg-airbnbGrayLightest p-4">
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-airbnbBlack">{exp.title}</p>
                <p className="text-sm text-airbnbGray">{exp.category} · ${exp.price}</p>
              </div>
              <select className="rounded-lg border border-airbnbGrayLighter bg-white px-3 py-2 text-sm text-airbnbBlack focus:border-[#FF5A5F] focus:outline-none focus:ring-2 focus:ring-[#FF5A5F]/20">
                <option>Keep</option>
                {alternateExperiences.map((a) => (
                  <option key={a.id}>{a.title} (${a.price})</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 card p-6">
        <h2 className="font-bold text-airbnbBlack">Add a city</h2>
        <p className="mt-1 text-sm text-airbnbGray">
          Extend your trip with another stop (e.g. Bratislava).
        </p>
        <div className="mt-4 flex gap-3">
          <input
            type="text"
            value={addedCity}
            onChange={(e) => setAddedCity(e.target.value)}
            placeholder="City name"
            className="flex-1 rounded-lg border border-airbnbGrayLighter bg-white px-4 py-2.5 text-airbnbBlack placeholder-airbnbGrayLight focus:border-[#FF5A5F] focus:outline-none focus:ring-2 focus:ring-[#FF5A5F]/20"
          />
        </div>
        {cities.length > itinerary.cities.length && (
          <p className="mt-2 text-sm text-airbnbGray">
            Route: {cities.join(' → ')}
          </p>
        )}
      </section>

      <div className="mt-10 flex flex-wrap gap-4">
        <button
          onClick={() => navigate(`/itinerary/${id}/book`)}
          className="btn-primary"
        >
          Continue to book
        </button>
        <button
          onClick={() => navigate(`/itinerary/${id}`)}
          className="btn-secondary"
        >
          Back to preview
        </button>
      </div>
    </div>
  )
}
