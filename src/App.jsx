import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import BottomNav from './components/BottomNav'
import Landing from './pages/Landing'
import Browse from './pages/Browse'
import ArtisanProfile from './pages/ArtisanProfile'
import PostJob from './pages/PostJob'
import Join from './pages/Join'
import HowItWorks from './pages/HowItWorks'
import Login from './pages/Login'
import TrackJob from './pages/TrackJob'
import Messages from './pages/Messages'
import ChatThread from './pages/ChatThread'

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col font-body">
        <Header />
        <main className="flex-1 pb-16 md:pb-0">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/browse" element={<Browse />} />
            <Route path="/artisan/:id" element={<ArtisanProfile />} />
            <Route path="/post-job" element={<PostJob />} />
            <Route path="/join" element={<Join />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/login" element={<Login />} />
            <Route path="/track/:id" element={<TrackJob />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/messages/:id" element={<ChatThread />} />
          </Routes>
        </main>
        <Footer />
        <BottomNav />
      </div>
    </BrowserRouter>
  )
}
