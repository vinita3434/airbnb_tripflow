import { Routes, Route } from 'react-router-dom'
import { TripProvider } from './context/TripContext'
import { SearchPage } from './pages/SearchPage'
import { DiscoverPage } from './pages/DiscoverPage'
import { PreviewPage } from './pages/PreviewPage'
import { CustomizePage } from './pages/CustomizePage'
import { BookPage } from './pages/BookPage'
import { Layout } from './components/Layout'

function App() {
  return (
    <TripProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/discover" element={<DiscoverPage />} />
          <Route path="/itinerary/:id" element={<PreviewPage />} />
          <Route path="/itinerary/:id/customize" element={<CustomizePage />} />
          <Route path="/itinerary/:id/book" element={<BookPage />} />
          <Route path="/stays" element={<StaysPlaceholder />} />
          <Route path="/experiences" element={<ExperiencesPlaceholder />} />
        </Routes>
      </Layout>
    </TripProvider>
  )
}

function StaysPlaceholder() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center text-airbnbGray">
      <p className="font-semibold text-airbnbBlack">Stays</p>
      <p className="mt-2">This would be the main Airbnb Stays experience.</p>
    </div>
  )
}

function ExperiencesPlaceholder() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center text-airbnbGray">
      <p className="font-semibold text-airbnbBlack">Experiences</p>
      <p className="mt-2">This would be the main Airbnb Experiences experience.</p>
    </div>
  )
}

export default App
