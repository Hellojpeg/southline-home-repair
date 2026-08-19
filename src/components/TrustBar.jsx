const items = [
  { code: 'LIC', label: 'Licensed general contracting' },
  { code: 'INS', label: 'Fully insured & bonded' },
  { code: 'BBB', label: 'A+ rated, BBB accredited' },
  { code: '5Y',  label: 'Workmanship guarantee' },
]

export default function TrustBar() {
  return (
    <div className="trustbar">
      <div className="wrap">
        {items.map(({ code, label }) => (
          <div className="tb-item" key={code}>
            <span className="seal">{code}</span> {label}
          </div>
        ))}
      </div>
    </div>
  )
}
