import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { fetchItineraryById } from '../api/client'
import { useTrip } from '../context/TripContext'
import type { Stay, Experience, Itinerary } from '../types'

function getDaysWithItems(itinerary: Itinerary): { day: number; stays: Stay[]; experiences: Experience[] }[] {
  const days: { day: number; stays: Stay[]; experiences: Experience[] }[] = []
  const totalDays = itinerary.durationDays || 1
  for (let d = 1; d <= totalDays; d++) {
    const stays = itinerary.stays.filter((s) => (s.dayCheckIn ?? 1) === d)
    const experiences = itinerary.experiences.filter((e) => e.dayIndex === d)
    days.push({ day: d, stays, experiences })
  }
  return days
}

export function PreviewPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { setBaseItinerary, resetCustomization, removeStay, addStay, removeExperience, addExperience, removeCity, addCity, isStayRemoved, isExperienceRemoved, isCityRemoved } = useTrip()
  const [itinerary, setItinerary] = useState<Itinerary | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    fetchItineraryById(id).then((data) => {
      setItinerary(data)
      if (data) {
        setBaseItinerary(data)
        resetCustomization()
      }
      setLoading(false)
    })
  }, [id, setBaseItinerary, resetCustomization])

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
      <h1 className="text-3xl font-bold text-airbnbBlack">{itinerary.title}</h1>
      <p className="mt-1 text-airbnbGray">{itinerary.subtitle}</p>
      <p className="mt-4 text-airbnbGray">{itinerary.summary}</p>

      {itinerary.routeSegments && itinerary.routeSegments.length > 0 && (
        <div className="mt-6 card-subtle p-4">
          <p className="text-sm font-semibold text-airbnbBlack">Route & distances</p>
          <ul className="mt-2 space-y-1 text-sm text-airbnbGray">
            {itinerary.routeSegments.map((seg, i) => (
              <li key={i}>
                {seg.from} → {seg.to}: {seg.distanceKm} km{seg.durationFormatted ? ` (${seg.durationFormatted})` : ''}
              </li>
            ))}
          </ul>
        </div>
      )}

      <section className="mt-10">
        <h2 className="text-lg font-bold text-airbnbBlack">Day by day</h2>
        <p className="mt-1 text-sm text-airbnbGray">Stays and experiences mapped to each day</p>
        {getDaysWithItems(itinerary).map(({ day, stays, experiences }) => (
          <div key={day} className="mt-6 card p-5">
            <h3 className="font-bold text-airbnbBlack">Day {day}</h3>
            <div className="mt-4 space-y-4">
              {stays
                .filter((s) => !isStayRemoved(s.id))
                .map((stay) => (
                  <StayCard
                    key={stay.id}
                    stay={stay}
                    removed={isStayRemoved(stay.id)}
                    onRemove={() => removeStay(stay.id)}
                    onAddBack={() => addStay(stay.id)}
                  />
                ))}
              {stays.filter((s) => isStayRemoved(s.id)).map((stay) => (
                <div key={stay.id} className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50/50 p-4">
                  <span className="text-airbnbGray line-through">{stay.title}</span>
                  <button type="button" onClick={() => addStay(stay.id)} className="text-sm font-semibold text-[#FF5A5F]">
                    Add back
                  </button>
                </div>
              ))}
              {experiences
                .filter((e) => !isExperienceRemoved(e.id))
                .map((exp) => (
                  <ExperienceCard
                    key={exp.id}
                    experience={exp}
                    removed={false}
                    onRemove={() => removeExperience(exp.id)}
                    onAddBack={() => addExperience(exp.id)}
                  />
                ))}
              {experiences.filter((e) => isExperienceRemoved(e.id)).map((exp) => (
                <div key={exp.id} className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50/50 p-4">
                  <span className="text-airbnbGray line-through">{exp.title}</span>
                  <button type="button" onClick={() => addExperience(exp.id)} className="text-sm font-semibold text-[#FF5A5F]">
                    Add back
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-bold text-airbnbBlack">Cities</h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {itinerary.cities
            .filter((c) => !isCityRemoved(c))
            .map((city) => (
              <span
                key={city}
                className="inline-flex items-center gap-1 rounded-full bg-airbnbGrayLightest px-3 py-1 text-sm font-medium text-airbnbGray"
              >
                {city}
                <button
                  type="button"
                  onClick={() => removeCity(city)}
                  className="ml-1 text-airbnbGrayLight hover:text-[#FF5A5F]"
                  title="Remove city"
                >
                  ×
                </button>
              </span>
            ))}
          {itinerary.cities.filter(isCityRemoved).map((city) => (
            <span key={city} className="inline-flex items-center gap-1 rounded-full bg-red-100 px-3 py-1 text-sm text-red-700 line-through">
              {city}
              <button type="button" onClick={() => addCity(city)} className="ml-1 font-semibold text-[#FF5A5F]">
                Add back
              </button>
            </span>
          ))}
        </div>
      </section>

      <div className="mt-12 flex flex-wrap gap-4">
        <button onClick={() => navigate(`/itinerary/${id}/customize`)} className="btn-primary">
          Customize itinerary
        </button>
        <button onClick={() => navigate(`/itinerary/${id}/book`)} className="btn-secondary">
          Book as-is
        </button>
      </div>
    </div>
  )
}

function StayCard({
  stay,
  removed,
  onRemove,
  onAddBack,
}: {
  stay: Stay
  removed: boolean
  onRemove: () => void
  onAddBack: () => void
}) {
  if (removed) {
    return (
      <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50/50 p-4">
        <span className="text-airbnbGray line-through">{stay.title}</span>
        <button type="button" onClick={onAddBack} className="text-sm font-semibold text-[#FF5A5F]">
          Add back
        </button>
      </div>
    )
  }
  return (
    <div className="card flex gap-4 p-4">
      <img src={stay.image} alt="" className="h-24 w-32 shrink-0 rounded-lg object-cover" />
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-airbnbBlack">{stay.title}</h3>
        <p className="text-sm text-airbnbGray">
          {stay.type} · {stay.location}
        </p>
        <p className="mt-1 text-sm text-airbnbGrayLight">
          ★ {stay.rating} ({stay.reviewCount}) · ${stay.pricePerNight}/night × {stay.nights} nights
        </p>
      </div>
      <div className="shrink-0 text-right">
        <div className="font-bold text-airbnbBlack">${stay.pricePerNight * stay.nights}</div>
        <button
          type="button"
          onClick={onRemove}
          className="mt-1 text-xs font-medium text-airbnbGrayLight hover:text-[#FF5A5F]"
        >
          Remove
        </button>
      </div>
    </div>
  )
}

function ExperienceCard({
  experience,
  removed,
  onRemove,
  onAddBack,
}: {
  experience: Experience
  removed: boolean
  onRemove: () => void
  onAddBack: () => void
}) {
  if (removed) {
    return (
      <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50/50 p-4">
        <span className="text-airbnbGray line-through">{experience.title}</span>
        <button type="button" onClick={onAddBack} className="text-sm font-semibold text-[#FF5A5F]">
          Add back
        </button>
      </div>
    )
  }
  return (
    <div className="card flex gap-4 p-4">
      <img src={experience.image} alt="" className="h-24 w-32 shrink-0 rounded-lg object-cover" />
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-airbnbBlack">{experience.title}</h3>
        <p className="text-sm text-airbnbGray">
          {experience.category} · Day {experience.dayIndex} · {experience.duration}
        </p>
        <p className="mt-1 text-sm text-airbnbGrayLight">
          ★ {experience.rating} ({experience.reviewCount})
        </p>
      </div>
      <div className="shrink-0 text-right">
        <div className="font-bold text-airbnbBlack">${experience.price}</div>
        <button
          type="button"
          onClick={onRemove}
          className="mt-1 text-xs font-medium text-airbnbGrayLight hover:text-[#FF5A5F]"
        >
          Remove
        </button>
      </div>
    </div>
  )
}
