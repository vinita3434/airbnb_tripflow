import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchSuggestedThemes } from '../api/client'

const quickSuggestions = ['Budapest', 'Switzerland', 'Paris', 'Central Europe']
const dayOptions = [3, 5, 7, 10]

export function SearchPage() {
  const [query, setQuery] = useState('')
  const [days, setDays] = useState<number | null>(null)
  const [suggested, setSuggested] = useState<{ id: string; label: string; query: string; image: string }[]>([])
  const navigate = useNavigate()

  useEffect(() => {
    fetchSuggestedThemes().then(setSuggested)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const dest = query.trim() || 'Budapest'
    navigate('/discover', { state: { destination: dest, days } })
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:py-16">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-airbnbBlack sm:text-4xl">
          Where do you want to go?
        </h1>
        <p className="mt-2 text-airbnbGray">
          Pick your trip length, then search any country, region, or city. We’ll suggest 3 itineraries.
        </p>
      </div>

      <form onSubmit={handleSearch} className="mt-8 space-y-8">
        <div>
          <label className="block text-center text-sm font-semibold text-airbnbBlack">
            Number of days
          </label>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {dayOptions.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDays(days === d ? null : d)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  days === d
                    ? 'bg-[#FF5A5F] text-white'
                    : 'border-2 border-airbnbGrayLighter bg-white text-airbnbGray hover:border-airbnbGrayLight'
                }`}
              >
                {d} days
              </button>
            ))}
          </div>
          <p className="mt-2 text-center text-xs text-airbnbGrayLight">
            Optional — itineraries will match this length when possible
          </p>
        </div>

        <div>
          <label className="block text-center text-sm font-semibold text-airbnbBlack">
            Destination (country, region, or city)
          </label>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:rounded-full sm:border-2 sm:border-airbnbGrayLighter sm:bg-white sm:p-1.5 sm:shadow-airbnb">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. Switzerland, Interlaken, Bali"
              className="min-w-0 flex-1 rounded-full border-2 border-airbnbGrayLighter bg-white px-5 py-3.5 text-airbnbBlack placeholder-airbnbGrayLight focus:border-[#FF5A5F] focus:outline-none focus:ring-2 focus:ring-[#FF5A5F]/20 sm:border-0 sm:focus:ring-0"
            />
            <button type="submit" className="btn-primary shrink-0">
              Find itineraries
            </button>
          </div>
        </div>
      </form>

      <div className="mt-6">
        <p className="text-center text-sm text-airbnbGrayLight">Try</p>
        <div className="mt-2 flex flex-wrap justify-center gap-2">
          {quickSuggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setQuery(s)
                navigate('/discover', { state: { destination: s, days } })
              }}
              className="rounded-full border border-airbnbGrayLighter bg-white px-4 py-2 text-sm font-medium text-airbnbGray transition hover:border-airbnbGrayLight hover:bg-airbnbGrayLightest"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {suggested.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-bold text-airbnbBlack">Popular itineraries</h2>
          <p className="mt-1 text-sm text-airbnbGray">Pick one to explore without searching</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {suggested.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  navigate('/discover', { state: { destination: item.query, days } })
                }
                className="card group flex flex-col overflow-hidden text-left transition"
              >
                <div className="relative aspect-[3/2] overflow-hidden">
                  <img
                    src={item.image}
                    alt=""
                    className="h-full w-full object-cover transition group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="font-semibold text-white drop-shadow">
                      {item.label}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
