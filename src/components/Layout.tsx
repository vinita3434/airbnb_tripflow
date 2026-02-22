import { Link, useLocation } from 'react-router-dom'

/** Airbnb-style header: Stays | Experiences | Tripflow. No step labels (search/discover/preview/customize/book). */
const mainTabs = [
  { id: 'stays', label: 'Stays', path: '/stays' },
  { id: 'experiences', label: 'Experiences', path: '/experiences' },
  { id: 'tripflow', label: 'Tripflow', path: '/' },
] as const

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  const isTripflow = location.pathname === '/' || location.pathname.startsWith('/discover') || location.pathname.startsWith('/itinerary')

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="border-b border-airbnbGrayLighter bg-white sticky top-0 z-50">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            to="/"
            className="flex items-center gap-2 text-xl font-bold text-airbnbBlack hover:opacity-80 transition"
          >
            <span className="text-2xl text-[#FF5A5F]">◇</span>
            airbnb
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            {mainTabs.map((tab) => {
              const isActive = tab.id === 'tripflow' ? isTripflow : location.pathname.startsWith(tab.path)
              return (
                <Link
                  key={tab.id}
                  to={tab.id === 'tripflow' ? '/' : tab.path}
                  className={`font-semibold transition ${
                    isActive ? 'text-airbnbBlack border-b-2 border-airbnbBlack pb-4 -mb-4' : 'text-airbnbGray hover:text-airbnbBlack'
                  }`}
                >
                  {tab.label}
                </Link>
              )
            })}
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  )
}
