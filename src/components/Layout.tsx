import { Link, useLocation } from 'react-router-dom'

const steps: { id: string; label: string; path: string }[] = [
  { id: 'search', label: 'Search', path: '/' },
  { id: 'discover', label: 'Discover', path: '/discover' },
  { id: 'preview', label: 'Preview', path: '' },
  { id: 'customize', label: 'Customize', path: '' },
  { id: 'book', label: 'Book', path: '' },
]

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  const isItineraryFlow = location.pathname.includes('/itinerary/')

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="border-b border-airbnbGrayLighter bg-white sticky top-0 z-50">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            to="/"
            className="flex items-center gap-2 text-xl font-bold text-airbnbBlack hover:opacity-80 transition"
          >
            <span className="text-2xl text-[#FF5A5F]">◇</span>
            Tripflow
          </Link>
          <nav className="flex items-center gap-1 text-sm text-airbnbGray">
            {steps.map((step, i) => {
              const isActive =
                step.path === '/'
                  ? location.pathname === '/'
                  : step.path === '/discover'
                    ? location.pathname === '/discover'
                    : step.id === 'preview' && isItineraryFlow && !location.pathname.endsWith('/customize') && !location.pathname.endsWith('/book')
                    ? true
                    : step.id === 'customize' && location.pathname.endsWith('/customize')
                    ? true
                    : step.id === 'book' && location.pathname.endsWith('/book')
              return (
                <span key={step.id} className="flex items-center gap-1">
                  <span
                    className={
                      isActive
                        ? 'font-semibold text-airbnbBlack'
                        : 'text-airbnbGrayLight'
                    }
                  >
                    {step.label}
                  </span>
                  {i < steps.length - 1 && (
                    <span className="text-airbnbGrayLighter">·</span>
                  )}
                </span>
              )
            })}
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  )
}
