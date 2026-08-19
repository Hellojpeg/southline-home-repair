const steps = [
  { stamp: 'RECEIVED',  title: 'Tell us the problem',     desc: 'Submit the form or call. We ask a few questions and open a ticket — usually same day.' },
  { stamp: 'SCHEDULED', title: 'A tech comes out',         desc: 'We inspect, measure, and hand you a written estimate before any work starts. No surprises after.' },
  { stamp: 'COMPLETED', title: 'Job done, ticket closed',  desc: 'We finish, clean up, and walk you through the work. Your ticket closes with a 5-year guarantee attached.' },
]

export default function Process() {
  return (
    <section className="section alt" id="process">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">HOW A TICKET MOVES</div>
          <h2>From call to closed-out job.</h2>
          <p>The same three stamps every job passes through &mdash; so you always know exactly where yours stands.</p>
        </div>
        <div className="process">
          {steps.map(({ stamp, title, desc }) => (
            <div className="proc-step" key={stamp}>
              <span className="proc-stamp">{stamp}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
