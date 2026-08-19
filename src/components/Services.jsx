const services = [
  { num: '01', cat: 'PLUMBING',    title: 'Plumbing repair',           desc: 'Leaks, clogged lines, water heaters, fixture swaps. Diagnosed on the first visit.',                    price: '$180–$650' },
  { num: '02', cat: 'ELECTRICAL',  title: 'Electrical repair',         desc: 'Outlets, panels, fixture installs, code corrections for inspections and sales.',                        price: '$150–$900' },
  { num: '03', cat: 'DRYWALL',     title: 'Drywall & patching',        desc: 'Water damage, cracks, popcorn removal, texture matching that actually matches.',                        price: '$120–$500' },
  { num: '04', cat: 'PAINT',       title: 'Interior & exterior paint', desc: 'Single rooms to full exteriors. Prep, primer, and paint from crews who mask everything.',               price: '$400–$3,200' },
  { num: '05', cat: 'FLOORING',    title: 'Flooring & tile',           desc: 'Tile, vinyl plank, and hardwood repair or full replacement, room by room.',                              price: '$600–$4,500' },
  { num: '06', cat: 'REMODEL',     title: 'Kitchen & bath remodel',    desc: 'Cabinets, counters, vanities, and full gut remodels with a fixed-scope proposal.',                      price: '$3,500+' },
]

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">WHAT WE FIX</div>
          <h2>One call covers the whole punch list.</h2>
          <p>Every job gets its own ticket number, its own tech, and its own written price &mdash; whether it's a leaky trap or a full kitchen.</p>
        </div>
        <div className="services-grid">
          {services.map((svc) => (
            <div className="ticket svc" key={svc.num}>
              <span className="ticket-code">CODE {svc.num} · {svc.cat}</span>
              <h3>{svc.title}</h3>
              <p>{svc.desc}</p>
              <span className="svc-tag">Avg. ticket: {svc.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
