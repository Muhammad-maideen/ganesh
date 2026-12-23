import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import SectionAnimator from './components/SectionAnimator'
import TileCursor from './components/TileCursor'
import Header from './components/Header'
import Footer from './components/Footer'
import MobileCtaBar from './components/MobileCtaBar'
import BackToTop from './components/BackToTop'

// Import page components
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Visualizer from './pages/Visualizer'
import About from './pages/About'
import Blog from './pages/Blog'
import BlogSingle from './pages/BlogSingle'
import Careers from './pages/Careers'
import Contact from './pages/Contact'
import FAQ from './pages/FAQ'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsConditions from './pages/TermsConditions'
import Testimonials from './pages/Testimonials'
import DownloadCatalogue from './pages/DownloadCatalogue'
import DealerLocator from './pages/DealerLocator'
import Projects from './pages/Projects'
import Collections from './pages/Collections'

function App() {
  return (
    <Router>
      <ScrollToTop />
      <SectionAnimator />
      <TileCursor />
      <Header />
      <main style={{ minHeight: '80vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/visualizer" element={<Visualizer />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogSingle />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/download-catalogue" element={<DownloadCatalogue />} />
          <Route path="/dealer-locator" element={<DealerLocator />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/collections" element={<Collections />} />
        </Routes>
      </main>
      <Footer />
      <MobileCtaBar />
      <BackToTop />
    </Router>
  )
}

export default App
