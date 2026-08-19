import { useEffect, useRef } from 'react'

export default function Header() {
  const headerRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      headerRef.current?.classList.toggle('scrolled', window.scrollY > 8)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header ref={headerRef} id="siteHeader">
      <div className="wrap nav-row">
        <a href="#top" className="logo">
          <span className="mark">SL</span> Southline<span style={{ color: 'var(--orange)' }}>.</span>
        </a>
        <nav className="links">
          <a href="#services">Services</a>
          <a href="#process">How it works</a>
          <a href="#reviews">Reviews</a>
          <a href="#area">Service area</a>
        </nav>
        <div className="header-cta">
          <a href="tel:13055550142" className="phone-link">
            <small>Call for a same-week estimate</small>
            <strong>(305) 555-0142</strong>
          </a>
          <button className="menu-btn" aria-label="Open menu">&#9776;</button>
        </div>
      </div>
    </header>
  )
}
