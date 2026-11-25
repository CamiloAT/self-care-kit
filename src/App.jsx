import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import KitNav from './components/KitNav/KitNav.jsx'
import ScrollToTop from './components/ScrollToTop/ScrollToTop.jsx'
import { sections } from './data/sections.js'
import BodyAttentionPage from './pages/BodyAttentionPage/BodyAttentionPage.jsx'
import Breathing4x4Page from './pages/Breathing4x4Page/Breathing4x4Page.jsx'
import CalmDownPage from './pages/CalmDownPage/CalmDownPage.jsx'
import ExhaustedPage from './pages/ExhaustedPage/ExhaustedPage.jsx'
import HomePage from './pages/HomePage/HomePage.jsx'
import LetGoPage from './pages/LetGoPage/LetGoPage.jsx'
import ListenAndBreathePage from './pages/ListenAndBreathePage/ListenAndBreathePage.jsx'
import MakingSpacePage from './pages/MakingSpacePage/MakingSpacePage.jsx'
import MentalRestPage from './pages/MentalRestPage/MentalRestPage.jsx'
import NameYourFeelingsPage from './pages/NameYourFeelingsPage/NameYourFeelingsPage.jsx'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage.jsx'
import PreventBurnoutPage from './pages/PreventBurnoutPage/PreventBurnoutPage.jsx'
import RestCommitmentPage from './pages/RestCommitmentPage/RestCommitmentPage.jsx'
import ReturnToPresentPage from './pages/ReturnToPresentPage/ReturnToPresentPage.jsx'
import SectionPage from './pages/SectionPage/SectionPage.jsx'
import SelfCareTrafficLightPage from './pages/SelfCareTrafficLightPage/SelfCareTrafficLightPage.jsx'
import SomethingHappenedPage from './pages/SomethingHappenedPage/SomethingHappenedPage.jsx'
import SupportNetworkPage from './pages/SupportNetworkPage/SupportNetworkPage.jsx'
import WelcomePage from './pages/WelcomePage/WelcomePage.jsx'
import WellbeingKitPage from './pages/WellbeingKitPage/WellbeingKitPage.jsx'

/**
 * The puzzle is the only page that pulls in the animation library, so it is
 * loaded on demand and kept out of the first visit to the notebook.
 */
const ExhaustedPuzzlePage = lazy(() =>
  import('./pages/ExhaustedPuzzlePage/ExhaustedPuzzlePage.jsx'),
)

/**
 * Inner shell: needs the router context to read the current location.
 * The floating kit navigation is hidden on the cover (`/`), where the
 * "Comenzar" button already handles the next step.
 */
function AppShell() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <>
      <ScrollToTop />
      {!isHome && <KitNav />}

      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/welcome" element={<WelcomePage />} />
          <Route path="/calm-down" element={<CalmDownPage />} />
          <Route
            path="/calm-down/listen-and-breathe"
            element={<ListenAndBreathePage />}
          />
          <Route
            path="/calm-down/listen-and-breathe/:audioSlug"
            element={<ListenAndBreathePage />}
          />
          <Route
            path="/calm-down/return-to-present"
            element={<ReturnToPresentPage />}
          />
          <Route
            path="/calm-down/breathing-4x4"
            element={<Breathing4x4Page />}
          />

          <Route path="/something-happened" element={<SomethingHappenedPage />} />
          <Route
            path="/something-happened/name-your-feelings"
            element={<NameYourFeelingsPage />}
          />
          <Route
            path="/something-happened/let-go"
            element={<LetGoPage />}
          />
          <Route
            path="/something-happened/making-space"
            element={<MakingSpacePage />}
          />

          <Route path="/exhausted" element={<ExhaustedPage />} />
          <Route
            path="/exhausted/body-attention"
            element={<BodyAttentionPage />}
          />
          <Route
            path="/exhausted/mental-rest"
            element={<MentalRestPage />}
          />
          <Route
            path="/exhausted/rest-commitment"
            element={<RestCommitmentPage />}
          />
          <Route path="/exhausted/puzzle" element={<ExhaustedPuzzlePage />} />

          <Route path="/prevent-burnout" element={<PreventBurnoutPage />} />
          <Route
            path="/prevent-burnout/self-care-traffic-light"
            element={<SelfCareTrafficLightPage />}
          />
          <Route
            path="/prevent-burnout/support-network"
            element={<SupportNetworkPage />}
          />

          <Route path="/wellbeing-kit" element={<WellbeingKitPage />} />

          {/* One placeholder route per remaining kit section */}
          {sections
            .filter(
              (section) =>
                ![
                  'calm-down',
                  'something-happened',
                  'exhausted',
                  'prevent-burnout',
                  'wellbeing-kit',
                ].includes(section.slug),
            )
            .map((section) => (
              <Route
                key={section.slug}
                path={`/${section.slug}`}
                element={<SectionPage section={section} />}
              />
            ))}

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  )
}

/**
 * App shell: router and scroll restoration.
 */
function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}

export default App
