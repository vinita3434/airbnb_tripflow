import path from 'path'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.join(__dirname, '..', '.env') })

import express from 'express'
import cors from 'cors'
import { getByDestination, getById, suggested } from './data/itineraries.js'
import { generateItineraries } from './generateItineraries.js'

const app = express()
const PORT = process.env.PORT || 3001
const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY
const OPENAI_API_KEY = process.env.OPENAI_API_KEY
const OPENAI_BASE_URL = process.env.OPENAI_BASE_URL || process.env.OPENAI_API_BASE || ''

// Cache GPT-generated itineraries so we can resolve by id (key: "destination|days" -> array of 3)
const generatedCache = new Map()

app.use(cors())
app.use(express.json())

app.get('/api/itineraries', async (req, res) => {
  const destination = (req.query.destination || '').trim() || 'Budapest'
  const days = req.query.days ? parseInt(req.query.days, 10) : null

  if (OPENAI_API_KEY && destination) {
    try {
      const cacheKey = `${destination.toLowerCase()}|${days || 'any'}`
      let list = generatedCache.get(cacheKey)
      if (!list) {
        list = await generateItineraries(destination, days || undefined)
        generatedCache.set(cacheKey, list)
        list.forEach((it) => generatedCache.set(`id:${it.id}`, it))
      }
      return res.json(list)
    } catch (err) {
      console.error('GPT itinerary generation failed:', err.message)
      console.error(err.stack)
      return res.status(503).json({
        error: 'Failed to generate itineraries',
        detail: err.message,
      })
    }
  }

  const list = getByDestination(destination)
  res.json(list)
})

app.get('/api/itineraries/:id', (req, res) => {
  const id = req.params.id
  const cached = generatedCache.get(`id:${id}`)
  if (cached) return res.json(cached)
  const it = getById(id)
  if (!it) return res.status(404).json({ error: 'Not found' })
  res.json(it)
})

app.get('/api/suggested', (req, res) => {
  res.json(suggested)
})

// Optional: real distance/duration from Google Distance Matrix API
app.get('/api/segment', async (req, res) => {
  const { from, to } = req.query
  if (!from || !to) return res.status(400).json({ error: 'from and to required' })
  if (!GOOGLE_MAPS_API_KEY) {
    return res.status(503).json({ error: 'Google Maps API key not configured' })
  }
  try {
    const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(from)}&destinations=${encodeURIComponent(to)}&key=${GOOGLE_MAPS_API_KEY}`
    const response = await fetch(url)
    const data = await response.json()
    if (data.status !== 'OK' || !data.rows?.[0]?.elements?.[0]) {
      return res.json({ distanceKm: null, durationFormatted: null })
    }
    const el = data.rows[0].elements[0]
    const distanceKm = el.distance?.value ? Math.round(el.distance.value / 1000) : null
    const durationFormatted = el.duration?.text || null
    res.json({ from, to, distanceKm, durationFormatted })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.listen(PORT, () => {
  console.log(`Tripflow API running at http://localhost:${PORT}`)
  if (OPENAI_API_KEY) {
    console.log('OpenAI: GPT enabled (key set)')
    if (OPENAI_BASE_URL) console.log('OpenAI base URL:', OPENAI_BASE_URL)
  } else {
    console.log('Tip: set OPENAI_API_KEY in .env to generate itineraries for any country/city')
  }
  if (!GOOGLE_MAPS_API_KEY) console.log('Tip: set GOOGLE_MAPS_API_KEY for live distance/duration in /api/segment')
})
