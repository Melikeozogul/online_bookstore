import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import Navbar from '../components/Navbar.jsx'

/**
 * Primary shell: global navigation, routed page content, marketing footer.
 */
export default function MainLayout() {
  return (
    <div className="d-flex flex-column min-vh-100 lb-app">
      <Navbar />
      <main className="flex-grow-1 lb-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
