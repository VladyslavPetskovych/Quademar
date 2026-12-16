import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import SplashGate from './components/SplashGate'
import MainLayout from './components/layout/MainLayout'
import MetaPixelTracker from './components/MetaPixelTracker'
import { LanguageProvider } from './i18n/LanguageContext'
import HomePage from './pages/HomePage'

// Home stays eager (LCP route); the rest load on demand to keep the entry bundle small.
const SuitesRoomsPage = lazy(() => import('./pages/SuitesRoomsPage'))
const RestaurantBarPage = lazy(() => import('./pages/RestaurantBarPage'))
const SpaPage = lazy(() => import('./pages/SpaPage'))
const MomentsPage = lazy(() => import('./pages/MomentsPage'))
const GuardamarPage = lazy(() => import('./pages/GuardamarPage'))
const GolfPage = lazy(() => import('./pages/GolfPage'))
const ChristmasPage = lazy(() => import('./pages/ChristmasPage'))
const ContactsPage = lazy(() => import('./pages/ContactsPage'))
const RoomDetailPage = lazy(() => import('./pages/RoomDetailPage'))
const RulesPage = lazy(() => import('./pages/RulesPage'))
const MenuPage = lazy(() => import('./pages/MenuPage'))
const TermsPage = lazy(() => import('./pages/TermsPage'))
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
// Standalone printable welcome-card sheets — no site chrome, so they sit outside MainLayout.
const InfoPage1 = lazy(() => import('./pages/InfoPage1'))
const InfoPage2 = lazy(() => import('./pages/InfoPage2'))

/**
 * `Router` is BrowserRouter in the browser; the build-time prerender (src/entry-server.jsx)
 * passes StaticRouter with `routerProps={{ location }}` to render a given URL to HTML.
 */
export default function App({ Router = BrowserRouter, routerProps }) {
  return (
    <LanguageProvider>
      <SplashGate>
        <Router {...routerProps}>
          <MetaPixelTracker />
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<MainLayout />}>
                <Route index element={<HomePage />} />
                <Route path="suites-rooms/:roomSlug" element={<RoomDetailPage />} />
                <Route path="suites-rooms" element={<SuitesRoomsPage />} />
                <Route path="restaurant-bar" element={<RestaurantBarPage />} />
                <Route path="spa" element={<SpaPage />} />
                <Route path="moments" element={<MomentsPage />} />
                <Route path="moments/guardamar" element={<GuardamarPage />} />
                <Route path="moments/golf" element={<GolfPage />} />
                <Route path="christmas" element={<ChristmasPage />} />
                <Route path="rules" element={<RulesPage />} />
                <Route path="menu" element={<MenuPage />} />
                <Route path="terms" element={<TermsPage />} />
                <Route path="privacy" element={<PrivacyPage />} />
                <Route path="contacts" element={<ContactsPage />} />
              </Route>
              <Route path="/info1" element={<InfoPage1 />} />
              <Route path="/info2" element={<InfoPage2 />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </Router>
      </SplashGate>
    </LanguageProvider>
  )
}
