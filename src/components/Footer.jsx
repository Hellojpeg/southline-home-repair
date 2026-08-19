export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <a href="#top" className="logo" style={{ marginBottom: 12 }}>
              <span className="mark">SL</span> Southline<span style={{ color: 'var(--orange)' }}>.</span>
            </a>
            <p style={{ maxWidth: 260, color: 'rgba(255,255,255,0.5)', fontSize: 13, lineHeight: 1.6 }}>
              Licensed home repair and renovation contractor serving South Florida from Miami-Dade to Naples.
            </p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Plumbing</a></li>
              <li><a href="#services">Electrical</a></li>
              <li><a href="#services">Drywall &amp; paint</a></li>
              <li><a href="#services">Remodels</a></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="#process">How it works</a></li>
              <li><a href="#reviews">Reviews</a></li>
              <li><a href="#area">Service area</a></li>
              <li><a href="#estimate">Get an estimate</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:13055550142">(305) 555-0142</a></li>
              <li><a href="mailto:hello@southlinehomerepair.com">hello@southlinehomerepair.com</a></li>
              <li>Mon–Sat, 7 AM–7 PM</li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span className="mono">&copy; 2026 Southline Home Repair Co. · License #GC-000000 · Insured &amp; Bonded</span>
          <span className="mono">Miami-Dade to Naples, FL</span>
        </div>
      </div>
    </footer>
  )
}
