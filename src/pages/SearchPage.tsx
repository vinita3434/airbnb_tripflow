import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const suggestions = ['Budapest', 'Vienna', 'Prague', 'Central Europe']

export function SearchPage() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const dest = query.trim() || 'Budapest'
    navigate('/discover', { state: { destination: dest } })
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:py-24">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#FF5A5F]">
          Step 1 — Search
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-airbnbBlack sm:text-5xl">
          Where do you want to go?
        </h1>
        <p className="mt-3 text-lg text-airbnbGray">
          Get curated itineraries from real travelers. Plan less, experience more.
        </p>
      </div>

      <form onSubmit={handleSearch} className="mt-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:rounded-full sm:border-2 sm:border-airbnbGrayLighter sm:bg-white sm:p-1.5 sm:shadow-airbnb">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="City or region (e.g. Budapest)"
            className="min-w-0 flex-1 rounded-full border-2 border-airbnbGrayLighter bg-white px-5 py-3.5 text-airbnbBlack placeholder-airbnbGrayLight focus:border-[#FF5A5F] focus:outline-none focus:ring-2 focus:ring-[#FF5A5F]/20 sm:border-0 sm:focus:ring-0"
          />
          <button type="submit" className="btn-primary shrink-0">
            Find itineraries
          </button>
        </div>
      </form>

      <div className="mt-8">
        <p className="text-center text-sm text-airbnbGrayLight">Try</p>
        <div className="mt-2 flex flex-wrap justify-center gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setQuery(s)
                navigate('/discover', { state: { destination: s } })
              }}
              className="rounded-full border border-airbnbGrayLighter bg-white px-4 py-2 text-sm font-medium text-airbnbGray transition hover:border-airbnbGrayLight hover:bg-airbnbGrayLightest"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-20 card-subtle p-6 text-center">
        <p className="text-sm font-semibold text-airbnbGray">
          How it works
        </p>
        <p className="mt-2 text-airbnbGray">
          Search → Discover trip patterns → Preview stays & experiences → Customize → Book in one flow.
        </p>
      </div>

      <div className="mt-12 card-subtle p-6">
        <p className="text-center text-sm font-semibold text-airbnbGray">
          Hybrid flow — User journey & system logic
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#FF5A5F]">User journey</p>
            <ol className="mt-3 space-y-2 text-sm text-airbnbGray">
              <li className="flex gap-2"><span className="text-airbnbGrayLight">1.</span> Search destination</li>
              <li className="flex gap-2"><span className="text-airbnbGrayLight">2.</span> Discover itineraries</li>
              <li className="flex gap-2"><span className="text-airbnbGrayLight">3.</span> Preview feed (stays + experiences)</li>
              <li className="flex gap-2"><span className="text-airbnbGrayLight">4.</span> Customize (swap, duration, cities)</li>
              <li className="flex gap-2"><span className="text-airbnbGrayLight">5.</span> Book in one flow</li>
            </ol>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-airbnbGrayLight">Internal / AI</p>
            <ol className="mt-3 space-y-2 text-sm text-airbnbGray">
              <li className="flex gap-2"><span className="text-airbnbGrayLighter">·</span> Aggregate trip data</li>
              <li className="flex gap-2"><span className="text-airbnbGrayLighter">·</span> Cluster trip patterns</li>
              <li className="flex gap-2"><span className="text-airbnbGrayLighter">·</span> Rank by popularity & satisfaction</li>
              <li className="flex gap-2"><span className="text-airbnbGrayLighter">·</span> LLM narratives & highlights</li>
              <li className="flex gap-2"><span className="text-airbnbGrayLighter">·</span> Personalize to user profile</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}
