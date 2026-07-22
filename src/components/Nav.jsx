import './Nav.css'

export default function Nav() {
  return (
    <header className="igi-header">
      <div className="igi-header-inner">
        <a className="igi-brand" href="#top">
          <span className="igi-brand-mark" aria-hidden="true" />
          <span className="igi-brand-text">
            <span className="igi-brand-name">IGI Airport</span>
            <span className="igi-brand-sub">Indira Gandhi International · DEL</span>
          </span>
        </a>
        <nav className="igi-nav" aria-label="Primary">
          <a href="#flights">Flights</a>
          <a href="#terminals">Terminals</a>
          <a href="#services">Services</a>
          <a href="#support">Support</a>
        </nav>
        <a className="igi-login" href="#support">Passenger Login</a>
      </div>
    </header>
  )
}
