import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import './index.css'
import Navbar from './components/Navbar'
import CaseStudy from './components/CaseStudy'
import Footer from './components/Footer'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navbar />
    <CaseStudy />
    <Footer />
    <Analytics />
  </StrictMode>,
)
