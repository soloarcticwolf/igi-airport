import './Footer.css'

export default function Footer() {
  return (
    <footer className="igi-footer" id="support">
      <div className="section-inner">
        <div className="igi-footer-brand">
          <strong>Indira Gandhi International Airport</strong>
          <span>IATA DEL · New Delhi, India</span>
        </div>
        <div className="igi-footer-cols">
          <div>
            <h3>Passenger help</h3>
            <p>General enquiry: +91 11 6123 3333</p>
            <p>Lost &amp; found · T3 Arrivals</p>
          </div>
          <div>
            <h3>Transport</h3>
            <p>Airport Express (DMRC) · T3</p>
            <p>Taxi &amp; app cabs · all terminals</p>
          </div>
          <div>
            <h3>Notice</h3>
            <p>Static demo portal — not an official airport website.</p>
          </div>
        </div>
        <p className="igi-footer-note">
          © IGI Airport passenger portal (demo). Flight data and login are non-functional.
        </p>
      </div>
    </footer>
  )
}
