import './App.css'
import ErrorBoundary from './components/ErrorBoundary'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import About from './sections/About'
import Contact from './sections/Contact'
import Experience from './sections/Experience'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Skills from './sections/Skills'

const sections = [
  { label: 'hero', Section: Hero },
  { label: 'about', Section: About },
  { label: 'skills', Section: Skills },
  { label: 'projects', Section: Projects },
  { label: 'experience', Section: Experience },
  { label: 'contact', Section: Contact },
]

function App() {
  return (
    <div className="portfolio-shell bg-portfolio-bg text-portfolio-text">
      <ErrorBoundary label="navigation">
        <Navbar />
      </ErrorBoundary>
      <main id="main-content" className="site-main">
        {sections.map(({ label, Section }) => (
          <ErrorBoundary key={label} label={label}>
            <Section />
          </ErrorBoundary>
        ))}
      </main>
      <ErrorBoundary label="footer">
        <Footer />
      </ErrorBoundary>
    </div>
  )
}

export default App
