import { Link, useParams } from 'react-router-dom'
import {
  blogPosts,
  faqItems,
  serviceDetails,
  serviceSummaries,
  staticPages,
  trustStats,
} from '../data/siteContent'

const pageImages = {
  about:
    'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80',
  support:
    'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1400&q=80',
  terms:
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80',
  privacy:
    'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1400&q=80',
  payment:
    'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1400&q=80',
}

const serviceImages = {
  'return-filing':
    'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1400&q=80',
  registrations:
    'https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1400&q=80',
  accounting:
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80',
  consultancy:
    'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1400&q=80',
}

export function HomePage() {
  return (
    <>
      <section className="hero-v2-wrap">
        <div className="hero-v2 container">
          <div className="hero-v2__overlay">
          <p className="hero-pill">Premium Compliance Hub</p>
          <h1 className="hero-v2__title">
            Redefining <span className="hero-script">Excellence</span> in Compliance.
          </h1>
          <p className="lead hero-v2__lead">
            The modern enterprise&apos;s choice for strategic taxation, seamless accounting, and
            elite regulatory advisory.
          </p>
          <div className="button-row hero-v2__actions">
            <Link className="btn btn-primary hero-v2__primary" to="/contact">
              Consult Our Experts
            </Link>
            <Link className="btn hero-v2__ghost" to="/services/return-filing">
              View Portfolio →
            </Link>
          </div>

          <div className="hero-v2__stats">
            {trustStats.slice(0, 2).map((item) => (
              <article key={item.label}>
                <p className="hero-v2__stat-value">{item.value}</p>
                <p className="hero-v2__stat-label">{item.label}</p>
              </article>
            ))}
          </div>
          </div>
        </div>
      </section>

      <section className="expertise-band">
        <div className="container expertise-grid">
          <div className="expertise-copy">
            <span className="expertise-line" aria-hidden="true"></span>
            <h2>Our Core Expertise</h2>
            <p>
              We combine cutting-edge fintech precision with a human-centric approach to
              ensure your business stays ahead of every curve.
            </p>
            <div className="expertise-list">
              <article>Elite Return Filing</article>
              <article>Strategic Registrations</article>
              <article>Virtual CFO Services</article>
            </div>
          </div>
          <div className="expertise-visual">
            <img
              src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=1400&q=80"
              alt="Financial professional reviewing analytics dashboards"
            />
            <div className="expertise-quote">
              <p>
                &quot;Precision is the foundation of trust in every financial instruction we
                architect.&quot;
              </p>
              <strong>Expert Advisory Board</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="service-roadmap section">
        <div className="container">
          <div className="roadmap-head">
            <p className="roadmap-kicker">The Roadmap</p>
            <h2>Simplicity by Design</h2>
            <span className="roadmap-underline" aria-hidden="true"></span>
          </div>
          <div className="roadmap-grid">
            {serviceSummaries.map((service, index) => (
              <article
                className={`roadmap-card roadmap-card--tone-${index + 1}`}
                key={service.slug}
              >
                <span className="roadmap-number">{`0${index + 1}`}</span>
                <span className="roadmap-icon" aria-hidden="true">
                  ◌
                </span>
                <h3 className="roadmap-title-compact">{service.title}</h3>
                <p>{service.points[0]}</p>
                <Link className="roadmap-link" to={`/services/${service.slug}`}>
                  Explore →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container section cta-panel">
        <div className="cta-copy">
          <h2>Ready to elevate your compliance standard?</h2>
          <p>Speak with a senior consultant today and secure your business future.</p>
        </div>
        <Link className="btn btn-primary" to="/contact">
          Schedule Executive Session
        </Link>
      </section>
    </>
  )
}

export function ServicePage() {
  const { slug = '' } = useParams()
  const details = serviceDetails[slug]
  if (!details) return <NotFoundPage />
  return (
    <section className="container section page-shell">
      <article className="page-hero-card">
        <div className="page-hero-copy">
          <p className="eyebrow">Service Portfolio</p>
          <h1>{details.title}</h1>
          <p className="lead">{details.description}</p>
        </div>
        <img src={serviceImages[slug]} alt={details.title} />
      </article>
      <div className="two-col page-content-grid">
        <article className="feature-card fancy-card">
          <h3>What you get</h3>
          <ul>
            {details.features.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="feature-card fancy-card soft-card">
          <h3>Delivery roadmap</h3>
          <ol>
            {details.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </article>
      </div>
      <div className="button-row">
        <Link className="btn btn-primary" to="/contact">
          Start Now
        </Link>
        <Link className="btn btn-secondary" to="/faq">
          View FAQs
        </Link>
      </div>
    </section>
  )
}

export function StaticPage({ pageKey }) {
  const page = staticPages[pageKey]
  if (!page) return <NotFoundPage />
  return (
    <section className="container section page-shell">
      <article className="page-hero-card static-hero">
        <div className="page-hero-copy">
          <p className="eyebrow">TaxSafar Info</p>
          <h1>{page.title}</h1>
          <p className="lead">{page.intro}</p>
        </div>
        <img src={pageImages[pageKey]} alt={page.title} />
      </article>
      <div className="card-grid">
        {page.sections.map((item, index) => (
          <article className={`feature-card fancy-card tone-card-${(index % 3) + 1}`} key={item.heading}>
            <h3>{item.heading}</h3>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function ContactPage() {
  return (
    <section className="container section page-shell">
      <article className="page-hero-card faq-hero-card">
        <div className="page-hero-copy">
          <p className="eyebrow">Connect with us</p>
          <h1>Contact Us</h1>
          <p className="lead">Tell us what you need and we will connect you with the right expert.</p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1400&q=80"
          alt="Customer support and consulting"
        />
      </article>
      <div className="two-col page-content-grid">
        <form className="feature-card form-grid fancy-card">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" placeholder="Your full name" />
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="you@example.com" />
          <label htmlFor="phone">Mobile Number</label>
          <input id="phone" name="phone" placeholder="+91" />
          <label htmlFor="service">Service</label>
          <select id="service" name="service">
            {serviceSummaries.map((service) => (
              <option key={service.slug}>{service.title}</option>
            ))}
          </select>
          <label htmlFor="message">Message</label>
          <textarea id="message" rows="4" placeholder="Tell us about your requirement" />
          <button type="button" className="btn btn-primary">
            Submit Request
          </button>
        </form>
        <article className="feature-card fancy-card soft-card">
          <h3>Contact Information</h3>
          <p>Swilesure Private Limited, Jaipur, Rajasthan</p>
          <p>Email: support@taxsafar.com</p>
          <p>Phone: +91 97848 18899</p>
          <p>Hours: Mon-Sat, 10:00 AM - 6:00 PM</p>
        </article>
      </div>
    </section>
  )
}

export function BlogPage() {
  return (
    <section className="container section page-shell">
      <article className="page-hero-card">
        <div className="page-hero-copy">
          <p className="eyebrow">Latest Insights</p>
          <h1>Taxsafar Insights</h1>
          <p className="lead">Practical tax, compliance and business guidance from our team.</p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80"
          alt="Blog and business research"
        />
      </article>
      <div className="two-col page-content-grid">
        <div className="stack">
          {blogPosts.map((post, index) => (
            <article className={`feature-card fancy-card tone-card-${(index % 3) + 1}`} key={post.title}>
              <p className="eyebrow">{post.category}</p>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </div>
        <aside className="feature-card fancy-card soft-card">
          <h3>Categories</h3>
          <ul>
            <li>Tax Filing</li>
            <li>Compliance</li>
            <li>Finance</li>
            <li>Startup Advisory</li>
          </ul>
        </aside>
      </div>
    </section>
  )
}

export function FaqPage() {
  return (
    <section className="container section page-shell">
      <article className="page-hero-card">
        <div className="page-hero-copy">
          <p className="eyebrow">Help and clarity</p>
          <h1>Frequently Asked Questions</h1>
          <p className="lead">Quick answers about services, security and support.</p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=80"
          alt="Team discussing client queries"
        />
      </article>
      <div className="stack">
        {faqItems.map((item) => (
          <details className="faq-item" key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function AuthPage({ type }) {
  const isLogin = type === 'login'
  return (
    <section className="container section auth-shell auth-shell--rich">
      <article className="auth-side-card">
        <h2>{isLogin ? 'Welcome Back' : 'Create Your TaxSafar Account'}</h2>
        <p>
          {isLogin
            ? 'Access your filings, compliance updates, and advisory dashboard in one secure place.'
            : 'Set up your profile to start filing, registrations, and compliance workflows quickly.'}
        </p>
      </article>
      <form className="feature-card form-grid auth-card fancy-card">
        <h1>{isLogin ? 'Login' : 'Create Account'}</h1>
        {!isLogin && (
          <>
            <label htmlFor="fullName">Full Name</label>
            <input id="fullName" placeholder="Your full name" />
          </>
        )}
        <label htmlFor="identity">{isLogin ? 'Email or Mobile' : 'Email'}</label>
        <input id="identity" type="email" placeholder="you@example.com" />
        {!isLogin && (
          <>
            <label htmlFor="mobile">Mobile</label>
            <input id="mobile" placeholder="+91" />
          </>
        )}
        <label htmlFor="password">Password</label>
        <input id="password" type="password" placeholder="Enter password" />
        <button type="button" className="btn btn-primary">
          {isLogin ? 'Login' : 'Register'}
        </button>
        <Link to={isLogin ? '/register' : '/login'}>
          {isLogin ? 'Need an account? Register' : 'Already have an account? Login'}
        </Link>
      </form>
    </section>
  )
}

export function NotFoundPage() {
  return (
    <section className="container section auth-shell">
      <article className="feature-card auth-card fancy-card soft-card">
        <h1>Page not found</h1>
        <p>The page you are looking for is unavailable.</p>
        <Link className="btn btn-primary" to="/">
          Go to Home
        </Link>
      </article>
    </section>
  )
}

