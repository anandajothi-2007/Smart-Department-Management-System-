import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Announcements from './pages/Announcements/Announcements'
import Associations from './pages/Associations/Associations'
import Clubs from './pages/Clubs/Clubs'
import Vyra from './pages/Clubs/Vyra'
import Astra from './pages/Clubs/Astra'
import OurTeam from './pages/OurTeam/OurTeam'
import TeamDomain from './pages/OurTeam/TeamDomain'
import UpcomingEvents from './pages/UpcomingEvents/UpcomingEvents'
import Faculty from './pages/Faculty/Faculty'
import Contact from './pages/Contact/Contact'
import LoginSelection from './pages/Auth/LoginSelection'
import StudentLogin from './pages/Auth/StudentLogin'
import FacultyLogin from './pages/Auth/FacultyLogin'
import AdminLogin from './pages/Auth/AdminLogin'
import StudentPortal from './pages/StudentPortal/StudentPortal'
import PasswordChange from './pages/Auth/PasswordChange'
import RoleDashboardPlaceholder from './pages/Auth/RoleDashboardPlaceholder'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}

function AppShell() {
  const location = window.location.pathname
  const standalone = ['/login','/login/student','/login/faculty','/login/admin','/change-password'].includes(location) || location.startsWith('/dashboard/')
  return (
    <>
      {!standalone && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/associations" element={<Associations />} />
          <Route path="/clubs" element={<Clubs />} />
          <Route path="/clubs/vyra" element={<Vyra />} />
          <Route path="/clubs/astra" element={<Astra />} />
          <Route path="/team" element={<OurTeam />} />
          <Route path="/team/:domainId" element={<TeamDomain />} />
          <Route path="/events" element={<UpcomingEvents />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<LoginSelection />} />
          <Route path="/login/student" element={<StudentLogin />} />
          <Route path="/login/faculty" element={<FacultyLogin />} />
          <Route path="/login/admin" element={<AdminLogin />} />
          <Route path="/change-password" element={<PasswordChange />} />
          <Route path="/dashboard/:role" element={<RoleDashboardPlaceholder />} />
          <Route path="/student/dashboard" element={<StudentPortal />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!standalone && <Footer />}
    </>
  )
}

export default App
