import { useParams, useNavigate } from 'react-router-dom'
import { mockItineraries } from '../data/mockItineraries'
import type { Stay, Experience } from '../types'

export function PreviewPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const itinerary = mockItineraries.find((i) => i.id === id)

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
      <p className="text-sm font-semibold uppercase tracking-wider text-[#FF5A5F]">
        Step 3 — Preview
      </p>
      <h1 className="mt-2 text-3xl font-bold text-airbnbBlack">
        {itinerary.title}
      </h1>
      <p className="mt-1 text-airbnbGray">{itinerary.subtitle}</p>
      <p className="mt-4 text-airbnbGray">{itinerary.summary}</p>

      <section className="mt-10">
        <h2 className="text-lg font-bold text-airbnbBlack">
          Stays
        </h2>
        <div className="mt-4 space-y-4">
          {itinerary.stays.map((stay) => (
            <StayCard key={stay.id} stay={stay} />
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-bold text-airbnbBlack">
          Experiences
        </h2>
        <div className="mt-4 space-y-4">
          {itinerary.experiences.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} />
          ))}
        </div>
      </section>

      <div className="mt-12 flex flex-wrap gap-4">
        <button
          onClick={() => navigate(`/itinerary/${id}/customize`)}
          className="btn-primary"
        >
          Customize itinerary
        </button>
        <button
          onClick={() => navigate(`/itinerary/${id}/book`)}
          className="btn-secondary"
        >
          Book as-is
        </button>
      </div>
    </div>
  )
}

function StayCard({ stay }: { stay: Stay }) {
  return (
    <div className="card flex gap-4 p-4">
      <img
        src={stay.image}
        alt=""
        className="h-24 w-32 shrink-0 rounded-lg object-cover"
      />
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-airbnbBlack">{stay.title}</h3>
        <p className="text-sm text-airbnbGray">{stay.type} · {stay.location}</p>
        <p className="mt-1 text-sm text-airbnbGrayLight">
          ★ {stay.rating} ({stay.reviewCount}) · ${stay.pricePerNight}/night × {stay.nights} nights
        </p>
      </div>
      <div className="shrink-0 text-right font-bold text-airbnbBlack">
        ${stay.pricePerNight * stay.nights}
      </div>
    </div>
  )
}

function ExperienceCard({ experience }: { experience: Experience }) {
  return (
    <div className="card flex gap-4 p-4">
      <img
        src={experience.image}
        alt=""
        className="h-24 w-32 shrink-0 rounded-lg object-cover"
      />
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-airbnbBlack">{experience.title}</h3>
        <p className="text-sm text-airbnbGray">{experience.category} · Day {experience.dayIndex} · {experience.duration}</p>
        <p className="mt-1 text-sm text-airbnbGrayLight">
          ★ {experience.rating} ({experience.reviewCount})
        </p>
      </div>
      <div className="shrink-0 text-right font-bold text-airbnbBlack">
        ${experience.price}
      </div>
    </div>
  )
}
