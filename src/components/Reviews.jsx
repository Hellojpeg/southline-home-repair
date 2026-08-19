const reviews = [
  { quote: 'Quoted $340 for the faucet and drywall patch. Bill was $340. First contractor in years who didn\'t pad the invoice.', name: 'J. Alvarez', loc: 'Doral, FL' },
  { quote: 'Panel upgrade for a home sale, done in one day so we didn\'t lose the closing date. Inspector signed off same week.', name: 'R. Fernandez', loc: 'Pembroke Pines, FL' },
  { quote: 'Full bathroom remodel, fixed price up front, finished two days ahead of schedule. Sending them to my mom next.', name: 'K. Nguyen', loc: 'Hollywood, FL' },
]

export default function Reviews() {
  return (
    <section className="section" id="reviews">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">CLOSED TICKETS</div>
          <h2>What homeowners say after the crew leaves.</h2>
        </div>
        <div className="testi-grid">
          {reviews.map(({ quote, name, loc }) => (
            <div className="ticket testi" key={name}>
              <div className="stars">★★★★★</div>
              <p>&ldquo;{quote}&rdquo;</p>
              <div className="testi-sig">
                <strong>{name}</strong>
                <span>{loc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
