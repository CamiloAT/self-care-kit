import PageTrail from '../../components/PageTrail/PageTrail.jsx'
import StickyNote from '../../components/StickyNote/StickyNote.jsx'
import { sectionTrail } from '../../data/pageTrails.js'
import './SectionPage.css'

/**
 * Placeholder page for a kit section.
 * For now it only shows the section name; the real content will replace
 * the placeholder text later.
 *
 * @param {{ section: { title: string, tape: string } }} props
 */
function SectionPage({ section }) {
  return (
    <main className="notebook-container">
      <StickyNote className="section-note" tape={section.tape}>
        <PageTrail items={sectionTrail} />

        <h1 className="page-title handwritten">{section.title}</h1>
        <p className="page-text">Este contenido estará disponible pronto.</p>
      </StickyNote>
    </main>
  )
}

export default SectionPage
