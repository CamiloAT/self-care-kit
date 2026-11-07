import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import KitNav from './components/KitNav/KitNav.jsx'
import ScrollToTop from './components/ScrollToTop/ScrollToTop.jsx'
import { sections } from './data/sections.js'
import CalmDownPage from './pages/CalmDownPage/CalmDownPage.jsx'
import ExhaustedPage from './pages/ExhaustedPage/ExhaustedPage.jsx'
import HomePage from './pages/HomePage/HomePage.jsx'
import LetGoPage from './pages/LetGoPage/LetGoPage.jsx'
import ListenAndBreathePage from './pages/ListenAndBreathePage/ListenAndBreathePage.jsx'
import MakingSpacePage from './pages/MakingSpacePage/MakingSpacePage.jsx'
import MentalRestPage from './pages/MentalRestPage/MentalRestPage.jsx'
import NameYourFeelingsPage from './pages/NameYourFeelingsPage/NameYourFeelingsPage.jsx'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage.jsx'
import RestCommitmentPage from './pages/RestCommitmentPage/RestCommitmentPage.jsx'
import ReturnToPresentPage from './pages/ReturnToPresentPage/ReturnToPresentPage.jsx'
import SectionPage from './pages/SectionPage/SectionPage.jsx'
import SomethingHappenedPage from './pages/SomethingHappenedPage/SomethingHappenedPage.jsx'
import WelcomePage from './pages/WelcomePage/WelcomePage.jsx'

/**
 * Inner shell: needs the router context to read the current location.
 * The floating kit navigation is hidden on the cover (`/`), where the
 * "Abrir el botiquín" button already handles the next step.
 */
function AppShell() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <>
      <ScrollToTop />
      {!isHome && <KitNav />}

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
          path="/exhausted/mental-rest"
          element={<MentalRestPage />}
        />
        <Route
          path="/exhausted/rest-commitment"
          element={<RestCommitmentPage />}
        />

        {/* One placeholder route per remaining kit section */}
        {sections
          .filter(
            (section) =>
              !['calm-down', 'something-happened', 'exhausted'].includes(
                section.slug,
              ),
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
