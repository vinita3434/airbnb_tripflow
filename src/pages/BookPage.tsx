import { useParams, useNavigate } from 'react-router-dom'
import { mockItineraries } from '../data/mockItineraries'

export function BookPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const itinerary = mockItineraries.find((i) => i.id === id)

  if (!itinerary) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center text-airbnbGray">
        Itinerary not found.{' '}
        <button onClick={() => navigate('/discover')} className="font-semibold text-[#FF5A5F] underline hover:no-underline">Back to discover</button>
      </div>
    )
  }

  const stayTotal = itinerary.stays.reduce(
    (sum, s) => sum + s.pricePerNight * s.nights,
    0
  )
  const expTotal = itinerary.experiences.reduce((sum, e) => sum + e.price, 0)
  const total = stayTotal + expTotal

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:py-14">
      <p className="text-sm font-semibold uppercase tracking-wider text-[#FF5A5F]">
        Step 5 — Book
      </p>
      <h1 className="mt-2 text-3xl font-bold text-airbnbBlack">
        Confirm your trip
      </h1>
      <p className="mt-2 text-airbnbGray">
        One flow for stays and experiences.
      </p>

      <div className="mt-10 card p-6">
        <h2 className="font-bold text-airbnbBlack">
          {itinerary.title}
        </h2>
        <p className="mt-1 text-sm text-airbnbGray">
          {itinerary.durationDays} days · {itinerary.cities.join(' → ')}
        </p>

        <div className="mt-6 space-y-3 border-t border-airbnbGrayLighter pt-6">
          <div className="flex justify-between text-airbnbGray">
            <span>Stays ({itinerary.stays.length})</span>
            <span>${stayTotal}</span>
          </div>
          <div className="flex justify-between text-airbnbGray">
            <span>Experiences ({itinerary.experiences.length})</span>
            <span>${expTotal}</span>
          </div>
          <div className="flex justify-between border-t border-airbnbGrayLighter pt-3 text-lg font-bold text-airbnbBlack">
            <span>Total</span>
            <span>${total}</span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <label className="block text-sm font-semibold text-airbnbGray">
            Book full itinerary
          </label>
          <button
            type="button"
            onClick={() => alert('Booking flow would start here (e.g. redirect to checkout).')}
            className="btn-primary w-full"
          >
            Book all — ${total}
          </button>
          <p className="text-center text-sm text-airbnbGrayLight">
            or book stays and experiences separately in the preview
          </p>
        </div>
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={() => navigate(`/itinerary/${id}/customize`)}
          className="font-semibold text-[#FF5A5F] hover:underline"
        >
          ← Back to customize
        </button>
      </div>
    </div>
  )
}
