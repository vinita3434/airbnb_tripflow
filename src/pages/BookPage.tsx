import { useParams, useNavigate } from 'react-router-dom'
import { useTrip } from '../context/TripContext'

export function BookPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { getFinalItinerary, baseItinerary } = useTrip()
  const itinerary = getFinalItinerary()

  if (!itinerary && !baseItinerary) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center text-airbnbGray">
        Itinerary not found.{' '}
        <button onClick={() => navigate('/discover')} className="font-semibold text-[#FF5A5F] underline hover:no-underline">
          Back to discover
        </button>
      </div>
    )
  }

  const final = itinerary || baseItinerary
  if (!final) return null

  const stayTotal = final.stays.reduce((sum, s) => sum + s.pricePerNight * s.nights, 0)
  const expTotal = final.experiences.reduce((sum, e) => sum + e.price, 0)
  const total = stayTotal + expTotal

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:py-14">
      <h1 className="text-3xl font-bold text-airbnbBlack">Confirm your trip</h1>
      <p className="mt-2 text-airbnbGray">One flow for stays and experiences. This reflects your customizations.</p>

      <div className="mt-10 card p-6">
        <h2 className="font-bold text-airbnbBlack">{final.title}</h2>
        <p className="mt-1 text-sm text-airbnbGray">
          {final.durationDays} days · {final.cities.join(' → ')}
        </p>

        <div className="mt-6 space-y-3 border-t border-airbnbGrayLighter pt-6">
          <div className="flex justify-between text-airbnbGray">
            <span>Stays ({final.stays.length})</span>
            <span>${stayTotal}</span>
          </div>
          <div className="flex justify-between text-airbnbGray">
            <span>Experiences ({final.experiences.length})</span>
            <span>${expTotal}</span>
          </div>
          <div className="flex justify-between border-t border-airbnbGrayLighter pt-3 text-lg font-bold text-airbnbBlack">
            <span>Total</span>
            <span>${total}</span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <label className="block text-sm font-semibold text-airbnbGray">Book full itinerary</label>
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
