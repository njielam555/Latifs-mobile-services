// const services = [
//   'Mobile phone repair',
//   'Battery replacement',
//   'Screen repair & replacement',
//   'Accessories & chargers',
//   'Software troubleshooting',
//   'Buy / sell used devices',
// ];

const services = [
  {
    title: 'Mobile phone repair',
    description: 'Screen replacement, water damage repair, and internal diagnostics for all major brands.',
  },
  {
    title: 'Battery replacement',
    description: 'Same-day battery swaps using quality parts for longer device life.',
  },
  {
    title: 'Screen repair & replacement',
    description: 'Cracked or malfunctioning screens fixed with care and precision.',
  },
  {
    title: 'Accessories & chargers',
    description: 'Chargers, cases, cables, and fast accessories for daily mobile use.',
  },
  {
    title: 'Software troubleshooting',
    description: 'Performance tuning, virus removal, and system updates to restore speed.',
  },
  {
    title: 'Buy / sell used devices',
    description: 'Trade-in and resale services for phones and tablets with fair pricing.',
  },
];

function App() {
  return (
    <div className="page-shell">
      <header className="hero">
        <div className="hero-top">
          <img src="/logo.svg" alt="Latif Mobile logo" className="logo" />
          <p className="eyebrow">Latif Mobile Service</p>
        </div>

        <div className="hero-content">
          <h1>Fast, trusted mobile electronics repairs</h1>
          <p className="hero-copy">
            Affordable service for phones, tablets, and mobile accessories. Quality repairs, expert support, and quick turnarounds.
          </p>
          <div className="hero-actions">
            <a href="#services" className="button primary">See services</a>
            <a href="#contact" className="button secondary">Book a repair</a>
          </div>
        </div>
      </header>

      <main>
        <section id="services" className="section card-grid">
          <h2>What we do</h2>
          <div className="card-list">
            {services.map((service) => (
              <article key={service.title} className="card">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section service-details">
          <h2>Service details</h2>
          <div className="detail-grid">
            <article className="detail-card">
              <h3>Repair process</h3>
              <p>Bring your device in for a quick diagnostic, get a clear quote, and approve the work before repair begins.</p>
            </article>
            <article className="detail-card">
              <h3>Quality parts</h3>
              <p>We use trusted replacement parts and offer warranty coverage on repairs to keep your phone working longer.</p>
            </article>
            <article className="detail-card">
              <h3>Pickup & delivery</h3>
              <p>Need extra convenience? Ask about our local pickup and delivery options for supported areas.</p>
            </article>
          </div>
        </section>

        <section id="contact" className="section contact-card">
          <div className="contact-grid">
            <div>
              <h2>Book a repair</h2>
              <p>Fill out the form and our team will reach out with a confirmation and next steps.</p>
            </div>
            <form className="contact-form">
              <label>
                Name
                <input type="text" placeholder="Your name" />
              </label>
              <label>
                Email
                <input type="email" placeholder="you@example.com" />
              </label>
              <label>
                Phone
                <input type="tel" placeholder="123-456-7890" />
              </label>
              <label>
                Service needed
                <select>
                  <option>Mobile phone repair</option>
                  <option>Battery replacement</option>
                  <option>Screen repair & replacement</option>
                  <option>Accessories & chargers</option>
                  <option>Software troubleshooting</option>
                  <option>Buy / sell used devices</option>
                </select>
              </label>
              <label>
                Message
                <textarea placeholder="Tell us what’s wrong with your device"></textarea>
              </label>
              <button type="submit" className="button primary">Send request</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Latif Mobile Services. Fast repairs, genuine parts, and trusted support.</p>
      </footer>
    </div>
  );
}

export default App;

