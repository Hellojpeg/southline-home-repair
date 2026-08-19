const cities = [
  'Miami', 'Doral', 'Miami Gardens', 'Hialeah', 'Coral Gables', 'Aventura',
  'Hollywood', 'Pembroke Pines', 'Fort Lauderdale', 'Miramar', 'Plantation', 'Weston',
  'Boca Raton', 'West Palm Beach', 'Boynton Beach', 'Port St. Lucie',
  'Cape Coral', 'Fort Myers', 'Bonita Springs', 'Naples', 'Marco Island',
]

export default function ServiceArea() {
  return (
    <section className="section alt" id="area">
      <div className="wrap area-wrap">
        <div>
          <div className="eyebrow">DISPATCH ZONE</div>
          <h2 style={{ fontSize: 'clamp(28px,3.2vw,38px)', marginTop: 10 }}>
            We run trucks from Miami-Dade to Naples.
          </h2>
          <p style={{ color: 'var(--concrete)', marginTop: 14, maxWidth: 440 }}>
            Miami-Dade, Broward, Palm Beach, Lee &amp; Collier counties. If you're inside the zone below, most estimates are scheduled within 24–48 hours.
          </p>
          <div className="area-list">
            {cities.map((city) => (
              <span className="area-chip" key={city}>{city}</span>
            ))}
          </div>
        </div>
        <div className="ticket" style={{ '--hole-bg': 'var(--paper-hi)' }}>
          <span className="ticket-code">SERVICE RADIUS</span>
          <h3 style={{ fontSize: 22, margin: '10px 0 12px' }}>Not sure if you're covered?</h3>
          <p style={{ fontSize: '14.5px', color: 'var(--concrete)', margin: '0 0 16px' }}>
            Send your zip code with the estimate form and we'll confirm dispatch within the hour &mdash; or point you to who does cover it.
          </p>
          <a href="#estimate" className="btn btn-primary" style={{ boxShadow: '4px 4px 0 var(--ink)', fontSize: '14.5px', padding: '12px 20px' }}>
            Check my address &rarr;
          </a>
        </div>
      </div>
    </section>
  )
}
