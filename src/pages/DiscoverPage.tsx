import { useLocation, useNavigate } from 'react-router-dom'
import { getItinerariesForDestination } from '../data/mockItineraries'
import { useEffect, useState } from 'react'
import type { Itinerary } from '../types'

export function DiscoverPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const destination = (location.state as { destination?: string } | null)?.destination || 'Budapest'
  const [itineraries, setItineraries] = useState<Itinerary[]>(() => getItinerariesForDestination(destination))

  useEffect(() => {
    setItineraries(getItinerariesForDestination(destination))
  }, [destination])

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <p className="text-sm font-semibold uppercase tracking-wider text-[#FF5A5F]">
        Step 2 — Discover
      </p>
      <h1 className="mt-2 text-3xl font-bold text-airbnbBlack sm:text-4xl">
        Curated itineraries for {destination}
      </h1>
      <p className="mt-2 text-airbnbGray">
        Real trip patterns from verified travelers. Adopt, edit, or remix.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {itineraries.map((it) => (
          <ItineraryCard
            key={it.id}
            itinerary={it}
            onSelect={() => navigate(`/itinerary/${it.id}`)}
          />
        ))}
      </div>

      {itineraries.length === 0 && (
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
        <h3 className="font-bold text-airbnbBlack">
          {itinerary.title}
        </h3>
        <p className="mt-1 text-sm text-airbnbGray">{itinerary.subtitle}</p>
        <p className="mt-2 text-xs text-airbnbGrayLight">
          {itinerary.cities.join(' → ')} · {itinerary.theme}
        </p>
        <p className="mt-3 text-sm font-semibold text-[#FF5A5F]">
          Preview itinerary →
        </p>
      </div>
    </button>
  )
}
