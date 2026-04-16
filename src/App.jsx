import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CountryDetailPage from './pages/CountryDetailPage'
import Navbar from './components/Navbar/Navbar'

export default function App() {
  return (
    <BrowserRouter basename='/world-explorer/'>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/country/:code" element={<CountryDetailPage />} />
      </Routes>
    </BrowserRouter>
  )
}