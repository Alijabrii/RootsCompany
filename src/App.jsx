function App() {
  return (
    <div className="page-shell">
      <nav className="site-nav">
        <div className="brand">Roots</div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#benefits">Benefits</a>
          <a href="#story">Story</a>
        </div>
        <a href="#order" className="button button-nav">
          Order Now
        </a>
      </nav>

      <header className="hero-panel">
        <div className="hero-copy">
          <span className="hero-label">Kefir Milk</span>
          <h1>Roots kefir delivers clean, probiotic-rich energy in every glass.</h1>
          <p>
            A modern, green-inspired kefir experience built for simple mornings,
            balanced digestion, and naturally fresh flavor.
          </p>
          <div className="hero-actions">
            <a href="#order" className="button button-primary">
              Shop Kefir
            </a>
            <a href="#benefits" className="button button-secondary">
              Why Kefir?
            </a>
          </div>
        </div>

        <div className="hero-panel-card">
          <div className="hero-card-top">
            <div>
              <p className="eyebrow">Fresh & Natural</p>
              <h2>Roots Kefir Milk</h2>
            </div>
            <span className="pill">Probiotic Boost</span>
          </div>
          <p className="card-text">
            Crafted from premium milk and traditional kefir cultures for a creamy,
            nourishing drink that supports digestion and daily wellness.
          </p>
          <div className="hero-stats">
            <div>
              <strong>24+</strong>
              <span>Live strains</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Natural ingredients</span>
            </div>
            <div>
              <strong>Daily</strong>
              <span>Easy ritual</span>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section id="about" className="section intro-section">
          <div>
            <p className="section-label">Roots story</p>
            <h2>Clean taste, green design, and simple everyday balance.</h2>
            <p>
              Roots was created to bring a modern kefir milk experience to your
              daily routine. White space, soft green accents, and nourishing
              ingredients keep the focus on wellness.
            </p>
          </div>
          <div className="feature-grid">
            <article className="feature-block">
              <h3>Pure fermentation</h3>
              <p>Fermented slowly with traditional cultures to preserve natural taste and gut-friendly benefits.</p>
            </article>
            <article className="feature-block">
              <h3>Minimal recipe</h3>
              <p>Milk + kefir cultures = a clean beverage without additives, sugars, or preservatives.</p>
            </article>
          </div>
        </section>

        <section id="benefits" className="section benefits-section">
          <div className="section-header">
            <p className="section-label">Benefits</p>
            <h2>Why drink Roots kefir?</h2>
          </div>
          <div className="benefit-grid">
            <article>
              <h3>Digestive support</h3>
              <p>Natural probiotics help keep your gut calm and regular.</p>
            </article>
            <article>
              <h3>Clean energy</h3>
              <p>Light and creamy without the sugar crash of ordinary drinks.</p>
            </article>
            <article>
              <h3>Daily ritual</h3>
              <p>Easy to enjoy on its own, in smoothies, or as part of breakfast.</p>
            </article>
            <article>
              <h3>Modern nutrition</h3>
              <p>Designed for anyone who wants a natural dairy beverage with purpose.</p>
            </article>
          </div>
        </section>

        <section id="story" className="section story-section">
          <div className="story-card">
            <p className="eyebrow">From the farm</p>
            <h2>Rooted in tradition, refreshed for today.</h2>
            <p>
              The Roots kefir collection blends time-tested fermentation practices with a contemporary white and green aesthetic that feels calm, modern, and delicious.
            </p>
          </div>
          <div className="story-highlights">
            <article>
              <strong>01</strong>
              <p>Made for daily nourishment.</p>
            </article>
            <article>
              <strong>02</strong>
              <p>Clean, creamy texture with a subtle tang.</p>
            </article>
            <article>
              <strong>03</strong>
              <p>Beautifully simple packaging-ready design.</p>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
