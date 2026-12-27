import Hero from './components/Hero'
import QuickAccess from './components/QuickAccess'
import DepartmentStory from './components/DepartmentStory'
import FacilityCarousel from './components/FacilityCarousel'
import HodMessage from './components/HodMessage'
import CompanyMarquee from './components/CompanyMarquee'
import DepartmentHighlights from './components/DepartmentHighlights'
import './Home.css'

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      <QuickAccess />
      <DepartmentStory />
      <FacilityCarousel />
      <HodMessage />
      <CompanyMarquee />
      <DepartmentHighlights />
    </div>
  )
}
