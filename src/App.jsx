import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Upload from './pages/Upload'
import Canvas from './pages/Canvas'
import Analyze from './pages/Analyze'
import LearnMode from './pages/LearnMode'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-kolam-light">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/canvas" element={<Canvas />} />
            <Route path="/analyze" element={<Analyze />} />
            <Route path="/learn" element={<LearnMode />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App

