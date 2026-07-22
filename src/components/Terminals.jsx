import './Terminals.css'

export default function Terminals({ flights }) {
  return (
    <section className="terminals" id="terminals" aria-labelledby="terminals-heading">
      <div className="section-inner">
        <header className="terminals-head">
          <h2 id="terminals-heading">Departures board</h2>
          <p>Live-style sample board for Terminals T1, T2 &amp; T3 — display only.</p>
        </header>

        <div className="board" role="table" aria-label="Departure board">
          <div className="board-head" role="row">
            <span role="columnheader">Flight</span>
            <span role="columnheader">Destination</span>
            <span role="columnheader">Time</span>
            <span role="columnheader">Gate</span>
            <span role="columnheader">Status</span>
          </div>
          {flights.map((row) => (
            <div className="board-row" role="row" key={row.flight}>
              <span role="cell" className="board-flight">
                {row.flight}
              </span>
              <span role="cell">{row.dest}</span>
              <span role="cell" className="board-time">
                {row.time}
              </span>
              <span role="cell">{row.gate}</span>
              <span
                role="cell"
                className={`board-status status-${row.status.replace(/\s+/g, '-').toLowerCase()}`}
              >
                {row.status}
              </span>
            </div>
          ))}
        </div>

        <div className="terminal-guide" id="services">
          <h3>Terminals at a glance</h3>
          <ul>
            <li>
              <strong>T1</strong> — Domestic low-cost carriers
            </li>
            <li>
              <strong>T2</strong> — Domestic operations
            </li>
            <li>
              <strong>T3</strong> — International &amp; full-service domestic
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
