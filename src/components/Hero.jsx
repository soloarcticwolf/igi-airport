import './Hero.css'

export default function Hero() {
  return (
    <section className="igi-hero" id="top" aria-labelledby="igi-hero-brand">
      <div className="igi-hero-sky" aria-hidden="true">
        <div className="igi-hero-horizon" />
        <div className="igi-hero-plane" />
        <div className="igi-hero-runway" />
      </div>
      <div className="igi-hero-content section-inner">
        <p className="igi-hero-code">DEL · NEW DELHI</p>
        <h1 id="igi-hero-brand" className="igi-hero-brand">
          IGI Airport
        </h1>
        <p className="igi-hero-lead">
          Indira Gandhi International — India’s primary aviation gateway.
          Check flights, terminals, and passenger services.
        </p>
        <div className="igi-hero-cta">
          <a className="btn btn-primary" href="#flights">
            Find a flight
          </a>
          <a className="btn btn-ghost" href="#terminals">
            Terminal guide
          </a>
        </div>
      </div>
    </section>
  )
}
