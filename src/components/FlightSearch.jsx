import { useState } from 'react'
import './FlightSearch.css'

export default function FlightSearch({ onSearch, statusMsg }) {
  const [mode, setMode] = useState('departures')
  const [loading, setLoading] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setLoading(true)
    onSearch('')

    window.setTimeout(() => {
      setLoading(false)
      if (mode === 'status') {
        const code = String(data.get('flight') || '').trim()
        onSearch(
          code
            ? `Flight ${code} — demo only, no live feed connected.`
            : 'Enter a flight number to continue.',
        )
      } else {
        onSearch(
          `Sample ${mode}: ${data.get('from')} → ${data.get('to')} on ${data.get('date')} (demo).`,
        )
      }
    }, 850)
  }

  return (
    <section className="flight-search" id="flights" aria-labelledby="flight-search-heading">
      <div className="section-inner">
        <h2 id="flight-search-heading" className="visually-hidden">
          Flight search
        </h2>
        <form className="flight-panel" onSubmit={handleSubmit}>
          <div className="flight-tabs" role="tablist">
            {[
              ['departures', 'Departures'],
              ['arrivals', 'Arrivals'],
              ['status', 'Flight Status'],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                className={`flight-tab${mode === id ? ' is-active' : ''}`}
                aria-selected={mode === id}
                onClick={() => {
                  setMode(id)
                  onSearch('')
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {mode === 'status' ? (
            <div className="flight-fields flight-fields-status">
              <label className="field field-grow">
                <span>Flight number</span>
                <input name="flight" placeholder="e.g. AI 102" />
              </label>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Checking…' : 'Check status'}
              </button>
            </div>
          ) : (
            <div className="flight-fields">
              <label className="field">
                <span>{mode === 'departures' ? 'From' : 'Origin'}</span>
                <input
                  name="from"
                  defaultValue={mode === 'departures' ? 'Delhi (DEL)' : ''}
                  readOnly={mode === 'departures'}
                  placeholder="City / airport"
                />
              </label>
              <label className="field">
                <span>{mode === 'departures' ? 'To' : 'Arriving at'}</span>
                <input
                  name="to"
                  defaultValue={mode === 'arrivals' ? 'Delhi (DEL)' : 'Mumbai (BOM)'}
                  readOnly={mode === 'arrivals'}
                  placeholder="City / airport"
                />
              </label>
              <label className="field">
                <span>Date</span>
                <input
                  type="date"
                  name="date"
                  defaultValue={new Date().toISOString().slice(0, 10)}
                />
              </label>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Searching…' : 'Search flights'}
              </button>
            </div>
          )}

          <p className="flight-status" role="status" aria-live="polite">
            {statusMsg}
          </p>
        </form>
      </div>
    </section>
  )
}
