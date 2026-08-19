import { useRef } from 'react'

const serviceOptions = [
  'Plumbing repair',
  'Electrical repair',
  'Drywall & patching',
  'Interior / exterior paint',
  'Flooring & tile',
  'Kitchen / bath remodel',
  'Something else',
]

export default function LeadForm({ baseNum, submitted, setSubmitted }) {
  const formRef = useRef(null)
  const ticketNum = baseNum + 1

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = formRef.current
    const required = form.querySelectorAll('[required]')
    let valid = true
    required.forEach((f) => { if (!f.value.trim()) valid = false })
    if (!valid) { form.reportValidity(); return }

    // TODO: wire this to a real endpoint (Formspree / Zapier webhook / CRM API)
    // const data = Object.fromEntries(new FormData(form))
    setSubmitted(true)
  }

  return (
    <section className="lead" id="estimate">
      <div className="wrap lead-grid">
        <div>
          <div className="eyebrow" style={{ color: 'var(--orange)' }}>OPEN A TICKET</div>
          <h2>Get a written estimate, not a ballpark.</h2>
          <p className="lede">
            Tell us what's broken. A real technician calls to confirm details and get you on the schedule &mdash; usually same day.
          </p>
          <div className="lead-points">
            <div><span className="chk">✓</span> No cost, no obligation to book</div>
            <div><span className="chk">✓</span> Estimate held in writing for 30 days</div>
            <div><span className="chk">✓</span> Licensed techs, background-checked</div>
            <div><span className="chk">✓</span> Most estimates scheduled within 24–48 hrs</div>
          </div>
        </div>

        <form className="ticket-form" ref={formRef} onSubmit={handleSubmit} noValidate>
          {!submitted ? (
            <div>
              <div className="form-head">
                <div>
                  <div className="eyebrow" style={{ color: 'var(--rust)' }}>NEW ESTIMATE REQUEST</div>
                  <h3>Your info</h3>
                </div>
                <span className="ticket-code">SO-{ticketNum}</span>
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="name">Full name</label>
                  <input type="text" id="name" name="name" required autoComplete="name" />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone number</label>
                  <input type="tel" id="phone" name="phone" required autoComplete="tel" placeholder="(305) 000-0000" />
                </div>
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="zip">Zip code</label>
                  <input type="text" id="zip" name="zip" required inputMode="numeric" placeholder="33055" />
                </div>
                <div className="field">
                  <label htmlFor="service">Service needed</label>
                  <select id="service" name="service" required defaultValue="">
                    <option value="" disabled>Choose one</option>
                    {serviceOptions.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field full">
                <label htmlFor="details">What's going on?</label>
                <textarea id="details" name="details" placeholder="e.g. Kitchen faucet leaking under the sink, drywall stain above it too." />
              </div>

              <button type="submit" className="btn btn-primary form-submit">Request my free estimate</button>
              <p className="form-note">By submitting, you agree to be contacted about this request by phone, text, or email.</p>
            </div>
          ) : (
            <div className="success-panel show">
              <div className="ht-status" style={{ display: 'inline-block' }}>RECEIVED</div>
              <h3>Ticket SO-{ticketNum} opened</h3>
              <p>Thanks &mdash; a dispatcher will call within one business hour to confirm your appointment window.</p>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
