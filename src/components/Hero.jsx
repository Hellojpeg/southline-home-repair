export default function Hero({ baseNum }) {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow">MIAMI-DADE TO NAPLES · LICENSED &amp; INSURED</div>
          <h1>Home repairs,<br />written up like a <span>work order</span>,<br />not a guess.</h1>
          <p className="hero-sub">
            Southline sends a real technician, opens a real ticket, and gives you a real number before anyone touches a wall.
            Serving South Florida from Miami-Dade to Naples &mdash; no vague quotes, no upsell theater, just the job, priced.
          </p>
          <div className="hero-actions">
            <a href="#estimate" className="btn btn-primary">Get your free estimate &rarr;</a>
            <a href="tel:13055550142" className="btn btn-ghost" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.5)' }}>
              Or call (305) 555-0142
            </a>
          </div>
          <div className="hero-trust">
            <div><strong>4.9 / 5</strong><span>212 verified reviews</span></div>
            <div><strong>24 hr</strong><span>average estimate turnaround</span></div>
            <div><strong>3,400+</strong><span>tickets closed since 2019</span></div>
          </div>
        </div>

        <div className="hero-ticket">
          <div className="ht-top">
            <div>
              <div className="eyebrow" style={{ marginBottom: 6 }}>ESTIMATE TICKET</div>
              <div className="ht-num">SO-{baseNum}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="ht-status">RECEIVED</div>
            </div>
          </div>
          <div className="ht-body">
            <div className="ht-row"><span>Customer</span><span>J. Alvarez &mdash; Doral, FL</span></div>
            <div className="ht-row"><span>Issue</span><span>Kitchen faucet + drywall patch</span></div>
            <div className="ht-row"><span>Tech assigned</span><span>M. Herrera</span></div>
            <div className="ht-row"><span>Site visit</span><span>Tomorrow, 9:00&ndash;11:00 AM</span></div>
            <div className="ht-row"><span>Estimate</span><span>$310&ndash;$380</span></div>
          </div>
          <div className="ht-stamp">NO OBLIGATION</div>
        </div>
      </div>
    </section>
  )
}
