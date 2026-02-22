import { useLocation, useNavigate } from 'react-router-dom'
import { fetchItineraries } from '../api/client'
import { useEffect, useState } from 'react'
import type { Itinerary } from '../types'

export function DiscoverPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const state = (location.state as { destination?: string; days?: number | null } | null) || {}
  const destination = state.destination || 'Budapest'
  const days = state.days ?? null
  const [itineraries, setItineraries] = useState<Itinerary[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    fetchItineraries(destination, days)
      .then((list) => {
        setItineraries(list)
        setLoading(false)
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Could not load itineraries')
        setItineraries([])
        setLoading(false)
      })
  }, [destination, days])

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <h1 className="text-3xl font-bold text-airbnbBlack sm:text-4xl">
        Curated itineraries for {destination}
      </h1>
      <p className="mt-2 text-airbnbGray">
        Real trip patterns from verified travelers. Adopt, edit, or remix.
      </p>

      {loading ? (
        <div className="mt-10 text-center text-airbnbGray">
          Generating 3 itineraries for {destination}
          {days ? ` (${days} days)` : ''}…
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {itineraries.map((it) => (
            <ItineraryCard
              key={it.id}
              itinerary={it}
              onSelect={() => navigate(`/itinerary/${it.id}`)}
            />
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="card mt-10 border-red-200 bg-red-50/50 p-8 text-center">
          <p className="font-semibold text-red-800">Could not generate itineraries</p>
          <p className="mt-2 text-sm text-red-700">{error}</p>
          <p className="mt-4 text-xs text-airbnbGray">
            Check OPENAI_API_KEY and OPENAI_BASE_URL in .env and restart the server.
          </p>
        </div>
      )}

      {!loading && !error && itineraries.length === 0 && (
        <div className="card mt-10 p-10 text-center text-airbnbGray">
          No itineraries found for “{destination}”. Try Budapest, Vienna, Prague, or Central Europe.
        </div>
      )}
    </div>
  )
}

function ItineraryCard({
  itinerary,
  onSelect,
}: {
  itinerary: Itinerary
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="card group flex flex-col overflow-hidden text-left transition"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-xl">
        <img
          src={itinerary.image}
          alt=""
          className="h-full w-full object-cover transition group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-airbnbBlack">
            {itinerary.durationDays} day{itinerary.durationDays !== 1 ? 's' : ''}
          </span>
          <span className="rounded-full bg-[#FF5A5F] px-2.5 py-1 text-xs font-semibold text-white">
            {itinerary.popularityScore}% match
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-bold text-airbnbBlack">{itinerary.title}</h3>
        <p className="mt-1 text-sm text-airbnbGray">{itinerary.subtitle}</p>
        <p className="mt-2 text-xs text-airbnbGrayLight">
          {itinerary.cities.join(' → ')} · {itinerary.theme}
        </p>
        <p className="mt-3 text-sm font-semibold text-[#FF5A5F]">Preview itinerary →</p>
      </div>
    </button>
  )
}
