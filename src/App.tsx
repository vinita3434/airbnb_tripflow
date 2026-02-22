import { Routes, Route } from 'react-router-dom'
import { SearchPage } from './pages/SearchPage'
import { DiscoverPage } from './pages/DiscoverPage'
import { PreviewPage } from './pages/PreviewPage'
import { CustomizePage } from './pages/CustomizePage'
import { BookPage } from './pages/BookPage'
import { Layout } from './components/Layout'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/discover" element={<DiscoverPage />} />
        <Route path="/itinerary/:id" element={<PreviewPage />} />
        <Route path="/itinerary/:id/customize" element={<CustomizePage />} />
        <Route path="/itinerary/:id/book" element={<BookPage />} />
      </Routes>
    </Layout>
  )
}

export default App
