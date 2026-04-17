import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { navLinks, serviceSummaries } from '../data/siteContent'

export function SiteLayout() {
  const [openMenu, setOpenMenu] = useState(false)
  const location = useLocation()
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="top-strip">
          <div className="container top-strip-content">
            <p className="top-contact">support@taxsafar.com | +91 97848 18899</p>
            <div className="inline-links auth-links">
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            </div>
          </div>
        </div>
        <div className="nav-shell container">
          <Link to="/" className="brand brand-pill">
            Tax<span>Safar</span>
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={openMenu}
            aria-label="Toggle menu"
            onClick={() => setOpenMenu((prev) => !prev)}
          >
            Menu
          </button>
          <nav className={`main-nav ${openMenu ? 'is-open' : ''}`}>
            {navLinks.map((item) => (
              <NavLink key={item.to} to={item.to} onClick={() => setOpenMenu(false)}>
                {item.label}
              </NavLink>
            ))}
            <Link className="btn btn-primary header-cta" to="/contact" onClick={() => setOpenMenu(false)}>
              Request Callback
            </Link>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <AnimatePresence mode="wait">
          <div
            key={location.pathname}
          >
            <Outlet />
          </div>
        </AnimatePresence>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <section className="footer-brand">
            <h3>TaxSafar</h3>
            <p>Redefining compliance as a growth catalyst for the next generation of Indian enterprises.</p>
            <div className="footer-social">
              <Link to="/" aria-label="Social link">
                ◉
              </Link>
              <Link to="/" aria-label="Share">
                ↗
              </Link>
            </div>
          </section>
          <section>
            <h4>Solutions</h4>
            {serviceSummaries.map((service) => (
              <Link key={service.slug} to={`/services/${service.slug}`}>
                {service.title}
              </Link>
            ))}
          </section>
          <section>
            <h4>Legal</h4>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </section>
          <section>
            <h4>Newsletter</h4>
            <form className="newsletter-form">
              <input type="email" placeholder="Email address" aria-label="Email address" />
              <button type="button" aria-label="Subscribe">
                ➤
              </button>
            </form>
            <p className="footer-note">© {new Date().getFullYear()} TaxSafar. Built by The Editorial Architect.</p>
          </section>
        </div>
      </footer>
    </>
  )
}

