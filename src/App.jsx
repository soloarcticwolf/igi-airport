import { useState } from 'react'
import './App.css'
import Nav from './components/Nav'
import Hero from './components/Hero'
import FlightSearch from './components/FlightSearch'
import Terminals from './components/Terminals'
import Footer from './components/Footer'

const FLIGHTS = [
  { flight: 'AI 102', dest: 'London LHR', time: '02:15', gate: 'T3-B12', status: 'Boarding' },
  { flight: 'UK 995', dest: 'Mumbai BOM', time: '06:40', gate: 'T3-A04', status: 'On Time' },
  { flight: '6E 2114', dest: 'Bengaluru BLR', time: '07:05', gate: 'T2-D08', status: 'On Time' },
  { flight: 'SQ 407', dest: 'Singapore SIN', time: '09:30', gate: 'T3-C02', status: 'Delayed' },
  { flight: 'EK 513', dest: 'Dubai DXB', time: '10:55', gate: 'T3-B18', status: 'On Time' },
]

function App() {
  const [statusMsg, setStatusMsg] = useState('')

  return (
    <div className="app">
      <Nav />
      <main>
        <Hero />
        <FlightSearch onSearch={setStatusMsg} statusMsg={statusMsg} />
        <Terminals flights={FLIGHTS} />
      </main>
      <Footer />
    </div>
  )
}

export default App
